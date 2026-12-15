import {
  Component,
  Output,
  EventEmitter,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { CartItem } from '../../data/cart-item';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-modal',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './cart.modal.html'
})
export class CartModalComponent implements OnInit {

  @Output()
  close = new EventEmitter<void>();

  items: CartItem[] = [];

  constructor(
    private cartService: CartService
  ) { }

  ngOnInit(): void {

    this.loadCart();

  }

  loadCart(): void {

    this.items =
      this.cartService.getItems();

  }

  increase(item: CartItem): void {

    this.cartService.add(
      item.product,
      item.size
    );

    this.loadCart();

  }

  decrease(item: CartItem): void {

    this.cartService.decrease(
      item.product,
      item.size
    );

    this.loadCart();

  }

  remove(item: CartItem): void {

    this.cartService.remove(
      item.product,
      item.size
    );

    this.loadCart();

  }

  getItemTotal(item: CartItem): number {

    return item.product.price *
      item.quantity;

  }

  getTotal(): number {

    return this.items.reduce(
      (total, item) =>
        total + this.getItemTotal(item),
      0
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

  onClose(): void {

    this.close.emit();

  }

  checkout(): void {

    console.log(
      'FINALIZAR COMPRA:',
      this.items
    );

  }

}