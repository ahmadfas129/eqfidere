'use client';

import { useTranslations } from 'next-intl';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { FaCheck } from 'react-icons/fa';

export default function PricingPage() {
  const t = useTranslations('pricing');
  const { data: session } = useSession();
  const router = useRouter();

  const handleSubscribe = async (plan: string, priceId: string) => {
    if (!session) {
      router.push('/login');
      return;
    }

    try {
      const response = await fetch('/api/stripe/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, priceId }),
      });

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const plans = [
    {
      name: t('starter.name'),
      price: t('starter.price'),
      priceId: 'price_starter', // Replace with actual Stripe Price ID
      features: [
        t('starter.features.insights'),
        t('starter.features.dataAccess'),
        'Email support',
        'Basic market analytics',
      ],
      color: 'primary',
    },
    {
      name: t('professional.name'),
      price: t('professional.price'),
      priceId: 'price_professional', // Replace with actual Stripe Price ID
      features: [
        t('professional.features.analytics'),
        t('professional.features.dashboards'),
        'Priority email support',
        'API access',
        'Custom reports',
      ],
      color: 'accent',
      popular: true,
    },
    {
      name: t('enterprise.name'),
      price: t('enterprise.price'),
      priceId: 'price_enterprise', // Replace with actual Stripe Price ID
      features: [
        t('enterprise.features.fullAccess'),
        t('enterprise.features.institutional'),
        t('enterprise.features.support'),
        'Dedicated account manager',
        'Custom integrations',
        'On-premise deployment',
      ],
      color: 'secondary',
    },
  ];

  return (
    <div className="py-16">
      <div className="container-custom">
        <h1 className="text-5xl font-bold text-center mb-6 text-primary">
          {t('title')}
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Choose the perfect plan for your investment needs
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`card relative ${
                plan.popular ? 'ring-4 ring-accent scale-105 shadow-2xl' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-3xl font-bold mb-4">{plan.name}</h3>
                <div className="text-5xl font-bold text-primary mb-2">
                  {plan.price.split('/')[0]}
                </div>
                <div className="text-gray-600">{plan.price.split('/')[1]}</div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <FaCheck className="text-accent mr-2 mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan.name, plan.priceId)}
                className={`w-full py-3 rounded-md font-semibold transition ${
                  plan.popular
                    ? 'bg-accent text-white hover:bg-opacity-90'
                    : 'bg-primary text-white hover:bg-opacity-90'
                }`}
              >
                {t('subscribe')}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-light p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-6 text-center text-primary">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">Can I change my plan later?</h3>
              <p className="text-gray-600">
                Yes, you can upgrade or downgrade your plan at any time from your dashboard.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">What payment methods do you accept?</h3>
              <p className="text-gray-600">
                We accept all major credit cards, debit cards, and bank transfers via Stripe.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">Is there a free trial?</h3>
              <p className="text-gray-600">
                Contact our sales team for a 14-day free trial of any plan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
