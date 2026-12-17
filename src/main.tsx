import React, { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { AuthGate } from './components/Auth/AuthGate';
import CafeAI from './components/CafeAI';
import { fetchMenu } from './lib/supabaseRest';
import { INITIAL_MENU_ITEMS } from './data/mockData';
import type { MenuItem } from './types';
import './index.css';

function AuthenticatedApp() {
  const [menu, setMenu] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);

  useEffect(() => {
    let cancelled = false;

    void fetchMenu()
      .then((cloudMenu) => {
        if (!cancelled && cloudMenu.length) setMenu(cloudMenu);
      })
      .catch(() => {
        // Keep the demo menu available if cloud data is unavailable.
      });

    return () => {
      cancelled = true;
    };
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
