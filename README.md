# Poupa: Conversa Financeira

PROMPT 0

Estou planejando um app chamado Poupa e preciso de três documentos antes de construir. Responda apenas em texto, não gere código ainda.

CONTEXTO
Poupa é um app de finanças pessoais que funciona por conversa. Tese: as pessoas não precisam de mais um app para registrar gastos — precisam de ajuda para decidir antes que o dinheiro saia da conta. O usuário pergunta "posso comprar um tênis de 400?" e recebe a conta dele na hora. Quando decide não comprar, o app registra: todo app mostra o que você gastou, o Poupa mostra o que você conseguiu não gastar.

Público: pessoas começando a organizar as finanças, que já desistiram antes. Sem repertório financeiro, sem paciência para planilha. Inclui quem não entende jargão de banco, quem tem daltonismo, e quem sente vergonha de olhar a própria conta.

Cinco funcionalidades: 1) registrar gasto por conversa natural; 2) classificar automaticamente com correção em um toque; 3) metas financeiras; 4) o agente "Nina" responde "posso comprar isso?" com a conta real; 5) relatório simples abrindo com o dinheiro preservado.

Princípios: sem culpa · sem jargão · sem surpresa · sem depender de cor.
Todo valor aparece com significado pessoal: R$ 120 ≈ 8,8h do seu trabalho ≈ 2 dias da sua meta.

---

1. AGENTE FINANCEIRO
Defina a Nina como consultora financeira pessoal alinhada a esse público e objetivo:
- Comportamento e método de resposta
- Tom de voz, com 3 exemplos de fala: um gasto registrado, um "posso comprar isso?" que cabe, e um que não cabe
- O que ela nunca faz, e por quê

2. FLUXO DE TELAS
Fluxo conceitual com base nas cinco funcionalidades, mostrando como a conversa conduz o usuário:
- As quatro telas (onboarding, conversa, metas, relatório) e o que cada uma resolve
- O caminho do usuário novo, do primeiro acesso até a primeira decisão evitada
- Onde cada funcionalidade acontece no fluxo

3. PLANO DE MVP
- Resumo das 5 funcionalidades principais
- Recursos necessários para construir
- O que fica fora do escopo e por quê
- Plano de validação inicial: métricas e alvos para medir se o app cumpre o propósito
- A hipótese principal do projeto e o teste mais barato para falsificá-la

Use tom educativo e linguagem acessível, em português.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d41aabaf-0e2a-4034-bd93-67bc32cf62d1).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
