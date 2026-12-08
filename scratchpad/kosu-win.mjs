// Windows'ta Fruit Hole yükleme öncesi takımı: betikler Linux konteyneri için
// yazıldı (playwright ve chromium /opt altında, depo /home/user altında).
// Her betiğin yolları değiştirilmiş bir kopyası geçici klasöre yazılıp
// sırayla koşturuluyor. Kullanım: node scratchpad/kosu-win.mjs [ad...]
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
const KOK = process.cwd().split(path.sep).join('/');
const TMP = path.join(process.env.TEMP || '.', 'fhtest');
fs.mkdirSync(path.join(TMP, 'top'), { recursive: true });
const VARSAYILAN = 'holeaudit holelisting holerelease holedaily holetur holekayit holeboot holeecon holecoll holeiap holerate holeperf holeawards holechest holetop holekucuk holeses holegeri holeboss holediag holedil'.split(' ');
const adlar = process.argv.slice(2).length ? process.argv.slice(2) : VARSAYILAN;
const tmpF = TMP.split(path.sep).join('/');
// Önce www derleniyor, kosu.mjs gibi. Derlemeden koşunca betikler eski
// yapımı ölçüyor: 8 Aralık'ta hata geri konup koşuldu ve kapı geçti,
// çünkü baktığı www-fruithole hatayı hiç görmemişti.
const yap = spawnSync(process.execPath, ['build-www.mjs'], { cwd: KOK, encoding: 'utf8' });
if (yap.status !== 0) { console.log(yap.stdout + yap.stderr); process.exit(1); }
const ozet = [];
for (const ad of adlar) {
  let s = fs.readFileSync(`scratchpad/${ad}.mjs`, 'utf8');
  s = s.split('/opt/node22/lib/node_modules/playwright/index.mjs').join(`file:///${KOK}/node_modules/playwright/index.mjs`)
       .split("executablePath: '/opt/pw-browsers/chromium'").join("channel: 'chrome'")
       .split('/home/user/holegame').join(KOK)
       .split('/tmp/').join(tmpF + '/')
       // Betikler İngilizce bir konteynerde yazıldı; Türkçe Windows'ta oyun
       // ilk açılışta Türkçe geliyor ve "Free" bekleyen kapı "Bedava" görüyor.
       .split('newPage({').join("newPage({ locale: 'en-US', ")
       .split('newContext({').join("newContext({ locale: 'en-US', ")
       .split('newPage()').join("newPage({ locale: 'en-US' })")
       .split('newContext()').join("newContext({ locale: 'en-US' })")
       .split("args: [").join("args: ['--lang=en-US', ");
  const dosya = path.join(TMP, ad + '.mjs');
  fs.writeFileSync(dosya, s);
  const t0 = Date.now();
  const r = spawnSync(process.execPath, [dosya], { cwd: KOK, encoding: 'utf8', maxBuffer: 1 << 26, timeout: 3600e3 });
  const cikti = (r.stdout || '') + (r.stderr || '');
  fs.mkdirSync('scratchpad/ciktilar', { recursive: true });
  fs.writeFileSync(`scratchpad/ciktilar/${ad}.txt`, cikti);
  const sn = Math.round((Date.now() - t0) / 1000);
  const fails = cikti.split('\n').filter(l => /FAIL|Error|hata:/i.test(l) && !/^\s*\/\//.test(l)).slice(0, 8);
  const ok = r.status === 0;
  ozet.push(`${ok ? 'OK  ' : 'FAIL'} ${ad.padEnd(12)} ${sn}s${ok ? '' : '\n      ' + fails.join('\n      ')}`);
  console.log(ozet.at(-1));
}
console.log('\n' + ozet.filter(x => x.startsWith('FAIL')).length + ' betik düştü / ' + adlar.length);
