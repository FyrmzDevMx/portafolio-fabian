import React from 'react';
import {createRoot} from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '../tokens.css';
import '../base.css';
import './themes/portfolio/portfolio.css';
import './site.css';
import App from './App';

createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
