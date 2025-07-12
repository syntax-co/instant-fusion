import { useUser } from '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/router';
import { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  isLoading: false,
  theme: 'dark', // or 'dark'
};


function reducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  
  const router = useRouter()
  const {user,isLoading} = useUser()
  const [state, dispatch] = useReducer(reducer, initialState);

  const changePage = (path) => {
    router.push(path)
  }

  const handleLogin = () => {
    changePage('/api/auth/login?returnTo=/dashboard')
  }

  const handleLogOut = () => {
    changePage('/api/auth/logout?returnTo=/')
  }


  return (
    <AppContext.Provider value={{ 
      state,dispatch,
      user,
      isLoading,
      changePage,handleLogin,handleLogOut
      }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
