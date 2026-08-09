import type { Estado } from "./estado";
import type { CategoriaId, Idioma } from "./types";
import { DICIONARIO, unidadeTexto } from "./i18n";
import { diasDeMeta, formatarReal, tempoDeTrabalho } from "./moeda";

/**
 * Um mês de vida plausível, para o modo demonstração.
 * Determinístico de propósito: a mesma tela toda vez que alguém abre o link.
 */

const RENDA = 3800;
const GUARDAR = 500;

/**
 * Espalha os gastos de exemplo do dia 1º até hoje, para o relatório mostrar
 * datas variadas em qualquer dia do mês em que alguém abrir o app.
 * `posicao` vai de 0 (começo do mês) a 1 (hoje).
 */
function dataEspalhada(posicao: number): string {
  const hoje = new Date();
  const ultimoDia = hoje.getDate();
  const dia = Math.max(1, Math.min(ultimoDia, Math.round(1 + posicao * (ultimoDia - 1))));
  const m = `${hoje.getMonth() + 1}`.padStart(2, "0");
  return `${hoje.getFullYear()}-${m}-${String(dia).padStart(2, "0")}`;
}

const GASTOS: [dia: number, valor: number, descricao: string, categoria: CategoriaId][] = [
  [2, 1200, "aluguel", "moradia"],
  [2, 118.4, "luz", "moradia"],
  [3, 96.7, "internet", "moradia"],
  [3, 214.35, "mercado", "alimentacao"],
  [4, 32, "almoço", "alimentacao"],
  [5, 18.5, "uber", "transporte"],
  [6, 47.9, "padaria", "alimentacao"],
  [7, 64, "cinema", "lazer"],
  [8, 22.4, "uber", "transporte"],
  [9, 39.9, "ifood", "alimentacao"],
  [10, 189.9, "tênis", "compras"],
  [11, 27.5, "farmácia", "compras"],
  [12, 168.2, "mercado", "alimentacao"],
  [13, 16, "metrô", "transporte"],
  [14, 58, "bar", "lazer"],
  [15, 34.9, "jantar", "alimentacao"],
  [17, 21.9, "spotify", "lazer"],
  [18, 45, "gasolina", "transporte"],
  [19, 73.5, "presente", "compras"],
  [21, 152.8, "mercado", "alimentacao"],
  [22, 19.9, "uber", "transporte"],
  [24, 28, "café", "alimentacao"],
];

const EVITADAS: [dia: number, valor: number, descricao: string][] = [
  [8, 620, "fone"],
  [16, 380, "jaqueta"],
  [23, 240, "cadeira"],
];

export function estadoDeExemplo(idioma: Idioma): Omit<Estado, "demo"> {
  const t = DICIONARIO[idioma];

  // Os dias originais vão de 2 a 24; mapeamos para a faixa 0..1 do mês corrente.
  const posicao = (dia: number) => (dia - 2) / 22;

  const transacoes = GASTOS.map(([dia, valor, descricao, categoria], i) => ({
    id: `demo-t-${i}`,
    valor,
    descricao,
    categoria,
    data: dataEspalhada(posicao(dia)),
  }));

  const decisoes = EVITADAS.map(([dia, valor, descricao], i) => ({
    id: `demo-d-${i}`,
    valor,
    descricao,
    data: dataEspalhada(posicao(dia)),
  }));

  const totalPreservado = decisoes.reduce((s, d) => s + d.valor, 0);
  const tempo = tempoDeTrabalho(totalPreservado, RENDA);
  const gastosDoMes = transacoes.reduce((s, tr) => s + tr.valor, 0);
  const livre = RENDA - gastosDoMes - GUARDAR;
  const valorConsulta = 240;
  const dias = diasDeMeta(valorConsulta, GUARDAR);

  const respostaNina = [
    valorConsulta <= livre * 0.5 ? t.cabeTranquilo : valorConsulta <= livre ? t.cabeAperta : t.naoFecha,
    t.sobrariam(formatarReal(Math.max(livre - valorConsulta, 0))),
    ...(dias ? [t.atrasaria(dias, "viagem")] : []),
    ...(valorConsulta > livre ? [t.confortavel(formatarReal(Math.max(livre, 0)))] : []),
  ].join("\n");

  const agora = new Date().toISOString();

  return {
    perfil: { rendaMensal: RENDA, guardarPorMes: GUARDAR, objetivo: "viagem", idioma },
    transacoes,
    metas: [{ id: "demo-m-1", nome: "viagem", valorAlvo: 6000, valorAtual: 3600 }],
    decisoes,
    mensagens: [
      { id: "demo-msg-1", autor: "usuario", texto: "mercado 152,80", data: agora },
      {
        id: "demo-msg-2",
        autor: "nina",
        texto: t.anotei(t.categorias.alimentacao, t.hoje),
        data: agora,
        transacaoId: "demo-t-19",
      },
      { id: "demo-msg-3", autor: "usuario", texto: "posso comprar uma cadeira de 240?", data: agora },
      {
        id: "demo-msg-4",
        autor: "nina",
        texto: respostaNina,
        data: agora,
        consulta: { valor: valorConsulta, item: "cadeira", desfecho: "deixei" },
      },
      {
        id: "demo-msg-5",
        autor: "nina",
        texto: t.preservado(
          formatarReal(totalPreservado),
          tempo ? unidadeTexto(idioma, tempo.unidade, tempo.quantidade) : "—",
        ),
        data: agora,
      },
    ],
  };
}
