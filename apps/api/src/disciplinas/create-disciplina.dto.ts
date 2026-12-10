import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateDisciplinaDto {
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsOptional()
  @IsString()
  ementa?: string;

  @IsInt()
  @Min(1)
  cargaHoraria: number;

  @IsInt()
  @Min(1)
  creditos: number;

  @IsInt()
  @Min(1)
  cursoId: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  linhaPesquisaId?: number | null;
}
