
import {
  Component,
  Output,
  EventEmitter,
  computed
} from '@angular/core';

import { CartService } from '../../services/cart.service';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-top-bar',

  standalone: true,

  imports: [],

  templateUrl: './top_bar.component.html'
})
export class TopBarComponent {

  @Output()
  badgeSelect = new EventEmitter<string>();

  @Output()
  sortChange = new EventEmitter<string>();

  @Output()
  favoritesClick = new EventEmitter<void>();

  @Output()
  cartClick = new EventEmitter<void>();

  // EVENTO DO MENU MOBILE
  @Output()
  menuClick = new EventEmitter<void>();

  activeBadge = '';

  constructor(
    private cartService: CartService,
    private favoritesService: FavoritesService
  ) { }

  cartCount = computed(() =>
    this.cartService.count()
  );

  favoritesCount = computed(() =>
    this.favoritesService.count()
  );

  selectBadge(badge: string): void {

    if (this.activeBadge === badge) {

      this.activeBadge = '';

      this.badgeSelect.emit('');

      return;
    }

    this.activeBadge = badge;

    this.badgeSelect.emit(badge);

  }

  onSort(event: Event): void {

    const value =
      (event.target as HTMLSelectElement).value;

    this.sortChange.emit(value);

  }

  openCart(): void {

    this.cartClick.emit();

  }

  openFavorites(): void {

    this.favoritesClick.emit();

  }

  openMenu(): void {

    this.menuClick.emit();

  }

}
