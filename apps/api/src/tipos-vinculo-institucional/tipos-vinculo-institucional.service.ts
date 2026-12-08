import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTipoVinculoInstitucionalDto } from './create-tipo-vinculo-institucional.dto';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class TiposVinculoInstitucionalService {
    constructor(private readonly prismaService: PrismaService){}


    async listarTodas() {
        const tiposvinculoInstitucional = await this.prismaService.tipoVinculoInstitucional.findMany({
            orderBy: {
                nome: 'asc',
            },
        });

        return tiposvinculoInstitucional;
    }

    async cadastrar(dados: CreateTipoVinculoInstitucionalDto) {
        try {    
            return await this.prismaService.tipoVinculoInstitucional.create({
                data:{
                    nome: dados.nome,
                }
            });
        } catch (erro) {
              if (
                erro instanceof Prisma.PrismaClientKnownRequestError &&
                erro.code === 'P2002'
              ) {
                throw new ConflictException('Tipo de vínculo institucional já cadastrado.');
              }
              throw erro;
        }
    }

    async desativar(id: number) {
        try {
            return await this.prismaService.tipoVinculoInstitucional.update({
            where: {
                id: id,
            },
            data: {
                ativo: false,
            },
            });
        } catch(erro){
            if (
                erro instanceof Prisma.PrismaClientKnownRequestError &&
                erro.code === "P2025"
            ) {
                throw new NotFoundException('Tipo de vínculo institucional não encontrado.')
            }
            throw erro;
        }
    }

}