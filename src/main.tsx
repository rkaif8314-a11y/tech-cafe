import React, { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import AuthGate from './components/AuthGate.tsx';
import CafeAI from './components/CafeAI.tsx';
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
        // Keep the demo menu available when the optional cloud data layer is
        // not configured or temporarily unavailable.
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
