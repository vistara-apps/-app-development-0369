import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateMarketSegments } from '../services/openai';
import { Users, TrendingUp, DollarSign, Target, Zap, BarChart3 } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function MarketSegmentation() {
  const { state, dispatch } = useApp();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [businessInfo, setBusinessInfo] = useState({
    industry: '',
    businessModel: '',
    targetMarket: '',
    productType: '',
    stage: ''
  });

  const analyzeMarketSegments = async () => {
    if (state.personas.length === 0) {
      alert('Please create at least one persona first');
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await generateMarketSegments(state.personas, businessInfo);
      if (result.segments) {
        dispatch({ type: 'SET_MARKET_SEGMENTS', payload: result.segments });
      }
    } catch (error) {
      console.error('Error analyzing market segments:', error);
      alert('Failed to analyze market segments. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleInputChange = (field, value) => {
    setBusinessInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Prepare data for charts
  const pieData = state.marketSegments.map((segment, index) => ({
    name: segment.name,
    value: segment.size || 0,
    color: ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444'][index % 5]
  }));

  const barData = state.marketSegments.map(segment => ({
    name: segment.name,
    revenue: segment.averageRevenue || 0,
    growth: segment.growthRate || 0
  }));

  const COLORS = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Market Segmentation</h1>
        <p className="text-gray-600">
          Identify and analyze distinct market segments to prioritize your efforts
        </p>
      </div>

      {/* Business Info Form */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Business Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <select
            value={businessInfo.industry}
            onChange={(e) => handleInputChange('industry', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Select Industry</option>
            <option value="technology">Technology</option>
            <option value="healthcare">Healthcare</option>
            <option value="finance">Finance</option>
            <option value="education">Education</option>
            <option value="retail">Retail</option>
            <option value="manufacturing">Manufacturing</option>
            <option value="services">Services</option>
            <option value="other">Other</option>
          </select>

          <select
            value={businessInfo.businessModel}
            onChange={(e) => handleInputChange('businessModel', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Business Model</option>
            <option value="b2b">B2B</option>
            <option value="b2c">B2C</option>
            <option value="b2b2c">B2B2C</option>
            <option value="marketplace">Marketplace</option>
            <option value="saas">SaaS</option>
            <option value="ecommerce">E-commerce</option>
          </select>

          <input
            type="text"
            placeholder="Target Market"
            value={businessInfo.targetMarket}
            onChange={(e) => handleInputChange('targetMarket', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />

          <input
            type="text"
            placeholder="Product Type"
            value={businessInfo.productType}
            onChange={(e) => handleInputChange('productType', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />

          <select
            value={businessInfo.stage}
            onChange={(e) => handleInputChange('stage', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Business Stage</option>
            <option value="idea">Idea Stage</option>
            <option value="mvp">MVP</option>
            <option value="early">Early Stage</option>
            <option value="growth">Growth Stage</option>
            <option value="mature">Mature</option>
          </select>
        </div>

        <button
          onClick={analyzeMarketSegments}
          disabled={isAnalyzing || state.personas.length === 0}
          className="px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isAnalyzing ? 'Analyzing...' : 'Analyze Market Segments'}
        </button>

        {state.personas.length === 0 && (
          <p className="text-sm text-amber-600 mt-2">
            Please create at least one persona before analyzing market segments.
          </p>
        )}
      </div>

      {/* Market Segments Results */}
      {state.marketSegments.length > 0 && (
        <>
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Segments</p>
                  <p className="text-3xl font-bold text-gray-900">{state.marketSegments.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg. Growth Rate</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {state.marketSegments.reduce((acc, seg) => acc + (seg.growthRate || 0), 0) / state.marketSegments.length || 0}%
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Market Size</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {state.marketSegments.reduce((acc, seg) => acc + (seg.size || 0), 0).toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Market Size Distribution */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Size Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Revenue & Growth */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Potential & Growth Rate</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#3B82F6" name="Avg Revenue ($)" />
                  <Bar dataKey="growth" fill="#10B981" name="Growth Rate (%)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Segment Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Segment Analysis</h2>
            <div className="space-y-6">
              {state.marketSegments.map((segment, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{segment.name}</h3>
                      <p className="text-gray-600 mt-1">{segment.description}</p>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="text-center">
                        <p className="text-gray-500">Size</p>
                        <p className="font-semibold">{(segment.size || 0).toLocaleString()}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-gray-500">Growth</p>
                        <p className="font-semibold text-green-600">{segment.growthRate || 0}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-gray-500">Revenue</p>
                        <p className="font-semibold text-blue-600">${(segment.averageRevenue || 0).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Key Characteristics</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {segment.characteristics?.map((char, i) => (
                          <li key={i} className="flex items-center">
                            <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                            {char}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Pain Points</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {segment.painPoints?.map((pain, i) => (
                          <li key={i} className="flex items-center">
                            <div className="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
                            {pain}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Strategic Recommendations</h4>
                    <p className="text-sm text-gray-600">{segment.recommendations}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Empty State */}
      {state.marketSegments.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Market Segments Yet</h3>
          <p className="text-gray-600 mb-6">
            Fill in your business information and analyze your personas to identify market segments
          </p>
        </div>
      )}
    </div>
  );
}

export default MarketSegmentation;