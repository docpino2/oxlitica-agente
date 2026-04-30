# PROJECT_CONTEXT

## Proyecto

`Oxlitica` es el agente autonomo de OxLER para:

- gestion inteligente del riesgo en salud
- gestion poblacional
- modelacion analitica avanzada

Este repositorio contiene **solo el frontend independiente** de `Oxlitica`.
No debe incluir codigo, branding operativo ni dependencias de otros productos
distintos a las referencias conceptuales del ecosistema OxLER.

## Alcance del repo

Este repo incluye:

- landing/workspace institucional de `Oxlitica`
- interfaz conectable a una API local/remota
- panel de interaccion con el agente
- render de salida estructurada
- exportacion de resultados a Word, PDF y Excel desde navegador

Este repo no incluye:

- backend Python del agente
- llaves API
- datos sensibles
- despliegues de `PegaXus`
- despliegues de `OncoAgente Auditor`

## Identidad de producto

`Oxlitica` debe presentarse como:

- un agente independiente dentro del ecosistema `Penta`
- una capa institucional de analitica aplicada
- un workspace claro, elegante y ejecutable

La interfaz debe evitar:

- excesiva densidad visual
- apariencia experimental o demasiado tecnica
- dependencia narrativa de otros agentes

## Relacion con el ecosistema

`Oxlitica` puede interoperar con:

- `OncoAgente Auditor`
- `PegaXus`

Pero su identidad visual, narrativa y funcional en este repo debe seguir siendo
propia.

## Stack actual

Frontend estatico:

- `index.html`
- `styles.css`
- `app.js`

Assets:

- `assets/oxler-logo.png`

No requiere build para correr localmente.

## Integracion esperada

El frontend se conecta a una API del agente mediante `Base URL`.

Endpoints usados actualmente:

- `GET /health`
- `GET /analytics/general/capabilities`
- `POST /pipelines/oncology/profile`
- `POST /agent/plan`
- `POST /llm/chat`

La integracion LLM se hace **por backend**, nunca directo desde el frontend.

## Exportaciones

La interfaz exporta resultados desde navegador a:

- `Word` (`.doc`)
- `PDF` (via print dialog)
- `Excel` (`.xls`)

## Criterios visuales

Direccion actual:

- look institucional premium
- composicion clara y respirada
- fondo claro
- tipografia contenida
- foco en lectura y accion

Evitar:

- dark mode dominante
- heroes demasiado grandes
- texto excesivo
- dashboards saturados

## Archivos clave

- `index.html`: estructura principal
- `styles.css`: sistema visual
- `app.js`: render dinamico, llamadas API y exportaciones
- `README.md`: uso local y despliegue

## Reglas para futuras ediciones

- preservar branding `OxLER`
- mantener el nombre `Oxlitica`
- no exponer secretos en frontend
- no agregar dependencias innecesarias si el sitio sigue siendo estatico
- mantener compatibilidad con despliegue simple en `Vercel`

## Estado al transferir a GitHub

El repo debe quedar listo para:

- `git init`
- push a un repo nuevo e independiente
- despliegue directo en `Vercel` como static site

## Siguientes pasos sugeridos

- conectar exportacion a artefactos backend mas ricos
- agregar tablas/visualizaciones para cohortes
- integrar login o separacion por cliente institucional
- evolucionar a React/Vite si el producto crece
