import { Controller, Get, Post, Body } from '@nestjs/common';

import { AvaliacoesService } from './avaliacoes.service';
import { CreateAvaliacaoDto } from './create-avaliacao.dto';

@Controller('avaliacoes')
export class AvaliacoesController {
  constructor(private readonly avaliacoesService: AvaliacoesService) {}

  @Get()
  listarTodos() {
    return this.avaliacoesService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateAvaliacaoDto) {
    return this.avaliacoesService.cadastrar(dados);
  }
}
