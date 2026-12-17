function sendJson(res, status, body, headers = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...headers
  });
  if (status === 204) {
    res.end();
  } else {
    res.end(JSON.stringify(body));
  }
}

function sendError(res, status, message, details, headers) {
  const error = { status, message };
  if (details) error.details = details;
  sendJson(res, status, { error }, headers);
}

async function parseBody(req) {
  let raw = '';
  req.setEncoding('utf8');
  for await (const chunk of req) raw += chunk;
  try {
    const body = JSON.parse(raw);
    if (body === null || typeof body !== 'object' || Array.isArray(body)) {
      return { error: 'Body must be a JSON object' };
    }
    return { body };
  } catch {
    return { error: 'Invalid JSON' };
  }
}

module.exports = { sendJson, sendError, parseBody };
