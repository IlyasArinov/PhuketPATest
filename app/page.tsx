import RealEstateCard from '@/components/ui/real-estate-card';
import { cookies } from 'next/headers';
import { Currency } from '@/components/ui/header';

export interface Estate {
  id: number;
  name: string;
  price: number;
  image: string;
  area?: number;
}

export default async function Page() {
  const cookieStore = await cookies();
  const currency = (cookieStore.get('currency')?.value || 'TBH') as Currency;

  return (
    <main className="w-full">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {estates.map((estate) => (
          <RealEstateCard estate={estate} currency={currency} key={estate.id} />
        ))}
      </div>
      <div className="rounded-lg p-4"></div>
    </main>
  );
}

const estates = [
  {
    id: 1,
    name: 'Riviera Jomtien 1BR Condo',
    price: 3850060,
    image: 'https://picsum.photos/400/300',
    area: 35,
  },
  {
    id: 2,
    name: 'Dusit Grand Condo View',
    price: 2750000,
    image: 'https://picsum.photos/400/300',
    area: 34,
  },
  {
    id: 3,
    name: 'Laviq Sukhumvit 57 Condo',
    price: 7500000,
    image: 'https://picsum.photos/400/300',
    area: 39,
  },
  {
    id: 4,
    name: 'The Ashton Asoke 2BR',
    price: 10300000,
    image: 'https://picsum.photos/400/300',
    area: 68,
  },
  {
    id: 5,
    name: 'Central Pattaya Azure Hotel & Condo',
    price: 4500000,
    image: 'https://picsum.photos/400/300',
    area: 47,
  },
  {
    id: 6,
    name: 'City Garden Tower 2BR',
    price: 9500000,
    image: 'https://picsum.photos/400/300',
    area: 76,
  },
  {
    id: 7,
    name: 'Luxury Villa Hua Yai',
    price: 15000000,
    image: 'https://picsum.photos/400/300',
    area: 311,
  },
  {
    id: 8,
    name: '3BR House Rama 2 Bangkok',
    price: 7290000,
    image: 'https://picsum.photos/400/300',
    area: 150,
  },
  {
    id: 9,
    name: 'Sea Sand Sun Beach Condo',
    price: 4000000,
    image: 'https://picsum.photos/400/300',
    area: 39,
  },
  {
    id: 10,
    name: 'Studio Pattaya Condo',
    price: 3200000,
    image: 'https://picsum.photos/400/300',
    area: 30,
  },
];
