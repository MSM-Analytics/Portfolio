import { CardProps } from '../models/card.model';

export class CardFactory {

  static create(data: CardProps): CardProps {
    return {
      ...data
    };
  }

}