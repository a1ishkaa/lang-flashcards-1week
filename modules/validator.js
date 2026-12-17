const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

export function validateCard(body) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return ['Request body must be a JSON object'];
  }

  const errors = [];

  if (!isNonEmptyString(body.word)) {
    errors.push('word is required and must be a non-empty string');
  }
  if (!isNonEmptyString(body.translation)) {
    errors.push('translation is required and must be a non-empty string');
  }
  if (!isNonEmptyString(body.language)) {
    errors.push('language is required and must be a non-empty string');
  }
  if (!LEVELS.includes(body.level)) {
    errors.push('level is required and must be one of: ' + LEVELS.join(', '));
  }
  if (typeof body.learned !== 'boolean') {
    errors.push('learned is required and must be true or false');
  }
  if (!Number.isInteger(body.timesReviewed) || body.timesReviewed < 0) {
    errors.push('timesReviewed is required and must be a whole number, 0 or more');
  }
  if (body.example !== undefined && typeof body.example !== 'string') {
    errors.push('example must be a string');
  }

  return errors;
}
