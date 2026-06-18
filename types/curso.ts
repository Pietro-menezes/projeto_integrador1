export type CursoProps = {
    id: string;
    titulo: string;
    cargaHoraria: number;
    area: string;

    // Literal Types: Força o compilador a aceitar unicamente essas opções exatas 
    modalidade: 'Livre' | 'Técnico' | 'Graduação' | 'Pos-Graduação';
    formato: 'Presencial' |'EAD';

    //Atributos Opcionais (?): Avisa ao compilador que o campo pode vir essa branco (underfined)
    preco?: number;
    programa?: string; // Ex: "PSG" ou "Aprendizagem"
}