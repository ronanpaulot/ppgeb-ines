import {
  IsArray,
  ArrayMaxSize,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class CreateCursoDto {
  @IsString()
  @IsNotEmpty()
  siglaGeral: string;

  @IsIn(['Mestrado acadêmico', 'Mestrado profissional', 'Doutorado'])
  tipoCurso: string;

  @IsString()
  @IsNotEmpty()
  nomePrograma: string;

  @IsString()
  @IsNotEmpty()
  siglaPrograma: string;

  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsString()
  @IsNotEmpty()
  grau: string;

  @IsArray()
  @ArrayMaxSize(3)
  @IsIn(['Manhã', 'Tarde', 'Noite'], { each: true })
  turnos: string[];

  @IsIn(['Presencial', 'Educação a Distância'])
  modalidade: string;

  @IsString()
  @IsNotEmpty()
  areaBasica: string;

  @IsString()
  @IsNotEmpty()
  areaAvaliacao: string;

  @IsInt()
  departamentoId: number;
}
