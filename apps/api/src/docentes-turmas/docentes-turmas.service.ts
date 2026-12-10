import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreateDocenteTurmaDto } from './create-docente-turma.dto';

@Injectable()
export class DocentesTurmasService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.docenteTurma.findMany({
      include: {
        docente: true,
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
      orderBy: [
        {
          turmaId: 'asc',
        },
        {
          docenteId: 'asc',
        },
      ],
    });
  }

  async cadastrar(dados: CreateDocenteTurmaDto) {
    const turma = await this.prismaService.turma.findUnique({
      where: {
        id: dados.turmaId,
      },
    });

    if (!turma) {
      throw new NotFoundException('Turma não encontrada.');
    }

    const docente = await this.prismaService.docente.findUnique({
      where: {
        id: dados.docenteId,
      },
    });

    if (!docente) {
      throw new NotFoundException('Docente não encontrado.');
    }

    try {
      return await this.prismaService.docenteTurma.create({
        data: {
          turma: {
            connect: {
              id: dados.turmaId,
            },
          },
          docente: {
            connect: {
              id: dados.docenteId,
            },
          },
        },
        include: {
          docente: true,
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
          'Esse docente já está associado a esta turma.',
        );
      }

      throw erro;
    }
  }
}
