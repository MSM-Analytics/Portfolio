
export interface ProductMetadata {

  slug: string;

  groupKey?: string;

  title: string;

  brand: string;

  description: string;

  colors: { hex: string; label: string }[];

  sizes?: (string | number)[];

  badge?: string | null;

  price: number;

  audience: string;

  gender: string;

  section: string;

  category: string;

  subcategory: string;

  images: string[];

}