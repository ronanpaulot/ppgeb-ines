import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

import { CreateNotaDto } from './create-nota.dto';

@Injectable()
export class NotasService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.nota.findMany({
      include: {
        avaliacao: {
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
        },
        alunoTurma: {
          include: {
            aluno: {
              include: {
                pessoa: true,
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

  async cadastrar(dados: CreateNotaDto) {
    const avaliacao = await this.prismaService.avaliacao.findUnique({
      where: {
        id: dados.avaliacaoId,
      },
    });

    if (!avaliacao) {
      throw new NotFoundException('Avaliação não encontrada.');
    }

    const alunoTurma = await this.prismaService.alunoTurma.findUnique({
      where: {
        id: dados.alunoTurmaId,
      },
    });

    if (!alunoTurma) {
      throw new NotFoundException('Matrícula em turma não encontrada.');
    }

    if (avaliacao.turmaId !== alunoTurma.turmaId) {
      throw new ConflictException(
        'O aluno não está matriculado na turma desta avaliação.',
      );
    }

    try {
      return await this.prismaService.nota.create({
        data: {
          valor: dados.valor,
          avaliacao: {
            connect: {
              id: dados.avaliacaoId,
            },
          },
          alunoTurma: {
            connect: {
              id: dados.alunoTurmaId,
            },
          },
        },
        include: {
          avaliacao: true,
          alunoTurma: {
            include: {
              aluno: {
                include: {
                  pessoa: true,
                },
              },
            },
          },
        },
      });
    } catch (erro) {
      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2002'
      ) {
        throw new ConflictException(
          'Esse aluno já possui uma nota nesta avaliação.',
        );
      }

      throw erro;
    }
  }
}
