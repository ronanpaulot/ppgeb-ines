import { Module } from '@nestjs/common';

import { PreRequisitosDisciplinasController } from './pre-requisitos-disciplinas.controller';
import { PreRequisitosDisciplinasService } from './pre-requisitos-disciplinas.service';

@Module({
  controllers: [PreRequisitosDisciplinasController],
  providers: [PreRequisitosDisciplinasService],
})
export class PreRequisitosDisciplinasModule {}
