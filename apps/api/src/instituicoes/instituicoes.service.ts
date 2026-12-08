import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInstituicaoDto } from './create-instituicao.dto';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class InstituicoesService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodas() {
    const instituicoes = await this.prismaService.instituicao.findMany({
      orderBy: {
        nome: 'asc',
      },
    });

    return instituicoes;
  }

  async cadastrar(dados: CreateInstituicaoDto) {
    try {
      return await this.prismaService.instituicao.create({
        data: {
          nome: dados.nome,
          sigla: dados.sigla,
        },
      });
    } catch (erro) {
      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2002'
      ) {
        throw new ConflictException('Instituição já cadastrada.');
      }
      throw erro;
    }
  }
}
