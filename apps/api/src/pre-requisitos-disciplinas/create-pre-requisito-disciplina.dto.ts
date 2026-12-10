import { IsInt, Min } from 'class-validator';

export class CreatePreRequisitoDisciplinaDto {
  @IsInt()
  @Min(1)
  disciplinaId: number;

  @IsInt()
  @Min(1)
  preRequisitoId: number;
}
