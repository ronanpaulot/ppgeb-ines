import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AlunosModule } from './alunos/alunos.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { InstituicoesModule } from './instituicoes/instituicoes.module';
import { TiposVinculoInstitucionalModule } from './tipos-vinculo-institucional/tipos-vinculo-institucional.module';
import { VinculosInstitucionaisModule } from './vinculos-institucionais/vinculos-institucionais.module';
import { HistoricoTipoVinculoModule } from './historico-tipo-vinculo/historico-tipo-vinculo.module';
import { DepartamentosModule } from './departamentos/departamentos.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AlunosModule,
    InstituicoesModule,
    TiposVinculoInstitucionalModule,
    VinculosInstitucionaisModule,
    HistoricoTipoVinculoModule,
    DepartamentosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}