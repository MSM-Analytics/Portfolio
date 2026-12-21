
import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  OnInit,
  SimpleChanges,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { ProductMetadata } from '../../data/product-metadata';

import { SidebarGender } from '../../data/sidebar-metadata';
import { SidebarGenerator } from '../../data/sidebar-generator';

import { generateSizes } from '../../data/size.data';

import { CardComponent } from '../card/card.component';
import { ProductModalComponent } from './product-modal.component';
import { CatalogService } from '../../services/catalog.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    CardComponent,
    ProductModalComponent
  ],
  templateUrl: './products.component.html'
})
export class ProductsComponent implements OnChanges, OnInit {

  @Input() sidebarFilter: any;
  @Input() badgeFilter = '';
  @Input() sortBy = '';

  @Output() sidebarDataChange =
    new EventEmitter<SidebarGender[]>();

  @Output() catalogMaxPriceChange =
    new EventEmitter<number>();

  @Output() buyRequest =
    new EventEmitter<void>();

  private catalogService = inject(CatalogService);

  cards: ProductMetadata[] = [];
  filteredCards: ProductMetadata[] = [];

  featuredCard?: ProductMetadata;
  topCards: ProductMetadata[] = [];
  remainingCards: ProductMetadata[] = [];

  selectedCard: ProductMetadata | null = null;

  openModal(card: ProductMetadata): void {
    this.selectedCard = card;
  }

  closeModal(): void {
    this.selectedCard = null;
  }

  onBuyRequest(): void {
    this.closeModal();
    this.buyRequest.emit();
  }

  getVariants(): ProductMetadata[] {

    const selectedCard = this.selectedCard;

    if (!selectedCard) {
      return [];
    }

    return this.cards.filter(item =>
      item.groupKey === selectedCard.groupKey &&
      item.brand === selectedCard.brand
    );
  }

  ngOnInit(): void {

    this.catalogService.getProducts().subscribe({

      next: products => {

        console.log('RAW PRODUCTS:', products);

        this.cards = products.map(product => ({

          ...product,

          sizes: generateSizes(
            product.gender,
            product.section,
            product.subcategory,
            product.title
          )

        }));

        const maxCatalogPrice =
          Math.max(
            ...this.cards.map(card => card.price)
          );

        this.catalogMaxPriceChange.emit(
          maxCatalogPrice
        );

        const sidebarData =
          SidebarGenerator.generate(this.cards);

        this.sidebarDataChange.emit(sidebarData);

        this.applyFilter();
      },

      error: err => {
        console.log('STATUS:', err.status);
        console.log('URL:', err.url);
        console.log('MESSAGE:', err.message);
        console.log(err);
      }

    });

  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['sidebarFilter'] ||
      changes['badgeFilter'] ||
      changes['sortBy']
    ) {
      this.applyFilter();
    }
  }

  private normalize(value: string = ''): string {
    return value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  applyFilter(): void {

    let filtered = [...this.cards];

    // =====================
    // GENDER
    // =====================

    if (this.sidebarFilter?.gender) {

      const gender =
        this.normalize(this.sidebarFilter.gender);

      filtered = filtered.filter(card =>
        this.normalize(card.gender) === gender
      );

    }

    // =====================
    // SECTION
    // =====================

    if (this.sidebarFilter?.section) {

      const section =
        this.normalize(this.sidebarFilter.section);

      filtered = filtered.filter(card =>
        this.normalize(card.section) === section
      );

    }

    // =====================
    // SUBCATEGORY
    // =====================

    if (this.sidebarFilter?.subcategory) {

      const subcategory =
        this.normalize(this.sidebarFilter.subcategory);

      filtered = filtered.filter(card =>
        this.normalize(card.subcategory) === subcategory
      );

    }

    // =====================
    // MAX PRICE
    // =====================

    if (this.sidebarFilter?.maxPrice !== undefined) {

      const maxPrice =
        Number(this.sidebarFilter.maxPrice);

      filtered = filtered.filter(card =>
        card.price <= maxPrice
      );

    }

    // =====================
    // SORT
    // =====================

    if (this.sortBy === 'lowest') {

      filtered.sort(
        (a, b) => a.price - b.price
      );

    }

    if (this.sortBy === 'highest') {

      filtered.sort(
        (a, b) => b.price - a.price
      );

    }

    // =====================
    // RESULTS
    // =====================

    this.filteredCards = filtered;

    this.featuredCard = filtered[0];

    this.topCards =
      filtered.slice(1, 3);

    this.remainingCards =
      filtered.slice(3);

  }

}
