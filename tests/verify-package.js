const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const plugin = JSON.parse(fs.readFileSync(path.join(root, 'plugin.json'), 'utf8'));
const main = fs.readFileSync(path.join(root, 'main.js'), 'utf8');
const runtime = JSON.parse(fs.readFileSync(path.join(root, 'runtime/manifest.json'), 'utf8'));
const readme = fs.readFileSync(path.join(root, 'readme.md'), 'utf8');
const changelog = fs.readFileSync(path.join(root, 'changelogs.md'), 'utf8');
const sourceMap = fs.readFileSync(path.join(root, 'SOURCE-MAP-1.8.1.txt'), 'utf8');

assert.equal(plugin.id, 'com.rasya.unicorn');
assert.equal(plugin.version, '1.8.1');
assert.equal(plugin.main, 'main.js');
assert.equal(new Set(plugin.files).size, plugin.files.length, 'plugin.json files must not contain duplicates');
for (const file of plugin.files) {
  assert.ok(!file.startsWith('/') && !file.split('/').includes('..'), `unsafe plugin file path: ${file}`);
  assert.ok(fs.existsSync(path.join(root, file)), `plugin.json references missing file: ${file}`);
}
assert.equal(runtime.plugin_version, '1.8.1');
assert.equal(runtime.format, 'vieunicorn-offline-runtime');
assert.equal(runtime.source.commit, '1bca92fe64ff06087b3db13b634b785c75bd457a');
assert.equal(runtime.source.compiler_seed_sha256, 'de2e522ae8ca204d3a02dd408b01e3cb883cbbc1f9fe62a5b324275fde6473b3');
assert.match(main, new RegExp(crypto.createHash('sha256').update(fs.readFileSync(path.join(root, 'runtime/manifest.json'))).digest('hex')));
assert.match(main, /elf\.type !== 2/);
assert.equal(runtime.library_counts.standar, 226);
assert.equal(runtime.library_counts.linux, 132);
assert.equal(runtime.library_counts.platform, 83);
assert.equal(runtime.library_total, 441);
assert.equal(runtime.files.length, 446);
assert.match(main, /var VERSI = '1\.8\.1'/);
assert.match(main, /Executor\.start/);
assert.match(main, /chmod 700 program\.elf && exec \.\/program\.elf/, 'compiled ELF must be executable before launch');
assert.match(main, /executor\.stop/);
assert.match(main, /executor\.write/);
assert.match(main, /function kirimMasukanNative/);
assert.match(main, /function flushMasukanNative/);
assert.match(main, /proc\.stopSent/);
assert.match(main, /S\.unmounted/);
assert.match(main, /alpine=false|, false\)/);
assert.match(main, /cryptoApi\.subtle\.digest\('SHA-256'/);
assert.match(main, /135-mini-html/);
assert.match(main, /byteLength\(source\) > 2000000/);
assert.match(main, /total\.bytes \+= byteLength\(content\)/);
assert.match(main, /k\.isPreparing/);
assert.match(main, /proc\.timeout/);
assert.match(main, /CACHE_STORAGE/);
assert.match(main, /PLUGIN_DIR/);
assert.doesNotMatch(main, /term\.createServer|term\.write|terminalApi\(/, 'native execution must not open a visual terminal tab');
assert.doesNotMatch(main, /git fetch|git clone|apk add|alpine-terminal|Acode Terminal Alpine/);
assert.doesNotMatch(main, /onWriteParsed|component\.terminal/);
assert.doesNotMatch(main, /stdin\.bin/, 'native programs must receive live stdin through Executor.write');
assert.match(readme, /441 modul pustaka/);
assert.match(readme, /Tidak ada unduhan compiler, Git, `apk add`/);
assert.match(readme, /tetap perlu diuji pada perangkat Acode Android ARM64/);
assert.match(readme, /tekan Enter untuk mengirim satu baris/);
assert.match(changelog, /1\.8\.1 — Perbaikan akses berkas/);
assert.match(sourceMap, new RegExp(runtime.source.commit));
assert.match(sourceMap, /Manifest SHA-256 \(pinned in main\.js\)/);

const seen = new Set();
const counts = { standar: 0, linux: 0, platform: 0 };
let totalBytes = 0;
for (const entry of runtime.files) {
  assert.ok(entry && typeof entry.path === 'string');
  assert.ok(!entry.path.startsWith('/') && !entry.path.split('/').includes('..'));
  assert.ok(!seen.has(entry.path), `duplicate manifest path: ${entry.path}`);
  seen.add(entry.path);
  const file = path.join(root, 'runtime', entry.path);
  assert.ok(fs.existsSync(file), `missing runtime file ${entry.path}`);
  const data = fs.readFileSync(file);
  assert.equal(data.length, entry.size, `size mismatch: ${entry.path}`);
  assert.equal(crypto.createHash('sha256').update(data).digest('hex'), entry.sha256, `SHA-256 mismatch: ${entry.path}`);
  totalBytes += data.length;
  const lib = /^arm64\/bibit\/pustaka\/(standar|linux|platform)\/[^/]+\.un$/.exec(entry.path);
  if (lib) counts[lib[1]]++;
  assert.ok(plugin.files.includes(`runtime/${entry.path}`), `plugin.json files must include runtime/${entry.path}`);
}
assert.deepEqual(counts, runtime.library_counts);
assert.equal(counts.standar + counts.linux + counts.platform, runtime.library_total);
for (const required of [
  'arm64/bibit/sumber.un',
  'arm64/bibit/viesya-mini.elf',
  'tests/135-mini-html.un',
  'tests/135-mini-html.expected',
]) assert.ok(seen.has(required), `required file missing from runtime manifest: ${required}`);

const elf = fs.readFileSync(path.join(root, 'runtime/arm64/bibit/viesya-mini.elf'));
assert.equal(elf.subarray(0, 4).toString('hex'), '7f454c46');
assert.equal(elf[4], 2, 'ELF must be 64-bit');
assert.equal(elf[5], 1, 'ELF must be little-endian');
assert.equal(elf.readUInt16LE(16), 2, 'ELF type must be ET_EXEC');
assert.equal(elf.readUInt16LE(18), 183, 'ELF machine must be AArch64');
const fileInfo = spawnSync('file', [path.join(root, 'runtime/arm64/bibit/viesya-mini.elf')], { encoding: 'utf8' });
assert.equal(fileInfo.status, 0, fileInfo.stderr);
assert.match(fileInfo.stdout, /statically linked/);
const dynamic = spawnSync('readelf', ['-d', path.join(root, 'runtime/arm64/bibit/viesya-mini.elf')], { encoding: 'utf8' });
assert.match(dynamic.stdout + dynamic.stderr, /There is no dynamic section/);

function extractArrayDeclaration(text, marker) {
  const start = text.indexOf(marker);
  assert.notEqual(start, -1, `missing ${marker}`);
  const end = text.indexOf('];', start);
  assert.notEqual(end, -1, `unterminated ${marker}`);
  return text.slice(start, end + 2);
}
assert.equal(crypto.createHash('sha256').update(extractArrayDeclaration(main, 'var CSS = [')).digest('hex'), '039ac672ea0c8591720ff9bd47f409015e2087fd3fc6e710e4f6c1e58dfa3024', 'the existing visual CSS must remain unchanged');
function extractFunction(text, signature, nextMarker) {
  const start = text.indexOf(signature);
  assert.notEqual(start, -1, `missing ${signature}`);
  const end = text.indexOf(nextMarker, start);
  assert.ok(end > start, `missing boundary for ${signature}`);
  return text.slice(start, end).trim();
}
assert.equal(
  crypto.createHash('sha256').update(extractFunction(main, '  function buatKonsol() {', '  function buatTeksKeluaran(')).digest('hex'),
  '05cff579eae3304c635fcd1fce974d2c3e44b2cefca8b24763795ee3fc07d329',
  'console layout and interactions remain stable; wording may be localized'
);


(async function testRuntimeHelpers() {
function extractBetween(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  assert.notEqual(start, -1, `missing ${startMarker}`);
  const end = source.indexOf(endMarker, start);
  assert.ok(end > start, `missing boundary ${endMarker}`);
  return source.slice(start, end);
}
function runDeclarations(source, names, extras = {}) {
  const context = { TextEncoder, TextDecoder, ArrayBuffer, Uint8Array, ...extras };
  vm.createContext(context);
  vm.runInContext(source + `\nthis.__exports = { ${names.join(', ')} };`, context, { timeout: 2000 });
  return context.__exports;
}
const shellQuoteDecl = extractBetween(main, '  function shellQuote(value) {', '  function byteLength(value) {');
const executorDecl = extractBetween(main, '  function mulaiPerintah(executor, command, onData) {', '  function pluginRuntimePaths(');
const timerQueue = new Map();
let timerId = 0;
const executorStops = [];
let streamCallback;
const fakeExecutor = {
  start: (command, callback, alpine) => {
    assert.match(command, /^sh -c /);
    assert.equal(alpine, false, 'the native backend must target Android, not Alpine');
    streamCallback = callback;
    return Promise.resolve('exec-1');
  },
  stop: async (uuid) => executorStops.push(uuid)
};
fakeExecutor.BackgroundExecutor = fakeExecutor;
const execContext = runDeclarations(shellQuoteDecl + '\n' + executorDecl, ['mulaiPerintah', 'tungguPerintah'], {
  setTimeout: (fn, ms) => { const id = ++timerId; timerQueue.set(id, { fn, ms }); return id; },
  clearTimeout: (id) => timerQueue.delete(id)
});
const successfulTask = execContext.tungguPerintah(fakeExecutor, 'printf test', 1000);
await Promise.resolve();
streamCallback('stdout', 'hasil');
streamCallback('stderr', 'peringatan');
streamCallback('exit', 0);
const successfulResult = await successfulTask;
assert.equal(successfulResult.code, 0);
assert.equal(successfulResult.stdout, 'hasil');
assert.equal(successfulResult.stderr, 'peringatan');
const timeoutTask = execContext.tungguPerintah(fakeExecutor, 'sleep 99', 1000);
await new Promise((resolve) => setImmediate(resolve));
assert.equal(timerQueue.size, 1);
const timeoutEntry = Array.from(timerQueue.entries())[0];
timeoutEntry[1].fn();
const timeoutResult = await timeoutTask;
assert.equal(timeoutResult.code, 124);
assert.equal(timeoutResult.timedOut, true);
await Promise.resolve();
assert.ok(executorStops.includes('exec-1'), 'timed out commands must call Executor.stop');

const safePathDecl = extractBetween(main, '  function jalurRelatifAman(uri, rootUri) {', '  async function kumpulkanNative(');
const staticHelpers = runDeclarations(shellQuoteDecl + '\n' + safePathDecl, ['shellQuote', 'jalurRelatifAman']);
assert.equal(staticHelpers.shellQuote("a'b; $(id)"), "'a'\\''b; $(id)'");
assert.equal(staticHelpers.jalurRelatifAman('/project/src/main.un', '/project/src/'), 'main.un');
assert.throws(() => staticHelpers.jalurRelatifAman('/project/secret.un', '/project/src/'), /di luar folder proyek/);
const stopDecl = extractBetween(main, '  function mintaStopNative(proc) {', '  async function hentikanNative(');
const stopCalls = [];
const stopHelpers = runDeclarations(stopDecl, ['mintaStopNative'], {
  setTimeout: () => 1,
  clearTimeout: () => {},
  selesaiNative: () => {}
});
const pendingProc = { uuid: null, executor: { stop: async (id) => stopCalls.push(id) }, finished: false, stopRequested: false, stopSent: false, timeout: null };
stopHelpers.mintaStopNative(pendingProc);
assert.equal(pendingProc.stopRequested, true);
assert.equal(pendingProc.stopSent, false);
assert.deepEqual(stopCalls, [], 'Stop before UUID must be deferred, not lost');
pendingProc.uuid = 'process-123';
stopHelpers.mintaStopNative(pendingProc);
await Promise.resolve();
assert.equal(pendingProc.stopSent, true);
assert.deepEqual(stopCalls, ['process-123']);
const inputDecl = extractBetween(main, '  async function flushMasukanNative(proc) {', '  async function eksekusiNative(');
const inputHelpers = runDeclarations(inputDecl, ['flushMasukanNative', 'kirimMasukanNative'], {
  keluaranNative: () => {},
  setStatus: () => {},
  setTimeout: () => 1,
  clearTimeout: () => {}
});
const sentInput = [];
const mockProc = { uuid: 'process-456', executor: { write: async (id, value) => sentInput.push([id, value]) }, pendingInput: [], flushing: null, finished: false, stopRequested: false, owner: {} };
const mockConsole = { proses: mockProc, stdin: { value: 'hello vieunicorn' } };
await inputHelpers.kirimMasukanNative(mockConsole);
assert.deepEqual(sentInput, [['process-456', 'hello vieunicorn\n']]);
assert.equal(mockConsole.stdin.value, '');

// Regression test: Acode fs factory may be asynchronous, so await the FileSystem handle.
const fsBytesDecl = extractBetween(main, '  function bytesFromFile(value) {', '  async function sha256Hex(bytes) {');
const fsDecl = extractBetween(main, '  function fsApi() {', '  async function verifikasiRuntimeBundled() {');
const fsStored = new Map();
const fakeFsApi = {
  fsOperation: async (url) => ({
    readFile: async (encoding) => encoding === 'utf-8' ? (fsStored.get(url) || 'halo') : (fsStored.get(url) || 'halo'),
    writeFile: async (value) => { fsStored.set(url, String(value)); }
  })
};
const writeCacheDecl = extractBetween(main, '  async function tulisBerkasCache(path, content) {', '  async function buatFolder(');
const fsHelpers = runDeclarations(fsBytesDecl + '\n' + fsDecl + '\n' + writeCacheDecl, ['bacaTeksFs', 'bacaBinerFs', 'tulisBerkasCache'], { acode: fakeFsApi });
assert.equal(await fsHelpers.bacaTeksFs('/plugin/runtime/manifest.json'), 'halo');
assert.equal((await fsHelpers.bacaBinerFs('/plugin/runtime/manifest.json')).length, 4);
await fsHelpers.tulisBerkasCache('/cache/test.txt', 'simpan');
assert.equal(fsStored.get('/cache/test.txt'), 'simpan');
// Current Acode API: acode.fsOperation(url) returns a FileSystem handle directly.
const directFsStored = new Map();
const directFsHelpers = runDeclarations(fsBytesDecl + '\n' + fsDecl + '\n' + writeCacheDecl, ['bacaTeksFs', 'tulisBerkasCache'], {
  acode: { fsOperation: (url) => ({
    readFile: async (encoding) => encoding === 'utf-8' ? (directFsStored.get(url) || 'langsung') : (directFsStored.get(url) || 'langsung'),
    writeFile: async (value) => { directFsStored.set(url, String(value)); }
  }) }
});
assert.equal(await directFsHelpers.bacaTeksFs('/plugin/direct.un'), 'langsung');
await directFsHelpers.tulisBerkasCache('/cache/direct.txt', 'langsung-tersimpan');
assert.equal(directFsStored.get('/cache/direct.txt'), 'langsung-tersimpan');
const legacyFsFactory = async (url) => ({ readFile: async () => 'versi lama', writeFile: async () => {} });
const legacyFsHelpers = runDeclarations(fsBytesDecl + '\n' + fsDecl, ['bacaTeksFs'], { acode: { require: (name) => name === 'fsOperation' ? legacyFsFactory : undefined } });
assert.equal(await legacyFsHelpers.bacaTeksFs('/plugin/file.un'), 'versi lama');
const localizerDecl = extractBetween(main, '  function pesanGalatIndonesia(text) {', '  function laporanGalatNative(');
const localizer = runDeclarations(localizerDecl, ['pesanGalatIndonesia']);
assert.match(localizer.pesanGalatIndonesia("Cannot read properties of undefined (reading 'readFile')"), /Akses baca berkas Acode/);
assert.match(main, /await api\.buka\(path\)/, 'Acode FileSystem handle must be awaited');
assert.doesNotMatch(main, /fsApi\(\)\(path\)\.readFile/, 'no direct readFile call on an un-awaited fs handle');

const syntax = spawnSync(process.execPath, ['--check', path.join(root, 'main.js')], { encoding: 'utf8' });
assert.equal(syntax.status, 0, syntax.stderr);
console.log(`PASS: v${plugin.version}; ${runtime.files.length} SHA-256-verified runtime assets (${(totalBytes / 1024 / 1024).toFixed(2)} MiB); 441 libraries; static ELF64 AArch64; no visible-terminal backend; interactive stdin + stop lifecycle hooks present; original CSS and console markup preserved.`);
})().catch((error) => { console.error(error); process.exitCode = 1; });
