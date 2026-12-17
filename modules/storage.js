import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const DATA_DIR = 'data';
const DATA_FILE = path.join(DATA_DIR, 'cards.json');

async function saveAll(cards) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(cards, null, 2));
}

async function readAll() {
  let text;

  try {
    text = await readFile(DATA_FILE, 'utf-8');
  } catch (error) {
    if (error.code === 'ENOENT') {
      await saveAll([]);
      return [];
    }
    throw error;
  }

  let cards;
  try {
    cards = JSON.parse(text);
  } catch (error) {
    throw new Error(`${DATA_FILE} contains invalid JSON: ${error.message}`);
  }

  if (!Array.isArray(cards)) {
    throw new Error(`${DATA_FILE} must contain an array`);
  }

  return cards;
}

export async function getAll() {
  return await readAll();
}

export async function getById(id) {
  const cards = await readAll();
  return cards.find((card) => card.id === id);
}

export async function create(data) {
  const cards = await readAll();

  const card = {
    id: crypto.randomUUID(),
    word: data.word.trim(),
    translation: data.translation.trim(),
    language: data.language.trim(),
    level: data.level,
    learned: data.learned,
    timesReviewed: data.timesReviewed,
    example: (data.example || '').trim(),
  };

  cards.push(card);
  await saveAll(cards);
  return card;
}
