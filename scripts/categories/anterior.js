import { dxItem, step } from '../shared/diagnosis-helpers.js';

export const anteriorCategory = {
  id: 'anterior',
  label: '🦾 Miembros Anteriores',
  desc: 'Propiocepción, reflejos y sensibilidad en patas delanteras (C6-T2)',
  questions: [
    {
      id: 'knuckling_ant',
      text: 'Knuckling Test — Propiocepción',
      hint: 'Evalúa la propiocepción general y vía ascendente.',
      method: {
        technique: 'Doblar la pata con el dorso apoyado en el suelo. El paciente debe devolverla a la posición normal de inmediato.',
        nerves: ['Nervios aferentes y eferentes locales', 'Médula espinal', 'Corteza sensitiva'],
        normal: 'Corrige en < 1 segundo',
        abnormal: 'Retraso o incapacidad de corrección'
      },
      options: [
        { label: 'Normal (Bilateral)', val: 'normal' },
        { label: 'Déficit (Derecha)', val: 'deficit_der' },
        { label: 'Déficit (Izquierda)', val: 'deficit_izq' },
        { label: 'Déficit (Bilateral)', val: 'deficit_bi' }
      ]
    },
    {
      id: 'postural_ant',
      text: 'Reacciones Posturales — Anteriores (Hopping / Placing)',
      hint: 'Complementa el knuckling para confirmar déficit sutil o duda técnica.',
      method: {
        technique: 'Evaluar hopping lateral y/o placing visual/táctil en cada miembro torácico por separado, con buen soporte del tórax.',
        nerves: ['Vías propioceptivas ascendentes', 'Corteza contralateral', 'Tronco encefálico', 'Médula cervical'],
        normal: 'Corrección y apoyo inmediatos, simétricos',
        abnormal: 'Inicio lento, mala colocación o ausencia unilateral/bilateral'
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
      id: 'deep_pain_ant',
      text: 'Dolor Profundo — Miembros anteriores',
      hint: 'Evalúa vías nociceptivas profundas. Ausencia indica daño severo.',
      method: {
        technique: 'Aplicar presión fuerte con pinza hemostática en la base del lecho ungueal o falange.',
        nerves: ['Tracto espinotalámico'],
        normal: 'Reacción consciente (intento de morder, vocalización, mirar)',
        abnormal: 'Solo retira la pata (reflejo) sin reacción consciente, o ninguna respuesta'
      },
      options: [
        { label: 'Presente (Bilateral)', val: 'normal' },
        { label: 'Ausente (Derecho)', val: 'ausente_der' },
        { label: 'Ausente (Izquierdo)', val: 'ausente_izq' },
        { label: 'Ausente bilateral', val: 'ausente_bi' }
      ]
    },
    {
      id: 'withdrawal_ant',
      text: 'Reflejo de Retirada (Flexor)',
      hint: 'Evalúa la integridad del arco reflejo espinal C6-T2.',
      method: {
        technique: 'Pellizcar la membrana interdigital. El animal debe flexionar todas las articulaciones del miembro.',
        nerves: ['Nervio Musculocutáneo', 'Mediano', 'Cubital', 'Radial', 'Axilar'],
        normal: 'Flexión rápida y completa',
        abnormal: 'Ausente, débil o exagerada'
      },
      options: [
        { label: 'Normal (Bilateral)', val: 'normal' },
        { label: 'Ausente/Débil (Derecho)', val: 'ausente_der' },
        { label: 'Ausente/Débil (Izquierdo)', val: 'ausente_izq' },
        { label: 'Ausente/Débil (Bilateral)', val: 'ausente_bi' },
        { label: 'Exagerado (Derecho)', val: 'hiper_der' },
        { label: 'Exagerado (Izquierdo)', val: 'hiper_izq' },
        { label: 'Exagerado (Bilateral)', val: 'hiper_bi' }
      ]
    },
    {
      id: 'tone_ant',
      text: 'Tono Muscular — Miembros anteriores',
      hint: 'Registrar solo el tono. La extensión se valora por separado.',
      method: {
        technique: 'Palpar masa muscular y valorar la resistencia al movimiento pasivo del hombro, codo y carpo.',
        nerves: ['Evaluación general LMN vs UMN'],
        normal: 'Resistencia moderada y simétrica',
        abnormal: 'Flacidez/hipotonía (LMN) o rigidez/hipertonía (UMN)'
      },
      options: [
        { label: 'Normal (Bilateral)', val: 'normal' },
        { label: 'Flácido (Derecho)', val: 'flacido_der' },
        { label: 'Flácido (Izquierdo)', val: 'flacido_izq' },
        { label: 'Flácido bilateral', val: 'flacido_bi' },
        { label: 'Rígido (Derecho)', val: 'rigido_der' },
        { label: 'Rígido (Izquierdo)', val: 'rigido_izq' },
        { label: 'Rígido bilateral', val: 'rigido_bi' }
      ]
    },
    {
      id: 'extension_ant',
      text: 'Extensión de Miembro / Carpo',
      hint: 'Separado del tono para identificar mejor lesión del nervio radial o déficit motor focal.',
      method: {
        technique: 'Valorar si el miembro puede extender hombro, codo y carpo y sostener apoyo normal o dorsal.',
        nerves: ['N. Radial', 'Extensores de codo/carpus/dedos', 'Vías motoras descendentes'],
        normal: 'Extensión normal y sostenida en ambos miembros',
        abnormal: 'No extiende o colapsa al apoyo, unilateral o bilateral'
      },
      options: [
        { label: 'Normal (Bilateral)', val: 'normal' },
        { label: 'No extiende (Derecho)', val: 'no_extiende_der' },
        { label: 'No extiende (Izquierdo)', val: 'no_extiende_izq' },
        { label: 'No extiende bilateral', val: 'no_extiende_bi' }
      ]
    },
    {
      id: 'pain_manipulation',
      text: 'Dolor a Manipulación Articular / RX Alterado',
      hint: 'Registrar localización anatómica del dolor para diferenciar cojera ortopédica de déficit neurológico.',
      method: {
        technique: 'Manipular hombro, codo, carpo. Realizar extensión y flexión forzada.',
        nerves: ['Cápsula articular', 'Receptores de dolor local'],
        normal: 'Rango de movimiento sin dolor',
        abnormal: 'Dolor agudo, crepitación'
      },
      options: [
        { label: 'Sin dolor articular', val: 'normal' },
        { label: 'Dolor en hombro (Derecho)', val: 'hombro_der' },
        { label: 'Dolor en hombro (Izquierdo)', val: 'hombro_izq' },
        { label: 'Dolor en codo (Derecho)', val: 'codo_der' },
        { label: 'Dolor en codo (Izquierdo)', val: 'codo_izq' },
        { label: 'Dolor en carpo (Derecho)', val: 'carpo_der' },
        { label: 'Dolor en carpo (Izquierdo)', val: 'carpo_izq' },
        { label: 'Dolor articular bilateral', val: 'ortopedico_bi' }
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

function lateralitySuffix(value) {
  if (!value) {
    return '';
  }

  if (value.includes('_der')) {
    return ' (Derecho)';
  }

  if (value.includes('_izq')) {
    return ' (Izquierdo)';
  }

  if (value.includes('_bi')) {
    return ' (Bilateral)';
  }

  return '';
}

function getAnteriorJointLocation(value) {
  const locations = {
    hombro_der: 'hombro derecho',
    hombro_izq: 'hombro izquierdo',
    codo_der: 'codo derecho',
    codo_izq: 'codo izquierdo',
    carpo_der: 'carpo derecho',
    carpo_izq: 'carpo izquierdo',
    ortopedico_bi: 'múltiples articulaciones o ambos miembros'
  };

  return locations[value] || 'articulación del miembro anterior';
}

function getAnteriorOrthopedicExams(value) {
  if (!value || value === 'normal') {
    return '';
  }

  if (value.includes('hombro')) {
    return '<span class="exam-chip external">📡 Rx Hombro</span><span class="exam-chip clinical">🦴 Pruebas ortopédicas de hombro</span>';
  }

  if (value.includes('codo')) {
    return '<span class="exam-chip external">📡 Rx Codo</span><span class="exam-chip clinical">🦴 Evaluar displasia/incongruencia</span>';
  }

  if (value.includes('carpo')) {
    return '<span class="exam-chip external">📡 Rx Carpo</span><span class="exam-chip clinical">🦴 Estabilidad ligamentaria</span>';
  }

  return '<span class="exam-chip external">📡 Radiografías comparativas de miembro anterior</span><span class="exam-chip clinical">🦴 Examen ortopédico completo</span>';
}

export function diagnoseAnterior(answers) {
  const knuckling = answers.knuckling_ant;
  const postural = answers.postural_ant;
  const deepPain = answers.deep_pain_ant;
  const withdrawal = answers.withdrawal_ant;
  const tone = answers.tone_ant;
  const extension = answers.extension_ant;
  const painManipulation = answers.pain_manipulation;

  const hasKnucklingDeficit = knuckling && knuckling.includes('deficit');
  const hasPosturalDeficit = postural && !postural.includes('normal');
  const hasProprioceptiveDeficit = hasKnucklingDeficit || hasPosturalDeficit;

  let tree = '<div class="dtree"><div class="dtree-title">Árbol de Decisión — Miembros Anteriores (C6-T2)</div>';
  let differentials = '';
  let exams = '';
  let urgency = '';

  if (hasProprioceptiveDeficit) {
    tree += step('!', 'crit', 'Déficit postural / propioceptivo', `Knuckling: ${knuckling || 'ND'} · Reacciones posturales: ${postural || 'ND'}.`);

    if (deepPain && deepPain.includes('ausente')) {
      tree += step('1', 'crit', `Dolor profundo AUSENTE${lateralitySuffix(deepPain)}`, '🔴 LESIÓN NEUROLÓGICA GRAVE');
      differentials += dxItem('🔴', appendLaterality('Lesión neurológica grave (C6-T2 o C1-C5)', deepPain), 'Médula o plexo braquial con pérdida de nocicepción profunda. Pronóstico reservado a malo.', 0);
      exams = '<span class="exam-chip external">🧲 RM Cervical/Cervicotorácica URGENTE</span><span class="exam-chip external">📡 Rx Columna Cervical</span>';
      urgency = '<div class="urgency-inline emergency">🚨 EMERGENCIA</div>';
    } else if (deepPain && deepPain.includes('normal')) {
      tree += step('1', 'ok', 'Dolor profundo PRESENTE', 'Continuar algoritmo...');

      if (withdrawal && withdrawal.includes('ausente')) {
        tree += step('2', 'warn', 'Retirada ausente/débil', 'Sospecha de daño nervioso periférico (LMN).');

        if (tone && tone.includes('flacido')) {
          tree += step('3A', 'found', 'Tono FLÁCIDO', '🔵 LMN / Plexo Braquial');
          differentials += dxItem('🔵', appendLaterality('Lesión LMN / Plexo Braquial', tone || withdrawal), 'Daño en nervios periféricos C6-T2. Avulsión de plexo, neuropatía. Pata flácida sin retirada.', 2);
          exams = '<span class="exam-chip external">⚡ Electromiografía (EMG)</span><span class="exam-chip external">🧲 RM Plexo</span>';
        } else {
          differentials += dxItem('🟠', 'Neuropatía periférica parcial', 'Daño parcial de nervios. Evaluar nervios específicos.', 2);
          exams = '<span class="exam-chip external">⚡ EMG + Velocidad de conducción</span>';
        }

        urgency = '<div class="urgency-inline soon">⚡ Prioridad</div>';
      } else if (extension && extension.includes('no_extiende')) {
        tree += step('2', 'found', `Extensión deficiente${lateralitySuffix(extension)}`, 'Compatible con lesión del nervio radial o déficit motor focal.');
        differentials += dxItem('🟣', appendLaterality('Lesión de Nervio Radial', extension), 'Incapacidad para extender carpo/codo con dolor profundo preservado y retirada no abolida.', 2);
        exams = '<span class="exam-chip external">⚡ EMG</span><span class="exam-chip external">📡 Rx Húmero/Codo/Carpo</span><span class="exam-chip clinical">📋 Valorar apoyo dorsal y extensión activa</span>';
        urgency = '<div class="urgency-inline soon">⚡ Prioridad</div>';
      } else if (withdrawal && (withdrawal.includes('normal') || withdrawal.includes('hiper'))) {
        tree += step('2', 'ok', `Reflejos conservados${withdrawal.includes('hiper') ? ' / hiperactivos' : ''}`, 'Continuar...');

        if ((tone && tone.includes('rigido')) || (withdrawal && withdrawal.includes('hiper'))) {
          tree += step('4', 'found', 'Tono RÍGIDO / Reflejos exagerados', '🟠 UMN — Lesión medular craneal.');
          differentials += dxItem('🟠', 'Lesión UMN (Medular C1-C5)', 'Problema superior afecta modulación de reflejos. Evaluar segmento C1-C5 si 4 miembros afectados.', 2);
          exams = '<span class="exam-chip external">🧲 RM Cervical</span>';
          urgency = '<div class="urgency-inline soon">⚡ Prioridad</div>';
        } else if (painManipulation && painManipulation !== 'normal') {
          tree += step('5', 'found', 'Dolor Ortopédico', '🟡 Causa ortopédica inhibe corrección.');
          differentials += dxItem('🟡', 'Problema Ortopédico', `Dolor focal en ${getAnteriorJointLocation(painManipulation)}. El dolor puede empeorar la corrección sin ser la lesión neurológica primaria.`, 3);
          exams = getAnteriorOrthopedicExams(painManipulation);
          urgency = '<div class="urgency-inline routine">📅 Programar</div>';
        } else if ((!tone || tone === 'normal') && (!extension || extension === 'normal')) {
          tree += step('6', 'found', 'Motor casi conservado', 'Déficit postural/propioceptivo leve o incipiente.');
          differentials += dxItem('🟢', 'Déficit propioceptivo leve/inicial', 'Alteración sutil compatible con mielopatía cervical/cervicotorácica temprana o neuropatía leve.', 4);
          exams = '<span class="exam-chip clinical">📋 Repetir examen neurológico</span><span class="exam-chip external">🧲 RM cervical/cervicotorácica si progresa</span>';
          urgency = '<div class="urgency-inline routine">📅 Monitorizar</div>';
        }
      }
    }
  } else if (knuckling && knuckling.includes('normal') && (!postural || postural.includes('normal'))) {
    if (painManipulation && painManipulation !== 'normal') {
      tree += step('1', 'warn', 'Neurológico conservado + dolor articular focal', `El dolor se localiza en ${getAnteriorJointLocation(painManipulation)}.`);
      differentials += dxItem('🟡', 'Probable ortopédico primario', `Claudicación de origen articular/óseo focal en ${getAnteriorJointLocation(painManipulation)} sin déficit neurológico primario.`, 3);
      exams = getAnteriorOrthopedicExams(painManipulation);
      urgency = '<div class="urgency-inline routine">📅 Programado</div>';
    } else if (withdrawal && withdrawal.includes('ausente') && tone && tone.includes('flacido')) {
      tree += step('1', 'warn', 'Propiocepción normal pero LMN focal', 'Retirada ausente/débil con flacidez: neuropatía periférica selectiva posible.');
      differentials += dxItem('🟡', 'Neuropatía periférica selectiva', 'Daño parcial nervioso que respeta propiocepción. Raro. Evaluar con EMG.', 3);
      exams = '<span class="exam-chip external">⚡ EMG</span>';
      urgency = '<div class="urgency-inline soon">⚡ Programar</div>';
    } else if (extension && extension.includes('no_extiende')) {
      tree += step('1', 'warn', 'Déficit extensor aislado', 'Compatible con lesión radial incluso sin gran déficit propioceptivo.');
      differentials += dxItem('🟣', appendLaterality('Lesión de Nervio Radial', extension), 'Déficit extensor focal con resto del examen relativamente conservado.', 2);
      exams = '<span class="exam-chip external">⚡ EMG</span><span class="exam-chip external">📡 Rx Húmero/Codo/Carpo</span>';
      urgency = '<div class="urgency-inline soon">⚡ Programar</div>';
    } else {
      tree += step('✓', 'ok', 'Propiocepción Normal', 'Sin déficit severo detectado.');
      differentials += dxItem('🟢', 'Sin alteración neurológica', 'Miembros anteriores dentro de parámetros normales.', 4);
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
    exams: `${exams || '<span class="exam-chip clinical">✅ Sin exámenes adicionales</span>'}<span class="exam-chip clinical">🦵 Evaluar Miembros Posteriores para descartar multifocal</span>`,
    urgency
  };
}