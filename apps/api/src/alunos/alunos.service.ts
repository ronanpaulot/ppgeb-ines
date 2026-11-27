
import {
  Injectable,
  NotFoundException,
  BadRequestException,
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

  cadastrar(dados: CreateAlunoDto) {
    return this.prisma.aluno.create({
      data: dados,
    });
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
