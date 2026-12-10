import { Module } from '@nestjs/common';

import { OfertasDisciplinasController } from './ofertas-disciplinas.controller';
import { OfertasDisciplinasService } from './ofertas-disciplinas.service';

@Module({
  controllers: [OfertasDisciplinasController],
  providers: [OfertasDisciplinasService],
})
export class OfertasDisciplinasModule {}
