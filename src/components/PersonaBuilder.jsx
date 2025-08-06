import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generatePersonaInsights } from '../services/openai';
import { User, Briefcase, Heart, Brain, DollarSign, Target, Plus, Save } from 'lucide-react';

function PersonaBuilder() {
  const { state, dispatch } = useApp();
  const [currentPersona, setCurrentPersona] = useState({
    name: '',
    demographics: {
      age: '',
      gender: '',
      location: '',
      income: '',
      education: '',
      occupation: ''
    },
    psychographics: {
      values: '',
      interests: '',
      lifestyle: '',
      personality: ''
    },
    behaviors: {
      shoppingHabits: '',
      mediaConsumption: '',
      technologyUsage: '',
      decisionMaking: ''
    },
    painPoints: [],
    motivations: [],
    goals: []
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [newPainPoint, setNewPainPoint] = useState('');
  const [newMotivation, setNewMotivation] = useState('');
  const [newGoal, setNewGoal] = useState('');

  const handleInputChange = (section, field, value) => {
    setCurrentPersona(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const addListItem = (listType, value) => {
    if (value.trim()) {
      setCurrentPersona(prev => ({
        ...prev,
        [listType]: [...prev[listType], value.trim()]
      }));
      
      if (listType === 'painPoints') setNewPainPoint('');
      if (listType === 'motivations') setNewMotivation('');
      if (listType === 'goals') setNewGoal('');
    }
  };

  const removeListItem = (listType, index) => {
    setCurrentPersona(prev => ({
      ...prev,
      [listType]: prev[listType].filter((_, i) => i !== index)
    }));
  };

  const generateAIPersona = async () => {
    setIsGenerating(true);
    try {
      const result = await generatePersonaInsights(currentPersona);
      if (result.personas && result.personas.length > 0) {
        setCurrentPersona(result.personas[0]);
      }
    } catch (error) {
      console.error('Error generating persona:', error);
      alert('Failed to generate AI insights. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const savePersona = () => {
    if (!currentPersona.name) {
      alert('Please provide a name for the persona');
      return;
    }

    const persona = {
      ...currentPersona,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };

    dispatch({ type: 'ADD_PERSONA', payload: persona });
    
    // Reset form
    setCurrentPersona({
      name: '',
      demographics: {
        age: '',
        gender: '',
        location: '',
        income: '',
        education: '',
        occupation: ''
      },
      psychographics: {
        values: '',
        interests: '',
        lifestyle: '',
        personality: ''
      },
      behaviors: {
        shoppingHabits: '',
        mediaConsumption: '',
        technologyUsage: '',
        decisionMaking: ''
      },
      painPoints: [],
      motivations: [],
      goals: []
    });

    alert('Persona saved successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Persona Builder</h1>
        <p className="text-gray-600">
          Create detailed customer personas to better understand your target audience
        </p>
      </div>

      {/* Persona Form */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        {/* Basic Info */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <User className="w-5 h-5 text-gray-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Basic Information</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Persona Name"
              value={currentPersona.name}
              onChange={(e) => setCurrentPersona(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Demographics */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Briefcase className="w-5 h-5 text-gray-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Demographics</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Age Range (e.g., 25-35)"
              value={currentPersona.demographics.age}
              onChange={(e) => handleInputChange('demographics', 'age', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Gender"
              value={currentPersona.demographics.gender}
              onChange={(e) => handleInputChange('demographics', 'gender', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Location"
              value={currentPersona.demographics.location}
              onChange={(e) => handleInputChange('demographics', 'location', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Income Range"
              value={currentPersona.demographics.income}
              onChange={(e) => handleInputChange('demographics', 'income', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Education Level"
              value={currentPersona.demographics.education}
              onChange={(e) => handleInputChange('demographics', 'education', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Occupation"
              value={currentPersona.demographics.occupation}
              onChange={(e) => handleInputChange('demographics', 'occupation', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Psychographics */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Heart className="w-5 h-5 text-gray-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Psychographics</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <textarea
              placeholder="Values (what matters to them)"
              value={currentPersona.psychographics.values}
              onChange={(e) => handleInputChange('psychographics', 'values', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent h-24 resize-none"
            />
            <textarea
              placeholder="Interests & Hobbies"
              value={currentPersona.psychographics.interests}
              onChange={(e) => handleInputChange('psychographics', 'interests', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent h-24 resize-none"
            />
            <textarea
              placeholder="Lifestyle"
              value={currentPersona.psychographics.lifestyle}
              onChange={(e) => handleInputChange('psychographics', 'lifestyle', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent h-24 resize-none"
            />
            <textarea
              placeholder="Personality Traits"
              value={currentPersona.psychographics.personality}
              onChange={(e) => handleInputChange('psychographics', 'personality', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent h-24 resize-none"
            />
          </div>
        </div>

        {/* Behaviors */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Brain className="w-5 h-5 text-gray-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Behaviors</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <textarea
              placeholder="Shopping Habits"
              value={currentPersona.behaviors.shoppingHabits}
              onChange={(e) => handleInputChange('behaviors', 'shoppingHabits', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent h-24 resize-none"
            />
            <textarea
              placeholder="Media Consumption"
              value={currentPersona.behaviors.mediaConsumption}
              onChange={(e) => handleInputChange('behaviors', 'mediaConsumption', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent h-24 resize-none"
            />
            <textarea
              placeholder="Technology Usage"
              value={currentPersona.behaviors.technologyUsage}
              onChange={(e) => handleInputChange('behaviors', 'technologyUsage', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent h-24 resize-none"
            />
            <textarea
              placeholder="Decision Making Process"
              value={currentPersona.behaviors.decisionMaking}
              onChange={(e) => handleInputChange('behaviors', 'decisionMaking', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent h-24 resize-none"
            />
          </div>
        </div>

        {/* Pain Points */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Target className="w-5 h-5 text-gray-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Pain Points</h2>
          </div>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Add a pain point"
              value={newPainPoint}
              onChange={(e) => setNewPainPoint(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && addListItem('painPoints', newPainPoint)}
            />
            <button
              onClick={() => addListItem('painPoints', newPainPoint)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {currentPersona.painPoints.map((point, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span>{point}</span>
                <button
                  onClick={() => removeListItem('painPoints', index)}
                  className="text-red-600 hover:text-red-800"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Motivations */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <DollarSign className="w-5 h-5 text-gray-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Motivations</h2>
          </div>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Add a motivation"
              value={newMotivation}
              onChange={(e) => setNewMotivation(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && addListItem('motivations', newMotivation)}
            />
            <button
              onClick={() => addListItem('motivations', newMotivation)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {currentPersona.motivations.map((motivation, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span>{motivation}</span>
                <button
                  onClick={() => removeListItem('motivations', index)}
                  className="text-red-600 hover:text-red-800"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Goals */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Target className="w-5 h-5 text-gray-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Goals</h2>
          </div>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Add a goal"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && addListItem('goals', newGoal)}
            />
            <button
              onClick={() => addListItem('goals', newGoal)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {currentPersona.goals.map((goal, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span>{goal}</span>
                <button
                  onClick={() => removeListItem('goals', index)}
                  className="text-red-600 hover:text-red-800"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={generateAIPersona}
            disabled={isGenerating}
            className="flex-1 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? 'Generating...' : 'Generate AI Insights'}
          </button>
          <button
            onClick={savePersona}
            className="flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Persona
          </button>
        </div>
      </div>

      {/* Existing Personas */}
      {state.personas.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Personas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.personas.map((persona) => (
              <div key={persona.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-2">{persona.name}</h3>
                <p className="text-sm text-gray-600 mb-2">
                  {persona.demographics.age} • {persona.demographics.occupation}
                </p>
                <p className="text-sm text-gray-600">
                  {persona.painPoints.length} pain points • {persona.motivations.length} motivations
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default PersonaBuilder;