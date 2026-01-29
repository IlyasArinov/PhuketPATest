import React, { useMemo } from 'react';
import { Estate } from '@/app/page';

import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Image from 'next/image';
import { Currency } from '@/components/ui/header';
import { currencies } from '@/entities/currency';

const RATE = {
  TBH: 1,
  USD: 0.032,
  EUR: 0.0263,
  RUB: 2.57,
};

const RealEstateCard = ({ estate, currency }: { estate: Estate; currency: Currency }) => {
  const price = useMemo(() => {
    const newPrice = Math.round(RATE[currency] * estate.price);

    let formattedNewPrice = new Intl.NumberFormat('en-US', {
      useGrouping: true,
    }).format(newPrice);

    if (currencies[currency].isPositionAfter) {
      formattedNewPrice = `${formattedNewPrice} ${currencies[currency].icon}`;
    } else {
      formattedNewPrice = `${currencies[currency].icon} ${formattedNewPrice}`;
    }

    return formattedNewPrice;
  }, [currency, estate.price]);

  return (
    <Card className="relative mx-auto w-full pt-0">
      <div className="relative">
        <Image
          className="object-cover w-full"
          alt={`Photo of ${estate.name}`}
          src={estate.image}
          height={300}
          width={400}
        />
      </div>

      <CardHeader>
        {estate.area && (
          <CardAction>
            <Badge variant="secondary">{estate.area} м²</Badge>
          </CardAction>
        )}
        <CardTitle>{estate.name}</CardTitle>
        <CardDescription>
          A practical talk on component APIs, accessibility, and shipping faster.
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <div className="front-semibold"></div>
        {price}
      </CardFooter>
    </Card>
  );
};

export default RealEstateCard;
