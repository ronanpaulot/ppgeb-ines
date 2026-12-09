import { Module } from '@nestjs/common';
import { HistoricoTipoVinculoController } from './historico-tipo-vinculo.controller';
import { HistoricoTipoVinculoService } from './historico-tipo-vinculo.service';

@Module({
  controllers: [HistoricoTipoVinculoController],
  providers: [HistoricoTipoVinculoService]
})
export class HistoricoTipoVinculoModule {}
