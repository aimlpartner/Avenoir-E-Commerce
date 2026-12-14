import type { Metadata } from 'next';
import FavorsClient from './FavorsClient';

export const metadata: Metadata = {
  title: 'Event Favor Gifts (Wedding & Party)',
  description:
    'Custom 1/2 lb & 1 lb Singing Bee raw wildflower honey favor jars in any quantity for weddings, showers, and special events — available for local pickup in Basking Ridge, NJ.',
  openGraph: {
    title: 'Event Favor Gifts (Wedding & Party) | Singing Bee Honey',
    description:
      'Order custom-tagged 1/2 lb or 1 lb honey favor jars in any quantity for weddings, parties, and celebrations.',
  },
};

export default function FavorsPage() {
  return <FavorsClient />;
}
