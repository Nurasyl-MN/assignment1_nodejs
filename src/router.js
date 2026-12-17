const { URL } = require('node:url');
const handlers = require('./handlers');
const { sendError } = require('./utils');

async function route(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const path = url.pathname;
  const method = req.method;

  if (path === '/') {
    if (method === 'GET') {
      return handlers.info(req, res);
    }
    return sendError(res, 405, 'Method not allowed', null, { Allow: 'GET' });
  }

  if (path === '/api/courses') {
    if (method === 'GET') {
      return handlers.list(req, res, url);
    }
    if (method === 'POST') {
      return handlers.create(req, res);
    }
    return sendError(res, 405, 'Method not allowed', null, { Allow: 'GET, POST' });
  }

  // Example: /api/courses/123 becomes ['', 'api', 'courses', '123'].
  const parts = path.split('/');
  if (parts.length === 4 && parts[1] === 'api' && parts[2] === 'courses' && parts[3]) {
    const id = parts[3];

    if (method === 'GET') {
      return handlers.getOne(req, res, id);
    }
    if (method === 'PUT') {
      return handlers.change(req, res, id, false);
    }
    if (method === 'PATCH') {
      return handlers.change(req, res, id, true);
    }
    if (method === 'DELETE') {
      return handlers.remove(req, res, id);
    }
    return sendError(res, 405, 'Method not allowed', null, {
      Allow: 'GET, PUT, PATCH, DELETE'
    });
  }

  sendError(res, 404, 'Not found');
}

module.exports = { route };
