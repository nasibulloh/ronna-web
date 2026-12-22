import './style.css';
import { useState } from 'react';
import { start } from './start.jsx';

const DESIGNS = [
  { id: 'oqim', name: 'Oqim', text: "Sariq nur oqimi. Mijozning muammolari nurga kiradi, oxirida yechilgan holda chiqadi." },
  { id: 'oqim-2', name: 'Oqim 2', text: "Kirish sahnasi Oqim bilan bir xil. Xizmatlar burchakdan uchib kelib almashadi, xona rangi o'zgaradi." },
  { id: 'signal', name: 'Signal', text: "Tarqoq yorug'lik iplari yig'ilib, R belgisiga aylanadi." },
  { id: 'galaktika', name: 'Galaktika', text: "Galaktika, qora tuynuk va zarrachalardan yig'ilgan Ronna." },
  { id: 'galaktika-a', name: 'Galaktika A', text: 'Qora tuynukdan boshlanadi, shakllar almashib boradi.' },
  { id: 'galaktika-b', name: 'Galaktika B', text: 'Kamera qora tuynuk ichiga uchib kiradi.' }
];

function Bosh() {
  const [theme, setTheme] = useState('dark');
  return (
    <main>
      <svg className="logo" viewBox="0 0 480 120" role="img" aria-label="Ronna"><rect width="12" height="120" fill="#E10014" /><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z" /><path d="M50 60H76L104 120H76Z" /></g><g fill="none" stroke="currentColor" strokeWidth="15"><circle cx="168" cy="78" r="34.5" /><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120" /><circle cx="438" cy="78" r="34.5" /><path d="M472.5 36V120" /></g></svg>
      <div className="top"><h1>Dizaynlar</h1>
        <div className="sw" role="group" aria-label="Rejim">{[['dark', 'Qora'], ['light', 'Oq']].map(([k, t]) => <button key={k} aria-pressed={theme === k} onClick={() => setTheme(k)}>{t}</button>)}</div>
      </div>
      <ul>{DESIGNS.map(d => (
        <li key={d.id}><a href={`./${d.id}/?theme=${theme}`}><img src={`./bosh/${d.id}.jpg`} alt="" width="1280" height="760" loading="lazy" /><h2>{d.name}</h2><p>{d.text}</p></a></li>
      ))}</ul>
    </main>
  );
}
start(<Bosh />);
