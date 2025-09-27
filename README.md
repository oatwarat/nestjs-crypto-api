# NestJS Crypto API

NestJS service that provides two endpoints for encrypting and decrypting text using a hybrid RSA + AES approach.  

---

## Features
- **POST /get-encrypt-data**  
  Accepts a plain text payload, generates a random AES key, encrypts the payload with AES, and then encrypts the AES key with the RSA private key.  
  Returns both encrypted parts.

- **POST /get-decrypt-data**  
  Accepts the encrypted AES key and encrypted payload, decrypts them using the RSA public key and AES, and returns the original payload.

---

## Generate RSA Keys
Go to [https://cryptotools.net/rsagen](https://cryptotools.net/rsagen) and generate a **1024-bit RSA key pair**.  
Save them as files under:

```
src/keys/private.pem
src/keys/public.pem
```

Put it in the above file as this format:

```
-----BEGIN RSA PRIVATE KEY-----
... your private key ...
-----END RSA PRIVATE KEY-----
```

```
-----BEGIN PUBLIC KEY-----
... your public key ...
-----END PUBLIC KEY-----
```

---

## Installation
```bash
npm install
npm run build
```

---

## Run the service
```bash
npm run start
```

The server will start at:
- API base: http://localhost:3000  
- Swagger docs: http://localhost:3000/api-docs  

---

## Run tests
```bash
npm test
```

---
