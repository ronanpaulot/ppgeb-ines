import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreateCursoDto } from './create-curso.dto';

@Injectable()
export class CursosService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    return this.prismaService.curso.findMany({
      include: {
        departamento: {
          include: {
            instituicao: true,
          },
        },
      },
      orderBy: {
        nome: 'asc',
      },
    });
  }

  async cadastrar(dados: CreateCursoDto) {
    try {
      return await this.prismaService.curso.create({
        data: {
          siglaGeral: dados.siglaGeral,
          tipoCurso: dados.tipoCurso,
          nomePrograma: dados.nomePrograma,
          siglaPrograma: dados.siglaPrograma,
          nome: dados.nome,
          grau: dados.grau,
          turnos: dados.turnos,
          modalidade: dados.modalidade,
          areaBasica: dados.areaBasica,
          areaAvaliacao: dados.areaAvaliacao,
          departamento: {
            connect: {
              id: dados.departamentoId,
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
          'Já existe um curso com esse nome neste departamento.',
        );
      }

      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2025'
      ) {
        throw new NotFoundException('Departamento não encontrado.');
      }

      throw erro;
    }
  }
}
