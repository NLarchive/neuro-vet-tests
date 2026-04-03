import { dxItem, step } from '../shared/diagnosis-helpers.js';

export const cranialCategory = {
  id: 'cranial',
  label: '👁️ Nervios Craneales',
  desc: 'Evaluación de pares craneales: visión, pupilas, movimiento ocular, facial y deglución',
  questions: [
    {
      id: 'menace',
      text: 'Respuesta de Amenaza (Menace Response)',
      hint: 'Evalúa nervio óptico (II), corteza visual y nervio facial (VII).',
      method: {
        technique: 'Hacer un gesto amenazante con la mano hacia cada ojo por separado, sin generar corriente de aire ni tocar al animal. Cubrir el ojo contralateral.',
        nerves: ['N. Óptico (II — vía aferente)', 'Corteza Visual (Occipital)', 'N. Facial (VII — vía eferente parpadeo)'],
        normal: 'Parpadeo inmediato en ambos ojos',
        abnormal: 'Ausencia unilateral (lesión retina, óptico, corteza, facial) o bilateral (ceguera cortical, sedación)'
      },
      options: [
        { label: 'Normal bilateral', val: 'normal' },
        { label: 'Ausente (Derecho)', val: 'ausente_der' },
        { label: 'Ausente (Izquierdo)', val: 'ausente_izq' },
        { label: 'Ausente bilateral', val: 'bilateral' }
      ]
    },
    {
      id: 'pupil',
      text: 'Reflejo Pupilar (PLR)',
      hint: 'Evalúa nervio óptico (II) y oculomotor (III). Indirecto evalúa quiasma.',
      method: {
        technique: 'En habitación con poca luz, iluminar cada ojo con linterna. Observar contracción directa (mismo ojo) e indirecta (ojo contralateral).',
        nerves: ['N. Óptico (II — aferente)', 'N. Oculomotor (III — eferente, parasimpático)', 'Quiasma Óptico'],
        normal: 'Miosis rápida directa y consensual en ambos ojos',
        abnormal: 'Midriasis fija (III), anisocoria, ausencia de reflejo consensual'
      },
      options: [
        { label: 'Normal bilateral', val: 'normal' },
        { label: 'Anisocoria - Pupila mayor Der', val: 'aniso_der' },
        { label: 'Anisocoria - Pupila mayor Izq', val: 'aniso_izq' },
        { label: 'Midriasis fija Der', val: 'midriasis_der' },
        { label: 'Midriasis fija Izq', val: 'midriasis_izq' },
        { label: 'Midriasis fija bilateral', val: 'midriasis' },
        { label: 'Miosis bilateral patológica', val: 'miosis' }
      ]
    },
    {
      id: 'strabismus',
      text: 'Posición Ocular / Estrabismo',
      hint: 'Evalúa nervios III, IV y VI. Estrabismo ventrolateral sugiere lesión vestibular.',
      method: {
        technique: 'Observar posición de ambos ojos en reposo y al mover la cabeza. Buscar estrabismo posicional o fijo.',
        nerves: ['N. Oculomotor (III)', 'N. Troclear (IV)', 'N. Abducens (VI)', 'N. Vestibulococlear (VIII)'],
        normal: 'Ojos alineados, movimiento conjugado normal',
        abnormal: 'Estrabismo ventrolateral (vestibular), estrabismo dorsomedial (IV), estrabismo medial (VI)'
      },
      options: [
        { label: 'Normal', val: 'normal' },
        { label: 'Estrabismo ventrolateral', val: 'ventrolateral' },
        { label: 'Otro estrabismo fijo', val: 'otro' }
      ]
    },
    {
      id: 'nystagmus',
      text: 'Nistagmo',
      hint: 'Nistagmo patológico indica disfunción vestibular central o periférica.',
      method: {
        technique: 'Observar ojos en reposo y al cambiar posición de cabeza. Clasificar dirección (horizontal, vertical, rotatorio) y si es posicional.',
        nerves: ['N. Vestibulococlear (VIII)', 'Núcleos Vestibulares (Tronco)', 'Cerebelo (Flóculo)'],
        normal: 'Sin nistagmo espontáneo. Reflejo oculocefálico fisiológico presente al girar cabeza',
        abnormal: 'Nistagmo espontáneo, posicional o direccional cambiante'
      },
      options: [
        { label: 'Ausente (Normal)', val: 'normal' },
        { label: 'Horizontal / Rotatorio (Periférico)', val: 'periferico' },
        { label: 'Vertical / Direccional cambiante (Central)', val: 'central' }
      ]
    },
    {
      id: 'facial_sym',
      text: 'Simetría Facial',
      hint: 'Evalúa nervio facial (VII). Asimetría indica lesión LMN del facial.',
      method: {
        technique: 'Observar simetría de orejas, párpados, labios. Estimular reflejo palpebral (tocar canto medial y lateral).',
        nerves: ['N. Facial (VII — Motor)', 'N. Trigémino (V — aferente palpebral)'],
        normal: 'Simetría facial completa, reflejo palpebral presente bilateral',
        abnormal: 'Caída de labio, oreja, incapacidad de parpadeo unilateral'
      },
      options: [
        { label: 'Simétrico / Normal', val: 'normal' },
        { label: 'Parálisis facial (Derecho)', val: 'paralisis_der' },
        { label: 'Parálisis facial (Izquierdo)', val: 'paralisis_izq' },
        { label: 'Parálisis facial bilateral', val: 'bi_paralisis' }
      ]
    },
    {
      id: 'jaw_tone',
      text: 'Tono Mandibular y Sensibilidad Facial',
      hint: 'Evalúa rama motora y sensitiva del trigémino (V).',
      method: {
        technique: 'Palpar tono maseteros. Estimular mucosa nasal con objeto fino. Evaluar si puede cerrar mandíbula contra resistencia.',
        nerves: ['N. Trigémino (V — Rama motora V3 y sensitiva V1/V2/V3)'],
        normal: 'Tono mandibular adecuado, sensibilidad facial presente',
        abnormal: 'Mandíbula caída (LMN V motor), atrofia maseteros, ausencia sensibilidad facial'
      },
      options: [
        { label: 'Normal', val: 'normal' },
        { label: 'Mandíbula caída / Atrofia maseteros', val: 'dropped' },
        { label: 'Ausencia sensibilidad facial', val: 'sin_sensibilidad' }
      ]
    },
    {
      id: 'swallow',
      text: 'Deglución y Reflejo Nauseoso',
      hint: 'Evalúa nervios glosofaríngeo (IX) y vago (X).',
      method: {
        technique: 'Observar capacidad de deglución. Estimular faringe con espátula para reflejo nauseoso. Evaluar voz/ladrido.',
        nerves: ['N. Glosofaríngeo (IX)', 'N. Vago (X)', 'N. Hipogloso (XII — lengua)'],
        normal: 'Deglución normal, reflejo nauseoso presente, lengua simétrica y móvil',
        abnormal: 'Disfagia, regurgitación, cambio de voz, lengua desviada/atrofiada'
      },
      options: [
        { label: 'Normal', val: 'normal' },
        { label: 'Disfagia / Reflejo nauseoso disminuido', val: 'disfagia' },
        { label: 'Megaesófago / Regurgitación', val: 'megaeso' }
      ]
    }
  ]
};

export function diagnoseCranial(answers) {
  const menace = answers.menace;
  const pupil = answers.pupil;
  const strabismus = answers.strabismus;
  const nystagmus = answers.nystagmus;
  const facialSymmetry = answers.facial_sym;
  const jawTone = answers.jaw_tone;
  const swallow = answers.swallow;

  let tree = '<div class="dtree"><div class="dtree-title">Árbol de Decisión — Nervios Craneales</div>';
  let differentials = '';
  let exams = '';
  let urgency = '';

  const vestibularSigns = (nystagmus && nystagmus !== 'normal') || strabismus === 'ventrolateral';
  const facialSigns = facialSymmetry && facialSymmetry !== 'normal';
  const bulbarSigns = (swallow && swallow !== 'normal') || (jawTone && jawTone !== 'normal');

  if (nystagmus === 'central') {
    tree += step('!', 'crit', 'Nistagmo vertical/direccional cambiante', 'Altamente sugestivo de lesión vestibular CENTRAL (tronco/cerebelo).');
    differentials += dxItem('🔴', 'Síndrome Vestibular Central', 'Lesión en tronco encefálico o cerebelo. Tumor, infarto, encefalitis, granuloma.', 1);

    if (pupil && (pupil.includes('midriasis') || pupil.includes('aniso'))) {
      differentials += dxItem('🔴', 'Herniación transtentorial', 'Anisocoria + signos centrales = posible herniación. Emergencia.', 0);
    }

    exams = '<span class="exam-chip external">🧲 RM Cerebral URGENTE</span><span class="exam-chip external">💧 Análisis LCR</span>';
    urgency = '<div class="urgency-inline emergency">🚨 URGENTE — Lesión central</div>';
  } else if (nystagmus === 'periferico' || strabismus === 'ventrolateral') {
    tree += step('1', 'warn', 'Signos vestibulares periféricos', 'Nistagmo horizontal/rotatorio ± estrabismo ventrolateral.');

    if (facialSigns) {
      tree += step('2', 'warn', 'Parálisis facial asociada', 'N. VII discurre junto a VIII en canal facial. Lesión conjunta frecuente.');
      const side = facialSymmetry.includes('_der') ? ' (Derecho)' : facialSymmetry.includes('_izq') ? ' (Izquierdo)' : '';
      differentials += dxItem('🟠', `Otitis media/interna${side}`, 'Causa más frecuente de vestibular periférico + facial en perros. Evaluar oído.', 2);
    } else {
      differentials += dxItem('🟡', 'Síndrome vestibular periférico', 'Otitis interna, vestibular idiopático (geriátrico), o hipotiroidismo.', 3);
    }

    exams = '<span class="exam-chip external">📡 Radiografía de bulas timpánicas / TAC</span><span class="exam-chip external">🩸 TSH / T4 libre</span><span class="exam-chip clinical">🔍 Otoscopia profunda</span>';
    urgency = '<div class="urgency-inline soon">⚡ Evaluación prioritaria</div>';
  } else if (facialSigns && !vestibularSigns) {
    tree += step('1', 'warn', 'Parálisis facial sin vestibular', 'Lesión aislada del N. VII.');
    const side = facialSymmetry.includes('_der') ? ' (Derecho)' : facialSymmetry.includes('_izq') ? ' (Izquierdo)' : '';
    differentials += dxItem('🟡', `Parálisis del N. Facial idiopática${side}`, 'Descartar otitis, hipotiroidismo, tumor.', 3);

    if (facialSymmetry === 'bi_paralisis') {
      differentials += dxItem('🟠', 'Polirradiculoneuritis / Botulismo', 'Parálisis bilateral sugiere proceso difuso.', 2);
    }

    exams = '<span class="exam-chip external">🩸 TSH/T4 libre</span><span class="exam-chip external">📡 Rx/TAC bulas</span>';
    urgency = '<div class="urgency-inline soon">⚡ Prioridad</div>';
  }

  if (pupil === 'midriasis') {
    tree += step('!', 'crit', 'Midriasis fija bilateral', 'Pérdida función parasimpática del III bilateral.');
    differentials += dxItem('🔴', 'Lesión bilateral del N. Oculomotor / Herniación', 'Emergencia si acompañada de alteración de conciencia.', 0);
    exams += '<span class="exam-chip external">🧲 RM/TAC URGENTE</span>';
    urgency = '<div class="urgency-inline emergency">🚨 EMERGENCIA</div>';
  } else if (pupil && (pupil.includes('midriasis_der') || pupil.includes('midriasis_izq'))) {
    const side = pupil.includes('_der') ? ' (Derecho)' : ' (Izquierdo)';
    tree += step('1', 'crit', `Midriasis fija${side}`, 'Lesión del N. Oculomotor ipsilateral.');
    differentials += dxItem('🔴', `Lesión del N. Oculomotor${side}`, 'Herniación uncal u otra lesión traumática/compresiva del mesencéfalo.', 1);
    exams += '<span class="exam-chip external">🧲 RM Cerebral URGENTE</span>';
    urgency = '<div class="urgency-inline emergency">🚨 EMERGENCIA</div>';
  } else if (pupil && pupil.includes('aniso')) {
    const side = pupil.includes('_der') ? ' (Pupila mayor Der)' : ' (Pupila mayor Izq)';
    tree += step('2', 'warn', `Anisocoria${side}`, 'Evaluar: ¿pupila grande o pequeña es la anormal?');
    differentials += dxItem('🟠', `Síndrome de Horner vs Lesión III parcial${side}`, 'Miosis ipsilateral (Horner: simpático) vs Midriasis ipsilateral (III: parasimpático).', 2);
    exams += '<span class="exam-chip clinical">💊 Test farmacológico (fenilefrina 10%)</span>';
  } else if (pupil === 'miosis') {
    differentials += dxItem('🟡', 'Síndrome de Horner bilateral', 'Raro. Evaluar cadena simpática cervical/torácica.', 3);
  }

  if (menace === 'bilateral' && pupil === 'normal') {
    differentials += dxItem('🟠', 'Ceguera cortical', 'PLR normal + menace ausente bilateral = lesión corteza occipital.', 2);
    exams += '<span class="exam-chip external">🧲 RM Cerebral</span>';
  } else if (menace && (menace.includes('ausente_der') || menace.includes('ausente_izq'))) {
    const side = menace.includes('_der') ? ' (Derecho)' : ' (Izquierdo)';
    differentials += dxItem('🟡', `Déficit visual unilateral${side}`, 'Lesión retina/óptico ipsilateral o corteza contralateral.', 3);
    exams += '<span class="exam-chip clinical">👁️ Fondo de ojo / Oftalmoscopia</span>';
  }

  if (bulbarSigns) {
    tree += step('3', 'warn', 'Signos bulbares', 'Disfagia y/o mandíbula caída. Pares IX, X, XII o V motor.');

    if (swallow === 'megaeso') {
      differentials += dxItem('🟠', 'Megaesófago / Disfunción vagal', 'Riesgo de neumonía por aspiración. Evaluar causa neuromuscular (miastenia gravis).', 2);
      exams += '<span class="exam-chip external">📡 Rx Tórax (megaesófago)</span><span class="exam-chip external">🩸 Ac. Anti-AchR (miastenia)</span>';
    } else if (swallow === 'disfagia') {
      differentials += dxItem('🟡', 'Disfunción faríngea', 'Parálisis laríngea, disfunción IX-X. Evaluar la vía aérea.', 3);
    }

    if (jawTone === 'dropped') {
      differentials += dxItem('🟠', 'Neuropatía del Trigémino (LMN)', 'Mandíbula caída bilateral: miositis masticatoria vs neuropatía trigeminal idiopática.', 2);
      exams += '<span class="exam-chip external">🩸 Ac. Anti-fibra 2M (miositis masticatoria)</span>';
    }

    urgency = urgency || '<div class="urgency-inline soon">⚡ Prioridad</div>';
  }

  if (!differentials) {
    tree += step('✓', 'ok', 'Nervios craneales normales', 'Sin alteraciones detectadas.');
    differentials = dxItem('🟢', 'Pares craneales normales', 'No se detectan déficits en esta evaluación.', 4);
    urgency = '<div class="urgency-inline routine">✅ Normal</div>';
  }

  tree += '</div>';

  return {
    tree,
    dxs: differentials,
    exams: exams || '<span class="exam-chip clinical">✅ Sin exámenes adicionales indicados</span>',
    urgency
  };
}