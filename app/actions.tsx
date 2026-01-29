'use server';

import { cookies } from 'next/headers';
import { Currency } from '@/components/ui/header';

export async function setCurrency(currency: Currency) {
  const cookieStore = await cookies();

  cookieStore.set({
    name: 'currency',
    value: currency,
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 365 * 10,
  });
}
