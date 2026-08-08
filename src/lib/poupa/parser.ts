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

  for (const p of palavras) {
    if (p === "e") continue;
    const v = UNIDADES[p];
    if (v === undefined) {
      if (achou && atual === 0 && total === 0) achou = false;
      continue;
    }
    achou = true;
    if (v === 1000) {
      total += (atual === 0 ? 1 : atual) * 1000;
      atual = 0;
    } else {
      atual += v;
    }
  }
  const res = total + atual;
  return achou && res > 0 ? res : null;
}

export function extrairValor(texto: string): number | null {
  const limpo = texto.replace(/r\$\s*/gi, " ");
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
  domingo: 0,
  segunda: 1,
  terca: 2,
  "terça": 2,
  quarta: 3,
  quinta: 4,
  sexta: 5,
  sabado: 6,
  "sábado": 6,
};

function iso(d: Date) {
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const dia = `${d.getDate()}`.padStart(2, "0");
  return `${y}-${m}-${dia}`;
}

export type QuandoRelativo = "hoje" | "ontem" | "anteontem" | "outro";

export function extrairData(texto: string): { data: string; quando: QuandoRelativo } {
  const t = texto.toLowerCase();
  const hoje = new Date();

  if (/\banteontem\b/.test(t)) {
    const d = new Date(hoje);
    d.setDate(d.getDate() - 2);
    return { data: iso(d), quando: "anteontem" };
  }
  if (/\bontem\b/.test(t)) {
    const d = new Date(hoje);
    d.setDate(d.getDate() - 1);
    return { data: iso(d), quando: "ontem" };
  }
  if (/\bhoje\b/.test(t)) return { data: iso(hoje), quando: "hoje" };

  for (const [nome, idx] of Object.entries(DIAS_SEMANA)) {
    if (new RegExp(`\\b${nome}(-feira)?\\b`).test(t)) {
      const d = new Date(hoje);
      let diff = (d.getDay() - idx + 7) % 7;
      if (diff === 0) diff = 7;
      d.setDate(d.getDate() - diff);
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
  /\b(gastei|gasto|paguei|comprei|foi|de|no|na|em|com|do|da|r\$|hoje|ontem|anteontem|dia|reais|real|um|uma)\b/gi;

export function interpretarGasto(texto: string): GastoInterpretado | null {
  const valor = extrairValor(texto);
  if (valor === null) return null;

  const { data, quando } = extrairData(texto);
  const categoria = classificar(texto);

  const descricao =
    texto
      .replace(/r\$\s*\d[\d.,]*/gi, " ")
      .replace(/\d[\d.,]*/g, " ")
      .replace(RUIDO, " ")
      .replace(/\s+/g, " ")
      .trim() || texto.trim();

  return { valor, descricao, categoria, data, quando };
}

/** Detecta perguntas do tipo "posso comprar um tênis de 400?" */
export function interpretarPergunta(texto: string): { valor: number; item: string } | null {
  const t = texto.toLowerCase();
  if (!/(posso|consigo|da pra|dá pra|vale a pena|cabe)/.test(t)) return null;
  const valor = extrairValor(texto);
  if (valor === null) return null;
  const item =
    texto
      .replace(/r\$\s*\d[\d.,]*/gi, " ")
      .replace(/\d[\d.,]*/g, " ")
      .replace(
        /\b(posso|consigo|comprar|da|dá|pra|para|vale|a|pena|cabe|um|uma|de|no|na|reais|real|hoje|esse|mes|mês)\b/gi,
        " ",
      )
      .replace(/[?!.]/g, " ")
      .replace(/\s+/g, " ")
      .trim() || "isso";
  return { valor, item };
}
