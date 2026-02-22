import { IsUUID } from 'class-validator';

export class TapDto {
	@IsUUID()
	uuid!: string;
}

export class TapResponseDto {
	message!: string;
	score!: number;
}
