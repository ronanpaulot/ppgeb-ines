import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreatePeriodoLetivoDto } from './create-periodo-letivo.dto';

@Injectable()
export class PeriodosLetivosService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.periodoLetivo.findMany({
      orderBy: [{ ano: 'desc' }, { semestre: 'desc' }],
    });
  }

  async cadastrar(dados: CreatePeriodoLetivoDto) {
    const dataInicio = new Date(dados.dataInicio);
    const dataFim = new Date(dados.dataFim);
    const inicioMatriculas = new Date(dados.inicioMatriculas);
    const fimMatriculas = new Date(dados.fimMatriculas);

    if (dataInicio > dataFim) {
      throw new BadRequestException(
        'A data de início do período deve ser anterior à data de fim.',
      );
    }

    if (inicioMatriculas > fimMatriculas) {
      throw new BadRequestException(
        'O início das matrículas deve ser anterior ao encerramento das matrículas.',
      );
    }

    try {
      return await this.prismaService.periodoLetivo.create({
        data: {
          ano: dados.ano,
          semestre: dados.semestre,
          dataInicio,
          dataFim,
          inicioMatriculas,
          fimMatriculas,
        },
      });
    } catch (erro) {
      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2002'
      ) {
        throw new ConflictException('Esse período letivo já está cadastrado.');
      }

      throw erro;
    }
  }

  async abrir(id: number) {
    const periodo = await this.prismaService.periodoLetivo.findUnique({
      where: { id },
    });

    if (!periodo) {
      throw new NotFoundException('Período letivo não encontrado.');
    }

    if (periodo.situacao !== 'PLANEJADO') {
      throw new ConflictException(
        'Somente períodos planejados podem ser abertos.',
      );
    }

    return this.prismaService.periodoLetivo.update({
      where: { id },
      data: {
        situacao: 'EM_ANDAMENTO',
      },
    });
  }

  async encerrar(id: number) {
    const periodo = await this.prismaService.periodoLetivo.findUnique({
      where: { id },
    });

    if (!periodo) {
      throw new NotFoundException('Período letivo não encontrado.');
    }

    if (periodo.situacao !== 'EM_ANDAMENTO') {
      throw new ConflictException(
        'Somente períodos em andamento podem ser encerrados.',
      );
    }

    return this.prismaService.periodoLetivo.update({
      where: { id },
      data: {
        situacao: 'ENCERRADO',
      },
    });
  }
}
