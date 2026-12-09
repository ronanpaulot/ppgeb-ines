import { IsNotEmpty, IsInt, IsDateString } from 'class-validator';

export class CreateHistoricoTipoVinculoDto {
  @IsInt({ message: 'O identificador deve ser um número inteiro.' })
  @IsNotEmpty({ message: 'O identificador deve ser preenchido.' })
  vinculoId!: number;

  @IsInt({ message: 'O identificador deve ser um número inteiro.' })
  @IsNotEmpty({ message: 'O identificador deve ser preenchido.' })
  tipoVinculoId!: number;

  @IsDateString({}, { message: 'Data de início deve ser uma data válida.' })
  @IsNotEmpty({ message: 'A data deve ser preenchida.' })
  dataInicio!: string;
}
