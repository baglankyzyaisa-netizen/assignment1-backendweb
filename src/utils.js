function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    ...extraHeaders,
  });
  res.end(body);
}

function sendError(res, statusCode, message, details = null) {
  const error = { status: statusCode, message };
  if (details) {
    error.details = details;
  }
  sendJson(res, statusCode, { error });
}

function sendNoContent(res) {
  res.writeHead(204);
  res.end();
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';

    req.on('data', (chunk) => {
      raw += chunk;
    });

    req.on('end', () => {
      if (!raw.trim()) {
        const err = new Error('Request body is empty');
        err.statusCode = 400;
        return reject(err);
      }

      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        const err = new Error('Invalid JSON');
        err.statusCode = 400;
        return reject(err);
      }

      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
        const err = new Error('Request body must be a JSON object');
        err.statusCode = 400;
        return reject(err);
      }

      resolve(parsed);
    });

    req.on('error', (err) => reject(err));
  });
}

module.exports = {
  sendJson,
  sendError,
  sendNoContent,
  parseBody,
};
