import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreateTurmaDto } from './create-turma.dto';

@Injectable()
export class TurmasService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.turma.findMany({
      include: {
        ofertaDisciplina: {
          include: {
            disciplina: true,
            periodoLetivo: true,
          },
        },
      },
      orderBy: [
        {
          ofertaDisciplinaId: 'asc',
        },
        {
          codigo: 'asc',
        },
      ],
    });
  }

  async cadastrar(dados: CreateTurmaDto) {
    try {
      return await this.prismaService.turma.create({
        data: {
          codigo: dados.codigo,
          ofertaDisciplina: {
            connect: {
              id: dados.ofertaDisciplinaId,
            },
          },
        },
        include: {
          ofertaDisciplina: {
            include: {
              disciplina: true,
              periodoLetivo: true,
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
          'Já existe uma turma com esse código nesta oferta.',
        );
      }

      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2025'
      ) {
        throw new NotFoundException('Oferta de disciplina não encontrada.');
      }

      throw erro;
    }
  }
}
