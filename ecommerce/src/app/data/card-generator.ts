import { CardProps } from '../models/card.model';

interface ParsedImage {

  brand: string;

  audience: string;

  section: string;

  category: string;

  subcategory: string;

  product: string;

  color: string;

  price: number;

  image: string;

  productKey: string;

}

export class CardGenerator {

  private static parsePath(
    path: string
  ): ParsedImage {

    const parts = path.split('/');

    const [color, price] =
      parts[7].split('_');

    return {

      brand: parts[1],

      audience: parts[2],

      section: parts[3],

      category: parts[4],

      subcategory: parts[5],

      product: parts[6],

      color,

      price: Number(price),

      image: path,

      productKey: parts
        .slice(0, 8)
        .join('/')

    };

  }

  static generate(
    paths: string[]
  ): CardProps[] {

    const parsed =
      paths.map(path =>
        this.parsePath(path)
      );

    console.log(parsed);

    return [];

  }

}