'use client';
import React from 'react';
import Select from '@/components/ui/select';
import { setCurrency } from '@/app/actions';
import { Currency } from '@/components/header';

const CurrencySelector = ({ currency }: { currency: Currency }) => {
  const handleChange = async (newCurrency: Currency) => {
    await setCurrency(newCurrency);
  };

  return (
    <Select
      placeholder="Не выбрано"
      onSelect={async (newValue: Currency) => {
        await handleChange(newValue);
      }}
      value={currency}
      items={[
        { label: 'THB', value: 'THB' },
        { label: 'USD', value: 'USD' },
        { label: 'EUR', value: 'EUR' },
        { label: 'RUB', value: 'RUB' },
      ]}
    />
  );
};

export default CurrencySelector;
