'use client';

import { FaCheckCircle, FaRocket, FaHandshake } from 'react-icons/fa';

export default function ListingsPage() {
  return (
    <div className="py-16">
      <div className="container-custom">
        <h1 className="text-5xl font-bold text-center mb-6 text-primary">
          Capital Market Listings
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Access global capital markets through EQFIDERE listing services
        </p>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="card text-center">
            <FaRocket className="text-5xl text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Growth Capital</h3>
            <p className="text-gray-600">
              Access institutional and retail investors to fund your growth ambitions
            </p>
          </div>

          <div className="card text-center">
            <FaCheckCircle className="text-5xl text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Brand Visibility</h3>
            <p className="text-gray-600">
              Enhance your corporate profile and market credibility through listing
            </p>
          </div>

          <div className="card text-center">
            <FaHandshake className="text-5xl text-highlight mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Expert Support</h3>
            <p className="text-gray-600">
              Dedicated listing advisors guiding you through every step of the process
            </p>
          </div>
        </div>

        {/* Listing Process */}
        <div className="bg-light p-8 rounded-lg mb-16">
          <h2 className="text-3xl font-bold mb-6 text-primary">Listing Process</h2>
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Initial Consultation</h3>
                <p className="text-gray-600">
                  Meet with our listing team to discuss your requirements and eligibility
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Due Diligence</h3>
                <p className="text-gray-600">
                  Complete regulatory and financial requirements for listing approval
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Listing Approval</h3>
                <p className="text-gray-600">
                  Receive approval and prepare for market debut
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Trading Commencement</h3>
                <p className="text-gray-600">
                  Your securities begin trading on our exchange platform
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6 text-primary">
            Ready to List Your Company?
          </h2>
          <button className="btn-primary text-lg px-8 py-4">
            Contact Listing Team
          </button>
        </div>
      </div>
    </div>
  );
}
