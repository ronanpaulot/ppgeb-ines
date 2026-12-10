import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { PeriodosLetivosService } from './periodos-letivos.service';
import { CreatePeriodoLetivoDto } from './create-periodo-letivo.dto';

@Controller('periodos-letivos')
export class PeriodosLetivosController {
  constructor(
    private readonly periodosLetivosService: PeriodosLetivosService,
  ) {}

  @Get()
  listarTodos() {
    return this.periodosLetivosService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreatePeriodoLetivoDto) {
    return this.periodosLetivosService.cadastrar(dados);
  }

  @Patch(':id/abrir')
  abrir(@Param('id', ParseIntPipe) id: number) {
    return this.periodosLetivosService.abrir(id);
  }

  @Patch(':id/encerrar')
  encerrar(@Param('id', ParseIntPipe) id: number) {
    return this.periodosLetivosService.encerrar(id);
  }
}
