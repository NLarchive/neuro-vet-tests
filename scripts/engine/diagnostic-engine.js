import { CATEGORIES, DIAGNOSTIC_HANDLERS } from '../categories/index.js';

const URGENCY_ORDER = {
  routine: 0,
  soon: 1,
  emergency: 2
};

export function diagnoseCategory(categoryId, answers) {
  return DIAGNOSTIC_HANDLERS[categoryId](answers);
}

export function collectCategoryResults(answers) {
  return CATEGORIES.map((category) => ({
    category,
    result: diagnoseCategory(category.id, answers)
  }));
}

export function getUrgencyLevel(urgencyMarkup = '') {
  if (/emergency|EMERGENCIA|URGENTE/i.test(urgencyMarkup)) {
    return 'emergency';
  }

  if (/soon|Prioridad/i.test(urgencyMarkup)) {
    return 'soon';
  }

  return 'routine';
}

export function getHighestUrgency(categoryResults) {
  return categoryResults.reduce((highest, entry) => {
    const currentLevel = getUrgencyLevel(entry.result.urgency);
    return URGENCY_ORDER[currentLevel] > URGENCY_ORDER[highest] ? currentLevel : highest;
  }, 'routine');
}

export function getTotalQuestionCount() {
  return CATEGORIES.reduce((sum, category) => sum + category.questions.length, 0);
}