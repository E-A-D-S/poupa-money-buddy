import { ArrowDownRight } from "lucide-react";
import { useIdioma } from "./AppShell";
import { useEstado } from "@/lib/poupa/estado";
import { formatarReal, tempoDeTrabalho } from "@/lib/poupa/moeda";
import { unidadeTexto } from "@/lib/poupa/i18n";

/** Todo valor gasto aparece com sinal, ícone, rótulo e tempo de trabalho. */
export function ValorComTempo({ valor }: { valor: number }) {
  const estado = useEstado();
  const { idioma, t } = useIdioma();
  const tempo = tempoDeTrabalho(valor, estado.perfil?.rendaMensal ?? 0);

  return (
    <span className="tabular inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
      <ArrowDownRight size={14} aria-hidden="true" className="text-tinta-suave" />
      <span className="sr-only">{t.gasto}: </span>
      <span className="font-semibold">− {formatarReal(valor)}</span>
      {tempo && (
        <span className="text-tinta-suave">
          · {t.horasTrabalho(unidadeTexto(idioma, tempo.unidade, tempo.quantidade))}
        </span>
      )}
    </span>
  );
}
