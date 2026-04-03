export function getNextAnswerValue(currentValue, clickedValue) {
  return currentValue === clickedValue ? undefined : clickedValue;
}