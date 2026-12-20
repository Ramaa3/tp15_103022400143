import React from 'react';
import { createRoot } from 'react-dom/client';
import { getApiHealth } from './lib/api';
import './styles.css';

function App() {
  const [status, setStatus] = React.useState('Memeriksa backend…');
  const [healthy, setHealthy] = React.useState(false);

  React.useEffect(() => {
    getApiHealth().then((result) => { setStatus(`${result.service} · ${result.status}`); setHealthy(true); })
      .catch(() => { setStatus('Backend belum dapat dijangkau'); setHealthy(false); });
  }, []);

  return <main className="shell">
    <nav className="nav"><span className="brand-mark">15</span><span>TP Praktikum</span><span className="nav-label">FULL STACK SETUP</span></nav>
    <section className="hero"><div className="eyebrow"><span className="dot" /> PROJECT WORKSPACE</div>
      <h1>Semua layanan,<br /><span>satu tempat.</span></h1>
      <p className="intro">Workspace TP15 dengan frontend React + Vite, backend NestJS, dan PostgreSQL.</p>
      <article className="status-card"><div><div className="card-label">STATUS BACKEND</div><div className="status-text">{status}</div></div><span className={`pill ${healthy ? 'online' : ''}`}><span />{healthy ? 'ONLINE' : 'LOCAL'}</span></article>
      <div className="grid"><article><span className="number">01</span><h2>Frontend</h2><p>React + Vite di port <code>5173</code>.</p></article><article><span className="number">02</span><h2>Backend</h2><p>NestJS REST API di port <code>3001</code>.</p></article><article><span className="number">03</span><h2>Database</h2><p>PostgreSQL, URL disimpan sebagai environment variable.</p></article></div>
    </section><footer><span>TP15 · WEB ENGINEERING</span><span>Development workspace <span className="footer-dot">●</span></span></footer>
  </main>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
