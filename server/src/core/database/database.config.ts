import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { EnvConfigService } from '../config/env-config.service';

export function getDatabaseConfig(envConfig: EnvConfigService): TypeOrmModuleOptions {
  return {
    type: 'postgres',
    url: envConfig.getDbUri(),
    autoLoadEntities: true,
    synchronize: true,
  };
}
