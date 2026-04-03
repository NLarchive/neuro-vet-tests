import assert from 'node:assert/strict';
import test from 'node:test';

import { collectCategoryResults, getHighestUrgency, getTotalQuestionCount } from '../scripts/engine/diagnostic-engine.js';
import { buildAnswerSummary } from '../scripts/shared/report-helpers.js';

function buildNormalAnswers() {
  return {
    consciousness: 'normal',
    behavior: 'normal',
    seizures: 'normal',
    head_press: 'normal',
    menace: 'normal',
    pupil: 'normal',
    strabismus: 'normal',
    nystagmus: 'normal',
    facial_sym: 'normal',
    jaw_tone: 'normal',
    swallow: 'normal',
    ambulatory: 'normal',
    ataxia_type: 'normal',
    head_tilt: 'normal',
    circling: 'normal',
    knuckling_ant: 'normal',
    postural_ant: 'normal',
    deep_pain_ant: 'normal',
    withdrawal_ant: 'normal',
    tone_ant: 'normal',
    extension_ant: 'normal',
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

test('collectCategoryResults returns one result per configured category', () => {
  const categoryResults = collectCategoryResults(buildNormalAnswers());

  assert.equal(categoryResults.length, 6);
  assert.equal(getTotalQuestionCount(), 35);
});

test('a normal full exam stays in routine urgency', () => {
  const categoryResults = collectCategoryResults(buildNormalAnswers());

  assert.equal(getHighestUrgency(categoryResults), 'routine');
  assert.ok(categoryResults.every(({ result }) => /Sin alteración|normal/i.test(result.dxs)));
});

test('workflow escalation promotes severe posterior injury to emergency', () => {
  const categoryResults = collectCategoryResults({
    ...buildNormalAnswers(),
    knuckling_post: 'ausente_bi',
    postural_post: 'ausente_bi',
    deep_pain_post: 'ausente_bi'
  });

  assert.equal(getHighestUrgency(categoryResults), 'emergency');
});

test('buildAnswerSummary counts normal, abnormal, and unanswered fields correctly', () => {
  const answerSummary = buildAnswerSummary({
    consciousness: 'normal',
    behavior: 'agresivo',
    seizures: 'normal'
  });

  assert.equal(answerSummary.counts.totalQuestions, 35);
  assert.equal(answerSummary.counts.normalCount, 2);
  assert.equal(answerSummary.counts.abnormalCount, 1);
  assert.equal(answerSummary.counts.naCount, 32);
});