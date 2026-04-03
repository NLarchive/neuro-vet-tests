import { CATEGORIES } from '../categories/index.js';
import { collectCategoryResults, diagnoseCategory, getHighestUrgency } from '../engine/diagnostic-engine.js';
import { buildAnswerSummary, DEFAULT_CLINIC_NAME, DEFAULT_VETERINARIAN_NAME, getPatientFormData, getSpeciesLabel } from '../shared/report-helpers.js';

const REPORT_BRAND_NAME = 'NLarchive';

const PDF_URGENCY_CONFIG = {
  emergency: { bg: '#fef2f2', border: '#dc2626', color: '#dc2626', text: '🚨 EMERGENCIA — Atención inmediata requerida' },
  soon: { bg: '#fffbeb', border: '#d97706', color: '#d97706', text: '⚡ PRIORITARIO — Evaluación a la brevedad' },
  routine: { bg: '#f0fdf4', border: '#16a34a', color: '#16a34a', text: '✅ RUTINA — Sin hallazgos de urgencia' }
};

function stripCategoryDecoration(label) {
  return String(label || '').replace(/^.\s*/, '').trim();
}

function sanitizeText(value, fallback = '—') {
  const normalizedValue = String(value || '').trim();
  return normalizedValue || fallback;
}

function sanitizeFileSegment(value, fallback = 'reporte') {
  const normalizedValue = String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();

  return normalizedValue || fallback;
}

function decodeHtmlEntities(text) {
  return String(text || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
}

function stripHtml(value) {
  return decodeHtmlEntities(String(value || ''))
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/li>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractClassContent(html, className, tagName) {
  const pattern = new RegExp(`<${tagName}[^>]*class="[^"]*${className}[^"]*"[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = String(html || '').match(pattern);
  return stripHtml(match?.[1] || '');
}

function extractDiagnosisEntries(dxsHtml = '') {
  const listItemRegex = /<li[^>]*class="([^"]*)"[^>]*>([\s\S]*?)<\/li>/g;
  const fallbackRegex = /<li[^>]*>([\s\S]*?)<\/li>/g;
  let entries = Array.from(String(dxsHtml).matchAll(listItemRegex));

  if (!entries.length) {
    entries = Array.from(String(dxsHtml).matchAll(fallbackRegex));
  }

  return entries.map((match) => {
    const className = match[1] || '';
    const content = match[2] || '';
    const priorityMatch = className.match(/priority-(\d)/);
    const name = extractClassContent(content, 'i-name', 'span');
    const inlinePrognosis = extractClassContent(content, 'i-prognosis', 'div').replace(/^Pronóstico:\s*/i, '');

    return {
      icon: extractClassContent(content, 'i-icon', 'span') || '•',
      name,
      description: extractClassContent(content, 'i-desc', 'span'),
      prognosis: inlinePrognosis,
      priority: Number.parseInt(priorityMatch?.[1] || '4', 10)
    };
  });
}

function extractExamEntries(examsHtml = '') {
  const matches = Array.from(String(examsHtml).matchAll(/<span class="exam-chip[^"]*">([\s\S]*?)<\/span>/g)).map((match) => stripHtml(match[1]));

  if (matches.length) {
    return matches;
  }

  const fallbackText = stripHtml(examsHtml);
  return fallbackText ? [fallbackText] : [];
}

function extractDecisionSteps(treeHtml = '') {
  return Array.from(
    String(treeHtml).matchAll(/<div class="dtree-step[^"]*">[\s\S]*?<div class="step-num">([\s\S]*?)<\/div><div class="step-body"><strong>([\s\S]*?)<\/strong><span>([\s\S]*?)<\/span><\/div><\/div>/g)
  ).map((match) => ({
    number: stripHtml(match[1]),
    title: stripHtml(match[2]),
    detail: stripHtml(match[3])
  }));
}

function formatListValue(values) {
  const normalizedValues = values.filter((value) => value && value !== '—');
  return normalizedValues.length ? normalizedValues.join(' · ') : '—';
}

function normalizePatient(patient = {}) {
  return {
    date: sanitizeText(patient.date, new Date().toISOString().split('T')[0]),
    name: sanitizeText(patient.name, 'Paciente'),
    species: sanitizeText(patient.species, 'canino'),
    breed: sanitizeText(patient.breed),
    age: sanitizeText(patient.age),
    weight: sanitizeText(patient.weight),
    owner: sanitizeText(patient.owner),
    history: String(patient.history || '').trim(),
    vet: sanitizeText(patient.vet, DEFAULT_VETERINARIAN_NAME),
    clinic: sanitizeText(patient.clinic, DEFAULT_CLINIC_NAME)
  };
}

function getScopedCategoryResults(answers, categoryId) {
  if (!categoryId) {
    return collectCategoryResults(answers);
  }

  const category = CATEGORIES.find((entry) => entry.id === categoryId);
  if (!category) {
    throw new Error(`Unknown category id for PDF export: ${categoryId}`);
  }

  return [{
    category,
    result: diagnoseCategory(category.id, answers)
  }];
}

function buildReportScope(categoryResults) {
  if (categoryResults.length === 1) {
    const category = categoryResults[0].category;
    const categoryLabel = stripCategoryDecoration(category.label);

    return {
      heading: 'Informe Neurológico por Categoría',
      subheading: categoryLabel,
      description: 'Diagnóstico actual de la categoría evaluada con los hallazgos registrados hasta el momento.',
      fileSegment: sanitizeFileSegment(category.id, 'categoria')
    };
  }

  return {
    heading: 'Informe Neurológico Global',
    subheading: 'Evaluación neurológica completa',
    description: 'Resumen integrado del examen neurológico veterinario con diagnóstico diferencial por categoría.',
    fileSegment: 'global'
  };
}

function buildPdfSummaryRows(summaryRows) {
  return summaryRows
    .map((row) => {
      const color = row.status === 'normal' ? '#16a34a' : row.status === 'abnormal' ? '#dc2626' : '#9ca3af';
      const categoryCell = row.showCategoryLabel
        ? `<td style="padding:5px 8px;vertical-align:top;border-bottom:1px solid #e5e7eb;font-weight:700;font-size:11px;color:#1e40af;background:#f8faff">${row.categoryLabel}</td>`
        : '<td style="border-bottom:1px solid #e5e7eb;background:#f8faff"></td>';

      return `<tr>${categoryCell}
        <td style="padding:5px 8px;border-bottom:1px solid #e5e7eb;font-size:11px">${row.questionText}</td>
        <td style="padding:5px 8px;border-bottom:1px solid #e5e7eb;font-size:11px;color:${color};font-weight:600">${row.answerLabel}</td>
      </tr>`;
    })
    .join('');
}

function getPriorityBorderColor(priority) {
  const normalizedPriority = Math.min(Math.max(priority, 0), 4);
  return ['#dc2626', '#dc2626', '#ea580c', '#ca8a04', '#16a34a'][normalizedPriority];
}

function buildDifferentialSections(categoryResults) {
  return categoryResults
    .map(({ category, result }) => {
      const diagnoses = extractDiagnosisEntries(result.dxs);

      if (!diagnoses.length) {
        return '';
      }

      const itemsHtml = diagnoses
        .map((diagnosis) => {
          return `
            <div style="border-left:3px solid ${getPriorityBorderColor(diagnosis.priority)};padding:7px 11px;margin-bottom:7px;background:#fafafa;border-radius:0 5px 5px 0">
              <div style="font-size:12px;font-weight:700;color:#1e293b">${diagnosis.icon} ${diagnosis.name}</div>
              <div style="font-size:11px;color:#64748b;margin-top:2px;line-height:1.5">${diagnosis.description}</div>
              ${diagnosis.prognosis ? `<div style="font-size:11px;margin-top:4px;padding:3px 8px;background:#f0fdf4;border-radius:4px;color:#15803d;border-left:2px solid #22c55e"><strong>Pronóstico:</strong> ${diagnosis.prognosis}</div>` : ''}
            </div>
          `;
        })
        .join('');

      return `
        <div style="margin-bottom:14px">
          <div style="font-size:12px;font-weight:700;color:#1e40af;border-bottom:1px solid #bfdbfe;padding-bottom:4px;margin-bottom:7px">${stripCategoryDecoration(category.label)}</div>
          ${itemsHtml}
        </div>
      `;
    })
    .join('');
}

function buildDecisionTreeSections(categoryResults) {
  return categoryResults
    .map(({ category, result }) => {
      const steps = extractDecisionSteps(result.tree);

      if (!steps.length) {
        return '';
      }

      const itemsHtml = steps
        .map((step) => {
          return `
            <div style="display:flex;gap:9px;margin-bottom:7px;padding:7px 0;border-bottom:1px solid #f1f5f9">
              <div style="min-width:24px;height:24px;border-radius:999px;background:#dbeafe;color:#1d4ed8;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center">${step.number}</div>
              <div>
                <div style="font-size:11px;font-weight:700;color:#1e293b">${step.title}</div>
                <div style="font-size:10px;color:#64748b;line-height:1.5">${step.detail}</div>
              </div>
            </div>
          `;
        })
        .join('');

      return `
        <div style="margin-bottom:14px">
          <div style="font-size:12px;font-weight:700;color:#1e40af;border-bottom:1px solid #bfdbfe;padding-bottom:4px;margin-bottom:7px">${stripCategoryDecoration(category.label)}</div>
          ${itemsHtml}
        </div>
      `;
    })
    .join('');
}

function buildRecommendedExamSections(categoryResults) {
  return categoryResults
    .map(({ category, result }) => {
      const examEntries = extractExamEntries(result.exams);

      if (!examEntries.length) {
        return '';
      }

      const examsHtml = examEntries
        .map((examText) => `<span style="display:inline-block;margin:0 6px 6px 0;padding:4px 9px;border-radius:999px;background:#eff6ff;border:1px solid #bfdbfe;color:#1d4ed8;font-size:10px;font-weight:600">${examText}</span>`)
        .join('');

      return `
        <div style="margin-bottom:12px">
          <div style="font-size:12px;font-weight:700;color:#1e40af;margin-bottom:6px">${stripCategoryDecoration(category.label)}</div>
          <div>${examsHtml}</div>
        </div>
      `;
    })
    .join('');
}

export function buildPdfReportContext(answers, options = {}) {
  const patient = normalizePatient(options.patient || getPatientFormData());
  const categoryResults = getScopedCategoryResults(answers, options.categoryId);
  const highestUrgency = getHighestUrgency(categoryResults);
  const scope = buildReportScope(categoryResults);
  const categoryIds = categoryResults.map(({ category }) => category.id);
  const answerSummary = buildAnswerSummary(answers, { categoryIds });

  return {
    patient,
    scope,
    categoryResults,
    answerSummary,
    urgencyConfig: PDF_URGENCY_CONFIG[highestUrgency],
    fileName: `${REPORT_BRAND_NAME}-Neuro-${scope.fileSegment}-${sanitizeFileSegment(patient.name, 'paciente')}-${patient.date}.pdf`
  };
}

export function buildPdfContent(reportContext) {
  const { patient, scope, categoryResults, urgencyConfig, answerSummary } = reportContext;
  const differentialSections = buildDifferentialSections(categoryResults);
  const summaryRows = buildPdfSummaryRows(answerSummary.rows);
  const decisionTreeSections = buildDecisionTreeSections(categoryResults);
  const recommendedExamSections = buildRecommendedExamSections(categoryResults);
  const speciesLabel = getSpeciesLabel(patient.species);
  const speciesAndBreed = formatListValue([speciesLabel, patient.breed]);
  const ageAndWeight = formatListValue([patient.age, patient.weight === '—' ? '' : `${patient.weight} kg`]);

  return `
    <div style="font-family:'Segoe UI',Arial,sans-serif;color:#1e293b;margin:0 auto;width:180mm;max-width:210mm;padding:10mm 12mm 10mm 12mm;box-sizing:border-box;font-size:12px;background:#fff">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #1e40af;padding-bottom:10px;margin-bottom:14px;gap:10px">
        <div>
          <div style="font-size:21px;font-weight:800;color:#1e40af;letter-spacing:-0.5px">🐾 ${REPORT_BRAND_NAME}</div>
          <div style="font-size:10px;color:#64748b;margin-top:1px">Informe de Evaluación Neurológica Veterinaria</div>
          <div style="font-size:13px;color:#0f172a;font-weight:700;margin-top:6px">${scope.heading}</div>
          <div style="font-size:10px;color:#475569;margin-top:2px">${scope.subheading}</div>
          <div style="font-size:10px;color:#64748b;margin-top:3px;max-width:86mm;line-height:1.5">${scope.description}</div>
        </div>
        <div style="text-align:right;font-size:10px;color:#64748b;line-height:1.7">
          <div>📅 <strong>${patient.date}</strong></div>
          <div>👨‍⚕️ ${patient.vet}</div>
          <div>🏥 ${patient.clinic}</div>
        </div>
      </div>

      <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:6px;padding:10px 14px;margin-bottom:12px">
        <div style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:#1e40af;font-weight:700;margin-bottom:9px">Datos del Paciente</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">
          <div><div style="font-size:9px;color:#64748b;text-transform:uppercase">Nombre</div><div style="font-weight:700;font-size:12px">${patient.name}</div></div>
          <div><div style="font-size:9px;color:#64748b;text-transform:uppercase">Especie/Raza</div><div style="font-weight:700;font-size:12px">${speciesAndBreed}</div></div>
          <div><div style="font-size:9px;color:#64748b;text-transform:uppercase">Edad / Peso</div><div style="font-weight:700;font-size:12px">${ageAndWeight}</div></div>
          <div><div style="font-size:9px;color:#64748b;text-transform:uppercase">Propietario</div><div style="font-weight:700;font-size:12px">${patient.owner}</div></div>
        </div>
        ${patient.history ? `<div style="margin-top:8px;font-size:11px;color:#374151"><strong>Historia clínica:</strong> ${patient.history}</div>` : ''}
      </div>

      <div style="background:${urgencyConfig.bg};border:2px solid ${urgencyConfig.border};border-radius:6px;padding:9px 14px;margin-bottom:12px">
        <div style="font-size:13px;font-weight:800;color:${urgencyConfig.color}">${urgencyConfig.text}</div>
        <div style="font-size:10px;color:#374151;margin-top:3px">Tests: ${answerSummary.counts.totalQuestions} &nbsp;·&nbsp; Normales: <span style="color:#16a34a;font-weight:700">${answerSummary.counts.normalCount}</span> &nbsp;·&nbsp; Anormales: <span style="color:#dc2626;font-weight:700">${answerSummary.counts.abnormalCount}</span> &nbsp;·&nbsp; No evaluados: ${answerSummary.counts.naCount}</div>
      </div>

      <div style="margin-bottom:14px">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:7px;color:#374151;border-bottom:2px solid #e2e8f0;padding-bottom:4px">📋 Resumen de Hallazgos</div>
        <table style="width:100%;border-collapse:collapse">
          <thead><tr style="background:#f8faff">
            <th style="text-align:left;padding:5px 8px;border-bottom:2px solid #e2e8f0;font-size:9px;text-transform:uppercase;color:#64748b;width:22%">Categoría</th>
            <th style="text-align:left;padding:5px 8px;border-bottom:2px solid #e2e8f0;font-size:9px;text-transform:uppercase;color:#64748b;width:48%">Test Realizado</th>
            <th style="text-align:left;padding:5px 8px;border-bottom:2px solid #e2e8f0;font-size:9px;text-transform:uppercase;color:#64748b;width:30%">Resultado</th>
          </tr></thead>
          <tbody>${summaryRows}</tbody>
        </table>
      </div>

      ${decisionTreeSections ? `
        <div style="margin-bottom:14px">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:10px;color:#374151;border-bottom:2px solid #e2e8f0;padding-bottom:4px">🧭 Razonamiento Clínico</div>
          ${decisionTreeSections}
        </div>
      ` : ''}

      <div style="margin-bottom:14px">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:10px;color:#374151;border-bottom:2px solid #e2e8f0;padding-bottom:4px">🧠 Diagnósticos Diferenciales y Pronóstico</div>
        ${differentialSections}
      </div>

      ${recommendedExamSections ? `
        <div style="margin-bottom:14px">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:10px;color:#374151;border-bottom:2px solid #e2e8f0;padding-bottom:4px">🧪 Exámenes Recomendados</div>
          ${recommendedExamSections}
        </div>
      ` : ''}

      <div style="border-top:1px solid #e2e8f0;padding-top:14px;display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:6px">
        <div>
          <div style="font-size:9px;color:#64748b;margin-bottom:28px">Firma del Médico Veterinario</div>
          <div style="border-top:1px solid #1e293b;padding-top:4px;font-size:10px">${patient.vet}&nbsp;</div>
        </div>
        <div>
          <div style="font-size:9px;color:#64748b;margin-bottom:28px">Sello / Timbre de la Clínica</div>
          <div style="border-top:1px solid #1e293b;padding-top:4px;font-size:10px">${patient.clinic}&nbsp;</div>
        </div>
      </div>

      <div style="margin-top:14px;text-align:center;font-size:9px;color:#94a3b8;border-top:1px solid #f1f5f9;padding-top:8px">
        Generado por ${REPORT_BRAND_NAME} &nbsp;·&nbsp; ${patient.date}<br>
        Herramienta de apoyo clínico. El diagnóstico definitivo es responsabilidad exclusiva del médico veterinario tratante.
      </div>
    </div>
  `;
}

function preparePdfContainer(container) {
  const previousState = {
    cssText: container.getAttribute('style') || '',
    ariaHidden: container.getAttribute('aria-hidden')
  };

  container.setAttribute(
    'style',
    'position:absolute;left:0;top:-99999px;width:210mm;background:#fff;font-size:12px;visibility:visible;opacity:1;z-index:0;padding:0;margin:0;overflow:visible;display:block;'
  );
  container.setAttribute('aria-hidden', 'true');

  return previousState;
}

function restorePdfContainer(container, previousState) {
  container.innerHTML = '';

  if (previousState.cssText) {
    container.setAttribute('style', previousState.cssText);
  } else {
    container.removeAttribute('style');
  }

  if (previousState.ariaHidden === null) {
    container.removeAttribute('aria-hidden');
  } else {
    container.setAttribute('aria-hidden', previousState.ariaHidden);
  }
}

function downloadBlob(filename, data, type) {
  const blob = new Blob([data], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function setPdfButtonState(pdfButton, isBusy) {
  if (!pdfButton) {
    return;
  }

  if (!pdfButton.dataset.defaultLabel) {
    pdfButton.dataset.defaultLabel = pdfButton.innerHTML;
  }

  pdfButton.disabled = isBusy;
  pdfButton.innerHTML = isBusy ? '⏳ Generando PDF...' : pdfButton.dataset.defaultLabel;
}

export async function savePdfReport(answers, options = {}) {
  const pdfButton = options.triggerButton || document.querySelector('.btn-pdf');
  const container = document.getElementById('pdf-content');

  if (!container) {
    console.error('[PDF] Contenedor #pdf-content no encontrado. No se generará el PDF.');
    window.alert('Error al generar PDF: el contenedor interno no está disponible. Recargue la página e intente nuevamente.');
    setPdfButtonState(pdfButton, false);
    return;
  }

  setPdfButtonState(pdfButton, true);

  const previousState = preparePdfContainer(container);
  let pdfGenerated = false;

  try {
    const reportContext = buildPdfReportContext(answers, options);
    const htmlReport = buildPdfContent(reportContext);

    container.innerHTML = htmlReport;
    await new Promise((resolve) => setTimeout(resolve, 125));

    if (window.html2canvas && window.jspdf) {
      try {
        const canvas = await window.html2canvas(container, {
          useCORS: true,
          scale: 2,
          backgroundColor: '#ffffff'
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const imgProps = pdf.getImageProperties(imgData);
        const imgWidth = pageWidth;
        const imgHeight = (imgProps.height * imgWidth) / imgProps.width;

        pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);

        if (imgHeight > pageHeight) {
          let remainingHeight = imgHeight - pageHeight;
          let offsetY = pageHeight;

          while (remainingHeight > 0) {
            pdf.addPage();
            pdf.addImage(imgData, 'JPEG', 0, -offsetY, imgWidth, imgHeight);
            offsetY += pageHeight;
            remainingHeight -= pageHeight;
          }
        }

        pdf.save(reportContext.fileName);
        pdfGenerated = true;
      } catch (error) {
        console.warn('Native client-side PDF export failed:', error);
      }
    }

    if (!pdfGenerated) {
      window.print();
    }
  } catch (error) {
    console.error('PDF generation error:', error);
    window.alert('No fue posible generar el reporte PDF. Revise la consola si necesita más detalle.');
  } finally {
    restorePdfContainer(container, previousState);
    setPdfButtonState(pdfButton, false);
  }
}