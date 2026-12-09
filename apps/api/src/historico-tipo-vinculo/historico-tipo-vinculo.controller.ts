import {
  Controller,
  Get,
  Body,
  Post,
  Patch,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { HistoricoTipoVinculoService } from './historico-tipo-vinculo.service';
import { CreateHistoricoTipoVinculoDto } from './create-historico-tipo-vinculo.dto';
import { EncerrarHistoricoTipoVinculoDto } from './encerrar-historico-tipo-vinculo.dto';

@Controller('historico-tipo-vinculo')
export class HistoricoTipoVinculoController {
  constructor(
    private readonly historicoTipoVinculo: HistoricoTipoVinculoService,
  ) {}

  @Get()
  listarTodos() {
    return this.historicoTipoVinculo.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateHistoricoTipoVinculoDto) {
    return this.historicoTipoVinculo.cadastrar(dados);
  }

  @Patch(':id/encerrar')
  encerrar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: EncerrarHistoricoTipoVinculoDto,
  ) {
    return this.historicoTipoVinculo.encerrar(id, dados.dataTermino);
  }
}
