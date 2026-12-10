import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreateDisciplinaDto } from './create-disciplina.dto';

@Injectable()
export class DisciplinasService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.disciplina.findMany({
      include: {
        curso: true,
        linhaPesquisa: true,
      },
      orderBy: {
        nome: 'asc',
      },
    });
  }

  async cadastrar(dados: CreateDisciplinaDto) {
    try {
      return await this.prismaService.disciplina.create({
        data: {
          codigo: dados.codigo,
          nome: dados.nome,
          ementa: dados.ementa,
          cargaHoraria: dados.cargaHoraria,
          creditos: dados.creditos,

          curso: {
            connect: {
              id: dados.cursoId,
            },
          },

          linhaPesquisa:
            dados.linhaPesquisaId != null
              ? {
                  connect: {
                    id: dados.linhaPesquisaId,
                  },
                }
              : undefined,
        },
      });
    } catch (erro) {
      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2002'
      ) {
        throw new ConflictException(
          'Já existe uma disciplina com esse código ou nome neste curso.',
        );
      }

      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2025'
      ) {
        throw new NotFoundException(
          'Curso ou linha de pesquisa não encontrado.',
        );
      }

      throw erro;
    }
  }
}
