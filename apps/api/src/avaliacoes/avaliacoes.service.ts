import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

import { CreateAvaliacaoDto } from './create-avaliacao.dto';

@Injectable()
export class AvaliacoesService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.avaliacao.findMany({
      include: {
        turma: {
          include: {
            ofertaDisciplina: {
              include: {
                disciplina: true,
                periodoLetivo: true,
              },
            },
          },
        },
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  async cadastrar(dados: CreateAvaliacaoDto) {
    const turma = await this.prismaService.turma.findUnique({
      where: {
        id: dados.turmaId,
      },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada.');
    }

    return this.prismaService.avaliacao.create({
      data: {
        nome: dados.nome,
        descricao: dados.descricao,
        turma: {
          connect: {
            id: dados.turmaId,
          },
        },
      },
      include: {
        turma: {
          include: {
            ofertaDisciplina: {
              include: {
                disciplina: true,
                periodoLetivo: true,
              },
            },
          },
        },
      },
    });
  }
}
