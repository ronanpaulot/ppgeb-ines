import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreateLinhaPesquisaDto } from './create-linha-pesquisa.dto';

@Injectable()
export class LinhasPesquisaService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.linhaPesquisa.findMany({
      include: {
        areaConcentracao: {
          include: {
            curso: true,
          },
        },
      },
      orderBy: {
        nome: 'asc',
      },
    });
  }

  async cadastrar(dados: CreateLinhaPesquisaDto) {
    try {
      return await this.prismaService.linhaPesquisa.create({
        data: {
          nome: dados.nome,
          areaConcentracao: {
            connect: {
              id: dados.areaConcentracaoId,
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
          'Já existe uma linha de pesquisa com esse nome nesta área de concentração.',
        );
      }

      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2025'
      ) {
        throw new NotFoundException('Área de concentração não encontrada.');
      }

      throw erro;
    }
  }
}
