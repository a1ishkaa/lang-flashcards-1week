import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getAll, getById, create } from './storage.js';
import { validateCard } from './validator.js';
import { sendJson, sendError, sendHtmlNotFound, readBody } from './http-utils.js';

const STATIC_FILES = {
  '/': { file: 'index.html', type: 'text/html; charset=utf-8' },
  '/index.html': { file: 'index.html', type: 'text/html; charset=utf-8' },
  '/style.css': { file: 'style.css', type: 'text/css; charset=utf-8' },
  '/app.js': { file: 'app.js', type: 'text/javascript; charset=utf-8' },
};

async function serveStatic(res, pathname) {
  const info = STATIC_FILES[pathname];

  if (!info) {
    return false;
  }

  const content = await readFile(path.join('public', info.file));
  res.writeHead(200, { 'Content-Type': info.type });
  res.end(content);
  return true;
}

function methodNotAllowed(req, res, allowedMethods) {
  const allow = allowedMethods.join(', ');
  res.setHeader('Allow', allow);
  sendError(res, 405, `Method ${req.method} is not allowed here. Allowed methods: ${allow}`);
}

async function getCards(res, url) {
  const language = url.searchParams.get('language');
  let cards = await getAll();

  if (language) {
    cards = cards.filter((card) => card.language.toLowerCase() === language.toLowerCase());
  }

  sendJson(res, 200, cards);
}

async function getCard(res, id) {
  const card = await getById(id);

  if (!card) {
    return sendError(res, 404, `Card with id ${id} not found`);
  }

  sendJson(res, 200, card);
}

async function createCard(req, res) {
  const text = await readBody(req);

  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return sendError(res, 400, 'Request body is not valid JSON');
  }

  const errors = validateCard(body);
  if (errors.length > 0) {
    return sendError(res, 400, errors.join('; '));
  }

  const card = await create(body);
  res.setHeader('Location', `/api/cards/${card.id}`);
  sendJson(res, 201, card);
}

async function handleApi(req, res, url, parts) {
  if (parts[1] !== 'cards' || parts.length > 3) {
    return sendError(res, 404, `API route ${url.pathname} not found`);
  }

  const id = parts[2];

  if (id === undefined) {
    if (req.method === 'GET') return getCards(res, url);
    if (req.method === 'POST') return createCard(req, res);
    return methodNotAllowed(req, res, ['GET', 'POST']);
  }

  if (req.method === 'GET') return getCard(res, id);
  return methodNotAllowed(req, res, ['GET']);
}

export async function handleRequest(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const parts = url.pathname.split('/').filter((part) => part !== '');

  if (parts[0] === 'api') {
    return handleApi(req, res, url, parts);
  }

  if (req.method === 'GET') {
    const served = await serveStatic(res, url.pathname);
    if (served) return;
  }

  sendHtmlNotFound(res);
}
