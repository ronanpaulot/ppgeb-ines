import { Controller, Get, Post, Body } from '@nestjs/common';
import { DepartamentosService } from './departamentos.service';
import { CreateDepartamentoDto } from './create-departamento.dto';

@Controller('departamentos')
export class DepartamentosController {
  constructor(private readonly departamentosService: DepartamentosService) {}

  @Get()
  listarTodos() {
    return this.departamentosService.listarTodos();
  }

  @Post()
  cadastrar(@Body() dados: CreateDepartamentoDto) {
    return this.departamentosService.cadastrar(dados);
  }
}
