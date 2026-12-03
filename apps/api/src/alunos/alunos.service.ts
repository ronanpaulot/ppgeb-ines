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
  constructor(private readonly prisma: PrismaService) {}

  async listarTodos() {
    const alunos = await this.prisma.aluno.findMany({
      include: {
        pessoa: true,
      },
      orderBy: {
        pessoa: {
          nome: 'asc',
        },
      },
    });

    return alunos.map(({ pessoa, ...aluno }) => ({
      ...aluno,
      nome: pessoa.nome,
    }));
  }

  async buscarPorId(id: number) {
    const aluno = await this.prisma.aluno.findUnique({
      where: {
        id,
      },
      include: {
        pessoa: true,
      },
    });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado.');
    }

    const { pessoa, ...dadosAluno} = aluno;

    return {
      ...dadosAluno,
      nome: pessoa.nome,
    };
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

        const pessoa = await tx.pessoa.create({
          data: {
            nome: dados.nome,
          },
        });

        const aluno = await tx.aluno.create({
          data: {
            pessoaId: pessoa.id,
            matricula,
            anoIngresso: dados.anoIngresso,
            ...(dados.situacao ? { situacao: dados.situacao } : {}),
          },
          include: {
            pessoa: true,
          },
        });
        const { pessoa: pessoaAssociada, ...dadosAluno } = aluno;

        return {
          ...dadosAluno,
          nome: pessoaAssociada.nome,
        };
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

    const nome = dados.nome;
    const situacao = dados.situacao;

    return this.prisma.$transaction(async (tx) => {
      const alunoParaAtualizar = await tx.aluno.findUniqueOrThrow({
        where: {
          id,
        },
        select: {
          pessoaId: true,
        },
      });

      if (nome !== undefined) {
        await tx.pessoa.update({
          where: {
            id: alunoParaAtualizar.pessoaId,
          },
          data: {
            nome: nome,
          },
        });
      }

      const dadosParaAtualizar: {
        situacao?: string;
      } = {};

      if (situacao !== undefined) {
        dadosParaAtualizar.situacao = situacao;
      }

      const alunoAtualizado = await tx.aluno.update({
        where: { id },
        data: dadosParaAtualizar,
        include: { pessoa: true },
      });

      const { pessoa, ...dadosAluno } = alunoAtualizado;

      return {
        ...dadosAluno,
        nome: pessoa.nome,
      };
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
