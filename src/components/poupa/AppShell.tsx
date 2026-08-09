import { Link } from "@tanstack/react-router";
import { MessageSquareText, Target, FileText } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Guilloche } from "./Guilloche";
import { useEstado, useAcoes } from "@/lib/poupa/estado";
import { DICIONARIO, IDIOMAS } from "@/lib/poupa/i18n";
import { formatarReal, noMesAtual, ultimoDiaDoMes } from "@/lib/poupa/moeda";
import { estadoDeExemplo } from "@/lib/poupa/demo";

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

/** Liga e desliga os dados de exemplo. Os dados reais ficam guardados enquanto isso. */
function BotaoExemplo() {
  const estado = useEstado();
  const { entrarDemo, sairDemo } = useAcoes();
  const { idioma, t } = useIdioma();

  return (
    <button
      type="button"
      onClick={() => (estado.demo ? sairDemo() : entrarDemo(estadoDeExemplo(idioma)))}
      className="shrink-0 border border-linha px-2 py-1 text-xs text-tinta-suave hover:border-tinta hover:text-tinta"
    >
      {estado.demo ? t.sairExemplo : t.verExemplo}
    </button>
  );
}

/** Apagar tudo: não existe servidor, então isto realmente apaga tudo. */
function ApagarDados() {
  const { apagarTudo } = useAcoes();
  const { t } = useIdioma();
  const [confirmando, setConfirmando] = useState(false);

  if (!confirmando) {
    return (
      <button
        type="button"
        onClick={() => setConfirmando(true)}
        className="underline underline-offset-4 hover:text-tinta"
      >
        {t.apagarDados}
      </button>
    );
  }

  return (
    <span className="flex flex-wrap items-center gap-3">
      <span>{t.apagarPergunta}</span>
      <button
        type="button"
        onClick={() => {
          apagarTudo();
          setConfirmando(false);
        }}
        className="border border-tinta px-2 py-1 font-semibold text-tinta hover:bg-tinta hover:text-papel"
      >
        {t.apagarConfirmar}
      </button>
      <button
        type="button"
        onClick={() => setConfirmando(false)}
        className="underline underline-offset-4 hover:text-tinta"
      >
        {t.cancelar}
      </button>
    </span>
  );
}

/**
 * O cabeçalho encolhe ao rolar, mas nunca sai da tela.
 * Numa conversa longa o usuário nunca precisa voltar ao topo para
 * saber quanto ainda sobra no mês.
 *
 * Duas travas contra o cabeçalho brigar consigo mesmo:
 *
 * 1. HISTERESE — encolher a ~90px torna a página mais curta, o navegador
 *    reajusta a rolagem, e com um limite único isso volta a cruzar o limite
 *    no sentido oposto: pisca sem parar. Fechar em 72 e só reabrir em 24
 *    cria uma zona morta onde nada acontece.
 * 2. ROLAGEM MÍNIMA — em telas curtas (o Relatório com poucos gastos),
 *    encolher consome quase toda a rolagem disponível e o efeito é o mesmo.
 *    Abaixo de 240px de rolagem, o cabeçalho simplesmente não encolhe.
 */
function useCabecalhoCompacto() {
  const [compacto, setCompacto] = useState(false);

  useEffect(() => {
    let quadro = 0;

    const avaliar = () => {
      quadro = 0;
      const y = window.scrollY;
      const rolavel = document.documentElement.scrollHeight - window.innerHeight;

      if (rolavel < 240) {
        setCompacto(false);
        return;
      }
      setCompacto((atual) => (atual ? y > 24 : y > 72));
    };

    const agendar = () => {
      if (!quadro) quadro = requestAnimationFrame(avaliar);
    };

    avaliar();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar, { passive: true });
    return () => {
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, []);

  return compacto;
}

export function AppShell({ children }: { children: ReactNode }) {
  const estado = useEstado();
  const { idioma, t } = useIdioma();
  const compacto = useCabecalhoCompacto();

  const gastosDoMes = estado.transacoes
    .filter((tr) => noMesAtual(tr.data))
    .reduce((s, tr) => s + tr.valor, 0);
  const renda = estado.perfil?.rendaMensal ?? 0;
  const guardar = estado.perfil?.guardarPorMes ?? 0;
  const saldoLivre = renda - gastosDoMes - guardar;

  return (
    <div className="flex min-h-screen flex-col bg-papel text-tinta">
      {estado.demo && (
        <p
          role="status"
          className="border-b border-linha bg-papel-fundo px-5 py-2 text-center text-xs text-tinta-suave"
        >
          {t.faixaDemo}
        </p>
      )}

      {/* Fixo no topo: o saldo acompanha a rolagem, encolhendo. */}
      <header className="sticky top-0 z-20 overflow-hidden border-b border-linha bg-papel">
        <Guilloche
          className={`pointer-events-none absolute inset-0 h-full w-full text-tinta ${
            compacto ? "opacity-[0.06]" : "opacity-[0.13]"
          }`}
        />
        <div
          className={`relative mx-auto w-full max-w-[640px] px-5 transition-[padding] duration-200 ${
            compacto ? "py-2.5" : "pt-4 pb-4"
          }`}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
            <div className="flex min-w-0 items-baseline gap-3">
              <Link to="/" className="shrink-0 text-lg font-semibold tracking-tight uppercase">
                {t.app}
              </Link>
              {compacto && (
                <p
                  className={`tabular truncate text-lg leading-none font-semibold ${
                    saldoLivre >= 0 ? "text-tinta" : "text-compras"
                  }`}
                >
                  <span className="sr-only">
                    {t.livreAte} {ultimoDiaDoMes(idioma)}:{" "}
                  </span>
                  {saldoLivre >= 0 ? "+" : "−"} {formatarReal(Math.abs(saldoLivre))}
                </p>
              )}
            </div>
            <SeletorIdioma />
          </div>

          {/* O saldo é o herói da tela — número de cédula, grande e tabular. */}
          {!compacto && (
            <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
              <div className="min-w-0">
                <p className="text-[0.68rem] tracking-[0.2em] text-tinta-suave uppercase">
                  {t.livreAte} {ultimoDiaDoMes(idioma)}
                </p>
                <p
                  className={`tabular mt-1 text-4xl leading-none font-semibold sm:text-5xl ${
                    saldoLivre >= 0 ? "text-tinta" : "text-compras"
                  }`}
                >
                  {saldoLivre >= 0 ? "+" : "−"} {formatarReal(Math.abs(saldoLivre))}
                </p>
              </div>
            </div>
          )}

          <div
            className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 ${
              compacto ? "mt-2" : "mt-6"
            }`}
          >
            <Navegacao variante="topo" />
            <BotaoExemplo />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[640px] flex-1 px-5 py-6">{children}</main>

      <footer className="mx-auto w-full max-w-[640px] px-5 pb-8">
        <div className="border-t border-linha pt-4 text-xs text-tinta-suave">
          <p>{t.avisoPrototipo}</p>
          <p className="mt-2">
            <ApagarDados />
          </p>
        </div>
      </footer>

      <div className="sticky bottom-0">
        <Navegacao variante="rodape" />
      </div>
    </div>
  );
}
