export const PROGNOSIS_MAP = {
  'Lesión tronco encefálico severa': 'Muy grave. Mortalidad alta sin estabilización en UCI. Depende de causa (trauma, hemorragia).',
  'Lesión intracraneal severa': 'Grave a reservado. Depende de causa y respuesta al tratamiento en primeras 24-48h.',
  'Status Epilepticus / Post-ictal': 'Reservado. El status prolongado produce daño neuronal irreversible si no se trata en <30 min.',
  'Status Epilepticus / Cluster': 'Reservado. Controlable con anticonvulsivos IV, pero recurrencia alta. Tratamiento crónico necesario.',
  'Epilepsia con cluster/status': 'Reservado. 60-80% logran control aceptable con fenobarbital ± bromuro de potasio. Seguimiento de por vida.',
  'Epilepsia idiopática o sintomática': 'Idiopática: bueno en 70-80% con medicación. Sintomática: depende de la causa subyacente.',
  'Convulsiones focales': 'Reservado a guarded. Sugiere lesión cortical focal; pronóstico según etiología y respuesta a imagen.',
  'Encefalopatía hepática': 'Shunt portosistémico (jóvenes): bueno tras cirugía. Insuficiencia hepática crónica: reservado a grave.',
  'Lesión prosencefálica': 'Reservado. Tumor: grave. Encefalitis/inflamatorio: bueno a reservado con inmunosupresión.',
  'Disfunción cognitiva (geriátrico)': 'Sin cura; progresivo. Manejo con selegilina/dieta: enlentece progresión. Calidad de vida manejable.',
  'Lesión cortical focal': 'Reservado a guarded según etiología. Vascular: posible mejora. Tumoral: reservado.',
  'Depresión inespecífica': 'Sin pronóstico establecido hasta diagnóstico definitivo. Reservar evaluación.',
  'Lesión límbica/hipotalámica': 'Reservado a grave. Tumores hipotalámicos tienen mal pronóstico; encefalitis: variable con tratamiento.',
  'Encefalopatía hepática u otra causa metabólica': 'Variable: reversible si causa metabólica corregible (hiperamonemia, hipoglucemia).',
  'Síndrome Vestibular Central': 'Reservado a grave. Inflamatorio: bueno con inmunosupresión. Tumor: reservado. Vascular: variable.',
  'Herniación transtentorial': 'Muy grave. Alta mortalidad. Requiere descompresión neuroquirúrgica urgente.',
  'Otitis media/interna': 'Bueno a reservado. Tratamiento antibiótico largo plazo (6-8 sem) ± bulla osteotomy. Recurrencia posible.',
  'Síndrome vestibular periférico': 'Bueno. Idiopático geriátrico: resolución espontánea en 2-4 semanas. Hipotiroidismo: excelente con tiroxina.',
  'Parálisis del N. Facial idiopática': 'Bueno. 70-80% resuelven espontáneamente en 1-3 meses. Protección ocular mientras persista.',
  'Polirradiculoneuritis / Botulismo': 'Bueno con soporte intensivo. Resolución en 3-8 semanas generalmente. No hay secuelas permanentes.',
  'Lesión bilateral del N. Oculomotor / Herniación': 'Muy grave. Midriasis fija bilateral = herniación transtentorial. Alta mortalidad.',
  'Síndrome de Horner vs Lesión III parcial': 'Horner idiopático: bueno (resolución espontánea 50%). Compresivo: depende del tratamiento de la causa.',
  'Ceguera cortical': 'Reservado. Causa vascular: recuperación parcial posible. Tumoral: grave. Inflamatoria: variable.',
  'Déficit visual unilateral': 'Variable según causa. Retiniano: potencialmente permanente. Cortical: posible recuperación.',
  'Síndrome de Horner bilateral': 'Reservado. Evaluar columna cervical/torácica craneal. Pronóstico según causa.',
  'Disfunción faríngea': 'Reservado. Riesgo real de neumonía por aspiración. Requiere manejo nutricional activo.',
  'Megaesófago / Disfunción vagal': 'Reservado a grave. Neumonía aspirativa es causa frecuente de mortalidad. Adquirido: variable.',
  'Neuropatía del Trigémino (LMN)': 'Idiopática: bueno. Resolución en 3-6 semanas. Miositis masticatoria: bueno con inmunosupresión.',
  'Pares craneales normales': '',
  'Mielopatía severa / Plejia': 'Con dolor profundo presente y cirugía <24h: 80-95% recuperación. Ausente >24h: muy grave, <5%.',
  'Mielopatía moderada-severa': 'Reservado. Cirugía temprana en no ambulatorio con DP presente: 70-85% de recuperación locomotora.',
  'Síndrome Vestibular': 'Periférico: bueno. Central (tumor/inflamatorio): reservado a grave según causa.',
  'Síndrome Vestibular leve': 'Muy bueno. Idiopático geriátrico resuelve en 2-4 semanas con soporte. Sin secuelas.',
  'Enfermedad cerebelosa': 'Cerebelitis inmunomediada: bueno con inmunosupresores. Abiotrofia: progresivo, sin tratamiento.',
  'Mielopatía compresiva o degenerativa': 'Reservado a bueno. Hansen II con cirugía: 80-90%. Mielopatía degenerativa: progresivo, sin cura.',
  'Paresia ambulatoria inespecífica': 'Sin pronóstico hasta localización y diagnóstico definitivo. Requiere imagen.',
  'Lesión cortical/prosencefálica': 'Reservado según etiología. Infarto: posible recuperación parcial. Tumor: reservado a grave.',
  'Vestibular compensado / idiopático residual': 'Excelente. Compensación completa esperada en semanas. Sin secuelas funcionales.',
  'Lesión neurológica grave (C6-T2 o C1-C5)': 'Grave. Si dolor profundo ausente: pronóstico muy reservado. Intervención quirúrgica urgente.',
  'Lesión LMN / Plexo Braquial': 'Reservado. Avulsión completa: mal pronóstico (permanente). Neurapraxia/axonotmesis: bueno a largo plazo.',
  'Neuropatía periférica parcial': 'Reservado a bueno según extensión del daño. EMG a las 3-4 semanas para pronóstico específico.',
  'Lesión de Nervio Radial': 'Reservado. Trauma directo con neurapraxia: 50-70% recuperan en 1-3 meses. Avulsión: permanente.',
  'Lesión UMN (Medular C1-C5)': 'Reservado. Compresivo con cirugía precoz: bueno. Mielopatía degenerativa: progresivo.',
  'Problema Ortopédico': 'Bueno a muy bueno con tratamiento ortopédico adecuado (manejo del dolor, cirugía si indica).',
  'Probable ortopédico primario': 'Bueno a muy bueno con tratamiento adecuado.',
  'Neuropatía periférica selectiva': 'Reservado pendiente de diagnóstico definitivo por EMG.',
  'Déficit propioceptivo leve/inicial': 'Bueno con tratamiento precoz. Monitorizar progresión. Cirugía si hay progresión rápida.',
  'Sin alteración neurológica': '',
  'Mielopatía severa — Pérdida de dolor profundo': 'Grave. Cirugía en <24h: 50-60% recuperación. Entre 24-48h: 30-40%. >48h: <5-10%. Urgencia quirúrgica.',
  'Mielopatía T3-L3 (UMN en posteriores)': 'Grado III ambulatorio: bueno con/sin cirugía. Grado IV no ambulatorio + DP presente y cirugía <24h: 80-90%.',
  'Lesión L4-S3 / Neuronas Motoras Inferiores': 'Reservado. Recuperación más lenta que UMN (axones deben regenerar). 60-70% con tratamiento precoz.',
  'Síndrome de Cauda Equina': 'Bueno a reservado. Cirugía descompresiva temprana ofrece buenos resultados. Incontinencia puede persistir.',
  'Vejiga UMN (espástica)': 'Mejora con recuperación medular. Manejo activo (cateterismo/expresión 3-4x/día) hasta recuperación.',
  'Síndrome de Cauda Equina leve': 'Bueno. Descompresión quirúrgica ofrece excelente pronóstico. Conservador solo en leves sin déficit.',
  'Polirradiculoneuritis / Coonhound paralysis': 'Muy bueno con cuidados de soporte. Resolución en 3-8 semanas. No deja secuelas permanentes típicamente.',
  'Mielopatía leve / incipiente': 'Bueno. Tratamiento conservador 4-6 semanas o cirugía. Monitorizar: un 20% progresan a grado mayor.',
  'Miembros posteriores normales': '',
  'Lesión medular severa T3-L3': 'Grave si sin dolor profundo. Con DP presente y cirugía precoz: 50-90% recuperación según grado.',
  'Patología cervical severa': 'Reservado. Disco cervical extrusivo con cirugía precoz: bueno. Meningitis: bueno con tratamiento.',
  'Disco cervical / Meningitis': 'Disco: bueno con cirugía en <24-48h. Meningitis MUA: bueno a reservado con inmunosupresión.',
  'Síndrome facetario / Raíz nerviosa cervical': 'Bueno. Excelente respuesta a analgesia ± AINES ± fisioterapia. Cirugía si refractario.',
  'Cervicalgia': 'Bueno a muy bueno. 80% responden a manejo conservador (reposo, AINES, gabapentinoides).',
  'Lesión C6-T2': 'Reservado. Decisión quirúrgica urgente si hay déficit neurológico en plexo braquial o médula.',
  'Hernia disco toracolumbar': 'Grado III con cirugía <24h: 80-90%. Grado IV+DP presente <24h: 50-80%. Grado V: <50% tras >48h.',
  'Nivel lesión orientado por panicular': 'Pronóstico funcional al grado neurológico. Localización con panicular mejora precisión quirúrgica.',
  'Lesión medular bilateral severa': 'Grave. Pronóstico muy reservado. Evaluación neurológica completa urgente.',
  'Columna vertebral normal': '',
  'Datos insuficientes': '',
  'Sin alteración detectada': '',
  'Sin alteración': '',
  'Insuficientes datos': ''
};

export function buildMissingHTML(category, answers) {
  const missingQuestions = category.questions.filter((question) => !answers[question.id]);
  if (!missingQuestions.length) {
    return '';
  }

  return `
    <div class="missing-section">
      <div class="miss-title">⚠️ Datos Faltantes (${missingQuestions.length}/${category.questions.length})</div>
      <p style="font-size:0.8rem;color:var(--muted);margin-bottom:8px">Completa estos tests para mayor precisión diagnóstica:</p>
      ${missingQuestions
        .map(
          (question) => `
            <div class="miss-item">
              <span class="miss-icon">❓</span>
              <div class="miss-body"><strong>${question.text}</strong><span>${question.hint}</span></div>
            </div>
          `
        )
        .join('')}
    </div>
  `;
}

export function normalizeDxName(name) {
  return name
    .replace(/\s+\((Derecho|Izquierdo|Bilateral|Derecha|Izquierda|Pupila mayor Der|Pupila mayor Izq)\)$/u, '')
    .replace(/\s+\((Der|Izq|Bi)\)$/u, '');
}

export function getDxPrognosis(name, prognosis) {
  if (prognosis !== undefined) {
    return prognosis;
  }

  return PROGNOSIS_MAP[name] || PROGNOSIS_MAP[normalizeDxName(name)] || '';
}

export function dxItem(icon, name, desc, priority, prognosis) {
  const prognosticText = getDxPrognosis(name, prognosis);
  const prognosisHtml = prognosticText
    ? `<div class="i-prognosis"><span class="prog-label">Pronóstico:</span> ${prognosticText}</div>`
    : '';

  return `<li class="priority-${priority}"><span class="i-icon">${icon}</span><div><span class="i-name">${name}</span><span class="i-desc">${desc}</span>${prognosisHtml}</div></li>`;
}

export function step(number, className, title, detail) {
  return `<div class="dtree-step ${className}"><div class="step-num">${number}</div><div class="step-body"><strong>${title}</strong><span>${detail}</span></div></div>`;
}