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
import { CursosService } from './cursos/cursos.service';
import { CursosController } from './cursos/cursos.controller';
import { CursosModule } from './cursos/cursos.module';
import { AreasConcentracaoModule } from './areas-concentracao/areas-concentracao.module';
import { LinhasPesquisaModule } from './linhas-pesquisa/linhas-pesquisa.module';
import { DisciplinasService } from './disciplinas/disciplinas.service';
import { DisciplinasController } from './disciplinas/disciplinas.controller';
import { DisciplinasModule } from './disciplinas/disciplinas.module';
import { PeriodosLetivosService } from './periodos-letivos/periodos-letivos.service';
import { PeriodosLetivosController } from './periodos-letivos/periodos-letivos.controller';
import { PeriodosLetivosModule } from './periodos-letivos/periodos-letivos.module';
import { OfertasDisciplinasService } from './ofertas-disciplinas/ofertas-disciplinas.service';
import { OfertasDisciplinasController } from './ofertas-disciplinas/ofertas-disciplinas.controller';
import { OfertasDisciplinasModule } from './ofertas-disciplinas/ofertas-disciplinas.module';
import { TurmasService } from './turmas/turmas.service';
import { TurmasController } from './turmas/turmas.controller';
import { TurmasModule } from './turmas/turmas.module';
import { DocentesTurmasService } from './docentes-turmas/docentes-turmas.service';
import { DocentesTurmasController } from './docentes-turmas/docentes-turmas.controller';
import { DocentesTurmasModule } from './docentes-turmas/docentes-turmas.module';
import { DocentesService } from './docentes/docentes.service';
import { DocentesController } from './docentes/docentes.controller';
import { DocentesModule } from './docentes/docentes.module';
import { AlunosTurmasService } from './alunos-turmas/alunos-turmas.service';
import { AlunosTurmasController } from './alunos-turmas/alunos-turmas.controller';
import { AlunosTurmasModule } from './alunos-turmas/alunos-turmas.module';
import { NotasService } from './notas/notas.service';
import { NotasController } from './notas/notas.controller';
import { NotasModule } from './notas/notas.module';
import { AvaliacoesService } from './avaliacoes/avaliacoes.service';
import { AvaliacoesController } from './avaliacoes/avaliacoes.controller';
import { AvaliacoesModule } from './avaliacoes/avaliacoes.module';
import { FrequenciasService } from './frequencias/frequencias.service';
import { FrequenciasController } from './frequencias/frequencias.controller';
import { FrequenciasModule } from './frequencias/frequencias.module';
import { PreRequisitosDisciplinasService } from './pre-requisitos-disciplinas/pre-requisitos-disciplinas.service';
import { PreRequisitosDisciplinasController } from './pre-requisitos-disciplinas/pre-requisitos-disciplinas.controller';
import { PreRequisitosDisciplinasModule } from './pre-requisitos-disciplinas/pre-requisitos-disciplinas.module';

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
    CursosModule,
    AreasConcentracaoModule,
    LinhasPesquisaModule,
    DisciplinasModule,
    PeriodosLetivosModule,
    OfertasDisciplinasModule,
    TurmasModule,
    DocentesTurmasModule,
    DocentesModule,
    AlunosTurmasModule,
    NotasModule,
    AvaliacoesModule,
    FrequenciasModule,
    PreRequisitosDisciplinasModule,
  ],
  controllers: [AppController, CursosController, DisciplinasController, PeriodosLetivosController, OfertasDisciplinasController, TurmasController, DocentesTurmasController, DocentesController, AlunosTurmasController, NotasController, AvaliacoesController, FrequenciasController, PreRequisitosDisciplinasController],
  providers: [AppService, CursosService, DisciplinasService, PeriodosLetivosService, OfertasDisciplinasService, TurmasService, DocentesTurmasService, DocentesService, AlunosTurmasService, NotasService, AvaliacoesService, FrequenciasService, PreRequisitosDisciplinasService],
})
export class AppModule {}
