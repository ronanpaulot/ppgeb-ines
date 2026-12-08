import { Module } from '@nestjs/common';
import { VinculosInstitucionaisController } from './vinculos-institucionais.controller';
import { VinculosInstitucionaisService } from './vinculos-institucionais.service';

@Module({
  controllers: [VinculosInstitucionaisController],
  providers: [VinculosInstitucionaisService]
})
export class VinculosInstitucionaisModule {}
