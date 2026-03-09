'use client';

import { useTranslations } from 'next-intl';
import { FaDatabase, FaChartLine, FaClock, FaDownload, FaBrain } from 'react-icons/fa';

export default function AnalyticsPage() {
  const t = useTranslations('analytics');

  const products = [
    {
      icon: <FaClock />,
      title: t('realtime'),
      description: 'Ultra-low latency market data feeds with millisecond updates for real-time trading decisions.',
      features: ['Level 2 market depth', 'Tick-by-tick data', 'Order book snapshots'],
    },
    {
      icon: <FaDatabase />,
      title: t('historical'),
      description: 'Comprehensive historical market data spanning decades for backtesting and research.',
      features: ['OHLCV data', 'Corporate actions', 'Tick history'],
    },
    {
      icon: <FaChartLine />,
      title: t('dashboards'),
      description: 'Interactive analytics dashboards providing insights into market trends and trading patterns.',
      features: ['Custom indicators', 'Technical analysis', 'Performance metrics'],
    },
    {
      icon: <FaDownload />,
      title: t('index'),
      description: 'Benchmark index data and analytics for portfolio performance measurement.',
      features: ['Index constituents', 'Rebalancing data', 'Performance attribution'],
    },
    {
      icon: <FaBrain />,
      title: t('intelligence'),
      description: 'AI-powered investment intelligence tools for data-driven decision making.',
      features: ['Sentiment analysis', 'Pattern recognition', 'Predictive analytics'],
    },
  ];

  return (
    <div className="py-16">
      <div className="container-custom">
        <h1 className="text-5xl font-bold text-center mb-6 text-primary">
          {t('title')}
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Institutional-grade market data and analytics powering informed investment decisions
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {products.map((product, index) => (
            <div key={index} className="card">
              <div className="flex items-center mb-4">
                <div className="text-4xl text-primary mr-4">{product.icon}</div>
                <h2 className="text-2xl font-semibold">{product.title}</h2>
              </div>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {product.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* API Access */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white p-12 rounded-lg text-center">
          <h2 className="text-4xl font-bold mb-6">API Access Available</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Integrate our market data directly into your applications with our RESTful and WebSocket APIs
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-white text-primary px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition">
              View Documentation
            </button>
            <button className="bg-accent px-8 py-3 rounded-md font-semibold hover:bg-opacity-90 transition">
              Get API Key
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
