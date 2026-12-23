import './style.css';
import markup from './markup.html?raw';
import s0 from './step0.js?raw';
import s1 from './step1.js?raw';
import s3 from './step3.js?raw';
import s4 from './step4.js?raw';
import Scene from '../Scene.jsx';
import { start } from '../start.jsx';

const steps = [
  { code: s0 },
  { code: s1 },
  { src: './_blocks/yulduz/block.js' },
  { code: s3 },
  { code: s4 },
  { src: './_ds/bundle.js' },
  { src: './_blocks/body/body.js' },
  { load: () => import('./engine.js') }
];

export default function GalaktikaB2() {
  return <Scene markup={markup} steps={steps} />;
}

start(<GalaktikaB2 />);
