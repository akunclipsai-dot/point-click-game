// The renderer: every pixel of the lamp room is drawn here, by hand, on one canvas.
// Night sky, sea and moon through the arched window; the brass lamp, the sea-chest,
// Pip the gull, the logbook desk, and Mara the keeper, readable by silhouette.
// No image is loaded: the art is flat shapes, gradients and silhouettes.
import { COLORS, HOTSPOTS, SCENE, STARS, VIEW } from './config.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}


function drawRoom(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, SCENE.floorY);
  wall.addColorStop(0, COLORS.wallTop);
  wall.addColorStop(1, COLORS.wallBottom);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW.width, SCENE.floorY);
  // Stone courses on the walls.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 90; y < SCENE.floorY; y += 90) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIEW.width, y);
    ctx.stroke();
  }
  // The great arched window, the room's focal point. The sky is painted into it
  // by drawSkyInsideWindow, after the room, so the arch frames the sea.
  ctx.fillStyle = '#0a1024';
  ctx.beginPath();
  ctx.moveTo(420, 430);
  ctx.lineTo(420, 220);
  ctx.arc(640, 220, 220, Math.PI, 0);
  ctx.lineTo(860, 430);
  ctx.closePath();
  ctx.fill();
  // Window frame and mullions.
  ctx.strokeStyle = COLORS.woodDark;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(420, 430);
  ctx.lineTo(420, 220);
  ctx.arc(640, 220, 220, Math.PI, 0);
  ctx.lineTo(860, 430);
  ctx.stroke();
  ctx.strokeStyle = COLORS.woodDark;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(640, 10);
  ctx.lineTo(640, 430);
  ctx.moveTo(420, 220);
  ctx.lineTo(860, 220);
  ctx.stroke();
  // The floor.
  ctx.fillStyle = COLORS.floor;
  ctx.fillRect(0, SCENE.floorY, VIEW.width, 20);
  ctx.fillStyle = COLORS.floorEdge;
  ctx.fillRect(0, SCENE.floorY + 20, VIEW.width, 4);
}

function drawLamp(ctx, world) {
  const cx = 645;
  const baseY = 600;
  // Pedestal.
  ctx.fillStyle = COLORS.brassDark;
  ctx.fillRect(cx - 55, baseY - 90, 110, 90);
  ctx.fillStyle = COLORS.brass;
  ctx.fillRect(cx - 62, baseY - 96, 124, 10);
  // The brass lamp: a wide base, a glass chimney, a cap.
  ctx.fillStyle = COLORS.brass;
  ctx.beginPath();
  ctx.moveTo(cx - 48, baseY - 96);
  ctx.lineTo(cx - 30, baseY - 150);
  ctx.lineTo(cx + 30, baseY - 150);
  ctx.lineTo(cx + 48, baseY - 96);
  ctx.closePath();
  ctx.fill();
  const glow = world.lampLit;
  ctx.fillStyle = glow ? '#ffe9a8' : '#9fb4c9';
  ctx.beginPath();
  ctx.moveTo(cx - 26, baseY - 150);
  ctx.lineTo(cx - 18, baseY - 205);
  ctx.lineTo(cx + 18, baseY - 205);
  ctx.lineTo(cx + 26, baseY - 150);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = COLORS.brassDark;
  ctx.fillRect(cx - 22, baseY - 218, 44, 14);
  if (glow) {
    // The lit lamp throws a slow beam across the room.
    const angle = -0.5 + Math.sin(world.frame * 0.008) * 0.35;
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath();
    ctx.moveTo(cx, baseY - 180);
    ctx.lineTo(cx + Math.cos(angle) * 700, baseY - 180 + Math.sin(angle) * 700);
    ctx.lineTo(cx + Math.cos(angle + 0.22) * 700, baseY - 180 + Math.sin(angle + 0.22) * 700);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.35;
    const halo = ctx.createRadialGradient(cx, baseY - 180, 4, cx, baseY - 180, 120);
    halo.addColorStop(0, '#ffe9a8');
    halo.addColorStop(1, 'rgba(255,233,168,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, baseY - 180, 120, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawChest(ctx, world) {
  const x = 110;
  const y = 500;
  ctx.fillStyle = COLORS.wood;
  roundRect(ctx, x, y, 230, 130, 10);
  ctx.fill();
  ctx.fillStyle = COLORS.woodDark;
  ctx.fillRect(x, y + 58, 230, 10);
  ctx.fillRect(x + 40, y, 10, 130);
  ctx.fillRect(x + 180, y, 10, 130);
  if (world.chestOpen) {
    // The lid stands open, hinged at the chest's back edge and propped high.
    ctx.fillStyle = COLORS.woodDark;
    ctx.save();
    ctx.translate(x + 20, y + 6);
    ctx.rotate(-0.9);
    ctx.fillRect(0, -20, 190, 20);
    ctx.restore();
    ctx.fillStyle = COLORS.brass;
    ctx.fillRect(x + 14, y + 2, 12, 8);
    ctx.fillStyle = '#1a120c';
    ctx.fillRect(x + 20, y + 12, 190, 44);
    ctx.fillStyle = COLORS.brass;
    ctx.beginPath();
    ctx.arc(x + 115, y + 34, 16, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = COLORS.brass;
    ctx.beginPath();
    ctx.arc(x + 115, y + 58, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#241a10';
    ctx.beginPath();
    ctx.arc(x + 115, y + 58, 7, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawGull(ctx, world) {
  const x = 905;
  const y = 330;
  const bob = world.frame % 120 < 60 ? 0 : -2;
  ctx.fillStyle = COLORS.gull;
  // Body, head, tail: a white bird that reads by silhouette.
  ctx.beginPath();
  ctx.ellipse(x + 30, y + 55 + bob, 42, 26, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 62, y + 22 + bob, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 8, y + 45 + bob);
  ctx.lineTo(x - 42, y + 30 + bob);
  ctx.lineTo(x - 6, y + 62 + bob);
  ctx.closePath();
  ctx.fill();
  // Wing.
  ctx.fillStyle = '#c9c6bb';
  ctx.beginPath();
  ctx.ellipse(x + 22, y + 52 + bob, 30, 14, -0.3, 0, Math.PI * 2);
  ctx.fill();
  // Beak and eye.
  ctx.fillStyle = COLORS.gullBeak;
  ctx.beginPath();
  ctx.moveTo(x + 76, y + 18 + bob);
  ctx.lineTo(x + 96, y + 24 + bob);
  ctx.lineTo(x + 76, y + 30 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#141414';
  ctx.beginPath();
  ctx.arc(x + 66, y + 18 + bob, 3, 0, Math.PI * 2);
  ctx.fill();
  // Thin legs on the sill.
  ctx.strokeStyle = '#e07b39';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 78);
  ctx.lineTo(x + 18, y + 96);
  ctx.moveTo(x + 42, y + 78);
  ctx.lineTo(x + 42, y + 96);
  ctx.stroke();
}

function drawDesk(ctx) {
  const x = 1010;
  const y = 520;
  ctx.fillStyle = COLORS.woodDark;
  ctx.fillRect(x, y + 70, 190, 16);
  ctx.fillRect(x + 14, y + 86, 12, 44);
  ctx.fillRect(x + 164, y + 86, 12, 44);
  // The open logbook.
  ctx.fillStyle = '#e8ddc0';
  ctx.beginPath();
  ctx.moveTo(x + 30, y + 20);
  ctx.quadraticCurveTo(x + 95, y + 8, x + 160, y + 20);
  ctx.lineTo(x + 160, y + 68);
  ctx.quadraticCurveTo(x + 95, y + 56, x + 30, y + 68);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a7a5a';
  ctx.lineWidth = 1;
  for (let row = 0; row < 3; row += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 40, y + 32 + row * 12);
    ctx.lineTo(x + 86, y + 32 + row * 12);
    ctx.moveTo(x + 104, y + 32 + row * 12);
    ctx.lineTo(x + 150, y + 32 + row * 12);
    ctx.stroke();
  }
  // A quill feather, leaning on the ink pot.
  ctx.fillStyle = '#f2ead8';
  ctx.save();
  ctx.translate(x + 182, y + 6);
  ctx.rotate(-0.5);
  ctx.beginPath();
  ctx.ellipse(0, 0, 5, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#8a7a5a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 178, y + 24);
  ctx.lineTo(x + 186, y - 12);
  ctx.stroke();
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(x + 168, y + 34, 14, 14);
}

function drawMara(ctx, world) {
  const x = world.mara.x;
  const feet = SCENE.floorY;
  const bob = world.mara.walking ? Math.abs(Math.sin(world.frame * 0.35)) * 4 : 0;
  const top = feet - 150 + bob;
  // Long coat, the keeper's silhouette: a lighter blue than the wall, with a
  // pale edge, so she reads against the dark room.
  ctx.fillStyle = '#3d5480';
  ctx.beginPath();
  ctx.moveTo(x - 26, feet);
  ctx.lineTo(x - 18, top + 52);
  ctx.lineTo(x + 18, top + 52);
  ctx.lineTo(x + 26, feet);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8fa3cc';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = COLORS.coatTrim;
  ctx.fillRect(x - 26, feet - 6, 52, 6);
  // Head and white hair bun.
  ctx.fillStyle = '#d9b48f';
  ctx.beginPath();
  ctx.arc(x, top + 22, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COLORS.hair;
  ctx.beginPath();
  ctx.arc(x, top + 8, 17, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, top - 4, 8, 0, Math.PI * 2);
  ctx.fill();
  // Her lantern, warm and small.
  ctx.fillStyle = COLORS.brass;
  ctx.fillRect(x + 26, top + 62, 4, 18);
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.arc(x + 28, top + 92, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = COLORS.brassDark;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x + 28, top + 92, 12, 0, Math.PI * 2);
  ctx.stroke();
}

function drawHotspotHints(ctx, world) {
  for (const hotspot of HOTSPOTS) {
    const hovered = world.hover === hotspot.id;
    ctx.save();
    ctx.globalAlpha = hovered ? 0.9 : 0.28;
    ctx.strokeStyle = COLORS.highlight;
    ctx.lineWidth = hovered ? 3 : 2;
    ctx.setLineDash([8, 6]);
    roundRect(ctx, hotspot.x, hotspot.y, hotspot.w, hotspot.h, 12);
    ctx.stroke();
    ctx.restore();
    if (hovered) {
      ctx.font = 'bold 20px Georgia, serif';
      const label = hotspot.label;
      const width = ctx.measureText(label).width + 24;
      const lx = Math.min(Math.max(hotspot.x + hotspot.w / 2 - width / 2, 8), VIEW.width - width - 8);
      const ly = hotspot.y - 34;
      ctx.fillStyle = COLORS.panel;
      roundRect(ctx, lx, ly, width, 28, 8);
      ctx.fill();
      ctx.strokeStyle = COLORS.panelEdge;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = COLORS.highlight;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, lx + width / 2, ly + 15);
    }
  }
}

function drawTitle(ctx) {
  ctx.fillStyle = 'rgba(16,24,46,0.75)';
  ctx.fillRect(16, 12, 560, 44);
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 1;
  ctx.strokeRect(16, 12, 560, 44);
  ctx.fillStyle = COLORS.text;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('THE LIGHTHOUSE KEEPER’S LAST NIGHT', 30, 35);
}

function drawDialogue(ctx, world) {
  ctx.fillStyle = COLORS.panel;
  ctx.fillRect(0, SCENE.dialogueY, VIEW.width, SCENE.inventoryY - SCENE.dialogueY);
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, SCENE.dialogueY);
  ctx.lineTo(VIEW.width, SCENE.dialogueY);
  ctx.stroke();
  const line = world.dialogue.current;
  ctx.fillStyle = COLORS.highlight;
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(line.speaker, 24, SCENE.dialogueY + 12);
  ctx.fillStyle = COLORS.text;
  ctx.font = '20px Georgia, serif';
  wrapText(ctx, line.text, 24, SCENE.dialogueY + 38, VIEW.width - 120, 26);
  // The log button: the scene is worth re-reading.
  ctx.fillStyle = '#1b2340';
  roundRect(ctx, VIEW.width - 92, SCENE.dialogueY + 12, 68, 30, 8);
  ctx.fill();
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.stroke();
  ctx.fillStyle = COLORS.text;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LOG [L]', VIEW.width - 58, SCENE.dialogueY + 28);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, cy);
}

function drawInventory(ctx, world) {
  ctx.fillStyle = '#0a1024';
  ctx.fillRect(0, SCENE.inventoryY, VIEW.width, VIEW.height - SCENE.inventoryY);
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.beginPath();
  ctx.moveTo(0, SCENE.inventoryY);
  ctx.lineTo(VIEW.width, SCENE.inventoryY);
  ctx.stroke();
  ctx.fillStyle = COLORS.dimText;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('MARA’S BELT', 24, SCENE.inventoryY + 44);
  world.inventory.forEach((item, index) => {
    const x = 180 + index * 190;
    const y = SCENE.inventoryY + 10;
    const selected = world.selected === item.id;
    ctx.fillStyle = selected ? '#3a2f1a' : '#1b2340';
    roundRect(ctx, x, y, 170, 68, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? COLORS.highlight : '#4a5578';
    ctx.lineWidth = selected ? 3 : 1;
    ctx.stroke();
    drawItemIcon(ctx, item.id, x + 34, y + 34);
    ctx.fillStyle = COLORS.text;
    ctx.font = '16px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(item.name, x + 62, y + 35);
    ctx.fillStyle = COLORS.dimText;
    ctx.font = '13px Georgia, serif';
    ctx.fillText(`[${index + 1}]`, x + 62, y + 56);
  });
  ctx.fillStyle = COLORS.dimText;
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(world.won ? 'The lamp is lit — dawn breaks.' : 'Click a thing, then click where it belongs.', VIEW.width - 24, SCENE.inventoryY + 44);
}

function drawItemIcon(ctx, id, x, y) {
  if (id === 'key') {
    ctx.strokeStyle = COLORS.brass;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x - 6, y - 4, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 2, y + 2);
    ctx.lineTo(x + 14, y + 12);
    ctx.moveTo(x + 9, y + 7);
    ctx.lineTo(x + 13, y + 3);
    ctx.moveTo(x + 13, y + 11);
    ctx.lineTo(x + 17, y + 7);
    ctx.stroke();
  } else if (id === 'matches') {
    ctx.fillStyle = '#7a2e2e';
    ctx.fillRect(x - 14, y - 10, 28, 20);
    ctx.fillStyle = '#e8ddc0';
    ctx.fillRect(x - 14, y - 10, 28, 6);
    ctx.strokeStyle = '#e8ddc0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 8, y + 12);
    ctx.lineTo(x - 8, y + 2);
    ctx.moveTo(x + 2, y + 12);
    ctx.lineTo(x + 2, y + 2);
    ctx.stroke();
    ctx.fillStyle = '#e07b39';
    ctx.beginPath();
    ctx.arc(x - 8, y + 1, 3, 0, Math.PI * 2);
    ctx.arc(x + 2, y + 1, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'oil') {
    ctx.fillStyle = '#5a6a7a';
    roundRect(ctx, x - 12, y - 12, 24, 26, 4);
    ctx.fill();
    ctx.fillStyle = COLORS.brass;
    ctx.fillRect(x - 4, y - 20, 8, 8);
    ctx.strokeStyle = '#5a6a7a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 10, y - 6);
    ctx.quadraticCurveTo(x + 20, y - 12, x + 16, y - 18);
    ctx.stroke();
  }
}

function drawLogOverlay(ctx, world) {
  ctx.fillStyle = 'rgba(8,12,26,0.92)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = COLORS.panel;
  roundRect(ctx, 180, 90, 920, 560, 12);
  ctx.fill();
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = COLORS.highlight;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('THE KEEPER’S LOG — everything said so far', 210, 115);
  ctx.fillStyle = COLORS.text;
  ctx.font = '18px Georgia, serif';
  let y = 160;
  const entries = world.dialogue.entries.slice(-12);
  for (const entry of entries) {
    ctx.fillStyle = COLORS.highlight;
    ctx.fillText(`${entry.speaker}:`, 210, y);
    ctx.fillStyle = COLORS.text;
    wrapText(ctx, entry.text, 210, y + 24, 860, 24);
    y += 24 + Math.ceil(ctx.measureText(entry.text).width / 860) * 24 + 14;
    if (y > 600) break;
  }
  ctx.fillStyle = COLORS.dimText;
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Press L or click anywhere to close.', 210, 615);
}

function drawWinBanner(ctx, world) {
  if (!world.won) return;
  ctx.fillStyle = 'rgba(16,24,46,0.85)';
  ctx.fillRect(0, 240, VIEW.width, 120);
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 240);
  ctx.lineTo(VIEW.width, 240);
  ctx.moveTo(0, 360);
  ctx.lineTo(VIEW.width, 360);
  ctx.stroke();
  ctx.fillStyle = COLORS.highlight;
  ctx.font = 'bold 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('THE LAMP IS LIT', VIEW.width / 2, 282);
  ctx.fillStyle = COLORS.text;
  ctx.font = '22px Georgia, serif';
  ctx.fillText(`Dawn breaks over the Grey Sea — in ${world.steps} moves. Press R to keep the light.`, VIEW.width / 2, 326);
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  return {
    draw(world) {
      const scale = Math.min(canvas.width / VIEW.width, canvas.height / VIEW.height);
      const ox = (canvas.width - VIEW.width * scale) / 2;
      const oy = (canvas.height - VIEW.height * scale) / 2;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#0a1024';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
      drawRoom(ctx);
      drawSkyInsideWindow(ctx, world);
      drawLamp(ctx, world);
      drawChest(ctx, world);
      drawGull(ctx, world);
      drawDesk(ctx);
      drawMara(ctx, world);
      drawHotspotHints(ctx, world);
      drawTitle(ctx);
      drawDialogue(ctx, world);
      drawInventory(ctx, world);
      drawWinBanner(ctx, world);
      if (world.logOpen) drawLogOverlay(ctx, world);
    },
  };
}

// The sky and sea live inside the arched window: paint them clipped to the arch.
function drawSkyInsideWindow(ctx, world) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(420, 430);
  ctx.lineTo(420, 220);
  ctx.arc(640, 220, 220, Math.PI, 0);
  ctx.lineTo(860, 430);
  ctx.closePath();
  ctx.clip();
  const dawn = world.dawn || 0;
  const sky = ctx.createLinearGradient(0, 0, 0, 430);
  sky.addColorStop(0, dawn > 0 ? '#7a6a9a' : '#0d1530');
  sky.addColorStop(1, dawn > 0 ? '#e8b48a' : '#1d2f52');
  ctx.fillStyle = sky;
  ctx.fillRect(420, 0, 440, 430);
  for (const [x, y] of STARS) {
    if (x < 420 || x > 860) continue;
    ctx.globalAlpha = dawn > 0 ? 0.25 : 0.9;
    ctx.fillStyle = '#f2ead8';
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = COLORS.moon;
  ctx.beginPath();
  ctx.arc(770, 120, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = dawn > 0 ? '#e8b48a' : '#0d1530';
  ctx.beginPath();
  ctx.arc(782, 114, 30, 0, Math.PI * 2);
  ctx.fill();
  const t = world.frame * 0.02;
  for (let row = 0; row < 3; row += 1) {
    const baseY = 330 + row * 28;
    ctx.strokeStyle = row === 0 ? COLORS.seaLight : COLORS.sea;
    ctx.lineWidth = 5 - row;
    ctx.beginPath();
    for (let x = 420; x <= 860; x += 16) {
      const y = baseY + Math.sin(x * 0.012 + t + row * 1.7) * 6;
      if (x === 420) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.fillStyle = dawn > 0 ? '#c98a5a' : COLORS.sea;
  ctx.fillRect(420, 396, 440, 34);
  ctx.restore();
}
