import type { Property } from '@/types/property'

export const horizonte: Property = {
  id: 'horizonte',
  slug: 'residence-horizonte',
  name: 'Residence Horizonte',
  tagline: 'Una casa abierta al paisaje, con terrazas que alargan el día.',
  description:
    'Horizonte ocupa 185 m² en un gesto horizontal. Grandes vanos, terrazas profundas y una relación continua con el jardín definen una vivienda pensada para mirar hacia afuera.',
  longDescription:
    'Horizonte se despliega en una sola planta principal, con un nivel inferior discreto para servicio y estacionamiento. La casa no compite con el paisaje: lo enmarca. Ventanales de piso a techo recorren la fachada poniente; las terrazas funcionan como habitaciones exteriores. La cocina se abre al comedor y al jardín en un mismo plano. Tres recámaras —incluida una suite con vestidor— conservan privacidad hacia el oriente. Los materiales, claros y táctiles, reflejan la luz del atardecer. Es una residencia para quienes quieren vivir hacia el horizonte, no de espaldas a él.',
  price: 'Desde $6.4 MDP',
  constructionArea: 185,
  bedrooms: 3,
  bathrooms: 3,
  parkingSpaces: 2,
  index: '03',
  status: 'available',
  location: {
    city: 'Ciudad de México',
    neighborhood: 'Jardines del Pedregal',
    region: 'Ciudad de México',
  },
  heroImage: {
    src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80',
    alt: 'Residence Horizonte — residencia de un nivel con terrazas y vegetación',
    width: 2400,
    height: 1600,
  },
  introImage: {
    src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80',
    alt: 'Estar de Residence Horizonte abierto al jardín',
    width: 1600,
    height: 2000,
  },
  gallery: [
    {
      src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80',
      alt: 'Estar de Residence Horizonte con ventanales al jardín',
      width: 1600,
      height: 1067,
    },
    {
      src: 'https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&q=80',
      alt: 'Cocina clara de Residence Horizonte',
      width: 1200,
      height: 1500,
    },
    {
      src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80',
      alt: 'Recámara de Residence Horizonte',
      width: 1600,
      height: 1067,
    },
    {
      src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80',
      alt: 'Baño de Residence Horizonte con tina independiente',
      width: 1200,
      height: 1500,
    },
    {
      src: 'https://images.unsplash.com/photo-1600047509117-3cb1e12e3684?auto=format&fit=crop&q=80',
      alt: 'Terraza de Residence Horizonte al atardecer',
      width: 1600,
      height: 1067,
    },
    {
      src: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&q=80',
      alt: 'Fachada de Residence Horizonte entre vegetación',
      width: 1600,
      height: 1067,
    },
  ],
  features: [
    {
      id: 'parking',
      label: 'Estacionamiento privado',
      description: 'Dos cajones en semisótano con acceso independiente.',
      icon: 'parking',
    },
    {
      id: 'kitchen',
      label: 'Cocina abierta',
      description: 'Continuidad visual hacia el comedor y el jardín.',
      icon: 'kitchen',
    },
    {
      id: 'suite',
      label: 'Suite principal',
      description: 'Orientada al oriente, con vestidor y baño en suite.',
      icon: 'suite',
    },
    {
      id: 'terrace',
      label: 'Terrazas profundas',
      description: 'Habitaciones exteriores que alargan el atardecer.',
      icon: 'terrace',
    },
    {
      id: 'garden',
      label: 'Jardín perimetral',
      description: 'Vegetación nativa y un eje de agua lineal.',
      icon: 'garden',
    },
    {
      id: 'climate',
      label: 'Clima controlado',
      description: 'Sombreado pasivo y ventilación cruzada en todos los recintos.',
      icon: 'climate',
    },
  ],
  seo: {
    title: 'Residence Horizonte',
    description:
      'Residence Horizonte: 185 m², 3 recámaras y terrazas abiertas al paisaje. Arquitectura contemporánea en Jardines del Pedregal.',
  },
}
