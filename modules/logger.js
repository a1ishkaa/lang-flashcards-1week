import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const LOG_DIR = 'logs';
const LOG_FILE = path.join(LOG_DIR, 'requests.log');

export async function logRequest(req, res, startTime) {
  const duration = Date.now() - startTime;
  const line = `[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} ${duration}ms`;

  console.log(line);

  try {
    await mkdir(LOG_DIR, { recursive: true });
    await appendFile(LOG_FILE, line + '\n');
  } catch (error) {
    console.error('Could not write to the log file:', error.message);
  }
}
