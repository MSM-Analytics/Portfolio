import { ProductMetadata } from "../data/product-metadata";
import { CardGenerator } from "../data/card-generator";
import { CardProps } from "../models/card.model";

export class CardRepository {

  private cards: CardProps[] = [];

  constructor() {
    console.log('CARD REPOSITORY CRIADO');
  }

  load(products: ProductMetadata[]): void {

    console.log('LOAD CHAMADO', products);

    this.cards = CardGenerator.generate(products);

  }

  getAll(): CardProps[] {
    return this.cards;
  }

}