
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateAlunoDto } from './create-aluno.dto';
import { UpdateAlunoDto } from './update-aluno.dto';

@Injectable()
export class AlunosService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  listarTodos() {
    return this.prisma.aluno.findMany({
      orderBy: {
        nome: 'asc',
      },
    });
  }

  async buscarPorId(id: number) {
    const aluno = await this.prisma.aluno.findUnique({
      where: {
        id,
      },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado.');
    }

    return aluno;
  }

  async cadastrar(dados: CreateAlunoDto) {
  try {
    return await this.prisma.$transaction(async (tx) => {
      const sequencia = await tx.matriculaSequencia.upsert({
        where: {
          anoIngresso: dados.anoIngresso,
        },
        create: {
          anoIngresso: dados.anoIngresso,
          ultimoSequencial: 1,
        },
        update: {
          ultimoSequencial: {
            increment: 1,
          },
        },
      });

      const matricula = `30.${dados.anoIngresso}.${String(
        sequencia.ultimoSequencial,
      ).padStart(2, '0')}`;

      return tx.aluno.create({
        data: {
          nome: dados.nome,
          matricula,
          anoIngresso: dados.anoIngresso,
          ...(dados.situacao ? { situacao: dados.situacao } : {}),
        },
      });
    });
  } catch (erro) {
    if (
      typeof erro === 'object' &&
      erro !== null &&
      'code' in erro &&
      erro.code === 'P2002'
    ) {
      throw new ConflictException(
        'Já existe um aluno cadastrado com esta matrícula.',
      );
    }

    throw erro;
  }
  }

  async atualizar(id: number, dados: UpdateAlunoDto) {
    await this.buscarPorId(id);

    if (Object.keys(dados).length === 0) {
      throw new BadRequestException(
        'Informe ao menos um campo para atualizar.',
      );
    }

    return this.prisma.aluno.update({
      where: {
        id,
      },
      data: dados,
    });
  }

  async excluir(id: number) {
    await this.buscarPorId(id);

    return this.prisma.aluno.delete({
      where: {
        id,
      },
    });
  }
}
