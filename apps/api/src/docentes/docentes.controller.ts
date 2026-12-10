import { Controller, Get, Post, Body } from '@nestjs/common';

import { DocentesService } from './docentes.service';
import { CreateDocenteDto } from './create-docente.dto';

@Controller('docentes')
export class DocentesController {
  constructor(private readonly docentesService: DocentesService) {}

  @Get()
  listarTodos() {
    return this.docentesService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateDocenteDto) {
    return this.docentesService.cadastrar(dados);
  }
}
