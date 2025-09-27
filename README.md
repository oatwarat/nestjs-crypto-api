# NestJS Crypto API

A simple NestJS service that provides two endpoints for encrypting and decrypting text using a hybrid RSA + AES approach.  
Swagger documentation is available at `/api-docs`.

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

Make sure to include the header and footer lines exactly like this:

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

## Example with curl

Encrypt:
```bash
curl -s http://localhost:3000/get-encrypt-data   -H "Content-Type: application/json"   -d '{"payload":"hello world"}'
```

Decrypt (using returned `data1` and `data2`):
```bash
curl -s http://localhost:3000/get-decrypt-data   -H "Content-Type: application/json"   -d '{"data1":"<paste data1>","data2":"<paste data2>"}'
```

---
