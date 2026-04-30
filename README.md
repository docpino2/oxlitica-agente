# Oxlitica Frontend

Frontend estatico e independiente de `Oxlitica`, el agente autonomo de OxLER
para gestion inteligente del riesgo, gestion poblacional y modelacion
analitica avanzada.

## Alcance

Este repositorio contiene solo la capa frontend de `Oxlitica`:

- landing/workspace institucional
- conexion a API local o remota
- interaccion con el agente
- salida estructurada
- exportacion a Word, PDF y Excel

No incluye el backend Python del agente.

## Estructura

- `index.html`: estructura principal
- `styles.css`: sistema visual
- `app.js`: llamadas API, render y exportacion
- `assets/oxler-logo.png`: branding
- `PROJECT_CONTEXT.md`: contexto funcional y de producto
- `vercel.json`: configuracion minima para despliegue

## Correr localmente

```bash
cd "/Users/oxler/Documents/New project/oxler-risk-frontend"
python3 -m http.server 8088
```

Abrir:

- `http://localhost:8088`

## Conexion con backend local

En otra terminal, desde la raiz del proyecto backend:

```bash
cd "/Users/oxler/Documents/New project"
python3 -m pip install -e ".[api,ml]"
export OPENROUTER_API_KEY="tu_api_key"
export OPENROUTER_MODEL="openai/gpt-4o-mini"
PYTHONPATH=src python3 -m uvicorn oxler_risk_agent.api.app:build_app --factory --host 127.0.0.1 --port 8000
```

Luego en la UI usa:

- `Base URL de la API`: `http://127.0.0.1:8000`

## Endpoints usados

- `GET /health`
- `GET /analytics/general/capabilities`
- `POST /pipelines/oncology/profile`
- `POST /agent/plan`
- `POST /llm/chat`

## Exportaciones disponibles

- `Word`
- `PDF`
- `Excel`

## Transferencia a GitHub

Este repo ya esta listo para publicarse como proyecto independiente.

Pasos recomendados:

```bash
cd "/Users/oxler/Documents/New project/oxler-risk-frontend"
git init
git add .
git commit -m "Initial Oxlitica frontend"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/oxlitica-frontend.git
git push -u origin main
```

## Despliegue en Vercel

Configuracion recomendada:

- Framework Preset: `Other`
- Root Directory: repo raiz
- Build Command: vacio
- Output Directory: vacio

Vercel puede desplegarlo directamente como static site.
