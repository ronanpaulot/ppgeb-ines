import { IsInt, Min } from 'class-validator';

export class CreateDocenteDto {
  @IsInt()
  @Min(1)
  pessoaId: number;
}
