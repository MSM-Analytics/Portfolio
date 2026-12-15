import { ProductMetadata } from './product-metadata';

export interface FavoriteItem {
  product: ProductMetadata;
  size: string | number | null;
}