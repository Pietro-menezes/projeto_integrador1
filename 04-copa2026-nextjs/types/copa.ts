export type StatusJogo = "encerrado" | "ao_vivo" | "agendado";

export interface Sede {
  id: string;
  pais: "EUA" | "México" | "Canadá";
  bandeira: string;
  cidadesSede: string[];
  quantidadeEstadios: number;
  destaque: string;
}

export interface Selecao {
  id: string;
  nome: string;
  bandeira: string;
  historia: string;
  tecnico: string;
  escalacao: string[];
  titulos: number[];
}

export interface Grupo {
  id: string;
  nome: string;
  selecoes: Selecao[];
}

export interface Jogo {
  id: number;
  data: string;
  horario: string;
  estadio: string;

  selecaoCasa: string;
  bandeiraCasa: string;

  selecaoFora: string;
  bandeiraFora: string;

  status: StatusJogo;

  placarCasa?: number;
  placarFora?: number;
}