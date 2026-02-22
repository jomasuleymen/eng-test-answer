import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Round } from './entities/round.entity';
import { Score } from './entities/score.entity';
import { RoundsController } from './rounds/rounds.controller';
import { RoundsService } from './rounds/rounds.service';
import { TapController } from './tap/tap.controller';
import { TapService } from './tap/tap.service';

@Module({
  imports: [TypeOrmModule.forFeature([Round, Score])],
  controllers: [RoundsController, TapController],
  providers: [RoundsService, TapService],
})
export class GameModule {}
