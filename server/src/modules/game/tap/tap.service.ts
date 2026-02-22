import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Round } from '../entities/round.entity';
import { Score } from '../entities/score.entity';
import { JwtPayload } from '@shared/types/jwt-payload.interface';
import { isNikita } from '@shared/utils/auth.utils';
import { calculateScore } from '../lib/scoring.utils';
import { TapResponseDto } from './dto/tap.dto';
import { RoundNotActiveException, RoundNotFoundException } from '@common/exceptions/app.exceptions';

@Injectable()
export class TapService {
	constructor(
		@InjectRepository(Round)
		private readonly roundRepository: Repository<Round>,
		private readonly dataSource: DataSource
	) {}

	async tap(roundUuid: string, user: JwtPayload): Promise<TapResponseDto> {
		const round = await this.roundRepository.findOneBy({ uuid: roundUuid });
		if (!round) {
			throw new RoundNotFoundException();
		}

		if (round.status !== 'active') {
			throw new RoundNotActiveException();
		}

		if (isNikita(user)) {
			return { message: 'tap performed', score: 0 };
		}

		const newScore = await this.dataSource.transaction(async (manager) => {
			await manager
				.createQueryBuilder()
				.insert()
				.into(Score)
				.values({
					userLogin: user.sub,
					roundUuid,
					score: 0,
					taps: 0,
				})
				.orIgnore()
				.execute();

			// Lock the score row
			const score = await manager
				.createQueryBuilder(Score, 'score')
				.setLock('pessimistic_write')
				.where('score.user_login = :userLogin AND score.round_uuid = :roundUuid', {
					userLogin: user.sub,
					roundUuid,
				})
				.getOneOrFail();

			const newTaps = score.taps + 1;
			const newScoreValue = calculateScore(newTaps);
			const scoreDelta = newScoreValue - score.score;

			await manager.update(
				Score,
				{ userLogin: user.sub, roundUuid },
				{ taps: newTaps, score: newScoreValue }
			);

			await manager.increment(Round, { uuid: roundUuid }, 'score', scoreDelta);

			return newScoreValue;
		});

		return { message: 'tap performed', score: newScore };
	}
}
