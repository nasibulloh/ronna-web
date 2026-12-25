import './style.css';
import markup from './markup.html?raw';
import s0 from './step0.js?raw';
import s1 from './step1.js?raw';
import s4 from './step4.js?raw';
import Scene from '../Scene.jsx';
import { start } from '../start.jsx';

const steps = [
  { code: s0 },
  { code: s1 },
  { src: './_blocks/yulduz/block.js' },
  { src: './_blocks/yangi/qadam.js' },
  { code: s4 },
  { src: './_blocks/catalog/catalog.js' },
  { src: './_blocks/ekran/block.js' },
  { src: './_blocks/tur/ui.js' },
  { src: './_blocks/tur/tur.js' },
  { src: './_blocks/tur/matn.js' },
  { src: './_blocks/tur/uy.js' },
  { src: './_blocks/yangi/royxat.js' },
  { src: './_blocks/yangi/chang.js' },
  { src: './_blocks/yangi/rejim.js' },
  { src: './_blocks/yangi/variant.js' },
  { src: './_blocks/xona/block.js' },
  { src: './_blocks/yangi/bosh.js' },
  { src: './_blocks/yangi/oyoq.js' },
  { src: './_blocks/chang/qum.js' },
  { src: './_blocks/yangi/qosh.js' },
  { src: './_ds/bundle.js' },
  { src: './_blocks/body/body.js' },
  { load: () => import('./engine.js') }
];

export default function Bosh() {
  return <Scene markup={markup} steps={steps} />;
}

start(<Bosh />);
