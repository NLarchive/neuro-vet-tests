import assert from 'node:assert/strict';
import test from 'node:test';

import { diagnoseCranial } from '../scripts/categories/cranial.js';
import { diagnoseGait } from '../scripts/categories/gait.js';

test('diagnoseCranial escalates central vestibular signs with anisocoria to emergency level', () => {
  const result = diagnoseCranial({
    nystagmus: 'central',
    pupil: 'midriasis',
    menace: 'normal'
  });

  assert.match(result.dxs, /Síndrome Vestibular Central/);
  assert.match(result.dxs, /Herniación transtentorial/);
  assert.match(result.urgency, /URGENTE|EMERGENCIA/);
});

test('diagnoseCranial localizes peripheral vestibular disease with ipsilateral facial signs', () => {
  const result = diagnoseCranial({
    nystagmus: 'periferico',
    facial_sym: 'paralisis_der'
  });

  assert.match(result.dxs, /Otitis media\/interna \(Derecho\)/);
  assert.match(result.exams, /Otoscopia profunda/);
});

test('diagnoseGait marks plegic patients as urgent myelopathy cases', () => {
  const result = diagnoseGait({ ambulatory: 'postrado' });

  assert.match(result.dxs, /Mielopatía severa \/ Plejia/);
  assert.match(result.urgency, /URGENTE/);
});

test('diagnoseGait recognizes cerebellar ataxia patterns', () => {
  const result = diagnoseGait({ ambulatory: 'paresia', ataxia_type: 'cerebelosa' });

  assert.match(result.dxs, /Enfermedad cerebelosa/);
  assert.match(result.exams, /RM Fosa posterior/);
});