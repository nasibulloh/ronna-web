import './style.css';
import markup from './markup.html?raw';
import s0 from './step0.js?raw';
import s1 from './step1.js?raw';
import Scene from '../Scene.jsx';
import { start } from '../start.jsx';

const steps = [
  { code: s0 },
  { code: s1 },
  { src: './_ds/bundle.js' },
  { src: './_blocks/body/body.js' },
  { load: () => import('./engine.js') }
];

export default function GalaktikaSignal() {
  return <Scene markup={markup} steps={steps} />;
}

start(<GalaktikaSignal />);
