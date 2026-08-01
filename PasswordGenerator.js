/**
 * Password Generator - Loopy HQ
 * Cryptographically secure password generator using Web Crypto API
 * 
 * @license MIT
 * @see https://loopyhq.com/tools/password-generator
 */

const CHARSETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  number: '0123456789',
  symbol: '!@#$%^&*()-_=+[]{}<>?/;:,.'
};

const LOOKALIKES = 'Il1O0o';

/**
 * Unbiased random integer in [0, max) using rejection sampling
 * @param {number} max - Upper bound (exclusive)
 * @returns {number} Random integer
 */
function randomInt(max) {
  const buffer = new Uint32Array(1);
  const limit = Math.floor(4294967296 / max) * max;
  let value;
  do {
    crypto.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);
  return value % max;
}

/**
 * Fisher-Yates shuffle
 * @param {Array} items - Array to shuffle
 * @returns {Array} Shuffled array
 */
function shuffle(items) {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

/**
 * Calculate password entropy in bits
 * @param {number} length - Password length
 * @param {number} poolSize - Character pool size
 * @returns {number} Entropy in bits
 */
function calculateEntropy(length, poolSize) {
  return length * Math.log2(poolSize);
}

/**
 * Get strength description based on entropy
 * @param {number} bits - Entropy in bits
 * @returns {{level: number, label: string}} Strength info
 */
function describeStrength(bits) {
  if (bits === 0) return { level: 0, label: 'None' };
  if (bits < 40) return { level: 1, label: 'Weak' };
  if (bits < 60) return { level: 2, label: 'Fair' };
  if (bits < 80) return { level: 3, label: 'Strong' };
  return { level: 4, label: 'Excellent' };
}

/**
 * Generate a cryptographically secure password
 * @param {Object} options - Generation options
 * @param {number} options.length - Password length (8-64)
 * @param {boolean} options.lowercase - Include lowercase letters
 * @param {boolean} options.uppercase - Include uppercase letters
 * @param {boolean} options.numbers - Include numbers
 * @param {boolean} options.symbols - Include symbols
 * @param {boolean} options.excludeLookalikes - Exclude confusing characters
 * @returns {{password: string, entropy: number, strength: {level: number, label: string}}}
 */
function generatePassword(options = {}) {
  const {
    length = 20,
    lowercase = true,
    uppercase = true,
    numbers = true,
    symbols = true,
    excludeLookalikes = false
  } = options;

  // Build character pool
  const sets = [];
  if (lowercase) sets.push(CHARSETS.lower);
  if (uppercase) sets.push(CHARSETS.upper);
  if (numbers) sets.push(CHARSETS.number);
  if (symbols) sets.push(CHARSETS.symbol);

  if (sets.length === 0) {
    return { password: '', entropy: 0, strength: describeStrength(0) };
  }

  // Filter lookalikes if requested
  const filteredSets = excludeLookalikes
    ? sets.map(set => Array.from(set).filter(c => !LOOKALIKES.includes(c)).join(''))
    : sets;

  const pool = filteredSets.join('');
  
  // Ensure at least one character from each enabled set
  const characters = filteredSets.map(set => set[randomInt(set.length)]);
  
  // Fill remaining length
  while (characters.length < length) {
    characters.push(pool[randomInt(pool.length)]);
  }

  const password = shuffle(characters).join('');
  const entropy = calculateEntropy(password.length, pool.length);

  return {
    password,
    entropy: Math.round(entropy),
    strength: describeStrength(entropy)
  };
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { generatePassword, calculateEntropy, describeStrength };
}
