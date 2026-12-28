import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import './demos.css';
import {BodegaDemo} from './BodegaDemo';
import {VeterinariaDemo} from './VeterinariaDemo';
import {HotelDemo} from './HotelDemo';

const rootEl = document.getElementById('root');
if (rootEl) {
  const site =
    new URLSearchParams(window.location.search).get('site') || rootEl.dataset.site || 'bodega';

  const View =
    site === 'veterinaria' ? VeterinariaDemo : site === 'hotel' ? HotelDemo : BodegaDemo;

  createRoot(rootEl).render(
    <StrictMode>
      <View />
    </StrictMode>,
  );
}
