import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Round } from '../entities/round.entity';
import { Score } from '../entities/score.entity';
import { JwtPayload } from '@shared/types/jwt-payload.interface';
import { isAdmin, isNikita } from '@shared/utils/auth.utils';
import { RoundDto, RoundDetailsDto } from './dto/round.dto';
import { EnvConfigService } from '@core/config/env-config.service';
import { AdminOnlyException, RoundNotFoundException } from '@common/exceptions/app.exceptions';

@Injectable()
export class RoundsService {
	constructor(
		@InjectRepository(Round)
		private readonly roundRepository: Repository<Round>,
		@InjectRepository(Score)
		private readonly scoreRepository: Repository<Score>,
		private readonly envConfig: EnvConfigService
	) {}

	async findAll(): Promise<RoundDto[]> {
		const rounds = await this.roundRepository.find({
			order: { start_datetime: 'DESC' },
		});

		return rounds.map((round) => this.toRoundDto(round));
	}

	async findOne(uuid: string, user: JwtPayload): Promise<RoundDetailsDto> {
		const round = await this.roundRepository.findOneBy({ uuid });
		if (!round) {
			throw new RoundNotFoundException();
		}

		let score = await this.scoreRepository.findOneBy({
			userLogin: user.sub,
			roundUuid: uuid,
		});

		if (!score) {
			score = this.scoreRepository.create({
				userLogin: user.sub,
				roundUuid: uuid,
				score: 0,
				taps: 0,
			});
			await this.scoreRepository.save(score);
		}

		const result: RoundDetailsDto = {
			round: this.toRoundDto(round),
			score: { score: score.score, taps: score.taps },
		};

		if (round.status === 'finished') {
			const bestPlayer = await this.scoreRepository
				.createQueryBuilder('s')
				.select(['s.user_login AS username', 's.score AS score'])
				.where('s.round_uuid = :uuid', { uuid })
				.orderBy('s.score', 'DESC')
				.limit(1)
				.getRawOne<{ username: string; score: number }>();

			result.totalScore = round.score;
			result.bestPlayer = bestPlayer ?? null;
			result.currentUserScore = isNikita(user) ? 0 : score.score;
		}

		return result;
	}

	async createRound(user: JwtPayload): Promise<RoundDto> {
		if (!isAdmin(user)) {
			throw new AdminOnlyException();
		}

		const cooldown = this.envConfig.getCoolDownDuration();
		const duration = this.envConfig.getRoundDuration();

		const startTimestamp = Date.now() + cooldown * 1000;
		const endTimestamp = startTimestamp + duration * 1000;

		const round = this.roundRepository.create({
			start_datetime: new Date(startTimestamp),
			end_datetime: new Date(endTimestamp),
			score: 0,
		});

		const saved = await this.roundRepository.save(round);
		return this.toRoundDto(saved);
	}

	private toRoundDto(round: Round): RoundDto {
		return {
			uuid: round.uuid,
			start_datetime: round.start_datetime,
			end_datetime: round.end_datetime,
			score: round.score,
			status: round.status,
		};
	}
}
