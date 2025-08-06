import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, Users, TrendingUp, Zap, ArrowRight, Check } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

function Hero() {
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handleSubscription = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const features = [
    {
      icon: Target,
      title: 'Persona Builder',
      description: 'Define your ideal customer profile with precision using our interactive guided process.'
    },
    {
      icon: Users,
      title: 'Market Segmentation',
      description: 'Automatically segment your target market and identify the most lucrative opportunities.'
    },
    {
      icon: TrendingUp,
      title: 'Problem Prioritization',
      description: 'Discover the most pressing problems your customers face and prioritize solutions.'
    },
    {
      icon: Zap,
      title: 'Rapid Validation',
      description: 'Test and iterate on your business ideas quickly with structured validation frameworks.'
    }
  ];

  const pricingFeatures = [
    'Unlimited Persona Creation',
    'AI-Powered Market Analysis',
    'Problem Prioritization Engine',
    'Validation Framework Templates',
    'Export Reports & Insights',
    'Priority Customer Support'
  ];

  if (paid) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              Welcome to Persona Insights!
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Your subscription is active. Start building your customer personas and discovering market opportunities.
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Go to Dashboard
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Define Your Ideal
            <span className="text-primary-600"> Customer Profile</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Quickly validate business ideas by defining customer personas, segmenting markets, 
            and identifying the most pressing problems to solve.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={handleSubscription}
              className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Start Free Trial - $29/month
            </button>
            <Link
              to="/dashboard"
              className="px-8 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              View Demo
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Pricing Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Pro Plan</h3>
            <div className="flex items-center justify-center">
              <span className="text-4xl font-bold text-gray-900">$29</span>
              <span className="text-gray-600 ml-2">/month</span>
            </div>
            <p className="text-gray-600 mt-2">Perfect for solo founders and startups</p>
          </div>

          <ul className="space-y-3 mb-8">
            {pricingFeatures.map((feature, index) => (
              <li key={index} className="flex items-center">
                <Check className="w-5 h-5 text-green-500 mr-3" />
                <span className="text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={handleSubscription}
            className="w-full px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
          >
            Subscribe Now
          </button>
          
          <p className="text-center text-sm text-gray-500 mt-4">
            7-day free trial • Cancel anytime
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;