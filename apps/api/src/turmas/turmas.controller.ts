import { Controller, Get, Post, Body } from '@nestjs/common';

import { TurmasService } from './turmas.service';
import { CreateTurmaDto } from './create-turma.dto';

@Controller('turmas')
export class TurmasController {
  constructor(private readonly turmasService: TurmasService) {}

  @Get()
  listarTodos() {
    return this.turmasService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateTurmaDto) {
    return this.turmasService.cadastrar(dados);
  }
}
