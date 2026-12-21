
import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ProductMetadata } from '../../data/product-metadata';

import {
  generateSizesMasc,
  generateSizesFemi,
  generateSizesInfa
} from '../../data/sizes';

import { FavoritesService } from '../../services/favorites.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-modal.component.html'
})
export class ProductModalComponent implements OnChanges {

  @Input() product!: ProductMetadata;
  @Input() variants: ProductMetadata[] = [];

  @Output() close = new EventEmitter<void>();
  @Output() buyRequest = new EventEmitter<void>();

  selectedCard: ProductMetadata | null = null;

  currentIndex = 0;
  selectedSize: string | number | null = null;

  constructor(
    private favoritesService: FavoritesService,
    private cartService: CartService
  ) { }

  isFavorite(): boolean {

    if (!this.selectedCard) {
      return false;
    }

    return this.favoritesService.isFavorite(
      this.selectedCard.slug,
      this.selectedSize
    );

  }

  toggleFavorite(): void {

    if (!this.selectedCard) {
      return;
    }

    this.favoritesService.toggle(
      this.selectedCard,
      this.selectedSize
    );

  }

  addToCart(): void {

    if (!this.selectedCard) {
      return;
    }

    this.cartService.add(
      this.selectedCard,
      this.selectedSize
    );

  }

  buyNow(): void {

    if (!this.selectedCard) {
      return;
    }

    this.cartService.buy(
      this.selectedCard,
      this.selectedSize
    );

    this.buyRequest.emit();

  }

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['product'] && this.product) {

      this.product.sizes = this.generateSizes(this.product);

      this.selectedCard = this.product;

      this.currentIndex = 0;

      this.selectedSize =
        this.selectedCard.sizes?.[0] ?? null;
    }
  }

  selectVariant(variant: ProductMetadata) {

    this.selectedCard = variant;
    this.currentIndex = 0;
    this.selectedSize = variant.sizes?.[0] ?? null;

  }

  onClose(): void {
    this.close.emit();
  }

  formatPrice(price: number): string {
    return `R$ ${price.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  }

  getVariants(): ProductMetadata[] {

    if (!this.selectedCard) {
      return [];
    }

    return this.variants.filter(item =>
      item.groupKey === this.selectedCard!.groupKey &&
      item.brand === this.selectedCard!.brand
    );

  }

  private generateSizes(product: ProductMetadata): (string | number)[] {

    const gender = product.gender.toLowerCase();

    if (gender === 'masculino') {
      return generateSizesMasc(
        product.gender,
        product.section,
        product.subcategory,
        product.title
      );
    }

    if (gender === 'feminino') {
      return generateSizesFemi(
        product.gender,
        product.section,
        product.subcategory,
        product.title
      );
    }

    return generateSizesInfa(
      product.gender,
      product.section,
      product.subcategory,
      product.title
    );

  }

}
