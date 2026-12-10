import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';
import { SituacaoFrequencia } from '../generated/prisma/client';

export class CreateFrequenciaDto {
  @IsInt()
  @Min(1)
  alunoTurmaId: number;

  @IsDateString()
  data: string;

  @IsEnum(SituacaoFrequencia)
  situacao: SituacaoFrequencia;

  @IsOptional()
  @IsString()
  @MinLength(1)
  observacao?: string;
}
