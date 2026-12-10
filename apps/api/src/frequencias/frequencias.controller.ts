import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { FrequenciasService } from './frequencias.service';
import { CreateFrequenciaDto } from './create-frequencia.dto';
import { AtualizarFrequenciaDto } from './atualizar-frequencia.dto';

@Controller('frequencias')
export class FrequenciasController {
  constructor(private readonly frequenciasService: FrequenciasService) {}

  @Get()
  listarTodos() {
    return this.frequenciasService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateFrequenciaDto) {
    return this.frequenciasService.cadastrar(dados);
  }

  @Patch(':id')
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: AtualizarFrequenciaDto,
  ) {
    return this.frequenciasService.atualizar(id, dados);
  }
}
