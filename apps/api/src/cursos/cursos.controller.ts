import { Controller, Get, Post, Body } from '@nestjs/common';
import { CursosService } from './cursos.service';
import { CreateCursoDto } from './create-curso.dto';

@Controller('cursos')
export class CursosController {
  constructor(private readonly cursosService: CursosService) {}

  @Get()
  listarTodos() {
    return this.cursosService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateCursoDto) {
    return this.cursosService.cadastrar(dados);
  }
}
