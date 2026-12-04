import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateInstituicaoDto {
  @IsString({ message: 'O nome deve ser um texto.' })
  @IsNotEmpty({ message: 'O nome deve ser preenchido.' })
  nome!: string;

  @IsString({ message: 'A sigla deve ser um texto.' })
  @IsOptional()
  sigla?: string;
}
