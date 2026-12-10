// Input validation utilities for CodeLab simulators

export const SORTING_LIMITS = {
  MIN_SIZE: 3,
  MAX_SIZE: 24,
  MIN_VALUE: 1,
  MAX_VALUE: 99,
};

export const SEARCH_LIMITS = {
  MIN_SIZE: 3,
  MAX_SIZE: 20,
  MIN_VALUE: -999,
  MAX_VALUE: 999,
};

export const STRUCTURE_LIMITS = {
  MIN_CAPACITY: 4,
  MAX_CAPACITY: 12,
  MAX_ITEM_LENGTH: 16,
};

/**
 * Parses a comma or space separated numeric string into an array of integers.
 */
export function parseNumericArrayInput(rawInput, { minSize, maxSize, minValue, maxValue }) {
  if (!rawInput || !rawInput.trim()) {
    return {
      valid: false,
      error: 'Please enter at least a few numbers separated by commas or spaces.',
      values: [],
    };
  }

  const tokens = rawInput
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean);

  if (tokens.length < minSize) {
    return {
      valid: false,
      error: `Please enter at least ${minSize} numbers to run a meaningful simulation.`,
      values: [],
    };
  }

  if (tokens.length > maxSize) {
    return {
      valid: false,
      error: `Array is too large (${tokens.length} items). Maximum allowed is ${maxSize} items for clear visualization.`,
      values: [],
    };
  }

  const parsed = [];
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (!/^-?\d+$/.test(token)) {
      return {
        valid: false,
        error: `"${token}" is not a valid integer. Please enter whole numbers only.`,
        values: [],
      };
    }
    const num = Number(token);
    if (num < minValue || num > maxValue) {
      return {
        valid: false,
        error: `Value ${num} is out of range. Please keep numbers between ${minValue} and ${maxValue}.`,
        values: [],
      };
    }
    parsed.push(num);
  }

  return {
    valid: true,
    error: null,
    values: parsed,
  };
}

export function isArraySortedAscending(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) {
      return false;
    }
  }
  return true;
}

export function validateStructureValue(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter a value before performing this operation.', value: '' };
  }
  if (trimmed.length > STRUCTURE_LIMITS.MAX_ITEM_LENGTH) {
    return {
      valid: false,
      error: `Value is too long. Keep it under ${STRUCTURE_LIMITS.MAX_ITEM_LENGTH} characters.`,
      value: '',
    };
  }
  return { valid: true, error: null, value: trimmed };
}

export function validateTargetInput(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter a target number to search for.', value: null };
  }
  if (!/^-?\d+$/.test(trimmed)) {
    return { valid: false, error: `"${trimmed}" is not a valid integer target.`, value: null };
  }
  const num = Number(trimmed);
  if (num < SEARCH_LIMITS.MIN_VALUE || num > SEARCH_LIMITS.MAX_VALUE) {
    return {
      valid: false,
      error: `Target must be between ${SEARCH_LIMITS.MIN_VALUE} and ${SEARCH_LIMITS.MAX_VALUE}.`,
      value: null,
    };
  }
  return { valid: true, error: null, value: num };
}
