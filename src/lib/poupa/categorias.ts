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

/**
 * Palavras-chave nos três idiomas do app. A comparação é por palavra inteira e
 * sem acento, então "café" e "cafe" caem no mesmo lugar.
 * Atenção ao "gás": em português é cozinha (moradia); o combustível em inglês
 * entra como "gasoline"/"fuel", nunca como "gas" solto.
 */
export const PALAVRAS_CHAVE: Record<CategoriaId, string[]> = {
  alimentacao: [
    // pt
    "mercado", "supermercado", "feira", "padaria", "restaurante", "lanche",
    "ifood", "delivery", "almoco", "jantar", "cafe", "comida", "pizza", "acougue",
    // en
    "market", "supermarket", "groceries", "grocery", "bakery", "restaurant",
    "lunch", "dinner", "breakfast", "coffee", "snack", "food",
    // es
    "panaderia", "almuerzo", "cena", "desayuno", "comestibles",
  ],
  transporte: [
    // pt
    "uber", "99", "gasolina", "combustivel", "onibus", "metro", "estacionamento",
    "pedagio", "passagem", "taxi", "corrida",
    // en
    "gasoline", "petrol", "fuel", "bus", "subway", "parking", "toll", "ticket",
    "ride", "train", "transport",
    // es
    "autobus", "estacionamiento", "peaje", "pasaje", "tren",
  ],
  moradia: [
    // pt
    "aluguel", "condominio", "luz", "agua", "internet", "gas", "faxina", "iptu",
    // en
    "rent", "electricity", "water", "wifi", "cleaning", "mortgage", "utilities",
    // es
    "alquiler", "renta", "limpieza", "hipoteca",
  ],
  lazer: [
    // pt
    "cinema", "bar", "show", "netflix", "spotify", "jogo", "viagem", "festa",
    "balada", "streaming",
    // en
    "movie", "movies", "concert", "game", "games", "trip", "party", "gym", "pub",
    // es
    "cine", "juego", "viaje", "fiesta", "gimnasio",
  ],
  compras: [
    // pt
    "roupa", "roupas", "tenis", "celular", "presente", "farmacia", "livro",
    "sapato", "perfume", "eletronico",
    // en
    "clothes", "clothing", "shoes", "sneakers", "phone", "gift", "pharmacy",
    "book", "books", "electronics",
    // es
    "ropa", "zapatos", "zapatillas", "regalo", "farmacia", "libro",
  ],
  outros: [],
};

/** Minúsculas e sem acento, para "café" e "cafe" caírem no mesmo lugar. */
function normalizar(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/**
 * Classifica por PALAVRA INTEIRA, nunca por pedaço.
 * Casar pedaço fazia "gastei" virar Moradia, porque contém "gas".
 */
export function classificar(texto: string): CategoriaId {
  const palavras = new Set(normalizar(texto).split(/[^a-z0-9]+/).filter(Boolean));

  for (const id of CATEGORIA_IDS) {
    for (const chave of PALAVRAS_CHAVE[id]) {
      if (palavras.has(normalizar(chave))) return id;
    }
  }
  return "outros";
}
