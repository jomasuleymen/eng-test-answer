import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EnvironmentVariables } from './env.validation';

@Injectable()
export class EnvConfigService {
	constructor(private readonly configService: ConfigService<EnvironmentVariables>) {}

	getDbUri(): string {
		return this.configService.getOrThrow<string>('DB_URI');
	}

	getServerPort(): number {
		return this.configService.getOrThrow<number>('PORT');
	}

	getJwtSecret(): string {
		return this.configService.getOrThrow<string>('JWT_SECRET');
	}

	getCoolDownDuration(): number {
		return this.configService.getOrThrow<number>('COOLDOWN_DURATION');
	}

	getRoundDuration(): number {
		return this.configService.getOrThrow<number>('ROUND_DURATION');
	}
}
