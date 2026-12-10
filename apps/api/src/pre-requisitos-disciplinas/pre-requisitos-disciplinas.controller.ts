import { Body, Controller, Get, Post } from '@nestjs/common';

import { PreRequisitosDisciplinasService } from './pre-requisitos-disciplinas.service';
import { CreatePreRequisitoDisciplinaDto } from './create-pre-requisito-disciplina.dto';

@Controller('pre-requisitos-disciplinas')
export class PreRequisitosDisciplinasController {
  constructor(
    private readonly preRequisitosDisciplinasService: PreRequisitosDisciplinasService,
  ) {}

  @Get()
  listarTodos() {
    return this.preRequisitosDisciplinasService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreatePreRequisitoDisciplinaDto) {
    return this.preRequisitosDisciplinasService.cadastrar(dados);
  }
}
