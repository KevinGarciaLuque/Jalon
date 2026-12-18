import { Component, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { Loading } from './components.jsx';
import { lazyPage } from './lib.js';
import UpdateBar from './UpdateBar.jsx';
import { reportError, watchErrors } from './errors.js';
import { setupDiag } from './diag.js';

// Se descargan solo si se abren (la app normal no los necesita)
const Track = lazyPage(() => import('./Track.jsx'));
const Legal = lazyPage(() => import('./Legal.jsx'));

const path = window.location.pathname;
// /t/<código>: seguimiento público de un viaje compartido · /terminos, /privacidad y /eliminar-cuenta: páginas legales
const shared = path.match(/^\/t\/([\w-]{8,40})$/);
const view = shared ? <Track token={shared[1]} /> : path === '/terminos' ? <Legal doc="terms" /> : path === '/privacidad' ? <Legal doc="privacy" /> : path === '/eliminar-cuenta' ? <Legal doc="delete" /> : <App />;

// Si una pantalla falla, en vez de quedar en blanco se ofrece recargar (el error ya se reportó)
class Crash extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="crash" role="alert">
        <h2>Algo salió mal</h2>
        <p className="muted">Ya nos llegó el aviso. Recarga la app para seguir.</p>
        <button className="primary" onClick={() => window.location.reload()}>Recargar</button>
      </div>
    );
  }
}

watchErrors();
setupDiag();
const root = createRoot(document.getElementById('root'), {
  onCaughtError: (e) => reportError(e, 'render'),
  onUncaughtError: (e) => reportError(e, 'render'),
});
// La barra «Actualizar» solo en la versión publicada (el servidor de desarrollo ya recarga solo)
root.render(<><Crash><Suspense fallback={<Loading />}>{view}</Suspense></Crash>{import.meta.env.PROD && <UpdateBar />}</>);

// Hace la web instalable. Solo en la versión publicada, para no interferir con el servidor de desarrollo.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
