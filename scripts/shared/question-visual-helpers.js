const QUESTION_VISUAL_ASSET_CONFIG = {
  consciousness: { baseName: 'Nivel-Conciencia' },
  behavior: { baseName: 'Cambios-Comportamiento' },
  seizures: { baseName: 'Actividad-Convulsiva' },
  head_press: { baseName: 'Head-Pressing' },
  menace: { baseName: 'Respuesta-Amenaza-Menace-Response' },
  pupil: { baseName: 'Reflejo-Pupilar-PLR' },
  strabismus: { baseName: 'Posición-Ocular-Estrabismo' },
  nystagmus: { baseName: 'Nistagmo' },
  facial_sym: { baseName: 'Simetría-Facial' },
  jaw_tone: { baseName: 'Tono-Mandibular-Sensibilidad-Facial' },
  swallow: { baseName: 'Deglución-Reflejo-Nauseoso' },
  ambulatory: { baseName: 'Capacidad-Ambulatoria' },
  ataxia_type: { baseName: 'Tipo-Ataxia' },
  head_tilt: { baseName: 'Inclinación-Cabeza-Head-Tilt' },
  circling: { baseName: 'Circling-Marcha-Círculos' },
  knuckling_ant: { baseName: 'knuckling' },
  postural_ant: { baseName: 'Reacciones-Posturales-Anteriores(Hopping-Placing)' },
  deep_pain_ant: {
    baseName: 'Dolor-Profundo-Miembros-anteriores',
    resultFallbackSources: ['assets/images/anterior/Dolor-Profundo-Miembros-anteriores-resultpng.png']
  },
  withdrawal_ant: { baseName: 'Reflejo-Retirada(Flexor)' },
  tone_ant: { baseName: 'Tono-Muscular-Miembros-anteriores' },
  extension_ant: { baseName: 'Extensión-Miembro-Carpo' },
  pain_manipulation: { baseName: 'Dolor-Manipulación-Articular-RX-Alterado' },
  knuckling_post: { baseName: 'Knuckling-Posteriores' },
  postural_post: { baseName: 'Reacciones-Posturales-Posteriores(Hopping-Placing)' },
  deep_pain_post: { baseName: 'Dolor-Profundo-Posteriores' },
  withdrawal_post: { baseName: 'Reflejo-Retirada-Posterior(Flexor)' },
  patellar: { baseName: 'Reflejo-Patelar-Rotuliano' },
  perineal: { baseName: 'Reflejo-Perineal' },
  bladder: { baseName: 'Control-Vesical-Función-Vejiga' },
  tone_post: { baseName: 'Tono-Muscular-Posterior' },
  pain_manipulation_post: { baseName: 'Dolor-Manipulación-Articular-Posterior-RX-Alterado' },
  spinal_pain: { baseName: 'Dolor-Espinal-Palpación' },
  neck_flexion: { baseName: 'Rango-Movimiento-Cervical' },
  schiff: { baseName: 'Schiff-Sherrington' },
  panniculus: { baseName: 'Reflejo-Panicular-Cutáneo-Tronco' }
};

const VISUAL_FILE_SUFFIX = {
  technique: '-test.png',
  result: '-result.png'
};

function ensureSentence(text) {
  const normalizedText = String(text || '').trim();

  if (!normalizedText) {
    return '';
  }

  return /[.!?]$/.test(normalizedText) ? normalizedText : `${normalizedText}.`;
}

function lowerCaseFirst(text) {
  const normalizedText = String(text || '').trim();

  if (!normalizedText) {
    return 'la prueba';
  }

  return normalizedText.charAt(0).toLowerCase() + normalizedText.slice(1);
}

function buildAssetPath(categoryId, fileName) {
  if (!categoryId || !fileName) {
    return '';
  }

  return `assets/images/${categoryId}/${fileName}`;
}

function getQuestionAssetConfig(question) {
  return QUESTION_VISUAL_ASSET_CONFIG[question.id] || {};
}

export function getQuestionVisualAssetPath(question, categoryId, kind) {
  const visualSource = question.visuals?.[kind] || {};
  const assetConfig = getQuestionAssetConfig(question);
  const explicitSrc = visualSource.src || assetConfig[`${kind}Src`];

  if (explicitSrc) {
    return explicitSrc;
  }

  const baseName = question.visualAssetBaseName || assetConfig.baseName;
  if (!baseName) {
    return '';
  }

  return buildAssetPath(categoryId, `${baseName}${VISUAL_FILE_SUFFIX[kind]}`);
}

export function getQuestionVisualFallbackSources(question, categoryId, kind) {
  const visualSource = question.visuals?.[kind] || {};
  const assetConfig = getQuestionAssetConfig(question);
  const primarySource = getQuestionVisualAssetPath(question, categoryId, kind);

  const baseName = question.visualAssetBaseName || assetConfig.baseName;
  const oppositeKind = kind === 'result' ? 'technique' : 'result';
  const oppositeSource = baseName ? buildAssetPath(categoryId, `${baseName}${VISUAL_FILE_SUFFIX[oppositeKind]}`) : '';

  const fallbackSources = [
    ...(visualSource.fallbackSources || []),
    ...(assetConfig[`${kind}FallbackSources`] || []),
    oppositeSource
  ].filter(Boolean);

  return [...new Set(fallbackSources)].filter((source) => source !== primarySource);
}

function buildTechniqueVisual(question, categoryId) {
  const techniqueSource = question.visuals?.technique || {};
  const techniqueNarrative = ensureSentence(question.method?.technique || question.hint || `Procedimiento pendiente para ${lowerCaseFirst(question.text)}`);

  return {
    src: getQuestionVisualAssetPath(question, categoryId, 'technique'),
    fallbackSrcs: getQuestionVisualFallbackSources(question, categoryId, 'technique'),
    alt: techniqueSource.alt || `Referencia visual de la técnica de ${question.text}. ${techniqueNarrative}`,
    placeholderText: techniqueSource.placeholderText || `Imagen pendiente: técnica de ${question.text}`,
    description: techniqueSource.description || `Esta guía visual mostrará cómo realizar ${lowerCaseFirst(question.text)}. ${techniqueNarrative}`
  };
}

function buildExpectedOutcomeVisual(question, categoryId) {
  const resultSource = question.visuals?.result || {};
  const normalNarrative = ensureSentence(question.method?.normal || question.hint || `Resultado esperado pendiente para ${lowerCaseFirst(question.text)}`);
  const abnormalNarrative = question.method?.abnormal ? `Hallazgo anormal de referencia: ${ensureSentence(question.method.abnormal)}` : '';
  const resultDescription = `Esta guía visual mostrará la respuesta esperada para ${lowerCaseFirst(question.text)}. ${normalNarrative}${abnormalNarrative ? ` ${abnormalNarrative}` : ''}`.trim();

  return {
    src: getQuestionVisualAssetPath(question, categoryId, 'result'),
    fallbackSrcs: getQuestionVisualFallbackSources(question, categoryId, 'result'),
    alt: resultSource.alt || `Referencia visual del resultado esperado de ${question.text}. ${normalNarrative}`,
    placeholderText: resultSource.placeholderText || `Imagen pendiente: resultado esperado de ${question.text}`,
    description: resultSource.description || resultDescription
  };
}

export function buildQuestionVisualGuides(question, categoryId = '') {
  return {
    technique: buildTechniqueVisual(question, categoryId),
    result: buildExpectedOutcomeVisual(question, categoryId)
  };
}