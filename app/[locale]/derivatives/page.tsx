'use client';

import { FaChartLine, FaCalculator, FaShieldAlt } from 'react-icons/fa';

export default function DerivativesPage() {
  return (
    <div className="py-16">
      <div className="container-custom">
        <h1 className="text-5xl font-bold text-center mb-6 text-primary">
          Derivatives Markets
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Advanced derivatives trading infrastructure for futures, options, and structured products
        </p>

        {/* Product Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="card">
            <FaChartLine className="text-5xl text-primary mb-4" />
            <h2 className="text-2xl font-bold mb-3">Futures Trading</h2>
            <p className="text-gray-600 mb-4">
              Trade a wide range of futures contracts across equity indices, commodities, 
              currencies, and interest rates.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Index futures</li>
              <li>Commodity futures</li>
              <li>Currency futures</li>
              <li>Interest rate futures</li>
            </ul>
          </div>

          <div className="card">
            <FaCalculator className="text-5xl text-accent mb-4" />
            <h2 className="text-2xl font-bold mb-3">Options Markets</h2>
            <p className="text-gray-600 mb-4">
              Comprehensive options trading platform with advanced strategies and 
              risk management tools.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Equity options</li>
              <li>Index options</li>
              <li>ETF options</li>
              <li>Complex strategies</li>
            </ul>
          </div>

          <div className="card">
            <FaShieldAlt className="text-5xl text-highlight mb-4" />
            <h2 className="text-2xl font-bold mb-3">Risk Management</h2>
            <p className="text-gray-600 mb-4">
              Sophisticated risk analytics and hedging tools for portfolio protection 
              and optimization.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Value at Risk (VaR)</li>
              <li>Greeks calculation</li>
              <li>Scenario analysis</li>
              <li>Margin optimization</li>
            </ul>
          </div>
        </div>

        {/* Key Features */}
        <div className="bg-light p-8 rounded-lg mb-16">
          <h2 className="text-3xl font-bold mb-6 text-primary">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0 mt-1">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Ultra-Low Latency</h3>
                <p className="text-gray-600">
                  Microsecond order execution with co-location services available
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0 mt-1">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Deep Liquidity</h3>
                <p className="text-gray-600">
                  Access to global liquidity pools and market makers
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0 mt-1">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Advanced Order Types</h3>
                <p className="text-gray-600">
                  Support for complex order types and algorithmic trading strategies
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0 mt-1">
                ✓
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Regulatory Compliance</h3>
                <p className="text-gray-600">
                  Fully compliant with global derivatives regulations and reporting requirements
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Market Data */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="text-4xl font-bold text-primary mb-2">$2.5T</div>
            <div className="text-gray-600">Daily Derivatives Volume</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="text-4xl font-bold text-accent mb-2">5,000+</div>
            <div className="text-gray-600">Listed Contracts</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="text-4xl font-bold text-highlight mb-2">&lt;100μs</div>
            <div className="text-gray-600">Average Latency</div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white p-12 rounded-lg text-center">
          <h2 className="text-4xl font-bold mb-6">
            Start Trading Derivatives Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Access world-class derivatives markets with institutional-grade infrastructure
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-accent px-8 py-3 rounded-md font-semibold hover:bg-opacity-90 transition">
              Open Account
            </button>
            <button className="bg-white text-primary px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
