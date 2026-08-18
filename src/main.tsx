import React, { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import AuthGate from './components/AuthGate.tsx';
import CafeAI from './components/CafeAI.tsx';
import { fetchMenu } from './lib/supabaseRest';
import type { MenuItem } from './types';
import './index.css';

function AuthenticatedApp() {
  const [menu, setMenu] = useState<MenuItem[]>([]);

  useEffect(() => {
    void fetchMenu().then(setMenu).catch(() => setMenu([]));
  }, []);

  return (
    <>
      <App />
      <CafeAI menu={menu} />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthGate>
      <AuthenticatedApp />
    </AuthGate>
  </StrictMode>,
);
