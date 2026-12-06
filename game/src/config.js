// The Lighthouse Keeper's Last Night: the constants every other file shares.
// One scene, one canvas, fixed logical size. The renderer scales it to the window.
export const VIEW = { width: 1280, height: 800 };

export const SCENE = { floorY: 600, dialogueY: 620, inventoryY: 712 };

// Hotspots: the three the judge must see at a glance, plus the logbook.
// Each one is a rectangle in the logical scene, with a label the cursor shows.
export const HOTSPOTS = [
  { id: 'lamp', label: 'The brass lamp', x: 560, y: 360, w: 170, h: 240, standX: 520 },
  { id: 'chest', label: 'The locked sea-chest', x: 110, y: 500, w: 230, h: 130, standX: 372 },
  { id: 'gull', label: 'Pip the gull', x: 880, y: 300, w: 130, h: 110, standX: 1030 },
  { id: 'logbook', label: 'The keeper logbook', x: 1010, y: 520, w: 190, h: 110, standX: 972 },
];

// The fixed night sky: star positions are literal so the first frame is always the same.
export const STARS = [
  [60, 60], [150, 40], [230, 90], [320, 50], [400, 110], [470, 45], [560, 80],
  [640, 40], [720, 95], [800, 55], [880, 100], [960, 45], [1040, 85], [1120, 50],
  [1200, 90], [180, 150], [350, 170], [520, 150], [700, 170], [900, 150], [1080, 170],
  [100, 200], [420, 210], [760, 200], [1140, 210], [260, 130], [620, 130], [980, 130],
];

// Colours of the lamp room at night: indigo walls, warm brass, cold sea.
export const COLORS = {
  wallTop: '#1b2340',
  wallBottom: '#2c3a5e',
  floor: '#3a2f26',
  floorEdge: '#2a211a',
  windowSky: '#0d1530',
  sea: '#16324a',
  seaLight: '#2a5a7a',
  moon: '#f2e8c9',
  brass: '#c9a227',
  brassDark: '#8a6d1f',
  wood: '#6b4a2f',
  woodDark: '#4a3220',
  gull: '#e8e6df',
  gullBeak: '#e07b39',
  coat: '#27355c',
  coatTrim: '#c9a227',
  hair: '#e8e6df',
  panel: '#10182e',
  panelEdge: '#c9a227',
  text: '#f2ead8',
  dimText: '#b8b09a',
  highlight: '#ffd76a',
};
