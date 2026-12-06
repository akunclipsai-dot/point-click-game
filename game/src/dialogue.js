// Dialogue: every line the game can say, and the log the player can re-read.
// Lines are chosen by the world from the state, never at random, so the same
// clicks always give the same words. The log keeps every line in order.
export const LINES = {
  intro: {
    speaker: 'Mara',
    text: 'The lamp is dark, and dawn is three hours away. If no ship sees this light, the Grey Sea keeps another crew.',
  },
  lampDark: {
    speaker: 'Mara',
    text: 'The great lamp, cold as a church bell. Its wick is dry as old bone — it will not take a match until it is oiled.',
  },
  lampOiled: {
    speaker: 'Mara',
    text: 'The wick drinks the oil and shines. One match now, and the whole sea will see us.',
  },
  lampLit: {
    speaker: 'Mara',
    text: 'There. The lamp is lit. Dawn is breaking over the Grey Sea, and every ship out there is coming home.',
  },
  chestLocked: {
    speaker: 'Mara',
    text: 'My sea-chest, locked since the storm of ’41. Whatever is inside, the brass key should still fit it.',
  },
  chestOpen: {
    speaker: 'Mara',
    text: 'The chest sighs open. Inside, wrapped in sailcloth: a can of lamp oil, still full. The old keeper knew.',
  },
  chestEmpty: {
    speaker: 'Mara',
    text: 'The chest stands open and empty now. Just dust, and the smell of salt and oil.',
  },
  gullFirst: {
    speaker: 'Pip the gull',
    text: 'Kraw! You are up late, keeper. The chest smells of oil, and oil smells of light. Open it, and stop staring at me.',
  },
  gullAfterKey: {
    speaker: 'Pip the gull',
    text: 'Kraw! You used the key! I told you — the chest smells of oil. I am always right. I am a gull.',
  },
  gullAfterOil: {
    speaker: 'Pip the gull',
    text: 'Kraw! You oiled the lamp and you still have not struck a match. The sea does not wait, keeper. Neither do I.',
  },
  gullAfterLit: {
    speaker: 'Pip the gull',
    text: 'Kraw! There it is! The whole sea can see us now. I shall tell every gull from here to the Grey Rocks.',
  },
  logbookHint: {
    speaker: 'Mara',
    text: 'The logbook, in my own hand: “A dry wick takes no flame. Oil first, then the match. The gull knows the chest.”',
  },
  logbookAfter: {
    speaker: 'Mara',
    text: 'The logbook again: “Oil first, then the match.” I wrote it three times, so I would not forget. I forgot anyway.',
  },
  keyOnLamp: {
    speaker: 'Mara',
    text: 'The key is for locks, not lamps. The lamp wants oil, and the oil is in the chest.',
  },
  matchesOnLampDry: {
    speaker: 'Mara',
    text: 'The match flares and dies. A dry wick takes no flame — oil first, then the match.',
  },
  matchesOnChest: {
    speaker: 'Mara',
    text: 'Burning the chest would burn the oil inside it. No. The key opens it; fire does not.',
  },
  oilOnGull: {
    speaker: 'Pip the gull',
    text: 'Kraw! Keep your oil off my feathers, keeper. I am a lookout, not a lantern.',
  },
  keyOnGull: {
    speaker: 'Pip the gull',
    text: 'Kraw! A key? I have no pockets, keeper. Try the chest — keys are for locks.',
  },
  matchesOnGull: {
    speaker: 'Pip the gull',
    text: 'Kraw! No fire near my feathers! Strike your matches at the lamp, once it is oiled.',
  },
  oilOnChest: {
    speaker: 'Mara',
    text: 'The chest is locked. Oil will not open it — the brass key will.',
  },
  keyOnChest: {
    speaker: 'Mara',
    text: 'The key turns with a click that echoes up the tower. The sea-chest is open.',
  },
  oilOnLamp: {
    speaker: 'Mara',
    text: 'I tip the oil can. The wick drinks, dark and slow. Now it will take a flame.',
  },
  matchesOnLamp: {
    speaker: 'Mara',
    text: 'The match catches. The wick takes hold, and the lamp wakes with a low, golden hum.',
  },
  useNothing: {
    speaker: 'Mara',
    text: 'I should pick something from my belt first — or just look, and listen.',
  },
  walkTo: {
    speaker: 'Mara',
    text: 'One moment. The tower floor is cold, and my knees are older than this lamp.',
  },
};

// A small log: every line the game says, newest last, so the scene is worth re-reading.
export function createDialogue() {
  return { entries: [], current: LINES.intro };
}

export function say(dialogue, line) {
  dialogue.current = line;
  dialogue.entries.push(line);
  if (dialogue.entries.length > 40) dialogue.entries.shift();
}
