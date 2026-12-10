import { Module } from '@nestjs/common';
import { AreasConcentracaoController } from './areas-concentracao.controller';
import { AreasConcentracaoService } from './areas-concentracao.service';

@Module({
  controllers: [AreasConcentracaoController],
  providers: [AreasConcentracaoService],
})
export class AreasConcentracaoModule {}
