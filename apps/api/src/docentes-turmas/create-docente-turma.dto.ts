import { IsInt, Min } from 'class-validator';

export class CreateDocenteTurmaDto {
  @IsInt()
  @Min(1)
  turmaId: number;

  @IsInt()
  @Min(1)
  docenteId: number;
}
