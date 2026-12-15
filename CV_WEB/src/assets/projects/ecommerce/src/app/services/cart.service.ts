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
                quantity: 1
            });

        }

        this.cart.set(items);

    }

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

    clear(): void {

        this.cart.set([]);

    }

    readonly count = computed(() =>
        this.cart().reduce(
            (total, item) => total + item.quantity,
            0
        )
    );

}