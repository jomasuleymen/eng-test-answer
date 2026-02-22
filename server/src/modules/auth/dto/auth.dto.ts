import { IsString, MinLength } from 'class-validator';

export class AuthDto {
	@IsString()
	@MinLength(1)
	username!: string;

	@IsString()
	@MinLength(1)
	password!: string;
}

export class AuthResponseDto {
	access_token!: string;
}
