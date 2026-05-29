import { Card, CardProps } from '../models/card.model';

export class CardFactory {

  static create(data: CardProps): Card {
    return new Card(data);
  }

}