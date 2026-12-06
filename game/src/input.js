// Input: mouse and keyboard, with a cursor that says what answers back.
// Hovering a hotspot shows its name and a pointer; hovering an inventory item
// shows its name; clicking a hotspot walks Mara there and uses or talks.
import { SCENE, VIEW } from './config.js';
import { hotspotAt, lookAt, useOn } from './world.js';

export const ACTION_CONFIRM = 'confirm';

export function createInput(canvas, world, onAction) {
  const input = { x: 0, y: 0 };

  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(canvas.width / VIEW.width, canvas.height / VIEW.height);
    const ox = (canvas.width - VIEW.width * scale) / 2;
    const oy = (canvas.height - VIEW.height * scale) / 2;
    return {
      x: (event.clientX - rect.left - ox) / scale,
      y: (event.clientY - rect.top - oy) / scale,
    };
  }

  function inventorySlotAt(x, y) {
    if (y < SCENE.inventoryY + 10 || y > SCENE.inventoryY + 78) return -1;
    for (let index = 0; index < world.inventory.length; index += 1) {
      const slotX = 180 + index * 190;
      if (x >= slotX && x <= slotX + 170) return index;
    }
    return -1;
  }

  canvas.addEventListener('mousemove', (event) => {
    const point = toLogical(event);
    input.x = point.x;
    input.y = point.y;
    const hotspot = hotspotAt(point.x, point.y);
    world.hover = hotspot ? hotspot.id : null;
    const slot = inventorySlotAt(point.x, point.y);
    canvas.style.cursor = hotspot || slot >= 0 ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (event) => {
    const point = toLogical(event);
    if (world.logOpen) {
      world.logOpen = false;
      return;
    }
    // The LOG button in the dialogue bar.
    if (
      point.y >= SCENE.dialogueY + 12 && point.y <= SCENE.dialogueY + 42 &&
      point.x >= VIEW.width - 92 && point.x <= VIEW.width - 24
    ) {
      world.logOpen = true;
      return;
    }
    const slot = inventorySlotAt(point.x, point.y);
    if (slot >= 0) {
      const item = world.inventory[slot];
      world.selected = world.selected === item.id ? null : item.id;
      onAction('select');
      return;
    }
    const hotspot = hotspotAt(point.x, point.y);
    if (hotspot) {
      if (world.selected !== null) useOn(world, hotspot);
      else lookAt(world, hotspot);
      onAction('use');
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'l' || event.key === 'L') {
      world.logOpen = !world.logOpen;
      return;
    }
    if (event.key === 'Escape') {
      world.selected = null;
      world.logOpen = false;
      return;
    }
    if (event.key === 'r' || event.key === 'R') {
      if (world.won) onAction('restart');
      return;
    }
    const digit = Number.parseInt(event.key, 10);
    if (digit >= 1 && digit <= world.inventory.length) {
      const item = world.inventory[digit - 1];
      world.selected = world.selected === item.id ? null : item.id;
      onAction('select');
    }
  });

  return input;
}
