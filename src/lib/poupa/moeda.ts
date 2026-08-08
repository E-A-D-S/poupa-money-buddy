import type { Idioma } from "./types";

const HORAS_MES = 220;

export function formatarReal(valor: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: valor % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(valor);
}

export interface TempoTrabalho {
  quantidade: number;
  unidade: "minutos" | "horas" | "dias";
}

export function tempoDeTrabalho(valor: number, rendaMensal: number): TempoTrabalho | null {
  if (!rendaMensal || rendaMensal <= 0) return null;
  const porHora = rendaMensal / HORAS_MES;
  const horas = valor / porHora;
  if (horas < 1) return { quantidade: Math.max(1, Math.round(horas * 60)), unidade: "minutos" };
  if (horas < 24) return { quantidade: Math.round(horas * 10) / 10, unidade: "horas" };
  return { quantidade: Math.round((horas / 8) * 10) / 10, unidade: "dias" };
}

export function diasDeMeta(valor: number, guardarPorMes: number): number | null {
  if (!guardarPorMes || guardarPorMes <= 0) return null;
  return Math.round(valor / (guardarPorMes / 30));
}

export function ultimoDiaDoMes(idioma: Idioma): string {
  const hoje = new Date();
  const d = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0);
  const locale = idioma === "pt" ? "pt-BR" : idioma === "es" ? "es-ES" : "en-US";
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long" }).format(d);
}

export function noMesAtual(dataIso: string): boolean {
  const hoje = new Date();
  const [y, m] = dataIso.split("-").map(Number);
  return y === hoje.getFullYear() && m === hoje.getMonth() + 1;
}
