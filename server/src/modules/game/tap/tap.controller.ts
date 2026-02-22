import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBadRequestResponse, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { CurrentUser } from '@common/decorators/current-user.decorator';
import { JwtPayload } from '@shared/types/jwt-payload.interface';
import { TapService } from './tap.service';
import { TapDto, TapResponseDto } from './dto/tap.dto';

@Controller('tap')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TapController {
	constructor(private readonly tapService: TapService) {}

	@Post()
	@ApiOperation({ operationId: 'tap' })
	@ApiBadRequestResponse({ description: 'Раунд не активен или не найден' })
	async tap(@Body() dto: TapDto, @CurrentUser() user: JwtPayload): Promise<TapResponseDto> {
		return this.tapService.tap(dto.uuid, user);
	}
}
