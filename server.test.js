const test = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('./server');

test('Contact API with a local test transport', async t => {
  const dest = 'rianfadila.tpm4@gmail.com';
  const sample = { name: 'Tester', email: 'tester@example.org', subject: 'Hello', message: 'Sample message' };
  let transport;
  const server = createServer(() => transport);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const base = 'http://127.0.0.1:' + server.address().port;
  const post = (data = sample) => fetch(base + '/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  });
  for (const path of ['/.env', '/server.js', '/package.json']) {
    assert.equal((await fetch(base + path)).status, 404);
  }
  assert.equal((await post()).status, 503);
  for (const bad of [{ subject: 'Hi\nBcc: other@example.org' }, { email: 'bad' }, { message: 'a'.repeat(501) }]) {
    assert.equal((await post({ ...sample, ...bad })).status, 400);
  }
  assert.equal((await post({ message: 'a'.repeat(9000) })).status, 413);
  let sent;
  transport = { sendMail: async mail => { sent = mail; return { accepted: [dest] }; } };
  const response = await post({ ...sample, to: 'other@example.org', bcc: 'other@example.org' });
  assert.deepEqual(await response.json(), { ok: true, code: 'accepted' });
  assert.equal(sent.to, dest);
  assert.equal(sent.bcc, undefined);
  assert.equal(sent.replyTo.address, sample.email);
  assert.ok(sent.text.includes(sample.message));
  transport = { sendMail: async () => ({ accepted: [] }) };
  assert.equal((await post()).status, 502);
  transport = { sendMail: async () => { throw Error('private'); } };
  for (let n = 0; n < 3; n++) {
    assert.deepEqual(await (await post()).json(), { ok: false, code: 'delivery' });
  }
  assert.equal((await post()).status, 429);
});
