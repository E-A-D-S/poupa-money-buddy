import { useCallback, useEffect, useSyncExternalStore } from "react";
import type { DecisaoEvitada, Mensagem, Meta, Perfil, Transacao } from "./types";

const CHAVE = "poupa.estado.v1";

export interface Estado {
  perfil: Perfil | null;
  transacoes: Transacao[];
  metas: Meta[];
  decisoes: DecisaoEvitada[];
  mensagens: Mensagem[];
}

const inicial: Estado = {
  perfil: null,
  transacoes: [],
  metas: [],
  decisoes: [],
  mensagens: [],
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

  return {
    salvarPerfil,
    definirIdioma,
    adicionarTransacao,
    removerTransacao,
    recategorizar,
    adicionarMensagem,
    removerMensagensDaTransacao,
  };
}
