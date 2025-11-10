import { createRoot } from 'react-dom/client';
import './index.css';

import App from './App.jsx';
import { Provider } from 'react-redux';
import { store } from './Store.js';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';


import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './i18n'; // i18n init

import "./Fonts/helvetica/Helvetica-Bold.ttf";
import "./Fonts/helvetica/Helvetica-BoldOblique.ttf";
import "./Fonts/helvetica/Helvetica-Oblique.ttf";

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </Provider>
);
