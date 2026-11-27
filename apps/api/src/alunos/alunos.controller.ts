import { Body, Controller, Get, Post, Param, Put, Delete } from '@nestjs/common';
import { AlunosService } from './alunos.service';
import { CreateAlunoDto } from './create-aluno.dto';
import { UpdateAlunoDto } from './update-aluno.dto';

@Controller('alunos')
export class AlunosController {
  constructor(
    private readonly alunosService: AlunosService,
  ) {}

  @Get()
  listarTodos() {
    return this.alunosService.listarTodos();
  }

  @Get(':id')
  buscarPorId(@Param('id') id:string){
      return this.alunosService.buscarPorId(Number(id));
  }

  @Put(':id')
  atualizar(
    @Param('id') id:string,
    @Body() dados: UpdateAlunoDto,
  ) {
    return this.alunosService.atualizar(Number(id), dados)
  }

  @Delete(':id')
  excluir(@Param('id') id:string){
    return this.alunosService.excluir(Number(id));
  }  

  @Post()
  cadastrar(@Body() dados: CreateAlunoDto) {
    return this.alunosService.cadastrar(dados);
  }
}
