export const PICKUP_LOCATION = 'Madisonville Apiary · Basking Ridge, NJ';

export interface PickupTimeSlot {
  id: string;
  label: string;
  period: string;
}

export const PICKUP_TIME_SLOTS: PickupTimeSlot[] = [
  { id: '09-11', label: '9:00 AM – 11:00 AM', period: 'Morning' },
  { id: '11-13', label: '11:00 AM – 1:00 PM', period: 'Midday' },
  { id: '13-15', label: '1:00 PM – 3:00 PM', period: 'Early Afternoon' },
  { id: '15-17', label: '3:00 PM – 5:00 PM', period: 'Late Afternoon' },
  { id: '17-19', label: '5:00 PM – 7:00 PM', period: 'Evening' },
];

export interface PickupDateOption {
  iso: string;
  shortDay: string;
  shortDate: string;
  fullLabel: string;
}

export function getLocalIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getUpcomingPickupDates(days = 6): PickupDateOption[] {
  const base = new Date();
  base.setHours(0, 0, 0, 0);

  return Array.from({ length: days }, (_, idx) => {
    const date = new Date(base);
    date.setDate(base.getDate() + idx);
    const iso = getLocalIsoDate(date);
    const shortDay =
      idx === 0
        ? 'Today'
        : idx === 1
        ? 'Tomorrow'
        : date.toLocaleDateString('en-US', { weekday: 'short' });
    const shortDate = date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
    const fullLabel = date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

    return { iso, shortDay, shortDate, fullLabel };
  });
}

export function formatPickupDate(iso: string): string {
  if (!iso) return '';
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return iso;
  const [year, month, day] = parts;
  const localDate = new Date(year, month - 1, day);
  return localDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
