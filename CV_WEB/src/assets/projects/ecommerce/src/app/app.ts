
import { Component } from '@angular/core';

import { SideBarComponent } from './components/side-bar/side-bar.component';
import { HeroComponent } from './components/hero/hero.component';
import { TopBarComponent } from './components/top_bar/top_bar.component';
import { ProductsComponent } from './components/products/products.component';
import { FavoritesModalComponent } from './components/favorites/favorites.modal';
import { CartModalComponent } from './components/cart-modal/cart.modal';

import {
  SidebarGender
} from './data/sidebar-metadata';

@Component({
  selector: 'app-root',

  standalone: true,

  imports: [
    TopBarComponent,
    SideBarComponent,
    HeroComponent,
    ProductsComponent,
    FavoritesModalComponent,
    CartModalComponent
  ],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  constructor() { }

  sidebarSections: SidebarGender[] = [];

  sidebarFilter: any = {};

  badgeFilter = '';

  sortBy = '';

  favoritesModalOpen = false;

  cartModalOpen = false;

  catalogMaxPrice = 0;

  // CONTROLE DA SIDEBAR MOBILE
  sidebarOpen = false;

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar(): void {
    this.sidebarOpen = false;
  }

  onSidebarDataChange(
    sections: SidebarGender[]
  ): void {

    this.sidebarSections = sections;

  }

  onCatalogMaxPriceChange(
    maxPrice: number
  ): void {

    this.catalogMaxPrice = maxPrice;

  }

  onSidebarFilter(
    filter: any
  ): void {

    this.sidebarFilter = filter;

  }

  onBadgeSelect(
    badge: string
  ): void {

    this.badgeFilter = badge;

  }

  onSortChange(
    sort: string
  ): void {

    this.sortBy = sort;

  }

  openFavorites(): void {
    this.favoritesModalOpen = true;
  }

  closeFavorites(): void {
    this.favoritesModalOpen = false;
  }

  openCart(): void {
    this.cartModalOpen = true;
  }

  closeCart(): void {
    this.cartModalOpen = false;
  }

}
