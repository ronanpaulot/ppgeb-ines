import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreateDepartamentoDto } from './create-departamento.dto';

@Injectable()
export class DepartamentosService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.departamento.findMany({
      include: {
        instituicao: true,
      },
      orderBy: {
        nome: 'asc',
      },
    });
  }

  async cadastrar(dados: CreateDepartamentoDto) {
    try {
      return await this.prismaService.departamento.create({
        data: {
          nome: dados.nome,
          sigla: dados.sigla,
          instituicao: {
            connect: {
              id: dados.instituicaoId,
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
          'Já existe um departamento com esse nome ou sigla nesta instituição.',
        );
      }

      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2025'
      ) {
        throw new NotFoundException('Instituição não encontrada.');
      }

      throw erro;
    }
  }
}
