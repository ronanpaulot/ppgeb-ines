
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateAlunoDto {
  @IsString({ message: 'O nome deve ser um texto.' })
  @IsNotEmpty({ message: 'O nome é obrigatório.' })
  nome!: string;

  @IsString({ message: 'A matrícula deve ser um texto.' })
  @IsNotEmpty({ message: 'A matrícula é obrigatória.' })
  matricula!: string;
}
