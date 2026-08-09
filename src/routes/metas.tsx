import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Target, Trash2 } from "lucide-react";
import { AppShell, useIdioma } from "@/components/poupa/AppShell";
import { novoId, useAcoes, useEstado } from "@/lib/poupa/estado";
import { extrairValor } from "@/lib/poupa/parser";
import { formatarReal } from "@/lib/poupa/moeda";
import type { Meta } from "@/lib/poupa/types";

export const Route = createFileRoute("/metas")({
  head: () => ({
    meta: [
      { title: "Metas — Poupa" },
      {
        name: "description",
        content: "Defina para que você está guardando e veja o impacto de cada gasto na sua meta.",
      },
      { property: "og:title", content: "Metas — Poupa" },
      {
        property: "og:description",
        content: "Defina para que você está guardando e veja o impacto de cada gasto.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Metas,
});

function Metas() {
  const { t } = useIdioma();
  const estado = useEstado();
  const acoes = useAcoes();
  const [alvo, setAlvo] = useState("");
  const [guardando, setGuardando] = useState<Record<string, string>>({});

  const objetivo = estado.perfil?.objetivo?.trim() || "";
  const guardarPorMes = estado.perfil?.guardarPorMes ?? 0;
  const sugestao = guardarPorMes > 0 ? guardarPorMes * 12 : 0;

  function criar(e: React.FormEvent) {
    e.preventDefault();
    const valor = extrairValor(alvo) ?? sugestao;
    if (!valor || valor <= 0) return;
    const meta: Meta = {
      id: novoId(),
      nome: objetivo || t.metasTitulo,
      valorAlvo: valor,
      valorAtual: 0,
    };
    acoes.salvarMeta(meta);
    setAlvo("");
  }

  function guardar(e: React.FormEvent, id: string) {
    e.preventDefault();
    const valor = extrairValor(guardando[id] ?? "");
    if (!valor || valor <= 0) return;
    acoes.guardarNaMeta(id, valor);
    setGuardando((g) => ({ ...g, [id]: "" }));
  }

  return (
    <AppShell>
      <h1 className="text-xl font-semibold tracking-tight">{t.metasTitulo}</h1>

      {estado.metas.length === 0 ? (
        <div className="mt-8">
          <div className="flex items-start gap-3 border-l-2 border-linha pl-4">
            <Target size={20} aria-hidden="true" className="mt-1 shrink-0 text-tinta-suave" />
            <p className="font-serif text-xl leading-relaxed">{t.metasVazio}</p>
          </div>

          {objetivo && (
            <form onSubmit={criar} className="mt-8 max-w-[42ch]">
              <p className="font-serif text-2xl leading-relaxed">
                {t.metaObjetivo} <span className="font-semibold">{objetivo}</span>.
              </p>
              <label htmlFor="alvo" className="mt-6 block text-sm text-tinta-suave">
                {t.metaQuantoJuntar}
              </label>
              <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <input
                  id="alvo"
                  value={alvo}
                  onChange={(e) => setAlvo(e.target.value)}
                  inputMode="decimal"
                  placeholder={sugestao > 0 ? formatarReal(sugestao) : "R$ 3.000"}
                  className="tabular w-full min-w-0 border-b border-linha bg-transparent py-2 text-lg outline-none focus:border-tinta placeholder:text-tinta-suave"
                />
                <button
                  type="submit"
                  className="shrink-0 border border-tinta px-3 py-2 text-sm font-semibold hover:bg-tinta hover:text-papel"
                >
                  {t.metaCriar}
                </button>
              </div>
            </form>
          )}
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-12">
          {estado.metas.map((m) => {
            const pct = m.valorAlvo > 0 ? Math.min(100, (m.valorAtual / m.valorAlvo) * 100) : 0;
            const pctTexto = `${Math.round(pct)}%`;
            const falta = Math.max(0, m.valorAlvo - m.valorAtual);
            const meses = guardarPorMes > 0 ? Math.ceil(falta / guardarPorMes) : null;
            const concluida = falta <= 0;

            return (
              <section key={m.id}>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                  <div className="min-w-0">
                    <h2 className="font-serif text-2xl leading-tight">{m.nome}</h2>
                    <p className="tabular mt-1 text-sm text-tinta-suave">
                      <span className="font-semibold text-tinta">{formatarReal(m.valorAtual)}</span>{" "}
                      {t.metaDe(formatarReal(m.valorAlvo))}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => acoes.removerMeta(m.id)}
                    aria-label={t.metaExcluir}
                    className="shrink-0 border border-linha p-2 text-tinta-suave hover:border-tinta hover:text-tinta"
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </div>

                {/* Progresso: a porcentagem é escrita, a barra é só reforço visual. */}
                <div className="mt-4">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="text-tinta-suave">{t.metaProgresso}</span>
                    <span className="tabular font-semibold">{pctTexto}</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={Math.round(pct)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${m.nome} — ${pctTexto}`}
                    className="mt-2 h-2 w-full border border-linha bg-papel-fundo"
                  >
                    <div className="h-full bg-verde-cedula" style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <p className="mt-3 text-sm text-tinta-suave">
                  {concluida ? t.metaAlcancada : meses !== null ? t.metaFaltam(meses) : null}
                </p>

                {!concluida && (
                  <form
                    onSubmit={(e) => guardar(e, m.id)}
                    className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3"
                  >
                    <label htmlFor={`guardei-${m.id}`} className="sr-only">
                      {t.metaGuardei}
                    </label>
                    <input
                      id={`guardei-${m.id}`}
                      value={guardando[m.id] ?? ""}
                      onChange={(e) => setGuardando((g) => ({ ...g, [m.id]: e.target.value }))}
                      inputMode="decimal"
                      placeholder={`${t.metaGuardei}…`}
                      className="tabular w-full min-w-0 border-b border-linha bg-transparent py-2 outline-none focus:border-tinta placeholder:text-tinta-suave"
                    />
                    <button
                      type="submit"
                      className="shrink-0 border border-linha px-3 py-2 text-sm hover:border-tinta"
                    >
                      {t.metaGuardar}
                    </button>
                  </form>
                )}
              </section>
            );
          })}
        </div>
      )}
    </AppShell>
  );
}
