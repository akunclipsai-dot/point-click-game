// Boot and the one loop: input is read every frame, the world advances in fixed
// 1/60 s steps, and the renderer paints what is there. The keeper walks briefly
// when clicked, then the action answers at once; nothing ever leaves you waiting.
//
// ?shot=start|play|end (with &seed=1) stages that scene instead of running the
// loop, paints it twice and sets window.__shotReady for a screenshot.
import { STEP, createWorld, resetWorld, stepWorld } from './world.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { createAudio } from './audio.js';
import { stageShot } from './shots.js';

const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld();
const renderer = createRenderer(canvas);
const audio = createAudio();

function fitCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

fitCanvas();
window.addEventListener('resize', fitCanvas);

function announce() {
  const line = world.dialogue.current;
  status.textContent = `${line.speaker}: ${line.text}`;
}

function onAction(kind) {
  if (kind === 'select') audio.select();
  else if (kind === 'use') audio.use();
  else if (kind === 'restart') {
    resetWorld(world);
    announce();
    return;
  }
  if (world.won) audio.light();
  announce();
}

createInput(canvas, world, onAction);

function runShot(name) {
  stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
  announce();
}

function runLoop() {
  let last = performance.now();
  let accumulator = 0;
  function frame(now) {
    const elapsed = Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    accumulator += elapsed;
    while (accumulator >= STEP) {
      stepWorld(world, STEP);
      accumulator -= STEP;
    }
    // Dawn breaks slowly once the lamp is lit.
    if (world.won && (world.dawn || 0) < 1) world.dawn = Math.min(1, (world.dawn || 0) + 0.004);
    renderer.draw(world);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  announce();
}

if (shot) runShot(shot);
else runLoop();
