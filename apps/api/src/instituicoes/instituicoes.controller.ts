import { Controller, Get, Put, Post, Body } from '@nestjs/common';
import { InstituicoesService } from './instituicoes.service';
import { CreateInstituicaoDto } from './create-instituicao.dto';

@Controller('instituicoes')
export class InstituicoesController {
  constructor(private readonly instituicoesService: InstituicoesService) {}

  @Get()
  listarTodas() {
    return this.instituicoesService.listarTodas();
  }

  @Post()
  cadastrar(@Body() dados: CreateInstituicaoDto) {
    return this.instituicoesService.cadastrar(dados);
  }
}
