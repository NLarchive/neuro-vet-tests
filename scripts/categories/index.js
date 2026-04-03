import { diagnoseAnterior, anteriorCategory } from './anterior.js';
import { diagnoseCranial, cranialCategory } from './cranial.js';
import { diagnoseGait, gaitCategory } from './gait.js';
import { diagnoseMental, mentalCategory } from './mental.js';
import { diagnosePosterior, posteriorCategory } from './posterior.js';
import { diagnoseSpine, spineCategory } from './spine.js';

export const CATEGORY_MODULES = [
  { category: mentalCategory, diagnose: diagnoseMental },
  { category: cranialCategory, diagnose: diagnoseCranial },
  { category: gaitCategory, diagnose: diagnoseGait },
  { category: anteriorCategory, diagnose: diagnoseAnterior },
  { category: posteriorCategory, diagnose: diagnosePosterior },
  { category: spineCategory, diagnose: diagnoseSpine }
];

export const CATEGORIES = CATEGORY_MODULES.map((entry) => entry.category);

export const DIAGNOSTIC_HANDLERS = Object.fromEntries(
  CATEGORY_MODULES.map((entry) => [entry.category.id, entry.diagnose])
);