export const appState = {
  answers: {},
  currentCategoryIndex: 0
};

export function setAnswer(questionId, value) {
  appState.answers[questionId] = value;
}

export function clearAnswer(questionId) {
  delete appState.answers[questionId];
}

export function setCurrentCategoryIndex(categoryIndex) {
  appState.currentCategoryIndex = categoryIndex;
}

export function resetAppState() {
  appState.answers = {};
  appState.currentCategoryIndex = 0;
}