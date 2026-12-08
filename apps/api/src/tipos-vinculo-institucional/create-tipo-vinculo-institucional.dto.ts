import { IsNotEmpty, IsString } from 'class-validator';

export class CreateTipoVinculoInstitucionalDto {
  @IsString({ message: 'O nome deve ser um texto.' })
  @IsNotEmpty({ message: 'O nome deve ser preenchido.' })
  nome!: string;

}
