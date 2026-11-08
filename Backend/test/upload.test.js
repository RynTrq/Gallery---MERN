const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
function fixture(uploadFile, create) {
  const routes = {};
  const app = { use() {}, post(path, middleware, handler) { routes[path] = handler; }, get() {} };
  const express = () => app;
  express.json = () => () => {};
  const multer = () => ({ single: () => () => {} });
  multer.memoryStorage = () => ({});
  const deps = { express, multer, cors: () => () => {}, './services/storage.services': uploadFile, './models/post.model': { create } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/app.js'), 'utf8'), { require: name => deps[name], module: { exports: {} } });
  const responses = [];
  const res = { code: 200, status(code) { this.code = code; return this; }, json(body) { responses.push({ code: this.code, body }); return this; } };
  return { handler: routes['/create-post'], res, responses };
}
test('missing image returns one 400 response and never calls the upload service', async () => {
  let called = false;
  const f = fixture(async () => { called = true; throw Error('unexpected'); }, async () => {});
  await f.handler({ body: {} }, f.res);
  assert.equal(called, false);
  assert.equal(f.responses.length, 1);
  assert.equal(f.responses[0].code, 400);
});
test('valid image is uploaded and its URL is persisted', async () => {
  let saved;
  const f = fixture(async buffer => { assert.equal(buffer.toString(), 'image'); return { url: 'https://example.com/image' }; }, async record => { saved = record; return record; });
  await f.handler({ file: { buffer: Buffer.from('image') }, body: { caption: 'Demo' } }, f.res);
  assert.equal(saved.image, 'https://example.com/image');
  assert.equal(saved.caption, 'Demo');
  assert.equal(f.responses[0].code, 201);
});
test('upload failure produces one 500 response without writing a post', async () => {
  let writes = 0;
  const f = fixture(async () => { throw Error('provider unavailable'); }, async () => { writes++; });
  await f.handler({ file: { buffer: Buffer.from('image') }, body: {} }, f.res);
  assert.equal(writes, 0);
  assert.equal(f.responses.length, 1);
  assert.equal(f.responses[0].code, 500);
});
