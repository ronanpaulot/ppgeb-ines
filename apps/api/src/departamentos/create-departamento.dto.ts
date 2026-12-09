import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateDepartamentoDto {
  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsString()
  @IsNotEmpty()
  sigla: string;

  @IsInt()
  instituicaoId: number;
}
