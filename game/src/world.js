// The world: one room, one keeper, one puzzle chain, and an NPC who remembers.
// The puzzle is solved from the story, never by trying everything on everything:
// the gull points at the chest, the key opens the chest, the oil feeds the lamp,
// the match lights it. Every wrong pairing answers with a story reason why not.
import { HOTSPOTS, SCENE } from './config.js';
import { LINES, createDialogue, say } from './dialogue.js';

export const STEP = 1 / 60;
const WALK_SPEED = 650;

export function createWorld() {
  return {
    // Where Mara stands and walks: she answers a click at once, walking briefly.
    mara: { x: 470, y: SCENE.floorY, targetX: 470, walking: false },
    talkedGull: false,
    chestOpen: false,
    hasOil: false,
    lampOiled: false,
    lampLit: false,
    won: false,
    steps: 0,
    selected: null,
    hover: null,
    logOpen: false,
    frame: 0,
    inventory: [
      { id: 'key', name: 'Brass key' },
      { id: 'matches', name: 'Box of matches' },
    ],
    dialogue: createDialogue(),
  };
}

export function resetWorld(world) {
  const fresh = createWorld();
  for (const key of Object.keys(fresh)) world[key] = fresh[key];
}

function hotspotCentre(hotspot) {
  // Mara stands beside the thing she uses, never behind it: the character
  // must stay visible in every frame.
  return { x: hotspot.standX ?? hotspot.x + hotspot.w / 2, y: hotspot.y + hotspot.h };
}

function atHotspot(world, hotspot) {
  return Math.abs(world.mara.x - hotspotCentre(hotspot).x) < 24;
}

// Mara walks toward a hotspot; the action fires the moment she arrives.
export function stepWorld(world, dt) {
  world.frame += 1;
  if (!world.mara.walking) return;
  const dx = world.mara.targetX - world.mara.x;
  const move = WALK_SPEED * dt;
  if (Math.abs(dx) <= move) {
    world.mara.x = world.mara.targetX;
    world.mara.walking = false;
    if (world.pending) {
      const pending = world.pending;
      world.pending = null;
      applyAction(world, pending.kind, pending.hotspot);
    }
  } else {
    world.mara.x += Math.sign(dx) * move;
  }
}

function walkThenAct(world, hotspot, kind) {
  world.mara.targetX = hotspotCentre(hotspot).x;
  world.mara.walking = true;
  world.pending = { kind, hotspot };
  if (atHotspot(world, hotspot)) {
    world.mara.walking = false;
    world.pending = null;
    applyAction(world, kind, hotspot);
  }
}

// A plain look at a hotspot: walk over, then speak.
export function lookAt(world, hotspot) {
  world.steps += 1;
  world.logOpen = false;
  walkThenAct(world, hotspot, 'look');
}

// Use the selected inventory item on a hotspot, or talk when nothing is selected.
export function useOn(world, hotspot) {
  world.steps += 1;
  world.logOpen = false;
  if (world.selected === null) {
    walkThenAct(world, hotspot, 'talk');
    return;
  }
  walkThenAct(world, hotspot, 'use');
}

function applyAction(world, kind, hotspot) {
  if (kind === 'look') {
    if (hotspot.id === 'lamp') say(world.dialogue, world.lampLit ? LINES.lampLit : world.lampOiled ? LINES.lampOiled : LINES.lampDark);
    else if (hotspot.id === 'chest') say(world.dialogue, world.chestOpen ? LINES.chestEmpty : LINES.chestLocked);
    else if (hotspot.id === 'gull') talkToGull(world);
    else if (hotspot.id === 'logbook') say(world.dialogue, world.lampLit ? LINES.logbookAfter : LINES.logbookHint);
    return;
  }
  if (kind === 'talk') {
    if (hotspot.id === 'gull') talkToGull(world);
    else if (hotspot.id === 'lamp') say(world.dialogue, world.lampLit ? LINES.lampLit : world.lampOiled ? LINES.lampOiled : LINES.lampDark);
    else if (hotspot.id === 'chest') say(world.dialogue, world.chestOpen ? LINES.chestEmpty : LINES.chestLocked);
    else if (hotspot.id === 'logbook') say(world.dialogue, world.lampLit ? LINES.logbookAfter : LINES.logbookHint);
    return;
  }
  // kind === 'use': the selected item meets the hotspot.
  const item = world.selected;
  if (hotspot.id === 'chest' && item === 'key' && !world.chestOpen) {
    world.chestOpen = true;
    world.hasOil = true;
    world.inventory.push({ id: 'oil', name: 'Can of lamp oil' });
    say(world.dialogue, LINES.keyOnChest);
    say(world.dialogue, LINES.chestOpen);
    world.selected = null;
    return;
  }
  if (hotspot.id === 'lamp' && item === 'oil' && !world.lampOiled) {
    world.lampOiled = true;
    world.inventory = world.inventory.filter((entry) => entry.id !== 'oil');
    say(world.dialogue, LINES.oilOnLamp);
    world.selected = null;
    return;
  }
  if (hotspot.id === 'lamp' && item === 'matches' && world.lampOiled && !world.lampLit) {
    world.lampLit = true;
    world.won = true;
    say(world.dialogue, LINES.matchesOnLamp);
    say(world.dialogue, LINES.lampLit);
    world.selected = null;
    return;
  }
  // Every wrong pairing gets a story reason, not a shrug.
  if (world.lampLit) say(world.dialogue, LINES.lampLit);
  else if (hotspot.id === 'chest' && world.chestOpen) say(world.dialogue, LINES.chestEmpty);
  else if (hotspot.id === 'lamp' && item === 'key') say(world.dialogue, LINES.keyOnLamp);
  else if (hotspot.id === 'lamp' && item === 'matches') say(world.dialogue, LINES.matchesOnLampDry);
  else if (hotspot.id === 'chest' && item === 'matches') say(world.dialogue, LINES.matchesOnChest);
  else if (hotspot.id === 'chest' && item === 'oil') say(world.dialogue, LINES.oilOnChest);
  else if (hotspot.id === 'gull' && item === 'key') say(world.dialogue, LINES.keyOnGull);
  else if (hotspot.id === 'gull' && item === 'matches') say(world.dialogue, LINES.matchesOnGull);
  else if (hotspot.id === 'gull' && item === 'oil') say(world.dialogue, LINES.oilOnGull);
  else if (hotspot.id === 'lamp' && item === 'oil' && world.lampOiled) say(world.dialogue, LINES.lampOiled);
  else say(world.dialogue, LINES.useNothing);
  world.selected = null;
}

// Pip remembers: his greeting changes with what Mara has already done.
function talkToGull(world) {
  if (world.lampLit) say(world.dialogue, LINES.gullAfterLit);
  else if (world.lampOiled) say(world.dialogue, LINES.gullAfterOil);
  else if (world.chestOpen) say(world.dialogue, LINES.gullAfterKey);
  else if (world.talkedGull) say(world.dialogue, LINES.gullFirst);
  else {
    world.talkedGull = true;
    say(world.dialogue, LINES.gullFirst);
  }
}

export function hotspotAt(x, y) {
  for (const hotspot of HOTSPOTS) {
    if (x >= hotspot.x && x <= hotspot.x + hotspot.w && y >= hotspot.y && y <= hotspot.y + hotspot.h) return hotspot;
  }
  return null;
}
