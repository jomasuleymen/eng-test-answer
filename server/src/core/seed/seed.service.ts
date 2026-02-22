import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '@modules/auth/entities/user.entity';
import { UserRole, Username } from '@shared/types/jwt-payload.interface';

const INITIAL_USERS = [
	{ login: 'roma', password: 'roma', role: UserRole.User },
	{ login: 'alisa', password: 'alisa', role: UserRole.User },
	{ login: Username.Admin, password: Username.Admin, role: UserRole.Admin },
];

@Injectable()
export class SeedService implements OnApplicationBootstrap {
	constructor(
		@InjectRepository(User)
		private readonly userRepository: Repository<User>
	) {}

	async onApplicationBootstrap(): Promise<void> {
		for (const userData of INITIAL_USERS) {
			const exists = await this.userRepository.findOneBy({ login: userData.login });
			if (!exists) {
				const passwordHash = await bcrypt.hash(userData.password, 10);
				const user = this.userRepository.create({
					login: userData.login,
					password_hash: passwordHash,
					role: userData.role,
				});

				await this.userRepository.save(user);
			}
		}
	}
}
