export class RoundDto {
  uuid!: string;
  start_datetime!: Date;
  end_datetime!: Date;
  score!: number;
  status!: string;
}

export class ScoreDto {
  score!: number;
  taps!: number;
}

export class BestPlayerDto {
  username!: string;
  score!: number;
}

export class RoundDetailsDto {
  /** Round information */
  round!: RoundDto;

  /** Current user score in this round */
  score!: ScoreDto;

  /** Total score of all players (only when round is finished) */
  totalScore?: number;

  /** Best player info (only when round is finished) */
  bestPlayer?: BestPlayerDto | null;

  /** Current user score value (only when round is finished) */
  currentUserScore?: number;
}
