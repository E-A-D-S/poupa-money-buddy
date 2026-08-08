import type { CategoriaId } from "./types";

export const CATEGORIA_IDS: CategoriaId[] = [
  "alimentacao",
  "transporte",
  "moradia",
  "lazer",
  "compras",
  "outros",
];

/** Classe Tailwind (token semântico) de cada categoria — nunca cor literal. */
export const CATEGORIA_COR: Record<CategoriaId, string> = {
  alimentacao: "bg-alimentacao",
  transporte: "bg-transporte",
  moradia: "bg-moradia",
  lazer: "bg-lazer",
  compras: "bg-compras",
  outros: "bg-outros",
};

export const PALAVRAS_CHAVE: Record<CategoriaId, string[]> = {
  alimentacao: [
    "mercado",
    "supermercado",
    "feira",
    "padaria",
    "restaurante",
    "lanche",
    "ifood",
    "delivery",
    "almoco",
    "almoço",
    "jantar",
    "cafe",
    "café",
  ],
  transporte: [
    "uber",
    "99",
    "gasolina",
    "combustivel",
    "combustível",
    "onibus",
    "ônibus",
    "metro",
    "metrô",
    "estacionamento",
    "pedagio",
    "pedágio",
    "passagem",
  ],
  moradia: [
    "aluguel",
    "condominio",
    "condomínio",
    "luz",
    "agua",
    "água",
    "internet",
    "gas",
    "gás",
    "faxina",
  ],
  lazer: ["cinema", "bar", "show", "netflix", "spotify", "jogo", "viagem", "festa"],
  compras: ["roupa", "tenis", "tênis", "celular", "presente", "farmacia", "farmácia", "livro"],
  outros: [],
};

export function classificar(texto: string): CategoriaId {
  const t = ` ${texto.toLowerCase()} `;
  for (const id of CATEGORIA_IDS) {
    for (const palavra of PALAVRAS_CHAVE[id]) {
      if (t.includes(` ${palavra} `) || t.includes(`${palavra}`)) {
        // evita casar "99" dentro de valores numéricos
        if (palavra === "99" && !/\b99\b/.test(t.replace(/\d+[.,]\d+/g, ""))) continue;
        return id;
      }
    }
  }
  return "outros";
}
