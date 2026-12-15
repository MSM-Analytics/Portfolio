export interface CardProps {

  id: number;
  brand: string;
  audience: string;
  gender: string;
  section: string;
  subcategory: string;
  title: string;
  description: string;
  price: number;
  image: string;
  images: string[];
  colors: { hex: string; label: string }[];
  badge: string | null;
  sizes?: (string | number)[];
}