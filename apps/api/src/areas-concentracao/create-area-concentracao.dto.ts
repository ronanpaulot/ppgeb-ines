import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateAreaConcentracaoDto {
  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsInt()
  cursoId: number;
}
