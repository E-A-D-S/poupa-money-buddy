import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { DICIONARIO } from "@/lib/poupa/i18n";
import { novoId, useAcoes, useEstado, useHidratado } from "@/lib/poupa/estado";
import { extrairValor } from "@/lib/poupa/parser";
import { Guilloche } from "@/components/poupa/Guilloche";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Poupa — três perguntas para começar" },
      {
        name: "description",
        content:
          "Sem cadastro e sem senha: responda três perguntas e o Poupa já sabe o que cabe no seu mês.",
      },
      { property: "og:title", content: "Poupa — três perguntas para começar" },
      {
        property: "og:description",
        content: "Sem cadastro e sem senha: três perguntas e você já começa a decidir melhor.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});

function Onboarding() {
  const navigate = useNavigate();
  const estado = useEstado();
  const hidratado = useHidratado();
  const { salvarPerfil, salvarMeta } = useAcoes();
  const idioma = estado.perfil?.idioma ?? "pt";
  const t = DICIONARIO[idioma];

  const [passo, setPasso] = useState(0);
  const [renda, setRenda] = useState("");
  const [guardar, setGuardar] = useState("");
  const [objetivo, setObjetivo] = useState("");

  useEffect(() => {
    if (hidratado && estado.perfil && estado.perfil.rendaMensal > 0) {
      navigate({ to: "/" });
    }
  }, [hidratado, estado.perfil, navigate]);

  const perguntas = [
    { titulo: t.onb1, ajuda: t.onbAjuda1, valor: renda, set: setRenda, numerico: true },
    { titulo: t.onb2, ajuda: t.onbAjuda2, valor: guardar, set: setGuardar, numerico: true },
    { titulo: t.onb3, ajuda: t.onbAjuda3, valor: objetivo, set: setObjetivo, numerico: false },
  ];
  const atual = perguntas[passo]!;

  function avancar(e: React.FormEvent) {
    e.preventDefault();
    if (!atual.valor.trim()) return;
    if (passo < 2) {
      setPasso(passo + 1);
      return;
    }
    const porMes = extrairValor(guardar) ?? 0;
    const nomeMeta = objetivo.trim();

    salvarPerfil({
      rendaMensal: extrairValor(renda) ?? 0,
      guardarPorMes: porMes,
      objetivo: nomeMeta,
      idioma,
    });

    // A terceira pergunta JÁ é a meta. Sem isto, a Nina falaria de uma
    // "sua meta" que nunca chegou a existir.
    if (nomeMeta) {
      salvarMeta({
        id: novoId(),
        nome: nomeMeta,
        valorAlvo: porMes > 0 ? porMes * 12 : 0,
        valorAtual: 0,
      });
    }

    navigate({ to: "/" });
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-papel text-tinta">
      <Guilloche className="pointer-events-none absolute inset-x-0 top-0 h-80 w-full text-tinta opacity-[0.14]" />
      <div className="relative mx-auto flex w-full max-w-[640px] flex-1 flex-col px-5 py-10">
        <p className="text-lg font-semibold tracking-tight">{t.app}</p>

        <div className="mt-12 flex-1">
          <p className="text-sm text-tinta-suave">
            {passo + 1} / 3 · {t.onbTitulo}
          </p>
          <h1 className="mt-3 font-serif text-3xl leading-snug">{atual.titulo}</h1>
          <p className="mt-3 font-serif text-base text-tinta-suave">{atual.ajuda}</p>

          <form onSubmit={avancar} className="mt-8 flex flex-col gap-4">
            <label className="sr-only" htmlFor="resposta">
              {atual.titulo}
            </label>
            <input
              id="resposta"
              key={passo}
              autoFocus
              inputMode={atual.numerico ? "decimal" : "text"}
              value={atual.valor}
              onChange={(e) => atual.set(e.target.value)}
              placeholder={atual.numerico ? "R$ 0" : "…"}
              className="tabular w-full border-b border-tinta bg-transparent pb-2 text-2xl outline-none placeholder:text-tinta-suave"
            />
            <button
              type="submit"
              className="self-start border border-tinta px-4 py-2 text-sm font-semibold text-tinta hover:bg-tinta hover:text-papel"
            >
              {t.continuar}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
