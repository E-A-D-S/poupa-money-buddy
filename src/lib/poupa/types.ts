export type CategoriaId =
  | "alimentacao"
  | "transporte"
  | "moradia"
  | "lazer"
  | "compras"
  | "outros";

export type Idioma = "pt" | "en" | "es";

export interface Perfil {
  rendaMensal: number;
  guardarPorMes: number;
  objetivo: string;
  idioma: Idioma;
}

export interface Transacao {
  id: string;
  valor: number;
  descricao: string;
  categoria: CategoriaId;
  data: string; // ISO date (yyyy-mm-dd)
}

export interface Meta {
  id: string;
  nome: string;
  valorAlvo: number;
  valorAtual: number;
  prazo?: string;
}

export interface DecisaoEvitada {
  id: string;
  valor: number;
  descricao: string;
  data: string;
}

export interface Mensagem {
  id: string;
  autor: "nina" | "usuario";
  texto: string;
  data: string;
  transacaoId?: string;
  /** Presente quando a fala respondeu a um "posso comprar isso?". */
  consulta?: ConsultaCompra;
}

export interface ConsultaCompra {
  valor: number;
  item: string;
  /** null enquanto o usuário não decidiu; depois registra o que ele fez. */
  desfecho: "comprei" | "deixei" | null;
}
