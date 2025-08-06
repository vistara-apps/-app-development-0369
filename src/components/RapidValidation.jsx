import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateValidationPlan } from '../services/openai';
import { Zap, Target, Clock, CheckCircle, AlertCircle, TrendingUp, Users } from 'lucide-react';

function RapidValidation() {
  const { state } = useApp();
  const [selectedProblem, setSelectedProblem] = useState('');
  const [selectedSegment, setSelectedSegment] = useState('');
  const [validationPlan, setValidationPlan] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [validationResults, setValidationResults] = useState([]);

  const generatePlan = async () => {
    if (!selectedProblem || !selectedSegment) {
      alert('Please select both a problem and market segment');
      return;
    }

    const problem = state.problems.find(p => p.name === selectedProblem);
    const segment = state.marketSegments.find(s => s.name === selectedSegment);

    if (!problem || !segment) {
      alert('Selected problem or segment not found');
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateValidationPlan(problem, segment);
      setValidationPlan(result);
    } catch (error) {
      console.error('Error generating validation plan:', error);
      alert('Failed to generate validation plan. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const addValidationResult = (testName, result) => {
    setValidationResults(prev => [
      ...prev,
      {
        testName,
        result,
        timestamp: new Date().toISOString()
      }
    ]);
  };

  const getSuccessColor = (success) => {
    if (success === 'success') return 'text-green-600 bg-green-100';
    if (success === 'partial') return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Rapid Validation</h1>
        <p className="text-gray-600">
          Test and validate your business ideas quickly with structured experiments
        </p>
      </div>

      {/* Selection Form */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Create Validation Plan</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Problem to Validate
            </label>
            <select
              value={selectedProblem}
              onChange={(e) => setSelectedProblem(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Choose a problem...</option>
              {state.problems.map((problem, index) => (
                <option key={index} value={problem.name}>
                  {problem.name} (Priority: {problem.priority})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Target Segment
            </label>
            <select
              value={selectedSegment}
              onChange={(e) => setSelectedSegment(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Choose a segment...</option>
              {state.marketSegments.map((segment, index) => (
                <option key={index} value={segment.name}>
                  {segment.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={generatePlan}
          disabled={isGenerating || !selectedProblem || !selectedSegment}
          className="px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? 'Generating Plan...' : 'Generate Validation Plan'}
        </button>

        {(state.problems.length === 0 || state.marketSegments.length === 0) && (
          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-800 text-sm">
              You need to prioritize problems and analyze market segments before creating validation plans.
            </p>
          </div>
        )}
      </div>

      {/* Validation Plan */}
      {validationPlan && (
        <div className="space-y-8">
          {/* Plan Overview */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Validation Plan Overview</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-600">Timeline</p>
                <p className="text-lg font-bold text-gray-900">{validationPlan.timeline || '2-4 weeks'}</p>
              </div>
              
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-600">Success Criteria</p>
                <p className="text-lg font-bold text-gray-900">{validationPlan.successCriteria || '70% validation'}</p>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-600">Target Users</p>
                <p className="text-lg font-bold text-gray-900">{validationPlan.targetUsers || '50-100 users'}</p>
              </div>
            </div>

            <div className="prose max-w-none">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Plan Summary</h3>
              <p className="text-gray-600">{validationPlan.summary}</p>
            </div>
          </div>

          {/* MVP Suggestions */}
          {validationPlan.mvpSuggestions && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">MVP Suggestions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {validationPlan.mvpSuggestions.map((mvp, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{mvp.type}</h3>
                    <p className="text-gray-600 mb-3">{mvp.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Effort:</span>
                        <span className="font-medium">{mvp.effort}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Timeline:</span>
                        <span className="font-medium">{mvp.timeline}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Cost:</span>
                        <span className="font-medium">{mvp.cost}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Testing Methods */}
          {validationPlan.testingMethods && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Testing Methods</h2>
              <div className="space-y-6">
                {validationPlan.testingMethods.map((method, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{method.name}</h3>
                        <p className="text-gray-600 mt-1">{method.description}</p>
                      </div>
                      <button
                        onClick={() => addValidationResult(method.name, 'pending')}
                        className="px-3 py-1 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors"
                      >
                        Start Test
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Steps</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {method.steps?.map((step, i) => (
                            <li key={i} className="flex items-start">
                              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Success Metrics</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {method.metrics?.map((metric, i) => (
                            <li key={i}>{metric}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Resources Needed</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {method.resources?.map((resource, i) => (
                            <li key={i}>{resource}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Validation Results */}
          {validationResults.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Validation Results</h2>
              <div className="space-y-4">
                {validationResults.map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full mr-3 ${getSuccessColor(result.result)}`}></div>
                      <div>
                        <h3 className="font-medium text-gray-900">{result.testName}</h3>
                        <p className="text-sm text-gray-600">
                          {new Date(result.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => addValidationResult(result.testName, 'success')}
                        className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-lg hover:bg-green-200 transition-colors"
                      >
                        Success
                      </button>
                      <button
                        onClick={() => addValidationResult(result.testName, 'partial')}
                        className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-lg hover:bg-yellow-200 transition-colors"
                      >
                        Partial
                      </button>
                      <button
                        onClick={() => addValidationResult(result.testName, 'failed')}
                        className="px-3 py-1 bg-red-100 text-red-800 text-sm rounded-lg hover:bg-red-200 transition-colors"
                      >
                        Failed
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Empty State */}
      {!validationPlan && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Validation Plan Yet</h3>
          <p className="text-gray-600 mb-6">
            Select a problem and market segment to generate a structured validation plan
          </p>
        </div>
      )}
    </div>
  );
}

export default RapidValidation;