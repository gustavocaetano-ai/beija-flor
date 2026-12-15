# Beija-Flor

**EN:** Case study of an integrated shift-management system for live-class moderation, built with Google Apps Script and Claude (AI-assisted development). This repository documents the problem, the approach and the results. It contains no source code and no real data.

**PT:** Estudo de caso de um sistema integrado de gestão de moderação de aulas ao vivo, feito em Google Apps Script com apoio de Claude. Este repositório documenta problema, abordagem e resultados. Não contém código-fonte nem dados reais.

## Context / Contexto
A school's digital operation runs 300+ live classes per week across two units, with up to 12 simultaneous broadcasts and a team of up to 15 moderators.

## Problem / Problema
Scheduling, attendance, absences, shift coverage, recording requests and teacher-payment closing were handled manually across spreadsheets.

## What the system does / O que faz
- Shift schedule and attendance check-in by geolocation, with travel and absence alerts
- Shift coverage with one-tap acceptance
- Teacher-payment closing
- Automatic shift confirmation by message
- Recording requests validated against schedule conflicts, room capacity and travel between units
- Daily and weekly summaries to reduce email volume
- Runs in **read-only mode over the original schedule**, so the source of truth is never altered

## Results / Resultados
| Routine | Before | After |
| --- | --- | --- |
| Shift confirmation | ~40 min per shift | ~30 s |
| Teacher-payment sheet | ~2 h | ~6 min |
| Weekly snack headcount for moderators | ~1 h | 1 click |

"Before" times are estimates of the earlier routine, not measured benchmarks.

## Design decisions / Decisões de projeto
- The original schedule stays **read-only**; the system works on top of it.
- New features are rolled out gradually, enabled by **switches in the spreadsheet itself**.
- A scheduling panel concentrates all triggers in a **single dispatcher**.

## Approach / Abordagem
I act as the product owner: I define requirements, business rules and tests, and validate them in live operation. The code is written with AI assistance (Claude) in Google Apps Script. I tested each version in real use and led its adoption by the team.

## Stack
Google Apps Script · Google Workspace (Sheets) · Claude

## Demo

A pasta [`demo/`](demo/) tem uma reimplementação didática de uma rotina (confirmação de turno), com dados totalmente fictícios e testes.
