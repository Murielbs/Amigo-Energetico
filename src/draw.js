// Valor aleatório escolhido uma vez para esta edição. Mantenha-o nas republicações.
const DRAW_SEED = "37d1133b2b138ee3f4a042c9466eb767";

function createRandom(seed) {
  let state = seed >>> 0;

  return function random() {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(items, random) {
  const shuffled = items.slice();

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

function hashNames(names) {
  let hash = 2166136261;

  for (const character of names.join("\u0000")) {
    hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  }

  return hash >>> 0;
}

export function createAssignments(participants) {
  const names = participants.map((name) => name.trim()).filter(Boolean);

  if (names.length < 2) {
    throw new Error("Adicione pelo menos duas pessoas à lista de participantes.");
  }

  const normalizedNames = names.map((name) => name.toLocaleLowerCase("pt-BR"));
  if (new Set(normalizedNames).size !== names.length) {
    throw new Error("Remova os nomes repetidos da lista de participantes.");
  }

  const random = createRandom(hashNames([DRAW_SEED, ...names]));

  for (let attempt = 0; attempt < 1000; attempt += 1) {
    const recipients = shuffle(names, random);
    const hasNoSelfDraw = recipients.every((recipient, index) => recipient !== names[index]);

    if (hasNoSelfDraw) {
      return Object.fromEntries(names.map((person, index) => [person, recipients[index]]));
    }
  }

  const recipients = names.slice(1).concat(names[0]);
  return Object.fromEntries(names.map((person, index) => [person, recipients[index]]));
}
