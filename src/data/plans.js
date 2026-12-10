// Planes de soporte: contenido fijo del front (decisión que tome el Día 1, no viven en la BD, solo es para la landing).
export const ANNUAL_DISCOUNT = 0.2

export const PLANS = [
  {
    id: 'basico',
    name: 'Básico',
    description: 'Para equipos pequeños que empiezan a ordenar su soporte.',
    monthlyPrice: 0,
    featured: false,
    cta: 'Empezar gratis',
    features: [
      { text: 'Hasta 5 usuarios', included: true },
      { text: 'Tickets ilimitados', included: true },
      { text: 'Categorías y prioridades', included: true },
      { text: 'Asignación a técnicos', included: false },
      { text: 'Soporte prioritario', included: false },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Para áreas de TI que necesitan priorizar y asignar.',
    monthlyPrice: 499,
    featured: true,
    cta: 'Probar Pro',
    features: [
      { text: 'Hasta 50 usuarios', included: true },
      { text: 'Tickets ilimitados', included: true },
      { text: 'Categorías y prioridades', included: true },
      { text: 'Asignación a técnicos', included: true },
      { text: 'Soporte prioritario', included: false },
    ],
  },
  {
    id: 'empresarial',
    name: 'Empresarial',
    description: 'Para organizaciones con varias sedes y SLA.',
    monthlyPrice: 1299,
    featured: false,
    cta: 'Contactar ventas',
    features: [
      { text: 'Usuarios ilimitados', included: true },
      { text: 'Tickets ilimitados', included: true },
      { text: 'Categorías y prioridades', included: true },
      { text: 'Asignación a técnicos', included: true },
      { text: 'Soporte prioritario 24/7', included: true },
    ],
  },
]
