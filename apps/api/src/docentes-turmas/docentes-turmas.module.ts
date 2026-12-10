import { Module } from '@nestjs/common';

import { DocentesTurmasController } from './docentes-turmas.controller';
import { DocentesTurmasService } from './docentes-turmas.service';

@Module({
  controllers: [DocentesTurmasController],
  providers: [DocentesTurmasService],
})
export class DocentesTurmasModule {}
