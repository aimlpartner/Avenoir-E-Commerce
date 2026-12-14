import type { Metadata } from 'next';
import GiftingClient from './GiftingClient';

export const metadata: Metadata = {
  title: 'Holiday Special Gift Boxes',
  description:
    'Shop Singing Bee Holiday Special Gift Boxes for Christmas, Thanksgiving, New Year, and 3-Jar Holiday Boxes — ready for local pickup at Madisonville Apiary, Basking Ridge, NJ.',
  openGraph: {
    title: 'Holiday Special Gift Boxes | Singing Bee Honey',
    description:
      'Gift-ready seasonal raw wildflower honey boxes for Christmas, Thanksgiving, and New Year.',
    images: ['/media/brand/singing-bee-logo.png'],
  },
};

export default function GiftingPage() {
  return <GiftingClient />;
}
