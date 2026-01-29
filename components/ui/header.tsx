import React from 'react';
import CurrencySelector from '@/components/ui/currency-selector';
import { cookies } from 'next/headers';

export type Currency = 'TBH' | 'USD' | 'EUR' | 'RUB';

const Header = async () => {
  const cookieStore = await cookies();
  const currency = (cookieStore.get('currency')?.value || 'TBH') as Currency;

  return (
    <header className="max-w-6xl h-24 rounded-lg flex items-center mb-5 justify-between bg-white shadow-md mx-auto px-4">
      <div>
        <h1 className="text-2xl font-bold">PhuketPA</h1>
        <div className="text-sm text-muted-foreground max-w-3xl">
          В компоненте выбора валюты я использовал не компонент Dropdown из shadcn, а Popover +
          Command, так как dropdown не позволяет скроллить в открытом состоянии. Выбранную валюту
          записываю в cookies.
        </div>
      </div>
      <CurrencySelector currency={currency} />
    </header>
  );
};

export default Header;
