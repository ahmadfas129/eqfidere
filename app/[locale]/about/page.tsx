'use client';

import { FaGlobe, FaChartLine, FaShieldAlt, FaUsers } from 'react-icons/fa';

export default function AboutPage() {
  return (
    <div className="py-16">
      <div className="container-custom">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 text-primary">
            About EQFIDERE
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Leading the future of global capital markets with innovative exchange technology 
            and comprehensive market data solutions
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="card">
            <h2 className="text-3xl font-bold mb-4 text-primary">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To provide world-class exchange infrastructure and market data solutions that 
              empower investors, institutions, and issuers to participate in global capital 
              markets with confidence and efficiency.
            </p>
          </div>

          <div className="card">
            <h2 className="text-3xl font-bold mb-4 text-primary">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              To be the premier global exchange technology platform, connecting capital markets 
              worldwide through innovative technology, transparent operations, and unwavering 
              commitment to market integrity.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="card text-center">
              <FaGlobe className="text-5xl text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Global Reach</h3>
              <p className="text-gray-600">
                Connecting markets and participants across continents
              </p>
            </div>

            <div className="card text-center">
              <FaChartLine className="text-5xl text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Innovation</h3>
              <p className="text-gray-600">
                Pioneering cutting-edge technology for capital markets
              </p>
            </div>

            <div className="card text-center">
              <FaShieldAlt className="text-5xl text-highlight mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Integrity</h3>
              <p className="text-gray-600">
                Maintaining the highest standards of market integrity
              </p>
            </div>

            <div className="card text-center">
              <FaUsers className="text-5xl text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Partnership</h3>
              <p className="text-gray-600">
                Building lasting relationships with our clients
              </p>
            </div>
          </div>
        </div>

        {/* Company Stats */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white p-12 rounded-lg mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">
            EQFIDERE by the Numbers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">$12.5T</div>
              <div className="text-xl">Daily Trading Volume</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">150+</div>
              <div className="text-xl">Connected Exchanges</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">10,000+</div>
              <div className="text-xl">Listed Securities</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">24/7</div>
              <div className="text-xl">Market Coverage</div>
            </div>
          </div>
        </div>

        {/* History */}
        <div className="card">
          <h2 className="text-3xl font-bold mb-6 text-primary">Our Story</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Founded in 2020, EQFIDERE emerged from a vision to democratize access to global 
              capital markets through innovative technology and transparent market infrastructure.
            </p>
            <p>
              Today, we operate one of the world's most advanced exchange platforms, serving 
              institutional investors, retail traders, and corporate issuers across six continents.
            </p>
            <p>
              Our commitment to market integrity, technological innovation, and customer service 
              has made us a trusted partner for thousands of market participants worldwide.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold mb-6 text-primary">
            Join Us in Shaping the Future of Finance
          </h2>
          <div className="flex justify-center space-x-4">
            <button className="btn-primary">
              Get Started
            </button>
            <button className="btn-secondary">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
