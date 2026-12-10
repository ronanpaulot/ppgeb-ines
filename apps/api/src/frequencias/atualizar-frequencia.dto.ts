import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { SituacaoFrequencia } from '../generated/prisma/client';

export class AtualizarFrequenciaDto {
  @IsOptional()
  @IsEnum(SituacaoFrequencia)
  situacao?: SituacaoFrequencia;

  @IsOptional()
  @IsString()
  @MinLength(1)
  observacao?: string;
}
