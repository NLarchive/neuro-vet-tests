import { CATEGORIES } from './categories/index.js';
import { collectCategoryResults, diagnoseCategory, getHighestUrgency, getTotalQuestionCount } from './engine/diagnostic-engine.js';
import { savePdfReport } from './reports/pdf-report.js';
import { getNextAnswerValue } from './shared/answer-helpers.js';
import { buildMissingHTML } from './shared/diagnosis-helpers.js';
import { buildQuestionVisualGuides } from './shared/question-visual-helpers.js';
import { buildAnswerSummary, DEFAULT_CLINIC_NAME, DEFAULT_VETERINARIAN_NAME, getPatientFormData } from './shared/report-helpers.js';
import { appState, clearAnswer, resetAppState, setAnswer, setCurrentCategoryIndex } from './state/app-state.js';

const RESULT_URGENCY_CONFIG = {
  emergency: { icon: '🚨', label: 'EMERGENCIA', text: 'Se detectaron hallazgos que requieren atención inmediata.', cls: 'urgency-red' },
  soon: { icon: '⚡', label: 'PRIORIDAD', text: 'Hallazgos que requieren evaluación prioritaria.', cls: 'urgency-yellow' },
  routine: { icon: '✅', label: 'RUTINA', text: 'Sin hallazgos urgentes. Seguimiento de rutina.', cls: 'urgency-green' }
};

const dom = {};

function cacheDomReferences() {
  dom.tabs = document.getElementById('tabs');
  dom.sectionsWrap = document.getElementById('sections-wrap');
  dom.resultSection = document.getElementById('result-section');
  dom.progressFill = document.getElementById('progress-fill');
  dom.progressPercent = document.getElementById('progress-pct');
  dom.patientDate = document.getElementById('p-date');
  dom.patientVet = document.getElementById('p-vet');
  dom.patientClinic = document.getElementById('p-clinic');
}

function getFindingClass(status) {
  if (status === 'normal') {
    return 'finding-normal';
  }

  if (status === 'abnormal') {
    return 'finding-anormal';
  }

  return 'finding-na';
}

function toggleMethodPanel(toggleElement) {
  toggleElement.classList.toggle('open');
  toggleElement.nextElementSibling?.classList.toggle('show');
}

// Compatibility helper for inline onclick attributes expected by older versions
// It makes sure event handlers using toggleMethod still work when app is loaded as module.
window.toggleMethod = function (element) {
  if (!(element instanceof HTMLElement)) {
    return;
  }
  toggleMethodPanel(element);
};

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderVisualCard(title, visualGuide) {
  const encodedAlt = escapeHtml(visualGuide.alt);
  const encodedPlaceholderText = escapeHtml(visualGuide.placeholderText);
  const encodedFallbackSources = escapeHtml(JSON.stringify(visualGuide.fallbackSrcs || []));
  const placeholderMarkup = `<div class="test-visual-placeholder${visualGuide.src ? ' is-hidden' : ''}" role="img" aria-label="${encodedAlt}"><span>${encodedPlaceholderText}</span></div>`;
  const mediaContent = visualGuide.src
    ? `
      <div class="test-visual-media">
        <img class="test-visual-image" src="${escapeHtml(visualGuide.src)}" alt="${encodedAlt}" loading="lazy" decoding="async" data-fallback-sources="${encodedFallbackSources}">
        ${placeholderMarkup}
      </div>
    `
    : placeholderMarkup;

  return `
    <article class="test-visual-card${visualGuide.src ? '' : ' is-placeholder'}">
      <div class="test-visual-title">${escapeHtml(title)}</div>
      ${mediaContent}
      <p class="test-visual-description">${escapeHtml(visualGuide.description)}</p>
    </article>
  `;
}

function buildVisualGuideHtml(question, categoryId) {
  const visualGuides = buildQuestionVisualGuides(question, categoryId);

  return `
    <h4>Guía Visual</h4>
    <div class="test-visual-grid">
      ${renderVisualCard('Técnica del Test', visualGuides.technique)}
      ${renderVisualCard('Resultado Esperado', visualGuides.result)}
    </div>
  `;
}

function buildMethodHtml(question, categoryId) {
  if (!question.method) {
    return '';
  }

  const nervesHtml = question.method.nerves.map((nerve) => `<span class="nerve-tag">${nerve}</span>`).join('');

  return `
    <div class="method-toggle" data-action="toggle-method">
      <span class="arrow">▶</span> Ver técnica, guía visual e interpretación
    </div>
    <div class="method-box">
      <h4>Técnica / Método</h4>
      <p>${question.method.technique}</p>
      ${buildVisualGuideHtml(question, categoryId)}
      <h4>Nervios / Vías Involucradas</h4>
      <div>${nervesHtml}</div>
      <h4>Interpretación</h4>
      <ul>
        <li><span class="normal-tag">Normal:</span> ${question.method.normal}</li>
        <li><span class="abnormal-tag">Anormal:</span> ${question.method.abnormal}</li>
      </ul>
    </div>
  `;
}

function createQuestionCard(question, questionIndex, categoryId) {
  const card = document.createElement('div');
  card.className = 'q-card';
  card.id = `card-${question.id}`;

  const optionsHtml = question.options
    .map((option) => `<div class="opt" data-qid="${question.id}" data-val="${option.val}">${option.label}</div>`)
    .join('');

  card.innerHTML = `
    <div class="q-num">TEST ${questionIndex + 1}</div>
    <div class="q-text">${question.text}</div>
    <div class="q-hint">${question.hint}</div>
    ${buildMethodHtml(question, categoryId)}
    <div class="options">${optionsHtml}</div>
  `;

  return card;
}

function createCategoryActions(categoryIndex, categoryLabel) {
  const actions = document.createElement('div');
  actions.className = 'cat-actions';

  const diagnoseButton = document.createElement('button');
  diagnoseButton.className = 'btn-diag-cat';
  diagnoseButton.dataset.action = 'show-category-diagnosis';
  diagnoseButton.dataset.ci = String(categoryIndex);
  diagnoseButton.innerHTML = `🔍 Diagnosticar ${categoryLabel.replace(/^.\s*/, '')}`;

  const nav = document.createElement('div');
  nav.className = 'nav-btns';

  if (categoryIndex > 0) {
    const previousButton = document.createElement('button');
    previousButton.className = 'btn btn-secondary';
    previousButton.dataset.action = 'go-to-category';
    previousButton.dataset.ci = String(categoryIndex - 1);
    previousButton.textContent = '← Anterior';
    nav.appendChild(previousButton);
  }

  if (categoryIndex < CATEGORIES.length - 1) {
    const nextButton = document.createElement('button');
    nextButton.className = 'btn btn-primary';
    nextButton.dataset.action = 'go-to-category';
    nextButton.dataset.ci = String(categoryIndex + 1);
    nextButton.textContent = 'Siguiente →';
    nav.appendChild(nextButton);
  } else {
    const globalButton = document.createElement('button');
    globalButton.className = 'btn btn-success';
    globalButton.dataset.action = 'show-global-result';
    globalButton.textContent = '📊 Diagnóstico Global';
    nav.appendChild(globalButton);
  }

  actions.appendChild(diagnoseButton);
  actions.appendChild(nav);

  return actions;
}

function parseFallbackSources(imageElement) {
  try {
    return JSON.parse(imageElement.dataset.fallbackSources || '[]');
  } catch {
    return [];
  }
}

function showVisualPlaceholder(imageElement) {
  const card = imageElement.closest('.test-visual-card');
  const placeholder = imageElement.nextElementSibling;

  imageElement.style.display = 'none';
  placeholder?.classList.remove('is-hidden');
  card?.classList.add('is-placeholder');
}

function hideVisualPlaceholder(imageElement) {
  const card = imageElement.closest('.test-visual-card');
  const placeholder = imageElement.nextElementSibling;

  imageElement.style.display = '';
  placeholder?.classList.add('is-hidden');
  card?.classList.remove('is-placeholder');
}

function handleVisualImageError(event) {
  const imageElement = event.target.closest?.('.test-visual-image');
  if (!imageElement) {
    return;
  }

  const fallbackSources = parseFallbackSources(imageElement);
  const nextSource = fallbackSources.shift();

  imageElement.dataset.fallbackSources = JSON.stringify(fallbackSources);

  if (nextSource) {
    imageElement.src = nextSource;
    return;
  }

  showVisualPlaceholder(imageElement);
}

function handleVisualImageLoad(event) {
  const imageElement = event.target.closest?.('.test-visual-image');
  if (!imageElement) {
    return;
  }

  hideVisualPlaceholder(imageElement);
}

function buildUI() {
  dom.tabs.innerHTML = '';
  dom.sectionsWrap.innerHTML = '';

  CATEGORIES.forEach((category, categoryIndex) => {
    const tabButton = document.createElement('button');
    tabButton.className = `tab-btn${categoryIndex === 0 ? ' active' : ''}`;
    tabButton.dataset.ci = String(categoryIndex);
    tabButton.id = `tab-btn-${categoryIndex}`;
    tabButton.innerHTML = `${category.label} <span class="dot"></span>`;
    dom.tabs.appendChild(tabButton);

    const section = document.createElement('div');
    section.className = `section${categoryIndex === 0 ? ' active' : ''}`;
    section.id = `sec-${category.id}`;
    section.innerHTML = `<div class="section-header"><h2>${category.label}</h2><p>${category.desc}</p></div>`;

    category.questions.forEach((question, questionIndex) => {
      section.appendChild(createQuestionCard(question, questionIndex, category.id));
    });

    section.appendChild(createCategoryActions(categoryIndex, category.label));

    const inlineResult = document.createElement('div');
    inlineResult.className = 'inline-result';
    inlineResult.id = `inline-res-${categoryIndex}`;
    section.appendChild(inlineResult);

    dom.sectionsWrap.appendChild(section);
  });

  dom.patientDate.value = new Date().toISOString().split('T')[0];
  dom.patientVet.value ||= DEFAULT_VETERINARIAN_NAME;
  dom.patientClinic.value ||= DEFAULT_CLINIC_NAME;
  updateProgress();
  updateTabs();
}

function goTo(categoryIndex) {
  document.querySelectorAll('.section').forEach((section) => section.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach((tabButton) => tabButton.classList.remove('active'));
  document.getElementById(`sec-${CATEGORIES[categoryIndex].id}`)?.classList.add('active');
  document.getElementById(`tab-btn-${categoryIndex}`)?.classList.add('active');
  setCurrentCategoryIndex(categoryIndex);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProgress() {
  const answeredCount = Object.keys(appState.answers).length;
  const totalQuestions = getTotalQuestionCount();
  const progress = totalQuestions === 0 ? 0 : Math.round((answeredCount / totalQuestions) * 100);

  dom.progressFill.style.width = `${progress}%`;
  dom.progressPercent.textContent = `${progress}%`;
}

function updateTabs() {
  CATEGORIES.forEach((category, categoryIndex) => {
    const answeredInCategory = category.questions.filter((question) => appState.answers[question.id]).length;
    document.getElementById(`tab-btn-${categoryIndex}`)?.classList.toggle('done', answeredInCategory === category.questions.length && answeredInCategory > 0);
  });
}

function invalidateComputedResults() {
  document.querySelectorAll('.inline-result').forEach((container) => {
    container.classList.remove('show');
    container.innerHTML = '';
  });

  document.querySelectorAll('.tab-btn').forEach((tabButton) => tabButton.classList.remove('has-result'));

  dom.resultSection.classList.remove('show');
  dom.resultSection.innerHTML = '';
}

function showCategoryDiagnosis(categoryIndex) {
  const category = CATEGORIES[categoryIndex];
  const result = diagnoseCategory(category.id, appState.answers);
  const container = document.getElementById(`inline-res-${categoryIndex}`);

  if (!container) {
    return;
  }

  container.innerHTML = `
    <div class="inline-result-header">
      <h3>Diagnóstico Diferencial: ${category.label}</h3>
      <button class="close-inline" data-action="close-inline" type="button">✕</button>
    </div>
    <div class="inline-result-body">
      ${buildMissingHTML(category, appState.answers)}
      ${result.urgency}
      ${result.tree}
      <ul class="i-dx-list">${result.dxs}</ul>
      <div class="next-section">
        <div class="next-title">Exámenes Recomendados</div>
        <div class="exam-chips">${result.exams}</div>
      </div>
      <div class="inline-actions">
        <button class="btn-pdf btn-pdf-inline" data-action="save-pdf" data-category-id="${category.id}" type="button">📄 Descargar reporte PDF actual</button>
        <button class="btn btn-secondary" data-action="show-global-result" type="button">📊 Ver diagnóstico global</button>
      </div>
    </div>
  `;

  container.classList.add('show');
  document.getElementById(`tab-btn-${categoryIndex}`)?.classList.add('has-result');
}

function showResult() {
  const patient = getPatientFormData();
  const categoryResults = collectCategoryResults(appState.answers);
  const highestUrgency = getHighestUrgency(categoryResults);
  const urgencyConfig = RESULT_URGENCY_CONFIG[highestUrgency];
  const answerSummary = buildAnswerSummary(appState.answers);

  const differentialsHtml = categoryResults
    .map(({ category, result }) => `<div class="section-divider">${category.label}</div>${result.tree}<ul class="i-dx-list">${result.dxs}</ul>`)
    .join('');

  const summaryRowsHtml = answerSummary.rows
    .map((row) => `<tr><td>${row.categoryLabel}</td><td>${row.questionText}</td><td class="${getFindingClass(row.status)}">${row.answerLabel}</td></tr>`)
    .join('');

  dom.resultSection.innerHTML = `
    <div class="result-header">
      <div class="animal-icon">${patient.species === 'felino' ? '🐈' : '🐕'}</div>
      <h2>Resultado Neurológico</h2>
      <div class="patient-summary">${patient.name} · ${patient.breed} · ${patient.age} · ${patient.weight} kg</div>
    </div>

    <div class="diag-block">
      <h3>⚠️ Nivel de Urgencia</h3>
      <div class="urgency-bar">
        <div class="urgency-item ${urgencyConfig.cls}">
          <div class="u-icon">${urgencyConfig.icon}</div>
          <div class="u-label">${urgencyConfig.label}</div>
          <div class="u-text">${urgencyConfig.text}</div>
        </div>
      </div>
    </div>

    <div class="diag-block">
      <h3>🧠 Diagnósticos Diferenciales por Categoría</h3>
      ${differentialsHtml}
    </div>

    <div class="diag-block">
      <h3>📋 Resumen de Hallazgos</h3>
      <table class="summary-table">
        <thead><tr><th>Categoría</th><th>Test</th><th>Resultado</th></tr></thead>
        <tbody>${summaryRowsHtml}</tbody>
      </table>
    </div>

    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
      <button class="btn-pdf" data-action="save-pdf" type="button">📄 Guardar como PDF</button>
    </div>
    <button class="print-btn" data-action="print-report" type="button">🖨️ Imprimir</button>
    <button class="btn btn-secondary" style="width:100%;margin-top:10px" data-action="reset-form" type="button">🔄 Nueva Evaluación</button>
  `;

  dom.resultSection.classList.add('show');
  dom.resultSection.scrollIntoView({ behavior: 'smooth' });
}

function resetForm() {
  resetAppState();
  invalidateComputedResults();
  buildUI();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleOptionSelection(optionElement) {
  const questionId = optionElement.dataset.qid;
  const clickedValue = optionElement.dataset.val;
  const nextValue = getNextAnswerValue(appState.answers[questionId], clickedValue);
  const questionCard = document.getElementById(`card-${questionId}`);

  document.querySelectorAll(`.opt[data-qid="${questionId}"]`).forEach((element) => {
    element.classList.remove('selected', 'normal', 'anormal', 'na');
  });

  invalidateComputedResults();

  if (nextValue === undefined) {
    clearAnswer(questionId);
    questionCard?.classList.remove('answered');
    updateProgress();
    updateTabs();
    return;
  }

  optionElement.classList.add('selected', nextValue === 'normal' ? 'normal' : 'anormal');
  setAnswer(questionId, nextValue);
  questionCard?.classList.add('answered');
  updateProgress();
  updateTabs();
}

function handleTabsClick(event) {
  const tabButton = event.target.closest('.tab-btn');
  if (!tabButton) {
    return;
  }

  goTo(Number(tabButton.dataset.ci));
}

function handleSectionsClick(event) {
  const option = event.target.closest('.opt');
  if (option) {
    handleOptionSelection(option);
    return;
  }

  const toggleMethod = event.target.closest('[data-action="toggle-method"]');
  if (toggleMethod) {
    toggleMethodPanel(toggleMethod);
    return;
  }

  const closeInline = event.target.closest('[data-action="close-inline"]');
  if (closeInline) {
    closeInline.closest('.inline-result')?.classList.remove('show');
    return;
  }

  const savePdf = event.target.closest('[data-action="save-pdf"]');
  if (savePdf) {
    savePdfReport(appState.answers, {
      categoryId: savePdf.dataset.categoryId,
      triggerButton: savePdf
    });
    return;
  }

  const showCategory = event.target.closest('[data-action="show-category-diagnosis"]');
  if (showCategory) {
    showCategoryDiagnosis(Number(showCategory.dataset.ci));
    return;
  }

  const navigateCategory = event.target.closest('[data-action="go-to-category"]');
  if (navigateCategory) {
    goTo(Number(navigateCategory.dataset.ci));
    return;
  }

  const showGlobalResult = event.target.closest('[data-action="show-global-result"]');
  if (showGlobalResult) {
    showResult();
  }
}

function handleResultClick(event) {
  const actionElement = event.target.closest('[data-action]');
  if (!actionElement) {
    return;
  }

  switch (actionElement.dataset.action) {
    case 'save-pdf':
      savePdfReport(appState.answers, {
        categoryId: actionElement.dataset.categoryId,
        triggerButton: actionElement
      });
      break;
    case 'print-report':
      window.print();
      break;
    case 'reset-form':
      resetForm();
      break;
    default:
      break;
  }
}

function attachEventListeners() {
  dom.tabs.addEventListener('click', handleTabsClick);
  dom.sectionsWrap.addEventListener('click', handleSectionsClick);
  dom.sectionsWrap.addEventListener('error', handleVisualImageError, true);
  dom.sectionsWrap.addEventListener('load', handleVisualImageLoad, true);
  dom.resultSection.addEventListener('click', handleResultClick);
}

export function initNeurologicalTestApp() {
  cacheDomReferences();
  attachEventListeners();
  buildUI();
}