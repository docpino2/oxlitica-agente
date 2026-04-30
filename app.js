const processSteps = [
  {
    number: "01",
    title: "Ingesta clínica y operativa",
    description:
      "Organiza cohortes, eventos, costos, autorizaciones y variables institucionales en una capa analítica utilizable.",
  },
  {
    number: "02",
    title: "Lectura poblacional",
    description:
      "Detecta concentración de riesgo, fricción de ruta, territorios críticos y oportunidades de intervención temprana.",
  },
  {
    number: "03",
    title: "Modelación avanzada",
    description:
      "Activa pipelines de clasificación, predicción, scoring y selección automática del mejor modelo para uso institucional.",
  },
  {
    number: "04",
    title: "Salida institucional",
    description:
      "Produce lectura ejecutiva, evidencia operativa y artefactos exportables listos para comités, analítica y operación.",
  },
];

const capabilities = [
  {
    meta: "Cohortes",
    title: "Analítica de riesgo poblacional",
    description:
      "Caracteriza cohortes, prioriza fricción y transforma datos dispersos en señales claras para gestión del riesgo.",
  },
  {
    meta: "Interpretación",
    title: "Lectura clínica-operativa asistida",
    description:
      "Conecta resultados, contexto institucional y lenguaje ejecutivo para acelerar decisiones sobre población y rutas.",
  },
  {
    meta: "Model factory",
    title: "Modelación reusable para OxLER y clientes",
    description:
      "Permite construir, evaluar, serializar y reutilizar modelos sin rehacer el proceso analítico desde cero.",
  },
];

const ecosystem = [
  {
    meta: "Swarm agéntico",
    title: "Integración con OncoAgente Auditor y PegaXus",
    description:
      "Oxlitica funciona como la capa de inteligencia de riesgo y analítica aplicada dentro del swarm de OxLER, interoperando con auditoría y HEOR cuando el caso lo requiere.",
  },
];

const signalCards = [
  { label: "Modo", value: "Autónomo", note: "Agente especializado de OxLER" },
  { label: "Cobertura", value: "Cohortes + LLM", note: "Riesgo, operación y modelación" },
  { label: "Entrega", value: "Exportable", note: "Word, PDF y Excel" },
  { label: "Conexión", value: "API viva", note: "Workspace local conectado" },
];

const sampleRequests = {
  profile: {
    input_path: "/Users/oxler/Documents/New project/examples/oncology_sample_cohort.csv",
  },
  plan: {
    institution_type: "EPS",
    condition_focus: "oncologia",
    population_scope: "cohorte oncológica de alto impacto con lectura territorial y operativa",
    business_goals: [
      "priorizar cohortes con mayor friccion",
      "identificar oportunidades de intervencion temprana",
      "estimar impacto financiero y operativo",
    ],
    available_assets: [
      "base de cohortes",
      "eventos de autorizacion",
      "costos",
      "distribucion territorial",
    ],
    requested_capabilities: [
      "perfilamiento de cohorte",
      "puertas de entrada",
      "impacto financiero",
      "analitica aplicada",
    ],
  },
};

let lastOutputPayload = null;
let lastOutputTitle = "Salida del agente";

function renderProcess() {
  const root = document.getElementById("process-grid");
  root.innerHTML = processSteps
    .map(
      (step) => `
        <article class="process-card">
          <span class="axis-number">${step.number}</span>
          <strong>${step.title}</strong>
          <p>${step.description}</p>
        </article>
      `,
    )
    .join("");
}

function renderCapabilities() {
  const root = document.getElementById("capability-grid");
  root.innerHTML = capabilities
    .map(
      (item) => `
        <article class="capability-card">
          <span class="capability-meta">${item.meta}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `,
    )
    .join("");
}

function renderEcosystem() {
  const root = document.getElementById("ecosystem-grid");
  root.innerHTML = ecosystem
    .map(
      (item) => `
        <article class="ecosystem-card">
          <span class="ecosystem-meta">${item.meta}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `,
    )
    .join("");
}

function renderSignalStrip() {
  const root = document.getElementById("signal-strip");
  root.innerHTML = signalCards
    .map(
      (item) => `
        <article class="signal-card">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
          <p>${item.note}</p>
        </article>
      `,
    )
    .join("");
}

function getApiBase() {
  return localStorage.getItem("oxler-risk-api-base") || "http://127.0.0.1:8000";
}

function setApiBase(value) {
  localStorage.setItem("oxler-risk-api-base", value);
}

function setConsoleStatus(text, tone = "") {
  const node = document.getElementById("console-status");
  const heroPill = document.getElementById("hero-status-pill");
  node.textContent = text;
  node.classList.remove("ready", "error");
  heroPill.textContent = text;
  if (tone) {
    node.classList.add(tone);
    heroPill.textContent = tone === "ready" ? "Live" : "Error";
  }
}

function setApiOutput(payload, title = "Salida del agente") {
  lastOutputPayload = payload;
  lastOutputTitle = title;
  document.getElementById("api-output").textContent =
    typeof payload === "string" ? payload : JSON.stringify(payload, null, 2);
  renderOutputSummary(payload, title);
}

function renderOutputSummary(payload, title) {
  const root = document.getElementById("output-summary");
  if (typeof payload === "string") {
    root.innerHTML = `
      <article class="summary-card empty">
        <span class="summary-chip">${title}</span>
        <h4>Respuesta textual</h4>
        <p>${escapeHtml(payload).slice(0, 280)}</p>
      </article>
    `;
    return;
  }

  const cards = summarizePayload(payload, title);
  root.innerHTML = cards
    .map(
      (item) => `
        <article class="summary-card">
          <span class="summary-chip">${item.label}</span>
          <h4>${item.title}</h4>
          <p>${item.text}</p>
        </article>
      `,
    )
    .join("");
}

function summarizePayload(payload, title) {
  const cards = [];
  cards.push({
    label: "Reporte",
    title,
    text: "La salida actual ya está disponible para lectura estructurada y exportación desde este workspace.",
  });

  if (payload && typeof payload === "object") {
    const keys = Object.keys(payload);
    cards.push({
      label: "Cobertura",
      title: `${keys.length} campos detectados`,
      text: `Se identificaron ${keys.slice(0, 6).join(", ")}${keys.length > 6 ? "..." : ""}.`,
    });

    if (typeof payload.response_text === "string") {
      cards.push({
        label: "LLM",
        title: payload.model || "OpenRouter",
        text: payload.response_text.slice(0, 220),
      });
    } else if ("records" in payload || "unique_patients" in payload) {
      cards.push({
        label: "Cohorte",
        title: `${payload.records ?? "-"} registros / ${payload.unique_patients ?? "-"} pacientes`,
        text: "La lectura de cohorte ya puede compartirse como evidencia operativa o clínica.",
      });
    } else if ("best_model" in payload || "engine_used" in payload) {
      cards.push({
        label: "Modelación",
        title: payload.best_model || payload.engine_used || "AutoML",
        text: "Resultado analítico con capacidad de serialización, scoring y uso institucional.",
      });
    } else if ("markdown" in payload || "selected_subprocesses" in payload) {
      cards.push({
        label: "Planeación",
        title: "Plan institucional generado",
        text: "La respuesta incluye fases, subprocesos, gobierno y notas de implementación.",
      });
    }
  }

  return cards.slice(0, 3);
}

async function callApi(path, options = {}) {
  const base = document.getElementById("api-base").value.trim() || getApiBase();
  const response = await fetch(`${base}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  let payload;
  try {
    payload = await response.json();
  } catch {
    payload = { detail: "La respuesta no vino en JSON." };
  }

  if (!response.ok) {
    const apiError = new Error(payload.detail || "La API respondio con error.");
    apiError.payload = payload;
    throw apiError;
  }
  return payload;
}

function bindApiConsole() {
  const apiBaseInput = document.getElementById("api-base");
  apiBaseInput.value = getApiBase();

  document.getElementById("save-api-base").addEventListener("click", () => {
    const value = apiBaseInput.value.trim();
    setApiBase(value);
    setConsoleStatus("Base URL actualizada");
    setApiOutput(`Base URL guardada:\n${value}`, "Configuración");
  });

  document.getElementById("check-health").addEventListener("click", async () => {
    setConsoleStatus("Verificando...");
    setApiOutput("Consultando /health ...", "Health");
    try {
      const payload = await callApi("/health");
      setConsoleStatus("API disponible", "ready");
      setApiOutput(payload, "Estado del backend");
    } catch (error) {
      setConsoleStatus("Sin conexión", "error");
      setApiOutput(error.payload || error.message, "Error de conexión");
    }
  });

  document.getElementById("check-capabilities").addEventListener("click", async () => {
    setConsoleStatus("Consultando capacidades...");
    setApiOutput("Consultando /analytics/general/capabilities ...", "Capacidades");
    try {
      const payload = await callApi("/analytics/general/capabilities");
      setConsoleStatus("Capacidades listas", "ready");
      setApiOutput(payload, "Capacidades del motor");
    } catch (error) {
      setConsoleStatus("Error de capacidades", "error");
      setApiOutput(error.payload || error.message, "Error de capacidades");
    }
  });

  document.getElementById("run-profile").addEventListener("click", async () => {
    setConsoleStatus("Ejecutando cohorte demo...");
    setApiOutput(sampleRequests.profile, "Solicitud de cohorte");
    try {
      const payload = await callApi("/pipelines/oncology/profile", {
        method: "POST",
        body: JSON.stringify(sampleRequests.profile),
      });
      setConsoleStatus("Cohorte procesada", "ready");
      setApiOutput(payload, "Perfilamiento oncológico");
    } catch (error) {
      setConsoleStatus("Error en cohorte demo", "error");
      setApiOutput(error.payload || error.message, "Error de cohorte");
    }
  });

  document.getElementById("run-plan").addEventListener("click", async () => {
    setConsoleStatus("Generando plan demo...");
    setApiOutput(sampleRequests.plan, "Solicitud institucional");
    try {
      const payload = await callApi("/agent/plan", {
        method: "POST",
        body: JSON.stringify(sampleRequests.plan),
      });
      setConsoleStatus("Plan generado", "ready");
      setApiOutput(payload, "Plan de Oxlitica");
    } catch (error) {
      setConsoleStatus("Error de planeación", "error");
      setApiOutput(error.payload || error.message, "Error de planeación");
    }
  });

  document.getElementById("send-llm").addEventListener("click", async () => {
    const textarea = document.getElementById("llm-message");
    const message = textarea.value.trim();
    if (!message) {
      setConsoleStatus("Falta mensaje", "error");
      setApiOutput("Escribe una pregunta para Oxlitica antes de enviarla.", "Validación");
      return;
    }

    const payload = {
      message,
      context: {
        agent: "Oxlitica",
        domain: "gestion inteligente del riesgo en salud",
        capabilities: [
          "cohortes",
          "riesgo poblacional",
          "modelacion analitica",
          "priorizacion operativa",
        ],
      },
    };

    setConsoleStatus("Consultando Oxlitica...");
    setApiOutput(payload, "Solicitud LLM");
    try {
      const response = await callApi("/llm/chat", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setConsoleStatus("Respuesta lista", "ready");
      setApiOutput(response, "Respuesta de Oxlitica");
    } catch (error) {
      setConsoleStatus("Error de LLM", "error");
      setApiOutput(error.payload || error.message, "Error de OpenRouter");
    }
  });
}

function bindExportActions() {
  document.getElementById("export-word").addEventListener("click", exportToWord);
  document.getElementById("export-pdf").addEventListener("click", exportToPdf);
  document.getElementById("export-excel").addEventListener("click", exportToExcel);
}

function exportToWord() {
  const html = buildExportHtml("word");
  downloadBlob(
    new Blob(["\ufeff", html], { type: "application/msword" }),
    buildFileName("doc"),
  );
}

function exportToPdf() {
  const reportWindow = window.open("", "_blank", "width=1100,height=900");
  if (!reportWindow) {
    alert("El navegador bloqueo la ventana de impresión.");
    return;
  }
  reportWindow.document.write(buildExportHtml("pdf"));
  reportWindow.document.close();
  reportWindow.focus();
  reportWindow.print();
}

function exportToExcel() {
  const table = buildExcelTable();
  downloadBlob(
    new Blob([table], { type: "application/vnd.ms-excel" }),
    buildFileName("xls"),
  );
}

function buildExportHtml(mode) {
  const summaryHtml = document.getElementById("output-summary").innerHTML;
  const raw = escapeHtml(
    typeof lastOutputPayload === "string" ? lastOutputPayload : JSON.stringify(lastOutputPayload, null, 2),
  );

  return `
    <!doctype html>
    <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <title>${escapeHtml(lastOutputTitle)}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 32px; color: #13232b; }
          h1 { margin: 0 0 10px; font-size: 28px; }
          .meta { color: #53707d; margin-bottom: 24px; }
          .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 20px 0; }
          .card { border: 1px solid #d7e4e8; border-radius: 16px; padding: 16px; background: #f8fcfd; }
          .chip { display: inline-block; padding: 6px 10px; border-radius: 999px; background: #e2f6f4; color: #0f777d; font-size: 12px; font-weight: 700; text-transform: uppercase; }
          pre { white-space: pre-wrap; word-break: break-word; background: #0d1d27; color: #dff8f1; padding: 18px; border-radius: 16px; }
          ${mode === "pdf" ? "@page { size: A4; margin: 14mm; }" : ""}
        </style>
      </head>
      <body>
        <h1>${escapeHtml(lastOutputTitle)}</h1>
        <div class="meta">Oxlitica · Exportado ${new Date().toLocaleString("es-CO")}</div>
        <div class="grid">${summaryHtml}</div>
        <h2>Salida completa</h2>
        <pre>${raw}</pre>
      </body>
    </html>
  `;
}

function buildExcelTable() {
  const rows = flattenPayloadForExport(lastOutputPayload);
  const header = `
    <tr>
      <th style="background:#0f8d92;color:#fff;padding:10px;border:1px solid #c9d8dd;">Campo</th>
      <th style="background:#0f8d92;color:#fff;padding:10px;border:1px solid #c9d8dd;">Valor</th>
    </tr>
  `;
  const body = rows
    .map(
      (row) => `
        <tr>
          <td style="padding:10px;border:1px solid #dbe6ea;">${escapeHtml(row.key)}</td>
          <td style="padding:10px;border:1px solid #dbe6ea;">${escapeHtml(row.value)}</td>
        </tr>
      `,
    )
    .join("");

  return `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:x="urn:schemas-microsoft-com:office:excel"
          xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="UTF-8"></head>
      <body>
        <table>${header}${body}</table>
      </body>
    </html>
  `;
}

function flattenPayloadForExport(payload, prefix = "") {
  if (payload == null) {
    return [{ key: prefix || "valor", value: "" }];
  }

  if (typeof payload !== "object") {
    return [{ key: prefix || "valor", value: String(payload) }];
  }

  if (Array.isArray(payload)) {
    return payload.flatMap((item, index) => flattenPayloadForExport(item, `${prefix}[${index}]`));
  }

  return Object.entries(payload).flatMap(([key, value]) =>
    flattenPayloadForExport(value, prefix ? `${prefix}.${key}` : key),
  );
}

function buildFileName(extension) {
  const safe = (lastOutputTitle || "oxlitica_reporte")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return `${safe || "oxlitica_reporte"}_${Date.now()}.${extension}`;
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

renderProcess();
renderCapabilities();
renderEcosystem();
renderSignalStrip();
bindApiConsole();
bindExportActions();
