# Password Generator

Cryptographically secure password generator using the Web Crypto API.

**Part of [Loopy HQ](https://loopyhq.com)** — free, single-purpose web tools.

## Features

- Adjustable length (8-64 characters)
- Character set control: uppercase, lowercase, numbers, symbols
- Look-alike character exclusion (I, l, 1, O, 0, o)
- Live entropy and strength estimate
- 100% client-side — nothing transmitted

## Usage

### Live Tool
https://loopyhq.com/tools/password-generator

### Standalone JavaScript

```javascript
const { generatePassword } = require('./PasswordGenerator.js');

// Generate with defaults (20 chars, all character sets)
const result = generatePassword();
console.log(result.password);  // e.g., "K7$mP2@nX9qL4&vR5wYz"
console.log(result.entropy);   // e.g., 131
console.log(result.strength);  // { level: 4, label: 'Excellent' }

// Custom options
const custom = generatePassword({
  length: 16,
  lowercase: true,
  uppercase: true,
  numbers: true,
  symbols: false,
  excludeLookalikes: true
});
```

## API

### `generatePassword(options)`

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `length` | number | 20 | Password length (8-64) |
| `lowercase` | boolean | true | Include a-z |
| `uppercase` | boolean | true | Include A-Z |
| `numbers` | boolean | true | Include 0-9 |
| `symbols` | boolean | true | Include !@#$%^&*... |
| `excludeLookalikes` | boolean | false | Exclude Il1O0o |

### Returns

```javascript
{
  password: string,    // Generated password
  entropy: number,     // Entropy in bits (rounded)
  strength: {
    level: number,     // 0-4 (None to Excellent)
    label: string      // "None", "Weak", "Fair", "Strong", "Excellent"
  }
}
```

## Security

- Uses `crypto.getRandomValues()` for cryptographic randomness
- Rejection sampling ensures unbiased distribution
- Guarantees at least one character from each enabled set
- No network requests, no storage, no logging

## License

MIT
