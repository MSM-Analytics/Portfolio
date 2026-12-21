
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

  // SELEÇÃO INDIVIDUAL
  toggleSelection(item: CartItem): void {

    this.cartService.setSelected(
      item.product,
      item.size,
      !item.selected
    );

    this.loadCart();

  }

  // SELECIONAR TODOS
  selectAll(): void {

    this.cartService.selectAll(
      !this.allSelected
    );

    this.loadCart();

  }

  // VERIFICA SE TODOS ESTÃO SELECIONADOS
  get allSelected(): boolean {

    return this.items.length > 0 &&
      this.items.every(item => item.selected);

  }

  // QUANTIDADE DE ITENS SELECIONADOS
  get selectedCount(): number {

    return this.items
      .filter(item => item.selected)
      .reduce(
        (total, item) => total + item.quantity,
        0
      );

  }

  // AUMENTAR QUANTIDADE
  increase(item: CartItem): void {

    this.cartService.add(
      item.product,
      item.size
    );

    this.loadCart();

  }

  // DIMINUIR QUANTIDADE
  decrease(item: CartItem): void {

    this.cartService.decrease(
      item.product,
      item.size
    );

    this.loadCart();

  }

  // REMOVER ITEM
  remove(item: CartItem): void {

    this.cartService.remove(
      item.product,
      item.size
    );

    this.loadCart();

  }

  // PREÇO INDIVIDUAL
  getItemTotal(item: CartItem): number {

    return item.product.price *
      item.quantity;

  }

  // TOTAL SOMENTE DOS SELECIONADOS
  getTotal(): number {

    return this.items
      .filter(item => item.selected)
      .reduce(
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

  // FINALIZAR SOMENTE ITENS SELECIONADOS
  checkout(): void {

    const selectedItems =
      this.cartService.getSelectedItems();

    if (selectedItems.length === 0) {
      return;
    }

    console.log(
      'FINALIZAR COMPRA:',
      selectedItems
    );

  }

}
