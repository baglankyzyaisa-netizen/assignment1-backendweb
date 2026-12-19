const crypto = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validateProduct } = require('./validate');
const { sendJson, sendError, sendNoContent, parseBody } = require('./utils');

function handleInfo(req, res) {
  sendJson(res, 200, {
    name: 'Aisha Baglankyzy',
    group: 'SE-2537',
    variant: 4,
    resource: 'Products',
    endpoints: [
      'GET /',
      'GET /api/products',
      'GET /api/products?category=<value>',
      'GET /api/products/:id',
      'POST /api/products',
      'PUT /api/products/:id',
      'PATCH /api/products/:id',
      'DELETE /api/products/:id',
    ],
  });
}

async function handleGetAll(req, res, url) {
  const items = await readAll();
  const category = url.searchParams.get('category');

  const result = category
    ? items.filter((item) => item.category.toLowerCase() === category.toLowerCase())
    : items;

  sendJson(res, 200, {
    count: result.length,
    data: result,
  });
}

async function handleGetOne(req, res, id) {
  const items = await readAll();
  const item = items.find((p) => p.id === id);

  if (!item) {
    return sendError(res, 404, 'Product not found');
  }

  sendJson(res, 200, { data: item });
}

async function handleCreate(req, res) {
  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return sendError(res, 400, err.message);
  }

  const { errors, clean } = validateProduct(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const now = new Date().toISOString();
  const newProduct = {
    id: crypto.randomUUID(),
    ...clean,
    createdAt: now,
    updatedAt: now,
  };

  const items = await readAll();
  items.push(newProduct);
  await writeAll(items);

  sendJson(
    res,
    201,
    { data: newProduct },
    { Location: `/api/products/${newProduct.id}` }
  );
}

async function handleReplace(req, res, id) {
  const items = await readAll();
  const index = items.findIndex((p) => p.id === id);

  if (index === -1) {
    return sendError(res, 404, 'Product not found');
  }

  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return sendError(res, 400, err.message);
  }

  const { errors, clean } = validateProduct(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const existing = items[index];
  const updated = {
    id: existing.id,
    ...clean,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  items[index] = updated;
  await writeAll(items);

  sendJson(res, 200, { data: updated });
}

async function handleUpdate(req, res, id) {
  const items = await readAll();
  const index = items.findIndex((p) => p.id === id);

  if (index === -1) {
    return sendError(res, 404, 'Product not found');
  }

  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return sendError(res, 400, err.message);
  }

  const { errors, clean } = validateProduct(body, true);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const existing = items[index];
  const updated = {
    ...existing,
    ...clean,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  items[index] = updated;
  await writeAll(items);

  sendJson(res, 200, { data: updated });
}

async function handleDelete(req, res, id) {
  const items = await readAll();
  const index = items.findIndex((p) => p.id === id);

  if (index === -1) {
    return sendError(res, 404, 'Product not found');
  }

  items.splice(index, 1);
  await writeAll(items);

  sendNoContent(res);
}

module.exports = {
  handleInfo,
  handleGetAll,
  handleGetOne,
  handleCreate,
  handleReplace,
  handleUpdate,
  handleDelete,
};
