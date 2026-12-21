import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'fader-ui';
import { App } from './App.tsx';
import './styles/site.css';

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root');
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
