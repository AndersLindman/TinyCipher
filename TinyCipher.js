/**
 * TinyCipher.js
 *
 * A minimal byte-oriented stream cipher based on a modified data-dependent 8-bit Xorshift PRNG.
 * Designed for constrained 8-bit environments as an experimental design.
 *
 * This JavaScript implementation serves as a clear, reference version
 * for potential translation to embedded C or assembly language.
 *
 * ⚠️ Not intended for secure cryptographic use without thorough testing and analysis.
 *
 * @version 1.0.0
 * @author Anders Lindman
 * @license CC0-1.0 (Public Domain)
 *
 * This work is dedicated to the public domain under the
 * Creative Commons Zero 1.0 Universal license.
 * For details, see: https://creativecommons.org/publicdomain/zero/1.0/
 */

const TinyCipher = {
  // PRNG state variables
  x: 0,
  y: 0,
  z: 0,
  w: 0,

  keySize: 32, // 256-bit key size

  nrOfInstances: 8,

  // Data-dependent 8-bit Xorshift
  rnd(data) {
    const t = ((this.x ^ data) ^ (this.x << 3)) & 0xff
    this.x = this.y
    this.y = this.z
    this.z = this.w
    this.w = (this.w ^ (this.w >> 1) ^ t ^ ((t << 2) & 0xff)) & 0xff
    return this.w
  },

  setSeed(a, b, c, d) {
    this.x = a & 0xff
    this.y = b & 0xff
    this.z = c & 0xff
    this.w = d & 0xff
  },

  // Create a shallow clone of this instance
  instance() {
    // Create new object with the same prototype as this one
    const clone = Object.create(Object.getPrototypeOf(this))
    // Copy only own properties (shallow copy)
    Object.assign(clone, this)
    return clone
  },

  seedInstances(key) {
    for (let i = 0; i < this.nrOfInstances; i++) {
      const rnd =this.instances[i]
      const k = i * 4
      rnd.setSeed(key[k], key[k + 1], key[k + 2], key[k + 3])
    }
  },

  keyedRnd() {
    this.instances = new Array(this.nrOfInstances)
    let k = 0
    for (let i = 0; i < this.nrOfInstances; i++) {
      const rnd =this.instance()
      this.instances[i] = rnd
    }
  },

  cipher(plaintext, key) {
    if (!this.instances) {
      this.keyedRnd()
    }
    this.seedInstances(key)

    const ciphertext = new Uint8Array(plaintext)
    const r = this.instances
    
    for (let i = 0; i < plaintext.length; i++) {
      for (let j = 0; j < this.nrOfInstances; j++) {
        ciphertext[i] ^= r[j].rnd(r[(j + 1) % this.nrOfInstances].rnd(0))
      }
    }

    return ciphertext
  },

  encrypt(message, privateKey) {
    const encoder = new TextEncoder()
    const plaintext = encoder.encode(message)
    return this.cipher(plaintext, privateKey)
  },

  decrypt(ciphertext, privateKey) {
    const plaintext = this.cipher(ciphertext, privateKey)
    const decoder = new TextDecoder()
    return decoder.decode(plaintext)
  }
}

// Example usage

function logHex(uint8Array) {
    const hex = Array.from(uint8Array, byte => 
        byte.toString(16).padStart(2, '0')
    ).join(' ')
    console.log(hex)
}

const privateKey = new Uint8Array(TinyCipher.keySize)
crypto.getRandomValues(privateKey)
const ciphertext = TinyCipher.encrypt("hello world", privateKey)
logHex(ciphertext)
const plaintext = TinyCipher.decrypt(ciphertext, privateKey)
console.log(plaintext)
