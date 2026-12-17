export function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

export function sendError(res, status, message) {
  sendJson(res, status, { error: message });
}

export function sendHtmlNotFound(res) {
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<h1>404 Not Found</h1><p>This page does not exist.</p><a href="/">Back to home</a>');
}

export async function readBody(req) {
  req.setEncoding('utf-8');
  let body = '';
  for await (const chunk of req) {
    body += chunk;
  }
  return body;
}
