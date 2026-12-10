import { Controller, Get, Post, Body } from '@nestjs/common';

import { DocentesTurmasService } from './docentes-turmas.service';
import { CreateDocenteTurmaDto } from './create-docente-turma.dto';

@Controller('docentes-turmas')
export class DocentesTurmasController {
  constructor(private readonly docentesTurmasService: DocentesTurmasService) {}

  @Get()
  listarTodos() {
    return this.docentesTurmasService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateDocenteTurmaDto) {
    return this.docentesTurmasService.cadastrar(dados);
  }
}
