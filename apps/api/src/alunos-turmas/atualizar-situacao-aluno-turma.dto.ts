import { IsEnum } from 'class-validator';
import { SituacaoAlunoTurma } from '../generated/prisma/client';

export class AtualizarSituacaoAlunoTurmaDto {
  @IsEnum(SituacaoAlunoTurma)
  situacao: SituacaoAlunoTurma;
}
