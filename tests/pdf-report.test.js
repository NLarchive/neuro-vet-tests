import assert from 'node:assert/strict';
import test from 'node:test';

import { buildPdfContent, buildPdfReportContext } from '../scripts/reports/pdf-report.js';

function buildPatient() {
  return {
    date: '2026-04-02',
    name: 'Reina',
    species: 'canino',
    breed: 'Mestiza',
    age: '5 años',
    weight: '20',
    owner: 'Paciente Demo',
    history: 'Inicio agudo de signos neurológicos.',
    vet: '',
    clinic: ''
  };
}

function buildScopedAnswers() {
  return {
    consciousness: 'normal',
    behavior: 'normal',
    seizures: 'normal',
    head_press: 'normal',
    menace: 'normal',
    pupil: 'midriasis',
    strabismus: 'normal',
    nystagmus: 'central',
    facial_sym: 'normal',
    jaw_tone: 'normal',
    swallow: 'normal',
    ambulatory: 'normal',
    ataxia_type: 'normal',
    head_tilt: 'normal',
    circling: 'normal',
    knuckling_ant: 'deficit_der',
    postural_ant: 'lento_der',
    deep_pain_ant: 'normal',
    withdrawal_ant: 'normal',
    tone_ant: 'normal',
    extension_ant: 'no_extiende_der',
    pain_manipulation: 'normal',
    knuckling_post: 'normal',
    postural_post: 'normal',
    deep_pain_post: 'normal',
    withdrawal_post: 'normal',
    patellar: 'normal',
    perineal: 'normal',
    bladder: 'normal',
    tone_post: 'normal',
    pain_manipulation_post: 'normal',
    spinal_pain: 'normal',
    neck_flexion: 'normal',
    schiff: 'normal',
    panniculus: 'normal'
  };
}

test('buildPdfReportContext and buildPdfContent include global neurological diagnoses and NLarchive branding', () => {
  const context = buildPdfReportContext(buildScopedAnswers(), { patient: buildPatient() });
  const html = buildPdfContent(context);

  assert.equal(context.categoryResults.length, 6);
  assert.equal(context.answerSummary.counts.totalQuestions, 35);
  assert.match(context.fileName, /^NLarchive-Neuro-global-reina-2026-04-02\.pdf$/);
  assert.match(html, /NLarchive/);
  assert.match(html, /Nicolás Iván Larenas Bustamante/);
  assert.match(html, /Informe Neurológico Global/);
  assert.match(html, /Síndrome Vestibular Central/);
  assert.match(html, /Lesión de Nervio Radial/);
  assert.match(html, /Exámenes Recomendados/);
});

test('buildPdfReportContext can scope the export to a single category diagnosis', () => {
  const context = buildPdfReportContext(buildScopedAnswers(), {
    categoryId: 'anterior',
    patient: buildPatient()
  });
  const html = buildPdfContent(context);

  assert.equal(context.categoryResults.length, 1);
  assert.equal(context.answerSummary.counts.totalQuestions, 7);
  assert.match(context.fileName, /^NLarchive-Neuro-anterior-reina-2026-04-02\.pdf$/);
  assert.match(html, /Informe Neurológico por Categoría/);
  assert.match(html, /Miembros Anteriores/);
  assert.match(html, /Lesión de Nervio Radial/);
  assert.doesNotMatch(html, /Síndrome Vestibular Central/);
});