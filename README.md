<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="imagens/sofia-noite.svg">
    <img src="imagens/sofia.svg" width="96" alt="Marca do Zulli">
  </picture>
</p>

<h1 align="center">zulli</h1>

<p align="center"><strong>O saldo certo, dito com calma.</strong></p>

<p align="center"><a href="https://theneus2000.github.io/zulli-vitrine/">Ver a página do projeto</a></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="imagens/hoje-noite.webp">
  <img src="imagens/hoje-dia.webp" alt="Tela Hoje: calendário de mesa com quanto dá para gastar no dia, saldos por banco e avisos da Sofia">
</picture>

O Zulli é um assistente de finanças pessoais em português. Ele mostra quanto dá para gastar hoje, já descontando as contas, os envelopes e o cartão. No dia a dia, a conversa acontece pelo Telegram, com a Sofia.

## Como funciona

1. **Você fala do seu jeito.** "Mercado 45,90 ontem" vira uma proposta com valor, data, conta e categoria.
2. **As regras fazem as contas.** A IA interpreta e explica; os números saem de funções testadas.
3. **O toque final é seu.** Nada é gravado antes do Confirmar.

## Telas

| Compromissos | Orçamento | Previsão |
|---|---|---|
| ![Caderno com o calendário do mês](imagens/compromissos-dia-recorte.webp) | ![Ampulheta e medidor de gastos](imagens/orcamento-dia-recorte.webp) | ![Relógio com a curva do saldo previsto](imagens/previsao-dia-recorte.webp) |

| Fechamento do mês | Dívidas | Patrimônio |
|---|---|---|
| ![Balança de entradas e saídas](imagens/fechamento-dia-recorte.webp) | ![Peso com o total devido](imagens/dividas-dia-recorte.webp) | ![Planta e quadro do patrimônio](imagens/patrimonio-dia-recorte.webp) |

Os bancos e valores das telas são fictícios.

## Bastidores

- Dinheiro sempre em centavos inteiros.
- Período conferido com o banco fica travado para a tela, o bot e a importação.
- 25 módulos com fronteiras verificadas por teste e 186 arquivos de teste (dezembro de 2026).
- Extratos entram por OFX ou CSV, sem conexão com bancos.

**Tecnologias:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Drizzle, Postgres no Supabase, Vercel, Telegram, Claude e Vitest.

## Sobre este repositório

Aqui ficam só a página e as imagens de apresentação. O Zulli é de uso pessoal, não tem cadastro aberto, e o código do aplicativo é privado.

A fonte Plus Jakarta Sans é distribuída sob a [licença OFL](fontes/OFL.txt).
