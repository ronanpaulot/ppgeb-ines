import { Controller, Get, Post, Body, Param, Patch, ParseIntPipe } from '@nestjs/common';
import { TipoVinculoInstitucional } from '../generated/prisma/client';
import { TiposVinculoInstitucionalService } from './tipos-vinculo-institucional.service';
import { CreateTipoVinculoInstitucionalDto } from './create-tipo-vinculo-institucional.dto';

@Controller('tipos-vinculo-institucional')
export class TiposVinculoInstitucionalController {
    constructor(private readonly tipoVinculoInstitucional: TiposVinculoInstitucionalService) {}
        
    @Get()
    listarTodas() {
        return this.tipoVinculoInstitucional.listarTodas();
    }

    @Post()
      cadastrar(@Body() dados: CreateTipoVinculoInstitucionalDto) {
        return this.tipoVinculoInstitucional.cadastrar(dados);
      }

    @Patch(':id/desativar')
      desativar(
      @Param('id', ParseIntPipe) id: number,
      ){
        return this.tipoVinculoInstitucional.desativar(id);
      }

}

