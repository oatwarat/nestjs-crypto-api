import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';

import * as fs from 'node:fs';
import * as path from 'node:path';
import {
  randomBytes,
  createCipheriv,
  createDecipheriv,
  privateEncrypt,
  publicDecrypt,
  constants,
} from 'node:crypto';

// Keys live in project-root/src/keys (no copying to dist needed)
const keysDir = path.join(process.cwd(), 'src', 'keys');
const priv = fs.readFileSync(path.join(keysDir, 'private.pem'), 'utf8');
const pub  = fs.readFileSync(path.join(keysDir, 'public.pem'), 'utf8');

@ApiTags('crypto')
@Controller()
export class AppController {
  // --- 1) Health route so GET / doesn't 404 ---
  @Get('/')
  @HttpCode(200)
  health() {
    return { ok: true };
  }

  // --- /get-encrypt-data ---
  @Post('get-encrypt-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['payload'],
      properties: {
        payload: { type: 'string', maxLength: 2000, example: 'hello' },
      },
    },
  })
  @HttpCode(200) // return 200 instead of Nest default 201 for POST
  encrypt(@Body() body: any) {
    const payload = (body?.payload ?? '').toString();
    if (!payload || payload.length > 2000) {
      return { successful: false, error_code: 'INVALID_PAYLOAD', data: null };
    }
    try {
      const aesKey = randomBytes(32);
      const iv = randomBytes(16);

      const cipher = createCipheriv('aes-256-cbc', aesKey, iv);
      let enc = cipher.update(payload, 'utf8', 'base64');
      enc += cipher.final('base64');
      const data2 = iv.toString('base64') + ':' + enc;

      const data1 = privateEncrypt(
        { key: priv, padding: constants.RSA_PKCS1_PADDING },
        aesKey
      ).toString('base64');

      return { successful: true, error_code: '', data: { data1, data2 } };
    } catch (e: any) {
      return { successful: false, error_code: e?.message ?? 'ENCRYPT_ERROR', data: null };
    }
  }

  // --- /get-decrypt-data ---
  @Post('get-decrypt-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['data1', 'data2'],
      properties: {
        data1: { type: 'string', description: 'RSA-private-encrypted AES key (base64)' },
        data2: { type: 'string', description: 'ivBase64:ciph