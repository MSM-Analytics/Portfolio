import {
  Injectable,
  signal,
  computed
} from '@angular/core';

import { ProductMetadata } from '../data/product-metadata';
import { FavoriteItem } from '../data/favorite-item';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  private favorites = signal<FavoriteItem[]>([]);

  getFavorites(): FavoriteItem[] {

    return this.favorites();

  }

  readonly count = computed(() =>
    this.favorites().length
  );

  isFavorite(
    slug: string,
    size: string | number | null = null
  ): boolean {

    return this.favorites().some(item =>
      item.product.slug === slug &&
      item.size === size
    );

  }

    isProductFavorite(slug: string): boolean {

    return this.favorites().some(item =>
      item.product.slug === slug
    );

  }


  toggle(
    product: ProductMetadata,
    size: string | number | null = null
  ): void {

    const items = [...this.favorites()];

    const index = items.findIndex(item =>
      item.product.slug === product.slug &&
      item.size === size
    );

    if (index >= 0) {

      items.splice(index, 1);

    } else {

      items.push({
        product,
        size: size ?? null
      });

    }

    this.favorites.set(items);

  }


  remove(
    slug: string,
    size: string | number | null = null
  ): void {

    const items = this.favorites().filter(item =>
      !(
        item.product.slug === slug &&
        item.size === size
      )
    );

    this.favorites.set(items);

  }


  clear(): void {

    this.favorites.set([]);

  }

}