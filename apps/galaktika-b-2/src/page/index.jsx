import './style.css';
import markup from './markup.html?raw';
import s0 from './step0.js?raw';
import s1 from './step1.js?raw';
import s2 from './step2.js?raw';
import s3 from './step3.js?raw';
import Scene from '../Scene.jsx';
import { start } from '../start.jsx';

const steps = [
  { code: s0 },
  { code: s1 },
  { code: s2 },
  { code: s3 },
  { src: './_ds/bundle.js' },
  { src: './_blocks/body/body.js' },
  { load: () => import('./engine.js') }
];

export default function GalaktikaB2() {
  return <Scene markup={markup} steps={steps} />;
}

start(<GalaktikaB2 />);
