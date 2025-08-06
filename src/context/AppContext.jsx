import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  personas: [],
  marketSegments: [],
  problems: [],
  currentStep: 0,
  isOnboarded: false,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'ADD_PERSONA':
      return { ...state, personas: [...state.personas, action.payload] };
    case 'UPDATE_PERSONA':
      return {
        ...state,
        personas: state.personas.map(p => 
          p.id === action.payload.id ? action.payload : p
        )
      };
    case 'SET_MARKET_SEGMENTS':
      return { ...state, marketSegments: action.payload };
    case 'SET_PROBLEMS':
      return { ...state, problems: action.payload };
    case 'SET_CURRENT_STEP':
      return { ...state, currentStep: action.payload };
    case 'SET_ONBOARDED':
      return { ...state, isOnboarded: action.payload };
    case 'RESET_APP':
      return initialState;
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}