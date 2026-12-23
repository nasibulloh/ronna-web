import './style.css';
import { useState } from 'react';
import { start } from './start.jsx';

const DESIGNS = [
  { id: 'signal', name: 'Signal', text: "Yulduz changidan oqim. Doim oqib turadi va R belgisini yig'adi." },
  { id: 'signal-iplar', name: 'Signal Iplar', text: "Chang iplari girdobga kiradi, to'rt oqimga ajraladi va R harfini chizadi." },
  { id: 'iplar-ronna', name: 'Iplar Ronna', yangi: 1, text: "Signal Iplar, lekin oxirida iplar R emas, oysimon «o» harfli Ronna so'zini chizadi." },
  { id: 'signal-girdob', name: 'Signal Girdob', text: 'Yulduz changidan girdob, oxirida R ham changdan yig\'iladi.' },
  { id: 'signal-tolqin', name: "Signal To'lqin", text: "Yulduz changidan to'lqinlar ko'tarilib, R ga aylanadi." },
  { id: 'oqim', name: 'Oqim', text: "Qizg'ish kvazar: nur diski tez aylanadi, markazidan nur otiladi." },
  { id: 'galaktika', name: 'Galaktika', text: "Galaktika, qora tuynuk va zarrachalardan yig'ilgan Ronna." },
  { id: 'galaktika-a', name: 'Galaktika A', text: 'Qora tuynukdan boshlanadi, shakllar almashib boradi.' },
  { id: 'galaktika-b', name: 'Galaktika B', text: 'Kamera qora tuynuk ichiga uchib kiradi.' },
  { id: 'galaktika-signal', name: 'Galaktika Signal', text: "Yulduz changidan galaktika, keyin qora tuynuk, oxirida Ronna so'zi yig'iladi." },
  { id: 'signal-sayyora', name: 'Signal Sayyora', text: 'Yulduz changidan halqali sayyora, oxirida R ga aylanadi.' },
  { id: 'tuynuk', name: 'Tuynuk', text: "Yulduz changidan Gargantyua: nur qora tuynuk atrofida egiladi, keyin Ronna so'ziga yig'iladi." },
  { id: 'koinot', name: 'Koinot', text: "Qora tuynukka uchish. Xizmatlardan keyin yulduzlardan sohalar, portfolio va jarayon chiqadi." }
];

// earlier versions: only for comparison, not developed further
const ESKI = [
  { id: 'eski-signal', name: 'Signal (chiziqli)', text: "Birinchi Signal: yorug'lik chiziqlari oqimi va R." },
  { id: 'eski-oqim', name: 'Oqim (sayyorali)', text: "Olovrang nur oqimi, yonida ikonkali sayyoralar." },
  { id: 'eski-tuynuk', name: 'Tuynuk (silliq)', text: 'Gargantyuaning oldingi, silliq nurli varianti.' },
  { id: 'eski-koinot', name: 'Koinot (yulduzli xizmatlar)', text: "Har bir xizmat yulduzlardan yig'iladi: tishli g'ildirak, telefon, brauzer." }
];

function Bosh() {
  const [theme, setTheme] = useState('dark');
  return (
    <main>
      <svg className="logo" viewBox="0 0 480 120" role="img" aria-label="Ronna"><rect width="12" height="120" fill="#E10014" /><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z" /><path d="M50 60H76L104 120H76Z" /></g><g fill="none" stroke="currentColor" strokeWidth="15"><circle cx="168" cy="78" r="34.5" /><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120" /><circle cx="438" cy="78" r="34.5" /><path d="M472.5 36V120" /></g></svg>
      <div className="top"><h1>Hamma dizaynlar</h1>
        <div className="sw" role="group" aria-label="Rejim">{[['dark', 'Qora'], ['light', 'Oq']].map(([k, t]) => <button key={k} aria-pressed={theme === k} onClick={() => setTheme(k)}>{t}</button>)}</div>
      </div>
      <a className="nam" href={`./iplar-ronna-yangi/?theme=${theme}`}><img src="./bosh/iplar-ronna-yangi.jpg" alt="" width="1280" height="720" /><span><strong>Yangi sayt</strong><i>Ronna ma'nosi, kompaniya, mahsulotlar, 10 ta xizmat, AI imkoniyatlari va ariza.</i><b>Ochish</b></span></a>
      <a className="nam" href={`./namuna/?theme=${theme}`}><img src="./bosh/namuna.jpg" alt="" width="1280" height="720" /><span><strong>Yangi redizayn: namuna</strong><i>Iplar kirishi va Ronna so'zi, 5 xizmat yo'nalishi, sohalar, mahsulotlar, ish tartibi va narx, kompaniya, ariza.</i><b>Ochish</b></span></a>
      <a className="nam" href="./xizmatlar/"><img src="./bosh/xizmatlar.jpg" alt="" width="1280" height="720" /><span><strong>Xizmatlar: 6 variant</strong><i>Haqiqiy sayt, mobil ilova va boshqaruv tizimi ekranlari. Hammasi o'zi ishlab turadi.</i><b>Tanlash</b></span></a>
      <h2 className="bol">Hozirgi 13 ta dizayn</h2>
      <p className="iz"><a href="./ichki/?x=veb"><b>Yangi: xizmatlarning ichki sahifalari</b></a>. Iplar Ronna ichida "Batafsil" bosilganda ochiladi. <a href="./ux/">UX sinovlari</a></p>
      <p className="iz"><a href="./tanlov/"><b>Yangi: 12 xizmat, har biriga 5 namuna</b></a>. <a href="./chiziq/"><b>Yangi: brend chiziqlari, kumush va tilla vizitkalar</b></a></p>
      <p className="iz"><a href="./xizmat/"><b>Yangi: 12 ta xizmat, varaq ko'rinishida</b></a>. <a href="./orta/">Jonli ekranlar</a>. <a href="./sokin/">Sokin dizayn, 3 ko'rinish</a>. <a href="./xizmat-toliq/">Oldingi to'liq ko'rinish</a></p>
      <p className="iz"><a href="./ai-variant-2/"><b>Yangi: AI bo'limi, muammo va yechim, 9 variant</b></a>. <a href="./ai-variant/">Oldingi 6 variant</a>. Hozirgi sahifalarga tegilmagan.</p>
      <p className="iz">Har dizayn ikki holatda: <b>Varaq</b>da xizmatlar qog'ozdek ustma-ust tushadi, <b>Almashuv</b>da uchib kelib almashadi.</p>
      <ul>{DESIGNS.map(d => (
        <li key={d.id}><a className="im" href={`./${d.id}/?theme=${theme}`}><img src={`./bosh/${d.id}.jpg`} alt="" width="1280" height="720" loading="lazy" /></a><h2>{d.name}{d.yangi && <em>Yangi</em>}</h2><p>{d.text}</p>
          <div className="two" role="group" aria-label={`${d.name}: xizmatlar o'tishi`}><a href={`./${d.id}/?theme=${theme}`}>Varaq</a><a href={`./${d.id}-2/?theme=${theme}`}>Almashuv</a></div></li>
      ))}</ul>
      <h2 className="bol">Oldingi variantlar</h2>
      <p className="iz">Solishtirish uchun. Ular o'sha paytdagi matn va ko'rinishda qolgan.</p>
      <ul className="uch">{ESKI.map(d => (
        <li key={d.id}><a className="im" href={`./${d.id}/?theme=${theme}`}><img src={`./bosh/${d.id}.jpg`} alt="" width="1280" height="720" loading="lazy" /></a><h2>{d.name}</h2><p>{d.text}</p>
          <div className="two bir"><a href={`./${d.id}/?theme=${theme}`}>Ochish</a></div></li>
      ))}</ul>
    </main>
  );
}
start(<Bosh />);
