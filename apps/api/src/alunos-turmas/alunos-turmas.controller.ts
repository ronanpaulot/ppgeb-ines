import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { AlunosTurmasService } from './alunos-turmas.service';
import { CreateAlunoTurmaDto } from './create-aluno-turma.dto';
import { AtualizarSituacaoAlunoTurmaDto } from './atualizar-situacao-aluno-turma.dto';

@Controller('alunos-turmas')
export class AlunosTurmasController {
  constructor(private readonly alunosTurmasService: AlunosTurmasService) {}

  @Get()
  listarTodos() {
    return this.alunosTurmasService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateAlunoTurmaDto) {
    return this.alunosTurmasService.cadastrar(dados);
  }

  @Patch(':id/situacao')
  atualizarSituacao(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: AtualizarSituacaoAlunoTurmaDto,
  ) {
    return this.alunosTurmasService.atualizarSituacao(id, dados);
  }
}
