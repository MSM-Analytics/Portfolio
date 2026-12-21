
import { ProductMetadata } from './product-metadata';

export interface CartItem {

  product: ProductMetadata;

  size: string | number | null;

  quantity: number;

  selected: boolean;

}
