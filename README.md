# Beija-Flor

**EN:** Case study of an integrated shift-management system for live-class moderation, built with Google Apps Script and Claude (AI-assisted development). This repository documents the problem, the approach and the results. It contains no source code and no real data.

**PT:** Estudo de caso de um sistema integrado de gestão de moderação de aulas ao vivo, feito em Google Apps Script com apoio de Claude. Este repositório documenta problema, abordagem e resultados. Não contém código-fonte nem dados reais.

## Context / Contexto
A school's digital operation runs 300+ live classes per week across two units, with up to 12 simultaneous broadcasts and a team of up to 15 moderators.

## Problem / Problema
Scheduling, attendance, absences, shift coverage, recording requests and teacher-payment closing were handled manually across spreadsheets.

## What the system does / O que faz
- Shift schedule and attendance check-in by geolocation
- Absence alerts
- Shift coverage with one-tap acceptance
- Recording requests
- Teacher-payment closing
- Runs in **read-only mode over the original schedule**, so the source of truth is never altered

## Results / Resultados
| Routine | Before | After |
| --- | --- | --- |
| Shift confirmation | ~40 min per shift | ~30 s |
| Teacher-payment sheet | ~2 h | ~6 min |
| Weekly snack headcount for moderators | ~1 h | 1 click |

"Before" times are estimates of the earlier routine, not measured benchmarks.

## Approach / Abordagem
I act as the product owner: I define requirements, business rules and tests, and validate them in live operation. The code is written with AI assistance (Claude) in Google Apps Script. Iteration happens in production-like conditions, with the operations team as users.

## Stack
Google Apps Script · Google Workspace (Sheets) · Claude
