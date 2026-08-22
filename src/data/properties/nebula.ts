import type { Property } from '@/types/property'

export const nebula: Property = {
  id: 'nebula',
  slug: 'residence-nebula',
  name: 'Residence Nébula',
  tagline: 'Doble altura, sombra controlada y una presencia más dramática.',
  description:
    'Nébula propone 210 m² de arquitectura contenida y teatral. Un volumen de doble altura organiza la vida pública; las recámaras se retiran hacia la quietud del segundo nivel.',
  longDescription:
    'Si Aurora privilegia la calma matinal, Nébula trabaja con el contraste. Un gran vacío central recibe la luz desde un patio profundo y la reparte con lentitud. La cocina se abre al comedor como un gesto continuo; el estar se hunde ligeramente para crear intimidad sin muros. En el nivel superior, cuatro recámaras se organizan en torno a un corredor de madera. Los acabados —concreto aparente, nogal y bronce oscuro— dan a la casa una gravedad serena. Es una residencia para quienes buscan carácter, no ornamento.',
  price: 'Desde $7.8 MDP',
  constructionArea: 210,
  bedrooms: 4,
  bathrooms: 3.5,
  parkingSpaces: 3,
  index: '02',
  status: 'available',
  location: {
    city: 'Ciudad de México',
    neighborhood: 'San Ángel Inn',
    region: 'Ciudad de México',
  },
  heroImage: {
    src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80',
    alt: 'Residence Nébula — volumen residencial contemporáneo con alberca y terrazas',
    width: 2400,
    height: 1600,
  },
  introImage: {
    src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&q=80',
    alt: 'Doble altura de Residence Nébula con escalera escultórica',
    width: 1600,
    height: 2000,
  },
  gallery: [
    {
      src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&q=80',
      alt: 'Interior de doble altura de Residence Nébula',
      width: 1600,
      height: 1067,
    },
    {
      src: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&q=80',
      alt: 'Cocina y comedor de Residence Nébula',
      width: 1200,
      height: 1500,
    },
    {
      src: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&q=80',
      alt: 'Estancia de Residence Nébula con paleta oscura',
      width: 1600,
      height: 1067,
    },
    {
      src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80',
      alt: 'Baño de Residence Nébula en piedra oscura',
      width: 1200,
      height: 1500,
    },
    {
      src: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&q=80',
      alt: 'Recámara de Residence Nébula',
      width: 1600,
      height: 1067,
    },
    {
      src: 'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&q=80',
      alt: 'Fachada de Residence Nébula al anochecer',
      width: 1600,
      height: 1067,
    },
  ],
  features: [
    {
      id: 'parking',
      label: 'Estacionamiento triple',
      description: 'Tres cajones cubiertos y cuarto de servicio.',
      icon: 'parking',
    },
    {
      id: 'kitchen',
      label: 'Cocina de chef',
      description: 'Doble isla, cava y conexión directa al comedor.',
      icon: 'kitchen',
    },
    {
      id: 'suite',
      label: 'Suite principal',
      description: 'Terraza privada, vestidor y baño de mármol.',
      icon: 'suite',
    },
    {
      id: 'terrace',
      label: 'Terraza de doble altura',
      description: 'Voladizo que enmarca el patio central.',
      icon: 'terrace',
    },
    {
      id: 'pool',
      label: 'Alberca perimetral',
      description: 'Cuerpo de agua que recorre el volumen principal.',
      icon: 'pool',
    },
    {
      id: 'light',
      label: 'Patio de luz',
      description: 'Vacío central que organiza la casa a lo largo del día.',
      icon: 'light',
    },
  ],
  seo: {
    title: 'Residence Nébula',
    description:
      'Residence Nébula: 210 m², 4 recámaras y un vacío central de doble altura. Arquitectura contemporánea en San Ángel Inn.',
  },
}
