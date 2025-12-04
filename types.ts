export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  condoPrice?: number;
  beds: number;
  baths: number;
  area: number;
  imageUrl: string;
  type: 'Venda' | 'Aluguel';
  subtype: 'Apartamento' | 'Casa' | 'Studio' | 'Cobertura' | 'Comercial';
  isFeatured?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}