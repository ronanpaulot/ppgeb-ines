import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

import { CreateAlunoTurmaDto } from './create-aluno-turma.dto';
import { AtualizarSituacaoAlunoTurmaDto } from './atualizar-situacao-aluno-turma.dto';

@Injectable()
export class AlunosTurmasService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.alunoTurma.findMany({
      include: {
        aluno: {
          include: {
            pessoa: true,
          },
        },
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

  async cadastrar(dados: CreateAlunoTurmaDto) {
    const aluno = await this.prismaService.aluno.findUnique({
      where: {
        id: dados.alunoId,
      },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado.');
    }

    const turma = await this.prismaService.turma.findUnique({
      where: {
        id: dados.turmaId,
      },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada.');
    }

    try {
      return await this.prismaService.alunoTurma.create({
        data: {
          aluno: {
            connect: {
              id: dados.alunoId,
            },
          },
          turma: {
            connect: {
              id: dados.turmaId,
            },
          },
        },
        include: {
          aluno: {
            include: {
              pessoa: true,
            },
          },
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
    } catch (erro) {
      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2002'
      ) {
        throw new ConflictException(
          'Esse aluno já está matriculado nesta turma.',
        );
      }

      throw erro;
    }
  }

  async atualizarSituacao(id: number, dados: AtualizarSituacaoAlunoTurmaDto) {
    try {
      return await this.prismaService.alunoTurma.update({
        where: {
          id,
        },
        data: {
          situacao: dados.situacao,
        },
        include: {
          aluno: {
            include: {
              pessoa: true,
            },
          },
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
    } catch (erro) {
      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2025'
      ) {
        throw new NotFoundException('Matrícula em turma não encontrada.');
      }

      throw erro;
    }
  }
}
