import { plainToInstance, Type } from 'class-transformer';
import { IsNumber, IsString, Min, validateSync } from 'class-validator';

export class EnvironmentVariables {
  @IsString()
  DB_URI!: string;

  @Type(() => Number)
  @IsNumber()
  @Min(1)
  PORT: number = 3000;

  @IsString()
  JWT_SECRET!: string;

  @Type(() => Number)
  @IsNumber()
  @Min(1)
  COOLDOWN_DURATION: number = 60;

  @Type(() => Number)
  @IsNumber()
  @Min(1)
  ROUND_DURATION: number = 300;
}

export function validate(config: Record<string, unknown>): EnvironmentVariables {
  const validated = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validated, { skipMissingProperties: false });
  if (errors.length > 0) {
    throw new Error(`Config validation error: ${errors.toString()}`);
  }

  return validated;
}
