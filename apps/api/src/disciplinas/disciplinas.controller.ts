import { Controller, Get, Post, Body } from '@nestjs/common';
import { DisciplinasService } from './disciplinas.service';
import { CreateDisciplinaDto } from './create-disciplina.dto';

@Controller('disciplinas')
export class DisciplinasController {
  constructor(private readonly disciplinasService: DisciplinasService) {}

  @Get()
  listarTodos() {
    return this.disciplinasService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateDisciplinaDto) {
    return this.disciplinasService.cadastrar(dados);
  }
}
