
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsIn,
} from 'class-validator';

export class CreateAlunoDto {
  @IsString({ message: 'O nome deve ser um texto.' })
  @IsNotEmpty({ message: 'O nome é obrigatório.' })
  nome!: string;

  @IsString({ message: 'A matrícula deve ser um texto.' })
  @IsNotEmpty({ message: 'A matrícula é obrigatória.' })
  matricula!: string;

  @IsOptional()
  @IsString()
  @IsIn(
    ['Ativo', 'Inativo', 'Concluído'],
    {
      message:
        'A situação deve ser Ativo, Inativo ou Concluído.',
    },
  )
  situacao?: string;
}
