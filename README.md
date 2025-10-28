# 🔐 TinyCipher

**TinyCipher** is a *minimal byte-oriented stream cipher* based on a modified **data-dependent 8-bit Xorshift PRNG**, designed for **constrained environments** such as 8-bit microcontrollers.  
It demonstrates how a small pseudo-random generator can be adapted into a reversible byte-mixing cipher suitable for systems with limited resources.

> ⚠️ **Disclaimer:**  
> TinyCipher is **not a tested secure cryptographic algorithm**.  
> It is an **experimental design** intended for evaluating simple stream cipher structures.

---

## ✨ Overview

TinyCipher is a a stream cipher driven by multiple 8-bit Xorshift generators.

Its goal is to show how a self-contained algorithm can be implemented in **embedded C**, **assembler**, or other low-level languages where simplicity, determinism, and portability matter.

The **JavaScript implementation** included here is a **reference implementation**, provided for readability, testing, and experimentation.

---

## 🧩 Features

- 🧮 **Lightweight 8-bit stream cipher**
- 🔁 **Symmetric stream cipher** — same function for encryption and decryption
- ⚙️ **Fixed 256-bit key** (seeding 8 parallel PRNGs × 32 bits each)
- 🧪 **Reference implementation** for translation to embedded C / ASM
- 🧰 **Public domain (CC0)** — free for any use

---

## 🧰 Example Usage

```js
import { TinyCipher } from './TinyCipher.js';

// Generate a 256-bit (32-byte) private key
const privateKey = new Uint8Array(TinyCipher.keySize);
crypto.getRandomValues(privateKey);

// Encrypt a message
const ciphertext = TinyCipher.encrypt("hello world", privateKey);

// Display ciphertext as hex
const hex = Array.from(ciphertext, b => b.toString(16).padStart(2, '0')).join(' ');
console.log("Ciphertext:", hex);

// Decrypt back to plaintext
const plaintext = TinyCipher.decrypt(ciphertext, privateKey);
console.log("Decrypted:", plaintext);
