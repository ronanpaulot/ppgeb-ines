import { Controller, Get, Post, Body } from '@nestjs/common';
import { LinhasPesquisaService } from './linhas-pesquisa.service';
import { CreateLinhaPesquisaDto } from './create-linha-pesquisa.dto';

@Controller('linhas-pesquisa')
export class LinhasPesquisaController {
  constructor(private readonly linhasPesquisaService: LinhasPesquisaService) {}

  @Get()
  listarTodos() {
    return this.linhasPesquisaService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateLinhaPesquisaDto) {
    return this.linhasPesquisaService.cadastrar(dados);
  }
}
