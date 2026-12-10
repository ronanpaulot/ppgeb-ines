import { Controller, Get, Post, Body } from '@nestjs/common';
import { AreasConcentracaoService } from './areas-concentracao.service';
import { CreateAreaConcentracaoDto } from './create-area-concentracao.dto';

@Controller('areas-concentracao')
export class AreasConcentracaoController {
  constructor(
    private readonly areasConcentracaoService: AreasConcentracaoService,
  ) {}

  @Get()
  listarTodos() {
    return this.areasConcentracaoService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateAreaConcentracaoDto) {
    return this.areasConcentracaoService.cadastrar(dados);
  }
}
