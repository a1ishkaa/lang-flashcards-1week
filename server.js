import http from 'node:http';
import { handleRequest } from './modules/router.js';
import { logRequest } from './modules/logger.js';
import { sendError } from './modules/http-utils.js';

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const startTime = Date.now();

  res.on('finish', () => {
    logRequest(req, res, startTime);
  });

  try {
    await handleRequest(req, res);
  } catch (error) {
    console.error('Unexpected error:', error);
    if (!res.headersSent) {
      sendError(res, 500, 'Internal Server Error');
    }
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
