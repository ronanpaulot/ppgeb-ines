
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsIn,
} from 'class-validator';

export class UpdateAlunoDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  nome?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  matricula?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @IsIn(
    ['Ativo', 'Inativo', 'Concluído'],
    {
      message:
        'A situação deve ser Ativo, Inativo ou Concluído.',
    },
  )
  situacao?: string;
}
