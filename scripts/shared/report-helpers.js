import { CATEGORIES } from '../categories/index.js';

export const DEFAULT_CLINIC_NAME = 'NLarchive';
export const DEFAULT_VETERINARIAN_NAME = 'Nicolás Iván Larenas Bustamante';

export function getPatientFormData() {
  const readValue = (id, fallback = '—') => document.getElementById(id)?.value?.trim() || fallback;

  return {
    date: readValue('p-date', new Date().toISOString().split('T')[0]),
    name: readValue('p-name', 'Paciente'),
    species: readValue('p-species', 'canino'),
    breed: readValue('p-breed'),
    age: readValue('p-age'),
    weight: readValue('p-weight'),
    owner: readValue('p-owner'),
    history: document.getElementById('p-history')?.value || '',
    vet: readValue('p-vet', DEFAULT_VETERINARIAN_NAME),
    clinic: readValue('p-clinic', DEFAULT_CLINIC_NAME)
  };
}

export function getSpeciesLabel(species) {
  return species === 'felino' ? '🐈 Felino' : '🐕 Canino';
}

export function buildAnswerSummary(answers, options = {}) {
  const categoryIds = Array.isArray(options.categoryIds)
    ? options.categoryIds
    : options.categoryId
      ? [options.categoryId]
      : null;
  const selectedCategories = categoryIds
    ? CATEGORIES.filter((category) => categoryIds.includes(category.id))
    : CATEGORIES;
  const rows = [];
  let normalCount = 0;
  let abnormalCount = 0;
  let naCount = 0;

  selectedCategories.forEach((category) => {
    category.questions.forEach((question, questionIndex) => {
      const answerValue = answers[question.id];
      const selectedOption = question.options.find((option) => option.val === answerValue);
      const answerLabel = !answerValue ? 'No evaluado' : selectedOption?.label || answerValue;
      const status = !answerValue ? 'na' : answerValue === 'normal' ? 'normal' : 'abnormal';

      if (status === 'normal') {
        normalCount += 1;
      } else if (status === 'abnormal') {
        abnormalCount += 1;
      } else {
        naCount += 1;
      }

      rows.push({
        categoryLabel: category.label.replace(/^.\s*/, ''),
        showCategoryLabel: questionIndex === 0,
        questionText: question.text,
        answerLabel,
        status
      });
    });
  });

  return {
    rows,
    counts: {
      totalQuestions: selectedCategories.reduce((sum, category) => sum + category.questions.length, 0),
      normalCount,
      abnormalCount,
      naCount
    }
  };
}