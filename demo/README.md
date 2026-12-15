# Demo: confirmação de turno (dados fictícios)

Reimplementação **didática e independente** de uma das rotinas do Beija-Flor: a mensagem diária de chegada dos moderadores. Não contém código, dados, nomes, planilhas ou regras internas de nenhuma instituição. Todos os nomes e horários são inventados.

## O que demonstra

- leitura de duas fontes de escala: grade semanal fixa e exceções por data (a exceção vence a grade);
- regra de negócio: chegada = primeira aula do dia menos 30 minutos;
- mensagem pronta, agrupada por unidade e ordenada por horário;
- lógica separada do Apps Script (`Logic.gs`), por isso testável em Node.

## Como rodar os testes

```bash
node demo/test/logic.test.js
```

Saída esperada para uma segunda-feira fictícia:

```text
Confirmação de chegada, 2026-12-14

Unidade A
- 07:00 Moderador A (Turma 1)

Unidade B
- 07:00 Moderador B (Turma 3)
- 13:00 Moderador C (Turma 4)
```

## Como usar no Google Apps Script

1. Crie uma planilha com as abas `Grade` e `Excecoes`, usando os cabeçalhos dos arquivos em `data/`.
2. Em Extensões > Apps Script, cole `Logic.gs` e `Code.gs`.
3. Crie um gatilho diário para `enviarConfirmacaoDoDia`.

## Limites

É uma demonstração de uma única rotina. O sistema real tem mais módulos (ponto por geolocalização, cobertura de turno, pedidos de gravação, fechamento de pagamento) que não estão publicados.

*Demo built with AI assistance (Claude); requirements, rules and tests defined by the author.*
