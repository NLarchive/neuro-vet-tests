import assert from 'node:assert/strict';
import test from 'node:test';

import { anteriorCategory } from '../scripts/categories/anterior.js';
import { mentalCategory } from '../scripts/categories/mental.js';
import { getNextAnswerValue } from '../scripts/shared/answer-helpers.js';
import { buildQuestionVisualGuides } from '../scripts/shared/question-visual-helpers.js';

test('getNextAnswerValue clears an answer when the same option is clicked again', () => {
  assert.equal(getNextAnswerValue('normal', 'normal'), undefined);
  assert.equal(getNextAnswerValue('focal', 'normal'), 'normal');
  assert.equal(getNextAnswerValue(undefined, 'status'), 'status');
});

test('buildQuestionVisualGuides creates descriptive placeholders for current tests', () => {
  const guides = buildQuestionVisualGuides(mentalCategory.questions[0], mentalCategory.id);

  assert.equal(guides.technique.src, 'assets/images/mental/Nivel-Conciencia-test.png');
  assert.equal(guides.result.src, 'assets/images/mental/Nivel-Conciencia-result.png');
  assert.match(guides.technique.placeholderText, /Imagen pendiente: técnica/i);
  assert.match(guides.technique.description, /mostrará cómo realizar/i);
  assert.match(guides.result.placeholderText, /Imagen pendiente: resultado esperado/i);
  assert.match(guides.result.description, /respuesta esperada/i);
  assert.match(guides.result.alt, /resultado esperado/i);
});

test('buildQuestionVisualGuides uses the configured anterior asset filenames', () => {
  const extensionQuestion = anteriorCategory.questions.find((question) => question.id === 'extension_ant');
  const guides = buildQuestionVisualGuides(extensionQuestion, anteriorCategory.id);

  assert.equal(guides.technique.src, 'assets/images/anterior/Extensión-Miembro-Carpo-test.png');
  assert.equal(guides.result.src, 'assets/images/anterior/Extensión-Miembro-Carpo-result.png');
});