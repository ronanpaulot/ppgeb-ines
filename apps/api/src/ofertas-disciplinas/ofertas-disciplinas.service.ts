import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreateOfertaDisciplinaDto } from './create-oferta-disciplina.dto';

@Injectable()
export class OfertasDisciplinasService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.ofertaDisciplina.findMany({
      include: {
        disciplina: true,
        periodoLetivo: true,
      },
      orderBy: [
        {
          periodoLetivo: {
            ano: 'desc',
          },
        },
        {
          periodoLetivo: {
            semestre: 'desc',
          },
        },
        {
          disciplina: {
            nome: 'asc',
          },
        },
      ],
    });
  }

  async cadastrar(dados: CreateOfertaDisciplinaDto) {
    const periodo = await this.prismaService.periodoLetivo.findUnique({
      where: {
        id: dados.periodoLetivoId,
      },
    });

    if (!periodo) {
      throw new NotFoundException('Período letivo não encontrado.');
    }

    if (periodo.situacao === 'ENCERRADO') {
      throw new BadRequestException(
        'Não é possível criar ofertas em um período letivo encerrado.',
      );
    }

    try {
      return await this.prismaService.ofertaDisciplina.create({
        data: {
          disciplina: {
            connect: {
              id: dados.disciplinaId,
            },
          },
          periodoLetivo: {
            connect: {
              id: dados.periodoLetivoId,
            },
          },
        },
        include: {
          disciplina: true,
          periodoLetivo: true,
        },
      });
    } catch (erro) {
      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2002'
      ) {
        throw new ConflictException(
          'Essa disciplina já possui uma oferta neste período letivo.',
        );
      }

      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2025'
      ) {
        throw new NotFoundException('Disciplina não encontrada.');
      }

      throw erro;
    }
  }
}
