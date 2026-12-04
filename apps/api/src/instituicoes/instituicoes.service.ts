import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInstituicaoDto } from './create-instituicao.dto';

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
    return await this.prismaService.instituicao.create({
      data: {
        nome: dados.nome,
        sigla: dados.sigla,
      },
    });
  }
}
