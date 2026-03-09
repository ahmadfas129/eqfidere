import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('@Abc123456', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@eqfidere.com' },
    update: {},
    create: {
      email: 'admin@eqfidere.com',
      name: 'Admin',
      password: hashedPassword,
      role: 'admin',
    },
  });

  console.log('Admin user created:', admin);

  // Create market products
  const products = [
    {
      name: 'Equities Markets',
      category: 'equities',
      description: 'Trading platforms for global equities with real-time market data and advanced analytics.',
      features: JSON.stringify([
        'Real-time trading',
        'Advanced charting',
        'Portfolio management',
        'Market depth analysis'
      ]),
    },
    {
      name: 'Derivatives Markets',
      category: 'derivatives',
      description: 'Futures and options trading infrastructure with risk management tools.',
      features: JSON.stringify([
        'Options trading',
        'Futures contracts',
        'Risk analytics',
        'Hedging strategies'
      ]),
    },
    {
      name: 'Fixed Income Markets',
      category: 'fixed_income',
      description: 'Bond trading platforms and yield analytics for institutional investors.',
      features: JSON.stringify([
        'Bond trading',
        'Yield calculations',
        'Credit ratings',
        'Duration analysis'
      ]),
    },
    {
      name: 'Commodities Markets',
      category: 'commodities',
      description: 'Commodity derivatives and trading analytics for energy, metals, and agriculture.',
      features: JSON.stringify([
        'Commodity futures',
        'Spot trading',
        'Price discovery',
        'Storage analytics'
      ]),
    },
  ];

  for (const product of products) {
    await prisma.marketProduct.upsert({
      where: { id: product.name },
      update: {},
      create: product,
    });
  }

  console.log('Market products created');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
