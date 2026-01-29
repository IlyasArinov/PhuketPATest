'use client';
import React from 'react';
import Select from '@/components/ui/select';
import { setCurrency } from '@/app/actions';
import { Currency } from '@/components/ui/header';
import { currencies } from '@/entities/currency';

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
      items={Object.values(currencies).map((currency) => ({
        value: currency.name,
        label: currency.name,
      }))}
    />
  );
};

export default CurrencySelector;
