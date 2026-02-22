import { Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiForbiddenResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { RolesGuard } from '@common/guards/roles.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { CurrentUser } from '@common/decorators/current-user.decorator';
import { JwtPayload, UserRole } from '@shared/types/jwt-payload.interface';
import { RoundsService } from './rounds.service';
import { RoundDto, RoundDetailsDto } from './dto/round.dto';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class RoundsController {
  constructor(private readonly roundsService: RoundsService) {}

  @Get('rounds')
  async findAll(): Promise<RoundDto[]> {
    return this.roundsService.findAll();
  }

  @Get('round/:uuid')
  async findOne(
    @Param('uuid') uuid: string,
    @CurrentUser() user: JwtPayload,
  ): Promise<RoundDetailsDto> {
    return this.roundsService.findOne(uuid, user);
  }

  @Post('round')
  @Roles(UserRole.Admin)
  @ApiForbiddenResponse({ description: 'Только админы могут создавать раунды' })
  async create(@CurrentUser() user: JwtPayload): Promise<RoundDto> {
    return this.roundsService.createRound(user);
  }
}
