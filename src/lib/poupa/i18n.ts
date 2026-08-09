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
  atrasaria: (d: number, meta?: string) => string;
  confortavel: (v: string) => string;
  idiomaLabel: string;
  categorias: Record<CategoriaId, string>;

  // Decisão de compra
  comprei: string;
  deixeiPraLa: string;
  registreiCompra: string;
  preservado: (total: string, tempo: string) => string;

  // Perguntas sobre a situação atual
  respostaSaldo: (livre: string, ate: string, gasto: string, guardar: string) => string;
  respostaMeta: (nome: string, atual: string, alvo: string, pct: number) => string;
  respostaSemMeta: string;

  // Metas
  metaObjetivo: string;
  metaQuantoJuntar: string;
  metaCriar: string;
  metaGuardei: string;
  metaGuardar: string;
  metaDe: (alvo: string) => string;
  metaFaltam: (meses: number) => string;
  metaAlcancada: string;
  metaExcluir: string;
  metaProgresso: string;

  // Relatório
  vocePreservou: string;
  preservadoVazio: string;
  equivaleA: string;
  diasDaMeta: (d: number) => string;
  decisoesRecentes: string;
  gastoPorCategoria: string;
  gastosDoMes: string;
  semGastosNoMes: string;
  compareMenos: (v: string, mes: string) => string;
  compareMais: (v: string, mes: string) => string;
  compareIgual: (mes: string) => string;

  // Demonstração e dados
  verExemplo: string;
  sairExemplo: string;
  faixaDemo: string;
  apagarDados: string;
  apagarPergunta: string;
  apagarConfirmar: string;
  cancelar: string;
  avisoPrototipo: string;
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
    "Não achei um valor aí. Se foi um gasto, me diga assim: \u201cmercado 45 ontem\u201d. Para só conferir, pergunte “quanto sobrou?”. Para saber se uma compra cabe:\u201cposso comprar um tênis de 400?\u201d.",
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
  atrasaria: (d, meta) =>
    meta ? `Sua meta "${meta}" atrasaria ${d} dias.` : `Sua meta atrasaria ${d} dias.`,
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

  comprei: "Comprei",
  deixeiPraLa: "Deixei pra lá",
  registreiCompra: "Certo, registrei a compra.",
  preservado: (total, tempo) => `Anotado. Você já preservou ${total} — ${tempo} do seu trabalho.`,

  respostaSaldo: (livre, ate, gasto, guardar) =>
    `Sobram ${livre} até ${ate}.\nVocê já gastou ${gasto} este mês, e ${guardar} estão reservados para a sua meta.`,
  respostaMeta: (nome, atual, alvo, pct) =>
    `Sua meta "${nome}": ${atual} de ${alvo} — ${pct}% do caminho.`,
  respostaSemMeta:
    "Você ainda não tem uma meta. Me diz o que você quer conquistar e a gente calcula juntos — é em Metas, ali em cima.",

  metaObjetivo: "Você está guardando para",
  metaQuantoJuntar: "Quanto você quer juntar?",
  metaCriar: "Criar meta",
  metaGuardei: "Guardei",
  metaGuardar: "Guardar",
  metaDe: (alvo) => `de ${alvo}`,
  metaFaltam: (meses) =>
    meses <= 1 ? "No seu ritmo, falta menos de um mês." : `No seu ritmo, faltam cerca de ${meses} meses.`,
  metaAlcancada: "Meta alcançada. Isso foi você.",
  metaExcluir: "Excluir meta",
  metaProgresso: "Progresso",

  vocePreservou: "Você preservou",
  preservadoVazio:
    "Ainda nada por aqui — e tudo bem. Quando você perguntar “posso comprar isso?” e responder “Deixei pra lá”, o valor entra aqui. É o dinheiro que você decidiu não gastar, e é o número que nenhum outro app te mostra.",
  equivaleA: "Equivale a",
  diasDaMeta: (d) => `${d} dias da sua meta`,
  decisoesRecentes: "As últimas que você deixou passar",
  gastoPorCategoria: "Gasto por categoria neste mês",
  gastosDoMes: "Cada gasto, no dia em que aconteceu",
  semGastosNoMes: "Nenhum gasto registrado neste mês ainda.",
  compareMenos: (v, mes) => `Você gastou ${v} a menos que em ${mes}.`,
  compareMais: (v, mes) => `Você gastou ${v} a mais que em ${mes}.`,
  compareIgual: (mes) => `Você gastou praticamente o mesmo que em ${mes}.`,

  verExemplo: "Ver exemplo",
  sairExemplo: "Sair do exemplo",
  faixaDemo: "Modo demonstração — dados de exemplo",
  apagarDados: "Apagar meus dados",
  apagarPergunta: "Apagar tudo o que está neste navegador? Não dá para desfazer.",
  apagarConfirmar: "Apagar tudo",
  cancelar: "Cancelar",
  avisoPrototipo:
    "Protótipo — seus dados ficam só neste navegador e não são enviados a lugar nenhum.",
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
    "I couldn't find an amount there. If it was an expense, try: \u201cgroceries 45 yesterday\u201d. To check a purchase: \u201ccan I buy sneakers for 400?\u201d. Or just ask \u201chow much is left?\u201d.",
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
  atrasaria: (d, meta) =>
    meta
      ? `Your goal "${meta}" would be delayed by ${d} days.`
      : `Your goal would be delayed by ${d} days.`,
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

  comprei: "I bought it",
  deixeiPraLa: "I let it go",
  registreiCompra: "Sure, I logged the purchase.",
  preservado: (total, tempo) => `Noted. You've already kept ${total} — ${tempo} of your work.`,

  respostaSaldo: (livre, ate, gasto, guardar) =>
    `You have ${livre} left until ${ate}.\nYou've spent ${gasto} this month, and ${guardar} is set aside for your goal.`,
  respostaMeta: (nome, atual, alvo, pct) =>
    `Your goal "${nome}": ${atual} of ${alvo} — ${pct}% of the way.`,
  respostaSemMeta:
    "You don't have a goal yet. Tell me what you want to achieve and we'll work it out together — it's under Goals, up there.",

  metaObjetivo: "You're saving for",
  metaQuantoJuntar: "How much do you want to save up?",
  metaCriar: "Create goal",
  metaGuardei: "I saved",
  metaGuardar: "Save",
  metaDe: (alvo) => `of ${alvo}`,
  metaFaltam: (meses) =>
    meses <= 1 ? "At your pace, less than a month to go." : `At your pace, about ${meses} months to go.`,
  metaAlcancada: "Goal reached. That was you.",
  metaExcluir: "Delete goal",
  metaProgresso: "Progress",

  vocePreservou: "You kept",
  preservadoVazio:
    "Nothing here yet — and that's fine. When you ask “can I buy this?” and answer “I let it go”, the amount lands here. It's the money you chose not to spend, and it's the number no other app shows you.",
  equivaleA: "That's",
  diasDaMeta: (d) => `${d} days of your goal`,
  decisoesRecentes: "The latest ones you let go",
  gastoPorCategoria: "Spending by category this month",
  gastosDoMes: "Every expense, on the day it happened",
  semGastosNoMes: "No expenses logged this month yet.",
  compareMenos: (v, mes) => `You spent ${v} less than in ${mes}.`,
  compareMais: (v, mes) => `You spent ${v} more than in ${mes}.`,
  compareIgual: (mes) => `You spent about the same as in ${mes}.`,

  verExemplo: "See example",
  sairExemplo: "Leave example",
  faixaDemo: "Demo mode — example data",
  apagarDados: "Delete my data",
  apagarPergunta: "Delete everything stored in this browser? This can't be undone.",
  apagarConfirmar: "Delete everything",
  cancelar: "Cancel",
  avisoPrototipo:
    "Prototype — your data stays in this browser only and is never sent anywhere.",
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
    "No encontré un valor. Si fue un gasto, dímelo así: \u201cmercado 45 ayer\u201d. Para solo consultar, pregunta “¿cuánto queda?”. Para saber si cabe una compra:\u201c¿puedo comprar unos tenis de 400?\u201d.",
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
  atrasaria: (d, meta) =>
    meta ? `Tu meta "${meta}" se atrasaría ${d} días.` : `Tu meta se atrasaría ${d} días.`,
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

  comprei: "Lo compré",
  deixeiPraLa: "Lo dejé pasar",
  registreiCompra: "Claro, registré la compra.",
  preservado: (total, tempo) => `Anotado. Ya conservaste ${total} — ${tempo} de tu trabajo.`,

  respostaSaldo: (livre, ate, gasto, guardar) =>
    `Te quedan ${livre} hasta ${ate}.\nYa gastaste ${gasto} este mes, y ${guardar} están reservados para tu meta.`,
  respostaMeta: (nome, atual, alvo, pct) =>
    `Tu meta "${nome}": ${atual} de ${alvo} — ${pct}% del camino.`,
  respostaSemMeta:
    "Todavía no tienes una meta. Dime qué quieres conseguir y lo calculamos juntos — está en Metas, ahí arriba.",

  metaObjetivo: "Estás guardando para",
  metaQuantoJuntar: "¿Cuánto quieres juntar?",
  metaCriar: "Crear meta",
  metaGuardei: "Guardé",
  metaGuardar: "Guardar",
  metaDe: (alvo) => `de ${alvo}`,
  metaFaltam: (meses) =>
    meses <= 1 ? "A tu ritmo, falta menos de un mes." : `A tu ritmo, faltan unos ${meses} meses.`,
  metaAlcancada: "Meta alcanzada. Eso fuiste tú.",
  metaExcluir: "Eliminar meta",
  metaProgresso: "Progreso",

  vocePreservou: "Conservaste",
  preservadoVazio:
    "Todavía nada por aquí — y está bien. Cuando preguntes “¿puedo comprar esto?” y respondas “Lo dejé pasar”, el valor entra aquí. Es el dinero que decidiste no gastar, y es el número que ningún otro app te muestra.",
  equivaleA: "Equivale a",
  diasDaMeta: (d) => `${d} días de tu meta`,
  decisoesRecentes: "Las últimas que dejaste pasar",
  gastoPorCategoria: "Gasto por categoría este mes",
  gastosDoMes: "Cada gasto, en el día en que ocurrió",
  semGastosNoMes: "Aún no hay gastos registrados este mes.",
  compareMenos: (v, mes) => `Gastaste ${v} menos que en ${mes}.`,
  compareMais: (v, mes) => `Gastaste ${v} más que en ${mes}.`,
  compareIgual: (mes) => `Gastaste prácticamente lo mismo que en ${mes}.`,

  verExemplo: "Ver ejemplo",
  sairExemplo: "Salir del ejemplo",
  faixaDemo: "Modo demostración — datos de ejemplo",
  apagarDados: "Borrar mis datos",
  apagarPergunta: "¿Borrar todo lo que está en este navegador? No se puede deshacer.",
  apagarConfirmar: "Borrar todo",
  cancelar: "Cancelar",
  avisoPrototipo:
    "Prototipo — tus datos quedan solo en este navegador y no se envían a ningún lugar.",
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
