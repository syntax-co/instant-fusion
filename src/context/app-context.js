import { useUser } from '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/router';
import { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const sendToTheGiver = async (command, data, opts = {}) => {
  const endpoint = process.env.NEXT_PUBLIC_BACKEND_URL + '/command';
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(opts.headers || {}),
    },
    body: JSON.stringify({ command, data }),
    signal: opts.signal,
    ...opts.fetch,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new Error(`the-giver error ${res.status}: ${text}`);
  }

  return (await res.json()).response;
};

export function AppProvider({ children }) {
  
  const router = useRouter()
  const {user,isLoading} = useUser()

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
      user,isLoading,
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
