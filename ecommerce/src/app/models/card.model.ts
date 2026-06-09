export interface CardProps {

  id: number;
  brand: string;
  section: string;
  category: string;
  subcategory: string;
  title: string;
  description: string;
  price: number;
  image: string;
  images: string[];
  colors: string[];
  badge: string | null;
  sizes?: (string | number)[];
}

export class Card {
  
  id: number;
  brand: string;
  section: string;
  category: string;
  subcategory: string;
  title: string;
  description: string;
  price: number;
  image: string;
  images: string[];
  colors: string[];
  badge: string | null;
  sizes?: (string | number)[];

  constructor(props: CardProps) {

    this.id = props.id;
    this.brand = props.brand;
    this.section = props.section;
    this.category = props.category;
    this.subcategory = props.subcategory;
    this.title = props.title;
    this.description = props.description;
    this.price = props.price;
    this.image = props.image;
    this.images = props.images;
    this.colors = props.colors;
    this.badge = props.badge;
    this.sizes = props.sizes;

  }

  get formattedPrice(): string {
    return `R$ ${this.price.toFixed(2)}`;
  }

  hasColor(color: string): boolean {
    return this.colors.includes(color);
  }

  isPremium(): boolean {
    return this.price >= 1000;
  }

}