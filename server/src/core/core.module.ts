import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { validate } from './config/env.validation';
import { EnvConfigService } from './config/env-config.service';
import { getDatabaseConfig } from './database/database.config';
import { SeedService } from './seed/seed.service';
import { User } from '@modules/auth/entities/user.entity';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate,
    }),
    TypeOrmModule.forRootAsync({
      inject: [EnvConfigService],
      useFactory: getDatabaseConfig,
    }),
    TypeOrmModule.forFeature([User]),
  ],
  providers: [SeedService, EnvConfigService],
  exports: [EnvConfigService],
})
export class CoreModule {}
