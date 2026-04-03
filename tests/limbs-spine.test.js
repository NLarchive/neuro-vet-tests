import assert from 'node:assert/strict';
import test from 'node:test';

import { diagnoseAnterior } from '../scripts/categories/anterior.js';
import { diagnosePosterior } from '../scripts/categories/posterior.js';
import { diagnoseSpine } from '../scripts/categories/spine.js';

test('diagnoseAnterior prioritizes severe neurologic injury when deep pain is absent', () => {
  const result = diagnoseAnterior({
    knuckling_ant: 'deficit_bi',
    postural_ant: 'ausente_bi',
    deep_pain_ant: 'ausente_bi'
  });

  assert.match(result.dxs, /Lesión neurológica grave/);
  assert.match(result.urgency, /EMERGENCIA/);
});

test('diagnoseAnterior identifies radial nerve involvement when extension is lost', () => {
  const result = diagnoseAnterior({
    knuckling_ant: 'deficit_der',
    postural_ant: 'lento_der',
    deep_pain_ant: 'normal',
    withdrawal_ant: 'normal',
    extension_ant: 'no_extiende_der'
  });

  assert.match(result.dxs, /Lesión de Nervio Radial \(Derecho\)/);
  assert.match(result.exams, /EMG/);
});

test('diagnosePosterior elevates absent deep pain to surgical emergency', () => {
  const result = diagnosePosterior({
    knuckling_post: 'ausente_bi',
    postural_post: 'ausente_bi',
    deep_pain_post: 'ausente_bi'
  });

  assert.match(result.dxs, /Mielopatía severa — Pérdida de dolor profundo/);
  assert.match(result.urgency, /EMERGENCIA QUIRÚRGICA/);
});

test('diagnosePosterior detects cauda equina patterns from LMN and sacral findings', () => {
  const result = diagnosePosterior({
    knuckling_post: 'ausente_der',
    postural_post: 'ausente_der',
    deep_pain_post: 'normal',
    withdrawal_post: 'ausente_der',
    patellar: 'ausente_der',
    perineal: 'ausente_der',
    bladder: 'lmn',
    tone_post: 'flacido_der'
  });

  assert.match(result.dxs, /Lesión L4-S3 \/ Neuronas Motoras Inferiores/);
  assert.match(result.dxs, /Síndrome de Cauda Equina/);
});

test('diagnoseSpine classifies Schiff-Sherrington as a severe T3-L3 lesion', () => {
  const result = diagnoseSpine({ schiff: 'presente' });

  assert.match(result.dxs, /Lesión medular severa T3-L3/);
  assert.match(result.urgency, /EMERGENCIA/);
});

test('diagnoseSpine reports a normal spine when no abnormal findings are present', () => {
  const result = diagnoseSpine({
    spinal_pain: 'normal',
    neck_flexion: 'normal',
    schiff: 'normal',
    panniculus: 'normal'
  });

  assert.match(result.dxs, /Columna vertebral normal/);
  assert.match(result.urgency, /Normal/);
});