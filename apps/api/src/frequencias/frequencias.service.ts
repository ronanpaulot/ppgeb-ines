import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

import { CreateFrequenciaDto } from './create-frequencia.dto';
import { AtualizarFrequenciaDto } from './atualizar-frequencia.dto';

@Injectable()
export class FrequenciasService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.frequencia.findMany({
      include: {
        alunoTurma: {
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
        },
      },
      orderBy: {
        data: 'desc',
      },
    });
  }

  async cadastrar(dados: CreateFrequenciaDto) {
    const alunoTurma = await this.prismaService.alunoTurma.findUnique({
      where: {
        id: dados.alunoTurmaId,
      },
    });

    if (!alunoTurma) {
      throw new NotFoundException('Matrícula em turma não encontrada.');
    }

    try {
      return await this.prismaService.frequencia.create({
        data: {
          data: new Date(dados.data),
          situacao: dados.situacao,
          observacao: dados.observacao,
          alunoTurma: {
            connect: {
              id: dados.alunoTurmaId,
            },
          },
        },
        include: {
          alunoTurma: {
            include: {
              aluno: {
                include: {
                  pessoa: true,
                },
              },
              turma: true,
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
          'Já existe um registro de frequência para esse aluno nesta data.',
        );
      }

      throw erro;
    }
  }

  async atualizar(id: number, dados: AtualizarFrequenciaDto) {
    try {
      return await this.prismaService.frequencia.update({
        where: {
          id,
        },
        data: {
          situacao: dados.situacao,
          observacao: dados.observacao,
        },
        include: {
          alunoTurma: {
            include: {
              aluno: {
                include: {
                  pessoa: true,
                },
              },
              turma: true,
            },
          },
        },
      });
    } catch (erro) {
      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2025'
      ) {
        throw new NotFoundException('Registro de frequência não encontrado.');
      }

      throw erro;
    }
  }
}
