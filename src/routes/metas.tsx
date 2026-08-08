import { createFileRoute } from "@tanstack/react-router";
import { Target } from "lucide-react";
import { AppShell, useIdioma } from "@/components/poupa/AppShell";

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
  return (
    <AppShell>
      <h1 className="text-xl font-semibold tracking-tight">{t.metasTitulo}</h1>
      <div className="mt-8 flex items-start gap-3 border-l-2 border-linha pl-4">
        <Target size={20} aria-hidden="true" className="mt-1 shrink-0 text-tinta-suave" />
        <p className="font-serif text-xl leading-relaxed">{t.metasVazio}</p>
      </div>
      <p className="mt-4 text-sm text-tinta-suave">{t.emBreve}</p>
    </AppShell>
  );
}
