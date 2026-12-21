
import { Injectable, signal, computed } from '@angular/core';

import { ProductMetadata } from '../data/product-metadata';
import { CartItem } from '../data/cart-item';

@Injectable({
    providedIn: 'root'
})
export class CartService {

    private cart = signal<CartItem[]>([]);

    getItems(): CartItem[] {

        return [...this.cart()];

    }

    getCount(): number {

        return this.cart().reduce(
            (total, item) => total + item.quantity,
            0
        );

    }

    // ADICIONAR AO CARRINHO
    // Não altera a seleção dos demais produtos.
    add(
        product: ProductMetadata,
        size: string | number | null = null
    ): void {

        const items = [...this.cart()];

        const index = items.findIndex(item =>
            item.product.slug === product.slug &&
            item.size === size
        );

        if (index >= 0) {

            items[index] = {
                ...items[index],
                quantity: items[index].quantity + 1
            };

        } else {

            items.push({
                product,
                size,
                quantity: 1,
                selected: false
            });

        }

        this.cart.set(items);

    }

    // COMPRAR AGORA
    // Adiciona o produto e seleciona somente ele.
    buy(
        product: ProductMetadata,
        size: string | number | null = null
    ): void {

        const items = this.cart().map(item => ({
            ...item,
            selected: false
        }));

        const index = items.findIndex(item =>
            item.product.slug === product.slug &&
            item.size === size
        );

        if (index >= 0) {

            items[index] = {
                ...items[index],
                quantity: items[index].quantity + 1,
                selected: true
            };

        } else {

            items.push({
                product,
                size,
                quantity: 1,
                selected: true
            });

        }

        this.cart.set(items);

    }

    // SELECIONAR OU DESMARCAR UM ITEM
    setSelected(
        product: ProductMetadata,
        size: string | number | null,
        selected: boolean
    ): void {

        const items = this.cart().map(item => {

            if (
                item.product.slug === product.slug &&
                item.size === size
            ) {

                return {
                    ...item,
                    selected
                };

            }

            return item;

        });

        this.cart.set(items);

    }

    // SELECIONAR OU DESMARCAR TODOS
    selectAll(selected: boolean): void {

        this.cart.set(
            this.cart().map(item => ({
                ...item,
                selected
            }))
        );

    }

    // RETORNAR SOMENTE OS ITENS SELECIONADOS
    getSelectedItems(): CartItem[] {

        return this.cart().filter(
            item => item.selected
        );

    }

    // REMOVER ITEM
    remove(
        product: ProductMetadata,
        size: string | number | null = null
    ): void {

        const items = this.cart().filter(item =>
            !(
                item.product.slug === product.slug &&
                item.size === size
            )
        );

        this.cart.set(items);

    }

    // DIMINUIR QUANTIDADE
    decrease(
        product: ProductMetadata,
        size: string | number | null = null
    ): void {

        const items = [...this.cart()];

        const index = items.findIndex(item =>
            item.product.slug === product.slug &&
            item.size === size
        );

        if (index < 0) {
            return;
        }

        if (items[index].quantity > 1) {

            items[index] = {
                ...items[index],
                quantity: items[index].quantity - 1
            };

        } else {

            items.splice(index, 1);

        }

        this.cart.set(items);

    }

    // LIMPAR CARRINHO
    clear(): void {

        this.cart.set([]);

    }

    // CONTADOR DE ITENS
    readonly count = computed(() =>
        this.cart().reduce(
            (total, item) => total + item.quantity,
            0
        )
    );

}
