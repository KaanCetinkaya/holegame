// Bir klasörü yerelde sunar: node scratchpad/statik.mjs <klasör> <port>
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const kok = path.resolve(process.argv[2] || 'www-fruithole'); const port = +process.argv[3] || 8123;
const tur = { '.html':'text/html', '.js':'text/javascript', '.mjs':'text/javascript', '.png':'image/png', '.json':'application/json', '.wasm':'application/wasm' };
http.createServer((q, r) => {
  let p = path.join(kok, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith(path.sep) || p === kok) p = path.join(p, 'index.html');
  if (!p.startsWith(kok) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': tur[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r);
}).listen(port, () => console.log('http://localhost:' + port));
