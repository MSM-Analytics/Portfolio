import {
  Component,
  Input,
  OnInit,
  OnChanges,
  SimpleChanges,
  Output,
  EventEmitter
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ProductMetadata } from '../../data/product-metadata';
import { FavoritesService } from '../../services/favorites.service';
import { CartService } from '../../services/cart.service';


@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.component.html'
})

export class CardComponent
  implements OnInit, OnChanges {

  @Input()
  product!: ProductMetadata;

  @Input()
  featured = false;

  @Output()
  cardClick =
    new EventEmitter<ProductMetadata>();

  currentImage = '';
  hovered = false;

  constructor(
    private favoritesService: FavoritesService,
    private cartService: CartService
  ) { }

  isFavorite(): boolean {

    return this.favoritesService.isProductFavorite(
      this.product.slug
    );

  }

  toggleFavorite(event: Event): void {

    event.stopPropagation();

    this.favoritesService.toggle(
      this.product
    );

  }

  addToCart(event: Event): void {

    event.stopPropagation();

    this.cartService.add(
      this.product
    );

  }

  ngOnInit(): void {

    this.updateImage();

  }

  ngOnChanges(
    changes: SimpleChanges
  ): void {

    if (changes['product']) {

      this.updateImage();

    }

  }

  private updateImage(): void {

    this.currentImage =
      this.product?.images?.[0] || '';

  }

  openCard(): void {

    this.cardClick.emit(
      this.product
    );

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