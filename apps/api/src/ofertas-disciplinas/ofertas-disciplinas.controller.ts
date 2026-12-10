import { Controller, Get, Post, Body } from '@nestjs/common';

import { OfertasDisciplinasService } from './ofertas-disciplinas.service';
import { CreateOfertaDisciplinaDto } from './create-oferta-disciplina.dto';

@Controller('ofertas-disciplinas')
export class OfertasDisciplinasController {
  constructor(
    private readonly ofertasDisciplinasService: OfertasDisciplinasService,
  ) {}

  @Get()
  listarTodos() {
    return this.ofertasDisciplinasService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateOfertaDisciplinaDto) {
    return this.ofertasDisciplinasService.cadastrar(dados);
  }
}
