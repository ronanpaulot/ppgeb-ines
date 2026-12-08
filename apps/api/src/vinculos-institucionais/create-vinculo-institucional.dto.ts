import { IsNotEmpty, IsInt, IsDateString, IsString } from 'class-validator';

export class CreateVinculoInstitucionalDto {
  @IsInt({ message: 'O identificador deve ser um número inteiro.'})
  @IsNotEmpty({ message: 'O identificador deve ser preenchido.' })
  pessoaId!: number;

  @IsInt({ message: 'O identificador deve ser um número inteiro.'})
  @IsNotEmpty({ message: 'O identificador deve ser preenchido.' })
  instituicaoId!: number;

  @IsDateString({}, { message: 'Data de início deve ser uma data válida.' })
  @IsNotEmpty({ message: 'A data deve ser preenchida.' })
  dataInicio!: string;


}
