import { IsInt, Min } from 'class-validator';

export class CreateOfertaDisciplinaDto {
  @IsInt()
  @Min(1)
  disciplinaId: number;

  @IsInt()
  @Min(1)
  periodoLetivoId: number;
}
