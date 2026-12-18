const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { parseEnv } = require('node:util');
const nodemailer = require('nodemailer');

const recipient = 'rianfadila.tpm4@gmail.com';
const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/css/style.css', ['css/style.css', 'text/css']],
  ['/js/data.js', ['js/data.js', 'text/javascript; charset=utf-8']],
  ['/js/app.js', ['js/app.js', 'text/javascript; charset=utf-8']],
  ['/assets/profile.png', ['assets/profile.png', 'image/png']]
]);

function gmail() {
  const filename = path.join(__dirname, '.env');
  const config = fs.existsSync(filename) ? parseEnv(fs.readFileSync(filename, 'utf8')) : {};
  const user = process.env.GMAIL_USER || config.GMAIL_USER || recipient;
  const pass = (process.env.GMAIL_APP_PASSWORD || config.GMAIL_APP_PASSWORD || '').replace(/\s/g, '');
  if (!pass) return null;
  return nodemailer.createTransport({
    host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
    disableFileAccess: true, disableUrlAccess: true
  }, { from: { name: 'Portofolio Rian Fadila', address: user } });
}

function parseMessage(raw) {
  let data;
  try { data = JSON.parse(raw); } catch { return null; }
  const fields = {};
  for (const [key, min, max] of [['name', 2, 80], ['email', 5, 254], ['subject', 2, 150], ['message', 10, 500]]) {
    if (typeof data?.[key] !== 'string') return null;
    const value = data[key].trim();
    if (value.length < min || value.length > max || value.includes('\0')) return null;
    if (key !== 'message' && /[\r\n]/.test(data[key])) return null;
    fields[key] = value;
  }
  const { name, email, subject, message } = fields;
  if (!/^[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email)) return null;
  return {
    to: recipient, replyTo: { address: email },
    subject: '[Portofolio] ' + subject,
    text: 'Nama: ' + name + '\nEmail: ' + email + '\n\n' + message
  };
}

function createServer(getTransport = gmail) {
  const attempts = new Map();
  return http.createServer({ requestTimeout: 20000 }, async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    const route = req.url.split('?')[0];
    if (route !== '/api/contact') {
      let file = files.get(route);
      const cert = /^\/assets\/certificates\/[\w-]+\.(pdf|png|jpe?g)$/i.exec(route);
      if (cert) {
        const types = { pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg' };
        file = [route.slice(1), types[cert[1].toLowerCase()]];
      }
      if (!file || !['GET', 'HEAD'].includes(req.method)) return res.writeHead(404).end();
      res.setHeader('Content-Type', file[1]);
      return fs.createReadStream(path.join(__dirname, file[0])).on('error', () => {
        if (res.headersSent) return res.destroy();
        res.writeHead(404).end();
      }).pipe(res);
    }
    function reply(status, code) {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: status === 200, code }));
    }
    if (req.method !== 'POST') return reply(405, 'method');
    if (req.headers['content-type']?.split(';')[0] !== 'application/json') return reply(415, 'type');
    if (req.headers['sec-fetch-site'] === 'cross-site') return reply(403, 'origin');
    try {
      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 8192) return reply(413, 'size');
        chunks.push(chunk);
      }
      const message = parseMessage(Buffer.concat(chunks).toString());
      if (!message) return reply(400, 'invalid');
      const transport = getTransport();
      if (!transport) return reply(503, 'unconfigured');
      const now = Date.now();
      const ip = req.socket.remoteAddress;
      for (const [key, bucket] of attempts) if (bucket.until <= now) attempts.delete(key);
      const bucket = attempts.get(ip) || { count: 0, until: now + 600000 };
      if (bucket.count >= 5) return reply(429, 'limit');
      bucket.count++;
      attempts.set(ip, bucket);
      const info = await transport.sendMail(message);
      if (!info.accepted?.includes(recipient)) return reply(502, 'delivery');
      reply(200, 'accepted');
    } catch {
      reply(502, 'delivery');
    }
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 8787);
  const host = process.env.HOST || '127.0.0.1';
  createServer().listen(port, host, () => console.log('Portfolio http://' + host + ':' + port));
}
module.exports = { createServer };
