import { Link } from "@tanstack/react-router";
import { MessageSquareText, Target, FileText } from "lucide-react";
import type { ReactNode } from "react";
import { Guilloche } from "./Guilloche";
import { useEstado, useAcoes } from "@/lib/poupa/estado";
import { DICIONARIO, IDIOMAS } from "@/lib/poupa/i18n";
import { formatarReal, noMesAtual, ultimoDiaDoMes } from "@/lib/poupa/moeda";

export function useIdioma() {
  const estado = useEstado();
  const idioma = estado.perfil?.idioma ?? "pt";
  return { idioma, t: DICIONARIO[idioma] };
}

function SeletorIdioma() {
  const estado = useEstado();
  const { definirIdioma } = useAcoes();
  const ativo = estado.perfil?.idioma ?? "pt";
  const { t } = useIdioma();

  return (
    <nav aria-label={t.idiomaLabel} className="flex items-center gap-2 text-xs">
      {IDIOMAS.map((i, idx) => (
        <span key={i.id} className="flex items-center gap-2">
          {idx > 0 && <span aria-hidden="true" className="text-tinta-suave">·</span>}
          <button
            type="button"
            onClick={() => definirIdioma(i.id)}
            aria-current={ativo === i.id ? "true" : undefined}
            className={
              ativo === i.id
                ? "text-tinta underline underline-offset-4"
                : "text-tinta-suave hover:text-tinta"
            }
          >
            {i.nome}
          </button>
        </span>
      ))}
    </nav>
  );
}

const ITENS = [
  { to: "/", icone: MessageSquareText, chave: "navConversa" as const },
  { to: "/metas", icone: Target, chave: "navMetas" as const },
  { to: "/relatorio", icone: FileText, chave: "navRelatorio" as const },
];

function Navegacao({ variante }: { variante: "topo" | "rodape" }) {
  const { t } = useIdioma();
  const base =
    variante === "topo"
      ? "hidden sm:flex items-center gap-6 text-sm"
      : "flex sm:hidden items-center justify-around border-t border-linha bg-papel py-2";

  return (
    <nav aria-label={t.navConversa} className={base}>
      {ITENS.map(({ to, icone: Icone, chave }) => (
        <Link
          key={to}
          to={to}
          activeOptions={{ exact: to === "/" }}
          activeProps={{ className: "text-tinta font-semibold" }}
          inactiveProps={{ className: "text-tinta-suave" }}
          className={
            variante === "topo"
              ? "flex items-center gap-2 py-1"
              : "flex flex-1 flex-col items-center gap-1 py-1 text-xs"
          }
        >
          <Icone size={18} aria-hidden="true" />
          <span>{t[chave]}</span>
        </Link>
      ))}
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const estado = useEstado();
  const { idioma, t } = useIdioma();

  const gastosDoMes = estado.transacoes
    .filter((tr) => noMesAtual(tr.data))
    .reduce((s, tr) => s + tr.valor, 0);
  const renda = estado.perfil?.rendaMensal ?? 0;
  const guardar = estado.perfil?.guardarPorMes ?? 0;
  const saldoLivre = renda - gastosDoMes - guardar;

  return (
    <div className="flex min-h-screen flex-col bg-papel text-tinta">
      <header className="relative overflow-hidden border-b border-linha">
        <Guilloche className="pointer-events-none absolute inset-0 h-full w-full text-tinta opacity-[0.06]" />
        <div className="relative mx-auto w-full max-w-[640px] px-5 pt-4 pb-3">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
            <Link to="/" className="min-w-0 truncate text-lg font-semibold tracking-tight">
              {t.app}
            </Link>
            <SeletorIdioma />
          </div>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-sm text-tinta-suave">
            <span>
              {t.livreAte} {ultimoDiaDoMes(idioma)}
            </span>
            <span className="tabular font-semibold text-tinta">
              {saldoLivre >= 0 ? "+" : "−"} {formatarReal(Math.abs(saldoLivre))}
            </span>
          </p>
          <div className="mt-3">
            <Navegacao variante="topo" />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[640px] flex-1 px-5 py-6">{children}</main>

      <div className="sticky bottom-0">
        <Navegacao variante="rodape" />
      </div>
    </div>
  );
}
