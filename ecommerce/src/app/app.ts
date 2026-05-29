import { Component } from '@angular/core';

import { SideBarComponent } from './components/side-bar/side-bar.component';
import { HeroComponent } from './components/hero/hero.component';
import { TopBarComponent } from './components/top_bar/top_bar.component';
import { ProductsComponent } from './components/products/products.component';


@Component({
  selector: 'app-root',

  standalone: true,

  imports: [
    TopBarComponent,
    SideBarComponent,
    HeroComponent,
    ProductsComponent
  ],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  sidebarFilter: any = {};

  badgeFilter = '';

  sortBy = '';

  onSidebarFilter(filter: any): void {

    this.sidebarFilter = filter;
  }

  onBadgeSelect(badge: string): void {

    this.badgeFilter = badge;
  }

  onSortChange(sort: string): void {

    this.sortBy = sort;
  }

}