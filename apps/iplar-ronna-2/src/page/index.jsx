import './style.css';
import markup from './markup.html?raw';
import s0 from './step0.js?raw';
import s2 from './step2.js?raw';
import Scene from '../Scene.jsx';
import { start } from '../start.jsx';

const steps = [
  { code: s0 },
  { src: './_blocks/yulduz/block.js' },
  { code: s2 },
  { src: './_blocks/catalog/catalog.js' },
  { src: './_blocks/ekran/block.js' },
  { src: './_blocks/ekran/block2.js' },
  { src: './_blocks/ekran/block3.js' },
  { src: './_blocks/ekran/block10.js' },
  { src: './_blocks/ekran/block11.js' },
  { src: './_blocks/xona/block.js' },
  { src: './_ds/bundle.js' },
  { src: './_blocks/body/body.js' },
  { load: () => import('./engine.js') }
];

export default function IplarRonna2() {
  return <Scene markup={markup} steps={steps} />;
}

start(<IplarRonna2 />);
