import { Module } from '@nestjs/common';
import { TiposVinculoInstitucionalController } from './tipos-vinculo-institucional.controller';
import { TiposVinculoInstitucionalService } from './tipos-vinculo-institucional.service';

@Module({
  controllers: [TiposVinculoInstitucionalController],
  providers: [TiposVinculoInstitucionalService]
})
export class TiposVinculoInstitucionalModule {}
