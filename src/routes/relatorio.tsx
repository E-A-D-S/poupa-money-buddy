import { createFileRoute } from "@tanstack/react-router";
import { FileText, Utensils, Bus, Home, Ticket, ShoppingBag, Circle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AppShell, useIdioma } from "@/components/poupa/AppShell";
import { Guilloche } from "@/components/poupa/Guilloche";
import { useEstado } from "@/lib/poupa/estado";
import { CATEGORIA_COR, CATEGORIA_IDS } from "@/lib/poupa/categorias";
import { diasDeMeta, formatarReal, noMesAtual, tempoDeTrabalho } from "@/lib/poupa/moeda";
import { unidadeTexto } from "@/lib/poupa/i18n";
import type { CategoriaId } from "@/lib/poupa/types";

export const Route = createFileRoute("/relatorio")({
  head: () => ({
    meta: [
      { title: "Relatório — Poupa" },
      {
        name: "description",
        content: "O relatório do Poupa começa pelo dinheiro preservado, não pelo que você gastou.",
      },
      { property: "og:title", content: "Relatório — Poupa" },
      {
        property: "og:description",
        content: "Comece pelo dinheiro preservado, não pelo que você gastou.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Relatorio,
});

const ICONE: Record<CategoriaId, LucideIcon> = {
  alimentacao: Utensils,
  transporte: Bus,
  moradia: Home,
  lazer: Ticket,
  compras: ShoppingBag,
  outros: Circle,
};

/** "12 ago" — a data em que o gasto aconteceu, não a data em que foi anotado. */
function dataCurta(dataIso: string, locale: string): string {
  const [y, m, d] = dataIso.split("-").map(Number);
  if (!y || !m || !d) return dataIso;
  const mes = new Intl.DateTimeFormat(locale, { month: "short" })
    .format(new Date(y, m - 1, d))
    .replace(/\.|de\s/g, "")
    .trim();
  return `${String(d).padStart(2, "0")} ${mes}`;
}

function noMesAnterior(dataIso: string): boolean {
  const hoje = new Date();
  const anterior = new Date(hoje.getFullYear(), hoje.getMonth() - 1, 1);
  const [y, m] = dataIso.split("-").map(Number);
  return y === anterior.getFullYear() && m === anterior.getMonth() + 1;
}

function Relatorio() {
  const { idioma, t } = useIdioma();
  const estado = useEstado();

  const renda = estado.perfil?.rendaMensal ?? 0;
  const guardarPorMes = estado.perfil?.guardarPorMes ?? 0;

  const preservado = estado.decisoes.reduce((s, d) => s + d.valor, 0);
  const tempoPreservado = tempoDeTrabalho(preservado, renda);
  const diasPreservados = diasDeMeta(preservado, guardarPorMes);

  const doMes = estado.transacoes.filter((tr) => noMesAtual(tr.data));
  const totalMes = doMes.reduce((s, tr) => s + tr.valor, 0);
  const totalAnterior = estado.transacoes
    .filter((tr) => noMesAnterior(tr.data))
    .reduce((s, tr) => s + tr.valor, 0);

  const porCategoria = CATEGORIA_IDS.map((id) => ({
    id,
    total: doMes.filter((tr) => tr.categoria === id).reduce((s, tr) => s + tr.valor, 0),
  }))
    .filter((c) => c.total > 0)
    .sort((a, b) => b.total - a.total);

  const locale = idioma === "pt" ? "pt-BR" : idioma === "es" ? "es-ES" : "en-US";
  const nomeMesAnterior = new Intl.DateTimeFormat(locale, { month: "long" }).format(
    new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
  );

  const diferenca = totalMes - totalAnterior;
  const comparacao =
    totalAnterior === 0
      ? null
      : Math.abs(diferenca) < 1
        ? t.compareIgual(nomeMesAnterior)
        : diferenca < 0
          ? t.compareMenos(formatarReal(Math.abs(diferenca)), nomeMesAnterior)
          : t.compareMais(formatarReal(diferenca), nomeMesAnterior);

  const semNada = preservado === 0 && doMes.length === 0;

  return (
    <AppShell>
      <h1 className="text-xl font-semibold tracking-tight">{t.relatorioTitulo}</h1>

      {semNada ? (
        <div className="mt-8 flex items-start gap-3 border-l-2 border-linha pl-4">
          <FileText size={20} aria-hidden="true" className="mt-1 shrink-0 text-tinta-suave" />
          <p className="font-serif text-xl leading-relaxed">{t.relatorioVazio}</p>
        </div>
      ) : (
        <>
          {/* O número mais importante do app vem primeiro: o que você NÃO gastou. */}
          <section className="relative mt-8 overflow-hidden border-y-2 border-verde-cedula py-8">
            <Guilloche className="pointer-events-none absolute inset-0 h-full w-full text-verde-cedula opacity-[0.16]" />
            <div className="relative">
              <p className="text-[0.68rem] tracking-[0.2em] text-tinta-suave uppercase">
                {t.vocePreservou}
              </p>
              <p className="tabular mt-2 text-5xl leading-none font-semibold text-verde-cedula sm:text-6xl">
                {formatarReal(preservado)}
              </p>

              {/* Um zero sem explicação não ensina nada — aqui ele ensina. */}
              {preservado === 0 && (
                <p className="mt-3 max-w-[46ch] font-serif text-lg leading-relaxed text-tinta-suave">
                  {t.preservadoVazio}
                </p>
              )}

            {(tempoPreservado || diasPreservados) && preservado > 0 && (
              <p className="mt-2 text-sm text-tinta-suave">
                {t.equivaleA}{" "}
                {tempoPreservado && (
                  <span className="tabular">
                    {t.horasTrabalho(
                      unidadeTexto(idioma, tempoPreservado.unidade, tempoPreservado.quantidade),
                    )}
                  </span>
                )}
                {tempoPreservado && diasPreservados ? " · " : ""}
                {diasPreservados ? (
                  <span className="tabular">{t.diasDaMeta(diasPreservados)}</span>
                ) : null}
              </p>
            )}

              {estado.decisoes.length > 0 && (
                <div className="mt-6">
                  <h2 className="text-sm text-tinta-suave">{t.decisoesRecentes}</h2>
                  <ul className="mt-2 flex flex-col gap-1">
                    {[...estado.decisoes]
                      .sort((a, b) => b.data.localeCompare(a.data))
                      .slice(0, 5)
                      .map((d) => (
                        <li
                          key={d.id}
                          className="tabular grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-3 text-sm"
                        >
                          <span className="w-[4.4rem] shrink-0 whitespace-nowrap text-tinta-suave">
                            {dataCurta(d.data, locale)}
                          </span>
                          <span className="truncate text-tinta-suave">{d.descricao}</span>
                          <span className="font-semibold">{formatarReal(d.valor)}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          {/* Gasto por categoria: barras, nunca pizza. Cor é a última camada. */}
          <section className="mt-12">
            <h2 className="text-sm text-tinta-suave">{t.gastoPorCategoria}</h2>

            {porCategoria.length === 0 ? (
              <p className="mt-3 font-serif text-xl">{t.semGastosNoMes}</p>
            ) : (
              <ul className="mt-4 flex flex-col gap-5">
                {porCategoria.map((c) => {
                  const pct = totalMes > 0 ? (c.total / totalMes) * 100 : 0;
                  const Icone = ICONE[c.id];
                  return (
                    <li key={c.id}>
                      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-2 text-sm">
                        <Icone
                          size={15}
                          aria-hidden="true"
                          className="translate-y-0.5 text-tinta-suave"
                        />
                        <span className="truncate">{t.categorias[c.id]}</span>
                        <span className="tabular font-semibold">
                          {formatarReal(c.total)}{" "}
                          <span className="font-normal text-tinta-suave">
                            · {Math.round(pct)}%
                          </span>
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full border border-linha bg-papel-fundo">
                        <div
                          className={`h-full ${CATEGORIA_COR[c.id]}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {comparacao && <p className="mt-6 font-serif text-xl leading-relaxed">{comparacao}</p>}
          </section>

          {/* Cada gasto com a data em que ACONTECEU — não a data em que foi anotado. */}
          {doMes.length > 0 && (
            <section className="mt-12">
              <h2 className="text-sm text-tinta-suave">{t.gastosDoMes}</h2>
              <ul className="mt-4 flex flex-col">
                {[...doMes]
                  .sort((a, b) => b.data.localeCompare(a.data))
                  .map((tr) => (
                    <li
                      key={tr.id}
                      className="tabular grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-3 border-b border-linha py-2.5 text-sm last:border-b-0"
                    >
                      <span className="w-[4.4rem] shrink-0 whitespace-nowrap text-tinta-suave">
                        {dataCurta(tr.data, locale)}
                      </span>
                      <span className="flex min-w-0 items-baseline gap-2">
                        <span
                          aria-hidden="true"
                          className={`inline-block h-2 w-2 shrink-0 translate-y-[-1px] rounded-full ${CATEGORIA_COR[tr.categoria]}`}
                        />
                        <span className="truncate">{tr.descricao}</span>
                        <span className="shrink-0 text-xs text-tinta-suave">
                          {t.categorias[tr.categoria]}
                        </span>
                      </span>
                      <span className="shrink-0 font-semibold">− {formatarReal(tr.valor)}</span>
                    </li>
                  ))}
              </ul>
            </section>
          )}
        </>
      )}
    </AppShell>
  );
}
