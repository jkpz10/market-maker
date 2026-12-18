import type { EventFilter, EventCategory, MarketEvent } from '../types';

export const events: MarketEvent[] = [
  {
    id: 'weekend-market',
    title: 'The Weekend Market',
    organizer: 'Habi Collective',
    date: 'JAN 09 - 10',
    day: 'SAT - SUN',
    place: 'Centrio Ayala Mall',
    fee: '₱1,500',
    categories: ['Food', 'Drinks', 'Non-food'],
    accent: '#D7F3D8',
    tag: 'Applications open',
  },
  {
    id: 'sunday-social',
    title: 'Sunday Social Club',
    organizer: 'Good Day CDO',
    date: 'JAN 16',
    day: 'SATURDAY',
    place: 'The Loop, Limketkai',
    fee: '₱1,200',
    categories: ['Drinks', 'Non-food'],
    accent: '#FFE3C6',
    tag: 'Few spots left',
  },
  {
    id: 'night-market',
    title: 'Night Market Sessions',
    organizer: 'Local Loop Events',
    date: 'JAN 23 - 24',
    day: 'FRI - SAT',
    place: 'Gast Park, Uptown',
    fee: '₱1,000',
    categories: ['Food', 'Drinks'],
    accent: '#DCE5FF',
    tag: 'Applications open',
  },
];

export const eventCategories: EventFilter[] = ['All', 'Food', 'Drinks', 'Non-food'];

export function filterEvents(
  list: MarketEvent[],
  search: string,
  category: EventFilter,
): MarketEvent[] {
  const term = search.trim().toLowerCase();
  return list.filter((event) => {
    const categoryMatch =
      category === 'All' || event.categories.includes(category as EventCategory);
    const searchMatch =
      !term || `${event.title} ${event.organizer} ${event.place}`.toLowerCase().includes(term);
    return categoryMatch && searchMatch;
  });
}
