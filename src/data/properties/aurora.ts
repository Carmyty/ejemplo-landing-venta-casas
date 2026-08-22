import type { Property } from '@/types/property'

export const aurora: Property = {
  id: 'aurora',
  slug: 'residence-aurora',
  name: 'Residence Aurora',
  tagline: 'Luz, proporción y una calma que se habita todos los días.',
  description:
    'Una residencia de 135 m² donde la luz recorre cada recinto con precisión. Volúmenes serenos, materiales honestos y una espacialidad pensada para el ritmo contemporáneo.',
  longDescription:
    'Aurora nace de una idea sencilla: que una casa pueda ser al mismo tiempo contenida y generosa. Los 135 metros de construcción se organizan alrededor de un eje de luz que conecta la cocina, la estancia y el jardín interior. La paleta —piedra clara, madera envejecida y metal silencioso— acompaña el paso del día sin imponer una narrativa. Cada recámara conserva privacidad sin aislarse del conjunto. Es una vivienda para quienes valoran la exactitud de una proporción, no el tamaño de un gesto.',
  price: 'Desde $4.9 MDP',
  constructionArea: 135,
  bedrooms: 3,
  bathrooms: 2.5,
  parkingSpaces: 2,
  index: '01',
  status: 'available',
  location: {
    city: 'Ciudad de México',
    neighborhood: 'Lomas del Pedregal',
    region: 'Ciudad de México',
  },
  heroImage: {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80',
    alt: 'Residence Aurora — fachada contemporánea con alberca y jardín lineal',
    width: 2400,
    height: 1600,
  },
  introImage: {
    src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80',
    alt: 'Estancia de Residence Aurora con mobiliario bajo y gran ventanal',
    width: 1600,
    height: 2000,
  },
  gallery: [
    {
      src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80',
      alt: 'Sala de Residence Aurora con luz natural y paleta cálida',
      width: 1600,
      height: 1067,
    },
    {
      src: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80',
      alt: 'Cocina integrada de Residence Aurora',
      width: 1200,
      height: 1500,
    },
    {
      src: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80',
      alt: 'Recámara principal de Residence Aurora',
      width: 1600,
      height: 1067,
    },
    {
      src: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80',
      alt: 'Baño principal con piedra clara',
      width: 1200,
      height: 1500,
    },
    {
      src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80',
      alt: 'Detalle de cocina y comedor de Residence Aurora',
      width: 1600,
      height: 1067,
    },
    {
      src: 'https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&q=80',
      alt: 'Fachada lateral de Residence Aurora al atardecer',
      width: 1600,
      height: 1067,
    },
  ],
  features: [
    {
      id: 'parking',
      label: 'Estacionamiento privado',
      description: 'Dos cajones cubiertos con acceso controlado.',
      icon: 'parking',
    },
    {
      id: 'kitchen',
      label: 'Cocina integrada',
      description: 'Isla de piedra y almacenamiento de piso a techo.',
      icon: 'kitchen',
    },
    {
      id: 'suite',
      label: 'Suite principal',
      description: 'Recámara con vestidor y baño en suite.',
      icon: 'suite',
    },
    {
      id: 'closet',
      label: 'Walk-in closet',
      description: 'Vestidor independiente con iluminación puntual.',
      icon: 'closet',
    },
    {
      id: 'garden',
      label: 'Jardín interior',
      description: 'Patio lineal con vegetación de bajo mantenimiento.',
      icon: 'garden',
    },
    {
      id: 'finishes',
      label: 'Acabados premium',
      description: 'Piedra natural, madera certificada y herrajes silenciosos.',
      icon: 'finishes',
    },
  ],
  seo: {
    title: 'Residence Aurora',
    description:
      'Residence Aurora: 135 m², 3 recámaras y una espacialidad pensada para la luz. Arquitectura contemporánea en Ciudad de México.',
  },
}
