import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { AuthDto, AuthResponseDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@Post()
	@ApiOperation({ operationId: 'authenticate' })
	@ApiUnauthorizedResponse({ description: 'Неверный логин или пароль' })
	async authenticate(@Body() dto: AuthDto): Promise<AuthResponseDto> {
		return this.authService.authenticate(dto.username, dto.password);
	}
}
