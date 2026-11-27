
import { Injectable } from '@nestjs/common';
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

  buscarPorId(id: number) {
  return this.prisma.aluno.findUnique({
    where: {
      id,
    },
  });
}

  cadastrar(dados: CreateAlunoDto) {
    return this.prisma.aluno.create({
      data: dados,
    });
  }

  atualizar(id: number, dados: UpdateAlunoDto){
    return this.prisma.aluno.update({
      where: {
        id,
      },
      data: dados,
    });
  }

  excluir(id: number){
    return this.prisma.aluno.delete({
      where: {
        id,
      },
    });
  }

}
