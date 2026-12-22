import './style.css';
import { useState } from 'react';
import { start } from './start.jsx';

const DESIGNS = [
  { id: 'signal', name: 'Signal', yangi: 1, text: "Tuzatildi: tiniq, chetlari qirqilmaydi, R oxirigacha turadi. Xizmatlar ustma-ust kartalarda." },
  { id: 'signal-2', name: 'Signal 2', yangi: 1, text: "Kirish sahnasi Signal bilan bir xil. Xizmatlar burchakdan uchib kelib almashadi." },
  { id: 'galaktika-b', name: 'Galaktika B', yangi: 1, text: "Kamera qora tuynukka uchib kiradi. Xizmatlar Oqim 2 dagidek almashadi, keyin sohalar, portfolio va jarayon." },
  { id: 'oqim', name: 'Oqim', text: "Sariq nur oqimi. Mijozning muammolari nurga kiradi, oxirida yechilgan holda chiqadi." },
  { id: 'oqim-2', name: 'Oqim 2', text: "Kirish sahnasi Oqim bilan bir xil. Xizmatlar burchakdan uchib kelib almashadi, xona rangi o'zgaradi." },
  { id: 'galaktika', name: 'Galaktika', text: "Galaktika, qora tuynuk va zarrachalardan yig'ilgan Ronna." },
  { id: 'galaktika-a', name: 'Galaktika A', text: 'Qora tuynukdan boshlanadi, shakllar almashib boradi.' },
  { id: 'signal-iplar', name: 'Signal Iplar', yangi: 1, text: "Eng birinchi Signal: iplar girdobga kiradi, to'rtga ajraladi va R harfini chizadi." },
  { id: 'tuynuk', name: 'Tuynuk', yangi: 1, text: "Qora tuynuk atrofidagi nur daryosi. Halqa kichrayib Ronna so'zidagi «o» harfiga aylanadi." },
  { id: 'koinot', name: 'Koinot', yangi: 1, text: "Har bir xizmat yulduzlardan yig'iladi: galaktika, tishli g'ildirak, telefon. Sohalar, portfolio va jarayon ham bor." },
  { id: 'galaktika-signal', name: 'Galaktika Signal', yangi: 1, text: "Galaktika B ning nusxasi, animatsiyasi Signal uslubida: nur chiziqlaridan galaktika, tuynuk va Ronna." },
  { id: 'signal-sayyora', name: 'Signal Sayyora', yangi: 1, text: "Nur chiziqlari halqali sayyora atrofida aylanadi, keyin R ga yig'iladi." },
  { id: 'signal-girdob', name: 'Signal Girdob', yangi: 1, text: "Nur girdobi ichidan uchib o'tiladi, oxirida R chiqadi." },
  { id: 'signal-tolqin', name: "Signal To'lqin", yangi: 1, text: "Nurdan yasalgan tog'dek to'lqinlar ko'tariladi va R ga aylanadi." }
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
        <li key={d.id}><a href={`./${d.id}/?theme=${theme}`}><img src={`./bosh/${d.id}.jpg`} alt="" width="1280" height="760" loading="lazy" /><h2>{d.name}{d.yangi && <em>Yangi</em>}</h2><p>{d.text}</p></a></li>
      ))}</ul>
    </main>
  );
}
start(<Bosh />);
