import { IsNotEmpty, IsDateString } from 'class-validator';

export class EncerrarHistoricoTipoVinculoDto {
  @IsDateString({}, { message: 'Data de término deve ser uma data válida.' })
  @IsNotEmpty({ message: 'A data deve ser preenchida.' })
  dataTermino!: string;
}
