
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsIn,
  Matches,
  IsInt,
  Min,
  Max,
} from 'class-validator';

export class CreateAlunoDto {
  @IsString({ message: 'O nome deve ser um texto.' })
  @IsNotEmpty({ message: 'O nome é obrigatório.' })
  nome!: string;

  @IsInt({ message: 'O ano de ingresso deve ser um número inteiro.' })
  @Min(2000)
  @Max(2100)
  anoIngresso!: number;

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
