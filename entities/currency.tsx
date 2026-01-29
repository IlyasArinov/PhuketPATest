import { Currency } from '@/components/ui/header';

export const currencies: Record<
  Currency,
  { name: Currency; icon: string; isPositionAfter: boolean }
> = {
  RUB: { name: 'RUB', icon: '₽', isPositionAfter: true },
  TBH: { name: 'TBH', icon: '฿', isPositionAfter: false },
  USD: { name: 'USD', icon: '$', isPositionAfter: false },
  EUR: { name: 'EUR', icon: '€', isPositionAfter: false },
};
