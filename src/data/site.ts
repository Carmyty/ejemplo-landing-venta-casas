export const site = {
  name: 'Aurea',
  legalName: 'Aurea Residencial',
  tagline: 'Arquitectura residencial contemporánea',
  description:
    'Aurea Residencial presenta una colección de espacios diseñados para habitar con calma, luz y precisión. Arquitectura contemporánea para una vida mejor.',
  url: 'https://aurea.demo',
  email: 'hola@aurea.demo',
  phoneDisplay: '+52 55 1234 5678',
  city: 'Ciudad de México',
  whatsapp: {
    phone: '525512345678',
    defaultMessage:
      'Hola, me interesa conocer las residencias de Aurea. ¿Podrían darme más información?',
  },
} as const

export const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Propiedades', href: '/propiedades' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Contacto', href: '/contacto' },
] as const

export const headerNavLinks = navLinks.filter((link) => link.href !== '/')

export const brandSpaces = [
  {
    id: 'sala',
    index: '01',
    title: 'Sala',
    description:
      'Volúmenes serenos y luz natural que recorre el espacio a lo largo del día. Un lugar pensado para permanecer.',
    image: {
      src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80',
      alt: 'Sala contemporánea con mobiliario de líneas limpias y luz natural',
      width: 1920,
      height: 1280,
    },
  },
  {
    id: 'cocina',
    index: '02',
    title: 'Cocina',
    description:
      'Una cocina integrada, precisa y silenciosa. Materiales nobles que acompañan el ritmo cotidiano de la casa.',
    image: {
      src: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80',
      alt: 'Cocina de diseño contemporáneo con isla de piedra y acabados claros',
      width: 1920,
      height: 1280,
    },
  },
  {
    id: 'recamara',
    index: '03',
    title: 'Recámara',
    description:
      'Quietud, proporción y textura. Espacios de descanso que privilegian la calma sobre el exceso.',
    image: {
      src: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80',
      alt: 'Recámara principal con ropa de cama neutra y arquitectura minimalista',
      width: 1920,
      height: 1280,
    },
  },
  {
    id: 'bano',
    index: '04',
    title: 'Baño',
    description:
      'Piedra, agua y luz. Un ritual cotidiano elevado por materiales honestos y una espacialidad contenida.',
    image: {
      src: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80',
      alt: 'Baño de mármol con lavabo independiente y luz suave',
      width: 1920,
      height: 1280,
    },
  },
  {
    id: 'exterior',
    index: '05',
    title: 'Exterior',
    description:
      'El umbral entre interior y paisaje. Terrazas, agua y vegetación como una extensión natural de la vivienda.',
    image: {
      src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80',
      alt: 'Fachada contemporánea con alberca y jardín geométrico',
      width: 1920,
      height: 1280,
    },
  },
] as const

export const homeHeroImage = {
  src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
  alt: 'Residencia contemporánea con alberca, volúmenes blancos y vegetación madura',
  width: 2400,
  height: 1600,
}

export const manifestoImage = {
  src: 'https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&q=80',
  alt: 'Detalle arquitectónico de una fachada residencial contemporánea al atardecer',
  width: 1600,
  height: 2000,
}

export const aboutHeroImage = {
  src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80',
  alt: 'Interior de doble altura con escalera escultórica y luz cenital',
  width: 1920,
  height: 1280,
}

export const contactImage = {
  src: 'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&q=80',
  alt: 'Fachada de residencia contemporánea al atardecer con iluminación cálida',
  width: 1600,
  height: 2000,
}
