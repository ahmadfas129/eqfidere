'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { FaChartLine, FaDatabase, FaExchangeAlt, FaGlobe } from 'react-icons/fa';

export default function HomePage() {
  const t = useTranslations();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-6">
            {t('hero.title')}
          </h1>
          <p className="text-xl mb-8 max-w-4xl mx-auto">
            {t('hero.subtitle')}
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/markets" className="btn-accent">
              {t('hero.exploreMarkets')}
            </Link>
            <Link href="/analytics" className="bg-white text-primary px-6 py-3 rounded-md hover:bg-gray-100 transition font-semibold">
              {t('hero.viewData')}
            </Link>
          </div>
        </div>
      </section>

      {/* Markets Overview */}
      <section className="py-16 bg-light">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            {t('markets.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card">
              <div className="text-4xl text-primary mb-4">
                <FaChartLine />
              </div>
              <h3 className="text-2xl font-semibold mb-3">
                {t('markets.equities.title')}
              </h3>
              <p className="text-gray-600">
                {t('markets.equities.description')}
              </p>
            </div>

            <div className="card">
              <div className="text-4xl text-accent mb-4">
                <FaExchangeAlt />
              </div>
              <h3 className="text-2xl font-semibold mb-3">
                {t('markets.derivatives.title')}
              </h3>
              <p className="text-gray-600">
                {t('markets.derivatives.description')}
              </p>
            </div>

            <div className="card">
              <div className="text-4xl text-highlight mb-4">
                <FaDatabase />
              </div>
              <h3 className="text-2xl font-semibold mb-3">
                {t('markets.fixedIncome.title')}
              </h3>
              <p className="text-gray-600">
                {t('markets.fixedIncome.description')}
              </p>
            </div>

            <div className="card">
              <div className="text-4xl text-secondary mb-4">
                <FaGlobe />
              </div>
              <h3 className="text-2xl font-semibold mb-3">
                {t('markets.commodities.title')}
              </h3>
              <p className="text-gray-600">
                {t('markets.commodities.description')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Exchange Services */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            {t('services.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white border-2 border-primary p-6 rounded-lg hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2 text-primary">
                {t('services.listings')}
              </h3>
            </div>
            <div className="bg-white border-2 border-primary p-6 rounded-lg hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2 text-primary">
                {t('services.infrastructure')}
              </h3>
            </div>
            <div className="bg-white border-2 border-primary p-6 rounded-lg hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2 text-primary">
                {t('services.clearing')}
              </h3>
            </div>
            <div className="bg-white border-2 border-primary p-6 rounded-lg hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2 text-primary">
                {t('services.surveillance')}
              </h3>
            </div>
            <div className="bg-white border-2 border-primary p-6 rounded-lg hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2 text-primary">
                {t('services.technology')}
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Data & Analytics */}
      <section className="py-16 bg-light">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            {t('analytics.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                {t('analytics.realtime')}
              </h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                {t('analytics.historical')}
              </h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                {t('analytics.dashboards')}
              </h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                {t('analytics.index')}
              </h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                {t('analytics.intelligence')}
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8">
            Join thousands of investors and institutions using EQFIDERE
          </p>
          <Link href="/pricing" className="btn-accent">
            View Pricing Plans
          </Link>
        </div>
      </section>
    </div>
  );
}
