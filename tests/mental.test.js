import assert from 'node:assert/strict';
import test from 'node:test';

import { diagnoseMental } from '../scripts/categories/mental.js';

test('diagnoseMental flags coma as an emergency brainstem lesion', () => {
  const result = diagnoseMental({ consciousness: 'comatoso' });

  assert.match(result.dxs, /Lesión tronco encefálico severa/);
  assert.match(result.urgency, /EMERGENCIA/);
  assert.match(result.exams, /RM\/TAC Craneal URGENTE/);
});

test('diagnoseMental suggests forebrain or hepatic encephalopathy when head pressing is present', () => {
  const result = diagnoseMental({ consciousness: 'deprimido', head_press: 'presente' });

  assert.match(result.dxs, /Encefalopatía hepática/);
  assert.match(result.dxs, /Lesión prosencefálica/);
  assert.match(result.exams, /Ácidos biliares/);
});

test('diagnoseMental reports no alteration for a normal mental exam', () => {
  const result = diagnoseMental({
    consciousness: 'normal',
    behavior: 'normal',
    seizures: 'normal',
    head_press: 'normal'
  });

  assert.match(result.dxs, /Sin alteración detectada/);
  assert.match(result.urgency, /Normal/);
});