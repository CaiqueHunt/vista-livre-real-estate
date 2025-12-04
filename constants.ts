import { Property, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Financiamento', href: '#' },
  { label: 'Imóveis curtidos', href: '#' },
  { label: 'Quanto Vale Seu Imóvel?', href: '#' },
  { label: 'Contato', href: '#' },
];

export const FEATURED_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Apartamento à venda, Vila Mariana, São Paulo, SP',
    location: 'Vila Mariana',
    price: 1100000,
    condoPrice: 1348,
    beds: 2,
    baths: 2,
    area: 88,
    type: 'Venda',
    subtype: 'Apartamento',
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    title: 'Apartamento à venda, Barra Funda, São Paulo, SP',
    location: 'Barra Funda',
    price: 1500000,
    condoPrice: 0, // 0 usually means info not available or free, handled in UI
    beds: 3,
    baths: 3,
    area: 95,
    type: 'Venda',
    subtype: 'Apartamento',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    title: 'Apartamento à venda, Cidade Monções',
    location: 'Cidade Monções',
    price: 980000,
    condoPrice: 950,
    beds: 1,
    baths: 1,
    area: 63,
    type: 'Venda',
    subtype: 'Apartamento',
    imageUrl: 'https://images.unsplash.com/photo-1484154218962-a1c002085d2f?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '4',
    title: 'Casa à venda, Vila Ipojuca, São Paulo',
    location: 'Vila Ipojuca',
    price: 1320000,
    condoPrice: 0,
    beds: 3,
    baths: 3,
    area: 195,
    type: 'Venda',
    subtype: 'Casa',
    imageUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800',
  },
];

export const SEARCH_PROPERTIES: Property[] = [
  ...FEATURED_PROPERTIES,
  {
    id: '5',
    title: 'Cobertura Duplex, Pinheiros',
    location: 'Pinheiros',
    price: 2450000,
    condoPrice: 2800,
    beds: 4,
    baths: 5,
    area: 210,
    type: 'Venda',
    subtype: 'Cobertura',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-e32cb718d204?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '6',
    title: 'Studio Moderno, Jardins',
    location: 'Jardins',
    price: 890000,
    condoPrice: 750,
    beds: 1,
    baths: 1,
    area: 45,
    type: 'Venda',
    subtype: 'Studio',
    imageUrl: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&q=80&w=800',
  },
];

export const HERO_IMAGE = 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=2000';