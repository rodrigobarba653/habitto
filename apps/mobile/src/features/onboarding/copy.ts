export const signupCopy = {
  reviewing: {
    title: 'Tu información se está revisando…',
    body: 'Sumsub está verificando tu identidad. Esto puede tomar unos minutos. Te avisaremos cuando haya un resultado.',
  },
  approved: {
    title: '¡Identidad verificada!',
    body: 'Tu cuenta quedó aprobada. Ahora elige cómo quieres empezar en Habitto.',
  },
  rejected: {
    title: 'No pudimos verificar tu identidad',
    body: 'Revisa que tu documento sea claro, vigente y coincida con tus datos.',
    reasons: ['Imagen de baja calidad', 'Documento vencido', 'Datos no coinciden'],
  },
  additional: {
    title: 'Necesitamos información adicional',
    body: 'Completa lo que te pedimos para continuar con la verificación.',
  },
};

export const mockDomicilios = [
  { id: '1', name: 'Residencial Los Pinos', address: 'Av. Reforma 123, CDMX' },
  { id: '2', name: 'Condominio Parque Sur', address: 'Insurgentes Sur 890, CDMX' },
  { id: '3', name: 'Torres del Valle', address: 'Av. Universidad 45, CDMX' },
];

export const mockInvites = [
  {
    id: '1',
    domicilio: 'Residencial Los Pinos',
    role: 'council_member' as const,
    roleLabel: 'Comité',
    from: 'Ana López',
  },
  {
    id: '2',
    domicilio: 'Torres del Valle',
    role: 'administrator' as const,
    roleLabel: 'Administrador',
    from: 'Carlos Ruiz',
  },
];
