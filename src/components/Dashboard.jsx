import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Target, Users, TrendingUp, Zap, Plus, ArrowRight } from 'lucide-react';

function Dashboard() {
  const { state } = useApp();
  const { personas, marketSegments, problems } = state;

  const stats = [
    {
      label: 'Active Personas',
      value: personas.length,
      icon: Target,
      color: 'text-blue-600 bg-blue-100',
      link: '/persona-builder'
    },
    {
      label: 'Market Segments',
      value: marketSegments.length,
      icon: Users,
      color: 'text-green-600 bg-green-100',
      link: '/market-segmentation'
    },
    {
      label: 'Priority Problems',
      value: problems.length,
      icon: TrendingUp,
      color: 'text-purple-600 bg-purple-100',
      link: '/problem-prioritization'
    },
    {
      label: 'Validation Tests',
      value: 0,
      icon: Zap,
      color: 'text-orange-600 bg-orange-100',
      link: '/rapid-validation'
    }
  ];

  const quickActions = [
    {
      title: 'Create New Persona',
      description: 'Define a new customer persona for your target market',
      icon: Target,
      link: '/persona-builder',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'Analyze Market Segments',
      description: 'Discover new market opportunities and segments',
      icon: Users,
      link: '/market-segmentation',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'Prioritize Problems',
      description: 'Find the most pressing problems to solve',
      icon: TrendingUp,
      link: '/problem-prioritization',
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      title: 'Start Validation',
      description: 'Create and run validation experiments',
      icon: Zap,
      link: '/rapid-validation',
      color: 'bg-orange-500 hover:bg-orange-600'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">
          Overview of your customer personas, market segments, and validation progress
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link
              key={index}
              to={stat.link}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                to={action.link}
                className={`${action.color} text-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all transform hover:scale-105`}
              >
                <Icon className="w-8 h-8 mb-3" />
                <h3 className="text-lg font-semibold mb-2">{action.title}</h3>
                <p className="text-sm opacity-90">{action.description}</p>
                <ArrowRight className="w-5 h-5 mt-3" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        {personas.length === 0 && marketSegments.length === 0 && problems.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Get Started</h3>
            <p className="text-gray-600 mb-4">
              Create your first persona to begin understanding your target market
            </p>
            <Link
              to="/persona-builder"
              className="inline-flex items-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
            >
              Create First Persona
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {personas.slice(-3).map((persona, index) => (
              <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{persona.name}</p>
                  <p className="text-sm text-gray-600">Persona created</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;