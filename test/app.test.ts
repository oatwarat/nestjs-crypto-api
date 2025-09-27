import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';

let app: any;
let server: any;

before(async () => {
  app = await NestFactory.create(AppModule);
  await app.init();
  server = app.getHttpServer();
});

after(async () => {
  await app?.close();
});

test('encrypt → decrypt roundtrip works', async () => {
  const payload = 'hello world';

  const enc = await request(server)
    .post('/get-encrypt-data')
    .send({ payload })
    .expect(200);

  assert.equal(enc.body.successful, true);

  const dec = await request(server)
    .post('/get-decrypt-data')
    .send(enc.body.data)
    .expect(200);

  assert.equal(dec.body.successful, true);
  assert.equal(dec.body.data.payload, payload);
});

test('rejects empty payload', async () => {
  const res = await request(server)
    .post('/get-encrypt-data')
    .send({ payload: '' })
    .expect(200);

  assert.equal(res.body.successful, false);
  assert.equal(res.body.error_code, 'INVALID_PAYLOAD');
});
