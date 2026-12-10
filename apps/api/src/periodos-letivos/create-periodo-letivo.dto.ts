import { IsDateString, IsInt, Max, Min } from 'class-validator';

export class CreatePeriodoLetivoDto {
  @IsInt()
  ano: number;

  @IsInt()
  @Min(1)
  @Max(2)
  semestre: number;

  @IsDateString()
  dataInicio: string;

  @IsDateString()
  dataFim: string;

  @IsDateString()
  inicioMatriculas: string;

  @IsDateString()
  fimMatriculas: string;
}
