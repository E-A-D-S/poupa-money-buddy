import type { CategoriaId, Idioma } from "./types";

export const IDIOMAS: { id: Idioma; nome: string }[] = [
  { id: "pt", nome: "Português" },
  { id: "en", nome: "English" },
  { id: "es", nome: "Español" },
];

type Dic = {
  app: string;
  livreAte: string;
  navConversa: string;
  navMetas: string;
  navRelatorio: string;
  entradaPlaceholder: string;
  enviar: string;
  naoEraIsso: string;
  escolhaCategoria: string;
  anotei: (cat: string, quando: string) => string;
  corrigido: (desc: string, cat: string) => string;
  desfeito: string;
  vazio: string;
  hoje: string;
  ontem: string;
  anteontem: string;
  em: (data: string) => string;
  horasTrabalho: (q: string) => string;
  minutosTrabalho: (q: string) => string;
  diasTrabalho: (q: string) => string;
  gasto: string;
  naoEntendi: string;
  onbTitulo: string;
  onb1: string;
  onb2: string;
  onb3: string;
  onbAjuda1: string;
  onbAjuda2: string;
  onbAjuda3: string;
  continuar: string;
  metasVazio: string;
  metasTitulo: string;
  relatorioVazio: string;
  relatorioTitulo: string;
  emBreve: string;
  cabeTranquilo: string;
  cabeAperta: string;
  naoFecha: string;
  sobrariam: (v: string) => string;
  atrasaria: (d: number) => string;
  confortavel: (v: string) => string;
  idiomaLabel: string;
  categorias: Record<CategoriaId, string>;
};

const pt: Dic = {
  app: "Poupa",
  livreAte: "Livre até",
  navConversa: "Conversa",
  navMetas: "Metas",
  navRelatorio: "Relatório",
  entradaPlaceholder: "Escreva o que gastou…",
  enviar: "Enviar mensagem",
  naoEraIsso: "não era isso",
  escolhaCategoria: "Qual é a categoria certa?",
  anotei: (cat, quando) => `Anotei. ${cat}, ${quando}.`,
  corrigido: (desc, cat) => `Certo, anotei que "${desc}" é ${cat}.`,
  desfeito: "Tudo bem, apaguei esse registro.",
  vazio:
    "Me conta o último gasto que você lembra. Pode ser do jeito que vier — \u201calmoço 32\u201d, \u201cuber 18 ontem\u201d.",
  hoje: "hoje",
  ontem: "ontem",
  anteontem: "anteontem",
  em: (data) => `em ${data}`,
  horasTrabalho: (q) => `${q} do seu trabalho`,
  minutosTrabalho: (q) => `${q} do seu trabalho`,
  diasTrabalho: (q) => `${q} do seu trabalho`,
  gasto: "Gasto",
  naoEntendi:
    "Não achei um valor aí. Se foi um gasto, me diga assim: \u201cmercado 45 ontem\u201d. Se quiser saber se cabe uma compra, pergunte: \u201cposso comprar um tênis de 400?\u201d.",
  onbTitulo: "Vamos começar",
  onb1: "Quanto entra por mês, mais ou menos?",
  onb2: "Quanto você gostaria de guardar por mês?",
  onb3: "Guardar para quê?",
  onbAjuda1: "Pode ser um número aproximado. Ninguém vê isso além de você.",
  onbAjuda2: "Comece pequeno. Dá para mudar depois.",
  onbAjuda3: "Uma viagem, uma reserva, um curso… escreva do seu jeito.",
  continuar: "Continuar",
  metasTitulo: "Metas",
  metasVazio:
    "Ainda não temos uma meta por aqui. Uma meta é o que faz cada gasto virar decisão — sem ela, é só número.",
  relatorioTitulo: "Relatório",
  relatorioVazio:
    "Assim que você registrar alguns gastos, eu mostro aqui primeiro o que você conseguiu não gastar.",
  emBreve: "Em breve, nesta tela.",
  cabeTranquilo: "Cabe tranquilo.",
  cabeAperta: "Cabe, mas aperta.",
  naoFecha: "Esse mês não fecha.",
  sobrariam: (v) => `Sobrariam ${v} livres neste mês.`,
  atrasaria: (d) => `Sua meta atrasaria ${d} dias.`,
  confortavel: (v) => `Se quiser manter a meta intacta, o confortável hoje seria ${v}.`,
  idiomaLabel: "Idioma",
  categorias: {
    alimentacao: "Alimentação",
    transporte: "Transporte",
    moradia: "Moradia",
    lazer: "Lazer",
    compras: "Compras",
    outros: "Outros",
  },
};

const en: Dic = {
  ...pt,
  livreAte: "Free until",
  navConversa: "Chat",
  navMetas: "Goals",
  navRelatorio: "Report",
  entradaPlaceholder: "Write what you spent…",
  enviar: "Send message",
  naoEraIsso: "that's not it",
  escolhaCategoria: "Which category is right?",
  anotei: (cat, quando) => `Got it. ${cat}, ${quando}.`,
  corrigido: (desc, cat) => `Sure, I noted that "${desc}" is ${cat}.`,
  desfeito: "No problem, I removed that entry.",
  vazio:
    "Tell me the last expense you remember. However it comes — \u201clunch 32\u201d, \u201cuber 18 yesterday\u201d.",
  hoje: "today",
  ontem: "yesterday",
  anteontem: "the day before yesterday",
  em: (data) => `on ${data}`,
  horasTrabalho: (q) => `${q} of your work`,
  minutosTrabalho: (q) => `${q} of your work`,
  diasTrabalho: (q) => `${q} of your work`,
  gasto: "Expense",
  naoEntendi:
    "I couldn't find an amount there. If it was an expense, try: \u201cgroceries 45 yesterday\u201d. To check a purchase, ask: \u201ccan I buy sneakers for 400?\u201d.",
  onbTitulo: "Let's start",
  onb1: "Roughly how much comes in each month?",
  onb2: "How much would you like to save each month?",
  onb3: "Saving for what?",
  onbAjuda1: "A rough number is fine. Nobody sees this but you.",
  onbAjuda2: "Start small. You can change it later.",
  onbAjuda3: "A trip, a cushion, a course… write it your way.",
  continuar: "Continue",
  metasTitulo: "Goals",
  metasVazio:
    "No goal here yet. A goal is what turns each expense into a decision — without one, it's just numbers.",
  relatorioTitulo: "Report",
  relatorioVazio:
    "Once you log a few expenses, I'll show here first what you managed not to spend.",
  emBreve: "Coming soon on this screen.",
  cabeTranquilo: "It fits comfortably.",
  cabeAperta: "It fits, but it's tight.",
  naoFecha: "This month it doesn't add up.",
  sobrariam: (v) => `You'd have ${v} free this month.`,
  atrasaria: (d) => `Your goal would be delayed by ${d} days.`,
  confortavel: (v) => `To keep the goal intact, ${v} would be comfortable today.`,
  idiomaLabel: "Language",
  categorias: {
    alimentacao: "Food",
    transporte: "Transport",
    moradia: "Home",
    lazer: "Leisure",
    compras: "Shopping",
    outros: "Other",
  },
};

const es: Dic = {
  ...pt,
  livreAte: "Libre hasta",
  navConversa: "Conversación",
  navMetas: "Metas",
  navRelatorio: "Informe",
  entradaPlaceholder: "Escribe lo que gastaste…",
  enviar: "Enviar mensaje",
  naoEraIsso: "no era eso",
  escolhaCategoria: "¿Cuál es la categoría correcta?",
  anotei: (cat, quando) => `Anotado. ${cat}, ${quando}.`,
  corrigido: (desc, cat) => `Claro, anoté que "${desc}" es ${cat}.`,
  desfeito: "Está bien, borré ese registro.",
  vazio:
    "Cuéntame el último gasto que recuerdes. Como venga — \u201calmuerzo 32\u201d, \u201cuber 18 ayer\u201d.",
  hoje: "hoy",
  ontem: "ayer",
  anteontem: "anteayer",
  em: (data) => `el ${data}`,
  horasTrabalho: (q) => `${q} de tu trabajo`,
  minutosTrabalho: (q) => `${q} de tu trabajo`,
  diasTrabalho: (q) => `${q} de tu trabajo`,
  gasto: "Gasto",
  naoEntendi:
    "No encontré un valor. Si fue un gasto, dímelo así: \u201cmercado 45 ayer\u201d. Para saber si cabe una compra, pregunta: \u201c¿puedo comprar unos tenis de 400?\u201d.",
  onbTitulo: "Vamos a empezar",
  onb1: "¿Cuánto entra al mes, más o menos?",
  onb2: "¿Cuánto te gustaría guardar al mes?",
  onb3: "¿Guardar para qué?",
  onbAjuda1: "Un número aproximado basta. Nadie lo ve además de ti.",
  onbAjuda2: "Empieza con poco. Puedes cambiarlo después.",
  onbAjuda3: "Un viaje, un colchón, un curso… escríbelo a tu manera.",
  continuar: "Continuar",
  metasTitulo: "Metas",
  metasVazio:
    "Todavía no hay una meta aquí. Una meta convierte cada gasto en decisión — sin ella, son solo números.",
  relatorioTitulo: "Informe",
  relatorioVazio:
    "Cuando registres algunos gastos, aquí te muestro primero lo que lograste no gastar.",
  emBreve: "Pronto, en esta pantalla.",
  cabeTranquilo: "Cabe tranquilo.",
  cabeAperta: "Cabe, pero aprieta.",
  naoFecha: "Este mes no cierra.",
  sobrariam: (v) => `Te quedarían ${v} libres este mes.`,
  atrasaria: (d) => `Tu meta se atrasaría ${d} días.`,
  confortavel: (v) => `Para mantener la meta intacta, hoy lo cómodo sería ${v}.`,
  idiomaLabel: "Idioma",
  categorias: {
    alimentacao: "Alimentación",
    transporte: "Transporte",
    moradia: "Vivienda",
    lazer: "Ocio",
    compras: "Compras",
    outros: "Otros",
  },
};

export const DICIONARIO: Record<Idioma, Dic> = { pt, en, es };

export function unidadeTexto(
  idioma: Idioma,
  unidade: "minutos" | "horas" | "dias",
  q: number,
): string {
  const n = String(q).replace(".", idioma === "en" ? "." : ",");
  if (idioma === "en")
    return unidade === "minutos" ? `${n} min` : unidade === "horas" ? `${n}h` : `${n} days`;
  if (idioma === "es")
    return unidade === "minutos" ? `${n} min` : unidade === "horas" ? `${n}h` : `${n} días`;
  return unidade === "minutos" ? `${n} min` : unidade === "horas" ? `${n}h` : `${n} dias`;
}
