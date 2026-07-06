# @dep/aes 🔐

> Simple AES-GCM encryption and decryption utilities powered by the Web Crypto API.

## [![JSR version](https://jsr.io/badges/@dep/aes)](https://jsr.io/@dep/aes)

## Features ✨

- 🔒 Encrypt text using AES-GCM.
- 🔓 Decrypt encrypted payloads back into plaintext.
- ⚡ Uses the native Web Crypto API (no external dependencies).
- 🌐 Works in Deno, Node.js (18+), and modern browsers.
- 📦 Small, tree-shakeable, and ESM-first.

---

## Installation 📦

- **Deno**:

  ```bash
  deno add jsr:@dep/aes
  ```

- **Node.js (18+) or Browsers**:

  ```bash
  npx jsr add @dep/aes
  ```

  Then import as an ES module:

  ```ts
  import { encrypt, decrypt } from '@dep/aes';
  ```

---

## Usage 🎯

### API 🧩

Encrypt text:

```ts
import { encrypt } from '@dep/aes';

const cipherText = await encrypt('MI4KP4050TD065782', 'dycxov-dYsxir-gykmi7');

console.log(cipherText);
// +vq7dCWJKmBKQN1Z50dzLyDjd5tpwCinAQKt/Mjfvj48g/EKjFZSQX6/2q1V
```

Decrypt text:

```ts
import { decrypt } from '@dep/aes';

const plainText = await decrypt(
  '+vq7dCWJKmBKQN1Z50dzLyDjd5tpwCinAQKt/Mjfvj48g/EKjFZSQX6/2q1V',
  'dycxov-dYsxir-gykmi7',
);

console.log(plainText);
// MI4KP4050TD065782
```

You can also use the namespace export:

```ts
import { aes } from '@dep/aes';

const encrypted = await aes.encrypt(
  'MI4KP4050TD065782',
  'dycxov-dYsxir-gykmi7',
);
const decrypted = await aes.decrypt(
  '+vq7dCWJKmBKQN1Z50dzLyDjd5tpwCinAQKt/Mjfvj48g/EKjFZSQX6/2q1V',
  'dycxov-dYsxir-gykmi7',
);
```

---

## License 📄

MIT License – see [LICENSE](LICENSE) for details.

**Author:** Estarlin R ([estarlincito.com](https://estarlincito.com))
