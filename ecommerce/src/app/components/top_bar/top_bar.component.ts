import {
  Component,
  Output,
  EventEmitter
} from '@angular/core';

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

  activeBadge = '';

  selectBadge(badge: string): void {

    // DESSELECIONAR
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
  
}