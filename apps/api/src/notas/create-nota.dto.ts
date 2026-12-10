import { IsInt, IsNumber, Max, Min } from 'class-validator';

export class CreateNotaDto {
  @IsInt()
  @Min(1)
  avaliacaoId: number;

  @IsInt()
  @Min(1)
  alunoTurmaId: number;

  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(10)
  valor: number;
}
