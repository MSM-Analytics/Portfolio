import { ProductMetadata } from './product-metadata';
import { CardProps } from '../models/card.model';

import {
  generateSizesMasc,
  generateSizesFemi,
  generateSizesInfa
} from './sizes';

export class CardGenerator {

  static generate(products: ProductMetadata[]): CardProps[] {

    console.log('DEBUG PRODUCTS INPUT:', products);

    return products.map((product, index): CardProps => {

      const sizes =
        product.gender === 'Masculino'
          ? generateSizesMasc(
              product.gender,
              product.section,
              product.subcategory,
              product.title
            )
          : product.gender === 'Feminino'
            ? generateSizesFemi(
                product.gender,
                product.section,
                product.subcategory,
                product.title
              )
            : generateSizesInfa(
                product.gender,
                product.section,
                product.subcategory,
                product.title
              );

      console.log('SIZES GERADOS:', {
        gender: product.gender,
        section: product.section,
        subcategory: product.subcategory,
        sizes
      });

      return {
        id: index + 1,
        brand: product.brand,
        audience: product.audience,
        gender: product.gender,
        section: product.section,
        subcategory: product.subcategory,
        title: product.title,
        description: product.description,
        price: product.price,

        image: product.images?.[0] ?? '',
        images: product.images,

        colors: product.colors,

        sizes,

        badge: product.badge ?? null
      };
    });
  }
}