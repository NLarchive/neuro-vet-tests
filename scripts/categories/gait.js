import { dxItem, step } from '../shared/diagnosis-helpers.js';

export const gaitCategory = {
  id: 'gait',
  label: '🚶 Marcha y Postura',
  desc: 'Evaluación de locomoción, tipo de ataxia, postura de cabeza y circling',
  questions: [
    {
      id: 'ambulatory',
      text: 'Capacidad Ambulatoria',
      hint: 'Determina si el paciente es capaz de caminar. Base de toda la evaluación locomotora.',
      method: {
        technique: 'Observar al paciente caminando en línea recta, con giros, en superficie no resbaladiza. Si no camina, evaluar si mantiene estación.',
        nerves: ['Vías motoras descendentes', 'Cerebelo', 'Corteza motora', 'Médula espinal'],
        normal: 'Marcha coordinada, soporta peso en las cuatro extremidades',
        abnormal: 'No ambulatorio, postrado, paresia/plejia'
      },
      options: [
        { label: 'Ambulatorio normal', val: 'normal' },
        { label: 'Ambulatorio con déficit (paraparesia)', val: 'paresia' },
        { label: 'No ambulatorio (soporta peso con asistencia)', val: 'no_amb_soporte' },
        { label: 'No ambulatorio / Postrado (plejia)', val: 'postrado' }
      ]
    },
    {
      id: 'ataxia_type',
      text: 'Tipo de Ataxia',
      hint: 'Diferenciar cerebelosa (hipermetría), vestibular (caídas) o propioceptiva (arrastre).',
      method: {
        technique: 'Observar patrón de marcha. Cerebelosa: pasos exagerados (hipermetría), temblor intencional. Vestibular: inclinación, caída hacia un lado. Propioceptiva: arrastre de nudillos, cruce de extremidades.',
        nerves: ['Cerebelo (Cerebelosa)', 'N. VIII / Núcleos vestibulares (Vestibular)', 'Cordones dorsales / Médula (Propioceptiva)'],
        normal: 'Sin ataxia — marcha coordinada',
        abnormal: 'Hipermetría, caídas laterales, arrastre de nudillos'
      },
      options: [
        { label: 'Sin ataxia', val: 'normal' },
        { label: 'Propioceptiva (arrastre, cruce de patas)', val: 'propioceptiva' },
        { label: 'Cerebelosa (hipermetría, temblor intencional)', val: 'cerebelosa' },
        { label: 'Vestibular (caída lateral, inclinación)', val: 'vestibular' }
      ]
    },
    {
      id: 'head_tilt',
      text: 'Inclinación de Cabeza (Head Tilt)',
      hint: 'Signo cardinal de disfunción vestibular. Inclinación hacia lado de lesión periférica.',
      method: {
        technique: 'Observar posición de cabeza en reposo. Inclinación sostenida indica lesión vestibular ipsilateral (periférica) o contralateral paradójica (central).',
        nerves: ['N. Vestibulococlear (VIII)', 'Núcleos Vestibulares'],
        normal: 'Cabeza en posición neutra',
        abnormal: 'Inclinación sostenida hacia un lado'
      },
      options: [
        { label: 'Ausente (Normal)', val: 'normal' },
        { label: 'Presente — leve', val: 'leve' },
        { label: 'Presente — marcado', val: 'marcado' }
      ]
    },
    {
      id: 'circling',
      text: 'Circling (Marcha en Círculos)',
      hint: 'Circling estrecho sugiere lesión vestibular. Circling amplio sugiere lesión prosencefálica.',
      method: {
        technique: 'Observar si el animal camina en círculos de forma compulsiva. Medir el radio y la dirección.',
        nerves: ['Prosencéfalo (círculos amplios)', 'Vestibular (círculos estrechos)'],
        normal: 'No presenta circling',
        abnormal: 'Círculos estrechos (vestibular) o amplios (cortical) ipsilaterales a la lesión'
      },
      options: [
        { label: 'Ausente', val: 'normal' },
        { label: 'Círculos estrechos (vestibular)', val: 'estrecho' },
        { label: 'Círculos amplios (prosencefálico)', val: 'amplio' }
      ]
    }
  ]
};

export function diagnoseGait(answers) {
  const ambulatory = answers.ambulatory;
  const ataxiaType = answers.ataxia_type;
  const headTilt = answers.head_tilt;
  const circling = answers.circling;

  let tree = '<div class="dtree"><div class="dtree-title">Árbol de Decisión — Marcha y Postura</div>';
  let differentials = '';
  let exams = '';
  let urgency = '';

  if (ambulatory === 'postrado') {
    tree += step('!', 'crit', 'No ambulatorio / Plejia', 'Evaluar dolor profundo en posteriores. Pronóstico dependiente del dolor profundo.');
    differentials += dxItem('🔴', 'Mielopatía severa / Plejia', 'Hernia discal extrusiva (Hansen I), fractura vertebral, mielopatía embólica fibrocartilaginosa (EMFC).', 1);
    exams = '<span class="exam-chip external">🧲 RM Columna URGENTE</span><span class="exam-chip external">📡 Rx Columna</span>';
    urgency = '<div class="urgency-inline emergency">🚨 URGENTE — Evaluar cirugía</div>';
  } else if (ambulatory === 'no_amb_soporte') {
    tree += step('1', 'crit', 'No ambulatorio con soporte', 'Paresia severa. Puede mantener postura con asistencia.');
    differentials += dxItem('🔴', 'Mielopatía moderada-severa', 'Hernia discal, EMFC, espondilomielopatía. Evaluar localización con reflejos.', 1);
    exams = '<span class="exam-chip external">🧲 RM Columna</span><span class="exam-chip external">📡 Rx Columna / Mielografía</span>';
    urgency = '<div class="urgency-inline emergency">🚨 Evaluación urgente</div>';
  } else if (ambulatory === 'paresia') {
    tree += step('1', 'warn', 'Ambulatorio con déficit', 'Paresia leve a moderada.');

    if (ataxiaType === 'vestibular') {
      tree += step('2', 'warn', 'Ataxia vestibular', 'Caída lateral, inclinación. Evaluar con nervios craneales.');

      if (headTilt === 'marcado' || headTilt === 'leve') {
        tree += step('3', 'found', 'Head tilt presente', 'Confirma disfunción vestibular.');
      }

      if (circling === 'estrecho') {
        differentials += dxItem('🟠', 'Síndrome Vestibular', 'Periférico (otitis, idiopático) vs Central (tumor, encefalitis). Diferencial por nistagmo y déficits.', 2);
      } else {
        differentials += dxItem('🟡', 'Síndrome Vestibular leve', 'Vestibular idiopático geriátrico probable si > 8 años onset agudo.', 3);
      }

      exams = '<span class="exam-chip external">📡 Rx/TAC Bulas timpánicas</span><span class="exam-chip clinical">👁️ Evaluar Nervios Craneales</span>';
      urgency = '<div class="urgency-inline soon">⚡ Prioridad</div>';
    } else if (ataxiaType === 'cerebelosa') {
      tree += step('2', 'warn', 'Ataxia cerebelosa', 'Hipermetría, temblor intencional, base de sustentación amplia.');
      differentials += dxItem('🟠', 'Enfermedad cerebelosa', 'Cerebelitis inmunomediada, hipoplasia cerebelosa (jóvenes), abiotrofia (razas), tumor.', 2);
      exams = '<span class="exam-chip external">🧲 RM Fosa posterior</span><span class="exam-chip external">💧 Análisis LCR</span>';
      urgency = '<div class="urgency-inline soon">⚡ Prioridad</div>';
    } else if (ataxiaType === 'propioceptiva') {
      tree += step('2', 'warn', 'Ataxia propioceptiva', 'Arrastre, cruce de patas. Origen medular.');
      differentials += dxItem('🟡', 'Mielopatía compresiva o degenerativa', 'Disco intervertebral protrusivo (Hansen II), espondilomielopatía cervical (Wobbler), mielopatía degenerativa.', 3);
      exams = '<span class="exam-chip external">🧲 RM Columna</span><span class="exam-chip external">📡 Rx / Mielografía</span>';
      urgency = '<div class="urgency-inline soon">⚡ Evaluación programada</div>';
    } else {
      differentials += dxItem('🟡', 'Paresia ambulatoria inespecífica', 'Clasificar tipo de ataxia para orientar diagnóstico. Evaluar reflejos espinales.', 3);
      exams = '<span class="exam-chip clinical">🦵 Completar reflejos espinales</span>';
      urgency = '<div class="urgency-inline soon">⚡ Requiere más datos</div>';
    }
  } else if (circling === 'amplio') {
    tree += step('1', 'warn', 'Circling amplio sin paresia manifiesta', 'Lesión prosencefálica.');
    differentials += dxItem('🟡', 'Lesión cortical/prosencefálica', 'Tumor, infarto, encefalitis cortical.', 3);
    exams = '<span class="exam-chip external">🧲 RM Cerebral</span>';
    urgency = '<div class="urgency-inline soon">⚡ Programado</div>';
  } else if (headTilt === 'leve' || headTilt === 'marcado') {
    tree += step('1', 'warn', 'Head tilt sin déficit ambulatorio', 'Vestibular leve/compensado.');
    differentials += dxItem('🟡', 'Vestibular compensado / idiopático residual', 'Si geriátrico con onset agudo y mejoría en días: idiopático.', 3);
    exams = '<span class="exam-chip clinical">👁️ Evaluar nervios craneales VIII</span>';
    urgency = '<div class="urgency-inline routine">📅 Rutina</div>';
  } else {
    tree += step('✓', 'ok', 'Marcha normal', 'Sin déficits locomotores detectados.');
    differentials = dxItem('🟢', 'Sin alteración', 'Marcha y postura dentro de parámetros normales.', 4);
    urgency = '<div class="urgency-inline routine">✅ Normal</div>';
  }

  tree += '</div>';

  return {
    tree,
    dxs: differentials,
    exams: exams || '<span class="exam-chip clinical">✅ Sin exámenes adicionales</span>',
    urgency
  };
}