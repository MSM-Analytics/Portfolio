import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-modal',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './product-modal.component.html'
})
export class ProductModalComponent implements OnChanges {

  @Input()
  product: any;

  @Output()
  close = new EventEmitter<void>();

  currentIndex = 0;

  next(): void {

    if (
      this.currentIndex <
      this.product.images.length - 1
    ) {

      this.currentIndex++;
    }
  }

  prev(): void {

    if (this.currentIndex > 0) {

      this.currentIndex--;
    }
  }

  onClose(): void {

    this.close.emit();
  }

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['product']) {

      this.currentIndex = 0;
    }
  }

}