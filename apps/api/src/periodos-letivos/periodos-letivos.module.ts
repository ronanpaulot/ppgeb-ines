import { Module } from '@nestjs/common';
import { PeriodosLetivosController } from './periodos-letivos.controller';
import { PeriodosLetivosService } from './periodos-letivos.service';

@Module({
  controllers: [PeriodosLetivosController],
  providers: [PeriodosLetivosService],
})
export class PeriodosLetivosModule {}
