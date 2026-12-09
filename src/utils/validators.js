export function isRequired(value) {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

export function isEmail(value) {
  if (!value) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

export function isIndianPhone(value) {
  if (!value) return false;
  const cleaned = String(value).replace(/[\s\-+]/g, '');
  return /^(91)?[6-9]\d{9}$/.test(cleaned);
}

export function isPincode(value) {
  if (!value) return false;
  return /^[1-9]\d{5}$/.test(String(value).trim());
}

export function isPositiveNumber(value) {
  const num = Number(value);
  return !Number.isNaN(num) && num > 0;
}

export function minLength(value, min) {
  return String(value || '').trim().length >= min;
}

export function validateForm(values, rules) {
  const errors = {};
  Object.entries(rules).forEach(([field, fieldRules]) => {
    const val = values[field];
    for (const rule of fieldRules) {
      const errorMsg = rule(val, values);
      if (errorMsg) {
        errors[field] = errorMsg;
        break;
      }
    }
  });
  return errors;
}
