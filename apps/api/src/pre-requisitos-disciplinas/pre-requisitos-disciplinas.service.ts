import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreatePreRequisitoDisciplinaDto } from './create-pre-requisito-disciplina.dto';

@Injectable()
export class PreRequisitosDisciplinasService {
  constructor(private prisma: PrismaService) {}

  async listarTodos() {
    return this.prisma.preRequisitoDisciplina.findMany({
      include: {
        disciplina: true,
        preRequisito: true,
      },
      orderBy: {
        disciplinaId: 'asc',
      },
    });
  }

  async cadastrar(dados: CreatePreRequisitoDisciplinaDto) {
    if (dados.disciplinaId === dados.preRequisitoId) {
      throw new BadRequestException(
        'Uma disciplina não pode ser pré-requisito dela mesma.',
      );
    }

    const disciplina = await this.prisma.disciplina.findUnique({
      where: { id: dados.disciplinaId },
    });

    if (!disciplina) {
      throw new NotFoundException('Disciplina não encontrada.');
    }

    const preRequisito = await this.prisma.disciplina.findUnique({
      where: { id: dados.preRequisitoId },
    });

    if (!preRequisito) {
      throw new NotFoundException('Pré-requisito não encontrado.');
    }

    try {
      return await this.prisma.preRequisitoDisciplina.create({
        data: {
          disciplinaId: dados.disciplinaId,
          preRequisitoId: dados.preRequisitoId,
        },
        include: {
          disciplina: true,
          preRequisito: true,
        },
      });
    } catch (erro) {
      if (
        typeof erro === 'object' &&
        erro !== null &&
        'code' in erro &&
        erro.code === 'P2002'
      ) {
        throw new ConflictException(
          'Esse pré-requisito já está cadastrado para esta disciplina.',
        );
      }

      throw erro;
    }
  }
}
