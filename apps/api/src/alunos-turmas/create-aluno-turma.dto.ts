import { IsInt, Min } from 'class-validator';

export class CreateAlunoTurmaDto {
  @IsInt()
  @Min(1)
  alunoId: number;

  @IsInt()
  @Min(1)
  turmaId: number;
}
