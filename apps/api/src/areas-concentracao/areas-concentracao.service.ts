import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreateAreaConcentracaoDto } from './create-area-concentracao.dto';

@Injectable()
export class AreasConcentracaoService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.areaConcentracao.findMany({
      include: {
        curso: true,
        linhasPesquisa: true,
      },
      orderBy: {
        nome: 'asc',
      },
    });
  }

  async cadastrar(dados: CreateAreaConcentracaoDto) {
    try {
      return await this.prismaService.areaConcentracao.create({
        data: {
          nome: dados.nome,
          curso: {
            connect: {
              id: dados.cursoId,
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
          'Já existe uma área de concentração com esse nome neste curso.',
        );
      }

      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2025'
      ) {
        throw new NotFoundException('Curso não encontrado.');
      }

      throw erro;
    }
  }
}
