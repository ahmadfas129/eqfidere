'use client';

import { useTranslations } from 'next-intl';
import { FaBuilding, FaNetworkWired, FaShieldAlt, FaEye, FaCog } from 'react-icons/fa';

export default function ServicesPage() {
  const t = useTranslations('services');

  const services = [
    {
      icon: <FaBuilding className="text-5xl text-primary" />,
      title: t('listings'),
      description: 'Access to global capital markets through listing services for equities, bonds, and investment funds'
    },
    {
      icon: <FaNetworkWired className="text-5xl text-accent" />,
      title: t('infrastructure'),
      description: 'State-of-the-art trading infrastructure with low-latency execution and high availability'
    },
    {
      icon: <FaShieldAlt className="text-5xl text-highlight" />,
      title: t('clearing'),
      description: 'Comprehensive clearing and settlement services ensuring secure transaction processing'
    },
    {
      icon: <FaEye className="text-5xl text-secondary" />,
      title: t('surveillance'),
      description: 'Advanced market surveillance systems to maintain fair and orderly markets'
    },
    {
      icon: <FaCog className="text-5xl text-primary" />,
      title: t('technology'),
      description: 'Cutting-edge exchange technology solutions for financial institutions worldwide'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-6">{t('title')}</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Comprehensive exchange services for capital markets participants
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card text-center">
                <div className="flex justify-center mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-light">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Why Choose EQFIDERE?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold mb-4 text-primary">Global Reach</h3>
              <p className="text-gray-600">
                Connect to markets worldwide with our extensive network of exchanges and trading venues
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold mb-4 text-primary">Proven Technology</h3>
              <p className="text-gray-600">
                Industry-leading trading technology with 99.99% uptime and microsecond latency
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold mb-4 text-primary">Regulatory Compliance</h3>
              <p className="text-gray-600">
                Fully compliant with global regulatory standards and best practices
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold mb-4 text-primary">24/7 Support</h3>
              <p className="text-gray-600">
                Round-the-clock technical and operational support for all clients
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
