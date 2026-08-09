import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SendHorizontal } from "lucide-react";
import { AppShell, useIdioma } from "@/components/poupa/AppShell";
import { ValorComTempo } from "@/components/poupa/ValorComTempo";
import { novoId, useAcoes, useEstado, useHidratado } from "@/lib/poupa/estado";
import {
  interpretarGasto,
  interpretarPergunta,
  interpretarPerguntaDeEstado,
} from "@/lib/poupa/parser";
import { CATEGORIA_IDS, classificar } from "@/lib/poupa/categorias";
import type { CategoriaId, Mensagem, Transacao } from "@/lib/poupa/types";
import {
  diasDeMeta,
  formatarReal,
  noMesAtual,
  tempoDeTrabalho,
  ultimoDiaDoMes,
} from "@/lib/poupa/moeda";
import { unidadeTexto } from "@/lib/poupa/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Poupa — decida antes de gastar" },
      {
        name: "description",
        content:
          "Converse com a Nina, registre gastos em linguagem natural e descubra se a compra cabe no seu mês antes de gastar.",
      },
      { property: "og:title", content: "Poupa — decida antes de gastar" },
      {
        property: "og:description",
        content: "Pergunte \u201cposso comprar isso?\u201d e receba a sua conta na hora, sem julgamento.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Conversa,
});

function Conversa() {
  const estado = useEstado();
  const hidratado = useHidratado();
  const navigate = useNavigate();
  const { idioma, t } = useIdioma();
  const acoes = useAcoes();
  const [texto, setTexto] = useState("");
  const [corrigindo, setCorrigindo] = useState<string | null>(null);
  const fim = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hidratado && (!estado.perfil || estado.perfil.rendaMensal <= 0)) {
      navigate({ to: "/onboarding" });
    }
  }, [hidratado, estado.perfil, navigate]);

  useEffect(() => {
    fim.current?.scrollIntoView({ block: "end" });
  }, [estado.mensagens.length]);

  function falarNina(texto: string, extras?: Partial<Pick<Mensagem, "transacaoId" | "consulta">>) {
    const m: Mensagem = {
      id: novoId(),
      autor: "nina",
      texto,
      data: new Date().toISOString(),
      ...extras,
    };
    acoes.adicionarMensagem(m);
  }

  function saldoLivre() {
    const gastos = estado.transacoes
      .filter((tr) => noMesAtual(tr.data))
      .reduce((s, tr) => s + tr.valor, 0);
    return (estado.perfil?.rendaMensal ?? 0) - gastos - (estado.perfil?.guardarPorMes ?? 0);
  }

  function responderPergunta(valor: number, item: string) {
    const livre = saldoLivre();
    const veredito =
      valor <= livre * 0.5 ? t.cabeTranquilo : valor <= livre ? t.cabeAperta : t.naoFecha;
    // Só falamos em atraso de meta se existir uma meta de verdade — a criada no
    // onboarding, ou o objetivo que o usuário declarou antes desta versão.
    const nomeMeta = estado.metas[0]?.nome || estado.perfil?.objetivo?.trim() || "";
    const dias = nomeMeta ? diasDeMeta(valor, estado.perfil?.guardarPorMes ?? 0) : null;
    const linhas = [veredito, t.sobrariam(formatarReal(Math.max(livre - valor, 0)))];
    if (dias) linhas.push(t.atrasaria(dias, nomeMeta));
    if (valor > livre) linhas.push(t.confortavel(formatarReal(Math.max(livre, 0))));
    falarNina(linhas.join("\n"), { consulta: { valor, item, desfecho: null } });
  }

  /** "quanto sobrou?" — a Nina diz o número E mostra a conta que o produziu. */
  function responderSaldo() {
    const gastos = estado.transacoes
      .filter((tr) => noMesAtual(tr.data))
      .reduce((s, tr) => s + tr.valor, 0);
    falarNina(
      t.respostaSaldo(
        formatarReal(Math.max(saldoLivre(), 0)),
        ultimoDiaDoMes(idioma),
        formatarReal(gastos),
        formatarReal(estado.perfil?.guardarPorMes ?? 0),
      ),
    );
  }

  /** "como está minha meta?" */
  function responderMeta() {
    const meta = estado.metas[0];
    if (!meta || meta.valorAlvo <= 0) {
      falarNina(t.respostaSemMeta);
      return;
    }
    const pct = Math.round(Math.min(100, (meta.valorAtual / meta.valorAlvo) * 100));
    falarNina(
      t.respostaMeta(meta.nome, formatarReal(meta.valorAtual), formatarReal(meta.valorAlvo), pct),
    );
  }

  /** O usuário comprou mesmo: vira transação normal. */
  function comprei(mensagemId: string, valor: number, item: string) {
    const transacao: Transacao = {
      id: novoId(),
      valor,
      descricao: item,
      categoria: classificar(item),
      data: new Date().toISOString().slice(0, 10),
    };
    acoes.adicionarTransacao(transacao);
    acoes.resolverConsulta(mensagemId, "comprei");
    falarNina(t.registreiCompra, { transacaoId: transacao.id });
  }

  /** O usuário deixou pra lá: é o número que nenhum outro app mostra. */
  function deixeiPraLa(mensagemId: string, valor: number, item: string) {
    acoes.registrarDecisaoEvitada({
      id: novoId(),
      valor,
      descricao: item,
      data: new Date().toISOString().slice(0, 10),
    });
    acoes.resolverConsulta(mensagemId, "deixei");

    const total = estado.decisoes.reduce((s, d) => s + d.valor, 0) + valor;
    const tempo = tempoDeTrabalho(total, estado.perfil?.rendaMensal ?? 0);
    falarNina(
      t.preservado(
        formatarReal(total),
        tempo ? unidadeTexto(idioma, tempo.unidade, tempo.quantidade) : "—",
      ),
    );
  }

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    const entrada = texto.trim();
    if (!entrada) return;
    setTexto("");
    acoes.adicionarMensagem({
      id: novoId(),
      autor: "usuario",
      texto: entrada,
      data: new Date().toISOString(),
    });

    // Antes de tudo: perguntas sobre a situação atual, que não têm valor na frase.
    const estadoPerguntado = interpretarPerguntaDeEstado(entrada);
    if (estadoPerguntado === "saldo") {
      responderSaldo();
      return;
    }
    if (estadoPerguntado === "meta") {
      responderMeta();
      return;
    }

    const pergunta = interpretarPergunta(entrada);
    if (pergunta) {
      responderPergunta(pergunta.valor, pergunta.item);
      return;
    }

    const gasto = interpretarGasto(entrada);
    if (!gasto) {
      falarNina(t.naoEntendi);
      return;
    }

    const transacao: Transacao = {
      id: novoId(),
      valor: gasto.valor,
      descricao: gasto.descricao,
      categoria: gasto.categoria,
      data: gasto.data,
    };
    acoes.adicionarTransacao(transacao);
    const locale = idioma === "pt" ? "pt-BR" : idioma === "es" ? "es-ES" : "en-US";
    const quando =
      gasto.quando === "outro"
        ? t.em(new Date(`${gasto.data}T12:00:00`).toLocaleDateString(locale))
        : t[gasto.quando];
    falarNina(t.anotei(t.categorias[gasto.categoria], quando), { transacaoId: transacao.id });
  }

  function corrigir(transacaoId: string, categoria: CategoriaId) {
    acoes.recategorizar(transacaoId, categoria);
    setCorrigindo(null);
    const tr = estado.transacoes.find((x) => x.id === transacaoId);
    falarNina(t.corrigido(tr?.descricao || "", t.categorias[categoria]));
  }

  function desfazer(transacaoId: string) {
    acoes.removerTransacao(transacaoId);
    setCorrigindo(null);
    falarNina(t.desfeito);
  }

  const mensagens = estado.mensagens;

  return (
    <AppShell>
      <div className="flex min-h-[50vh] flex-col gap-8 pb-4">
        {mensagens.length === 0 && (
          <p className="font-serif text-2xl leading-relaxed">{t.vazio}</p>
        )}

        {mensagens.map((m) => {
          const transacao = m.transacaoId
            ? estado.transacoes.find((x) => x.id === m.transacaoId)
            : undefined;

          if (m.autor === "usuario") {
            return (
              <p key={m.id} className="self-end text-right text-sm text-tinta-suave">
                {m.texto}
              </p>
            );
          }

          return (
            <div key={m.id} className="max-w-[52ch]">
              <p className="font-serif text-2xl leading-relaxed whitespace-pre-line">{m.texto}</p>
              {transacao && (
                <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <ValorComTempo valor={transacao.valor} categoria={transacao.categoria} />
                  <button
                    type="button"
                    onClick={() => setCorrigindo(corrigindo === transacao.id ? null : transacao.id)}
                    className="shrink-0 border border-linha px-2 py-1 text-xs text-tinta-suave hover:border-tinta hover:text-tinta"
                  >
                    [ {t.naoEraIsso} ]
                  </button>
                </div>
              )}
              {transacao && corrigindo === transacao.id && (
                <div className="mt-3 border-l-2 border-linha pl-3">
                  <p className="text-sm text-tinta-suave">{t.escolhaCategoria}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {CATEGORIA_IDS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => corrigir(transacao.id, c)}
                        className="border border-linha px-2 py-1 text-xs hover:border-tinta"
                      >
                        {t.categorias[c]}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => desfazer(transacao.id)}
                      className="border border-linha px-2 py-1 text-xs text-tinta-suave hover:border-tinta hover:text-tinta"
                    >
                      ✕ {t.desfeito.split(",")[0]}
                    </button>
                  </div>
                </div>
              )}

              {m.consulta && m.consulta.desfecho === null && (
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => comprei(m.id, m.consulta!.valor, m.consulta!.item)}
                    className="border border-linha px-3 py-2 text-sm text-tinta-suave hover:border-tinta hover:text-tinta"
                  >
                    {t.comprei}
                  </button>
                  <button
                    type="button"
                    onClick={() => deixeiPraLa(m.id, m.consulta!.valor, m.consulta!.item)}
                    className="border border-tinta px-3 py-2 text-sm font-semibold text-tinta hover:bg-tinta hover:text-papel"
                  >
                    {t.deixeiPraLa}
                  </button>
                </div>
              )}
            </div>
          );
        })}
        <div ref={fim} />
      </div>

      <form
        onSubmit={enviar}
        className="sticky bottom-0 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-linha bg-papel py-3"
      >
        <label htmlFor="entrada" className="sr-only">
          {t.entradaPlaceholder}
        </label>
        <input
          id="entrada"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder={t.entradaPlaceholder}
          className="w-full min-w-0 bg-transparent py-2 text-base outline-none placeholder:text-tinta-suave"
        />
        <button
          type="submit"
          aria-label={t.enviar}
          className="shrink-0 border border-tinta p-2 text-tinta hover:bg-tinta hover:text-papel"
        >
          <SendHorizontal size={18} aria-hidden="true" />
        </button>
      </form>
    </AppShell>
  );
}
