function validateProduct(data, isPartial = false) {
  const errors = [];
  const clean = {};

  if (!isPartial || Object.prototype.hasOwnProperty.call(data, 'name')) {
    if (data.name === undefined || data.name === null || data.name === '') {
      errors.push('name is required');
    } else if (typeof data.name !== 'string' || !data.name.trim()) {
      errors.push('name must be a non-empty string');
    } else {
      clean.name = data.name.trim();
    }
  }

  if (!isPartial || Object.prototype.hasOwnProperty.call(data, 'category')) {
    if (data.category === undefined || data.category === null || data.category === '') {
      errors.push('category is required');
    } else if (typeof data.category !== 'string' || !data.category.trim()) {
      errors.push('category must be a non-empty string');
    } else {
      clean.category = data.category.trim();
    }
  }

  if (!isPartial || Object.prototype.hasOwnProperty.call(data, 'price')) {
    if (data.price === undefined || data.price === null) {
      errors.push('price is required');
    } else if (typeof data.price !== 'number' || Number.isNaN(data.price) || data.price < 0) {
      errors.push('price must be a number >= 0');
    } else {
      clean.price = data.price;
    }
  }

  if (!isPartial || Object.prototype.hasOwnProperty.call(data, 'inStock')) {
    if (data.inStock === undefined || data.inStock === null) {
      errors.push('inStock is required');
    } else if (typeof data.inStock !== 'boolean') {
      errors.push('inStock must be a boolean');
    } else {
      clean.inStock = data.inStock;
    }
  }

  return { errors, clean };
}

module.exports = {
  validateProduct,
};
