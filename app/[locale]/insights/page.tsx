'use client';

import { FaFileAlt, FaLightbulb, FaChartBar } from 'react-icons/fa';

export default function InsightsPage() {
  const insights = [
    {
      category: 'Market Research',
      title: 'Global Equities Outlook 2026',
      date: 'March 2026',
      excerpt: 'Comprehensive analysis of global equity market trends and opportunities for institutional investors.',
    },
    {
      category: 'Economic Analysis',
      title: 'Central Bank Policies Impact on Markets',
      date: 'February 2026',
      excerpt: 'How monetary policy decisions across major economies are shaping market dynamics and investment strategies.',
    },
    {
      category: 'Industry Trends',
      title: 'Digital Assets in Traditional Finance',
      date: 'January 2026',
      excerpt: 'The convergence of digital assets and traditional financial markets creating new opportunities.',
    },
    {
      category: 'Trading Technology',
      title: 'AI in Algorithmic Trading',
      date: 'December 2025',
      excerpt: 'Examining how artificial intelligence is transforming trading strategies and market microstructure.',
    },
    {
      category: 'Market Research',
      title: 'ESG Investing Trends',
      date: 'November 2025',
      excerpt: 'The growth of environmental, social, and governance investing and its impact on capital allocation.',
    },
    {
      category: 'Regulatory Update',
      title: 'New Market Regulations 2026',
      date: 'October 2025',
      excerpt: 'Understanding the latest regulatory changes affecting global financial markets and trading operations.',
    },
  ];

  return (
    <div className="py-16">
      <div className="container-custom">
        <h1 className="text-5xl font-bold text-center mb-6 text-primary">
          Market Insights
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Expert analysis and research on capital markets, economics, and investment trends
        </p>

        {/* Featured Insight */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white p-12 rounded-lg mb-12">
          <div className="flex items-center mb-4">
            <FaLightbulb className="text-4xl mr-4" />
            <span className="text-accent font-semibold">FEATURED INSIGHT</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">
            The Future of Exchange Technology
          </h2>
          <p className="text-xl mb-6">
            An in-depth look at how cloud computing, artificial intelligence, and blockchain technology 
            are revolutionizing financial market infrastructure and trading systems.
          </p>
          <button className="bg-accent px-8 py-3 rounded-md font-semibold hover:bg-opacity-90 transition">
            Read Full Report
          </button>
        </div>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {insights.map((insight, index) => (
            <div key={index} className="card">
              <div className="flex items-center mb-3">
                <FaFileAlt className="text-primary mr-2" />
                <span className="text-sm text-accent font-semibold">{insight.category}</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{insight.title}</h3>
              <p className="text-sm text-gray-500 mb-3">{insight.date}</p>
              <p className="text-gray-600 mb-4">{insight.excerpt}</p>
              <button className="text-primary font-semibold hover:text-accent transition">
                Read More →
              </button>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-light p-8 rounded-lg text-center">
          <FaChartBar className="text-5xl text-primary mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4 text-primary">
            Subscribe to Market Insights
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Receive weekly market analysis, research reports, and investment insights directly to your inbox
          </p>
          <div className="flex justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-3 border border-gray-300 rounded-l-md w-80"
            />
            <button className="bg-primary text-white px-8 py-3 rounded-r-md hover:bg-opacity-90 transition font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
