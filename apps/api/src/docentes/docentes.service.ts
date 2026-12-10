import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreateDocenteDto } from './create-docente.dto';

@Injectable()
export class DocentesService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.docente.findMany({
      include: {
        pessoa: true,
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  async cadastrar(dados: CreateDocenteDto) {
    const pessoa = await this.prismaService.pessoa.findUnique({
      where: {
        id: dados.pessoaId,
      },
    });

    if (!pessoa) {
      throw new NotFoundException('Pessoa não encontrada.');
    }

    try {
      return await this.prismaService.docente.create({
        data: {
          pessoa: {
            connect: {
              id: dados.pessoaId,
            },
          },
        },
        include: {
          pessoa: true,
        },
      });
    } catch (erro) {
      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2002'
      ) {
        throw new ConflictException(
          'Essa pessoa já está cadastrada como docente.',
        );
      }

      throw erro;
    }
  }
}
