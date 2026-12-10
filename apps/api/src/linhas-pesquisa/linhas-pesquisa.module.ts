import { Module } from '@nestjs/common';
import { LinhasPesquisaController } from './linhas-pesquisa.controller';
import { LinhasPesquisaService } from './linhas-pesquisa.service';

@Module({
  controllers: [LinhasPesquisaController],
  providers: [LinhasPesquisaService],
})
export class LinhasPesquisaModule {}
