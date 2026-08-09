import { useCallback, useEffect, useSyncExternalStore } from "react";
import type { DecisaoEvitada, Mensagem, Meta, Perfil, Transacao } from "./types";

const CHAVE = "poupa.estado.v1";
const CHAVE_BACKUP = "poupa.antes-da-demo.v1";

export interface Estado {
  perfil: Perfil | null;
  transacoes: Transacao[];
  metas: Meta[];
  decisoes: DecisaoEvitada[];
  mensagens: Mensagem[];
  /** Modo demonstração ativo: os dados na tela são de exemplo. */
  demo: boolean;
}

const inicial: Estado = {
  perfil: null,
  transacoes: [],
  metas: [],
  decisoes: [],
  mensagens: [],
  demo: false,
};

let estado: Estado = inicial;
let carregado = false;
const ouvintes = new Set<() => void>();

function notificar() {
  for (const o of ouvintes) o();
}

function persistir() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
  } catch {
    /* armazenamento indisponível: seguimos em memória */
  }
}

export function carregar() {
  if (carregado || typeof window === "undefined") return;
  carregado = true;
  try {
    const cru = localStorage.getItem(CHAVE);
    if (cru) estado = { ...inicial, ...(JSON.parse(cru) as Partial<Estado>) };
  } catch {
    estado = inicial;
  }
  notificar();
}

export function definir(atualiza: (e: Estado) => Estado) {
  estado = atualiza(estado);
  persistir();
  notificar();
}

function subscrever(cb: () => void) {
  ouvintes.add(cb);
  return () => ouvintes.delete(cb);
}

const snapshotServidor = inicial;

export function useEstado() {
  const estadoAtual = useSyncExternalStore(
    subscrever,
    () => estado,
    () => snapshotServidor,
  );

  useEffect(() => {
    carregar();
  }, []);

  return estadoAtual;
}

export function useHidratado() {
  return useSyncExternalStore(
    subscrever,
    () => carregado,
    () => false,
  );
}

export function novoId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useAcoes() {
  const salvarPerfil = useCallback((perfil: Perfil) => {
    definir((e) => ({ ...e, perfil }));
  }, []);

  const definirIdioma = useCallback((idioma: Perfil["idioma"]) => {
    definir((e) => ({
      ...e,
      perfil: e.perfil
        ? { ...e.perfil, idioma }
        : { rendaMensal: 0, guardarPorMes: 0, objetivo: "", idioma },
    }));
  }, []);

  const adicionarTransacao = useCallback((t: Transacao) => {
    definir((e) => ({ ...e, transacoes: [...e.transacoes, t] }));
  }, []);

  const removerTransacao = useCallback((id: string) => {
    definir((e) => ({ ...e, transacoes: e.transacoes.filter((t) => t.id !== id) }));
  }, []);

  const recategorizar = useCallback((id: string, categoria: Transacao["categoria"]) => {
    definir((e) => ({
      ...e,
      transacoes: e.transacoes.map((t) => (t.id === id ? { ...t, categoria } : t)),
    }));
  }, []);

  const adicionarMensagem = useCallback((m: Mensagem) => {
    definir((e) => ({ ...e, mensagens: [...e.mensagens, m] }));
  }, []);

  const removerMensagensDaTransacao = useCallback((transacaoId: string) => {
    definir((e) => ({
      ...e,
      mensagens: e.mensagens.filter((m) => m.transacaoId !== transacaoId),
    }));
  }, []);

  /** Registra uma compra que o usuário decidiu não fazer. */
  const registrarDecisaoEvitada = useCallback((d: DecisaoEvitada) => {
    definir((e) => ({ ...e, decisoes: [...e.decisoes, d] }));
  }, []);

  /** Marca o que o usuário fez depois de perguntar "posso comprar isso?". */
  const resolverConsulta = useCallback(
    (mensagemId: string, desfecho: "comprei" | "deixei") => {
      definir((e) => ({
        ...e,
        mensagens: e.mensagens.map((m) =>
          m.id === mensagemId && m.consulta
            ? { ...m, consulta: { ...m.consulta, desfecho } }
            : m,
        ),
      }));
    },
    [],
  );

  const salvarMeta = useCallback((meta: Meta) => {
    definir((e) => ({
      ...e,
      metas: e.metas.some((m) => m.id === meta.id)
        ? e.metas.map((m) => (m.id === meta.id ? meta : m))
        : [...e.metas, meta],
    }));
  }, []);

  const removerMeta = useCallback((id: string) => {
    definir((e) => ({ ...e, metas: e.metas.filter((m) => m.id !== id) }));
  }, []);

  const guardarNaMeta = useCallback((id: string, valor: number) => {
    definir((e) => ({
      ...e,
      metas: e.metas.map((m) =>
        m.id === id ? { ...m, valorAtual: Math.max(0, m.valorAtual + valor) } : m,
      ),
    }));
  }, []);

  /** Apaga tudo que está neste navegador. Não há nada em servidor algum. */
  const apagarTudo = useCallback(() => {
    try {
      localStorage.removeItem(CHAVE);
      localStorage.removeItem(CHAVE_BACKUP);
    } catch {
      /* armazenamento indisponível */
    }
    definir(() => ({ ...inicial }));
  }, []);

  /** Guarda os dados reais e coloca dados de exemplo na tela. */
  const entrarDemo = useCallback((exemplo: Omit<Estado, "demo">) => {
    definir((e) => {
      if (!e.demo) {
        try {
          localStorage.setItem(CHAVE_BACKUP, JSON.stringify(e));
        } catch {
          /* armazenamento indisponível */
        }
      }
      return { ...exemplo, demo: true };
    });
  }, []);

  /** Devolve os dados reais que estavam guardados. */
  const sairDemo = useCallback(() => {
    let anterior: Estado | null = null;
    try {
      const cru = localStorage.getItem(CHAVE_BACKUP);
      if (cru) anterior = { ...inicial, ...(JSON.parse(cru) as Partial<Estado>) };
      localStorage.removeItem(CHAVE_BACKUP);
    } catch {
      anterior = null;
    }
    definir((e) => ({ ...(anterior ?? { ...inicial, perfil: e.perfil }), demo: false }));
  }, []);

  return {
    salvarPerfil,
    definirIdioma,
    adicionarTransacao,
    removerTransacao,
    recategorizar,
    adicionarMensagem,
    removerMensagensDaTransacao,
    registrarDecisaoEvitada,
    resolverConsulta,
    salvarMeta,
    removerMeta,
    guardarNaMeta,
    apagarTudo,
    entrarDemo,
    sairDemo,
  };
}
