import { Controller, Get, Post, Body } from '@nestjs/common';

import { NotasService } from './notas.service';
import { CreateNotaDto } from './create-nota.dto';

@Controller('notas')
export class NotasController {
  constructor(private readonly notasService: NotasService) {}

  @Get()
  listarTodos() {
    return this.notasService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateNotaDto) {
    return this.notasService.cadastrar(dados);
  }
}
