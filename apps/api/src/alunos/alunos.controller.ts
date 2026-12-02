import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Put,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { AlunosService } from './alunos.service';
import { CreateAlunoDto } from './create-aluno.dto';
import { UpdateAlunoDto } from './update-aluno.dto';

@Controller('alunos')
export class AlunosController {
  constructor(private readonly alunosService: AlunosService) {}

  @Get()
  listarTodos() {
    return this.alunosService.listarTodos();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.alunosService.buscarPorId(id);
  }

  @Put(':id')
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: UpdateAlunoDto,
  ) {
    return this.alunosService.atualizar(id, dados);
  }

  @Delete(':id')
  excluir(@Param('id', ParseIntPipe) id: number) {
    return this.alunosService.excluir(id);
  }

  @Post()
  cadastrar(@Body() dados: CreateAlunoDto) {
    return this.alunosService.cadastrar(dados);
  }
}
