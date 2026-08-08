import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { AppShell, useIdioma } from "@/components/poupa/AppShell";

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

function Relatorio() {
  const { t } = useIdioma();
  return (
    <AppShell>
      <h1 className="text-xl font-semibold tracking-tight">{t.relatorioTitulo}</h1>
      <div className="mt-8 flex items-start gap-3 border-l-2 border-linha pl-4">
        <FileText size={20} aria-hidden="true" className="mt-1 shrink-0 text-tinta-suave" />
        <p className="font-serif text-xl leading-relaxed">{t.relatorioVazio}</p>
      </div>
      <p className="mt-4 text-sm text-tinta-suave">{t.emBreve}</p>
    </AppShell>
  );
}
