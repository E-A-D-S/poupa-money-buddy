import { classificar } from "./categorias";
import type { CategoriaId } from "./types";

const UNIDADES: Record<string, number> = {
  zero: 0,
  um: 1,
  uma: 1,
  dois: 2,
  duas: 2,
  tres: 3,
  "três": 3,
  quatro: 4,
  cinco: 5,
  seis: 6,
  sete: 7,
  oito: 8,
  nove: 9,
  dez: 10,
  onze: 11,
  doze: 12,
  treze: 13,
  catorze: 14,
  quatorze: 14,
  quinze: 15,
  dezesseis: 16,
  dezessete: 17,
  dezoito: 18,
  dezenove: 19,
  vinte: 20,
  trinta: 30,
  quarenta: 40,
  cinquenta: 50,
  "cinquenta ": 50,
  sessenta: 60,
  setenta: 70,
  oitenta: 80,
  noventa: 90,
  cem: 100,
  cento: 100,
  duzentos: 200,
  trezentos: 300,
  quatrocentos: 400,
  quinhentos: 500,
  seiscentos: 600,
  setecentos: 700,
  oitocentos: 800,
  novecentos: 900,
  mil: 1000,
};

/** Converte "quarenta e cinco", "mil e duzentos" em número. */
export function valorPorExtenso(texto: string): number | null {
  const palavras = texto
    .toLowerCase()
    .replace(/[^a-zà-ú\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  let total = 0;
  let atual = 0;
  let achou = false;
  const casadas: string[] = [];

  for (const p of palavras) {
    if (p === "e") continue;
    const v = UNIDADES[p];
    if (v === undefined) {
      if (achou && atual === 0 && total === 0) achou = false;
      continue;
    }
    achou = true;
    casadas.push(p);
    if (v === 1000) {
      total += (atual === 0 ? 1 : atual) * 1000;
      atual = 0;
    } else {
      atual += v;
    }
  }

  // "uma vassoura" não é um gasto de R$ 1 — ali "uma" é artigo, não número.
  // Só recusamos quando "um"/"uma" apareceu sozinho, para não quebrar "vinte e um".
  const primeira = casadas[0];
  if (casadas.length === 1 && (primeira === "um" || primeira === "uma")) return null;

  const res = total + atual;
  return achou && res > 0 ? res : null;
}

/** Datas no formato 07/08 ou 07/08/2026 — removidas antes de procurar o valor. */
const DATA_BARRA = /\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/;

export function extrairValor(texto: string): number | null {
  // A data não pode ser confundida com o valor: "pastel 5 reais 07/08" é R$ 5.
  const limpo = texto.replace(DATA_BARRA, " ").replace(/r\$\s*/gi, " ");
  const m = limpo.match(/(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{1,2}))?/);
  if (m && m[1]) {
    const inteiro = m[1].replace(/\./g, "");
    const centavos = m[2] ? `.${m[2]}` : "";
    const n = Number(`${inteiro}${centavos}`);
    if (!Number.isNaN(n) && n > 0) return n;
  }
  return valorPorExtenso(texto);
}

const DIAS_SEMANA: Record<string, number> = {
  // Português
  domingo: 0,
  segunda: 1,
  terca: 2,
  quarta: 3,
  quinta: 4,
  sexta: 5,
  sabado: 6,
  // English
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
  // Español
  lunes: 1,
  martes: 2,
  miercoles: 3,
  jueves: 4,
  viernes: 5,
};

function iso(d: Date) {
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const dia = `${d.getDate()}`.padStart(2, "0");
  return `${y}-${m}-${dia}`;
}

export type QuandoRelativo = "hoje" | "ontem" | "anteontem" | "outro";

export function extrairData(texto: string): { data: string; quando: QuandoRelativo } {
  const t = semAcento(texto);
  const hoje = new Date();

  if (/\b(anteontem|anteayer)\b|day before yesterday/.test(t)) {
    const d = new Date(hoje);
    d.setDate(d.getDate() - 2);
    return { data: iso(d), quando: "anteontem" };
  }
  if (/\b(ontem|yesterday|ayer)\b/.test(t)) {
    const d = new Date(hoje);
    d.setDate(d.getDate() - 1);
    return { data: iso(d), quando: "ontem" };
  }
  if (/\b(hoje|today|hoy)\b/.test(t)) return { data: iso(hoje), quando: "hoje" };

  for (const [nome, idx] of Object.entries(DIAS_SEMANA)) {
    if (new RegExp(`\\b${nome}(-feira)?\\b`).test(t)) {
      const d = new Date(hoje);
      let diff = (d.getDay() - idx + 7) % 7;
      if (diff === 0) diff = 7;
      d.setDate(d.getDate() - diff);
      return { data: iso(d), quando: "outro" };
    }
  }

  const mBarra = t.match(DATA_BARRA);
  if (mBarra) {
    const dia = Number(mBarra[1]);
    const mes = Number(mBarra[2]);
    let ano = mBarra[3] ? Number(mBarra[3]) : hoje.getFullYear();
    if (ano < 100) ano += 2000;
    if (dia >= 1 && dia <= 31 && mes >= 1 && mes <= 12) {
      const d = new Date(ano, mes - 1, dia);
      // Sem ano escrito e data no futuro? Então era do ano passado.
      if (!mBarra[3] && d > hoje) d.setFullYear(ano - 1);
      return { data: iso(d), quando: "outro" };
    }
  }

  const mDia = t.match(/\bdia\s+(\d{1,2})\b/);
  if (mDia) {
    const dia = Number(mDia[1]);
    if (dia >= 1 && dia <= 31) {
      const d = new Date(hoje.getFullYear(), hoje.getMonth(), dia);
      if (d > hoje) d.setMonth(d.getMonth() - 1);
      return { data: iso(d), quando: "outro" };
    }
  }

  return { data: iso(hoje), quando: "hoje" };
}

export interface GastoInterpretado {
  valor: number;
  descricao: string;
  categoria: CategoriaId;
  data: string;
  quando: QuandoRelativo;
}

const RUIDO =
  /\b(gastei|gastar|gasto|paguei|comprei|foi|de|no|na|em|com|do|da|r\$|hoje|ontem|anteontem|dia|reais|real|um|uma|spent|spend|paid|bought|i|at|on|the|an|for|in|of|today|yesterday|gaste|pague|compre|en|el|la|los|las|por|hoy|ayer)\b/gi;

export function interpretarGasto(texto: string): GastoInterpretado | null {
  // Pergunta não é gasto. Sem isto, "como anotou 1 real gasto?" virava despesa.
  if (/\?\s*$/.test(texto.trim())) return null;

  const valor = extrairValor(texto);
  if (valor === null) return null;

  const { data, quando } = extrairData(texto);

  const descricao =
    texto
      .replace(DATA_BARRA, " ")
      .replace(/r\$\s*\d[\d.,]*/gi, " ")
      .replace(/\d[\d.,]*/g, " ")
      .replace(RUIDO, " ")
      .replace(/\s+/g, " ")
      .trim() || texto.trim();

  // Classifica sobre a descrição, já sem números nem verbos —
  // assim "gastei" nunca mais é confundido com a palavra-chave "gás".
  const categoria = classificar(descricao);

  return { valor, descricao, categoria, data, quando };
}

function semAcento(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export type PerguntaDeEstado = "saldo" | "meta" | null;

/**
 * Perguntas sobre a situação atual — "quanto sobrou?", "como está minha meta?".
 * Um assistente que não sabe responder isso quebra a premissa de conversar.
 */
export function interpretarPerguntaDeEstado(texto: string): PerguntaDeEstado {
  const t = semAcento(texto);

  if (
    /\b(meta|objetivo|goal|target)\b/.test(t) &&
    /\b(quanto|falta|como|quando|esta|ta|how|much|far|status|cuanto|va)\b/.test(t)
  ) {
    return "meta";
  }

  if (/\b(saldo|sobrou|sobra|sobrando|resta|restou|restante|balance|queda|quedan)\b/.test(t)) {
    return "saldo";
  }
  if (
    /\b(quanto|cuanto)\b/.test(t) &&
    /\b(tenho|posso|gastar|livre|disponivel|falta|tengo|puedo|gastar|libre|disponible)\b/.test(t)
  ) {
    return "saldo";
  }
  if (/\bhow much\b/.test(t) && /\b(left|have|spend|free|remaining)\b/.test(t)) return "saldo";
  if (/\b(como|how)\b/.test(t) && /\b(estou|to|vou|ando|voy|am i|doing)\b/.test(t)) return "saldo";

  return null;
}

/** Detecta perguntas do tipo "posso comprar um tênis de 400?" */
export function interpretarPergunta(texto: string): { valor: number; item: string } | null {
  const t = semAcento(texto);
  // Palavra INTEIRA: sem \b, "cabe" casava dentro de "cabelo".
  const gatilhoPt = /\b(posso|consigo|da pra|dava pra|vale a pena|cabe|caberia)\b/;
  const gatilhoEn = /\b(can i|could i|should i|afford|is it ok to)\b/;
  const gatilhoEs = /\b(puedo|podria|me alcanza|alcanza|vale la pena)\b/;
  if (!gatilhoPt.test(t) && !gatilhoEn.test(t) && !gatilhoEs.test(t)) return null;
  const valor = extrairValor(texto);
  if (valor === null) return null;
  const item =
    texto
      .replace(/r\$\s*\d[\d.,]*/gi, " ")
      .replace(/\d[\d.,]*/g, " ")
      .replace(
        /\b(posso|consigo|comprar|compro|gastar|gasto|da|dá|dava|pra|para|vale|a|pena|cabe|caberia|um|uma|de|do|da|no|na|em|reais|real|hoje|esse|essa|mes|mês|can|i|could|should|buy|spend|afford|it|is|ok|to|the|for|puedo|podria|comprar|gastar|alcanza|me|lo|la|el|un|una|por)\b/gi,
        " ",
      )
      .replace(/[?!.]/g, " ")
      .replace(/\s+/g, " ")
      .trim() || "isso";
  return { valor, item };
}
