import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Schriften werden lokal mitgeliefert (keine Verbindung zu Google Fonts)
import '@fontsource-variable/saira/wdth.css';
import '@fontsource-variable/saira/wdth-italic.css';
import './global.css';

import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
