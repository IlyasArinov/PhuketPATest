import React from 'react';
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
import Price from '@/components/ui/price';

const RealEstateCard = ({ estate, currency }: { estate: Estate; currency: Currency }) => {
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
        <Price currency={currency} price={estate.price} />
      </CardFooter>
    </Card>
  );
};

export default RealEstateCard;
