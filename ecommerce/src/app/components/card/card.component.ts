import {
  Component,
  Input,
  OnInit,
  Output,
  EventEmitter
} from '@angular/core';

import { Card } from '../../models/card.model';

@Component({
  selector: 'app-card',
  standalone: true,

  templateUrl: './card.component.html'
})

export class CardComponent
  implements OnInit {

  @Input() product!: Card;

  @Input() featured = false;

  @Output()
  cardClick = new EventEmitter<Card>();

  currentImage!: string;

  private fallbackIndex = 0;

  private fallbackImages = [

    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&h=1600&fit=crop&auto=format',

    'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1200&h=1600&fit=crop&auto=format',

    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&h=1600&fit=crop&auto=format'

  ];

  ngOnInit(): void {

    this.currentImage =
      this.product.image;

  }

  onImageError(): void {

    if (
      this.fallbackIndex >=
      this.fallbackImages.length
    ) {

      return;

    }

    const randomIndex =
      Math.floor(
        Math.random() *
        this.fallbackImages.length
      );

    this.currentImage =
      this.fallbackImages[randomIndex];

  }

  openCard(): void {

  this.cardClick.emit(this.product);
}

}