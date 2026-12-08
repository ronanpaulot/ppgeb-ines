
import { Body, Controller, Get, Post } from '@nestjs/common';
import { VinculosInstitucionaisService } from './vinculos-institucionais.service';
import { CreateVinculoInstitucionalDto } from './create-vinculo-institucional.dto';

@Controller('vinculos-institucionais')
export class VinculosInstitucionaisController {
  constructor(
    private readonly vinculosInstitucionais: VinculosInstitucionaisService,
  ) {}

  @Get()
  listarTodos() {
    return this.vinculosInstitucionais.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateVinculoInstitucionalDto) {
    return this.vinculosInstitucionais.cadastrar(dados);
  }
}
