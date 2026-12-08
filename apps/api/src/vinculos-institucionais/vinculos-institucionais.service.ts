import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreateVinculoInstitucionalDto } from './create-vinculo-institucional.dto';

@Injectable()
export class VinculosInstitucionaisService {
    constructor(private readonly prismaService: PrismaService){};

    async listarTodos() {
        const vinculosInstitucionais = await this.prismaService.vinculoInstitucional.findMany({
            include: {
                pessoa: true,
                instituicao: true,
            },
            orderBy: {
                pessoa: {
                    nome: 'asc',
                }    
            },
        });



        return vinculosInstitucionais;
    }

    async buscarPorPessoaId(id: number) {
        const pessoa = await this.prismaService.pessoa.findUnique({
          where: {
            id,
          },
        });
    
        if (!pessoa) {
          throw new NotFoundException('Pessoa não encontrada.');
        }

        return pessoa;

      }

      async buscarPorInstituicaoId(id: number) {
        const instituicao = await this.prismaService.instituicao.findUnique({
          where: {
            id,
          },
        });
    
        if (!instituicao) {
          throw new NotFoundException('Instituição não encontrada.');
        }

        return instituicao;
      }


    async cadastrar(dados: CreateVinculoInstitucionalDto) {
        const pessoa = await this.buscarPorPessoaId(dados.pessoaId);
        const instituicao = await this.buscarPorInstituicaoId(dados.instituicaoId);
        const dataInicio = new Date(dados.dataInicio);
        const vinculoExistente =
            await this.prismaService.vinculoInstitucional.findFirst({
                where: {
                    pessoaId: pessoa.id,
                    instituicaoId: instituicao.id,
                    dataTermino: null,
                },
            });

        if (vinculoExistente) {
            throw new ConflictException(
                'Já existe um vínculo institucional aberto para esta pessoa nesta instituição.',
            );
        }        
        try { 
            return await this.prismaService.vinculoInstitucional.create({
            data:{
                pessoaId: pessoa.id,
                instituicaoId: instituicao.id,
                dataInicio: dataInicio,
            },
            include:{
                pessoa: true,
                instituicao: true,
            },
        });
        } catch (erro){
            if (
                erro instanceof Prisma.PrismaClientKnownRequestError &&
                erro.code === 'P2002'
              ) {
                throw new ConflictException('Vínculo institucional já cadastrado.');
              }
              throw erro;
        }
    }

}

