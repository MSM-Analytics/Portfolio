import {
  Component,
  Input,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { Card } from '../../models/card.model';

import { CardRepository } from '../../repository/card.repository';

import { CardComponent } from '../card/card.component';

import { ProductModalComponent } from './product-modal.component';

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
export class ProductsComponent
  implements OnChanges {

  @Input()
  sidebarFilter: any;

  @Input()
  badgeFilter = '';

  @Input()
  sortBy = '';

  private repository = new CardRepository();

  cards: Card[] = [];

  featuredCard?: Card;

  topCards: Card[] = [];

  remainingCards: Card[] = [];
  

  selectedCard?: Card;

  openModal(card: Card): void {

  this.selectedCard = card;
}

closeModal(): void {

  this.selectedCard = undefined;
}

  constructor() {

    this.cards = this.repository.getAll();

    this.applyFilter();
  }

  ngOnChanges(
    changes: SimpleChanges
  ): void {

    if (
      changes['sidebarFilter'] ||
      changes['badgeFilter'] ||
      changes['sortBy']
    ) {

      this.applyFilter();
    }
  }

  applyFilter(): void {

    let filtered = [...this.cards];

    // =========================
    // BADGE
    // =========================
    if (this.badgeFilter) {

      filtered = filtered.filter(card =>
        card.badge === this.badgeFilter
      );
    }

    // =========================
    // SECTION
    // =========================
    if (this.sidebarFilter?.section) {

      filtered = filtered.filter(card =>
        card.section === this.sidebarFilter.section
      );
    }

    // =========================
    // CATEGORY
    // =========================
    if (this.sidebarFilter?.category) {

      filtered = filtered.filter(card =>
        card.category === this.sidebarFilter.category
      );
    }

    // =========================
    // SUBCATEGORY
    // =========================
    if (this.sidebarFilter?.subcategory) {

      filtered = filtered.filter(card =>
        card.subcategory === this.sidebarFilter.subcategory
      );
    }

    if (this.sortBy === 'lowest') {

      filtered.sort((a, b) =>
        a.price - b.price
      );
    }

    if (this.sortBy === 'highest') {

      filtered.sort((a, b) =>
        b.price - a.price
      );
    }

    // =========================
    // RECONSTRUIR GRID
    // =========================
    this.featuredCard = filtered[0];

    this.topCards = filtered.slice(1, 3);

    this.remainingCards = filtered.slice(3);
  }
}