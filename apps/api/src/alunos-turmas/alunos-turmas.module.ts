import { Module } from '@nestjs/common';

import { AlunosTurmasController } from './alunos-turmas.controller';
import { AlunosTurmasService } from './alunos-turmas.service';

@Module({
  controllers: [AlunosTurmasController],
  providers: [AlunosTurmasService],
})
export class AlunosTurmasModule {}
