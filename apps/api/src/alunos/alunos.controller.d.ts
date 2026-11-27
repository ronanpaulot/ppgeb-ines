import { AlunosService } from './alunos.service';
export declare class AlunosController {
    private readonly alunosService;
    constructor(alunosService: AlunosService);
    listarTodos(): {
        id: number;
        nome: string;
        matricula: string;
        situacao: string;
    }[];
}
