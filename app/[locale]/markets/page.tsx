'use client';

import { useTranslations } from 'next-intl';
import { FaChartLine, FaExchangeAlt, FaDatabase, FaGlobe, FaArrowUp } from 'react-icons/fa';

export default function MarketsPage() {
  const t = useTranslations('markets');

  const markets = [
    {
      icon: <FaChartLine className="text-5xl text-primary" />,
      title: t('equities.title'),
      description: t('equities.description'),
      stats: ['10,000+ Listed Companies', '$5T Daily Volume', '50+ Exchanges']
    },
    {
      icon: <FaExchangeAlt className="text-5xl text-accent" />,
      title: t('derivatives.title'),
      description: t('derivatives.description'),
      stats: ['Futures Trading', 'Options Markets', 'Swaps & Forwards']
    },
    {
      icon: <FaDatabase className="text-5xl text-highlight" />,
      title: t('fixedIncome.title'),
      description: t('fixedIncome.description'),
      stats: ['Government Bonds', 'Corporate Bonds', 'Municipal Securities']
    },
    {
      icon: <FaGlobe className="text-5xl text-secondary" />,
      title: t('commodities.title'),
      description: t('commodities.description'),
      stats: ['Energy Markets', 'Precious Metals', 'Agricultural Products']
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-6">{t('title')}</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Access global capital markets with advanced trading infrastructure and real-time data
          </p>
        </div>
      </section>

      {/* Markets Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {markets.map((market, index) => (
              <div key={index} className="card">
                <div className="mb-4">{market.icon}</div>
                <h2 className="text-3xl font-bold mb-4">{market.title}</h2>
                <p className="text-gray-600 mb-6">{market.description}</p>
                <div className="space-y-2">
                  {market.stats.map((stat, idx) => (
                    <div key={idx} className="flex items-center text-primary">
                      <FaArrowUp className="mr-2" />
                      <span>{stat}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Market Data Section */}
      <section className="py-16 bg-light">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Real-Time Market Data
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl font-bold text-primary mb-2">$12.5T</div>
              <div className="text-gray-600">Daily Trading Volume</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl font-bold text-accent mb-2">150+</div>
              <div className="text-gray-600">Global Exchanges</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl font-bold text-highlight mb-2">24/7</div>
              <div className="text-gray-600">Market Coverage</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
