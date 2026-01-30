import React from 'react';
import { currencies } from '@/entities/currency';
import { Currency } from '@/components/ui/header';

const RATE = {
  TBH: 1,
  USD: 0.0286,
  EUR: 0.0263,
  RUB: 2.57,
};

const Price = ({ price, currency }: { price: number; currency: Currency }) => {
  const newPrice = Math.round(RATE[currency] * price);

  let formattedNewPrice = new Intl.NumberFormat(currency === 'RUB' ? 'ru-RU' : 'en-US', {
    useGrouping: true,
    currency: currency,
  }).format(newPrice);

  if (currencies[currency].isPositionAfter) {
    formattedNewPrice = `${formattedNewPrice} ${currencies[currency].icon}`;
  } else {
    formattedNewPrice = `${currencies[currency].icon} ${formattedNewPrice}`;
  }
  return formattedNewPrice;
};

export default React.memo(Price);
