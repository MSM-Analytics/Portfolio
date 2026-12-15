import {
  Component,
  Output,
  EventEmitter,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { FavoriteItem } from '../../data/favorite-item';

import { FavoritesService } from '../../services/favorites.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-favorites-modal',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './favorites.modal.html'
})
export class FavoritesModalComponent implements OnInit {

  @Output()
  close = new EventEmitter<void>();

  favorites: FavoriteItem[] = [];

  constructor(
    private favoritesService: FavoritesService,
    private cartService: CartService
  ) { }

  ngOnInit(): void {

    this.loadFavorites();

  }

  loadFavorites(): void {

    this.favorites =
      this.favoritesService.getFavorites();

  }

  onClose(): void {

    this.close.emit();

  }

  onRemoveFavorite(
    item: FavoriteItem
  ): void {

    this.favoritesService.remove(
        item.product.slug,
        item.size
    );

    this.loadFavorites();

  }

  onAddToCart(
    item: FavoriteItem
  ): void {

    this.cartService.add(
      item.product,
      item.size
    );

    // TRANSFERE o favorito para o carrinho
    this.favoritesService.remove(
        item.product.slug,
        item.size
    );

    this.loadFavorites();

  }

  formatPrice(price: number): string {

    return `R$ ${price.toLocaleString(
      'pt-BR',
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }
    )}`;

  }

}