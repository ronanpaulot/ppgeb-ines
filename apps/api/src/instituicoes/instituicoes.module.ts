import { Module } from '@nestjs/common';
import { InstituicoesController } from './instituicoes.controller';
import { InstituicoesService } from './instituicoes.service';

@Module({
  controllers: [InstituicoesController],
  providers: [InstituicoesService]
})
export class InstituicoesModule {}
