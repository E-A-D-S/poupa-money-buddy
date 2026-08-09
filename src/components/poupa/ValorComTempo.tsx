import { ArrowDownRight } from "lucide-react";
import { useIdioma } from "./AppShell";
import { useEstado } from "@/lib/poupa/estado";
import { formatarReal, tempoDeTrabalho } from "@/lib/poupa/moeda";
import { unidadeTexto } from "@/lib/poupa/i18n";
import { CATEGORIA_COR } from "@/lib/poupa/categorias";
import type { CategoriaId } from "@/lib/poupa/types";

/**
 * Todo valor gasto aparece com sinal, ícone, rótulo e tempo de trabalho.
 * A cor da categoria é a última camada: se ela sumir, nada de essencial se perde.
 */
export function ValorComTempo({
  valor,
  categoria,
}: {
  valor: number;
  categoria?: CategoriaId;
}) {
  const estado = useEstado();
  const { idioma, t } = useIdioma();
  const tempo = tempoDeTrabalho(valor, estado.perfil?.rendaMensal ?? 0);

  return (
    <span className="tabular inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
      {categoria && (
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`inline-block h-2.5 w-2.5 rounded-full ${CATEGORIA_COR[categoria]}`}
          />
          <span className="text-tinta-suave">{t.categorias[categoria]}</span>
        </span>
      )}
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
