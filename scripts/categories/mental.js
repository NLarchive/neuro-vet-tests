import { dxItem, step } from '../shared/diagnosis-helpers.js';

export const mentalCategory = {
  id: 'mental',
  label: '🧠 Estado Mental',
  desc: 'Nivel de conciencia, comportamiento y actividad convulsiva',
  questions: [
    {
      id: 'consciousness',
      text: 'Nivel de Conciencia',
      hint: 'Evalúa la actividad del SARA (Sistema Activador Reticular Ascendente) en tronco encefálico y corteza.',
      method: {
        technique: 'Observar al paciente sin estimulación. Luego aplicar estímulos auditivos (palmada), visuales (movimiento de mano) y táctiles (pellizco suave). Clasificar respuesta.',
        nerves: ['SARA (Tronco Encefálico)', 'Corteza Cerebral'],
        normal: 'Alerta, interactúa con el entorno, responde a estímulos',
        abnormal: 'Deprimido, estuporoso, comatoso o hiperactivo'
      },
      options: [
        { label: 'Alerta / Normal', val: 'normal' },
        { label: 'Deprimido / Letárgico', val: 'deprimido' },
        { label: 'Estuporoso (responde solo a dolor)', val: 'estuporoso' },
        { label: 'Comatoso (sin respuesta)', val: 'comatoso' }
      ]
    },
    {
      id: 'behavior',
      text: 'Cambios de Comportamiento',
      hint: 'Alteraciones conductuales pueden indicar lesión cortical, límbica o metabólica.',
      method: {
        technique: 'Interrogar al propietario sobre cambios recientes: agresividad, desorientación, pérdida de hábitos aprendidos, vocalización excesiva.',
        nerves: ['Corteza Cerebral (Lóbulo frontal/temporal)', 'Sistema Límbico'],
        normal: 'Comportamiento habitual según temperamento de la raza',
        abnormal: 'Desorientación, agresividad atípica, pérdida de hábitos aprendidos, camina sin rumbo'
      },
      options: [
        { label: 'Normal / Sin cambios', val: 'normal' },
        { label: 'Desorientado / Confuso', val: 'desorientado' },
        { label: 'Agresividad atípica', val: 'agresivo' },
        { label: 'Estereotipias / Compulsivo', val: 'compulsivo' }
      ]
    },
    {
      id: 'seizures',
      text: 'Actividad Convulsiva',
      hint: 'Las convulsiones indican actividad eléctrica anormal cortical.',
      method: {
        technique: 'Preguntar al propietario: ¿Ha tenido episodios de sacudidas, pérdida de conciencia, pedaleo, salivación excesiva, micción involuntaria? Frecuencia y duración.',
        nerves: ['Corteza Cerebral'],
        normal: 'Sin historia de convulsiones',
        abnormal: 'Convulsiones focales o generalizadas, cluster (>2 en 24h) o status epilepticus (>5 min)'
      },
      options: [
        { label: 'Sin convulsiones', val: 'normal' },
        { label: 'Focales / parciales', val: 'focal' },
        { label: 'Generalizadas aisladas', val: 'generalizada' },
        { label: 'Cluster o Status Epilepticus', val: 'status' }
      ]
    },
    {
      id: 'head_press',
      text: 'Head Pressing',
      hint: 'Indica lesión prosencefálica, patología hepática o tóxica.',
      method: {
        technique: 'Observar si el animal presiona la cabeza contra la pared u objetos de forma repetitiva e involuntaria.',
        nerves: ['Prosencéfalo', 'Sistema Hepático (encefalopatía)'],
        normal: 'No realiza head pressing',
        abnormal: 'Presiona cabeza contra pared/objetos repetidamente'
      },
      options: [
        { label: 'Ausente', val: 'normal' },
        { label: 'Presente', val: 'presente' }
      ]
    }
  ]
};

export function diagnoseMental(answers) {
  const consciousness = answers.consciousness;
  const behavior = answers.behavior;
  const seizures = answers.seizures;
  const headPressing = answers.head_press;

  let tree = '<div class="dtree"><div class="dtree-title">Árbol de Decisión — Estado Mental</div>';
  let differentials = '';
  let exams = '';
  let urgency = '';

  if (consciousness === 'comatoso') {
    tree += step('!', 'crit', 'Coma', 'Sin respuesta a estímulos. Emergencia neurológica.');
    differentials += dxItem('🔴', 'Lesión tronco encefálico severa', 'Posible trauma, hemorragia, herniación cerebral o intoxicación grave.', 0);
    exams = '<span class="exam-chip external">🧲 RM/TAC Craneal URGENTE</span><span class="exam-chip external">🩸 Hemograma, bioquímica, gases</span>';
    urgency = '<div class="urgency-inline emergency">🚨 EMERGENCIA — Estabilización inmediata y UCI</div>';
  } else if (consciousness === 'estuporoso') {
    tree += step('!', 'crit', 'Estupor', 'Responde solo a estímulos dolorosos. Lesión severa probable.');
    differentials += dxItem('🔴', 'Lesión intracraneal severa', 'Edema cerebral, hemorragia, masa intracraneal o encefalopatía metabólica grave.', 1);

    if (seizures === 'status') {
      differentials += dxItem('🔴', 'Status Epilepticus / Post-ictal', 'El estado puede ser secundario a convulsiones prolongadas.', 1);
    }

    exams = '<span class="exam-chip external">🧲 RM/TAC Craneal</span><span class="exam-chip external">🩸 Panel metabólico completo</span><span class="exam-chip external">💧 Análisis LCR</span>';
    urgency = '<div class="urgency-inline emergency">🚨 URGENTE — Evaluación inmediata</div>';
  } else if (consciousness === 'deprimido') {
    tree += step('1', 'warn', 'Depresión / Letargia', 'Responde a estímulos pero con actividad reducida.');

    if (headPressing === 'presente') {
      tree += step('2', 'crit', 'Head Pressing presente', 'Sugiere lesión prosencefálica o encefalopatía hepática.');
      differentials += dxItem('🟠', 'Encefalopatía hepática', 'Realizar ácidos biliares y amonio. Shunt portosistémico en jóvenes.', 2);
      differentials += dxItem('🟠', 'Lesión prosencefálica', 'Tumor, inflamación o enfermedad metabólica.', 2);
      exams = '<span class="exam-chip external">🩸 Ácidos biliares pre/post prandial</span><span class="exam-chip external">🩸 Amonio sérico</span><span class="exam-chip external">🧲 RM Cerebral</span>';
    } else if (seizures && seizures !== 'normal') {
      tree += step('2', 'warn', 'Convulsiones asociadas', 'La depresión puede ser post-ictal.');

      if (seizures === 'status') {
        differentials += dxItem('🔴', 'Status Epilepticus / Cluster', 'Tratar como emergencia. Diazepam IV, fenobarbital.', 1);
      } else if (seizures === 'generalizada') {
        differentials += dxItem('🟠', 'Epilepsia idiopática o sintomática', 'Descartar causas estructurales y metabólicas. Edad de inicio relevante.', 2);
      } else {
        differentials += dxItem('🟡', 'Convulsiones focales', 'Sugiere lesión cortical focal. Evaluar con RM.', 3);
      }

      exams = '<span class="exam-chip external">🧲 RM Cerebral</span><span class="exam-chip external">🩸 Panel metabólico + tóxicos</span>';
    } else if (behavior === 'desorientado' || behavior === 'compulsivo') {
      tree += step('2', 'warn', 'Alteración conductual', 'Desorientación o comportamiento compulsivo.');
      differentials += dxItem('🟡', 'Disfunción cognitiva (geriátrico)', 'Considerar si > 8 años. Síndrome de disfunción cognitiva canina.', 3);
      differentials += dxItem('🟡', 'Lesión cortical focal', 'Tumor, infarto o encefalitis.', 3);
      exams = '<span class="exam-chip external">🧲 RM Cerebral</span><span class="exam-chip clinical">📋 Cuestionario DISHAAL (disfunción cognitiva)</span>';
    } else {
      differentials += dxItem('🟡', 'Depresión inespecífica', 'Puede ser metabólico, sistémico o neurológico. Recopilar más datos.', 3);
      exams = '<span class="exam-chip external">🩸 Hemograma + Bioquímica</span>';
    }

    urgency = seizures === 'status'
      ? '<div class="urgency-inline emergency">🚨 URGENTE — Status epilepticus</div>'
      : '<div class="urgency-inline soon">⚡ Prioridad — Evaluación prioritaria</div>';
  } else if (consciousness === 'normal') {
    if (seizures === 'status') {
      tree += step('1', 'crit', 'Alerta pero cluster/status', 'Paciente alerta entre episodios pero actividad convulsiva severa.');
      differentials += dxItem('🔴', 'Epilepsia con cluster/status', 'Requiere tratamiento anticonvulsivo agresivo.', 1);
      exams = '<span class="exam-chip external">🧲 RM Cerebral</span><span class="exam-chip external">🩸 Fenobarbital sérico</span>';
      urgency = '<div class="urgency-inline emergency">🚨 URGENTE</div>';
    } else if (seizures === 'generalizada' || seizures === 'focal') {
      tree += step('1', 'warn', 'Alerta con historia de convulsiones', 'Evaluación etiológica indicada.');
      differentials += dxItem('🟡', 'Epilepsia idiopática o sintomática', 'Edad 1-5 años sin otras anomalías: idiopática probable. Fuera de rango: descartar estructural.', 3);
      exams = '<span class="exam-chip external">🧲 RM Cerebral</span><span class="exam-chip external">🩸 Hemograma + Bioquímica + Biliares</span>';
      urgency = '<div class="urgency-inline soon">⚡ Evaluación programada</div>';
    } else if (behavior === 'agresivo') {
      tree += step('1', 'warn', 'Agresividad atípica', 'Descartar rabia, lesión límbica, dolor.');
      differentials += dxItem('🟠', 'Lesión límbica/hipotalámica', 'Tumor, encefalitis. Descartar rabia.', 2);
      exams = '<span class="exam-chip external">🧬 Test de Rabia (si aplica)</span><span class="exam-chip external">🧲 RM Cerebral</span>';
      urgency = '<div class="urgency-inline soon">⚡ Prioridad</div>';
    } else if (headPressing === 'presente') {
      tree += step('1', 'warn', 'Head pressing aislado', 'Signo de encefalopatía.');
      differentials += dxItem('🟠', 'Encefalopatía hepática u otra causa metabólica', 'Ácidos biliares y amonio.', 2);
      exams = '<span class="exam-chip external">🩸 Ácidos biliares + Amonio</span>';
      urgency = '<div class="urgency-inline soon">⚡ Prioridad</div>';
    } else {
      tree += step('✓', 'ok', 'Estado mental normal', 'Sin hallazgos neurológicos en esta categoría.');
      differentials += dxItem('🟢', 'Sin alteración detectada', 'Estado mental dentro de parámetros normales.', 4);
      urgency = '<div class="urgency-inline routine">✅ Normal</div>';
    }
  }

  tree += '</div>';

  if (!differentials) {
    differentials = dxItem('🟢', 'Insuficientes datos', 'Completar evaluación para diagnóstico.', 4);
  }

  return {
    tree,
    dxs: differentials,
    exams: exams || '<span class="exam-chip clinical">📋 Completar las preguntas de esta categoría</span>',
    urgency
  };
}