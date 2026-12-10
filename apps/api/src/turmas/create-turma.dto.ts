import { IsInt, IsString, Min, MinLength } from 'class-validator';

export class CreateTurmaDto {
  @IsString()
  @MinLength(1)
  codigo: string;

  @IsInt()
  @Min(1)
  ofertaDisciplinaId: number;
}
