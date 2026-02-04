# tango-es6-guid-generator

A lightweight, dependency-free **RFC4122 v4 GUID generator** for **Node.js** projects built using **ES6 modules**.

`tango-es6-guid-generator` provides a small API for generating cryptographically secure GUIDs, along with helper functions for validation and testing. 

---

## ✨ Features

- **RFC4122 v4 compliant GUID generation**
- **Cryptographically secure randomness** using Node’s built-in `crypto` module
- **ES6 module support**
  - Clean `import` syntax
  - No CommonJS boilerplate
- **Zero runtime dependencies**
- **Public validation helpers** for testing and consumer use

---

## 📦 Installation

```bash
npm install tango-es6-guid-generator
```

---

## 🚀 Quick Start

```js
import {
  generateGuid,
  generateEmptyGuid,
  isGuidV4,
  isEmptyGuid
} from 'tango-es6-guid-generator';

const generatedGuid = generateGuid();

console.log(generatedGuid);            // e.g. "3f9c2a1e-6d7e-4b6a-9c3a-8d1e2f4a9b7c"
console.log(isGuidV4(generatedGuid));  // true
```

---

## 🧪 Examples

### Example 1 — Generate a GUID

```js
const generatedGuid = generateGuid();

// Always returns a valid, non-empty RFC4122 v4 GUID
```

---

### Example 2 — Generate Empty GUID

```js
const emptyGuid = generateEmptyGuid();

console.log(emptyGuid);
// "00000000-0000-0000-0000-000000000000"
```

The empty GUID is provided as an **explicit value** and is never returned by `generateGuid()`.

---

### Example 3 — Helpers

```js
isGuidV4('not-a-guid');               // false
isGuidV4(generateGuid());             // true
isEmptyGuid(generateEmptyGuid());     // true
isEmptyGuid(generateGuid());          // false
```

These helpers are useful for:
- testing
- input validation

---

## 📚 Public API

`tango-es6-guid-generator` exposes **four functions**.

### `generateGuid()`

```js
const generatedGuid = generateGuid();
```

- Returns a cryptographically secure **RFC4122 v4 GUID**
- Always returns a **non-empty** value
- Never returns the empty GUID

---

### `generateEmptyGuid()`

```js
const emptyGuid = generateEmptyGuid();
```

- Returns the all-zero GUID:
  ```
  00000000-0000-0000-0000-000000000000
  ```

---

### `isGuidV4(value)`

```js
isGuidV4(value);
```

- Returns `true` if `value` is a valid RFC4122 v4 GUID
- Returns `false` otherwise

---

### `isEmptyGuid(value)`

```js
isEmptyGuid(value);
```

- Returns `true` if `value` equals the empty GUID
- Returns `false` otherwise

---

## 🧠 Implementation Notes

- This module targets **Node.js**
- Randomness is sourced from Node’s built-in `crypto.randomBytes`
- No browser or Web Crypto support is included by design

---

## 🎯 Design Philosophy

`tango-es6-guid-generator` is intentionally minimal.

- Small, explicit API
- No configuration
- No mutable global state
- No external dependencies
- Predictable behavior
- Easy to test and reason about
