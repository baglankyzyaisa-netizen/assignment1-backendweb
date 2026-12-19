const {
  handleInfo,
  handleGetAll,
  handleGetOne,
  handleCreate,
  handleReplace,
  handleUpdate,
  handleDelete,
} = require('./handlers');
const { sendError, sendJson } = require('./utils');

function sendMethodNotAllowed(res, allowedMethods) {
  sendJson(
    res,
    405,
    { error: { status: 405, message: 'Method not allowed' } },
    { Allow: allowedMethods.join(', ') }
  );
}

async function route(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const { pathname } = url;
  const method = req.method.toUpperCase();

  if (pathname === '/') {
    if (method === 'GET') {
      return handleInfo(req, res);
    }
    return sendMethodNotAllowed(res, ['GET']);
  }

  if (pathname === '/api/products') {
    if (method === 'GET') {
      return handleGetAll(req, res, url);
    }
    if (method === 'POST') {
      return handleCreate(req, res);
    }
    return sendMethodNotAllowed(res, ['GET', 'POST']);
  }

  const itemMatch = pathname.match(/^\/api\/products\/([^/]+)$/);
  if (itemMatch) {
    const id = decodeURIComponent(itemMatch[1]);
    if (method === 'GET') {
      return handleGetOne(req, res, id);
    }
    if (method === 'PUT') {
      return handleReplace(req, res, id);
    }
    if (method === 'PATCH') {
      return handleUpdate(req, res, id);
    }
    if (method === 'DELETE') {
      return handleDelete(req, res, id);
    }
    return sendMethodNotAllowed(res, ['GET', 'PUT', 'PATCH', 'DELETE']);
  }

  return sendError(res, 404, 'Route not found');
}

module.exports = { route };
