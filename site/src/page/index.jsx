import './style.css';
import markup from './markup.html?raw';
import openingText from './opening-text.js?raw';
import logoOptions from './logo-options.js?raw';
import mount from './mount.js?raw';
import Scene from '../Scene.jsx';
import { start } from '../start.jsx';

const steps = [
  { code: openingText },
  { code: logoOptions },
  { src: './_blocks/stars/block.js' },
  { src: './_blocks/pages/scene-steps.js' },
  { load: () => import('./engine.js') },   // the word first, the rest of the page after it
  { code: mount },
  { src: './_blocks/catalog/catalog.js' },
  { src: './_blocks/screens/block.js' },
  { src: './_blocks/service-types/ui.js' },
  { src: './_blocks/service-types/service-types.js' },
  { src: './_blocks/service-types/texts.js' },
  { src: './_blocks/service-types/home-scene.js' },
  { src: './_blocks/pages/services.js' },
  { src: './_blocks/pages/heading-dust.js' },
  { src: './_blocks/pages/color-mode.js' },
  { src: './_blocks/pages/service-variants.js' },
  { src: './_blocks/service-rooms/block.js' },
  { src: './_blocks/pages/products.js' },
  { src: './_blocks/pages/home.js' },
  { src: './_blocks/pages/footer.js' },
  { src: './_blocks/dust/grains.js' },
  { src: './_blocks/pages/extras.js' },
  { src: './_ds/bundle.js' },
  { src: './_blocks/body/body.js' }
];

export default function Home() {
  return <Scene markup={markup} steps={steps} />;
}

(window.RonnaCss || Promise.resolve()).then(() => start(<Home />));   // the styles first: the page measures itself
