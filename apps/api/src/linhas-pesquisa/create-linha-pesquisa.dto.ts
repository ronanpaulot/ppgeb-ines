import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateLinhaPesquisaDto {
  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsInt()
  areaConcentracaoId: number;
}
