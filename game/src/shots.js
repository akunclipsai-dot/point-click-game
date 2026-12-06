// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh world, by the same clicks a player would make, so
// the frame is what the game really looks like and the same seed always gives
// the same frame. No randomness anywhere: the scenes are fixed action lists.
import { HOTSPOTS } from './config.js';
import { lookAt, resetWorld, useOn } from './world.js';

function hotspot(id) {
  return HOTSPOTS.find((entry) => entry.id === id);
}

function finishWalk(world) {
  for (let index = 0; index < 600; index += 1) {
    if (!world.mara.walking) break;
    world.mara.x = world.mara.targetX;
    world.mara.walking = false;
    if (world.pending) {
      const pending = world.pending;
      world.pending = null;
      // Re-run the same click through the normal path; Mara is already there,
      // so the action applies at once.
      if (pending.kind === 'use') useOn(world, pending.hotspot);
      else lookAt(world, pending.hotspot);
    }
  }
  // Let the sea settle on a fixed frame so the waves are identical every shot.
  world.frame = 30;
}

/** Set `world` to the named scene and return the dialogue to show. */
export function stageShot(name, world) {
  resetWorld(world);
  if (name === 'play') {
    // Mid-puzzle: Mara has talked to Pip and opened the chest with the key.
    lookAt(world, hotspot('gull'));
    finishWalk(world);
    world.selected = 'key';
    useOn(world, hotspot('chest'));
    finishWalk(world);
    world.selected = 'oil';
    world.hover = 'lamp';
    return;
  }
  if (name === 'end') {
    // The win: chest open, lamp oiled, match struck, dawn breaking.
    lookAt(world, hotspot('gull'));
    finishWalk(world);
    world.selected = 'key';
    useOn(world, hotspot('chest'));
    finishWalk(world);
    world.selected = 'oil';
    useOn(world, hotspot('lamp'));
    finishWalk(world);
    world.selected = 'matches';
    useOn(world, hotspot('lamp'));
    finishWalk(world);
    world.dawn = 1;
    world.hover = null;
    return;
  }
  // start: the opening frame, lamp dark, Mara by the lamp, gull waiting.
  world.hover = 'gull';
  world.frame = 30;
}
