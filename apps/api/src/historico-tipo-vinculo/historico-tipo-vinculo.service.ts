import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHistoricoTipoVinculoDto } from './create-historico-tipo-vinculo.dto';

@Injectable()
export class HistoricoTipoVinculoService {
  constructor(private readonly prismaService: PrismaService) {}

  async listarTodos() {
    const historicoTipoVinculo =
      await this.prismaService.historicoTipoVinculo.findMany({
        include: {
          tipoVinculo: true,
          vinculo: true,
        },
        orderBy: {
          dataInicio: 'desc',
        },
      });

    return historicoTipoVinculo;
  }

  async buscarPorTipoVinculoId(id: number) {
    const tipoVinculo =
      await this.prismaService.tipoVinculoInstitucional.findUnique({
        where: {
          id,
        },
      });

    if (!tipoVinculo) {
      throw new NotFoundException(
        'Tipo de Vínculo Institucional não encontrado.',
      );
    }

    if (!tipoVinculo.ativo) {
      throw new BadRequestException(
        'Tipo de Vínculo Institucional está desativado.',
      );
    }

    return tipoVinculo;
  }

  async buscarPorVinculoId(id: number) {
    const vinculo = await this.prismaService.vinculoInstitucional.findUnique({
      where: {
        id,
      },
    });

    if (!vinculo) {
      throw new NotFoundException('Vínculo Institucional não encontrado.');
    }

    return vinculo;
  }

  async cadastrar(dados: CreateHistoricoTipoVinculoDto) {
    const tipoVinculo = await this.buscarPorTipoVinculoId(dados.tipoVinculoId);
    const vinculo = await this.buscarPorVinculoId(dados.vinculoId);
    const dataInicio = new Date(dados.dataInicio);

    try {
      return await this.prismaService.historicoTipoVinculo.create({
        data: {
          tipoVinculoId: tipoVinculo.id,
          vinculoId: vinculo.id,
          dataInicio: dataInicio,
        },
        include: {
          tipoVinculo: true,
          vinculo: true,
        },
      });
    } catch (erro) {
      if (
        erro instanceof Prisma.PrismaClientKnownRequestError &&
        erro.code === 'P2002'
      ) {
        throw new ConflictException(
          'Já existe um histórico aberto para este tipo de vínculo institucional.',
        );
      }
      throw erro;
    }
  }

  async encerrar(id: number, dataTermino: string) {
    const historico = await this.prismaService.historicoTipoVinculo.findUnique({
      where: {
        id: id,
      },
    });
    if (!historico) {
      throw new NotFoundException(
        'Histórico de tipo de vínculo não encontrado.',
      );
    }
    if (historico.dataTermino !== null) {
      throw new ConflictException(
        'Esse histórico já teve sua data de término preenchida.',
      );
    }
    return this.prismaService.historicoTipoVinculo.update({
      where: {
        id: id,
      },
      include: {
        tipoVinculo: true,
        vinculo: true,
      },
      data: {
        dataTermino: new Date(dataTermino),
      },
    });
  }
}
