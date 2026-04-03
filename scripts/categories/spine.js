import { dxItem, step } from '../shared/diagnosis-helpers.js';

export const spineCategory = {
  id: 'spine',
  label: '🦴 Columna Vertebral',
  desc: 'Dolor espinal, rango de movimiento cervical y signos de lesión medular',
  questions: [
    {
      id: 'spinal_pain',
      text: 'Dolor Espinal a la Palpación',
      hint: 'Localiza el segmento afectado. Fundamental para orientar imágenes diagnósticas.',
      method: {
        technique: 'Palpar apófisis espinosas de craneal a caudal aplicando presión moderada. Observar reacción de dolor (vocalización, tensión muscular, girar a morder).',
        nerves: ['Receptores de dolor perióstico', 'Meninges espinales', 'Raíces nerviosas'],
        normal: 'Sin dolor a la palpación en toda la columna',
        abnormal: 'Dolor localizado: cervical (C1-C5), cervicotorácico (C6-T2), toracolumbar (T3-L3), lumbosacro (L4-S3)'
      },
      options: [
        { label: 'Sin dolor', val: 'normal' },
        { label: 'Dolor cervical (C1-C5)', val: 'cervical' },
        { label: 'Dolor cervicotorácico (C6-T2)', val: 'cervicotoracico' },
        { label: 'Dolor toracolumbar (T3-L3)', val: 'toracolumbar' },
        { label: 'Dolor lumbosacro (L4-S3)', val: 'lumbosacro' }
      ]
    },
    {
      id: 'neck_flexion',
      text: 'Rango de Movimiento Cervical',
      hint: 'Evalúa dolor cervical y restricción de movimiento.',
      method: {
        technique: 'Flexionar suavemente el cuello ventral, lateral derecho, lateral izquierdo y extender dorsalmente. Observar resistencia y dolor.',
        nerves: ['Segmentos cervicales C1-C7', 'Discos intervertebrales cervicales', 'Articulaciones facetarias'],
        normal: 'Rango completo sin dolor ni resistencia',
        abnormal: 'Restricción, dolor severo a la flexión ventral (típico de meningitis o disco cervical), rigidez cervical'
      },
      options: [
        { label: 'Normal (ROM completo)', val: 'normal' },
        { label: 'Dolor a la flexión ventral', val: 'dolor_ventral' },
        { label: 'Dolor lateral', val: 'dolor_lateral' },
        { label: 'Rigidez cervical severa', val: 'rigidez' }
      ]
    },
    {
      id: 'schiff',
      text: 'Signo de Schiff-Sherrington',
      hint: 'Hiperextensión de anteriores con parálisis de posteriores indica lesión T3-L3 severa. NO indica irreversibilidad.',
      method: {
        technique: 'Observar si el animal presenta extensión rígida (opistótonos) de miembros anteriores con parálisis de posteriores estando en decúbito lateral.',
        nerves: ['Neuronas internunciales de border cells (T1-L7)', 'Desconexión de inhibición sobre extensores anteriores'],
        normal: 'Ausente',
        abnormal: 'Presente — indica lesión T3-L3 severa pero no determina pronóstico per se'
      },
      options: [
        { label: 'Ausente', val: 'normal' },
        { label: 'Presente', val: 'presente' }
      ]
    },
    {
      id: 'panniculus',
      text: 'Reflejo Panicular (Cutáneo del Tronco)',
      hint: 'Ayuda a localizar el nivel de lesión transversa en T3-L3. Se pierde 1-2 segmentos craneal a la lesión.',
      method: {
        technique: 'Con aguja o pinza, estimular piel paravertebral de caudal a craneal. Observar contracción del músculo cutáneo del tronco. Marcar nivel donde desaparece.',
        nerves: ['Nervios aferentes segmentarios', 'Neurona lateral torácica (C8-T1 — eferente)', 'Músculo cutáneo del tronco'],
        normal: 'Contracción cutánea bilateral desde la base de la cola hasta C8-T1',
        abnormal: 'Pérdida del reflejo a un nivel específico — lesión 1-2 segmentos caudal a ese punto'
      },
      options: [
        { label: 'Normal (presente en toda la extensión)', val: 'normal' },
        { label: 'Pérdida a nivel T-L (anotar nivel)', val: 'perdida_tl' },
        { label: 'Ausente bilateral completo', val: 'ausente' }
      ]
    }
  ]
};

export function diagnoseSpine(answers) {
  const spinalPain = answers.spinal_pain;
  const neckFlexion = answers.neck_flexion;
  const schiffSherrington = answers.schiff;
  const panniculus = answers.panniculus;

  let tree = '<div class="dtree"><div class="dtree-title">Árbol de Decisión — Columna Vertebral</div>';
  let differentials = '';
  let exams = '';
  let urgency = '';

  if (schiffSherrington === 'presente') {
    tree += step('!', 'crit', 'Schiff-Sherrington PRESENTE', 'Lesión severa T3-L3. Hiperextensión anterior + plejia posterior.');
    differentials += dxItem('🔴', 'Lesión medular severa T3-L3', 'Schiff-Sherrington: desconexión de inhibición. Causa: hernia extrusiva, fractura, EMFC. NO indica irreversibilidad per se.', 1);
    exams = '<span class="exam-chip external">🧲 RM Toracolumbar URGENTE</span><span class="exam-chip external">📡 Rx Columna TL</span>';
    urgency = '<div class="urgency-inline emergency">🚨 EMERGENCIA — Evaluación quirúrgica</div>';
  }

  if (spinalPain === 'cervical' || neckFlexion !== 'normal') {
    tree += step('1', neckFlexion === 'rigidez' ? 'crit' : 'warn', 'Dolor/Restricción cervical', `Dolor a palpación: ${spinalPain || 'ND'}. ROM: ${neckFlexion || 'ND'}.`);

    if (neckFlexion === 'rigidez') {
      differentials += dxItem('🔴', 'Patología cervical severa', 'Meningitis, disco cervical extrusivo, subluxación atlanto-axial. Rigidez cervical severa.', 1);
      exams += '<span class="exam-chip external">🧲 RM Cervical</span><span class="exam-chip external">💧 Análisis LCR (meningitis)</span>';
      urgency = urgency || '<div class="urgency-inline emergency">🚨 URGENTE</div>';
    } else if (neckFlexion === 'dolor_ventral') {
      differentials += dxItem('🟠', 'Disco cervical / Meningitis', 'Dolor a flexión ventral: clásico de disco cervical o meningitis. Cuello rígido es signo clásico de meningitis.', 2);
      exams += '<span class="exam-chip external">🧲 RM Cervical</span><span class="exam-chip external">💧 LCR</span>';
      urgency = urgency || '<div class="urgency-inline soon">⚡ Prioridad</div>';
    } else if (neckFlexion === 'dolor_lateral') {
      differentials += dxItem('🟡', 'Síndrome facetario / Raíz nerviosa cervical', 'Dolor lateral sugiere compresión de raíz o artropatía facetaria.', 3);
      exams += '<span class="exam-chip external">📡 Rx Cervical</span><span class="exam-chip external">🧲 RM si persiste</span>';
      urgency = urgency || '<div class="urgency-inline soon">⚡ Programado</div>';
    } else if (spinalPain === 'cervical') {
      differentials += dxItem('🟡', 'Cervicalgia', 'Disco protrusivo (Hansen II), espondilomielopatía cervical (Wobbler), siringomielia.', 3);
      exams += '<span class="exam-chip external">📡 Rx Cervical</span>';
      urgency = urgency || '<div class="urgency-inline soon">⚡ Programado</div>';
    }
  }

  if (spinalPain === 'cervicotoracico') {
    tree += step('2', 'warn', 'Dolor cervicotorácico (C6-T2)', 'Zona del plexo braquial y intumescencia cervicotorácica.');
    differentials += dxItem('🟠', 'Lesión C6-T2', 'Disco, tumor, fractura en zona de intumescencia. Afecta plexo braquial si raíces.', 2);
    exams += '<span class="exam-chip external">🧲 RM C6-T2</span>';
    urgency = urgency || '<div class="urgency-inline soon">⚡ Prioridad</div>';
  }

  if (spinalPain === 'toracolumbar') {
    tree += step('2', 'warn', 'Dolor toracolumbar (T3-L3)', 'Zona más frecuente de hernias discales en condrodistróficos.');
    differentials += dxItem('🟠', 'Hernia disco toracolumbar', 'Hansen I (agudo, condrodistrófico) o Hansen II (crónico, razas grandes). EMFC si hiperagudo sin dolor.', 2);

    if (panniculus === 'perdida_tl') {
      tree += step('3', 'found', 'Panicular perdido a nivel T-L', 'Ayuda a localizar nivel lesión: 1-2 segmentos caudal al corte.');
      differentials += dxItem('🟡', 'Nivel lesión orientado por panicular', 'Realizar imagen centrada en el nivel determinado +/- 2 segmentos.', 3);
    }

    exams += '<span class="exam-chip external">🧲 RM Toracolumbar</span><span class="exam-chip external">📡 Rx Columna TL</span>';
    urgency = urgency || '<div class="urgency-inline soon">⚡ Prioridad</div>';
  }

  if (spinalPain === 'lumbosacro') {
    tree += step('2', 'warn', 'Dolor lumbosacro (L4-S3)', 'Zona de cauda equina. Frecuente en razas grandes y pastor alemán.');
    differentials += dxItem('🟠', 'Estenosis lumbosacra / Cauda equina', 'Estenosis degenerativa LS, disco L7-S1, neoplasia. Dolor a extensión de cola y palpación LS.', 2);
    exams += '<span class="exam-chip external">🧲 RM Lumbosacra</span><span class="exam-chip external">📡 Rx LS (extensión/flexión)</span>';
    urgency = urgency || '<div class="urgency-inline soon">⚡ Prioridad</div>';
  }

  if (panniculus === 'ausente') {
    tree += step('!', 'crit', 'Panicular ausente bilateral completo', 'Desconexión completa. Lesión severa bilateral o daño en neurona eferente C8-T1.');
    differentials += dxItem('🔴', 'Lesión medular bilateral severa', 'O lesión en la vía lateral torácica (C8-T1).', 1);
    urgency = urgency || '<div class="urgency-inline emergency">🚨 URGENTE</div>';
  }

  if (!differentials) {
    if (spinalPain === 'normal' && (!neckFlexion || neckFlexion === 'normal') && schiffSherrington !== 'presente') {
      tree += step('✓', 'ok', 'Columna sin hallazgos patológicos', 'Sin dolor espinal ni signos de lesión medular.');
      differentials = dxItem('🟢', 'Columna vertebral normal', 'Sin alteraciones palpables ni signos de mielopatía.', 4);
      urgency = '<div class="urgency-inline routine">✅ Normal</div>';
    } else {
      differentials = dxItem('🟢', 'Datos insuficientes', 'Completar evaluación.', 4);
      urgency = '<div class="urgency-inline routine">📅 Completar datos</div>';
    }
  }

  tree += '</div>';

  return {
    tree,
    dxs: differentials,
    exams: exams || '<span class="exam-chip clinical">✅ Sin exámenes adicionales</span>',
    urgency
  };
}