export interface NormativeSnippet {
  id: string;
  category: 'residuos' | 'ambiental' | 'institucional';
  title: string;
  source: string;
  content: string;
  responsibleEntity: string;
  tags: string[];
}

export const normativeDatabase: NormativeSnippet[] = [
  {
    id: 'L1',
    category: 'residuos',
    title: 'Manejo de Residuos Sólidos Municipales',
    source: 'D.L. 1278 - Ley de Gestión Integral de Residuos Sólidos',
    content: 'Las municipalidades provinciales son responsables por la gestión de los residuos sólidos de origen domiciliario, especial y similares en todo el ámbito de su jurisdicción.',
    responsibleEntity: 'Municipalidad Provincial de Huancayo (MPH)',
    tags: ['recolección', 'municipalidad', 'gestión', 'basura']
  },
  {
    id: 'L2',
    category: 'ambiental',
    title: 'Estándares de Calidad Ambiental (ECA)',
    source: 'D.S. 003-2017-MINAM',
    content: 'Establece los niveles máximos de concentración de contaminantes en el aire, incluyendo gases derivados de la descomposición de residuos orgánicos como el Metano y H2S.',
    responsibleEntity: 'OEFA / MINAM',
    tags: ['gases', 'aire', 'contaminación', 'metano']
  },
  {
    id: 'L3',
    category: 'institucional',
    title: 'Funciones de la Gerencia de Servicios Públicos',
    source: 'ROF - Municipalidad Provincial de Huancayo',
    content: 'Dirigir, supervisar y evaluar los servicios de limpieza pública, recolección y transporte de residuos sólidos en el distrito de Huancayo.',
    responsibleEntity: 'Gerencia de Servicios Públicos - MPH',
    tags: ['limpieza', 'recolección', 'gerencia', 'huancayo']
  },
  {
    id: 'L4',
    category: 'residuos',
    title: 'Infracciones por Acumulación de Residuos',
    source: 'Ordenanza Municipal N° 565-MPH',
    content: 'Prohíbe el arrojo de residuos sólidos en la vía pública o puntos críticos no autorizados, estableciendo multas según el nivel de riesgo sanitario.',
    responsibleEntity: 'Policía Municipal / Fiscalización - MPH',
    tags: ['multas', 'infracción', 'acumulación', 'vía pública']
  },
  {
    id: 'L5',
    category: 'institucional',
    title: 'Supervisión de Botaderos y Rellenos',
    source: 'Competencias OEFA - Resolución N° 001-2020-OEFA',
    content: 'El OEFA es responsable de fiscalizar que las municipalidades cumplan con la disposición final adecuada en rellenos sanitarios y la clausura de botaderos informales.',
    responsibleEntity: 'Organismo de Evaluación y Fiscalización Ambiental (OEFA)',
    tags: ['fiscalización', 'relleno sanitario', 'botadero', 'control']
  },
  {
    id: 'L6',
    category: 'ambiental',
    title: 'Política Nacional de Residuos Sólidos',
    source: 'MINAM - Eje Estratégico Perú Limpio',
    content: 'Define los lineamientos para la promoción de la segregación en la fuente y el aprovechamiento de residuos orgánicos e inorgánicos a nivel nacional.',
    responsibleEntity: 'Ministerio del Ambiente (MINAM)',
    tags: ['segregación', 'RECICLA', 'política', 'nacional']
  },
  {
    id: 'L7',
    category: 'institucional',
    title: 'Vigilancia Sanitaria de Puntos Críticos',
    source: 'Protocolo DIRESA - Salud Ambiental',
    content: 'Evaluación de riesgos epidemiológicos causados por vectores (moscas, roedores) en zonas con acumulación de basura acumulada por más de 48 horas.',
    responsibleEntity: 'DIRESA Junín / Salud Ambiental',
    tags: ['salud', 'vectores', 'riesgo', 'enfermedades']
  },
  {
    id: 'L8',
    category: 'residuos',
    title: 'Operación de Empresas Prestadoras (EPS-RS)',
    source: 'Reglamento de la Ley de Gestión de Residuos',
    content: 'Las empresas privadas contratadas deben cumplir con altos estándares de seguridad y trazabilidad en el transporte de residuos peligrosos y no peligrosos.',
    responsibleEntity: 'EPS-RS / Tercerización Municipal',
    tags: ['tercerización', 'transporte', 'empresa', 'recolector']
  }
];
