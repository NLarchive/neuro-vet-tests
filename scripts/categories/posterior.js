import { dxItem, step } from '../shared/diagnosis-helpers.js';

export const posteriorCategory = {
  id: 'posterior',
  label: '🦵 Miembros Posteriores',
  desc: 'Propiocepción, reflejos espinales L4-S3, sensibilidad perineal y control vesical',
  questions: [
    {
      id: 'knuckling_post',
      text: 'Knuckling Test — Propiocepción Posteriores',
      hint: 'Evalúa vías propioceptivas. Normal: corrección inmediata.',
      method: {
        technique: 'Doblar pata apoyando dorso en suelo. El paciente debe corregir de inmediato.',
        nerves: ['Médula T3-L3 (UMN) o L4-S3 (LMN)', 'Fascículo Grácil'],
        normal: 'Corrige en < 1 segundo',
        abnormal: 'No corrige o demora'
      },
      options: [
        { label: 'Corrige inmediato (Bilateral)', val: 'normal' },
        { label: 'Lento / Déficit leve (Derecho)', val: 'lento_der' },
        { label: 'Lento / Déficit leve (Izquierdo)', val: 'lento_izq' },
        { label: 'No corrige / Ausente (Derecho)', val: 'ausente_der' },
        { label: 'No corrige / Ausente (Izquierdo)', val: 'ausente_izq' },
        { label: 'No corrige / Ausente bilateral', val: 'ausente_bi' }
      ]
    },
    {
      id: 'postural_post',
      text: 'Reacciones Posturales — Posteriores (Hopping / Placing)',
      hint: 'Complementa el knuckling cuando el déficit es sutil o la respuesta es dudosa.',
      method: {
        technique: 'Evaluar hopping, placing visual/táctil o extensor postural thrust de cada miembro pélvico por separado.',
        nerves: ['Vías propioceptivas ascendentes', 'Médula T3-L3/L4-S3', 'Cerebro contralateral', 'Vías motoras descendentes'],
        normal: 'Corrección inmediata y simétrica en ambos miembros pélvicos',
        abnormal: 'Respuesta lenta, mala iniciación o ausencia unilateral/bilateral'
      },
      options: [
        { label: 'Normal (Bilateral)', val: 'normal' },
        { label: 'Déficit leve (Derecho)', val: 'lento_der' },
        { label: 'Déficit leve (Izquierdo)', val: 'lento_izq' },
        { label: 'Ausente (Derecho)', val: 'ausente_der' },
        { label: 'Ausente (Izquierdo)', val: 'ausente_izq' },
        { label: 'Ausente bilateral', val: 'ausente_bi' }
      ]
    },
    {
      id: 'deep_pain_post',
      text: 'Dolor Profundo — Posteriores',
      hint: 'Prueba crítica en hernias discales. Ausencia indica pronóstico grave.',
      method: {
        technique: 'Pellizco fuerte en falange con pinza hemostática. Buscar reacción CONSCIENTE (vocalización, morder, girar cabeza).',
        nerves: ['Tractos ascendentes medulares (fibras C profundas)'],
        normal: 'Vocaliza o intenta morder (reacción consciente)',
        abnormal: 'Solo retira pata (reflejo) o ninguna respuesta'
      },
      options: [
        { label: 'Presente (Bilateral)', val: 'normal' },
        { label: 'Ausente (Derecho)', val: 'ausente_der' },
        { label: 'Ausente (Izquierdo)', val: 'ausente_izq' },
        { label: 'Ausente bilateral', val: 'ausente_bi' }
      ]
    },
    {
      id: 'withdrawal_post',
      text: 'Reflejo de Retirada Posterior (Flexor)',
      hint: 'Evalúa arco reflejo espinal L4-S1. Nervio ciático y femoral.',
      method: {
        technique: 'Pellizcar membrana interdigital posterior. El animal debe flexionar cadera, rodilla y tarso.',
        nerves: ['N. Ciático (L6-S1)', 'N. Femoral (L4-L6)', 'Segmentos medulares L4-S1'],
        normal: 'Flexión completa y simétrica',
        abnormal: 'Ausente/débil (LMN L4-S1) o exagerado (UMN T3-L3)'
      },
      options: [
        { label: 'Normal (Bilateral)', val: 'normal' },
        { label: 'Ausente/débil (Derecho)', val: 'ausente_der' },
        { label: 'Ausente/débil (Izquierdo)', val: 'ausente_izq' },
        { label: 'Ausente/débil bilateral', val: 'ausente_bi' },
        { label: 'Exagerado (Derecho)', val: 'hiper_der' },
        { label: 'Exagerado (Izquierdo)', val: 'hiper_izq' },
        { label: 'Exagerado bilateral', val: 'hiper_bi' }
      ]
    },
    {
      id: 'patellar',
      text: 'Reflejo Patelar (Rotuliano)',
      hint: 'Reflejo monosináptico L4-L6. El más fiable de los reflejos espinales.',
      method: {
        technique: 'Con animal en decúbito lateral, percutir tendón rotuliano con martillo de reflejos. Evaluar extensión de rodilla.',
        nerves: ['N. Femoral (L4-L6)', 'Cuádriceps'],
        normal: 'Extensión breve y única de la rodilla',
        abnormal: 'Ausente (LMN L4-L6), hiporreflexia, hiperreflexia (UMN T3-L3), clonus'
      },
      options: [
        { label: 'Normal (Der y Izq)', val: 'normal' },
        { label: 'Ausente Der / Hiporreflexia LMN', val: 'ausente_der' },
        { label: 'Ausente Izq / Hiporreflexia LMN', val: 'ausente_izq' },
        { label: 'Ausente bilateral', val: 'ausente_bi' },
        { label: 'Hiperreflexia / Clonus (Der)', val: 'hiper_der' },
        { label: 'Hiperreflexia / Clonus (Izq)', val: 'hiper_izq' },
        { label: 'Hiperreflexia / Clonus (bilateral)', val: 'hiper_bi' }
      ]
    },
    {
      id: 'perineal',
      text: 'Reflejo Perineal',
      hint: 'Evalúa integridad de segmentos sacros S1-S3 y nervio pudendo.',
      method: {
        technique: 'Estimular con aguja roma o pinza la región perianal. Observar contracción del esfínter anal y flexión de cola.',
        nerves: ['N. Pudendo (S1-S3)', 'Segmentos sacros'],
        normal: 'Contracción del esfínter anal y flexión de la cola',
        abnormal: 'Ausencia de contracción — lesión sacra o cauda equina'
      },
      options: [
        { label: 'Normal (Der y Izq)', val: 'normal' },
        { label: 'Disminuido (Derecho)', val: 'dism_der' },
        { label: 'Disminuido (Izquierdo)', val: 'dism_izq' },
        { label: 'Ausente (Derecho)', val: 'ausente_der' },
        { label: 'Ausente (Izquierdo)', val: 'ausente_izq' },
        { label: 'Ausente bilateral', val: 'ausente_bi' }
      ]
    },
    {
      id: 'bladder',
      text: 'Control Vesical / Función de la Vejiga',
      hint: 'Evalúa neurona motora inferior (LMN sacra) y UMN. Vejiga atónica = LMN, espástica = UMN.',
      method: {
        technique: 'Palpar vejiga. Intentar expresión manual. Preguntar sobre incontinencia. Vejiga fácil de expresar (LMN flácida) vs difícil (UMN espástica).',
        nerves: ['N. Pélvico (parasimpático S1-S3)', 'N. Hipogástrico (simpático L1-L4)', 'N. Pudendo (somático S1-S3)'],
        normal: 'Micción voluntaria, vejiga de tamaño normal',
        abnormal: 'Incontinencia, retención, vejiga distendida'
      },
      options: [
        { label: 'Normal', val: 'normal' },
        { label: 'Vejiga distendida fácil de expresar (LMN)', val: 'lmn' },
        { label: 'Vejiga distendida difícil de expresar (UMN)', val: 'umn' },
        { label: 'Incontinencia por goteo', val: 'incontinencia' }
      ]
    },
    {
      id: 'tone_post',
      text: 'Tono Muscular Posterior',
      hint: 'Diferencia LMN (flacidez, atrofia rápida) de UMN (espasticidad, atrofia lenta).',
      method: {
        technique: 'Palpar masa muscular de muslo y pierna. Flexionar/extender pasivamente articulaciones de cadera, rodilla y tarso.',
        nerves: ['Evaluación general LMN (L4-S3) vs UMN (T3-L3)'],
        normal: 'Tono y masa muscular simétricos y adecuados',
        abnormal: 'Flacidez y atrofia rápida (LMN) o espasticidad (UMN)'
      },
      options: [
        { label: 'Normal (Der y Izq)', val: 'normal' },
        { label: 'Flácido / Atrofia (Der)', val: 'flacido_der' },
        { label: 'Flácido / Atrofia (Izq)', val: 'flacido_izq' },
        { label: 'Flácido / Atrofia (bilateral)', val: 'flacido_bi' },
        { label: 'Espástico / Rígido (Der)', val: 'rigido_der' },
        { label: 'Espástico / Rígido (Izq)', val: 'rigido_izq' },
        { label: 'Espástico / Rígido (bilateral)', val: 'rigido_bi' }
      ]
    },
    {
      id: 'pain_manipulation_post',
      text: 'Dolor a Manipulación Articular Posterior / RX Alterado',
      hint: 'Registrar localización anatómica del dolor para diferenciar cojera ortopédica de lesión neurológica posterior.',
      method: {
        technique: 'Manipular cadera, rodilla y tarso por separado; anotar dolor, crepitación o restricción marcada.',
        nerves: ['Cápsula articular', 'Receptores de dolor local', 'Tejidos periarticulares'],
        normal: 'Rango de movimiento sin dolor',
        abnormal: 'Dolor focal, crepitación o restricción marcada'
      },
      options: [
        { label: 'Sin dolor articular', val: 'normal' },
        { label: 'Dolor en cadera (Derecho)', val: 'cadera_der' },
        { label: 'Dolor en cadera (Izquierdo)', val: 'cadera_izq' },
        { label: 'Dolor en rodilla (Derecho)', val: 'rodilla_der' },
        { label: 'Dolor en rodilla (Izquierdo)', val: 'rodilla_izq' },
        { label: 'Dolor en tarso (Derecho)', val: 'tarso_der' },
        { label: 'Dolor en tarso (Izquierdo)', val: 'tarso_izq' },
        { label: 'Dolor bilateral / multifocal', val: 'ortopedico_bi' }
      ]
    }
  ]
};

function appendLaterality(base, value) {
  if (!value) {
    return base;
  }

  if (value.includes('_der')) {
    return `${base} (Derecho)`;
  }

  if (value.includes('_izq')) {
    return `${base} (Izquierdo)`;
  }

  if (value.includes('_bi')) {
    return `${base} (Bilateral)`;
  }

  return base;
}

function getPosteriorJointLocation(value) {
  const locations = {
    cadera_der: 'cadera derecha',
    cadera_izq: 'cadera izquierda',
    rodilla_der: 'rodilla derecha',
    rodilla_izq: 'rodilla izquierda',
    tarso_der: 'tarso derecho',
    tarso_izq: 'tarso izquierdo',
    ortopedico_bi: 'múltiples articulaciones o ambos miembros'
  };

  return locations[value] || 'articulación del miembro posterior';
}

function getPosteriorOrthopedicExams(value) {
  if (!value || value === 'normal') {
    return '';
  }

  if (value.includes('cadera')) {
    return '<span class="exam-chip external">📡 Rx Cadera</span><span class="exam-chip clinical">🦴 Pruebas ortopédicas de cadera</span>';
  }

  if (value.includes('rodilla')) {
    return '<span class="exam-chip external">📡 Rx Rodilla</span><span class="exam-chip clinical">🦴 Evaluar LCC / menisco</span>';
  }

  if (value.includes('tarso')) {
    return '<span class="exam-chip external">📡 Rx Tarso</span><span class="exam-chip clinical">🦴 Estabilidad ligamentaria</span>';
  }

  return '<span class="exam-chip external">📡 Radiografías comparativas de miembro posterior</span><span class="exam-chip clinical">🦴 Examen ortopédico completo</span>';
}

export function diagnosePosterior(answers) {
  const knuckling = answers.knuckling_post;
  const postural = answers.postural_post;
  const deepPain = answers.deep_pain_post;
  const withdrawal = answers.withdrawal_post;
  const patellar = answers.patellar;
  const perineal = answers.perineal;
  const bladder = answers.bladder;
  const tone = answers.tone_post;
  const painManipulation = answers.pain_manipulation_post;

  const hasKnucklingDeficit = knuckling && (knuckling.includes('lento') || knuckling.includes('ausente') || knuckling.includes('deficit'));
  const hasPosturalDeficit = postural && !postural.includes('normal');
  const hasDeficit = hasKnucklingDeficit || hasPosturalDeficit;

  let tree = '<div class="dtree"><div class="dtree-title">Árbol de Decisión — Miembros Posteriores</div>';
  let differentials = '';
  let exams = '';
  let urgency = '';

  if (hasDeficit || (deepPain && deepPain.includes('ausente'))) {
    tree += step('!', hasDeficit ? 'crit' : 'warn', 'Déficit detectado', hasDeficit ? `Knuckling: ${knuckling || 'ND'} · Reacciones posturales: ${postural || 'ND'}.` : 'Dolor profundo ausente.');

    if (deepPain && deepPain.includes('ausente')) {
      tree += step('1', 'crit', `Dolor profundo AUSENTE${appendLaterality('', deepPain)}`, '🔴 Pronóstico grave. Indicador clave en hernias discales.');
      differentials += dxItem('🔴', appendLaterality('Mielopatía severa — Pérdida de dolor profundo', deepPain), 'Hernia discal extrusiva (Hansen I), fractura/luxación vertebral, EMFC. Pronóstico reservado si > 48h.', 0);
      exams = '<span class="exam-chip external">🧲 RM Toracolumbar URGENTE</span>';
      urgency = '<div class="urgency-inline emergency">🚨 EMERGENCIA QUIRÚRGICA — Tiempo es pronóstico</div>';
    } else {
      tree += step('1', 'ok', 'Dolor profundo PRESENTE', 'Buen indicador pronóstico. Localizar segmento...');

      if ((patellar && patellar.includes('hiper')) || (withdrawal && withdrawal.includes('hiper')) || (tone && tone.includes('rigido'))) {
        tree += step('2', 'found', 'Reflejos EXAGERADOS (UMN)', 'Patelar hiper / Retirada exagerada → Lesión craneal a L4.');
        differentials += dxItem('🟠', 'Mielopatía T3-L3 (UMN en posteriores)', 'Hernia disco toracolumbar, EMFC, neoplasia espinal, mielopatía degenerativa.', 2);

        if (tone && tone.includes('rigido')) {
          tree += step('3', 'warn', 'Tono espástico', 'Confirma signos UMN en posteriores.');
        }

        exams = '<span class="exam-chip external">🧲 RM Toracolumbar</span><span class="exam-chip external">📡 Rx Columna TL</span><span class="exam-chip clinical">📋 Reacciones posturales pélvicas seriadas</span>';
        urgency = '<div class="urgency-inline soon">⚡ Prioridad — Evaluación imagenológica</div>';
      } else if ((patellar && (patellar.includes('ausente') || patellar.includes('dism'))) || (withdrawal && withdrawal.includes('ausente')) || (tone && tone.includes('flacido'))) {
        tree += step('2', 'found', 'Reflejos DISMINUIDOS/AUSENTES (LMN)', 'Patelar ausente / Retirada ausente → Segmentos L4-S3.');
        differentials += dxItem('🟠', 'Lesión L4-S3 / Neuronas Motoras Inferiores', 'Hernia disco lumbar, tumor de raíces nerviosas, neuritis.', 2);

        if ((perineal && (perineal.includes('ausente') || perineal.includes('dism'))) || bladder === 'lmn' || bladder === 'incontinencia') {
          tree += step('3', 'warn', 'Compromiso sacro/perineal', 'Reflejo perineal y/o función vesical afectados.');
          differentials += dxItem('🟠', 'Síndrome de Cauda Equina', 'Compresión L7-S1-S3. Dolor lumbosacro, incontinencia, reflejo perineal disminuido.', 2);
          exams = '<span class="exam-chip external">🧲 RM Lumbosacra</span><span class="exam-chip external">📡 Rx LS</span>';
        } else {
          exams = '<span class="exam-chip external">🧲 RM Lumbar</span>';
        }

        if (tone && tone.includes('flacido')) {
          tree += step('4', 'found', 'Tono flácido + atrofia', 'Confirma LMN. Atrofia neurogénica rápida.');
        }

        urgency = '<div class="urgency-inline soon">⚡ Prioridad</div>';
      } else if (patellar && patellar.includes('normal') && withdrawal && withdrawal.includes('normal') && (tone === 'normal' || !tone)) {
        tree += step('2', 'found', 'Reflejos normales + déficit postural', 'Déficit propioceptivo leve sin compromiso motor evidente.');
        differentials += dxItem('🟡', 'Mielopatía leve / incipiente', 'Compresión medular leve (protrusión Hansen II), mielopatía degenerativa fase 1 o afectación propioceptiva temprana.', 3);
        exams = '<span class="exam-chip external">🧲 RM Columna</span><span class="exam-chip clinical">📋 Re-evaluar en 2-4 semanas</span>';
        urgency = '<div class="urgency-inline routine">📅 Programado</div>';
      }

      if (bladder === 'umn') {
        differentials += dxItem('🟠', 'Vejiga UMN (espástica)', 'Lesión craneal a S1 afecta control voluntario. Vejiga difícil de expresar.', 2);
        exams += '<span class="exam-chip clinical">💧 Sondaje vesical / Expresión manual 3-4x día</span>';
      }
    }
  } else if (knuckling && knuckling.includes('normal') && (!postural || postural.includes('normal')) && deepPain && deepPain.includes('normal')) {
    if (painManipulation && painManipulation !== 'normal') {
      tree += step('1', 'warn', 'Neurológico conservado + dolor articular focal', `El dolor se localiza en ${getPosteriorJointLocation(painManipulation)}.`);
      differentials += dxItem('🟡', 'Probable ortopédico primario', `Claudicación de origen articular/óseo focal en ${getPosteriorJointLocation(painManipulation)} sin déficit neurológico primario posterior.`, 3);
      exams = getPosteriorOrthopedicExams(painManipulation);
      urgency = '<div class="urgency-inline routine">📅 Programado</div>';
    } else if ((perineal && (perineal.includes('ausente') || perineal.includes('dism'))) && (bladder === 'lmn' || bladder === 'incontinencia')) {
      tree += step('1', 'warn', 'Propiocepción OK pero compromiso sacro', 'Lesión selectiva sacra/cauda equina.');
      differentials += dxItem('🟠', 'Síndrome de Cauda Equina leve', 'Estenosis lumbosacra degenerativa. Dolor LS, incontinencia, sin paresia.', 2);
      exams = '<span class="exam-chip external">🧲 RM Lumbosacra</span>';
      urgency = '<div class="urgency-inline soon">⚡ Programado</div>';
    } else if (patellar && patellar.includes('ausente') && tone && tone.includes('flacido')) {
      tree += step('1', 'warn', 'Reflejos LMN sin déficit propioceptivo', 'Neuropatía periférica o polirradiculoneuritis.');
      differentials += dxItem('🟡', 'Polirradiculoneuritis / Coonhound paralysis', 'Parálisis flácida ascendente. Evaluar anteriores también.', 3);
      exams = '<span class="exam-chip external">⚡ EMG</span><span class="exam-chip external">💧 LCR (disociación albumino-citológica)</span>';
      urgency = '<div class="urgency-inline soon">⚡ Prioridad</div>';
    } else {
      tree += step('✓', 'ok', 'Sin déficit neurológico posterior', 'Estudios normales en esta categoría.');
      differentials += dxItem('🟢', 'Miembros posteriores normales', 'Sin alteración neurológica detectada.', 4);
      urgency = '<div class="urgency-inline routine">✅ Normal</div>';
    }
  }

  tree += '</div>';

  if (!differentials) {
    differentials = dxItem('🟢', 'Datos insuficientes', 'Completar evaluación.', 4);
  }

  return {
    tree,
    dxs: differentials,
    exams: exams || '<span class="exam-chip clinical">✅ Sin exámenes adicionales</span>',
    urgency
  };
}