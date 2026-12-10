import { IsInt, IsOptional, IsString, Min, MinLength } from 'class-validator';

export class CreateAvaliacaoDto {
  @IsString()
  @MinLength(1)
  nome: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsInt()
  @Min(1)
  turmaId: number;
}
