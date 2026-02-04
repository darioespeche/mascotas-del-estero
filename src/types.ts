export enum Category {
  PERROS = 'Perros',
  GATOS = 'Gatos',
  HIGIENE = 'Higiene',
  ANTIPULGAS = 'Antipulgas',
  JUGUETES = 'Juguetes'
}

export interface ProductVariant {
  name: string; // e.g., "3kg", "Rojo"
  priceModifier: number; // 0 if base price, or different price
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  description: string;
  variantLabel?: string; // e.g., "Peso" or "Color"
  variants?: ProductVariant[];
  featured: boolean;
  isNew?: boolean;
  isPromo?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: ProductVariant;
}

export interface StoreInfo {
  phone: string;
  address: string;
  hours: string;
  locationLink: string;
}
