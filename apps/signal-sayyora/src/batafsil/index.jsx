import './style.css';
import markup from './markup.html?raw';
import s0 from './step0.js?raw';
import Scene from '../Scene.jsx';
import { start } from '../start.jsx';

const steps = [
  { code: s0 },
  { src: '../_ds/bundle.js' },
  { src: '../_blocks/body/body.js' }
];

export default function Batafsil() {
  return <Scene markup={markup} steps={steps} />;
}

start(<Batafsil />);
