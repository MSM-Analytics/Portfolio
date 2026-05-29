import { Card } from '../models/card.model';
import { CARD_SEED } from '../data/card-generator';
import { CardFactory } from '../factories/card.factory';

export class CardRepository {

  private cards: Card[];

  constructor() {
    this.cards = CARD_SEED.map(card =>
      CardFactory.create(card)
    );
  }

getFeatured(): Card | undefined {
  return this.cards[0];
}

getTopCards(): Card[] {
  return this.cards.slice(1, 3);
}

getRemainingCards(): Card[] {
  return this.cards.slice(3);
}

getAll(): Card[] {

  const featured = this.getFeatured();

  return [
    ...(featured ? [featured] : []),
    ...this.getTopCards(),
    ...this.getRemainingCards()
  ];
}

}