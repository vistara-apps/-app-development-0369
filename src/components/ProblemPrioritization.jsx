import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { prioritizeProblems } from '../services/openai';
import { AlertTriangle, TrendingUp, DollarSign, Users, Target, Zap } from 'lucide-react';

function ProblemPrioritization() {
  const { state, dispatch } = useApp();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeProblemPriority = async () => {
    if (state.personas.length === 0 || state.marketSegments.length === 0) {
      alert('Please create personas and analyze market segments first');
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await prioritizeProblems(state.marketSegments, state.personas);
      if (result.problems) {
        dispatch({ type: 'SET_PROBLEMS', payload: result.problems });
      }
    } catch (error) {
      console.error('Error prioritizing problems:', error);
      alert('Failed to prioritize problems. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getImpactIcon = (impact) => {
    const score = parseInt(impact) || 0;
    if (score >= 8) return <TrendingUp className="w-5 h-5 text-red-600" />;
    if (score >= 6) return <TrendingUp className="w-5 h-5 text-yellow-600" />;
    return <TrendingUp className="w-5 h-5 text-green-600" />;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Problem Prioritization</h1>
        <p className="text-gray-600">
          Identify and prioritize the most pressing problems your customers face
        </p>
      </div>

      {/* Analysis Trigger */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Problem Analysis</h2>
            <p className="text-gray-600">
              Analyze your personas and market segments to identify high-impact problems
            </p>
          </div>
          <button
            onClick={analyzeProblemPriority}
            disabled={isAnalyzing || state.personas.length === 0 || state.marketSegments.length === 0}
            className="px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze Problems'}
          </button>
        </div>

        {(state.personas.length === 0 || state.marketSegments.length === 0) && (
          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-800 text-sm">
              You need to create personas and analyze market segments before prioritizing problems.
            </p>
          </div>
        )}
      </div>

      {/* Problems Results */}
      {state.problems.length > 0 && (
        <>
          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Problems</p>
                  <p className="text-3xl font-bold text-gray-900">{state.problems.length}</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">High Priority</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {state.problems.filter(p => p.priority === 'High').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg. Impact Score</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {(state.problems.reduce((acc, p) => acc + (parseInt(p.impactScore) || 0), 0) / state.problems.length || 0).toFixed(1)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Market Size</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {(state.problems.reduce((acc, p) => acc + (parseInt(p.marketSize) || 0), 0)).toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Problems List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Prioritized Problems</h2>
            
            <div className="space-y-6">
              {state.problems.map((problem, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  {/* Problem Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{problem.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(problem.priority)}`}>
                          {problem.priority} Priority
                        </span>
                        <div className="flex items-center">
                          {getImpactIcon(problem.impactScore)}
                          <span className="ml-1 text-sm font-medium">Impact: {problem.impactScore}/10</span>
                        </div>
                      </div>
                      <p className="text-gray-600">{problem.description}</p>
                    </div>
                  </div>

                  {/* Problem Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-center mb-1">
                        <TrendingUp className="w-4 h-4 text-gray-600 mr-1" />
                        <span className="text-sm font-medium text-gray-600">Frequency</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{problem.frequency || 'N/A'}</p>
                    </div>

                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-center mb-1">
                        <DollarSign className="w-4 h-4 text-gray-600 mr-1" />
                        <span className="text-sm font-medium text-gray-600">Willingness to Pay</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">${problem.willingnessToPay || 'N/A'}</p>
                    </div>

                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-center mb-1">
                        <Users className="w-4 h-4 text-gray-600 mr-1" />
                        <span className="text-sm font-medium text-gray-600">Market Size</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{(problem.marketSize || 0).toLocaleString()}</p>
                    </div>

                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-center mb-1">
                        <Target className="w-4 h-4 text-gray-600 mr-1" />
                        <span className="text-sm font-medium text-gray-600">Competition</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{problem.competitionLevel || 'N/A'}</p>
                    </div>
                  </div>

                  {/* Affected Segments */}
                  {problem.affectedSegments && (
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">Affected Market Segments</h4>
                      <div className="flex flex-wrap gap-2">
                        {problem.affectedSegments.map((segment, i) => (
                          <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                            {segment}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Solution Opportunities */}
                  {problem.solutionOpportunities && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-medium text-green-900 mb-2">Solution Opportunities</h4>
                      <p className="text-sm text-green-800">{problem.solutionOpportunities}</p>
                    </div>
                  )}

                  {/* Next Steps */}
                  {problem.recommendedNextSteps && (
                    <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Recommended Next Steps</h4>
                      <ul className="text-sm text-blue-800 space-y-1">
                        {problem.recommendedNextSteps.map((step, i) => (
                          <li key={i} className="flex items-start">
                            <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Empty State */}
      {state.problems.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Problems Analyzed Yet</h3>
          <p className="text-gray-600 mb-6">
            Complete your personas and market segmentation to identify priority problems
          </p>
        </div>
      )}
    </div>
  );
}

export default ProblemPrioritization;