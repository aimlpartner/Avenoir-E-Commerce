import type { Metadata } from 'next';
import CartClient from './CartClient';

export const metadata: Metadata = {
  title: 'Shopping Bag & Pickup Checkout',
  description:
    'Review your Singing Bee Wildflower Honey order and choose a local pickup time slot at Madisonville Apiary, Basking Ridge, NJ.',
  openGraph: {
    title: 'Shopping Bag & Pickup Checkout | Singing Bee Honey',
    description:
      'Review your raw wildflower honey order and schedule local pickup at Madisonville Apiary, Basking Ridge, NJ.',
  },
};

export default function CartPage() {
  return <CartClient />;
}
