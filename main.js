/*
 * Unicorn untuk Acode  -  v1.7.3 "VieSya Native"
 * Bahasa      : Unicorn / VieUnicorn  (.un  .unh)
 * Penulis     : rasya
 * Kontributor : rasya  https://github.com/vianarasyaaa
 *               ardi   https://github.com/ikhfaardiansyah72-create
 */
(function () {
  'use strict';

  var ID = 'com.rasya.unicorn';
  var VERSI = '1.8.1';
  var KODE = 'VieSya Native';
  var MODE = 'unicorn';
  var MODE_ID = 'ace/mode/unicorn';
  var EXT_JALAN = ['un', 'unh'];
  var EXT_SEMUA = ['un', 'unh', 'vie'];
  var KONTRIBUTOR = [
    { nama: 'rasya', url: 'https://github.com/vianarasyaaa' },
    { nama: 'ardi', url: 'https://github.com/ikhfaardiansyah72-create' }
  ];

  /* ===================== PUSTAKA KATA (dari VieUnicorn) ===================== */
  function himpun(s) {
    var o = Object.create(null), a = s.split(/\s+/);
    for (var i = 0; i < a.length; i++) if (a[i]) o[a[i]] = 1;
    return o;
  }
  var K_STRUKTUR = himpun('program selesai akhir fungsi kembalikan jika lainnya selama tutup hasil');
  var K_DEKLARASI = himpun('buat ubah tetap objek persamaan');
  var K_BANDING = himpun('sama beda dengan lebih kurang dari bukan');
  var K_BIT = himpun('bitdan bitatau bitxor geserkiri geserkanan');
  var K_BUILTIN = himpun('cetak tulisbyte bacabyte larik sistem');
  var K_PROYEK = himpun('panggil mulai tambah_karyawan laporkan bawahan tingkat');
  var K_SEKSI = himpun('proyek pengaturan_bahasa mode_kontrol menggunakan_visya pusat ceo karyawan shop bangun uji pasang platform');
  var K_KONFIG = himpun('nama identitas versi bahasa standar pembuat deskripsi jenis lisensi unicorn tingkat_unicorn tingkat_tambahan ekstensi mode mode_pengelolaan pemimpin keamanan implementasi sumber paket rentang_versi kunci_versi sasaran arsitektur format_hasil keluaran keterulangan berkas laporan cara jika_gagal tujuan nama_hasil verifikasi_hash');
  var K_NILAI = himpun('benar salah ok aktif mati otomatis');
  var K_NILAI2 = himpun('mudah tinggi menengah rendah sangat_rendah kontrol_penuh android linux arm64 elf dapat_diulang ketat hentikan unicorn_std bahasa_pemrograman vieshuit vieshop');

  function kelasKata(w) {
    if (K_STRUKTUR[w] || K_DEKLARASI[w] || K_PROYEK[w] || K_SEKSI[w]) return 'uc_pinktua';
    if (K_BANDING[w]) return 'uc_banding';
    if (K_BIT[w]) return 'uc_pinkmuda';
    if (K_BUILTIN[w]) return 'uc_kuning';
    if (K_KONFIG[w]) return 'uc_konfig';
    if (K_NILAI[w]) return 'uc_hijau';
    if (K_NILAI2[w]) return 'uc_pinkmuda';
    if (/^[A-Z][A-Z0-9_]+$/.test(w)) return 'uc_kuning';
    return 'uc_ident';
  }
  function kelasPanggil(w) {
    if (K_STRUKTUR[w] || K_DEKLARASI[w]) return 'uc_pinktua';
    return 'uc_kuning';
  }

  /* Snippet / autocomplete */
  var SNIPPET = [
    ['program', 'program "${1:Nama}":\n\t$0\n:selesai\n:akhir', 'kerangka program'],
    ['jika', ':jika ${1:a} sama dengan ${2:b}:\n\t$0\n:tutup:', 'percabangan'],
    ['jikalainnya', ':jika ${1:a} sama dengan ${2:b}:\n\t${3}\n:lainnya:\n\t$0\n:tutup:', 'jika ... lainnya'],
    ['selama', ':selama ${1:i} kurang dari ${2:10}:\n\t$0\n:tutup:', 'perulangan'],
    ['fungsi', ':fungsi ${1:nama}(${2:a}):\n\t$0\n:tutup:', 'buat fungsi'],
    ['kembalikan', ':kembalikan: ${1:nilai};', 'kembalikan nilai'],
    ['cetak', ':cetak: ${1:"Halo"};', 'cetak ke layar'],
    ['tulisbyte', ':tulisbyte: ${1:65};', 'tulis satu byte'],
    ['buat', 'buat ${1:x} = ${2:0};', 'variabel baru'],
    ['ubah', 'ubah ${1:x} = ${2:0};', 'ubah variabel'],
    ['ubahindeks', 'ubah ${1:data}[${2:0}] = ${3:0};', 'ubah isi larik'],
    ['tetap', 'tetap ${1:NAMA} = ${2:0};', 'konstanta'],
    ['larik', 'buat ${1:data} = larik(${2:10});', 'buat larik'],
    ['objek', 'objek::(${1:nama}: ${2:kunci} = "${3:nilai}");', 'deklarasi objek'],
    ['persamaan', 'persamaan = "${1:a}" dengan "${2:b}", :jika sama: "${3:sama}" :jika beda: "${4:beda}"', 'bandingkan objek'],
    ['bacabyte', 'bacabyte()', 'baca satu byte masukan']
  ];
  var FUNGSI_MATEMATIKA = [
    'des_akar', 'des_eksp', 'des_ln', 'des_log10', 'des_log2',
    'des_sin', 'des_cos', 'des_tan', 'des_asin', 'des_acos', 'des_atan', 'des_atan2',
    'des_sinh', 'des_cosh', 'des_tanh', 'des_sigmoid', 'des_abs', 'des_floor', 'des_ceil',
    'des_round', 'des_trunc', 'des_pangkat', 'des_mod', 'des_min', 'des_max', 'des_cbrt',
    'des_hypot', 'des_sign', 'des_exp2', 'des_derajat', 'des_radian', 'des_klamp', 'des_lerp',
    'des_pi', 'des_e', 'des_tau'
  ];
  var KATA_LENGKAP = [];
  (function () {
    var semua = [K_STRUKTUR, K_DEKLARASI, K_BANDING, K_BIT, K_BUILTIN, K_PROYEK, K_SEKSI, K_KONFIG, K_NILAI, K_NILAI2];
    var tampak = Object.create(null);
    for (var i = 0; i < semua.length; i++) for (var k in semua[i]) if (!tampak[k]) { tampak[k] = 1; KATA_LENGKAP.push(k); }
    for (var j = 0; j < FUNGSI_MATEMATIKA.length; j++) if (!tampak[FUNGSI_MATEMATIKA[j]]) { tampak[FUNGSI_MATEMATIKA[j]] = 1; KATA_LENGKAP.push(FUNGSI_MATEMATIKA[j]); }
  })();

  /* ============== 1. MODE ACE : HIGHLIGHT + FOLDING + INDENT ============== */
  function daftarkanMode(ace) {
    ace.define('ace/mode/unicorn_highlight_rules', ['require', 'exports', 'module', 'ace/lib/oop', 'ace/mode/text_highlight_rules'], function (require, exports) {
      var oop = require('../lib/oop');
      var TextHighlightRules = require('./text_highlight_rules').TextHighlightRules;
      var Rules = function () {
        this.$rules = {
          start: [
            { token: 'uc_meta', regex: '^\\s*#(?:masukan|unicorn|bahasa|level|mode|arahan[A-Za-z_]*)\\b.*$' },
            { token: 'uc_komen', regex: '#.*$' },
            { token: 'uc_hijau', regex: '"', next: 'teks' },
            { token: 'uc_kuning', regex: "'(?:\\\\.|[^\\\\'])'" },
            { token: 'uc_kuning', regex: '\\b0[xX][0-9a-fA-F]+\\b' },
            { token: 'uc_kuning', regex: '\\b(?:[0-9]+(?:\\.[0-9]+)?(?:[eE][+\\-]?[0-9]+)?|0[xX][0-9a-fA-F]+)\\b' },
            { token: ['text', 'uc_pinktua', 'uc_pinktua'], regex: '^(\\s*)(\\.)([A-Za-z_][A-Za-z0-9_]*)' },
            { token: ['uc_pinktua', 'uc_pinktua', 'text', 'uc_kuning'], regex: '(:)(fungsi)(\\s+)([A-Za-z_][A-Za-z0-9_]*)' },
            { token: ['uc_pinktua', 'uc_kuning'], regex: '(:)(cetak|tulisbyte)(?![A-Za-z0-9_])' },
            { token: ['uc_pinktua', 'uc_pinktua'], regex: '(:)(jika|selama|fungsi|kembalikan|lainnya|tutup|selesai|akhir|hasil)(?![A-Za-z0-9_])' },
            { token: ['uc_pinktua', 'uc_pinktua'], regex: '\\b(objek)(::)' },
            { token: 'uc_pinktua', regex: '::|:' },
            { token: function (v) { return kelasPanggil(v); }, regex: '[A-Za-z_][A-Za-z0-9_]*(?=\\s*\\()' },
            { token: function (v) { return kelasKata(v); }, regex: '[A-Za-z_][A-Za-z0-9_]*' },
            { token: 'uc_pinkmuda', regex: '[+\\-*/%=<>!&|^]+' },
            { token: 'uc_pinktua', regex: '\\?' },
            { token: 'uc_pinkmuda', regex: '[;,()\\[\\]{}]' }
          ],
          teks: [
            { token: 'uc_kuning', regex: '\\$\\{[^}"]*\\}' },
            { token: 'uc_hijau', regex: '"', next: 'start' },
            { token: 'uc_hijau', regex: '[^"$]+' },
            { token: 'uc_hijau', regex: '\\$' }
          ]
        };
        this.normalizeRules();
      };
      oop.inherits(Rules, TextHighlightRules);
      exports.UnicornHighlightRules = Rules;
    });

    ace.define('ace/mode/folding/unicorn', ['require', 'exports', 'module', 'ace/lib/oop', 'ace/mode/folding/fold_mode', 'ace/range'], function (require, exports) {
      var oop = require('../../lib/oop');
      var BaseFoldMode = require('./fold_mode').FoldMode;
      var Range = require('../../range').Range;
      var buka = /^\s*(?::(?:jika|selama|fungsi)\b|program\b)/;
      var tutup = /^\s*(?::tutup\s*:|:selesai\b)/;
      var FoldMode = exports.FoldMode = function () {};
      oop.inherits(FoldMode, BaseFoldMode);
      (function () {
        this.getFoldWidget = function (session, foldStyle, row) {
          return buka.test(session.getLine(row)) ? 'start' : '';
        };
        this.getFoldWidgetRange = function (session, foldStyle, row) {
          var line = session.getLine(row);
          if (!buka.test(line)) return;
          var depth = 1, max = session.getLength();
          for (var r = row + 1; r < max; r++) {
            var l = session.getLine(r);
            if (buka.test(l)) depth++;
            else if (tutup.test(l)) {
              depth--;
              if (!depth) return new Range(row, line.length, r - 1, session.getLine(r - 1).length);
            }
          }
        };
      }).call(FoldMode.prototype);
    });

    ace.define('ace/mode/unicorn', ['require', 'exports', 'module', 'ace/lib/oop', 'ace/mode/text', 'ace/mode/unicorn_highlight_rules', 'ace/mode/folding/unicorn', 'ace/range'], function (require, exports) {
      var oop = require('../lib/oop');
      var TextMode = require('./text').Mode;
      var Rules = require('./unicorn_highlight_rules').UnicornHighlightRules;
      var FoldMode = require('./folding/unicorn').FoldMode;
      var Range = require('../range').Range;
      var Mode = function () {
        this.HighlightRules = Rules;
        this.foldingRules = new FoldMode();
        try {
          var Cstyle = require('./behaviour/cstyle').CstyleBehaviour;
          this.$behaviour = new Cstyle();
        } catch (e) { /* tanpa auto-pair */ }
      };
      oop.inherits(Mode, TextMode);
      (function () {
        this.lineCommentStart = '#';
        this.$id = MODE_ID;
        this.getNextLineIndent = function (state, line, tab) {
          var indent = this.$getIndent(line);
          var bersih = line.replace(/#.*$/, '');
          if (/^\s*(?::(?:jika|selama|fungsi|lainnya)\b|program\b)/.test(bersih) && /:\s*$/.test(bersih)) indent += tab;
          return indent;
        };
        this.checkOutdent = function (state, line, input) {
          return input === ':' && /^\s*:(?:tutup|lainnya|selesai)$/.test(line);
        };
        this.autoOutdent = function (state, doc, row) {
          doc.outdentRows(new Range(row, 0, row, 0));
        };
      }).call(Mode.prototype);
      exports.Mode = Mode;
    });
  }

  /* ================== 2. MESIN UNICORN (tiruan interpreter VieSya) ================== */
  var Unicorn = (function () {
    var MAX = 9223372036854775807n, MIN = -9223372036854775808n, MAX_MAG = 9223372036854775808n, MAX_LARIK = 1000000n;
    var KW = himpun('program objek persamaan dengan jika sama beda selesai akhir buat cetak lebih dari kurang bukan lainnya tutup ubah selama fungsi kembalikan larik bitdan bitatau bitxor geserkiri geserkanan tulisbyte bacabyte tetap');

    function Galat(pesan, lokasi) { this.pesan = pesan; this.lokasi = lokasi || null; }
    function galat(p, lokasi) { throw new Galat(p, lokasi); }
    function lokasiToken(t) {
      return t ? { l: t.l, c: t.c || 0, start: t.start, end: t.end } : null;
    }
    function Larik(a) { this.a = a; }

    function tokStr(t) {
      if (!t) return 'akhir program';
      if (t.t === 'kw' || t.t === 'sym') return "'" + t.v + "'";
      if (t.t === 'angka') return 'angka ' + t.v.toString();
      if (t.t === 'nama') return "nama '" + t.v + "'";
      return 'teks "' + t.v + '"';
    }

    /* ---------- lexer ---------- */
    function huruf(ch) { return /[A-Za-z0-9_\u00C0-\uFFFF]/.test(ch); }
    function posisi(src, offset) {
      var potong = src.slice(0, Math.max(0, offset));
      var baris = (potong.match(/\n/g) || []).length;
      var akhir = potong.lastIndexOf('\n');
      return { row: baris, column: potong.length - akhir - 1, offset: offset };
    }
    function lex(c) {
      var n = c.length, i = 0, baris = 1, out = [];
      function dorong(t, v, b, awal) {
        var p = posisi(c, awal);
        out.push({ t: t, v: v, l: b, c: p.column, start: awal, end: i });
      }
      function salah(pesan, offset, panjang) {
        var p = posisi(c, offset);
        galat('baris ' + (p.row + 1) + ', kolom ' + (p.column + 1) + ': ' + pesan,
          { l: p.row + 1, c: p.column, start: offset, end: offset + (panjang || 1) });
      }
      while (i < n) {
        var b0 = baris, awal = i, ch = c.charAt(i);
        if (ch === '\n') { baris++; i++; }
        else if (ch === '#') { while (i < n && c.charAt(i) !== '\n') i++; }
        else if (ch === ' ' || ch === '\t' || ch === '\r') i++;
        else if (ch === "'") {
          i++;
          if (i >= n) salah('karakter tidak ditutup', awal, 1);
          var k;
          if (c.charAt(i) === '\\') {
            i++;
            if (i >= n) salah('karakter tidak ditutup', awal, i-awal);
            var e = c.charAt(i);
            if (e === 'n') k = 10; else if (e === 't') k = 9; else if (e === 'r') k = 13;
            else if (e === '0') k = 0; else if (e === '\\') k = 92; else if (e === "'") k = 39;
            else salah("urutan '\\" + e + "' tidak dikenal", i, 1);
          } else {
            if (c.charCodeAt(i) > 127) salah('karakter harus ASCII', i, 1);
            k = c.charCodeAt(i);
          }
          i++;
          if (i >= n || c.charAt(i) !== "'") salah('karakter harus ditutup dengan tanda kutip tunggal', awal, Math.max(1, i-awal));
          i++;
          dorong('angka', BigInt(k), b0, awal);
        } else if (ch === '"') {
          var teks = '';
          i++;
          for (;;) {
            if (i >= n) salah('teks tidak ditutup', awal, Math.max(1, i-awal));
            if (c.charAt(i) === '"') { i++; break; }
            if (c.charAt(i) === '\n') baris++;
            teks += c.charAt(i++);
          }
          dorong('teks', teks, b0, awal);
        } else if (ch === ':') {
          if (c.charAt(i + 1) === ':') { i += 2; dorong('sym', '::', b0, awal); }
          else { i++; dorong('sym', ':', b0, awal); }
        } else if (',;=[]()+-*/%'.indexOf(ch) >= 0) { i++; dorong('sym', ch, b0, awal); }
        else if (ch >= '0' && ch <= '9') {
          var sisa = c.slice(i), hex = /^0[xX][0-9a-fA-F]+/.exec(sisa);
          var m = hex || /^(?:[0-9]+(?:\.[0-9]+)?(?:[eE][+\-]?[0-9]+)?)/.exec(sisa);
          if (!m) salah('format angka tidak valid', awal, 1);
          var teksAngka = m[0];
          i += teksAngka.length;
          if ((c.charAt(i) === 'e' || c.charAt(i) === 'E') && !/[0-9]/.test(c.charAt(i + 1) === '+' || c.charAt(i + 1) === '-' ? c.charAt(i + 2) : c.charAt(i + 1))) {
            salah('eksponen angka harus diikuti digit', i, 1);
          }
          if (/[.eE]/.test(teksAngka)) {
            var desimal = Number(teksAngka);
            if (!Number.isFinite(desimal)) salah('angka desimal berada di luar rentang', awal, teksAngka.length);
            dorong('angka', desimal, b0, awal);
          } else {
            var besar = BigInt(teksAngka);
            if (besar > MAX_MAG) salah("angka terlalu besar '" + teksAngka + "'", awal, teksAngka.length);
            dorong('angka', besar, b0, awal);
          }
        } else if (huruf(ch)) {
          i++;
          while (i < n && huruf(c.charAt(i))) i++;
          var kata = c.substring(awal, i);
          dorong(KW[kata] ? 'kw' : 'nama', kata, b0, awal);
        } else salah("karakter tidak dikenal '" + ch + "'", i, 1);
      }
      return out;
    }

    /* ---------- parser ---------- */
    function Parser(t) { this.t = t; this.i = 0; }
    var PP = Parser.prototype;
    PP.baris = function () { var x = this.t[Math.max(this.i - 1, 0)]; return x ? x.l : 0; };
    PP.lihat = function (n) { return this.t[this.i + (n || 0)]; };
    PP.maju = function () { var x = this.t[this.i]; this.i++; return x; };
    PP.lokasiAkhir = function () {
      var src = this.src || '', baris = src.split('\n'), terakhir = baris[baris.length - 1] || '';
      return { l: baris.length, c: terakhir.length, start: src.length, end: src.length };
    };
    PP.sym = function (v, n) { var x = this.lihat(n); return !!x && x.t === 'sym' && x.v === v; };
    PP.kw = function (v, n) { var x = this.lihat(n); return !!x && x.t === 'kw' && x.v === v; };
    PP.harap = function (jenis, v) {
      var x = this.maju();
      if (x && x.t === jenis && x.v === v) return;
      if (x) galat('baris ' + x.l + ": diharapkan '" + v + "', ditemukan " + tokStr(x), lokasiToken(x));
      galat("diharapkan '" + v + "', tetapi program sudah habis", { l: this.src ? this.src.split('\n').length : this.baris() + 1, c: this.src ? (this.src.split('\n').slice(-1)[0] || '').length : 0, start: this.src ? this.src.length : 0, end: this.src ? this.src.length : 0 });
    };
    PP.teks = function () {
      var x = this.maju();
      if (x && x.t === 'teks') return x.v;
      if (x) galat('baris ' + x.l + ': diharapkan teks, ditemukan ' + tokStr(x), lokasiToken(x));
      galat('diharapkan teks, tetapi program sudah habis', { l: this.src ? this.src.split('\n').length : this.baris() + 1, c: this.src ? (this.src.split('\n').slice(-1)[0] || '').length : 0, start: this.src ? this.src.length : 0, end: this.src ? this.src.length : 0 });
    };
    PP.nama = function () {
      var x = this.maju();
      if (x && x.t === 'nama') { this.namaToken = x; return x.v; }
      if (x) galat('baris ' + x.l + ': diharapkan nama, ditemukan ' + tokStr(x), lokasiToken(x));
      galat('diharapkan nama, tetapi program sudah habis', { l: this.src ? this.src.split('\n').length : this.baris() + 1, c: this.src ? (this.src.split('\n').slice(-1)[0] || '').length : 0, start: this.src ? this.src.length : 0, end: this.src ? this.src.length : 0 });
    };
    PP.faktor = function () {
      var x = this.maju();
      if (!x) galat('ekspresi tidak lengkap, program sudah habis', this.lokasiAkhir());
      if (x.t === 'angka') return { k: 'ang', v: x.v, l: x.l, c: x.c, start: x.start, end: x.end };
      if (x.t === 'kw' && x.v === 'bacabyte') { this.harap('sym', '('); this.harap('sym', ')'); return { k: 'baca' }; }
      if (x.t === 'kw' && x.v === 'larik') {
        this.harap('sym', '(');
        var e = this.ekspresi();
        this.harap('sym', ')');
        return { k: 'larik', e: e, l: x.l, c: x.c, start: x.start, end: x.end };
      }
      if (x.t === 'teks') return { k: 'teks', v: x.v, l: x.l, c: x.c, start: x.start, end: x.end };
      if (x.t === 'nama') {
        if (this.sym('(')) {
          this.maju();
          var args = [];
          if (!this.sym(')')) {
            for (;;) {
              args.push(this.ekspresi());
              if (this.sym(',')) this.maju(); else break;
            }
          }
          this.harap('sym', ')');
          return { k: 'panggil', n: x.v, args: args, l: x.l, c: x.c, start: x.start, end: x.end };
        }
        if (this.sym('[')) {
          this.maju();
          var idx = this.ekspresi();
          this.harap('sym', ']');
          return { k: 'idx', n: x.v, i: idx, l: x.l, c: x.c, start: x.start, end: x.end };
        }
        return { k: 'var', n: x.v, l: x.l, c: x.c, start: x.start, end: x.end };
      }
      if (x.t === 'sym' && x.v === '-') {
        var f = this.faktor();
        if (f.k === 'ang' && typeof f.v === 'bigint' && f.v === MAX_MAG)
          return { k: 'ang', v: MIN, l: x.l, c: x.c, start: x.start, end: f.end };
        return { k: 'bin', a: { k: 'ang', v: 0n, l: x.l, c: x.c, start: x.start, end: x.end }, op: '-', b: f, l: x.l, c: x.c, start: x.start, end: x.end };
      }
      if (x.t === 'sym' && x.v === '(') {
        var d = this.ekspresi();
        this.harap('sym', ')');
        return d;
      }
      galat('baris ' + x.l + ': ekspresi tidak valid, ditemukan ' + tokStr(x), lokasiToken(x));
    };
    PP.suku = function () {
      var kiri = this.faktor();
      for (;;) {
        var x = this.lihat();
        if (x && x.t === 'sym' && (x.v === '*' || x.v === '/' || x.v === '%')) {
          this.maju();
          kiri = { k: 'bin', a: kiri, op: x.v, b: this.faktor(), l: x.l, c: x.c, start: x.start, end: x.end };
        } else break;
      }
      return kiri;
    };
    PP.penjumlahan = function () {
      var kiri = this.suku();
      for (;;) {
        var x = this.lihat();
        if (x && x.t === 'sym' && (x.v === '+' || x.v === '-')) {
          this.maju();
          kiri = { k: 'bin', a: kiri, op: x.v, b: this.suku(), l: x.l, c: x.c, start: x.start, end: x.end };
        } else break;
      }
      return kiri;
    };
    var OPBIT = { bitdan: '&', bitatau: '|', bitxor: '^', geserkiri: '<<', geserkanan: '>>' };
    PP.ekspresi = function () {
      var kiri = this.penjumlahan();
      for (;;) {
        var x = this.lihat();
        if (x && x.t === 'kw' && OPBIT[x.v]) {
          this.maju();
          kiri = { k: 'bin', a: kiri, op: OPBIT[x.v], b: this.penjumlahan(), l: x.l, c: x.c, start: x.start, end: x.end };
        } else break;
      }
      return kiri;
    };
    PP.objek = function () {
      var awal = this.lihat();
      this.harap('kw', 'objek'); this.harap('sym', '::'); this.harap('sym', '(');
      var nama = this.nama(), tokNama = this.namaToken, sifat = [];
      if (this.sym(':')) {
        this.maju();
        for (;;) {
          var k = this.nama();
          this.harap('sym', '=');
          sifat.push([k, this.teks()]);
          if (this.sym(',')) this.maju(); else break;
        }
      }
      this.harap('sym', ')'); this.harap('sym', ';');
      return { k: 'objek', nama: nama, sifat: sifat, l: tokNama.l || (awal && awal.l), c: tokNama.c || 0, start: tokNama.start, end: tokNama.end };
    };
    PP.persamaan = function () {
      var awal = this.lihat();
      this.harap('kw', 'persamaan'); this.harap('sym', '=');
      var kiri = this.teks();
      this.harap('kw', 'dengan');
      var kanan = this.teks();
      this.harap('sym', ',');
      var jikaSama = null, jikaBeda = null;
      while (this.sym(':') && this.kw('jika', 1) && (this.kw('sama', 2) || this.kw('beda', 2))) {
        this.maju(); this.maju();
        var hasil = this.maju();
        this.harap('sym', ':');
        var t = this.teks();
        if (hasil.v === 'sama') jikaSama = t; else jikaBeda = t;
      }
      return { k: 'persamaan', kiri: kiri, kanan: kanan, jikaSama: jikaSama, jikaBeda: jikaBeda, l: awal.l, c: awal.c, start: awal.start, end: awal.end };
    };
    PP.buat = function () {
      this.harap('kw', 'buat');
      var nama = this.nama(), tokNama = this.namaToken;
      this.harap('sym', '=');
      var e = this.ekspresi();
      this.harap('sym', ';');
      return { k: 'buat', n: nama, e: e, l: tokNama.l, c: tokNama.c, start: tokNama.start, end: tokNama.end };
    };
    PP.tetap = function () {
      this.harap('kw', 'tetap');
      var nama = this.nama(), tokNama = this.namaToken;
      this.harap('sym', '=');
      var e = this.ekspresi();
      this.harap('sym', ';');
      return { k: 'tetap', n: nama, e: e, l: tokNama.l, c: tokNama.c, start: tokNama.start, end: tokNama.end };
    };
    PP.cetak = function () {
      var awal = this.lihat();
      this.harap('sym', ':'); this.harap('kw', 'cetak'); this.harap('sym', ':');
      var e = this.ekspresi();
      this.harap('sym', ';');
      return { k: 'cetak', e: e, l: awal.l, c: awal.c, start: awal.start, end: awal.end };
    };
    PP.ubah = function () {
      this.harap('kw', 'ubah');
      var nama = this.nama(), tokNama = this.namaToken;
      if (this.sym('[')) {
        this.maju();
        var i = this.ekspresi();
        this.harap('sym', ']'); this.harap('sym', '=');
        var e1 = this.ekspresi();
        this.harap('sym', ';');
        return { k: 'ubahIdx', n: nama, i: i, e: e1, l: tokNama.l, c: tokNama.c, start: tokNama.start, end: tokNama.end };
      }
      this.harap('sym', '=');
      var e = this.ekspresi();
      this.harap('sym', ';');
      return { k: 'ubah', n: nama, e: e, l: tokNama.l, c: tokNama.c, start: tokNama.start, end: tokNama.end };
    };
    PP.syarat = function () {
      var kiri = this.ekspresi();
      var x = this.maju(), op;
      if (x && x.t === 'kw' && x.v === 'lebih') { this.harap('kw', 'dari'); op = 'lebih'; }
      else if (x && x.t === 'kw' && x.v === 'kurang') { this.harap('kw', 'dari'); op = 'kurang'; }
      else if (x && x.t === 'kw' && x.v === 'sama') { this.harap('kw', 'dengan'); op = 'sama'; }
      else if (x && x.t === 'kw' && x.v === 'bukan') op = 'bukan';
      else if (x) galat('baris ' + x.l + ': diharapkan pembanding (lebih dari, kurang dari, sama dengan, bukan), ditemukan ' + tokStr(x), lokasiToken(x));
      else galat('syarat tidak lengkap, program sudah habis', this.lokasiAkhir());
      return { kiri: kiri, op: op, kanan: this.ekspresi(), l: x.l, c: x.c, start: x.start, end: x.end };
    };
    PP.selama = function () {
      var awal = this.lihat();
      this.harap('sym', ':'); this.harap('kw', 'selama');
      var syarat = this.syarat();
      this.harap('sym', ':');
      var badan = this.badan(false);
      this.harap('sym', ':'); this.harap('kw', 'tutup'); this.harap('sym', ':');
      return { k: 'selama', syarat: syarat, badan: badan, l: awal.l, c: awal.c, start: awal.start, end: awal.end };
    };
    PP.fungsi = function () {
      this.harap('sym', ':'); this.harap('kw', 'fungsi');
      var nama = this.nama(), tokNama = this.namaToken;
      this.harap('sym', '(');
      var param = [];
      if (!this.sym(')')) {
        for (;;) {
          param.push(this.nama());
          if (this.sym(',')) this.maju(); else break;
        }
      }
      this.harap('sym', ')'); this.harap('sym', ':');
      var badan = this.badan(false);
      this.harap('sym', ':'); this.harap('kw', 'tutup'); this.harap('sym', ':');
      return { k: 'fungsi', nama: nama, param: param, badan: badan, l: tokNama.l, c: tokNama.c, start: tokNama.start, end: tokNama.end };
    };
    PP.kembalikan = function () {
      var awal = this.lihat();
      this.harap('sym', ':'); this.harap('kw', 'kembalikan'); this.harap('sym', ':');
      var e = this.ekspresi();
      this.harap('sym', ';');
      return { k: 'kembalikan', e: e, l: awal.l, c: awal.c, start: awal.start, end: awal.end };
    };
    PP.tulisByte = function () {
      var awal = this.lihat();
      this.harap('sym', ':'); this.harap('kw', 'tulisbyte'); this.harap('sym', ':');
      var e = this.ekspresi();
      this.harap('sym', ';');
      return { k: 'tulisbyte', e: e, l: awal.l, c: awal.c, start: awal.start, end: awal.end };
    };
    PP.jika = function () {
      var awal = this.lihat();
      this.harap('sym', ':'); this.harap('kw', 'jika');
      var syarat = this.syarat();
      this.harap('sym', ':');
      var maka = this.badan(false), lainnya = [];
      if (this.sym(':') && this.kw('lainnya', 1)) {
        this.maju(); this.maju();
        this.harap('sym', ':');
        lainnya = this.badan(false);
      }
      this.harap('sym', ':'); this.harap('kw', 'tutup'); this.harap('sym', ':');
      return { k: 'jika', syarat: syarat, maka: maka, lainnya: lainnya, l: awal.l, c: awal.c, start: awal.start, end: awal.end };
    };
    PP.badan = function (bolehHabis) {
      var out = [];
      for (;;) {
        var x = this.lihat();
        if (!x) {
          if (bolehHabis) break;
          galat("diharapkan ':selesai', tetapi program sudah habis", this.lokasiAkhir());
        }
        if (x.t === 'kw' && x.v === 'objek') out.push(this.objek());
        else if (x.t === 'kw' && x.v === 'persamaan') out.push(this.persamaan());
        else if (x.t === 'kw' && x.v === 'buat') out.push(this.buat());
        else if (x.t === 'kw' && x.v === 'ubah') out.push(this.ubah());
        else if (x.t === 'kw' && x.v === 'tetap') out.push(this.tetap());
        else if (x.t === 'sym' && x.v === ':') {
          var y = this.lihat(1);
          var v = y && y.t === 'kw' ? y.v : '';
          if (v === 'cetak') out.push(this.cetak());
          else if (v === 'tulisbyte') out.push(this.tulisByte());
          else if (v === 'jika') out.push(this.jika());
          else if (v === 'selama') out.push(this.selama());
          else if (v === 'fungsi') out.push(this.fungsi());
          else if (v === 'kembalikan') out.push(this.kembalikan());
          else if (v === 'selesai' || v === 'lainnya' || v === 'tutup') break;
          else galat('baris ' + (x.l) + ": setelah ':' diharapkan 'cetak', 'jika', 'lainnya', 'tutup' atau 'selesai'", lokasiToken(x));
        } else galat('baris ' + x.l + ': pernyataan tidak dikenal, ditemukan ' + tokStr(x), lokasiToken(x));
      }
      return out;
    };
    function urai(src) {
      var p = new Parser(lex(src));
      p.src = src;
      try {
        var x = p.lihat();
        if (x && x.t === 'kw' && x.v === 'program') {
          p.maju();
          var nama = p.teks();
          p.harap('sym', ':');
          var badan = p.badan(false);
          p.harap('sym', ':'); p.harap('kw', 'selesai'); p.harap('sym', ':'); p.harap('kw', 'akhir');
          return { program: true, nama: nama, badan: badan };
        }
        var b = p.badan(true);
        var sisa = p.lihat();
        if (sisa) galat('baris ' + sisa.l + ": token tak terduga " + tokStr(sisa) + " (berkas pustaka tidak boleh berisi ':tutup:' / ':selesai' lepas)", { l: sisa.l, c: sisa.c || 0, start: sisa.start, end: sisa.end });
        return { program: false, nama: '', badan: b };
      } catch (err) {
        if (err instanceof Galat && !err.lokasi) {
          var t = p.t[Math.max(0, p.i - 1)] || p.lihat();
          if (t) err.lokasi = lokasiToken(t);
          else {
            var lines = src.split('\n'), last = lines.length;
            err.lokasi = { l: last, c: (lines[last - 1] || '').length, start: src.length, end: src.length };
          }
        }
        throw err;
      }
    }

    /* ---------- mesin ---------- */
    function tampil(v) {
      if (typeof v === 'bigint') return v.toString();
      if (typeof v === 'number') return Object.is(v, -0) ? '0' : String(v);
      if (typeof v === 'string') return v;
      return '[larik ' + v.a.length + ']';
    }
    function cek(r, lokasi) { if (r > MAX || r < MIN) galat('hasil hitungan integer terlalu besar', lokasi); return r; }
    function angka(v) { return typeof v === 'bigint' || (typeof v === 'number' && Number.isFinite(v)); }
    function posisiEksp(e) { return e && e.l ? { l: e.l, c: e.c || 0, start: e.start || 0, end: e.end || e.start || 0 } : null; }
    function hitungAngka(a, b, op, lokasi) {
      if (!angka(a) || !angka(b)) return galat('operasi ' + op + ' hanya untuk angka', lokasi);
      if (typeof a === 'bigint' && typeof b === 'bigint') {
        switch (op) {
          case '+': return cek(a + b, lokasi);
          case '-': return cek(a - b, lokasi);
          case '*': return cek(a * b, lokasi);
          case '/': if (b === 0n) return galat('pembagian dengan nol', lokasi); return cek(a / b, lokasi);
          case '%': if (b === 0n) return galat('sisa bagi dengan nol', lokasi); return a % b;
        }
      }
      var x = Number(a), y = Number(b), r;
      if (op === '+') r = x + y;
      else if (op === '-') r = x - y;
      else if (op === '*') r = x * y;
      else if (op === '/') { if (y === 0) return galat('pembagian dengan nol', lokasi); r = x / y; }
      else if (op === '%') { if (y === 0) return galat('sisa bagi dengan nol', lokasi); r = x % y; }
      else return galat('operator numerik tidak dikenal', lokasi);
      if (!Number.isFinite(r)) return galat('hasil desimal berada di luar rentang angka', lokasi);
      return r;
    }
    var MATEMATIKA = {
      des_akar: { min: 1, max: 1, fn: function (a, loc) { if (a[0] < 0) galat('des_akar tidak menerima angka negatif', loc); return Math.sqrt(Number(a[0])); } },
      des_eksp: { min: 1, max: 1, fn: function (a) { return Math.exp(Number(a[0])); } },
      des_ln: { min: 1, max: 1, fn: function (a, loc) { if (a[0] <= 0) galat('des_ln hanya menerima angka lebih besar dari nol', loc); return Math.log(Number(a[0])); } },
      des_log10: { min: 1, max: 1, fn: function (a, loc) { if (a[0] <= 0) galat('des_log10 hanya menerima angka lebih besar dari nol', loc); return Math.log10(Number(a[0])); } },
      des_log2: { min: 1, max: 1, fn: function (a, loc) { if (a[0] <= 0) galat('des_log2 hanya menerima angka lebih besar dari nol', loc); return Math.log2(Number(a[0])); } },
      des_sin: { min: 1, max: 1, fn: function (a) { return Math.sin(Number(a[0])); } },
      des_cos: { min: 1, max: 1, fn: function (a) { return Math.cos(Number(a[0])); } },
      des_tan: { min: 1, max: 1, fn: function (a) { return Math.tan(Number(a[0])); } },
      des_asin: { min: 1, max: 1, fn: function (a, loc) { if (Math.abs(Number(a[0])) > 1) galat('des_asin memiliki domain -1 sampai 1', loc); return Math.asin(Number(a[0])); } },
      des_acos: { min: 1, max: 1, fn: function (a, loc) { if (Math.abs(Number(a[0])) > 1) galat('des_acos memiliki domain -1 sampai 1', loc); return Math.acos(Number(a[0])); } },
      des_atan: { min: 1, max: 1, fn: function (a) { return Math.atan(Number(a[0])); } },
      des_atan2: { min: 2, max: 2, fn: function (a) { return Math.atan2(Number(a[0]), Number(a[1])); } },
      des_sinh: { min: 1, max: 1, fn: function (a) { return Math.sinh(Number(a[0])); } },
      des_cosh: { min: 1, max: 1, fn: function (a) { return Math.cosh(Number(a[0])); } },
      des_tanh: { min: 1, max: 1, fn: function (a) { return Math.tanh(Number(a[0])); } },
      des_sigmoid: { min: 1, max: 1, fn: function (a) { var x = Number(a[0]); return x >= 0 ? 1 / (1 + Math.exp(-x)) : Math.exp(x) / (1 + Math.exp(x)); } },
      des_abs: { min: 1, max: 1, fn: function (a) { return typeof a[0] === 'bigint' ? (a[0] < 0n ? -a[0] : a[0]) : Math.abs(Number(a[0])); } },
      des_floor: { min: 1, max: 1, fn: function (a) { return typeof a[0] === 'bigint' ? a[0] : Math.floor(Number(a[0])); } },
      des_ceil: { min: 1, max: 1, fn: function (a) { return typeof a[0] === 'bigint' ? a[0] : Math.ceil(Number(a[0])); } },
      des_round: { min: 1, max: 1, fn: function (a) { return typeof a[0] === 'bigint' ? a[0] : Math.round(Number(a[0])); } },
      des_trunc: { min: 1, max: 1, fn: function (a) { return typeof a[0] === 'bigint' ? a[0] : Math.trunc(Number(a[0])); } },
      des_pangkat: { min: 2, max: 2, fn: function (a) { return Math.pow(Number(a[0]), Number(a[1])); } },
      des_mod: { min: 2, max: 2, fn: function (a, loc) { return hitungAngka(a[0], a[1], '%', loc); } },
      des_min: { min: 1, max: 64, fn: function (a) { return a.reduce(function (x, y) { return x < y ? x : y; }); } },
      des_max: { min: 1, max: 64, fn: function (a) { return a.reduce(function (x, y) { return x > y ? x : y; }); } },
      des_cbrt: { min: 1, max: 1, fn: function (a) { return Math.cbrt(Number(a[0])); } },
      des_hypot: { min: 1, max: 64, fn: function (a) { return Math.hypot.apply(Math, a.map(Number)); } },
      des_sign: { min: 1, max: 1, fn: function (a) { return a[0] > 0 ? 1 : a[0] < 0 ? -1 : 0; } },
      des_exp2: { min: 1, max: 1, fn: function (a) { return Math.pow(2, Number(a[0])); } },
      des_derajat: { min: 1, max: 1, fn: function (a) { return Number(a[0]) * (180 / Math.PI); } },
      des_radian: { min: 1, max: 1, fn: function (a) { return Number(a[0]) * (Math.PI / 180); } },
      des_klamp: { min: 3, max: 3, fn: function (a, loc) { if (a[1] > a[2]) galat('batas bawah des_klamp tidak boleh lebih besar dari batas atas', loc); return a[0] < a[1] ? a[1] : a[0] > a[2] ? a[2] : a[0]; } },
      des_lerp: { min: 3, max: 3, fn: function (a) { return Number(a[0]) + (Number(a[1]) - Number(a[0])) * Number(a[2]); } },
      des_pi: { min: 0, max: 0, fn: function () { return Math.PI; } },
      des_e: { min: 0, max: 0, fn: function () { return Math.E; } },
      des_tau: { min: 0, max: 0, fn: function () { return Math.PI * 2; } }
    };
    function fungsiMatematika(nama, argumen, lokasi) {
      var f = MATEMATIKA[nama];
      if (!f) return undefined;
      if (argumen.length < f.min || argumen.length > f.max)
        galat(nama + ' membutuhkan ' + (f.min === f.max ? f.min : f.min + ' sampai ' + f.max) + ' argumen, diberi ' + argumen.length, lokasi);
      for (var i = 0; i < argumen.length; i++) if (!angka(argumen[i])) galat('argumen ' + (i + 1) + ' untuk ' + nama + ' harus berupa angka', lokasi);
      var hasil = f.fn(argumen, lokasi);
      if (typeof hasil === 'number' && !Number.isFinite(hasil)) galat('hasil ' + nama + ' tidak terhingga atau tidak terdefinisi', lokasi);
      if (typeof hasil === 'bigint' && (hasil > MAX || hasil < MIN)) galat('hasil ' + nama + ' berada di luar rentang integer signed 64-bit', lokasi);
      return hasil;
    }

    function Mesin(opsi) {
      this.fungsi = Object.create(null);
      this.konst = Object.create(null);
      this.objek = [];
      this.dalam = 0;
      this.out = [];
      this.stdin = opsi.stdin || [];
      this.pos = 0;
      this.mulai = Date.now();
      this.batas = opsi.batas || 10000;
      this.langkah = 0;
      this.totalElemenLarik = 0;
    }
    var MP = Mesin.prototype;
    MP.tik = function () {
      if ((++this.langkah & 16383) === 0 && Date.now() - this.mulai > this.batas)
        galat('program dihentikan: berjalan lebih dari ' + (this.batas / 1000) + ' detik (mungkin perulangan tanpa akhir)');
    };
    MP.tulis = function (s) {
      var b = new TextEncoder().encode(s);
      for (var i = 0; i < b.length; i++) this.out.push(b[i]);
    };
    MP.hitung = function (e, env) {
      switch (e.k) {
        case 'ang':
          if (typeof e.v === 'bigint' && (e.v > MAX || e.v < MIN)) galat('literal integer berada di luar rentang signed 64-bit', posisiEksp(e));
          return e.v;
        case 'teks': return e.v;
        case 'var':
          if (e.n in env) return env[e.n];
          if (e.n in this.konst) return this.konst[e.n];
          return galat("variabel '" + e.n + "' belum dibuat", posisiEksp(e));
        case 'bin': {
          var x = this.hitung(e.a, env), y = this.hitung(e.b, env), loc = posisiEksp(e);
          if (e.op === '+' && (typeof x === 'string' || typeof y === 'string')) return tampil(x) + tampil(y);
          if (e.op === '&' || e.op === '|' || e.op === '^' || e.op === '<<' || e.op === '>>') {
            if (typeof x !== 'bigint' || typeof y !== 'bigint') return galat('operator bitwise hanya menerima integer', loc);
            if (e.op === '&') return x & y;
            if (e.op === '|') return x | y;
            if (e.op === '^') return x ^ y;
            if (e.op === '<<') return BigInt.asIntN(64, x << (y & 63n));
            if (e.op === '>>') return x >> (y & 63n);
          }
          return hitungAngka(x, y, e.op, loc);
        }
        case 'baca':
          return this.pos < this.stdin.length ? BigInt(this.stdin[this.pos++]) : -1n;
        case 'larik': {
          var n = this.hitung(e.e, env);
          if (typeof n !== 'bigint') galat('ukuran larik harus angka', posisiEksp(e));
          if (n < 0n || n > MAX_LARIK) galat('ukuran larik harus antara 0 dan 1000000', posisiEksp(e));
          if (this.totalElemenLarik + Number(n) > Number(MAX_LARIK)) galat('batas memori larik program terlampaui (maksimal 1000000 elemen)', posisiEksp(e));
          this.totalElemenLarik += Number(n);
          var a = new Array(Number(n));
          for (var i = 0; i < a.length; i++) a[i] = 0n;
          return new Larik(a);
        }
        case 'idx': {
          var lv = this.hitung({ k: 'var', n: e.n, l: e.l, c: e.c, start: e.start, end: e.end }, env), iv = this.hitung(e.i, env);
          if (lv instanceof Larik && typeof iv === 'bigint') {
            if (iv < 0n || iv >= BigInt(lv.a.length)) galat('indeks ' + iv + ' di luar batas larik (panjang ' + lv.a.length + ')', posisiEksp(e));
            return lv.a[Number(iv)];
          }
          return galat('indeks hanya untuk larik dengan angka', posisiEksp(e));
        }
        case 'panggil': {
          var argMat = null, locMat = posisiEksp(e);
          if (MATEMATIKA[e.n]) {
            argMat = [];
            for (var ai = 0; ai < e.args.length; ai++) argMat.push(this.hitung(e.args[ai], env));
            return fungsiMatematika(e.n, argMat, locMat);
          }
          var f = this.fungsi[e.n];
          if (!f) galat("fungsi '" + e.n + "' belum dibuat", locMat);
          if (f.param.length !== e.args.length) galat("fungsi '" + e.n + "' butuh " + f.param.length + ' argumen, diberi ' + e.args.length, locMat);
          if (this.dalam >= 200) galat('rekursi terlalu dalam (lebih dari 200 tingkat)', locMat);
          var lokal = Object.create(null);
          for (var j = 0; j < f.param.length; j++) lokal[f.param[j]] = this.hitung(e.args[j], env);
          this.dalam++;
          var hasil;
          try { hasil = this.eksekusi(f.badan, lokal); } finally { this.dalam--; }
          if (hasil === undefined) galat("fungsi '" + e.n + "' tidak mengembalikan nilai", locMat);
          return hasil;
        }
      }
      return galat('ekspresi tidak dikenal');
    };
    MP.bandingkan = function (s, env) {
      var x = this.hitung(s.kiri, env), y = this.hitung(s.kanan, env);
      if (s.op === 'sama' || s.op === 'bukan') {
        var sama = (typeof x === 'bigint' && typeof y === 'bigint') || (typeof x === 'string' && typeof y === 'string') ? x === y : false;
        return s.op === 'sama' ? sama : !sama;
      }
      if (angka(x) && angka(y)) return s.op === 'lebih' ? x > y : x < y;
      return galat("'lebih dari' dan 'kurang dari' hanya untuk angka", posisiEksp(s));
    };
    function samaSifat(a, b) {
      function urut(s) { return s.slice().sort(function (p, q) { return p[0] < q[0] ? -1 : p[0] > q[0] ? 1 : p[1] < q[1] ? -1 : p[1] > q[1] ? 1 : 0; }); }
      return JSON.stringify(urut(a.sifat)) === JSON.stringify(urut(b.sifat));
    }
    MP.eksekusi = function (badan, env) {
      for (var i = 0; i < badan.length; i++) {
        var s = badan[i];
        this.tik();
        switch (s.k) {
          case 'objek': this.objek.push(s); break;
          case 'fungsi': this.fungsi[s.nama] = s; break;
          case 'kembalikan': return this.hitung(s.e, env);
          case 'buat': env[s.n] = this.hitung(s.e, env); break;
          case 'tetap': this.konst[s.n] = this.hitung(s.e, env); break;
          case 'cetak': this.tulis(tampil(this.hitung(s.e, env)) + '\n'); break;
          case 'ubah':
            if (!(s.n in env)) galat("variabel '" + s.n + "' belum dibuat, pakai 'buat' dulu", posisiEksp(s));
            env[s.n] = this.hitung(s.e, env);
            break;
          case 'tulisbyte': {
            var v = this.hitung(s.e, env);
            if (typeof v !== 'bigint') galat("':tulisbyte:' hanya untuk integer", posisiEksp(s));
            this.out.push(Number(v & 255n));
            break;
          }
          case 'ubahIdx': {
            if (!(s.n in env)) galat("variabel '" + s.n + "' belum dibuat", posisiEksp(s));
            var lv = env[s.n], k = this.hitung(s.i, env), nv = this.hitung(s.e, env);
            if (lv instanceof Larik && typeof k === 'bigint' && typeof nv === 'bigint') {
              if (k < 0n || k >= BigInt(lv.a.length)) galat('indeks ' + k + ' di luar batas larik (panjang ' + lv.a.length + ')', posisiEksp(s));
              lv.a[Number(k)] = nv;
            } else galat("'" + s.n + "' bukan larik, atau indeks/nilai bukan angka", posisiEksp(s));
            break;
          }
          case 'selama':
            while (this.bandingkan(s.syarat, env)) {
              this.tik();
              var r1 = this.eksekusi(s.badan, env);
              if (r1 !== undefined) return r1;
            }
            break;
          case 'jika': {
            var cabang = this.bandingkan(s.syarat, env) ? s.maka : s.lainnya;
            var r2 = this.eksekusi(cabang, env);
            if (r2 !== undefined) return r2;
            break;
          }
          case 'persamaan': {
            var a = null, b = null;
            for (var j = 0; j < this.objek.length; j++) {
              if (this.objek[j].nama === s.kiri && !a) a = this.objek[j];
              if (this.objek[j].nama === s.kanan && !b) b = this.objek[j];
            }
            if (!a) galat("objek '" + s.kiri + "' belum dideklarasikan", posisiEksp(s));
            if (!b) galat("objek '" + s.kanan + "' belum dideklarasikan", posisiEksp(s));
            var t = samaSifat(a, b) ? s.jikaSama : s.jikaBeda;
            if (t !== null) this.tulis(t + '\n');
            break;
          }
        }
      }
      return undefined;
    };

    /* sertakan = daftar teks berkas #masukan (urut), stdin = array byte */
    function jalankan(sumber, opsi) {
      opsi = opsi || {};
      var awal = Date.now();
      var mode = opsi.modeCompiler || 'penuh';
      var pra = diagnostik(sumber, { mode: mode }), blokir = pra.filter(function (d) { return d.type === 'error' || d.category === 'memory-safety' || d.category === 'bug'; });
      if (blokir.length) return { keluar: '', galat: 'Compiler menahan program: ' + blokir[0].text, lokasi: { l: blokir[0].row + 1, c: blokir[0].column, start: 0, end: Math.max(1, blokir[0].endColumn - blokir[0].column) }, info: pra.filter(function (d) { return d.type === 'warning'; }).map(function (d) { return 'Catatan: ' + d.text; }), ms: Date.now() - awal, bytes: [] };
      var m = new Mesin(opsi), pesan = null, info = pra.filter(function (d) { return d.type === 'warning'; }).map(function (d) { return 'Catatan: ' + d.text; }), lokasiGalat = null;
      try {
        var env = Object.create(null);
        var sert = opsi.sertakan || [];
        for (var i = 0; i < sert.length; i++) {
          var depDiag = diagnostik(sert[i], { mode: mode }).filter(function (d) { return d.type === 'error' || d.category === 'memory-safety' || d.category === 'bug'; });
          if (depDiag.length) galat('Compiler menahan modul yang dimasukkan: ' + depDiag[0].text);
          var u = urai(sert[i]);
          var r = m.eksekusi(u.badan, env);
          if (r !== undefined) galat("'kembalikan' hanya boleh di dalam fungsi");
        }
        var p = urai(sumber);
        var r2 = m.eksekusi(p.badan, env);
        if (r2 !== undefined) galat("'kembalikan' hanya boleh di dalam fungsi");
        if (!p.program) {
          info.push('(berkas pustaka tanpa blok program - dimuat: ' + Object.keys(m.fungsi).length + ' fungsi, ' + Object.keys(m.konst).length + ' konstanta)');
        }
      } catch (e) {
        if (e instanceof Galat) { pesan = e.pesan; lokasiGalat = e.lokasi || null; }
        else if (e instanceof RangeError) pesan = 'tumpukan terlalu dalam';
        else throw e;
      }
      var teks = '';
      try { teks = new TextDecoder('utf-8').decode(Uint8Array.from(m.out)); } catch (e2) { teks = '(keluaran tidak bisa didekode)'; }
      return { keluar: teks, galat: pesan, lokasi: lokasiGalat, info: info, ms: Date.now() - awal, bytes: m.out };
    }

    function diagnostikSemantik(ast, adaMasukan) {
      var hasil = [], fungsi = Object.create(null), konstanta = Object.create(null), objek = Object.create(null);
      function lokasi(e) {
        if (!e || !e.l) return { row: 0, column: 0, endColumn: 1 };
        var kol = Math.max(0, e.c || 0), akhir = e.end !== undefined && e.start !== undefined && e.end > e.start ? kol + (e.end - e.start) : kol + 1;
        return { row: Math.max(0, e.l - 1), column: kol, endColumn: Math.max(kol + 1, akhir) };
      }
      function tambah(pesan, e) {
        if (hasil.length >= 40) return;
        var d = lokasi(e); d.text = pesan; d.type = 'error'; hasil.push(d);
      }
      function kumpul(badan) {
        for (var i = 0; i < badan.length; i++) {
          var s = badan[i];
          if (s.k === 'fungsi') fungsi[s.nama] = s;
          if (s.k === 'tetap') konstanta[s.n] = 1;
          if (s.k === 'objek') objek[s.nama] = 1;
          if (s.k === 'jika') { kumpul(s.maka); kumpul(s.lainnya); }
          else if (s.k === 'selama') kumpul(s.badan);
        }
      }
      function cekEksp(e, variabel) {
        if (!e) return;
        if (e.k === 'var') {
          if (!(e.n in variabel) && !(e.n in konstanta)) tambah("variabel '" + e.n + "' belum dibuat", e);
        } else if (e.k === 'bin') { cekEksp(e.a, variabel); cekEksp(e.b, variabel); }
        else if (e.k === 'larik') cekEksp(e.e, variabel);
        else if (e.k === 'idx') {
          if (!(e.n in variabel) && !(e.n in konstanta)) tambah("variabel '" + e.n + "' belum dibuat", e);
          cekEksp(e.i, variabel);
        } else if (e.k === 'panggil') {
          var mat = MATEMATIKA[e.n], fn = fungsi[e.n];
          if (!mat && !fn && !adaMasukan) tambah("fungsi '" + e.n + "' belum dibuat", e);
          else if (mat && (e.args.length < mat.min || e.args.length > mat.max))
            tambah(e.n + ' membutuhkan ' + (mat.min === mat.max ? mat.min : mat.min + ' sampai ' + mat.max) + ' argumen, diberi ' + e.args.length, e);
          else if (fn && fn.param.length !== e.args.length)
            tambah("fungsi '" + e.n + "' membutuhkan " + fn.param.length + ' argumen, diberi ' + e.args.length, e);
          for (var a = 0; a < e.args.length; a++) cekEksp(e.args[a], variabel);
        }
      }
      function cekSyarat(s, variabel) { if (!s) return; cekEksp(s.kiri, variabel); cekEksp(s.kanan, variabel); }
      function gabungPotensial(target, source) { for (var k in source) target[k] = 1; }
      function cekBadan(badan, variabel, dalamFungsi) {
        for (var i = 0; i < badan.length; i++) {
          var s = badan[i];
          switch (s.k) {
            case 'buat': cekEksp(s.e, variabel); variabel[s.n] = 1; break;
            case 'tetap': cekEksp(s.e, variabel); konstanta[s.n] = 1; break;
            case 'ubah':
              if (!(s.n in variabel) && !(s.n in konstanta)) tambah("variabel '" + s.n + "' belum dibuat, pakai 'buat' dulu", s);
              cekEksp(s.e, variabel); break;
            case 'ubahIdx':
              if (!(s.n in variabel) && !(s.n in konstanta)) tambah("variabel '" + s.n + "' belum dibuat", s);
              cekEksp(s.i, variabel); cekEksp(s.e, variabel); break;
            case 'cetak': case 'tulisbyte': cekEksp(s.e, variabel); break;
            case 'kembalikan':
              if (!dalamFungsi) tambah(':kembalikan: hanya boleh di dalam fungsi', s.e);
              cekEksp(s.e, variabel); break;
            case 'jika': {
              cekSyarat(s.syarat, variabel);
              var kiri = Object.assign(Object.create(null), variabel), kanan = Object.assign(Object.create(null), variabel);
              cekBadan(s.maka, kiri, dalamFungsi); cekBadan(s.lainnya, kanan, dalamFungsi);
              gabungPotensial(variabel, kiri); gabungPotensial(variabel, kanan); break;
            }
            case 'selama': {
              cekSyarat(s.syarat, variabel);
              var loop = Object.assign(Object.create(null), variabel);
              cekBadan(s.badan, loop, dalamFungsi); gabungPotensial(variabel, loop); break;
            }
            case 'persamaan':
              if (!adaMasukan && !(s.kiri in objek)) tambah("objek '" + s.kiri + "' belum dideklarasikan", s);
              if (!adaMasukan && !(s.kanan in objek)) tambah("objek '" + s.kanan + "' belum dideklarasikan", s);
              break;
          }
        }
      }
      kumpul(ast.badan);
      var top = Object.create(null);
      cekBadan(ast.badan, top, false);
      // Fungsi memiliki environment sendiri: parameter + variabel lokal, bukan variabel `buat` dari program utama.
      var sudah = Object.create(null);
      function cekFungsiDalam(badan) {
        for (var i = 0; i < badan.length; i++) {
          var s = badan[i];
          if (s.k === 'fungsi' && !sudah[s.nama]) {
            sudah[s.nama] = 1;
            var lokal = Object.create(null);
            for (var p = 0; p < s.param.length; p++) lokal[s.param[p]] = 1;
            cekBadan(s.badan, lokal, true);
          }
          if (s.k === 'jika') { cekFungsiDalam(s.maka); cekFungsiDalam(s.lainnya); }
          else if (s.k === 'selama') cekFungsiDalam(s.badan);
        }
      }
      cekFungsiDalam(ast.badan);
      return hasil;
    }
    function nilaiKonstan(e) {
      if (!e) return null;
      if (e.k === 'ang') return e.v;
      if (e.k !== 'bin') return null;
      var a = nilaiKonstan(e.a), b = nilaiKonstan(e.b);
      if (a === null || b === null || typeof a !== typeof b) return null;
      try {
        if (typeof a === 'bigint') {
          if (e.op === '+') return a + b;
          if (e.op === '-') return a - b;
          if (e.op === '*') return a * b;
          if (e.op === '/' && b !== 0n) return a / b;
          if (e.op === '%' && b !== 0n) return a % b;
        } else {
          if (e.op === '+') return a + b;
          if (e.op === '-') return a - b;
          if (e.op === '*') return a * b;
          if (e.op === '/' && b !== 0) return a / b;
          if (e.op === '%' && b !== 0) return a % b;
        }
      } catch (e2) {}
      return null;
    }
    function diagnostikKeamanan(ast) {
      var hasil = [], fungsi = Object.create(null), konst = Object.create(null), objek = Object.create(null);
      function lokasi(e) {
        var row = e && e.l ? e.l - 1 : 0, col = e && e.c || 0;
        var end = e && e.end > e.start ? col + (e.end - e.start) : col + 1;
        return { row: Math.max(0, row), column: Math.max(0, col), endColumn: Math.max(col + 1, end) };
      }
      function tambah(text, e, category) {
        if (hasil.length >= 60) return;
        var d = lokasi(e); d.text = text; d.type = 'error'; d.category = category || 'bug'; hasil.push(d);
      }
      function ambilFungsi(body) {
        for (var i = 0; i < body.length; i++) {
          var st = body[i];
          if (st.k === 'fungsi') {
            if (fungsi[st.nama]) tambah("Nama fungsi '" + st.nama + "' udah kepake, bree. Lu bikin dua kali. Ganti salah satunya.", st, 'semantic');
            else fungsi[st.nama] = st;
          }
          if (st.k === 'tetap') konst[st.n] = st;
          if (st.k === 'objek') objek[st.nama] = st;
          if (st.k === 'jika') { ambilFungsi(st.maka); ambilFungsi(st.lainnya); }
          else if (st.k === 'selama') ambilFungsi(st.badan);
        }
      }
      function cekEksp(e, env) {
        if (!e) return;
        if (e.k === 'bin') {
          cekEksp(e.a, env); cekEksp(e.b, env);
          var kanan = nilaiKonstan(e.b);
          if ((e.op === '/' || e.op === '%') && (kanan === 0n || kanan === 0))
            tambah('Mau bagi angka pakai 0? Mtk dasar ini loh.', e, 'arithmetic');
          var cv = nilaiKonstan(e);
          if (typeof cv === 'bigint' && (cv > MAX || cv < MIN))
            tambah('Angka hasil hitungan melewati batas integer 64-bit. Ini rawan overflow, jadi aku tahan dulu.', e, 'bug');
          if (typeof cv === 'number' && !Number.isFinite(cv))
            tambah('Hasil desimalnya melewati batas angka yang bisa disimpan.', e, 'bug');
        } else if (e.k === 'larik') {
          cekEksp(e.e, env);
          var n = nilaiKonstan(e.e);
          if (n !== null && (typeof n !== 'bigint' || n < 0n || n > MAX_LARIK))
            tambah('Ukuran lariknya nggak aman. Pakai integer dari 0 sampai 1.000.000 elemen.', e, 'memory-safety');
        } else if (e.k === 'idx') {
          cekEksp(e.i, env);
          var info = env[e.n], idx = nilaiKonstan(e.i);
          if (info && info.jenis !== 'larik') tambah("'" + e.n + "' bukan larik, jir. Lu akses pakai indeks, padahal dia bukan array.", e, 'semantic');
          else if (info && info.jenis === 'larik' && info.panjang !== null && idx !== null) {
            if (typeof idx !== 'bigint' || idx < 0n || idx >= BigInt(info.panjang))
              tambah('Indeks ini kelewat batas larik. Panjangnya ' + info.panjang + ', indeks harus 0 sampai ' + Math.max(0, info.panjang - 1) + '.', e, 'memory-safety');
          }
        } else if (e.k === 'panggil') {
          for (var a = 0; a < e.args.length; a++) cekEksp(e.args[a], env);
        }
      }
      function salinEnv(env) { var o = Object.create(null); for (var k in env) o[k] = env[k]; return o; }
      function gabungEnv(dst, a, b) {
        var keys = Object.create(null); for (var k in a) keys[k] = 1; for (var j in b) keys[j] = 1;
        for (var n in keys) {
          if (a[n] && b[n] && a[n].jenis === b[n].jenis && a[n].panjang === b[n].panjang) dst[n] = a[n];
          else if (a[n] || b[n]) dst[n] = { jenis: 'tak-pasti', panjang: null };
        }
      }
      function cekBadan(body, env, readonly) {
        var lokal = Object.create(null);
        for (var i = 0; i < body.length; i++) {
          var st = body[i];
          switch (st.k) {
            case 'buat':
              cekEksp(st.e, env);
              if (lokal[st.n]) tambah("Variabel '" + st.n + "' udah dideklarasi, ngapain bikin lagi? Ganti nama atau pakai yang tadi.", st, 'semantic');
              lokal[st.n] = 1;
              if (st.e && st.e.k === 'larik') {
                var sz = nilaiKonstan(st.e.e);
                env[st.n] = { jenis: 'larik', panjang: typeof sz === 'bigint' && sz >= 0n && sz <= MAX_LARIK ? Number(sz) : null };
              } else env[st.n] = { jenis: 'nilai', panjang: null };
              break;
            case 'tetap':
              cekEksp(st.e, env);
              if (lokal[st.n]) tambah("Nama '" + st.n + "' udah kepake. Jangan bikin kembaran, jir.", st, 'semantic');
              lokal[st.n] = 1; env[st.n] = { jenis: 'konstanta', panjang: null };
              break;
            case 'ubah':
              cekEksp(st.e, env);
              if (env[st.n] && env[st.n].jenis === 'konstanta') tambah("Konstanta '" + st.n + "' ga bisa lu ubah. Dari awal emang nilainya dikunci, bree.", st, 'semantic');
              break;
            case 'ubahIdx':
              cekEksp(st.i, env); cekEksp(st.e, env);
              if (env[st.n] && env[st.n].jenis !== 'larik') tambah("'" + st.n + "' bukan larik. Lu ngubah indeks ke variabel yang salah, jir.", st, 'semantic');
              else if (env[st.n] && env[st.n].panjang !== null) {
                var ix = nilaiKonstan(st.i);
                if (ix !== null && (typeof ix !== 'bigint' || ix < 0n || ix >= BigInt(env[st.n].panjang)))
                  tambah('Indeks penulisan kelewat batas larik. Panjangnya ' + env[st.n].panjang + '.', st, 'memory-safety');
              }
              break;
            case 'cetak': case 'tulisbyte': case 'kembalikan': cekEksp(st.e, env); break;
            case 'jika':
              cekEksp(st.syarat.kiri, env); cekEksp(st.syarat.kanan, env);
              var a = salinEnv(env), b = salinEnv(env);
              cekBadan(st.maka, a, readonly); cekBadan(st.lainnya, b, readonly); gabungEnv(env, a, b); break;
            case 'selama':
              cekEksp(st.syarat.kiri, env); cekEksp(st.syarat.kanan, env);
              var loop = salinEnv(env); cekBadan(st.badan, loop, readonly); gabungEnv(env, env, loop); break;
          }
        }
      }
      ambilFungsi(ast.badan);
      cekBadan(ast.badan, Object.create(null), false);
      for (var nama in fungsi) {
        var fn = fungsi[nama], lokal = Object.create(null), params = Object.create(null);
        for (var p = 0; p < fn.param.length; p++) {
          if (params[fn.param[p]]) tambah("Parameter '" + fn.param[p] + "' dobel. Ganti salah satunya, jangan tabrakan.", fn, 'semantic');
          params[fn.param[p]] = 1; lokal[fn.param[p]] = { jenis: 'nilai', panjang: null };
        }
        cekBadan(fn.badan, lokal, false);
      }
      return hasil;
    }
    function cekTitikKomaDobel(src) {
      var quote = false, escape = false, comment = false, hasil = [];
      for (var i = 0; i < src.length - 1; i++) {
        var c = src.charAt(i);
        if (comment) { if (c === '\n') comment = false; continue; }
        if (quote) { if (escape) escape = false; else if (c === '\\') escape = true; else if (c === '"') quote = false; continue; }
        if (c === '#') { comment = true; continue; }
        if (c === '"') { quote = true; continue; }
        if (c === ';') {
          var j = i + 1; while (j < src.length && /\s/.test(src.charAt(j))) j++;
          if (src.charAt(j) === ';') {
            var pre = src.slice(0, j), row = (pre.match(/\n/g) || []).length, last = pre.lastIndexOf('\n');
            hasil.push({ row: row, column: j - last - 1, endColumn: j - last, text: 'Lah, kocak 😭 tanda titik koma dobel. Hapus salah satu tanda “;” ini, ya.', type: 'error', category: 'syntax' });
            i = j;
            if (hasil.length >= 24) break;
          }
        }
      }
      return hasil;
    }
    function pesanSantai(p) {
      p = String(p || 'Ada yang nyangkut.');
      var m;
      // Pesan yang memang sudah ditulis dengan gaya diagnostik VieUnicorn dipertahankan.
      if (/^(?:Kocak|Uyy|Kurungnya|Kurung siku|Ada karakter nyasar|String belum|Fungsi '.*' itu gaib|Ini variabel|Gagal move on|Kebablasan|Mau bagi angka|Lah,|Lu bikin|Kode ini|Larik |Objeknya|Operator bitwise|Fungsinya|Angkanya overflow|Ini udah nyenggol|Teksnya belum|Program muter|Argumennya|Variabel '.*' berubah|Konstanta '.*' nggak|Nama '.*' dideklarasikan|Indeks larik|Pembanding |Compiler gabisa|Fungsi '.*' minta angka|:tulisbyte:)/i.test(p)) return p;
      if ((m = /karakter tidak dikenal '([^']+)'/.exec(p))) return "Kocak wkwk, ini karakter '" + m[1] + "' nyasar di sini. Ngpain si? Hapus aja atau ganti simbol yang bener.";
      if ((m = /pernyataan tidak dikenal, ditemukan nama '([^']+)'/.exec(p))) {
        var namaNyasar = m[1];
        // Nama superpendek hampir selalu karakter nyasar, jangan dipaksa jadi saran keyword ngawur.
        if (namaNyasar.length <= 2) return "Kocak wkwk, ini huruf '" + namaNyasar + "' ngapain si? Mau ngapain emangnya? Dihapus aja, atau lu lupa ngetik sesuatu? Coba cek lagi.";
        var saran = miripKataKunci(namaNyasar);
        if (saran) return "'" + namaNyasar + "' itu bahasa planet mana? Nggak ada di kamus VieUnicorn. Maksud lu '" + saran + "' ya?";
        return "'" + namaNyasar + "' nggak dikenal di VieUnicorn. Ngpain si ditulis di sini? Cek keyword atau nama pernyataannya.";
      }
      if ((m = /diharapkan '([^']+)'/.exec(p))) {
        if (m[1] === ';') return "Uyy, simbol ';' ketinggalan jir. Tambahin di ujung pernyataan, jangan digantung.";
        if (m[1] === ':') return "Uyy, titik dua ':' ke mana nih? Jangan pelit simbol jir. Cek pembuka atau penutup bloknya.";
        if (m[1] === ')') return 'Kurungnya belum ditutup bree. Jangan ditinggal gitu aja.';
        if (m[1] === ']') return 'Kurung siku lu belum ditutup. Yang buka [ hrus ditutup pakai ].';
        if (m[1] === '(') return "Ada kurung buka yang kurang, bree. Tambahin '(' dulu.";
      }
      if (/pernyataan tidak dikenal, ditemukan kata '(?:cetak|tulisbyte|fungsi|jika|selama|kembalikan)'/.test(p)) return "Uyy, simbol ':' sebelum keyword-nya ilang. Formatnya pakai ':keyword:' ya, jangan dibiarin polos jir.";
      if (/pembagian dengan nol|sisa bagi dengan nol|pembaginya nol/.test(p)) return 'Mau bagi angka pakai 0? Mtk dasar ini loh.';
      if ((m = /variabel '([^']+)' belum dibuat/.exec(p))) return "Ini variabel '" + m[1] + "' dari mana asalnya? Belum dideklarasi udah dipanggil jir.";
      if ((m = /fungsi '([^']+)' belum dibuat/.exec(p))) return "Fungsi '" + m[1] + "' itu gaib. Mau dipanggil tapi nggak ada wujudnya. Cek ejaannya, atau lu lupa import modulnya?";
      if ((m = /membutuhkan (\d+(?: sampai \d+)?) argumen, diberi (\d+)/.exec(p))) return 'Argumen fungsi ini nggak pas, bree. Harusnya ' + m[1] + ', lu masukin ' + m[2] + '. Mlih lagi pemanggilannya.';
      if (/argumen \d+ untuk .* harus berupa angka|operasi .* hanya untuk angka|lebih dari.*hanya untuk angka|minta Angka, lu malah kasih Teks/.test(p)) return 'Gagal move on ya kocak? Sistem minta Angka, lu malah kasih Teks. Sesuaikan tipe datanya kocak!';
      if (/hanya untuk integer|bitwise hanya menerima integer/.test(p)) return 'Operasi ini minta integer, bukan desimal atau teks. Jangan dicampur, bree.';
      if (/Indeks (?:ini|penulisan) kelewat batas|indeks .* di luar batas larik/.test(p)) {
        var panjang = /panjang(?:nya)?\s+(\d+)/i.exec(p);
        return 'Kebablasan bree! Lu minta indeks di luar isi larik' + (panjang ? ' yang isinya ' + panjang[1] + ' slot' : '') + '. Pelan kocak, jangan rakus.';
      }
      if (/Ukuran lariknya nggak aman|ukuran larik harus antara|batas memori larik/.test(p)) return 'Ukuran lariknya nggak masuk akal, jir. Bisa bikin memori jebol. Kecilkan dulu.';
      if (/memory-safety|akses memori|memori.*tidak aman/i.test(p)) return 'Ini udah nyenggol keamanan memori, jir. Mesin VieUnicorn tahan dulu. Benerin akses memorinya sebelum dijalanin.';
      if (/integer terlalu besar|overflow|signed 64-bit/.test(p)) return 'Angkanya kelewat batas integer 64-bit, bree. Ini bisa overflow. Kecilkan hitungannya.';
      if (/des_akar tidak menerima angka negatif/.test(p)) return 'Lu minta akar angka minus. Di mode bilangan real, hasilnya nggak ada. Mau pakai bilangan kompleks?';
      if (/des_ln|des_log10|des_log2/.test(p) && /lebih besar dari nol/.test(p)) return 'Logaritma nggak nerima nol atau angka minus. Masukin angka di atas 0, jir.';
      if (/rekursi terlalu dalam|tumpukan terlalu dalam/.test(p)) return 'Fungsinya manggil dirinya terus. Kondisi berhentinya mana, bree? Stack bisa jebol.';
      if (/berjalan lebih dari/.test(p)) return 'Loop lu muter terus, ga kelar-kelar. Kondisi berhentinya bener ga?';
      if (/teks tidak ditutup|karakter tidak ditutup|tanda kutip/.test(p)) return 'Teksnya belum ditutup. Buka kutip ya tutup kutip, jangan digantung.';
      if (/program sudah habis|program sudah berakhir/.test(p)) return 'File udah habis, tapi compiler masih nunggu penutup. Cek :selesai, :akhir, atau kurungnya.';
      if (/hanya boleh di dalam fungsi/.test(p)) return ':kembalikan: dipakai di luar fungsi. Mau balikin nilai ke siapa si? Masukin ke blok :fungsi:.';
      if (/objek '.*' belum dideklarasikan/.test(p)) return 'Objeknya belum ada, bree. Deklarasiin dulu sebelum dipakai.';
      if (/hasil .* tidak terhingga|berada di luar rentang/.test(p)) return 'Hasil hitungnya kelewat jauh sampai nggak valid. Cek input dan nilai yang dipakai.';
      if ((m = /Variabel '([^']+)' dideklarasikan dobel/.exec(p))) return "Variabel '" + m[1] + "' udah ada, jir. Ngapain bikin dua kali? Ganti nama atau pakai yang udah ada.";
      if ((m = /Nama '([^']+)' dideklarasikan dobel/.exec(p))) return "Nama '" + m[1] + "' udah kepake. Jangan bikin tabrakan, bree.";
      if ((m = /Konstanta '([^']+)' nggak bisa diubah/.exec(p))) return "Konstanta '" + m[1] + "' nggak bisa lu ubah. Kalau nilainya mau diganti, bikin variabel biasa.";
      if ((m = /'([^']+)' bukan larik/.exec(p))) return "Lu akses '" + m[1] + "' pakai indeks, padahal dia bukan larik. Ngpain si? Cek tipe datanya.";
      if (/Spasi nyangkut di ujung baris/.test(p)) return 'Ada spasi nyisa di ujung baris. Hapus aja, ga kepake.';
      if (/Baris ini kepanjangan/.test(p)) return 'Barisnya kepanjangan, bree. Pecah dikit biar enak dibaca.';
      if (/diharapkan .* ditemukan/.test(p)) return 'Susunan sintaksnya nggak cocok, jir. ' + p.replace(/^baris \d+:\s*/, '') + '. Cek simbol yang ketuker atau kurang.';
      return p.replace(/^baris \d+:\s*/, '');
    }
    function miripKataKunci(nama) {
      if (!nama || nama.length <= 2) return '';
      var daftar = KATA_LENGKAP.concat(['fungsi','program','cetak','tulisbyte','kembalikan','selesai','akhir','tutup','jika','lainnya','selama','buat','ubah','tetap']);
      var terbaik = '', skor = 99;
      for (var i = 0; i < daftar.length; i++) {
        var a = nama.toLowerCase(), b = daftar[i].toLowerCase();
        if (Math.abs(a.length - b.length) > 2) continue;
        var prev = new Array(b.length + 1); for (var x = 0; x <= b.length; x++) prev[x] = x;
        for (var y = 1; y <= a.length; y++) { var now = [y]; for (var z = 1; z <= b.length; z++) now[z] = Math.min(now[z-1]+1, prev[z]+1, prev[z-1]+(a[y-1] === b[z-1] ? 0 : 1)); prev = now; }
        if (prev[b.length] < skor) { skor = prev[b.length]; terbaik = daftar[i]; }
      }
      return skor <= 2 && terbaik !== nama ? terbaik : '';
    }
    function diagnostikSintaksTambahan(src, pesanUtama, lokasiUtama) {
      var hasil = [], baris = src.split('\n'), offset = 0, quote = false, escape = false, comment = false, stack = [];
      function tambah(row, col, end, text, category) {
        if (hasil.length >= 24) return;
        for (var i = 0; i < hasil.length; i++) if (hasil[i].row === row && hasil[i].column === col && hasil[i].text === text) return;
        hasil.push({ row: row, column: Math.max(0,col), endColumn: Math.max(col+1,end), text: text, type: 'error', category: category || 'syntax' });
      }
      for (var r = 0; r < baris.length; r++) {
        var line = baris[r];
        for (var c = 0; c < line.length; c++) {
          var ch = line.charAt(c);
          if (comment) break;
          if (quote) { if (escape) escape = false; else if (ch === '\\') escape = true; else if (ch === '"') quote = false; continue; }
          if (ch === '#') { comment = true; break; }
          if (ch === '"') { quote = true; continue; }
          if (ch === '(' || ch === '[' || ch === '{') stack.push({ ch: ch, row: r, col: c });
          else if (ch === ')' || ch === ']' || ch === '}') {
            var butuh = ch === ')' ? '(' : ch === ']' ? '[' : '{';
            if (!stack.length || stack[stack.length-1].ch !== butuh) tambah(r,c,c+1,'Kurung penutupnya ga punya pasangan, bree. Yang buka sama tutup jangan ketuker.','syntax');
            else stack.pop();
          }
          if (!/[A-Za-z0-9_\u00C0-\uFFFF\s:;,.()\[\]{}+\-*\/%=<>!&|^?'"\\]/.test(ch)) tambah(r,c,c+1,"Ada karakter nyasar ('"+ch+"') di sini. Ngpain si? Hapus atau ganti simbol yang bener.",'syntax');
        }
        comment = false;
        var t = line.trim();
        if (!t || /^#/.test(t)) { offset += line.length + 1; continue; }
        var bare = /^([A-Za-z_][A-Za-z0-9_]*)\s*;?$/.exec(t);
        if (bare && !K_BUILTIN[bare[1]] && !K_STRUKTUR[bare[1]] && !K_DEKLARASI[bare[1]] && !K_BANDING[bare[1]] && !K_BIT[bare[1]]) {
          var bareName = bare[1], bareTip = miripKataKunci(bareName);
          var bareText = bareName.length <= 2
            ? "Kocak wkwk, ini huruf '" + bareName + "' ngapain si? Mau ngapain emangnya? Dihapus aja, atau lu lupa ngetik sesuatu? Coba cek lagi."
            : (bareTip ? "'" + bareName + "' itu bahasa planet mana? Nggak ada di kamus VieUnicorn. Maksud lu '" + bareTip + "' ya?" : "'" + bareName + "' bukan pernyataan yang dikenal. Ngpain si ditulis sendirian? Cek lagi sintaksnya.");
          tambah(r, line.indexOf(bareName), line.indexOf(bareName)+bareName.length, bareText, 'syntax');
        }
        var typo = /^:([A-Za-z_][A-Za-z0-9_]*):?/.exec(t);
        if (typo && !K_BUILTIN[typo[1]] && !K_STRUKTUR[typo[1]] && !K_DEKLARASI[typo[1]]) {
          var saran = miripKataKunci(typo[1]);
          if (saran) tambah(r, line.indexOf(typo[1]), line.indexOf(typo[1])+typo[1].length, "'"+typo[1]+"' itu bahasa planet mana? Nggak ada di kamus VieUnicorn. Maksud lu '"+saran+"' ya?",'syntax');
        }
        if (/^program\s+"[^"]+"\s*$/.test(t)) tambah(r, line.length, line.length+1, "Nama program udah ada, tapi ':' ketinggalan. Tambahin di ujung baris, bree.",'syntax');
        if (/^:(?:cetak|tulisbyte|kembalikan)(?:\s*:)?\s*.+/.test(t) && !/;\s*$/.test(t)) tambah(r, line.length, line.length+1, "Uyy, simbol ';' lu lupa taruh di ujung pernyataan. Jangan pelit tanda baca jir.",'syntax');
        offset += line.length + 1;
      }
      if (quote) tambah(Math.max(0,baris.length-1), Math.max(0,(baris[baris.length-1]||'').length-1), (baris[baris.length-1]||'').length, 'String belum ditutup. Kutip pembukanya masih nyari pasangan.', 'syntax');
      for (var q = 0; q < stack.length; q++) tambah(stack[q].row, stack[q].col, stack[q].col+1, stack[q].ch === '(' ? 'Kurungnya belum ditutup bree. Jangan ditinggal gitu aja.' : stack[q].ch === '[' ? 'Kurung sikunya belum ditutup bree. Yang buka [ hrus ditutup pakai ].' : 'Kurung kurawalnya belum ditutup. Jangan dibiarin kebuka, jir.', 'syntax');
      hasil.sort(function(a,b){ return a.row-b.row || a.column-b.column; });
      return hasil;
    }
    function tipeDanPeringatan(ast, src, mode) {
      var hasil = [], deklarasi = [], baca = Object.create(null), arrayInfo = Object.create(null), fungsiDipakai = Object.create(null), fungsiDeklarasi = [];
      function loc(e) { return { row: Math.max(0,(e && e.l ? e.l-1 : 0)), column: Math.max(0,e && e.c || 0), endColumn: Math.max(1,(e && e.c || 0)+Math.max(1,e && e.end && e.start !== undefined ? e.end-e.start : 1)) }; }
      function add(text,e,type,category) { var d=loc(e); d.text=text; d.type=type||'error'; d.category=category||'type'; hasil.push(d); }
      function read(n) { baca[n]=(baca[n]||0)+1; }
      function kumpulFungsi(body) {
        for (var fi = 0; fi < body.length; fi++) {
          var fs = body[fi];
          if (fs.k === 'fungsi') fungsiDeklarasi.push(fs);
          if (fs.k === 'jika') { kumpulFungsi(fs.maka); kumpulFungsi(fs.lainnya); }
          else if (fs.k === 'selama') kumpulFungsi(fs.badan);
        }
      }
      kumpulFungsi(ast.badan);
      var fungsiAda = Object.create(null);
      for (var fdi=0;fdi<fungsiDeklarasi.length;fdi++) fungsiAda[fungsiDeklarasi[fdi].nama]=1;
      function infer(e, env) {
        if (!e) return 'unknown';
        if (e.k === 'ang') return typeof e.v === 'bigint' ? 'integer' : 'number';
        if (e.k === 'teks') return 'text';
        if (e.k === 'baca') return 'integer';
        if (e.k === 'larik') { infer(e.e,env); return 'array'; }
        if (e.k === 'var') { read(e.n); return env[e.n] || 'unknown'; }
        if (e.k === 'idx') { read(e.n); var ix=infer(e.i,env), aiRead=arrayInfo[e.n]; if(aiRead){var ri=e.i&&e.i.k==='ang'?Number(e.i.v):null;if(Number.isInteger(ri)) aiRead.reads[ri]=1; else aiRead.dynamic=true;} if(ix!=='unknown' && ix!=='integer') add("Index larik harus integer, lu kasih tipe lain. Nanti alamatnya bisa ngaco, bree.",e,'error','memory-safety'); return 'unknown'; }
        if (e.k === 'panggil') {
          if (fungsiAda[e.n]) fungsiDipakai[e.n]=1;
          var args=[]; for(var i=0;i<e.args.length;i++) args.push(infer(e.args[i],env));
          if (MATEMATIKA[e.n]) { for(var j=0;j<args.length;j++) if(args[j]!=='unknown'&&args[j]!=='integer'&&args[j]!=='number') add("Gagal move on ya kocak? Sistem minta Angka, lu malah kasih Teks di argumen "+(j+1)+". Sesuaikan tipe datanya kocak!",e,'error','type'); return 'number'; }
          return 'unknown';
        }
        if (e.k === 'bin') {
          var a=infer(e.a,env), b=infer(e.b,env);
          if(e.op === '+' && (a==='text'||b==='text')) return 'text';
          if(['&','|','^','<<','>>'].indexOf(e.op)>=0) {
            if((a!=='unknown'&&a!=='integer')||(b!=='unknown'&&b!=='integer')) add('Operator bitwise minta integer. Desimal/teks jangan dipaksa masuk sini, bree.','e' in e ? e : e,'error','type');
            return 'integer';
          }
          if((a==='text'||a==='array')||(b==='text'||b==='array')) add('Gagal move on ya kocak? Sistem minta Angka, lu malah kasih Teks. Sesuaikan tipe datanya kocak!',e,'error','type');
          return a==='number'||b==='number'?'number':'integer';
        }
        return 'unknown';
      }
      function walk(body, env, inFunction) {
        var afterReturn=false;
        for(var i=0;i<body.length;i++) {
          var st=body[i];
          if(afterReturn) add('Kode di sini nggak bakal pernah jalan. Kayak mantan yang udah move on, buat apa diharapin? Hapus aja biar ringan.',st,'warning','unreachable');
          switch(st.k) {
            case 'buat': { var t=infer(st.e,env); env[st.n]=t; deklarasi.push({n:st.n,st:st,t:t}); if(st.e&&st.e.k==='larik') {var n=st.e.e&&st.e.e.k==='ang'?Number(st.e.e.v):null; if(Number.isInteger(n)&&n>0&&n<=1000000) arrayInfo[st.n]={size:n,decl:st,writes:Object.create(null),reads:Object.create(null),dynamic:false};} break; }
            case 'tetap': {var tc=infer(st.e,env); env[st.n]=tc; deklarasi.push({n:st.n,st:st,t:tc}); break;}
            case 'ubah': {var tu=infer(st.e,env); if(env[st.n]&&tu!=='unknown'&&env[st.n]!=='unknown'&&env[st.n]!==tu && !(env[st.n]==='number'&&tu==='integer')) add("Tipe variabel '"+st.n+"' berubah dari "+env[st.n]+" ke "+tu+". Lu yakin ini emang sengaja?",st,'error','type'); break;}
            case 'ubahIdx': {read(st.n); infer(st.i,env); infer(st.e,env); var ai=arrayInfo[st.n]; if(ai){var iv=st.i&&st.i.k==='ang'?Number(st.i.v):null;if(Number.isInteger(iv)) ai.writes[iv]=1; else ai.dynamic=true;} break;}
            case 'cetak': case 'tulisbyte': {var tt=infer(st.e,env); if(st.k==='tulisbyte'&&tt==='text') add("`:tulisbyte:` minta byte angka, lu malah kasih teks. Ini bukan tempat curhat string, jir.",st.e,'error','type'); break;}
            case 'kembalikan': infer(st.e,env); afterReturn=true; break;
            case 'jika': {var ca=infer(st.syarat.kiri,env), cb=infer(st.syarat.kanan,env); if((st.syarat.op==='lebih'||st.syarat.op==='kurang')&&((ca==='text')||(cb==='text'))) add("Pembanding 'lebih/kurang dari' butuh angka. Teks nggak bisa lu adu besar-kecil gitu aja.",st.syarat,'error','type'); var ea=Object.assign({},env), eb=Object.assign({},env); walk(st.maka,ea,inFunction); walk(st.lainnya,eb,inFunction); Object.keys(ea).forEach(function(k){if(ea[k]===eb[k])env[k]=ea[k];}); break;}
            case 'selama': {var sa=infer(st.syarat.kiri,env), sb=infer(st.syarat.kanan,env); if(sa==='text'||sb==='text') add("Syarat perulangan ini ngebandingin teks dengan angka. Cek tipe datanya dulu, bree.",st.syarat,'error','type'); walk(st.badan,Object.assign({},env),inFunction); break;}
            case 'fungsi': {var ef=Object.assign({},env); for(var p=0;p<st.param.length;p++)ef[st.param[p]]='unknown'; walk(st.badan,ef,true); break;}
          }
        }
      }
      walk(ast.badan,Object.create(null),false);
      if(mode==='penuh'||mode==='ketat') {
        for(var d=0;d<deklarasi.length;d++) if(!baca[deklarasi[d].n]) add("Kamu bikin variabel '"+deklarasi[d].n+"' tapi g prnah dipake sama sekali.",deklarasi[d].st,'warning','unused');
        for(var fu=0;fu<fungsiDeklarasi.length;fu++) if(!fungsiDipakai[fungsiDeklarasi[fu].nama]) add("Fungsi '"+fungsiDeklarasi[fu].nama+"' udah lu bikin, tapi nggak pernah dipanggil. Ngapain disimpen kalau nggak dipake?",fungsiDeklarasi[fu],'warning','unused-function');
        for(var an in arrayInfo) {
          var inf=arrayInfo[an], count=Object.keys(inf.writes).length, readCount=Object.keys(inf.reads).length;
          if(!inf.dynamic && count>0 && readCount>0 && readCount<count) add('Ini datanya kelebihan bree. Lu masukin '+count+' nilai, tapi yang kepake cuma '+readCount+'. Sisanya mau diapain tuh? Sesuaikan aja.',inf.decl,'warning','unused-array-data');
          else if(!inf.dynamic && count>0 && count<inf.size) add('Larik '+an+' punya '+inf.size+' slot, tapi baru '+count+' yang diisi. Sisanya masih kosong.',inf.decl,'warning','unused-array');
        }
      }
      return hasil;
    }
    function diagnostik(sumber, opsi) {
      opsi = opsi || {};
      var mode = opsi.mode || 'penuh', src = String(sumber);
      var ganda = cekTitikKomaDobel(src);
      try {
        var ast = urai(src);
        var adaMasukan = /^[ \t]*#masukan[ \t]+"[^"\n]+"/m.test(src);
        var hasil = diagnostikSemantik(ast, adaMasukan).concat(diagnostikKeamanan(ast)).concat(tipeDanPeringatan(ast,src,mode)).concat(ganda);
        if (mode === 'penuh' || mode === 'ketat') {
          var lines = src.split('\n');
          for (var li = 0; li < lines.length; li++) {
            if (/[ \t]+$/.test(lines[li]) && lines[li].trim()) hasil.push({ row: li, column: lines[li].search(/[ \t]+$/), endColumn: lines[li].length, text: 'Spasi nyangkut di ujung baris. Nggak bikin crash, tapi rapihin sekalian.', type: 'warning', category: 'style' });
            if (lines[li].length > 120) hasil.push({ row: li, column: 120, endColumn: lines[li].length, text: 'Baris ini kepanjangan. Pecah dikit biar gampang dibaca.', type: 'warning', category: 'style' });
          }
        }
        for (var tr = 0; tr < hasil.length; tr++) hasil[tr].text = pesanSantai(hasil[tr].text);
        if (mode === 'ketat') for (var q = 0; q < hasil.length; q++) if (hasil[q].type === 'warning') {
          hasil[q].type = 'error'; hasil[q].category = 'strict-warning';
          hasil[q].text = 'Mode ketat: ' + hasil[q].text + ' Rapihin dulu baru jalan.';
        }
        return hasil.sort(function(a,b){ return a.row-b.row || a.column-b.column; });
      } catch (e) {
        if (!(e instanceof Galat)) return [{ row: 0, column: 0, endColumn: 1, text: 'Plugin-nya yang ngadat, bukan kode lu. Detailnya: ' + (e && e.message ? e.message : e), type: 'error', category: 'internal' }];
        var loc = e.lokasi || {}, baris = loc.l || 1, kolom = loc.c || 0;
        if (!loc.l) { var m = /baris\s+(\d+)/i.exec(e.pesan || ''); if (m) baris = Number(m[1]); }
        var arr = src.split('\n'), panjang = (arr[Math.max(0, baris - 1)] || '').length;
        if (!loc.l) kolom = panjang;
        var akhirKolom = loc && loc.end !== undefined && loc.start !== undefined && loc.end > loc.start ? kolom + Math.max(1, loc.end - loc.start) : kolom + 1;
        var utama = { row: Math.max(0, baris - 1), column: Math.max(0, kolom), endColumn: Math.max(kolom + 1, akhirKolom), text: pesanSantai(e.pesan), type: 'error', category: 'syntax' };
        var ekstra = diagnostikSintaksTambahan(src,e.pesan,utama);
        // Kalau scanner punya diagnosis yang lebih spesifik di baris yang sama, pakai itu.
        var adaSpesifikDiBaris = ekstra.some(function(d){ return d.row <= utama.row; });
        var semua = (adaSpesifikDiBaris ? ekstra : [utama].concat(ekstra));
        // Parser dapat menyebut ';' kedua sebagai pernyataan asing. Kalau scanner sudah
        // menemukan titik koma ganda di baris yang sama, tampilkan satu diagnosis yang tepat.
        if (ganda.length) semua = semua.filter(function(d) {
          return !ganda.some(function(g) { return d.row === g.row && /pernyataan tidak dikenal.*';'|diharapkan ';'/.test(d.text); });
        });
        semua = semua.concat(ganda);
        return semua.sort(function(a,b){return a.row-b.row||a.column-b.column;});
      }
    }
    return { jalankan: jalankan, urai: urai, lex: lex, diagnostik: diagnostik, pesanSantai: pesanSantai };
  })();

  /* ============================ 3. ANTARMUKA ============================ */
  var PONY_SVG = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><path d='M20 21C7 24 1 38 5 52C7 57 12 59 16 57C13 53 14 49 17 46C20 43 22 38 22 33Z' fill='#ff2d95'/><path d='M44 21C57 24 63 38 59 52C57 57 52 59 48 57C51 53 50 49 47 46C44 43 42 38 42 33Z' fill='#ff2d95'/><path d='M12 33C7 40 7 47 9 52C12 47 14 43 17 41Z' fill='#ff8fc9'/><path d='M52 33C57 40 57 47 55 52C52 47 50 43 47 41Z' fill='#ff8fc9'/><path d='M20 25L18 9L29 19Z' fill='#ffb3da' stroke='#ff5aa8' stroke-width='1.5' stroke-linejoin='round' stroke-linecap='round'/><path d='M44 25L46 9L35 19Z' fill='#ffb3da' stroke='#ff5aa8' stroke-width='1.5' stroke-linejoin='round' stroke-linecap='round'/><path d='M20.5 21.5L19.6 14L25.5 19Z' fill='#ff2d95'/><path d='M43.5 21.5L44.4 14L38.5 19Z' fill='#ff2d95'/><ellipse cx='32' cy='38' rx='18' ry='17' fill='#ffc4e3' stroke='#ff5aa8' stroke-width='1.5' stroke-linejoin='round' stroke-linecap='round'/><path d='M32 0.5L26.5 22L37.5 22Z' fill='#ffe066' stroke='#f2b705' stroke-width='1.4' stroke-linejoin='round' stroke-linecap='round'/><path d='M29.2 11.5L34.8 13.5' fill='none' stroke='#f2b705' stroke-width='1.3' stroke-linejoin='round' stroke-linecap='round'/><path d='M27.8 17L36.2 19' fill='none' stroke='#f2b705' stroke-width='1.3' stroke-linejoin='round' stroke-linecap='round'/><path d='M15 32C16 21 29 15 43 23C36 22 31 24 28 28C25 32 20 34 15 32Z' fill='#ff2d95'/><path d='M43 23C48 27 49 32 48 37C46 32 44 29 40 27Z' fill='#ff2d95'/><path d='M20 25C24 21 29 20 33 21C28 22 24 24 22 28Z' fill='#ff8fc9'/><ellipse cx='25.5' cy='39' rx='3.5' ry='4.5' fill='#4a1d46'/><ellipse cx='38.5' cy='39' rx='3.5' ry='4.5' fill='#4a1d46'/><circle cx='27' cy='37.2' r='1.5' fill='#ffffff'/><circle cx='40' cy='37.2' r='1.5' fill='#ffffff'/><circle cx='24.5' cy='41' r='0.8' fill='#ffffff'/><circle cx='37.5' cy='41' r='0.8' fill='#ffffff'/><ellipse cx='18.5' cy='46' rx='3.4' ry='2.3' fill='#ff7fb8' opacity='0.75'/><ellipse cx='45.5' cy='46' rx='3.4' ry='2.3' fill='#ff7fb8' opacity='0.75'/><ellipse cx='32' cy='49.5' rx='6' ry='4' fill='#ffe3f1'/><ellipse cx='30' cy='48.6' rx='0.6' ry='0.9' fill='#d6247f'/><ellipse cx='34' cy='48.6' rx='0.6' ry='0.9' fill='#d6247f'/><path d='M30 51Q32 52.8 34 51' fill='none' stroke='#d6247f' stroke-width='1' stroke-linejoin='round' stroke-linecap='round'/><path d='M55 5L56.3 9L60.3 10.3L56.3 11.6L55 15.6L53.7 11.6L49.7 10.3L53.7 9Z' fill='#ffe066'/><path d='M8 6L8.9 8.6L11.5 9.5L8.9 10.4L8 13L7.1 10.4L4.5 9.5L7.1 8.6Z' fill='#ffb3da'/></svg>";
  var PONY_URI = 'data:image/svg+xml;utf8,' + encodeURIComponent(PONY_SVG);
  /* Ikon berkas dari artwork pengguna; logo plugin/header tetap PONY_URI dan icon.png asli. */
  var IKON_BERKAS = {
    un: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAACcRElEQVR42uy9d5ydV3Xu/917v/W0qRqNerVkW3LvNmAbjOmEEhlIIM5NIYWQ8ktuGklkExJSbkJyk5AA4QIhJEQiELCNDdjIMrg3uan3Or2d9ra99++P98xIsmVbLmBszjOf+Yw09Zz3vGvtVZ71LGijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjTbaaKONNtpoo4022mijjVckVPsStPHjAmutAOTGjRtt+2q00caPEdauXSvbV6GNNn4MsW7duulIt/S5z336YkC0r0obbfwYYMOGDQ7Auy6/9tSH7n/k4Vu++a1/a6UD7fS3jTZewRm/mDbyX/7Zv37twxsfPLLp7kem3nb1ry4XQrRTgjbaeCXn+0LkUf5ffvy/fu/2r361uuvBR+yH13z4mielBG200cYrNN+vfPbfvvMv99x0k733tm/Zv/rtv/5M2/ifCqd9CV5BQS9WXMd14rq117F+83oxa2jWSRe7rui7wq5nPWtOX2Ovu/46ruM6KxAvq3bZ2g0bnGuuvDI75XVrl/7Z77x93fzGwfOGMq2bu7LD3/jUl/7QWisQmPad0sbL3tDtWis3XL7BsZdbx66xymJf9Mq2RGLXWjnzN9Za+YP4Oy8CZvL99/zaJ9503xOHD37/K3fYv/3kF+P/+fJt9tfe+StrANasaZ/+T7lw7UvwMjjZWCuvW3OdYAjB7WghTnwyv3XOWwtr5q7pXVRc1DPcHO7udXq7Ot3O7pqulTMyD4MvlPAxYK2NrbCJEiopyEJ1JB0ZH06Hx3tkz/jmePPojUduHN44vLF2QgdkreAaJMB166+z13P9S3aqrl27Vn7sT//UaGN47/Xrf/lX3nnZ32f7Dnj/8t1Hkg9cdYb3+Ndv+ewffvr6X1i3Zp26Zv01un03tR3Ay+KEX79mvZw1NEtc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',
    unh: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAACeRklEQVR42uz9d5xd13XeD3/33qfdPn0GwKA3EiAJkmAnJZASKUuWZFuyQMmOHTtusWI5Tj4pzms7JunEJXH8s+Mkbonj2HIL4ciSrG5LLBK7KJAgCRK9zmD6zO2n7b3fP86dAUACJEBSokjdB58LTMHcNmc9e5VnrQVddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddNFFF1100UUXXXTRRRdddPGWhOq+BV18p8BaKwD5wAMP2O670UUX30G46667ZPdd6KKL70Dce++9i55u8U/+5I9uAET3Xemii+8A3HfffQ7AB3f8yCXfeOLp3V/43Bf/rBMOdMPfLrp4C0f8YtHIf/pHf/Mdux948tRTjzxde/+7/tkGIUQ3JOiii7dyvC9E5uX/p1//vz9//yc+UT/05NP2Z3f+7J0vCgm66KKLt2i8X/7jP/v7P3j0s5+1j335i/Y//6vf/J9d438pnO5b8NZye+Fucdddd7N37y4xNTUo4NYL+smhISzsYsuWnfaee+4G7rYg3lTlsrvuu8+587bb0o3vvGvdr/7r77l3tHVy+1SqdftQOv7pP/yLX7DWCgSme5108aY39LvusnLHjvucHTuss3OnVZnxv84QkuxxOo9xl5XflMd5HZ7pYrz/4Y/99nsef2785Nf+5kH7//3ex6NP/vWX7cc+8NGdADt3dk//l7xx3bfgTXG2yZ077xZTU4j770cLce6Tedmy9+V71/3UQD5Y3x+1xvq83PJez+nrS9NqyVrtCaxvhfQBrDWRsMQIGTtOsR5H0/NxNDnvBgPzzfmnZ+dP/cX09PQDjXPSj7XizjuRALt23W3hnjfsVL3rrrvkf/wP/8FoY/jIPbt++qMfuPm/psdOeH/wlafjH779cu/ZT33hj3/hj+75iXt33qvu3HWn7l5LXQJ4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',
    vie: 'data:image/png;base64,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ZHYX4RcGjlVddbhVTUEiogJB2ZUfFEgj8yBaPhkAAHTWOg0AsxD1mlM3k/oPtTYCN+YGlG15WyvqzMbo/2htNDw8ffhnCm1kHkTLIwAIZn7hnjj+xLQHb9yT5GV7/ddSU17qBAC0eqGMxhTh/eH+1pQBM7v+IrLRUwN7B95g+k/LMgP4Re4XPgBEGu0JTKCQZKm0QiEiMhVPPbtYwUsH1Xz1ha+2rAwQCKbs1Dam/7RsA0BjO6Wx6tg/V21VTILDUagGEsh4NB4dC489BGBR0uVGGTBpJxe0DFCo+sb3RqPRyqHKoUeZ/tOyDQADxQGrg2o2P7P558erx3/am+r1VTWazy8/FLWeoMcbjUbvuf352w9ov3qLkS7PrhQUvvb4eDQ+uWBlQD39r7rqrjv33HmY6T8t2wAAAEOFIaiqHIgO/Ke3wrf+35r0mhSAuL718ntfJ6pWIG5tem3qQPnA4z944wdDW/u3eiguTqPM3DKg7MqljJdRAFah2syjcQupHJ/V0X+tB7P5H/+cv1nM1z0XHnOPf6kEgLPeClxAwUFgCiiceODKB77g4H7Q7XffZsSgbMuAwkKgs62dM+W+1xl0elPxlB4sH/yn7a9u/68/eutH4X2H7pPFnIXV2PJ72k5v88X/QwCeJ17i5iCFIpDAH6uNha9OvrrjbKX/AvF98SXJ+1GoeOJhvoO6nvMEgO+JJ/VbxEvu19Sq9XzxG41IDADzCQKDGDR37rnzMIA/fPqGp/9odXp1wRf/P7T77V5gAggETh0iFyF0oR2NRocPVQ795S3P3LK78cVb7CmY+VLeKlS2n9q+o9fvfSPrZ9dGLnLz3u5rznco5aX8t6tvP/qVfV85crZ6/6u2OlF11VChsVXrJYhjM12d5syPfSKeCKEYd+qyTp3DEtx3T6G26qp+6MKJpXLMco6dQMEgGnvd+Ts+u+OKrqDrUk+8j6/yV503EU8cVNFXR2ojB774zBf3A4D2q4ci3Nmef/3Exie6Pt3z6eyIN6JikwUA9VTX2DXyzPgzJ2/fe3u53mq86O/rb675m8ytHbf2NPMcZZSxZ3zPyJ/t/bPamf7N6597fW2ggV9GeUnX1Tumdox/69lvVTjCkNDW/q3emQQLHdRz4vbYYq9RSLQsM4DTZQN4BTJ8YljyyGMYw8ivzetQcUjPtZFxhcoQhmQIQzqEoUTntfG3QxjSs5zRyCAGE72XuX8z389oIc7h2dQ47gIKy2LnYCIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIjpH/X8zLone0ewzWwAAAABJRU5ErkJggg=='
  };

  var CONTOH = [
    '# Halo dari Unicorn',
    'program "Halo":',
    '    :fungsi dobel(n):',
    '        :kembalikan: n * 2;',
    '    :tutup:',
    '    :fungsi fakt(n):',
    '        :jika n kurang dari 2:',
    '            :kembalikan: 1;',
    '        :tutup:',
    '        :kembalikan: n * fakt(n - 1);',
    '    :tutup:',
    '    :cetak: "Halo, Unicorn!";',
    '    buat i = 1;',
    '    :selama i kurang dari 6:',
    '        :cetak: "fakt(" + i + ") = " + fakt(i);',
    '        ubah i = i + 1;',
    '    :tutup:',
    '    :jika dobel(21) sama dengan 42:',
    '        :cetak: "dobel(21) = 42, mantap!";',
    '    :lainnya:',
    '        :cetak: "hmm";',
    '    :tutup:',
    ':selesai',
    ':akhir',
    ''
  ].join('\n');

  var CSS = [
    /* warna syntax: pink tua, pink muda, kuning, hijau (dominan pink) */
    '.ace_editor .ace_uc_pinktua{color:#ff2d95!important;font-weight:700}',
    '.ace_editor .ace_uc_pinkmuda{color:#ff9ed2!important}',
    '.ace_editor .ace_uc_banding{color:#ffb3de!important;font-style:italic}',
    '.ace_editor .ace_uc_konfig{color:#ff6bb5!important}',
    '.ace_editor .ace_uc_ident{color:#ffc9e6!important}',
    '.ace_editor .ace_uc_kuning{color:#ffe066!important}',
    '.ace_editor .ace_uc_hijau{color:#8affc1!important}',
    '.ace_editor .ace_uc_meta{color:#b98cff!important;font-weight:700}',
    '.ace_editor .ace_uc_komen{color:#c58ab4!important;font-style:italic}',
    '.ace_editor:not(.ace_dark) .ace_uc_pinktua{color:#d4006e!important}',
    '.ace_editor:not(.ace_dark) .ace_uc_pinkmuda{color:#e0529c!important}',
    '.ace_editor:not(.ace_dark) .ace_uc_banding{color:#e0529c!important}',
    '.ace_editor:not(.ace_dark) .ace_uc_konfig{color:#c2185b!important}',
    '.ace_editor:not(.ace_dark) .ace_uc_ident{color:#b0407e!important}',
    '.ace_editor:not(.ace_dark) .ace_uc_kuning{color:#b8860b!important}',
    '.ace_editor:not(.ace_dark) .ace_uc_hijau{color:#12874f!important}',
    '.ace_editor:not(.ace_dark) .ace_uc_meta{color:#8050c8!important;font-weight:700}',
    '.ace_editor:not(.ace_dark) .ace_uc_komen{color:#9a6a8c!important}',
    /* Ikon per ekstensi: masing-masing memakai artwork yang dikirim pengguna. */
    '.uc-file-icon{background-image:none!important;-webkit-mask:none!important;mask:none!important}',
    '.uc-file-icon::before{content:""!important;display:inline-block!important;width:1.55em!important;height:1.55em!important;',
    'background-position:center!important;background-size:contain!important;background-repeat:no-repeat!important;',
    '-webkit-mask:none!important;mask:none!important;color:transparent!important;font-size:inherit;vertical-align:middle;filter:none!important}',
    '.uc-file-un::before{background-image:url("' + IKON_BERKAS.un + '")!important}',
    '.uc-file-unh::before{background-image:url("' + IKON_BERKAS.unh + '")!important}',
    '.uc-file-vie::before{background-image:url("' + IKON_BERKAS.vie + '")!important}',
    /* Floating Run button: reset Acode/WebView inherited button styles explicitly. */
    '.uc-fab{position:fixed!important;inset:auto max(16px,env(safe-area-inset-right,16px)) calc(env(safe-area-inset-bottom,0px) + var(--uc-keyboard-inset,0px) + 18px) auto!important;z-index:2147482000!important;display:none;align-items:center;justify-content:center;box-sizing:border-box!important;width:58px!important;height:58px!important;min-width:58px!important;min-height:58px!important;max-width:58px!important;max-height:58px!important;margin:0!important;padding:0!important;border:1px solid rgba(255,255,255,.20)!important;border-radius:50%!important;background:linear-gradient(145deg,#ff43a5 0%,#e51b91 100%)!important;color:#fff!important;box-shadow:0 8px 24px rgba(229,27,145,.38),0 2px 7px rgba(0,0,0,.24)!important;appearance:none!important;-webkit-appearance:none!important;outline:0!important;opacity:1!important;visibility:visible!important;overflow:hidden!important;cursor:pointer!important;touch-action:manipulation!important;user-select:none!important;-webkit-tap-highlight-color:transparent!important;line-height:1!important;font-size:0!important;flex:none!important;transform:none!important}',
    '.uc-fab:active{transform:scale(.94)!important;filter:brightness(1.08)!important}',
    '.uc-fab svg{display:block!important;width:25px!important;height:25px!important;min-width:25px!important;min-height:25px!important;max-width:25px!important;max-height:25px!important;margin:0!important;padding:0!important;overflow:visible!important;fill:none!important;stroke:none!important}',
    '.uc-fab svg path{fill:#fff!important;stroke:none!important}',
    '.uc-fab[hidden]{display:none!important}',
    '.ace_marker-layer .uc-error-marker{position:absolute;z-index:5;background:rgba(255,69,111,.10);text-decoration-line:underline;text-decoration-style:wavy;text-decoration-color:#ff456f;text-decoration-thickness:2px;border-bottom:2px dashed rgba(255,69,111,.85);box-sizing:border-box}',
    '.ace_marker-layer .uc-warning-marker{position:absolute;z-index:4;background:rgba(243,200,75,.08);text-decoration:underline wavy #f3c84b 2px;border-bottom:1px dashed rgba(243,200,75,.75);box-sizing:border-box}',
    '.ace_gutter-cell.ace_error{background-image:none!important;background-color:rgba(255,69,111,.12)!important;border-left:3px solid #ff456f}',
    '.ace_gutter-cell.ace_error:after{content:"!";color:#ff456f;font-weight:900;position:absolute;right:4px}',
    '.ace_gutter-cell.ace_warning{background-color:rgba(243,200,75,.12)!important;border-left:3px solid #f3c84b}',
    '.ace_gutter-cell.ace_warning:after{content:"!";color:#f3c84b;font-weight:900;position:absolute;right:4px}',
    '.cm-editor .cm-content{caret-color:#ff5aa8}',
    '.cm-editor .cm-line{color:#ffc9e6}',
    '.cm-editor .cm-lintRange-error{text-decoration:underline wavy #ff456f 2px;background:rgba(255,69,111,.09)}',
    '.cm-editor .cm-lintRange-warning{text-decoration:underline wavy #f3c84b 2px;background:rgba(243,200,75,.10)}',
    '.cm-editor .cm-lint-marker-warning{color:#f3c84b}',
    '.cm-editor .cm-lint-marker-error{color:#ff456f}',
    '.cm-editor .cm-gutterElement.cm-activeLineGutter{color:#ff9ed2}',
    '.cm-editor .cm-tooltip-lint{background:#29152f!important;color:#ffd1ea!important;border:1px solid #ff5aa8!important}',
    '.cm-editor .cm-tooltip-lint button{color:#ffd1ea}',
    /* compiler surface: ringkas, file-first, action dock di bawah */
    '.uc-overlay{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;background:#190f20;color:#f4e8f2;font-family:system-ui,-apple-system,sans-serif}',
    '.uc-bar{flex:0 0 auto;display:flex;align-items:center;min-height:42px;padding:calc(env(safe-area-inset-top,0px) + 4px) 16px 5px;background:#1c1420;border-bottom:1px solid rgba(255,255,255,.06);color:#fff;box-shadow:none}',
    '.uc-file-title{font-size:14px;font-weight:600;letter-spacing:.1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.uc-settings{flex:0 0 auto;margin:10px 12px 0;padding:13px 14px;border:1px solid rgba(255,255,255,.09);border-radius:14px;background:#241a2a;color:#f6eaf2}',
    '.uc-settings[hidden]{display:none!important}.uc-settings label{display:block;font-size:12px;font-weight:650;color:#d9bad0;margin-bottom:7px}',
    '.uc-settings select{width:100%;height:42px;border-radius:9px;border:1px solid #59415c;background:#19121f;color:#fff;padding:0 11px;font-size:14px}',
    '.uc-settings p{font-size:12px;line-height:1.5;color:#bcaabd;margin:8px 0 0}',
    '.uc-stdin{flex:0 0 auto;display:none;margin:10px 12px 0;padding:10px;border-radius:12px;background:#241a2a;border:1px solid rgba(255,255,255,.08)}',
    '.uc-stdin label{display:block;font-size:12px;color:#e6b4d2;margin-bottom:5px}',
    '.uc-stdin textarea{width:100%;box-sizing:border-box;border-radius:8px;border:1px solid #63445f;background:#17101c;color:#fff;font-family:monospace;font-size:13px;padding:8px}',
    '.uc-out{flex:1;min-height:0;margin:0;padding:19px 17px 22px;overflow:auto;white-space:normal;word-break:break-word;overscroll-behavior:contain}',
    '.uc-output-block{margin:2px 0 14px;padding:0 0 13px;border-radius:0;background:transparent;border:0;border-bottom:1px solid rgba(255,255,255,.07)}',
    '.uc-output-block pre{margin:0;color:#f4d9eb;white-space:pre-wrap;word-break:break-word;font:14px/1.65 ui-monospace,SFMono-Regular,Consolas,monospace;user-select:text}',
    '.uc-report{margin:0 0 16px;padding:10px 0 0;border-radius:0;background:transparent;border:0;border-top:1px solid rgba(255,74,119,.25)}',
    '.uc-report-warning{background:transparent;border-color:rgba(243,200,75,.32)}',
    '.uc-report-fatal{background:transparent;border-color:rgba(255,74,119,.55)}',
    '.uc-report-fatal .uc-report-summary{color:#ff9ab5;font-weight:650}',
    '.uc-report-head{display:flex;align-items:center;gap:8px;margin-bottom:7px;font-size:10px;font-weight:800;letter-spacing:.2px;color:#ff7298}',
    '.uc-report-warning .uc-report-head{color:#f3c84b}',
    '.uc-report-summary{font-size:13px;line-height:1.5;color:#e8d7e4;margin:0 0 8px}',
    '.uc-issue{padding:9px 0;border-top:1px solid rgba(255,255,255,.045)}.uc-issue:first-child{border-top:0;padding-top:2px}',
    '.uc-issue-title{font-size:11px;font-weight:800;letter-spacing:.25px;color:#ff7897;margin-bottom:4px}',
    '.uc-issue-warning .uc-issue-title{color:#f3c84b}',
    '.uc-issue-text{font-size:13px;line-height:1.52;color:#f0dce8}',
    '.uc-issue-warning .uc-issue-text{color:#f0e2bd}',
    '.uc-go-error{display:inline-flex;align-items:center;gap:5px;margin-top:7px;padding:4px 0;border:0;border-radius:0;background:transparent;color:#ff9ab5;font-size:11px;font-weight:650;opacity:.9}',
    '.uc-issue-warning .uc-go-error{border-color:transparent;background:transparent;color:#f3d67a}',
    '.uc-go-error svg{width:13px;height:13px;stroke:currentColor;fill:none;stroke-width:2}.uc-go-error:active{opacity:.65}',
    '.uc-info{padding:8px 10px;margin:6px 0;border-left:2px solid #f3c84b;background:rgba(243,200,75,.07);color:#f0d58b;font-size:12px;line-height:1.45}',
    '.uc-status{flex:0 0 auto;padding:7px 13px calc(env(safe-area-inset-bottom,0px) + 7px);border-top:1px solid rgba(255,255,255,.07);background:#1d1422;color:#b9a6b8;font-size:11px;letter-spacing:.2px}',
    '.uc-status.is-error{color:#ff8da8}.uc-status.is-warning{color:#f3d276}.uc-status.is-ok{color:#88d5a9}',
    '.uc-dock{flex:0 0 auto;display:flex;align-items:center;justify-content:center;gap:11px;padding:10px 12px 9px;background:#17111b;border-top:1px solid rgba(255,255,255,.07);padding-bottom:calc(env(safe-area-inset-bottom,0px) + 9px)}',
    '.uc-dock button{width:43px;height:43px;flex:0 0 43px;border:1px solid rgba(255,255,255,.08);border-radius:12px;background:#251b2a;color:#e7d5e4;display:flex;align-items:center;justify-content:center;padding:0}',
    '.uc-dock button:active{transform:scale(.96);background:#493047}.uc-dock button svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.uc-dock button[data-a="ulang"]{width:48px;height:48px;flex-basis:48px;border:0;border-radius:15px;background:#ed3196;color:#fff;box-shadow:0 5px 16px rgba(237,49,150,.24)}',
    '.uc-dock button[data-a="ulang"] svg{width:22px;height:22px;fill:currentColor;stroke:none}',
    '.uc-dock button[data-a="tutup"]{margin-left:5px;background:transparent;border-color:rgba(255,255,255,.12)}',
    '.uc-overlay[hidden]{display:none!important}',
    '@media(max-width:380px){.uc-dock{gap:7px;padding-left:8px;padding-right:8px}.uc-dock button{width:40px;height:40px;flex-basis:40px}.uc-dock button[data-a="ulang"]{width:45px;height:45px;flex-basis:45px}.uc-out{padding:10px}}'
  ].join('');

  /* ---------- util ---------- */
  function aktif() { return window.editorManager ? window.editorManager.activeFile : null; }
  function ekstensi(f) {
    var n = (f && (f.filename || f.name)) || '';
    var m = /\.([^.\/]+)$/.exec(n);
    return m ? m[1].toLowerCase() : '';
  }
  function bisaJalan(f) { return !!f && EXT_JALAN.indexOf(ekstensi(f)) >= 0; }
  function kabar(p) { try { if (window.toast) window.toast(p, 3000); } catch (e) {} }
  function bukaTautan(url) {
    try { if (window.system && window.system.openInBrowser) { window.system.openInBrowser(url); return; } } catch (e) {}
    try { window.open(url, '_system'); } catch (e2) {}
  }
  function salin(teks) {
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(teks); return; } } catch (e) {}
    var t = document.createElement('textarea');
    t.value = teks; document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch (e2) {}
    document.body.removeChild(t);
  }
  function gabungPath(uri, rel) {
    var dir = uri.substring(0, uri.lastIndexOf('/') + 1);
    var parts = (dir + rel).split('/'), out = [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i] === '..') { if (out.length > 1) out.pop(); }
      else if (parts[i] !== '.') out.push(parts[i]);
    }
    return out.join('/');
  }

  /* ---------- #masukan modul standar dan berkas ---------- */
  var MODUL_STANDAR = {
    'standar.teks': 1,
    'standar.mengambang': 1
  };
  async function kumpulkan(uri, sumber, kunjung, daftar, catatan, dalam) {
    var re = /^[ \t]*#masukan[ \t]+(?:"([^"\n]+)"|<([A-Za-z0-9_.-]+)>)/gm, m, rel = [];
    while ((m = re.exec(sumber))) {
      if (m[2]) {
        if (!MODUL_STANDAR[m[2]]) catatan.push('modul standar <' + m[2] + '> belum tersedia');
        // standar.teks dan standar.mengambang disediakan langsung oleh runtime.
      } else rel.push(m[1]);
    }
    for (var i = 0; i < rel.length; i++) {
      if (!uri) { catatan.push('#masukan "' + rel[i] + '" dilewati (berkas belum disimpan)'); continue; }
      var target = gabungPath(uri, rel[i]);
      if (kunjung[target] || dalam > 8) continue;
      kunjung[target] = 1;
      try {
        var teks = await bacaTeksFs(target);
        await kumpulkan(target, teks, kunjung, daftar, catatan, dalam + 1);
        daftar.push(teks);
      } catch (e) {
        catatan.push('#masukan "' + rel[i] + '" dilewati (tidak terbaca)');
      }
    }
  }

  /* ---------- konsol & navigasi ---------- */
  var konsol = null;
  var STACK_KONSOL = 'com.rasya.unicorn.console';
  var STACK_PENGATURAN = 'com.rasya.unicorn.compiler-settings';
  var MODE_KOMPILER = 'penuh';
  var MODE_BACKEND = 'native';
  var NAMA_BACKEND = { native: 'Mesin VieUnicorn penuh (ARM64)', mini: 'Mode mini (fitur terbatas)' };
  var INFO_BACKEND = {
    native: 'Mesin VieUnicorn ARM64 dan 441 modul pustaka sudah ikut di plugin. Setelah terpasang, semuanya bisa dipakai offline. Hasil muncul di sini, tanpa buka tab Terminal.',
    mini: 'Mode mini cuma mendukung sebagian bahasa. Pustaka jaringan, HTML, Linux, dan fitur lengkap belum tersedia di sini.'
  };
  var VIE_RUNTIME_COMMIT = '1bca92fe64ff06087b3db13b634b785c75bd457a';
  var VIE_RUNTIME_MANIFEST_SHA256 = 'af53c3ab6db75331bf5bc77f1f6a548dcfa475616491846e76e9b10bc15f7f32';
  var VIE_COMPILER_SHA256 = 'de2e522ae8ca204d3a02dd408b01e3cb883cbbc1f9fe62a5b324275fde6473b3';
  var VIE_COMPILER_SOURCE_SHA256 = '1000229ea35236c36c8a2ca55e3559b831871d22c2533c0726fd79d7456bda4f';
  var NAMA_MODE = { penuh: 'Pemeriksaan penuh', menengah: 'Menengah', ketat: 'Kontrol ketat' };
  var DESKRIPSI_MODE = {
    penuh: 'Pemeriksaan menyeluruh: sintaks, semantik, bug umum, overflow, ukuran dan indeks larik. Peringatan ringan tetap tampil.',
    menengah: 'Pemeriksaan inti dan keamanan tetap aktif. Bug serta risiko memory-safety tetap wajib menghentikan program.',
    ketat: 'Semua pemeriksaan aktif. Peringatan juga dinaikkan jadi error, jadi program harus bersih dulu.'
  };
  function bacaBackend() {
    var value = null;
    try {
      var st = acode.require('settings'), cfg = st.get('com.rasya.unicorn');
      value = cfg && cfg.backend;
      if (value !== 'native' && value !== 'mini') value = st.get('com.rasya.unicorn.backend');
    } catch (e) {}
    if (value !== 'native' && value !== 'mini') {
      try { if (window.localStorage) value = localStorage.getItem('unicorn.backend'); } catch (e2) {}
    }
    MODE_BACKEND = value === 'mini' ? 'mini' : 'native';
    return MODE_BACKEND;
  }
  function simpanBackend(value) {
    if (value !== 'native' && value !== 'mini') return;
    MODE_BACKEND = value;
    try { if (window.localStorage) localStorage.setItem('unicorn.backend', value); } catch (e0) {}
    try {
      var st = acode.require('settings'), cfg = st.get('com.rasya.unicorn') || {};
      cfg.backend = value;
      st.update({ 'com.rasya.unicorn': cfg }, false);
    } catch (e1) {}
    if (konsol) {
      if (konsol.backend) konsol.backend.value = value;
      if (konsol.backendInfo) konsol.backendInfo.textContent = INFO_BACKEND[value];
      if (konsol.mode) konsol.mode.disabled = value === 'native';
      if (value === 'mini' && konsol.proses) hentikanNative(konsol);
    }
    segarkanDiagnostikCompiler();
    kabar('Mesin eksekusi: ' + NAMA_BACKEND[value]);
  }

  function bacaModeCompiler() {
    var tersimpan = null;
    try {
      var st = acode.require('settings'), cfg = st.get('com.rasya.unicorn');
      tersimpan = cfg && cfg.compilerMode;
      if (!NAMA_MODE[tersimpan]) tersimpan = st.get('com.rasya.unicorn.compilerMode');
    } catch (e) {}
    if (!NAMA_MODE[tersimpan]) {
      try { if (window.localStorage) tersimpan = localStorage.getItem('unicorn.compilerMode'); } catch (e2) {}
    }
    MODE_KOMPILER = NAMA_MODE[tersimpan] ? tersimpan : 'penuh';
    return MODE_KOMPILER;
  }
  function segarkanDiagnostikCompiler() {
    var em = window.editorManager;
    if (!em) return;
    if (bacaBackend() === 'native') {
      if (em.isCodeMirror === true) {
        var af = em.activeFile;
        if (af && af.session) terapkanDiagnostik(af.session, []);
      } else {
        var fs = em.files || [];
        for (var z = 0; z < fs.length; z++) if (fs[z] && fs[z].session) terapkanDiagnostik(fs[z].session, []);
      }
      return;
    }
    if (em.isCodeMirror === true) {
      var aktifFile = em.activeFile, view = em.editor;
      if (aktifFile && aktifFile.session && view) terapkanDiagnostik(aktifFile.session, Unicorn.diagnostik(view.state.doc.toString(), { mode: MODE_KOMPILER }));
      return;
    }
    var files = em.files || [];
    for (var i = 0; i < files.length; i++) if (files[i] && files[i].session && files[i].session.getValue)
      terapkanDiagnostik(files[i].session, Unicorn.diagnostik(files[i].session.getValue(), { mode: MODE_KOMPILER }));
  }
  function simpanModeCompiler(v) {
    if (!NAMA_MODE[v]) return;
    MODE_KOMPILER = v;
    try { if (window.localStorage) localStorage.setItem('unicorn.compilerMode', v); } catch (e0) {}
    try {
      var st = acode.require('settings'), cfg = st.get('com.rasya.unicorn') || {};
      cfg.compilerMode = v;
      st.update({ 'com.rasya.unicorn': cfg }, false);
    } catch (e) {}
    if (konsol && konsol.modeInfo) {
      konsol.modeInfo.textContent = DESKRIPSI_MODE[v] + ' Bug kritis dan memory-safety tidak pernah dilewatkan.';
    }
    segarkanDiagnostikCompiler();
    kabar('Profil compiler: ' + NAMA_MODE[v]);
  }
  function svgIkon(n) {
    var paths = {
      play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
      stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
      copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
      trash: '<path d="M3 6h18M8 6V4h8v2m-11 0 1 14h10l1-14M10 10v6m4-6v6"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8z"/>',
      jump: '<path d="M5 12h14M13 6l6 6-6 6"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (paths[n] || '') + '</svg>';
  }
  function daftarBack(id, aksi) {
    try {
      var stack = acode.require('actionStack');
      if (stack.get && stack.get(id)) stack.remove(id);
      stack.push({ id: id, action: aksi });
      return true;
    } catch (e) { return false; }
  }
  function hapusBack(id) { try { acode.require('actionStack').remove(id); } catch (e) {} }
  function tutupPengaturan(k, dariBack) {
    if (!k || !k.settings || k.settings.hidden) return;
    k.settings.hidden = true;
    if (!dariBack) hapusBack(STACK_PENGATURAN);
  }
  function sembunyikanKonsol(k, dariBack) {
    if (!k || !k.el) return;
    tutupPengaturan(k, false);
    k.el.hidden = true;
    k.terbuka = false;
    if (!dariBack) hapusBack(STACK_KONSOL);
  }
  function togglePengaturan(k) {
    if (!k || !k.settings) return;
    if (!k.settings.hidden) { tutupPengaturan(k, false); return; }
    k.settings.hidden = false;
    k.mode.value = bacaModeCompiler();
    k.backend.value = bacaBackend();
    k.backendInfo.textContent = INFO_BACKEND[MODE_BACKEND];
    k.mode.disabled = MODE_BACKEND === 'native';
    k.modeInfo.textContent = DESKRIPSI_MODE[MODE_KOMPILER] + ' Profil ini hanya berlaku untuk runtime mini.';
    daftarBack(STACK_PENGATURAN, function () { tutupPengaturan(k, true); });
  }
  function tombolAksi(nama, judul, ikon) {
    return '<button type="button" data-a="' + nama + '" title="' + judul + '" aria-label="' + judul + '">' + svgIkon(ikon) + '</button>';
  }
  function buatKonsol() {
    var el = document.createElement('div');
    el.className = 'uc-overlay';
    el.innerHTML =
      '<header class="uc-bar"><div class="uc-file-title"></div></header>' +
      '<section class="uc-settings" hidden><label for="uc-backend">Mesin eksekusi</label>' +
      '<select class="uc-backend" id="uc-backend"><option value="native">Mesin asli VieUnicorn (ARM64)</option><option value="mini">Mode mini (fitur terbatas)</option></select>' +
      '<p class="uc-backend-info"></p><label for="uc-compiler-mode">Pemeriksaan kode mode mini</label>' +
      '<select class="uc-compiler-mode" id="uc-compiler-mode"><option value="penuh">Kontrol penuh</option><option value="menengah">Menengah</option><option value="ketat">Kontrol ketat</option></select>' +
      '<p class="uc-mode-info"></p><p>Pengaturan cek kode ini cuma berlaku di mode mini. Mode penuh memakai pemeriksaan mesin VieUnicorn.</p></section>' +
      '<div class="uc-stdin"><label>Masukan buat bacabyte()</label><textarea rows="2" placeholder="Tulis masukan di sini..."></textarea></div>' +
      '<main class="uc-out" aria-live="polite"></main><div class="uc-status">Belum ada hasil</div>' +
      '<footer class="uc-dock">' + tombolAksi('ulang','Jalankan','play') + tombolAksi('salin','Salin hasil','copy') + tombolAksi('hapus','Bersihkan hasil','trash') + tombolAksi('pengaturan','Pengaturan mesin VieUnicorn','gear') + tombolAksi('tutup','Kembali ke editor','close') + '</footer>';
    var k = {
      el: el, nama: el.querySelector('.uc-file-title'), settings: el.querySelector('.uc-settings'), mode: el.querySelector('.uc-compiler-mode'),
      modeInfo: el.querySelector('.uc-mode-info'), backend: el.querySelector('.uc-backend'), backendInfo: el.querySelector('.uc-backend-info'),
      stdinBox: el.querySelector('.uc-stdin'), stdin: el.querySelector('textarea'),
      out: el.querySelector('.uc-out'), status: el.querySelector('.uc-status'), file: null, hasil: '', lokasi: null, terbuka: false, locating: false,
      proses: null, nativePre: null, nativeWork: null, nativeStopRequested: false
    };
    k.mode.addEventListener('change', function () { simpanModeCompiler(k.mode.value); });
    k.backend.addEventListener('change', function () { simpanBackend(k.backend.value); });
    el.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-a]') : null;
      if (!b) return;
      e.preventDefault(); e.stopPropagation();
      var a = b.getAttribute('data-a');
      if (a === 'tutup') sembunyikanKonsol(k, false);
      else if (a === 'ulang') { if (k.proses) hentikanNative(k); else eksekusi(k); }
      else if (a === 'hapus') { if (k.proses) hentikanNative(k); k.out.textContent = ''; k.nativePre = null; k.status.textContent = 'Hasil dibersihkan'; k.status.className = 'uc-status'; k.hasil = ''; k.lokasi = null; }
      else if (a === 'salin') { salin(k.hasil || k.out.innerText || ''); kabar('Hasil kesalin.'); }
      else if (a === 'lokasi') lompatKeLokasi(k, b.getAttribute('data-row'), b.getAttribute('data-col'));
      else if (a === 'pengaturan') togglePengaturan(k);
    });
    k.mode.value = bacaModeCompiler();
    k.backend.value = bacaBackend();
    k.backendInfo.textContent = INFO_BACKEND[MODE_BACKEND];
    k.mode.disabled = MODE_BACKEND === 'native';
    k.modeInfo.textContent = DESKRIPSI_MODE[MODE_KOMPILER];
    return k;
  }
  function buatTeksKeluaran(k, text) {
    if (!text) return;
    var box = document.createElement('section'); box.className = 'uc-output-block';
    var pre = document.createElement('pre'); pre.textContent = text; box.appendChild(pre); k.out.appendChild(box);
  }
  function buatLaporan(k, daftar, fatal) {
    if (!daftar || !daftar.length) return;
    var wrap = document.createElement('section'); wrap.className = 'uc-report' + (fatal ? ' uc-report-fatal' : '');
    var head = document.createElement('div'); head.className = 'uc-report-head'; head.textContent = fatal ? 'GAGAL TOTAL' : 'KODE DITOLAK'; wrap.appendChild(head);
    var summary = document.createElement('p'); summary.className = 'uc-report-summary';
    summary.textContent = fatal ? 'Mesin VieUnicorn lagi nggak bisa jalan, jir. Ada bug kritis atau masalah keamanan memori di ' + daftar.map(function(d){return 'baris (' + (d.row + 1) + ')';}).filter(function(v,i,a){return a.indexOf(v)===i;}).join(', ') + '. Rapihin kocak.' : daftar.length > 1 ? 'Ada ' + daftar.length + ' masalah. Beresin yang merah satu-satu, jangan asal lanjut.' : 'Kode lu belum lolos. Cek bagian yang merah dulu, jir.';
    wrap.appendChild(summary);
    for (var i = 0; i < daftar.length; i++) buatIssue(wrap, daftar[i], i, false);
    k.out.appendChild(wrap);
  }
  function buatPeringatan(k, daftar) {
    if (!daftar || !daftar.length) return;
    var wrap = document.createElement('section'); wrap.className = 'uc-report uc-report-warning';
    var head = document.createElement('div'); head.className = 'uc-report-head'; head.textContent = 'CATATAN'; wrap.appendChild(head);
    var summary = document.createElement('p'); summary.className = 'uc-report-summary'; summary.textContent = 'Ada ' + daftar.length + ' catatan kuning. Kode masih bisa jalan, tapi jangan cuekin.'; wrap.appendChild(summary);
    for (var i = 0; i < daftar.length; i++) buatIssue(wrap, daftar[i], i, true);
    k.out.appendChild(wrap);
  }
  function buatIssue(parent, d, index, warning) {
    var row = document.createElement('div'); row.className = 'uc-issue' + (warning ? ' uc-issue-warning' : '');
    var title = document.createElement('div'); title.className = 'uc-issue-title'; title.textContent = (warning ? 'CATATAN' : 'GAGAL') + ' · BARIS ' + (d.row + 1); row.appendChild(title);
    var text = document.createElement('div'); text.className = 'uc-issue-text'; text.textContent = d.text; row.appendChild(text);
    var go = document.createElement('button'); go.type='button'; go.className='uc-go-error'; go.setAttribute('data-a','lokasi'); go.setAttribute('data-row',d.row); go.setAttribute('data-col',d.column || 0); go.innerHTML = 'Ke baris ' + (d.row + 1) + ' ' + svgIkon('jump'); row.appendChild(go);
    parent.appendChild(row);
  }
  function setStatus(k, text, type) {
    k.status.textContent = text;
    k.status.className = 'uc-status' + (type ? ' is-' + type : '');
  }
  async function eksekusiMini(k) {
    var f = k.file;
    if (!f || !f.session) return;
    var sumber = f.session.getValue();
    k.nama.textContent = f.filename || f.name || 'Berkas baru';
    k.stdinBox.style.display = /bacabyte/.test(sumber) ? 'block' : 'none';
    k.out.textContent = ''; k.lokasi = null;
    var temuan = Unicorn.diagnostik(sumber, { mode: bacaModeCompiler() });
    terapkanDiagnostik(f.session, temuan);
    var blocker = temuan.filter(function (d) { return d.type === 'error' || d.category === 'bug' || d.category === 'memory-safety' || d.category === 'internal'; });
    var warning = temuan.filter(function (d) { return d.type === 'warning'; });
    if (blocker.length) {
      var fatal = blocker.some(function(d){return d.category==='bug'||d.category==='memory-safety'||d.category==='internal';});
      buatLaporan(k, blocker, fatal);
      if (warning.length) buatPeringatan(k, warning);
      var lines = blocker.map(function(d){return 'Baris '+(d.row+1)+': '+d.text;});
      k.hasil = (fatal ? 'GAGAL TOTAL' : 'KODE DITOLAK') + '\n' + lines.join('\n') + (warning.length ? '\n\nCATATAN\n'+warning.map(function(d){return 'Baris '+(d.row+1)+': '+d.text;}).join('\n') : '');
      k.lokasi = { row:blocker[0].row, column:blocker[0].column };
      setStatus(k, 'DITAHAN · '+blocker.length+' masalah'+(warning.length?' · '+warning.length+' catatan':''), 'error');
      return;
    }
    if (warning.length) buatPeringatan(k, warning);
    setStatus(k, 'Lagi ngecek kode…');
    await new Promise(function (r) { setTimeout(r, 35); });
    var daftar = [], catatan = [];
    try { await kumpulkan(f.uri || '', sumber, {}, daftar, catatan, 0); } catch (e) { catatan.push('Berkas yang dimasukkan gagal dibaca: '+(e&&e.message||e)); }
    var masalahMasukan = catatan.filter(function (x) { return /belum tersedia|belum disimpan|tidak terbaca|gagal dibaca/.test(x); });
    if (masalahMasukan.length) {
      var imp = masalahMasukan.map(function(x,i){return {row:0,column:0,text:"Modulnya nggak ketemu, bree: "+x,type:'error',category:'import'};});
      buatLaporan(k,imp,false); k.hasil='KODE DITOLAK\n'+imp.map(function(d){return d.text;}).join('\n'); setStatus(k,'IMPOR GAGAL · '+imp.length+' masalah','error'); return;
    }
    var diagModul=[];
    for(var di=0;di<daftar.length;di++) {
      var dm=Unicorn.diagnostik(daftar[di],{mode:bacaModeCompiler()}).filter(function(d){return d.type==='error'||d.category==='bug'||d.category==='memory-safety';});
      if(dm.length) for(var dj=0;dj<dm.length;dj++) diagModul.push({row:dm[dj].row,column:dm[dj].column,text:'Modul yang lu masukin juga ada masalah: '+dm[dj].text,type:'error',category:dm[dj].category});
    }
    if(diagModul.length){buatLaporan(k,diagModul,true);k.hasil='GAGAL TOTAL\n'+diagModul.map(function(d){return 'Baris '+(d.row+1)+': '+d.text;}).join('\n');setStatus(k,'MODUL DITAHAN · '+diagModul.length+' masalah','error');return;}
    var stdin = Array.from(new TextEncoder().encode(k.stdin.value || ''));
    var h;
    try { h = Unicorn.jalankan(sumber, { sertakan: daftar, stdin: stdin, batas: 10000, modeCompiler: bacaModeCompiler() }); }
    catch (e2) { h = { keluar:'', galat:'kesalahan internal plugin: '+(e2&&e2.message||e2), info:[], ms:0 }; }
    if (h.keluar) buatTeksKeluaran(k,h.keluar);
    var info = catatan.concat(h.info || []);
    for(var q=0;q<info.length;q++){var si=document.createElement('div');si.className='uc-info';si.textContent=info[q];k.out.appendChild(si);}
    if(h.galat) {
      var d={row:(h.lokasi&&h.lokasi.l?h.lokasi.l:1)-1,column:h.lokasi&&h.lokasi.c||0,text:pesanSantai(h.galat),type:'error',category:/larik|memori|batas/i.test(h.galat)?'memory-safety':'runtime'};
      buatLaporan(k,[d],d.category==='memory-safety');
      k.lokasi={row:d.row,column:d.column};
      terapkanDiagnostik(f.session,[{row:d.row,column:d.column,endColumn:Math.max(d.column+1,h.lokasi&&h.lokasi.end||0),text:d.text,type:'error',category:d.category}]);
    } else terapkanDiagnostik(f.session,warning);
    k.hasil = (h.keluar || '') + (info.length ? ((h.keluar?'\n':'')+info.join('\n')) : '') + (h.galat ? ((h.keluar||info.length?'\n':'')+'GAGAL: '+pesanSantai(h.galat)) : '') + (warning.length ? ((h.keluar||info.length||h.galat?'\n':'')+'CATATAN\n'+warning.map(function(d){return 'Baris '+(d.row+1)+': '+d.text;}).join('\n')) : '');
    var baris = h.keluar ? h.keluar.split('\n').filter(function(x){return x.length>0;}).length : 0;
    setStatus(k,h.galat ? 'GAGAL · programnya bermasalah' : 'BERES · '+h.ms+' md · '+baris+' baris hasil'+(warning.length?' · '+warning.length+' catatan':''),h.galat?'error':warning.length?'warning':'ok');
  }
  /* ---------- VieUnicorn native backend 1.8: bundled ARM64 + Acode Executor ---------- */
  function acodeExecutor() {
    try { return window.Executor || (typeof Executor !== 'undefined' ? Executor : null); }
    catch (e) { return null; }
  }
  function shellQuote(value) { return "'" + String(value).replace(/'/g, "'\\''") + "'"; }
  function byteLength(value) { return new TextEncoder().encode(String(value == null ? '' : value)).byteLength; }
  function joinFsPath(a, b) { return String(a || '').replace(/\/+$/, '') + '/' + String(b || '').replace(/^\/+/, ''); }
  function pathFromFileUrl(value) {
    var path = String(value || '');
    if (/^file:\/\//i.test(path)) {
      try { path = decodeURIComponent(new URL(path).pathname); } catch (e) { path = path.replace(/^file:\/\//i, ''); }
    }
    return path.replace(/\/+$/, '');
  }
  function globalPath(name) {
    try { if (window[name]) return pathFromFileUrl(window[name]); } catch (e) {}
    try { if (typeof globalThis !== 'undefined' && globalThis[name]) return pathFromFileUrl(globalThis[name]); } catch (e2) {}
    try {
      if (name === 'PLUGIN_DIR' && typeof PLUGIN_DIR !== 'undefined') return pathFromFileUrl(PLUGIN_DIR);
      if (name === 'CACHE_STORAGE' && typeof CACHE_STORAGE !== 'undefined') return pathFromFileUrl(CACHE_STORAGE);
      if (name === 'DATA_STORAGE' && typeof DATA_STORAGE !== 'undefined') return pathFromFileUrl(DATA_STORAGE);
    } catch (e3) {}
    return '';
  }
  function bytesFromFile(value) {
    if (value instanceof ArrayBuffer) return new Uint8Array(value);
    if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
    if (typeof value === 'string') return new TextEncoder().encode(value);
    if (value && value.buffer instanceof ArrayBuffer) return new Uint8Array(value.buffer);
    throw new Error('Acode fsOperation tidak mengembalikan data biner yang dapat diverifikasi.');
  }
  async function sha256Hex(bytes) {
    var cryptoApi = window.crypto || (typeof crypto !== 'undefined' ? crypto : null);
    if (!cryptoApi || !cryptoApi.subtle || typeof cryptoApi.subtle.digest !== 'function') {
      throw new Error('WebCrypto SHA-256 tidak tersedia; paket offline tidak dapat diverifikasi dengan aman.');
    }
    var digest = await cryptoApi.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }
  function fsApi() {
    var api = null;
    // Acode baru menyediakan acode.fsOperation(url). Sejumlah versi juga
    // mengekspos factory yang sama lewat acode.require('fsOperation'/'fs').
    try { if (acode && typeof acode.fsOperation === 'function') api = acode.fsOperation.bind(acode); } catch (e0) {}
    if (typeof api === 'function') return { langsung: true, buka: api };
    try { if (acode && typeof acode.require === 'function') api = acode.require('fsOperation'); } catch (e1) {}
    if (typeof api !== 'function') {
      try { if (acode && typeof acode.require === 'function') api = acode.require('fs'); } catch (e2) {}
    }
    if (typeof api !== 'function') {
      throw new Error('Acode belum menyediakan akses berkas untuk VieUnicorn. Coba perbarui Acode ke versi terbaru.');
    }
    return { langsung: false, buka: api };
  }
  async function fsUntuk(path) {
    var api = fsApi();
    var handle = null, bukaError = null;
    try { handle = await api.buka(path); }
    catch (e) { bukaError = e; }
    if (!handle || (typeof handle.readFile !== 'function' && typeof handle.writeFile !== 'function')) {
      // Fallback untuk Acode versi yang hanya mengekspos factory require().
      var legacy = null;
      try { legacy = acode && acode.require && acode.require('fsOperation'); } catch (e2) {}
      if (typeof legacy !== 'function') { try { legacy = acode && acode.require && acode.require('fs'); } catch (e3) {} }
      if (typeof legacy === 'function' && legacy !== api.buka) {
        try { var legacyHandle = await legacy(path); if (legacyHandle) handle = legacyHandle; }
        catch (e4) { bukaError = bukaError || e4; }
      }
    }
    if (!handle || (typeof handle.readFile !== 'function' && typeof handle.writeFile !== 'function')) {
      if (bukaError) throw new Error('Acode gagal membuka berkas VieUnicorn. Periksa izin penyimpanan dan lokasi berkas.');
      throw new Error('Acode nggak berhasil membuka berkasnya. Coba tutup-buka Acode, lalu jalankan lagi.');
    }
    return handle;
  }
  async function bacaTeksFs(path) {
    var fs = await fsUntuk(path);
    if (typeof fs.readFile !== 'function') throw new Error('Akses baca berkas dari Acode belum tersedia.');
    var value = await fs.readFile('utf-8');
    return String(value == null ? '' : value).replace(/^\uFEFF/, '');
  }
  async function bacaBinerFs(path) {
    var fs = await fsUntuk(path);
    if (typeof fs.readFile !== 'function') throw new Error('Akses baca aset VieUnicorn dari Acode belum tersedia.');
    return bytesFromFile(await fs.readFile());
  }
  async function verifikasiRuntimeBundled() {
    if (S.runtimeVerified) return S.runtimeManifest;
    if (S.runtimeVerifyPromise) return S.runtimeVerifyPromise;
    S.runtimeVerifyPromise = (async function () {
      var root = S.runtimeRoot;
      if (!root) throw new Error('Folder paket VieUnicorn tidak dapat ditemukan. Pastikan PLUGIN_DIR tersedia.');
      var manifestBytes = await bacaBinerFs(joinFsPath(root, 'manifest.json'));
      if (await sha256Hex(manifestBytes) !== VIE_RUNTIME_MANIFEST_SHA256) throw new Error('SHA-256 manifest runtime tidak cocok; daftar aset tidak tepercaya.');
      var manifest = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(manifestBytes));
      if (manifest.format !== 'vieunicorn-offline-runtime' || manifest.format_version !== 1) throw new Error('Format manifest runtime VieUnicorn tidak dikenal.');
      if (!manifest.source || manifest.source.commit !== VIE_RUNTIME_COMMIT || manifest.source.compiler_seed_sha256 !== VIE_COMPILER_SHA256 || manifest.source.compiler_source_sha256 !== VIE_COMPILER_SOURCE_SHA256) throw new Error('Versi source atau hash compiler tidak cocok dengan snapshot 1.8.0 yang dipatok.');
      if (manifest.architecture !== 'aarch64' || !manifest.elf || manifest.elf.machine !== 183 || manifest.elf.class !== 64 || manifest.elf.type !== 2 || manifest.elf.static !== true) throw new Error('Metadata compiler tidak cocok dengan target Android ARM64.');
      var counts = manifest.library_counts || {};
      if (counts.standar !== 226 || counts.linux !== 132 || counts.platform !== 83 || manifest.library_total !== 441) throw new Error('Jumlah pustaka tidak cocok dengan snapshot repository yang dipaketkan.');
      if (!Array.isArray(manifest.files) || manifest.files.length !== 446) throw new Error('Daftar hash paket tidak lengkap atau bukan snapshot 1.8.0.');
      var seen = Object.create(null), actualCounts = { standar: 0, linux: 0, platform: 0 };
      for (var i = 0; i < manifest.files.length; i++) {
        var item = manifest.files[i];
        if (!item || typeof item.path !== 'string' || !/^[a-zA-Z0-9._/-]+$/.test(item.path) || item.path.indexOf('..') >= 0 || item.path.charAt(0) === '/' || seen[item.path]) throw new Error('Manifest memiliki path duplikat/tidak aman pada entri ' + i + '.');
        seen[item.path] = true;
        var filePath = joinFsPath(root, item.path);
        var bytes = await bacaBinerFs(filePath);
        if (bytes.byteLength !== item.size) throw new Error('Ukuran aset tidak cocok: ' + item.path);
        var hash = await sha256Hex(bytes);
        if (hash !== item.sha256) throw new Error('SHA-256 aset tidak cocok: ' + item.path + '. Paket mungkin rusak atau berubah.');
        var m = /^arm64\/bibit\/pustaka\/(standar|linux|platform)\/[^/]+\.un$/.exec(item.path);
        if (m) actualCounts[m[1]]++;
      }
      if (actualCounts.standar !== 226 || actualCounts.linux !== 132 || actualCounts.platform !== 83) throw new Error('Verifikasi pustaka gagal: jumlah file aktual tidak sama dengan manifest.');
      var required = ['arm64/bibit/viesya-mini.elf', 'arm64/bibit/sumber.un', 'tests/135-mini-html.un', 'tests/135-mini-html.expected'];
      for (var r = 0; r < required.length; r++) if (!seen[required[r]]) throw new Error('Aset wajib tidak terdaftar dalam manifest: ' + required[r]);
      var seedEntry = manifest.files.filter(function (item) { return item.path === required[0]; })[0];
      var sourceEntry = manifest.files.filter(function (item) { return item.path === required[1]; })[0];
      if (!seedEntry || seedEntry.sha256 !== VIE_COMPILER_SHA256 || !sourceEntry || sourceEntry.sha256 !== VIE_COMPILER_SOURCE_SHA256) throw new Error('Hash compiler/source di daftar file tidak cocok dengan metadata yang dipatok.');
      var elf = await bacaBinerFs(joinFsPath(root, 'arm64/bibit/viesya-mini.elf'));
      if (elf.length < 64 || elf[0] !== 0x7f || elf[1] !== 0x45 || elf[2] !== 0x4c || elf[3] !== 0x46 || elf[4] !== 2 || elf[5] !== 1 || elf[16] !== 2 || elf[17] !== 0 || elf[18] !== 183 || elf[19] !== 0) throw new Error('Compiler bundled bukan ELF64 little-endian AArch64 yang diharapkan.');
      S.runtimeManifest = manifest;
      S.runtimeVerified = true;
      return manifest;
    })();
    try { return await S.runtimeVerifyPromise; }
    catch (e) { S.runtimeVerifyPromise = null; throw e; }
  }
  function mulaiPerintah(executor, command, onData) {
    if (!executor || typeof executor.start !== 'function') throw new Error('Acode Executor.start() tidak tersedia. Perbarui Acode/Terminal API.');
    return executor.start('sh -c ' + shellQuote(String(command)), onData || function () {}, false);
  }
  async function tungguPerintah(executor, command, timeoutMs) {
    return new Promise(function (resolve) {
      var taskExecutor = Number(timeoutMs) >= 120000 ? executor : (executor && executor.BackgroundExecutor ? executor.BackgroundExecutor : executor);
      var uuid = null, timer = null, settled = false, stdout = '', stderr = '';
      function finish(code, timedOut) {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        resolve({ code: Number(code), stdout: stdout, stderr: stderr, uuid: uuid, timedOut: Boolean(timedOut) });
      }
      var start;
      try {
        start = mulaiPerintah(taskExecutor, command, function (type, data) {
          var text = String(data == null ? '' : data);
          if (type === 'stdout') stdout += text;
          else if (type === 'stderr') stderr += text;
          else if (type === 'exit') finish(data, false);
        });
      } catch (e) { stderr += String(e && e.message || e); finish(127, false); return; }
      Promise.resolve(start).then(function (id) {
        uuid = id;
        if (!settled) timer = setTimeout(function () {
          try { Promise.resolve(taskExecutor.stop(uuid)).catch(function () {}); } catch (e) {}
          finish(124, true);
        }, Math.max(1000, Number(timeoutMs) || 30000));
      }).catch(function (e) { stderr += String(e && e.message || e); finish(127, false); });
    });
  }
  function pluginRuntimePaths(baseUrl) {
    var pluginDir = globalPath('PLUGIN_DIR');
    var pluginRoot = pluginDir ? joinFsPath(pluginDir, ID) : pathFromFileUrl(baseUrl);
    if (!pluginRoot) throw new Error('Acode tidak mengekspos PLUGIN_DIR dan baseUrl plugin tidak dapat dipakai sebagai path.');
    var cacheRoot = globalPath('CACHE_STORAGE') || joinFsPath(globalPath('DATA_STORAGE'), 'cache');
    if (!cacheRoot || cacheRoot === '/cache') throw new Error('Acode tidak menyediakan CACHE_STORAGE atau DATA_STORAGE untuk runtime.');
    return { pluginRoot: pluginRoot, runtimeRoot: joinFsPath(pluginRoot, 'runtime'), cacheRoot: cacheRoot };
  }
  async function verifikasiCacheToolchain(targetBibit, manifest) {
    var prefix = 'arm64/bibit/';
    var checked = 0;
    for (var i = 0; i < manifest.files.length; i++) {
      var item = manifest.files[i];
      if (item.path.indexOf(prefix) !== 0) continue;
      var relative = item.path.substring(prefix.length);
      var bytes = await bacaBinerFs(joinFsPath(targetBibit, relative));
      if (bytes.byteLength !== item.size) throw new Error('Cache toolchain berubah ukuran: ' + item.path);
      if (await sha256Hex(bytes) !== item.sha256) throw new Error('Cache toolchain rusak atau berubah: ' + item.path);
      checked++;
    }
    if (checked < 444) throw new Error('Verifikasi cache toolchain tidak memeriksa seluruh compiler dan pustaka.');
    return checked;
  }
  async function siapkanCompilerOffline(executor) {
    if (S.toolchainReady) return S.toolchainPaths;
    if (S.toolchainPromise) return S.toolchainPromise;
    S.toolchainPromise = (async function () {
      var manifest = await verifikasiRuntimeBundled();
      var arch = await tungguPerintah(executor, 'uname -m', 10000);
      var machine = String(arch.stdout || '').trim().split(/\s+/).pop();
      if (arch.code !== 0 || (machine !== 'aarch64' && machine !== 'arm64')) throw new Error('Compiler offline ini khusus Android ARM64. Arsitektur perangkat terdeteksi: ' + (machine || 'tidak diketahui') + '.');
      var parent = joinFsPath(S.cacheRoot, 'vieunicorn');
      var root = joinFsPath(parent, 'toolchain-' + manifest.source.commit);
      var stage = joinFsPath(parent, '.toolchain-stage-' + manifest.source.commit);
      var src = joinFsPath(S.runtimeRoot, 'arm64/bibit');
      var target = joinFsPath(root, 'bibit');
      var compiler = joinFsPath(target, 'viesya-mini.elf');
      var runsRoot = joinFsPath(parent, 'runs');
      var markerPath = joinFsPath(root, 'manifest.sha256');
      var existing = await tungguPerintah(executor, 'test -x ' + shellQuote(compiler) + ' && test -f ' + shellQuote(markerPath), 10000);
      if (existing.code === 0) {
        try {
          var cachedMarker = (await bacaTeksFs(markerPath)).trim();
          if (cachedMarker === VIE_RUNTIME_MANIFEST_SHA256) {
            await verifikasiCacheToolchain(target, manifest);
            await buatFolder(executor, runsRoot);
            S.toolchainPaths = { root: root, bibit: target, compiler: compiler, runsRoot: runsRoot };
            S.toolchainReady = true;
            return S.toolchainPaths;
          }
        } catch (cacheError) { /* cache tidak tepercaya; bangun ulang dari bundle */ }
      }
      var prepareCmd = [
        'set -eu',
        'mkdir -p ' + shellQuote(parent),
        'rm -rf ' + shellQuote(stage),
        'mkdir -p ' + shellQuote(stage),
        'cp -R ' + shellQuote(src) + ' ' + shellQuote(joinFsPath(stage, 'bibit')),
        'chmod 700 ' + shellQuote(joinFsPath(stage, 'bibit/viesya-mini.elf')),
        'test -s ' + shellQuote(joinFsPath(stage, 'bibit/viesya-mini.elf')),
        'test -d ' + shellQuote(joinFsPath(stage, 'bibit/pustaka/standar')),
        'test -d ' + shellQuote(joinFsPath(stage, 'bibit/pustaka/linux')),
        'test -d ' + shellQuote(joinFsPath(stage, 'bibit/pustaka/platform'))
      ].join('\n');
      var copied = await tungguPerintah(executor, prepareCmd, 60000);
      if (copied.code !== 0) throw new Error('Tidak bisa menyalin compiler dan pustaka ke cache privat: ' + (copied.stderr || copied.stdout || ('exit ' + copied.code)).trim());
      await tulisBerkasCache(joinFsPath(stage, 'manifest.sha256'), VIE_RUNTIME_MANIFEST_SHA256 + '\n');
      var publishCmd = [
        'set -eu',
        'rm -rf ' + shellQuote(root),
        'mv ' + shellQuote(stage) + ' ' + shellQuote(root),
        'mkdir -p ' + shellQuote(runsRoot),
        'test -x ' + shellQuote(compiler)
      ].join('\n');
      var published = await tungguPerintah(executor, publishCmd, 15000);
      if (published.code !== 0) throw new Error('Tidak bisa mengaktifkan toolchain cache: ' + (published.stderr || published.stdout || ('exit ' + published.code)).trim());
      await verifikasiCacheToolchain(target, manifest);
      S.toolchainPaths = { root: root, bibit: target, compiler: compiler, runsRoot: runsRoot };
      S.toolchainReady = true;
      return S.toolchainPaths;
    })();
    try { return await S.toolchainPromise; }
    catch (e) { S.toolchainPromise = null; S.toolchainReady = false; throw e; }
  }
  function uriFolder(uri) {
    if (!uri) return '';
    return uri.substring(0, uri.lastIndexOf('/') + 1);
  }
  function jalurRelatifAman(uri, rootUri) {
    if (!uri) return '';
    if (rootUri && uri.indexOf(rootUri) !== 0) throw new Error('Berkas impor berada di luar folder proyek aktif: ' + uri);
    var rel = rootUri ? uri.substring(rootUri.length) : uri;
    rel = rel.replace(/^\/+/, '').replace(/\\/g, '/');
    var parts = rel.split('/'), safe = [];
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i] || parts[i] === '.') continue;
      if (parts[i] === '..') throw new Error('Jalur impor keluar dari folder proyek: ' + uri);
      safe.push(parts[i]);
    }
    if (!safe.length) throw new Error('Nama berkas impor kosong: ' + uri);
    return safe.join('/');
  }
  async function kumpulkanNative(rootUri, source, map, visited, depth, total) {
    var re = /^[ \t]*#masukan[ \t]+"([^"\n]+)"/gm, match;
    while ((match = re.exec(source))) {
      if (!rootUri) throw new Error('Simpan berkas .un terlebih dahulu sebelum memakai #masukan "berkas".');
      var target = gabungPath(rootUri, match[1]);
      jalurRelatifAman(target, rootUri);
      if (visited[target]) continue;
      if (depth >= 32 || Object.keys(visited).length >= 64) throw new Error('Batas impor source tercapai (maksimal 64 berkas).');
      visited[target] = 1;
      var content = await bacaTeksFs(target);
      total.bytes += byteLength(content);
      if (total.bytes > 2000000) throw new Error('Total source dan berkas impor melebihi 2 MB (dihitung sebagai byte UTF-8).');
      map[target] = content;
      await kumpulkanNative(rootUri, content, map, visited, depth + 1, total);
    }
  }
  async function tulisBerkasCache(path, content) {
    var fs = await fsUntuk(path);
    if (typeof fs.writeFile !== 'function') throw new Error('Acode belum mengizinkan VieUnicorn menulis berkas cache.');
    await fs.writeFile(String(content == null ? '' : content));
  }
  async function buatFolder(executor, path) {
    var result = await tungguPerintah(executor, 'mkdir -p ' + shellQuote(path), 15000);
    if (result.code !== 0) throw new Error((result.stderr || result.stdout || 'Gagal membuat folder runtime.').trim());
  }
  async function bacaOutputCompile(work) {
    var bytes = await bacaBinerFs(joinFsPath(work, 'program.elf'));
    var valid = bytes.length >= 64 && bytes[0] === 0x7f && bytes[1] === 0x45 && bytes[2] === 0x4c && bytes[3] === 0x46 && bytes[4] === 2 && bytes[5] === 1 && bytes[16] === 2 && bytes[17] === 0 && bytes[18] === 183 && bytes[19] === 0;
    if (valid) return true;
    var text = '';
    try { text = new TextDecoder('utf-8', { fatal: false }).decode(bytes); } catch (e) {}
    var stderr = '';
    try { stderr = await bacaTeksFs(joinFsPath(work, 'compiler.stderr')); } catch (e2) {}
    throw new Error((text + (stderr ? '\n' + stderr : '')).trim() || 'Compiler tidak menghasilkan executable ELF64 AArch64 yang sah.');
  }
  async function bersihkanRunNative(executor, work) {
    if (!executor || !work) return;
    try { await tungguPerintah(executor, 'rm -rf ' + shellQuote(work), 15000); } catch (e) {}
  }
  function validasiElfArm64(bytes, label) {
    if (!bytes || bytes.length < 64 || bytes[0] !== 0x7f || bytes[1] !== 0x45 || bytes[2] !== 0x4c || bytes[3] !== 0x46 || bytes[4] !== 2 || bytes[5] !== 1 || bytes[16] !== 2 || bytes[17] !== 0 || bytes[18] !== 183 || bytes[19] !== 0) throw new Error((label || 'Compiler') + ' bukan ELF64 little-endian AArch64 yang valid.');
    return true;
  }
  function bytesSama(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  async function ambilLogCompiler(path, stderrPath) {
    var output = '', stderr = '';
    try { output = new TextDecoder('utf-8', { fatal: false }).decode(await bacaBinerFs(path)); } catch (e) {}
    try { stderr = await bacaTeksFs(stderrPath || path.replace(/\.elf$/, '.stderr')); } catch (e2) {}
    return (output + (stderr ? '\n' + stderr : '')).trim().slice(0, 12000);
  }
  async function jalankanSelfTest(executor, toolchain) {
    if (S.smokeTested) return;
    if (S.smokeTestPromise) return S.smokeTestPromise;
    S.smokeTestPromise = (async function () {
      var runId = 'selftest-' + Date.now().toString(36);
      var work = joinFsPath(toolchain.runsRoot, runId);
      var gen1 = joinFsPath(toolchain.bibit, '.vie-selftest-gen1.elf');
      var gen2 = joinFsPath(toolchain.bibit, '.vie-selftest-gen2.elf');
      await buatFolder(executor, work);
      try {
        // Reproduce bibit/bootstrap.sh: compiler source must regenerate itself to a fixed point.
        var first = await tungguPerintah(executor, 'rm -f ' + shellQuote(gen1) + ' ' + shellQuote(gen2) + ' && cd ' + shellQuote(toolchain.bibit) + ' && ' + shellQuote(toolchain.compiler) + ' < sumber.un > ' + shellQuote(gen1) + ' 2> .vie-selftest-gen1.stderr', 180000);
        if (first.code !== 0) throw new Error('Bootstrap gen1 gagal (kode ' + first.code + '): ' + (await ambilLogCompiler(joinFsPath(toolchain.bibit, '.vie-selftest-gen1.elf'))));
        var firstElf = await bacaBinerFs(gen1);
        validasiElfArm64(firstElf, 'Bootstrap gen1');
        var second = await tungguPerintah(executor, 'cd ' + shellQuote(toolchain.bibit) + ' && chmod 700 ' + shellQuote(gen1) + ' && ' + shellQuote(gen1) + ' < sumber.un > ' + shellQuote(gen2) + ' 2> .vie-selftest-gen2.stderr && chmod 700 ' + shellQuote(gen2), 180000);
        if (second.code !== 0) throw new Error('Bootstrap gen2 gagal (kode ' + second.code + '): ' + (await ambilLogCompiler(joinFsPath(toolchain.bibit, '.vie-selftest-gen2.elf'))));
        var secondElf = await bacaBinerFs(gen2);
        validasiElfArm64(secondElf, 'Bootstrap gen2');
        var seedElf = await bacaBinerFs(toolchain.compiler);
        if (!bytesSama(firstElf, secondElf) || !bytesSama(secondElf, seedElf)) throw new Error('Bootstrap VieUnicorn tidak mencapai titik tetap: gen1, gen2, dan seed compiler harus identik byte-per-byte.');

        var source = await bacaTeksFs(joinFsPath(S.runtimeRoot, 'tests/135-mini-html.un'));
        var expected = await bacaTeksFs(joinFsPath(S.runtimeRoot, 'tests/135-mini-html.expected'));
        await tulisBerkasCache(joinFsPath(work, 'main.un'), source);
        var compile = await tungguPerintah(executor, 'cd ' + shellQuote(work) + ' && ' + shellQuote(gen2) + ' < main.un > program.elf 2> compiler.stderr', 120000);
        if (compile.code !== 0) throw new Error('Self-test 135-mini-html gagal dikompilasi (kode ' + compile.code + '): ' + (await ambilLogCompiler(joinFsPath(work, 'program.elf'), joinFsPath(work, 'compiler.stderr'))));
        await bacaOutputCompile(work);
        var run = await tungguPerintah(executor, 'cd ' + shellQuote(work) + ' && chmod 700 program.elf && exec ./program.elf', 30000);
        var actual = '[jalan]\n' + run.stdout + (run.stdout && !/\n$/.test(run.stdout) ? '\n' : '') + '[kode ' + run.code + ']\n';
        if (run.code !== 0 || actual.replace(/\r\n/g, '\n') !== expected.replace(/\r\n/g, '\n')) {
          throw new Error('Self-test 135-mini-html tidak cocok dengan golden output. Kode proses: ' + run.code + '. Output aktual: ' + actual.slice(0, 1200));
        }
        S.smokeTested = true;
      } finally {
        await tungguPerintah(executor, 'rm -f ' + shellQuote(gen1) + ' ' + shellQuote(gen2) + ' ' + shellQuote(joinFsPath(toolchain.bibit, '.vie-selftest-gen1.stderr')) + ' ' + shellQuote(joinFsPath(toolchain.bibit, '.vie-selftest-gen2.stderr')), 15000);
        await bersihkanRunNative(executor, work);
      }
    })();
    try { await S.smokeTestPromise; }
    catch (e) { S.smokeTestPromise = null; throw e; }
  }
  function ubahTombolRun(k, running) {
    if (!k || !k.el) return;
    var b = k.el.querySelector('button[data-a="ulang"]');
    if (!b) return;
    var title = running ? 'Hentikan program VieUnicorn' : 'Jalankan program';
    b.innerHTML = svgIkon(running ? 'stop' : 'play');
    b.setAttribute('title', title);
    b.setAttribute('aria-label', title);
  }
  function keluaranNative(k, data, type) {
    if (!data) return;
    if (!k.nativePre) {
      var box = document.createElement('section'); box.className = 'uc-output-block';
      k.nativePre = document.createElement('pre'); box.appendChild(k.nativePre); k.out.appendChild(box);
    }
    var value = String(data);
    if (type === 'stderr') value = '[pesan mesin] ' + value;
    if (k.nativePre.textContent.length < 1500000) k.nativePre.textContent += value.substring(0, Math.max(0, 1500000 - k.nativePre.textContent.length));
    if (k.hasil.length < 1500000) k.hasil += value.substring(0, Math.max(0, 1500000 - k.hasil.length));
  }
  function pesanGalatIndonesia(text) {
    var raw = String(text == null ? '' : text).trim();
    if (!raw) return 'Ada yang bikin proses berhenti. Coba jalanin lagi, ya.';
    if (/Cannot read properties of undefined \(reading ['\"]readFile['\"]\)/i.test(raw)) return 'Akses baca berkas Acode belum kebuka. Cara baca berkasnya sudah dibenerin; coba jalankan lagi.';
    if (/Cannot read properties of undefined \(reading ['\"]writeFile['\"]\)/i.test(raw)) return 'Acode belum ngasih akses buat nyimpen berkas sementara. Coba tutup-buka Acode, lalu ulangi.';
    if (/ENOENT|no such file or directory/i.test(raw)) return 'Berkas yang dibutuhin nggak ketemu. Pastikan file dan folder proyeknya masih ada.';
    if (/EACCES|permission denied|operation not permitted/i.test(raw)) return 'Akses berkas ditolak Android. Periksa izin penyimpanan Acode.';
    if (/not a function|is not callable/i.test(raw)) return 'Fitur Acode yang dibutuhin belum tersedia di versi ini. Coba perbarui Acode.';
    if (/Executor.*not available|Executor.*tidak tersedia|start\(\).*tidak tersedia/i.test(raw)) return 'Fitur jalanin program dari Acode belum tersedia. Perbarui Acode supaya VieUnicorn bisa jalan tanpa tab Terminal.';
    if (/WebCrypto|crypto\.subtle|SHA-256/i.test(raw)) return 'Pemeriksaan keamanan paket belum didukung Acode di perangkat ini.';
    if (/ELF.*AArch64|ARM64/i.test(raw)) return 'Mesin VieUnicorn ini khusus perangkat Android ARM64.';
    if (/timeout|timed out/i.test(raw)) return 'Prosesnya kelamaan dan dihentikan otomatis. Cek programnya, mungkin ada proses yang muter terus.';
    return raw.replace(/\bcompiler\b/gi, 'mesin VieUnicorn')
      .replace(/\bruntime\b/gi, 'mesin jalan')
      .replace(/\bwarning\b/gi, 'catatan')
      .replace(/\berror\b/gi, 'galat')
      .replace(/\boutput\b/gi, 'hasil')
      .replace(/\binput\b/gi, 'masukan')
      .replace(/\bfile\b/gi, 'berkas')
      .replace(/\bpermission\b/gi, 'izin');
  }
  function laporanGalatNative(k, text) {
    var asli = String(text || 'Mesin VieUnicorn nolak berkas ini tanpa alasan tambahan.').trim();
    var m = /(?:baris|line)\s+(\d+)(?:\s*[,;:]\s*(?:kolom\s*)?(\d+))?/i.exec(asli);
    var row = m ? Math.max(0, Number(m[1]) - 1) : 0;
    var col = m && m[2] ? Math.max(0, Number(m[2]) - 1) : 0;
    var raw = asli.split('\n').map(function (x) { return pesanGalatIndonesia(x); }).join('\n');
    var first = raw.split('\n').filter(function (x) { return x.trim(); })[0] || 'Mesin VieUnicorn nolak kode ini.';
    var issue = { row: row, column: col, endColumn: col + 1, text: first, type: 'error', category: 'native-compiler' };
    buatLaporan(k, [issue], false);
    buatTeksKeluaran(k, raw);
    k.lokasi = { row: row, column: col };
    k.hasil = raw;
    if (k.file && k.file.session) terapkanDiagnostik(k.file.session, [issue]);
    setStatus(k, 'DITOLAK · mesin VieUnicorn', 'error');
  }
  function hapusProsesNative(proc) {
    if (!proc) return;
    var idx = S.nativeProcesses.indexOf(proc);
    if (idx >= 0) S.nativeProcesses.splice(idx, 1);
  }
  function selesaiNative(proc, code, stopped) {
    if (!proc || proc.finished) return;
    proc.finished = true;
    if (proc.timeout) clearTimeout(proc.timeout);
    var k = proc.owner;
    if (k && k.proses === proc) {
      k.proses = null;
      ubahTombolRun(k, false);
      if (stopped || proc.stopRequested) setStatus(k, 'PROGRAM DIHENTIKAN', 'warning');
      else if (Number(code) === 0) setStatus(k, 'BERES · VieUnicorn', 'ok');
      else setStatus(k, 'PROGRAM BERHENTI · kode ' + code, 'warning');
    }
    hapusProsesNative(proc);
    bersihkanRunNative(proc.executor, proc.work).catch(function () {});
  }
  function mintaStopNative(proc) {
    if (!proc || proc.finished) return;
    proc.stopRequested = true;
    // start() resolves to a UUID asynchronously. Do not mark the stop as sent
    // until a UUID exists, so a Stop during startup is not lost.
    if (!proc.uuid || !proc.executor || proc.stopSent) return;
    proc.stopSent = true;
    if (!proc.timeout) proc.timeout = setTimeout(function () { selesaiNative(proc, 130, true); }, 2500);
    try {
      Promise.resolve(proc.executor.stop(proc.uuid)).catch(function () { if (!proc.finished) selesaiNative(proc, 130, true); });
    } catch (e) { if (!proc.finished) selesaiNative(proc, 130, true); }
  }
  async function hentikanNative(k) {
    if (!k || !k.proses) return;
    var proc = k.proses;
    if (proc.stopRequested || proc.finished) return;
    setStatus(k, 'Menghentikan program VieUnicorn…', 'warning');
    mintaStopNative(proc);
  }
  async function flushMasukanNative(proc) {
    if (!proc || !proc.uuid || proc.finished || proc.flushing || !proc.pendingInput || !proc.pendingInput.length) return;
    proc.flushing = (async function () {
      while (proc.uuid && !proc.finished && !proc.stopRequested && proc.pendingInput.length) {
        var chunk = proc.pendingInput.shift();
        try { await proc.executor.write(proc.uuid, chunk); }
        catch (e) {
          if (proc.owner) {
            if (proc.owner.stdin && !proc.owner.stdin.value) proc.owner.stdin.value = chunk.replace(/\r?\n$/, '');
            keluaranNative(proc.owner, 'Masukan gagal dikirim: ' + (e && e.message || e) + '\n', 'stderr');
            setStatus(proc.owner, 'MASUKAN GAGAL · teks dibalikin ke kotak', 'warning');
          }
          break;
        }
      }
    })();
    try { await proc.flushing; } finally { proc.flushing = null; if (proc.pendingInput.length && proc.uuid && !proc.finished && !proc.stopRequested) flushMasukanNative(proc).catch(function () {}); }
  }
  async function kirimMasukanNative(k) {
    if (!k || !k.proses || k.proses.finished) return;
    var value = String(k.stdin.value || '');
    if (!value) return;
    var payload = /\r?\n$/.test(value) ? value : value + '\n';
    k.proses.pendingInput.push(payload);
    k.stdin.value = '';
    await flushMasukanNative(k.proses);
  }
  async function eksekusiNative(k) {
    var f = k.file;
    if (!f || !f.session) return;
    if (k.proses) return hentikanNative(k);
    if (k.isPreparing) return;
    k.isPreparing = true;
    var proc = null, work = '';
    try {
      var source = f.session.getValue();
      k.nama.textContent = f.filename || f.name || 'Berkas baru';
      k.stdinBox.style.display = /bacabyte|baca_teks|baca_angka|baca_baris/.test(source) ? 'block' : 'none';
      k.out.textContent = ''; k.nativePre = null; k.hasil = ''; k.lokasi = null; k.nativeStopRequested = false;
      if (byteLength(source) > 2000000) throw new Error('Ukuran source utama melebihi batas 2 MB UTF-8.');
      var executor = acodeExecutor();
      if (!executor || typeof executor.start !== 'function' || typeof executor.stop !== 'function' || typeof executor.write !== 'function') throw new Error('Fitur proses Acode belum tersedia. Perbarui Acode; VieUnicorn tetap tidak akan membuka tab Terminal.');
      setStatus(k, 'Lagi ngecek paket VieUnicorn…');
      var toolchain = await siapkanCompilerOffline(executor);
      if (S.unmounted) throw new Error('Plugin VieUnicorn sedang ditutup; proses dibatalkan.');
      setStatus(k, 'Lagi ngetes mesin VieUnicorn…');
      await jalankanSelfTest(executor, toolchain);
      if (S.unmounted) throw new Error('Plugin VieUnicorn sedang ditutup; proses dibatalkan.');
      var imports = Object.create(null), visited = Object.create(null), total = { bytes: byteLength(source) };
      var rootUri = f.uri ? uriFolder(f.uri) : '';
      await kumpulkanNative(rootUri, source, imports, visited, 0, total);
      if (S.unmounted) throw new Error('Plugin VieUnicorn sedang ditutup; proses dibatalkan.');
      var mainRel = f.uri ? jalurRelatifAman(f.uri, rootUri) : 'main.un';
      var fileMap = [{ path: mainRel, content: source }];
      Object.keys(imports).forEach(function (u) { fileMap.push({ path: jalurRelatifAman(u, rootUri), content: imports[u] }); });
      var mainSlash = mainRel.lastIndexOf('/'), cwdRel = mainSlash >= 0 ? mainRel.substring(0, mainSlash) : '';
      var mainName = mainSlash >= 0 ? mainRel.substring(mainSlash + 1) : mainRel;
      var runId = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      work = joinFsPath(toolchain.runsRoot, runId);
      var cwd = cwdRel ? joinFsPath(work, cwdRel) : work;
      setStatus(k, 'Menyiapkan ' + fileMap.length + ' berkas source…');
      await buatFolder(executor, work);
      for (var fi = 0; fi < fileMap.length; fi++) {
        var rel = fileMap[fi].path;
        if (!rel || rel.split('/').some(function (part) { return !part || part === '.' || part === '..'; })) throw new Error('Path source tidak aman: ' + rel);
        await buatFolder(executor, joinFsPath(work, rel.substring(0, Math.max(0, rel.lastIndexOf('/')))));
        await tulisBerkasCache(joinFsPath(work, rel), fileMap[fi].content);
      }
      if (S.unmounted) throw new Error('Plugin VieUnicorn sedang ditutup; proses dibatalkan.');
      setStatus(k, 'Lagi nyusun program buat Android ARM64…');
      var compiler = toolchain.compiler;
      var compiled = await tungguPerintah(executor, 'cd ' + shellQuote(cwd) + ' && ' + shellQuote(compiler) + ' < ' + shellQuote(mainName) + ' > program.elf 2> compiler.stderr', 180000);
      if (compiled.timedOut) throw new Error('Nyusun program kelamaan (lebih dari 180 detik), jadi dihentikan otomatis.');
      if (compiled.code !== 0) {
        var errText = '';
        try { errText = await bacaTeksFs(joinFsPath(cwd, 'compiler.stderr')); } catch (e0) {}
        throw new Error((compiled.stderr + '\n' + errText).trim() || 'Mesin VieUnicorn berhenti dengan kode ' + compiled.code + '.');
      }
      await bacaOutputCompile(cwd);
      if (S.unmounted) throw new Error('Plugin VieUnicorn sedang ditutup; proses dibatalkan.');
      var initialInput = String(k.stdin.value || '');
      proc = { executor: executor, uuid: null, work: work, owner: k, finished: false, stopRequested: false, timeout: null, stopSent: false, pendingInput: initialInput ? [(/\r?\n$/.test(initialInput) ? initialInput : initialInput + '\n')] : [], flushing: null };
      k.proses = proc;
      S.nativeProcesses.push(proc);
      ubahTombolRun(k, true);
      setStatus(k, 'LAGI JALAN · tanpa buka tab Terminal', 'ok');
      var command = 'cd ' + shellQuote(cwd) + ' && chmod 700 program.elf && exec ./program.elf';
      try {
        proc.uuid = await mulaiPerintah(executor, command, function (type, data) {
          if (proc.finished) return;
          if (type === 'stdout') keluaranNative(k, data, 'stdout');
          else if (type === 'stderr') keluaranNative(k, data, 'stderr');
          else if (type === 'exit') selesaiNative(proc, data, false);
        });
        if (proc.stopRequested || S.unmounted) {
          mintaStopNative(proc);
        } else if (!proc.finished) {
          if (proc.pendingInput.length) { await flushMasukanNative(proc); if (k.stdin.value === initialInput) k.stdin.value = ''; }
          kabar('Program lagi jalan. Hasilnya muncul di sini.');
        }
      } catch (eStart) {
        selesaiNative(proc, 127, true);
        throw new Error('VieUnicorn gagal mulaiin program: ' + (eStart && eStart.message || eStart));
      }
    } catch (e) {
      if (proc && !proc.finished) selesaiNative(proc, 1, true);
      else {
        if (work) {
          var ex = acodeExecutor();
          if (ex) bersihkanRunNative(ex, work).catch(function () {});
        }
        laporanGalatNative(k, e && e.message ? e.message : String(e));
      }
    } finally {
      k.isPreparing = false;
      if (!k.proses) ubahTombolRun(k, false);
    }
  }
  async function eksekusi(k) {
    return bacaBackend() === 'mini' ? eksekusiMini(k) : eksekusiNative(k);
  }

  function lompatKeLokasi(k, rowAttr, colAttr) {
    if (!k || !k.file) return;
    var f=k.file, row=Number(rowAttr), col=Number(colAttr);
    if(!Number.isFinite(row)) row=k.lokasi?k.lokasi.row:0;
    if(!Number.isFinite(col)) col=k.lokasi?k.lokasi.column:0;
    row=Math.max(0,row); col=Math.max(0,col);
    k.locating=true;
    // Tutup overlay dan lepaskan actionStack SEBELUM switchFile. Ini mencegah hasil muncul lagi saat event switch-file terpanggil.
    sembunyikanKonsol(k,false);
    hapusBack(STACK_PENGATURAN); hapusBack(STACK_KONSOL);
    var em=window.editorManager;
    function fokus() {
      try {
        var ed=em&&em.editor;
        if(ed&&ed.gotoLine) ed.gotoLine(row+1,col+1,true);
        else if(ed&&ed.moveCursorToPosition) ed.moveCursorToPosition({row:row,column:col});
        if(ed&&ed.focus) ed.focus();
      } catch(e) { kabar('Gagal fokus ke baris '+(row+1)+'.'); }
      k.locating=false;
    }
    var switched;
    try { switched = em && em.activeFile !== f && f.id && em.switchFile ? em.switchFile(f.id) : null; }
    catch(e) { switched=null; }
    if(switched && typeof switched.then==='function') switched.then(function(){setTimeout(fokus,80);}).catch(function(){setTimeout(fokus,80);});
    else setTimeout(fokus,100);
  }
  function jalankanAktif() {
    var f=aktif();
    if(!bisaJalan(f)){kabar('Buka file .un atau .unh dulu.');return;}
    if(!konsol) konsol=buatKonsol();
    konsol.file=f; konsol.nama.textContent=f.filename||f.name||'Berkas baru';
    if(!konsol.el.parentNode) document.body.appendChild(konsol.el);
    konsol.el.hidden=false; konsol.terbuka=true;
    daftarBack(STACK_KONSOL,function(){sembunyikanKonsol(konsol,true);});
    eksekusi(konsol);
  }

  function tentang() {
    var el = document.createElement('div');
    el.className = 'uc-overlay';
    var kartu = '<div class="uc-kartu"><img alt=""><h2>Unicorn</h2><p>Versi ' + VERSI + ' &ldquo;' + KODE + '&rdquo;</p>' +
      '<p>Dukungan bahasa Unicorn (.un &amp; .unh) untuk Acode</p><p>Penulis: <b>rasya</b></p><p style="margin-top:12px;color:#ff9ed2">Kontributor</p>';
    for (var i = 0; i < KONTRIBUTOR.length; i++) {
      kartu += '<a href="#" data-u="' + KONTRIBUTOR[i].url + '"><b>' + KONTRIBUTOR[i].nama + '</b><br>' + KONTRIBUTOR[i].url.replace('https://', '') + '</a>';
    }
    kartu += '<button data-a="x">Tutup</button></div>';
    el.innerHTML = kartu;
    el.querySelector('img').src = PONY_URI;
    el.addEventListener('click', function (e) {
      var t = e.target;
      var a = t.closest ? t.closest('a[data-u]') : null;
      if (a) { e.preventDefault(); bukaTautan(a.getAttribute('data-u')); return; }
      if (t.getAttribute && t.getAttribute('data-a') === 'x') el.parentNode.removeChild(el);
    });
    document.body.appendChild(el);
  }

  function buatContoh() {
    try {
      if (acode.newEditorFile) { acode.newEditorFile('halo.un', { text: CONTOH, editable: true, isUnsaved: true }); return; }
      var EF = acode.require('editorFile');
      new EF('halo.un', { text: CONTOH, editable: true, isUnsaved: true });
    } catch (e) { kabar('Gagal membuat contoh: ' + e.message); }
  }

  /* ---------- diagnostik live Ace Editor ---------- */
  var S = { gaya: null, fab: null, obs: null, timerIkon: 0, penangan: [], perintah: [], completer: null, diagBindings: [], nativeProcesses: [], fileIconRegistration: null, runLabel: null, cm: null, cmLanguages: null, cmTerdaftar: false, viewportHandler: null, stdinHandler: null, unmounted: false, pluginRoot: '', runtimeRoot: '', cacheRoot: '', runtimeManifest: null, runtimeVerified: false, runtimeVerifyPromise: null, toolchainPaths: null, toolchainReady: false, toolchainPromise: null, smokeTested: false, smokeTestPromise: null };
  function pasangPaketIkon(baseUrl, options) {
    var api = options && options.fileIcons;
    if (!api || typeof api.register !== 'function' || !baseUrl) return false;
    var akar = /\/$/.test(baseUrl) ? baseUrl : baseUrl + '/';
    try {
      S.fileIconRegistration = api.register({
        id: 'com.rasya.unicorn.files',
        name: 'Unicorn Files',
        icons: {
          'un-file': { src: akar + 'icons/un.png' },
          'unh-file': { src: akar + 'icons/unh.png' },
          'vie-file': { src: akar + 'icons/vie.png' }
        },
        fileExtensions: { un: 'un-file', unh: 'unh-file', vie: 'vie-file' }
      });
      return true;
    } catch (e) {
      kabar('Unicorn: paket ikon tidak dapat didaftarkan: ' + e.message);
      return false;
    }
  }
  /* ---------- CodeMirror 6: editor utama Acode modern ---------- */
  function buatStreamUnicorn(cm) {
    var L = cm.language || {}, StreamLanguage = L.StreamLanguage, tags = cm.lezer && cm.lezer.tags;
    if (!StreamLanguage || !StreamLanguage.define) throw new Error('StreamLanguage CodeMirror tidak tersedia');
    var spec = {
      name: 'unicorn',
      startState: function () { return { inString: false, escaped: false }; },
      token: function (stream, state) {
        if (stream.eatSpace()) return null;
        if (state.inString) {
          while (!stream.eol()) {
            var c = stream.next();
            if (state.escaped) state.escaped = false;
            else if (c === '\\') state.escaped = true;
            else if (c === '"') { state.inString = false; break; }
          }
          return 'string';
        }
        if (stream.match(/^#masukan\b[^\n]*/)) return 'meta';
        if (stream.match(/^#(?:unicorn|bahasa|level|mode|arahan[A-Za-z_]*)\b[^\n]*/)) return 'meta';
        if (stream.peek() === '#') { stream.skipToEnd(); return 'comment'; }
        if (stream.match(/^"/)) { state.inString = true; state.escaped = false; return 'string'; }
        if (stream.match(/^'(?:\\.|[^\\'])'/)) return 'string';
        if (stream.match(/^(?:0[xX][0-9a-fA-F]+|(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+\-]?\d+)?)/)) return 'number';
        if (stream.match(/^:[A-Za-z_][A-Za-z0-9_]*:?/)) {
          var perintah = stream.current().replace(/^:/, '').replace(/:$/, '');
          if (K_BUILTIN[perintah]) return 'function';
          return 'keyword';
        }
        if (stream.match(/^[A-Za-z_][A-Za-z0-9_]*/)) {
          var kata = stream.current();
          if (K_STRUKTUR[kata] || K_DEKLARASI[kata] || K_PROYEK[kata] || K_SEKSI[kata]) return 'keyword';
          if (K_BANDING[kata] || K_BIT[kata]) return 'operator';
          if (K_BUILTIN[kata]) return 'function';
          if (FUNGSI_MATEMATIKA.indexOf(kata) >= 0) return 'function';
          if (K_KONFIG[kata]) return 'typeName';
          if (K_NILAI[kata] || K_NILAI2[kata]) return 'atom';
          if (/^[A-Z][A-Z0-9_]+$/.test(kata)) return 'constant';
          if (stream.match(/^\s*\(/, false)) return 'function';
          return 'variableName';
        }
        if (stream.match(/^(?:==|!=|<=|>=|&&|\|\||<<|>>|[+\-*\/%=<>!&|^]+)/)) return 'operator';
        if (stream.match(/^(?:::|[:?.;,()[\]{}])/)) return 'punctuation';
        stream.next();
        return null;
      },
      languageData: { commentTokens: { line: '#' }, indentOnInput: /^\s*:(?:tutup|lainnya|selesai|akhir)\s*:?$/ }
    };
    var tokenTable = {};
    if (tags) {
      if (tags.function && tags.variableName) tokenTable.function = tags.function(tags.variableName);
      if (tags.constant && tags.variableName) tokenTable.constant = tags.constant(tags.variableName);
      if (tags.typeName) tokenTable.typeName = tags.typeName;
    }
    spec.tokenTable = tokenTable;
    return StreamLanguage.define(spec);
  }

  function buatExtensionCodeMirror() {
    var cm = S.cm, L = cm && cm.language, lint = cm && cm.lint, ac = cm && cm.autocomplete;
    if (!cm || !L) throw new Error('Paket CodeMirror Acode tidak tersedia');
    var ext = [buatStreamUnicorn(cm)];
    var tags = cm.lezer && cm.lezer.tags;
    if (L.HighlightStyle && L.syntaxHighlighting && tags) {
      var gaya = [];
      function warna(tag, style) { if (tag) gaya.push({ tag: tag, ...style }); }
      warna(tags.keyword, { color: '#ff2d95', fontWeight: '700' });
      warna(tags.operator, { color: '#ff9ed2' });
      warna(tags.number, { color: '#ffe066' });
      warna(tags.string, { color: '#8affc1' });
      warna(tags.comment, { color: '#c58ab4', fontStyle: 'italic' });
      warna(tags.meta, { color: '#b98cff', fontWeight: '700' });
      warna(tags.function(tags.variableName), { color: '#ffe066', fontWeight: '600' });
      warna(tags.variableName, { color: '#ffc9e6' });
      warna(tags.typeName, { color: '#ff6bb5' });
      warna(tags.atom, { color: '#ff9ed2' });
      warna(tags.constant(tags.variableName), { color: '#ffe066' });
      warna(tags.punctuation, { color: '#ffb3de' });
      ext.push(L.syntaxHighlighting(L.HighlightStyle.define(gaya)));
    }
    if (lint && lint.linter && lint.lintGutter) {
      var pemeriksa = lint.linter(function (view) {
        if (bacaBackend() === 'native') return [];
        var ds = Unicorn.diagnostik(view.state.doc.toString(), { mode: MODE_KOMPILER }), out = [];
        for (var i = 0; i < ds.length; i++) {
          var d = ds[i], row = Math.max(1, Math.min(view.state.doc.lines, (d.row || 0) + 1));
          var ln = view.state.doc.line(row), from = Math.min(ln.to, ln.from + Math.max(0, d.column || 0));
          var to = Math.min(ln.to, Math.max(from + 1, ln.from + (d.endColumn || ((d.column || 0) + 1))));
          out.push({ from: from, to: to, severity: d.type === 'warning' ? 'warning' : 'error', message: d.text });
        }
        return out;
      }, { delay: 240 });
      ext.push(lint.lintGutter(), pemeriksa);
    }
    if (L.foldService && L.foldGutter) {
      var buka = /^\s*(?::(?:jika|selama|fungsi)\b|program\b)/;
      var tutup = /^\s*(?::tutup\s*:|:selesai\b|:akhir\b)/;
      ext.push(L.foldService.of(function (state, lineStart, lineEnd) {
        var line = state.doc.lineAt(lineStart);
        if (!buka.test(line.text)) return null;
        var depth = 1;
        for (var n = line.number + 1; n <= state.doc.lines; n++) {
          var next = state.doc.line(n);
          if (buka.test(next.text)) depth++;
          else if (tutup.test(next.text)) {
            depth--;
            if (!depth && next.from > lineEnd) return { from: lineEnd, to: next.from };
          }
        }
        return null;
      }));
      ext.push(L.foldGutter());
    }
    if (L.indentService && L.indentService.of) {
      ext.push(L.indentService.of(function (context, pos) {
        var state = context.state, line = state.doc.lineAt(pos), nomor = line.number;
        if (nomor <= 1) return 0;
        var sebelumnya = state.doc.line(nomor - 1), teks = sebelumnya.text;
        var spasi = /^\s*/.exec(teks)[0], tabSize = state.tabSize || 4, dasar = 0;
        for (var z = 0; z < spasi.length; z++) dasar += spasi.charAt(z) === '\t' ? tabSize : 1;
        var bersih = teks.replace(/#.*$/, '').trim();
        if (/^(?:program\b|:fungsi\b|:jika\b|:selama\b|:lainnya\s*:?)/.test(bersih) && /:\s*$/.test(bersih)) dasar += context.unit || 4;
        var barisKini = line.text.replace(/^\s*/, '');
        if (/^:(?:tutup|lainnya|selesai|akhir)\b/.test(barisKini)) dasar = Math.max(0, dasar - (context.unit || 4));
        return dasar;
      }));
    }
    if (L.indentOnInput) ext.push(L.indentOnInput());
    if (ac && ac.autocompletion) {
      var sumber = function (context) {
        var m = context.matchBefore(/[A-Za-z_][A-Za-z0-9_]*/);
        if (!m && !context.explicit) return null;
        var pref = m ? m.text.toLowerCase() : '';
        var opsi = [];
        for (var i = 0; i < KATA_LENGKAP.length; i++) {
          var k = KATA_LENGKAP[i];
          if (k.toLowerCase().indexOf(pref) !== 0) continue;
          opsi.push({ label: k, type: FUNGSI_MATEMATIKA.indexOf(k) >= 0 ? 'function' : 'keyword', detail: FUNGSI_MATEMATIKA.indexOf(k) >= 0 ? 'matematika Unicorn' : 'bahasa Unicorn' });
        }
        for (var j = 0; j < SNIPPET.length; j++) if (SNIPPET[j][0].toLowerCase().indexOf(pref) === 0) {
          opsi.push({ label: SNIPPET[j][0], type: 'text', detail: SNIPPET[j][2], apply: SNIPPET[j][1].replace(/\$\{\d+:([^}]*)\}/g, '$1').replace(/\$0/g, '') });
        }
        return opsi.length ? { from: m ? m.from : context.pos, options: opsi, validFor: /^[A-Za-z0-9_]*$/ } : null;
      };
      ext.push(ac.autocompletion({ override: [sumber], activateOnTyping: true, maxRenderedOptions: 80 }));
    }
    return ext;
  }

  function daftarModeCodeMirror(options) {
    var em = window.editorManager;
    if (!em || em.isCodeMirror !== true) return false;
    var bahasa = acode.require('editorLanguages');
    S.cm = acode.require('codemirror');
    S.cmLanguages = bahasa;
    try { bahasa.unregister(MODE); } catch (e) {}
    bahasa.register(MODE, EXT_SEMUA, 'Unicorn', buatExtensionCodeMirror);
    S.cmTerdaftar = true;
    return true;
  }

  function hapusMarkerDiagnostik(session, entry) {
    if (!session || !entry) return;
    try { for (var i = 0; i < entry.markers.length; i++) session.removeMarker(entry.markers[i]); } catch (e) {}
    entry.markers = [];
  }
  function terapkanDiagnostik(session, daftar) {
    if (!session) return;
    var emCM = window.editorManager, viewCM = emCM && emCM.isCodeMirror === true && emCM.editor;
    if (viewCM && S.cm && S.cm.lint && S.cm.lint.setDiagnostics && viewCM.state && viewCM.dispatch) {
      try {
        var doc = viewCM.state.doc, hasilCM = [];
        for (var ci = 0; ci < (daftar || []).length; ci++) {
          var cd = daftar[ci], cn = Math.max(1, Math.min(doc.lines, (cd.row || 0) + 1));
          var cl = doc.line(cn), cf = Math.min(cl.to, cl.from + Math.max(0, cd.column || 0));
          var ct = Math.min(cl.to, Math.max(cf + 1, cl.from + (cd.endColumn || ((cd.column || 0) + 1))));
          hasilCM.push({ from: cf, to: ct, severity: cd.type === 'warning' ? 'warning' : 'error', message: cd.text });
        }
        S.cm.lint.setDiagnostics(viewCM, hasilCM);
        return;
      } catch (eCM) { /* lanjut ke kompatibilitas Ace jika tersedia */ }
    }
    var entry = null;
    for (var i = 0; i < S.diagBindings.length; i++) if (S.diagBindings[i].session === session) { entry = S.diagBindings[i]; break; }
    if (!entry) { entry = { session: session, markers: [], timer: 0, handler: null }; S.diagBindings.push(entry); }
    hapusMarkerDiagnostik(session, entry);
    try {
      if (session.setAnnotations) {
        var lama = session.getAnnotations ? session.getAnnotations() : [];
        var tetap = lama.filter(function (a) { return !a.__unicorn; });
        var baru = (daftar || []).map(function (d) { return { row: d.row, column: d.column, text: d.text, type: d.type || 'error', __unicorn: true }; });
        session.setAnnotations(tetap.concat(baru));
      }
    } catch (e1) {}
    try {
      var A = window.ace, Range = A && A.require ? A.require('ace/range').Range : null;
      if (Range && session.addMarker) for (var j = 0; j < (daftar || []).length; j++) {
        var d = daftar[j], end = Math.max((d.column || 0) + 1, d.endColumn || 0);
        var id = session.addMarker(new Range(d.row, d.column || 0, d.row, end), d.type === 'warning' ? 'uc-warning-marker' : 'uc-error-marker', 'text', false);
        entry.markers.push(id);
      }
    } catch (e2) {}
  }
  function pasangDiagnostikLive(f) {
    if (!f || !f.session || EXT_JALAN.indexOf(ekstensi(f)) < 0) return;
    if (bacaBackend() === 'native') { terapkanDiagnostik(f.session, []); return; }
    if (window.editorManager && window.editorManager.isCodeMirror === true) return; // linter terpasang sebagai extension CodeMirror 6
    var session = f.session, ada = false;
    for (var i = 0; i < S.diagBindings.length; i++) if (S.diagBindings[i].session === session) { ada = true; break; }
    if (ada) return;
    var entry = { session: session, markers: [], timer: 0, handler: null };
    entry.handler = function () {
      if (entry.timer) clearTimeout(entry.timer);
      entry.timer = setTimeout(function () {
        entry.timer = 0;
        try { terapkanDiagnostik(session, Unicorn.diagnostik(session.getValue(), { mode: bacaModeCompiler() })); }
        catch (e) { terapkanDiagnostik(session, [{ row: 0, column: 0, endColumn: 1, text: 'Pemeriksaan kode gagal: ' + pesanGalatIndonesia(e.message), type: 'error' }]); }
      }, 220);
    };
    S.diagBindings.push(entry);
    try { session.on('change', entry.handler); } catch (e1) {}
    entry.handler();
  }

  /* ---------- tombol run + ikon + mode per-file ---------- */

  function tombolHeader() {
    // Cari aksi Run yang benar-benar berada di toolbar Acode; jangan mengambil
    // tombol tersembunyi atau ikon play lain dari panel/plugin lain.
    var daftar = document.querySelectorAll('header [action="run"], header [data-action="run"], .toolbar [action="run"], .toolbar [data-action="run"], [data-toolbar] [action="run"]');
    for (var i = 0; i < daftar.length; i++) {
      var b = daftar[i].closest ? (daftar[i].closest('button') || daftar[i]) : daftar[i];
      if (!b || (b.closest && b.closest('.uc-overlay'))) continue;
      var r = b.getBoundingClientRect ? b.getBoundingClientRect() : null;
      var st = window.getComputedStyle ? window.getComputedStyle(b) : null;
      if (r && r.width >= 28 && r.height >= 28 && (!st || (st.display !== 'none' && st.visibility !== 'hidden' && Number(st.opacity || 1) > 0.05))) return b;
    }
    return null;
  }
  function aturPosisiFab() {
    if (!S.fab) return;
    var inset = 0, vv = window.visualViewport;
    try {
      if (vv && typeof window.innerHeight === 'number') {
        inset = Math.max(0, window.innerHeight - vv.height - (vv.offsetTop || 0));
        // Small differences are viewport rounding, not an open soft keyboard.
        if (inset < 90) inset = 0;
      }
    } catch (e) { inset = 0; }
    S.fab.style.setProperty('--uc-keyboard-inset', Math.round(inset) + 'px');
  }
  function perbaruiTombol() {
    var f = aktif(), boleh = bisaJalan(f), b = tombolHeader();
    var labelLama = document.querySelectorAll('.uc-run-label');
    for (var li = 0; li < labelLama.length; li++) if (labelLama[li].parentNode) labelLama[li].parentNode.removeChild(labelLama[li]);
    S.runLabel = null;
    if (b && boleh) {
      b.setAttribute('title', 'Jalankan program Unicorn (Ctrl+Alt+R)');
      b.setAttribute('aria-label', 'Jalankan program Unicorn');
    }
    // Tombol bawaan hanya dianggap tersedia jika nyata-nyata terlihat di toolbar.
    // Kalau tidak ada, tombol floating milik Unicorn wajib tampil.
    var konsolTerbuka = !!(konsol && konsol.terbuka);
    if (S.fab) {
      S.fab.style.display = (boleh && !b && !konsolTerbuka) ? 'flex' : 'none';
      S.fab.disabled = !boleh;
      aturPosisiFab();
    }
  }
  function segarkanFile(f) {
    if (!f) return;
    var e = ekstensi(f);
    if (EXT_SEMUA.indexOf(e) >= 0) {
      try {
        if (window.editorManager && window.editorManager.isCodeMirror === true && f.setMode) f.setMode(MODE);
        else {
          var s = f.session;
          if (s && s.getMode && s.getMode().$id !== MODE_ID) s.setMode(MODE_ID);
        }
      } catch (e1) { /* abaikan */ }
    }
    if (EXT_JALAN.indexOf(e) >= 0) {
      try { f.writeCanRun(function () { return true; }); } catch (e2) { /* abaikan */ }
      pasangDiagnostikLive(f);
    }
    setTimeout(perbaruiTombol, 30); setTimeout(perbaruiTombol, 300); setTimeout(perbaruiTombol, 900);
  }
  function segarkanSemua() {
    var em = window.editorManager;
    if (!em) return;
    var fl = em.files || [];
    for (var i = 0; i < fl.length; i++) segarkanFile(fl[i]);
    segarkanFile(em.activeFile);
  }
  function klikRun(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (!t.closest('[action="run"], [data-action="run"], .play_arrow')) return;
    if (!bisaJalan(aktif())) return;
    e.preventDefault(); e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    jalankanAktif();
  }

  var PONY_RE = /\.(?:unh?|vie)\s*$/i;
  function tandaiIkon() {
    S.timerIkon = 0;
    var els = document.querySelectorAll('[class~="file"], [class*="file_type_"]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest && el.closest('.uc-overlay')) continue;
      var box = el.closest ? el.closest('li, .tile, .tab, [data-name]') : null;
      var nama = '';
      if (box) {
        nama = box.getAttribute('data-name') || '';
        if (!nama) { var tx = box.querySelector('.text'); nama = tx ? tx.textContent : (box.textContent || ''); }
      }
      nama = nama.split('\n')[0].trim();
      var ext = /\.([^.\/\s]+)$/.exec(nama);
      ext = ext ? ext[1].toLowerCase() : '';
      el.classList.remove('uc-pony', 'uc-file-icon', 'uc-file-un', 'uc-file-unh', 'uc-file-vie');
      if (PONY_RE.test(nama) && IKON_BERKAS[ext]) el.classList.add('uc-file-icon', 'uc-file-' + ext);
    }
  }
  function jadwalIkon() { if (!S.timerIkon) S.timerIkon = setTimeout(tandaiIkon, 120); }

  /* ---------- autocomplete ---------- */
  function buatCompleter() {
    return {
      id: 'unicorn',
      getCompletions: function (editor, session, pos, prefix, cb) {
        if (!session.getMode || session.getMode().$id !== MODE_ID) return cb(null, []);
        var line = session.getLine(pos.row);
        var adaTitikDua = line.charAt(pos.column - prefix.length - 1) === ':';
        var hasil = [], i;
        for (i = 0; i < SNIPPET.length; i++) {
          var sn = SNIPPET[i][1];
          if (adaTitikDua && sn.charAt(0) === ':') sn = sn.substring(1);
          hasil.push({ caption: SNIPPET[i][0], snippet: sn, meta: SNIPPET[i][2], score: 1000 });
        }
        for (i = 0; i < KATA_LENGKAP.length; i++) {
          var kata = KATA_LENGKAP[i], idxMat = FUNGSI_MATEMATIKA.indexOf(kata);
          if (idxMat >= 0) {
            var tanpaArgumen = kata === 'des_pi' || kata === 'des_e' || kata === 'des_tau';
            hasil.push({ caption: kata, snippet: kata + (tanpaArgumen ? '()' : '(${1:nilai})'), meta: 'matematika', score: 950 });
          } else hasil.push({ caption: kata, value: kata, meta: 'unicorn', score: 800 });
        }
        cb(null, hasil);
      }
    };
  }

  /* ============================ 4. SIKLUS HIDUP ============================ */
  function coba(nama, fn, gagal) {
    try { fn(); } catch (e) { gagal.push(nama + ': ' + (e && e.message ? e.message : e)); }
  }

  function init(baseUrl, page, options) {
    S.unmounted = false;
    var gagal = [];
    try { var paths = pluginRuntimePaths(baseUrl); S.pluginRoot = paths.pluginRoot; S.runtimeRoot = paths.runtimeRoot; S.cacheRoot = paths.cacheRoot; } catch (pathError) { S.runtimeRoot = ''; S.cacheRoot = ''; }
    coba('paket-ikon', function () { pasangPaketIkon(baseUrl, options); }, gagal);
    coba('mode', function () {
      var em = window.editorManager;
      if (em && em.isCodeMirror === true) {
        if (!daftarModeCodeMirror(options)) throw new Error('EditorLanguages CodeMirror tidak dapat didaftarkan');
      } else {
        var A = window.ace;
        if (!A || !A.define) throw new Error('Ace maupun CodeMirror tidak ditemukan');
        daftarkanMode(A);
        var am = acode.require('aceModes');
        try { am.removeMode(MODE); } catch (e) { /* belum ada */ }
        am.addMode(MODE, EXT_SEMUA, 'Unicorn');
      }
    }, gagal);
    coba('gaya', function () {
      S.gaya = document.createElement('style');
      S.gaya.id = 'unicorn-gaya';
      S.gaya.textContent = CSS;
      document.head.appendChild(S.gaya);
      S.fab = document.createElement('button');
      S.fab.type = 'button';
      S.fab.className = 'uc-fab';
      S.fab.innerHTML = svgIkon('play');
      S.fab.setAttribute('aria-label', 'Jalankan program Unicorn');
      S.fab.setAttribute('title', 'Jalankan program Unicorn (Ctrl+Alt+R)');
      S.fab.setAttribute('data-unicorn-run', 'true');
      S.fab.addEventListener('click', function (e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        if (e && e.stopImmediatePropagation) e.stopImmediatePropagation();
        if (!S.fab || S.fab.disabled || !bisaJalan(aktif())) return;
        jalankanAktif();
      });
      document.body.appendChild(S.fab);
      S.viewportHandler = aturPosisiFab;
      window.addEventListener('resize', S.viewportHandler, false);
      window.addEventListener('orientationchange', S.viewportHandler, false);
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', S.viewportHandler, false);
        window.visualViewport.addEventListener('scroll', S.viewportHandler, false);
      }
      aturPosisiFab();
    }, gagal);
    coba('perintah', function () {
      var cmds = acode.require('commands');
      cmds.addCommand({ name: 'unicorn-jalankan', description: 'Unicorn: Jalankan file .un / .unh', bindKey: { win: 'Ctrl-Alt-R', mac: 'Command-Alt-R' }, exec: jalankanAktif });
      cmds.addCommand({ name: 'unicorn-contoh', description: 'Unicorn: Buat file contoh (halo.un)', exec: buatContoh });
      cmds.addCommand({ name: 'unicorn-tentang', description: 'Unicorn: Tentang plugin', exec: tentang });
      S.perintah = ['unicorn-jalankan', 'unicorn-contoh', 'unicorn-tentang'];
    }, gagal);
    coba('autocomplete', function () {
      if (window.editorManager && window.editorManager.isCodeMirror === true) return; // CodeMirror menerima completion source dari mode
      S.completer = buatCompleter();
      var lt = window.ace && window.ace.require ? window.ace.require('ace/ext/language_tools') : null;
      if (lt && lt.addCompleter) lt.addCompleter(S.completer);
      var ed = window.editorManager && window.editorManager.editor;
      if (ed && ed.completers && ed.completers.indexOf(S.completer) < 0) ed.completers.push(S.completer);
    }, gagal);
    coba('tombol-run', function () {
      document.addEventListener('click', klikRun, true);
      S.stdinHandler = function (e) {
        if (!e || e.key !== 'Enter' || e.shiftKey || !e.target || !e.target.matches || !e.target.matches('.uc-overlay .uc-stdin textarea')) return;
        if (!konsol || !konsol.proses) return;
        e.preventDefault();
        kirimMasukanNative(konsol).catch(function (inputError) { kabar('Masukan VieUnicorn: ' + (inputError && inputError.message || inputError)); });
      };
      document.addEventListener('keydown', S.stdinHandler, true);
      var em = window.editorManager;
      var ev = ['switch-file', 'file-loaded', 'new-file', 'rename-file'];
      for (var i = 0; i < ev.length; i++) { em.on(ev[i], segarkanFile); S.penangan.push([ev[i], segarkanFile]); }
    }, gagal);
    coba('ikon', function () {
      S.obs = new MutationObserver(jadwalIkon);
      S.obs.observe(document.body, { childList: true, subtree: true });
      jadwalIkon();
    }, gagal);
    coba('segarkan', segarkanSemua, gagal);
    if (gagal.length) kabar('Unicorn: sebagian gagal \u2192 ' + gagal.join(' | '));
  }

  function bersihkan() {
    S.unmounted = true;
    try {
      var active = S.nativeProcesses.slice();
      for (var np = 0; np < active.length; np++) mintaStopNative(active[np]);
    } catch (eNative) {}
    try { document.removeEventListener('click', klikRun, true); } catch (e) {}
    try { if (S.stdinHandler) document.removeEventListener('keydown', S.stdinHandler, true); } catch (eStdin) {}
    S.stdinHandler = null;
    try {
      var em = window.editorManager;
      for (var i = 0; i < S.penangan.length; i++) em.off(S.penangan[i][0], S.penangan[i][1]);
    } catch (e1) {}
    try { if (S.obs) S.obs.disconnect(); } catch (e2) {}
    try {
      if (S.viewportHandler) {
        window.removeEventListener('resize', S.viewportHandler, false);
        window.removeEventListener('orientationchange', S.viewportHandler, false);
        if (window.visualViewport) {
          window.visualViewport.removeEventListener('resize', S.viewportHandler, false);
          window.visualViewport.removeEventListener('scroll', S.viewportHandler, false);
        }
      }
    } catch (eViewport) {}
    S.viewportHandler = null;
    try {
      for (var d = 0; d < S.diagBindings.length; d++) {
        var db = S.diagBindings[d];
        if (db.timer) clearTimeout(db.timer);
        if (db.handler && db.session.off) db.session.off('change', db.handler);
        hapusMarkerDiagnostik(db.session, db);
        if (db.session.setAnnotations && db.session.getAnnotations) db.session.setAnnotations(db.session.getAnnotations().filter(function (a) { return !a.__unicorn; }));
      }
      S.diagBindings = [];
    } catch (ed) {}
    try { var cmds = acode.require('commands'); for (var j = 0; j < S.perintah.length; j++) cmds.removeCommand(S.perintah[j]); } catch (e3) {}
    try { if (S.cmLanguages && S.cmTerdaftar) S.cmLanguages.unregister(MODE); } catch (e4a) {}
    S.cmTerdaftar = false; S.cm = null; S.cmLanguages = null;
    try { acode.require('aceModes').removeMode(MODE); } catch (e4) {}
    try { if (S.gaya && S.gaya.parentNode) S.gaya.parentNode.removeChild(S.gaya); } catch (e5) {}
    try { if (S.fab && S.fab.parentNode) S.fab.parentNode.removeChild(S.fab); } catch (e6) {}
    try { if (S.fileIconRegistration && S.fileIconRegistration.dispose) S.fileIconRegistration.dispose(); } catch (eIcon) {}
    S.fileIconRegistration = null;
    try { if (S.runLabel && S.runLabel.parentNode) S.runLabel.parentNode.removeChild(S.runLabel); } catch (eLabel) {}
    S.runLabel = null;
    try { hapusBack(STACK_PENGATURAN); hapusBack(STACK_KONSOL); } catch (eStack) {}
    try { if (konsol && konsol.el.parentNode) konsol.el.parentNode.removeChild(konsol.el); } catch (e7) {}
    var p = document.querySelectorAll('.uc-pony, .uc-file-icon, .uc-file-un, .uc-file-unh, .uc-file-vie');
    for (var k = 0; k < p.length; k++) p[k].classList.remove('uc-pony', 'uc-file-icon', 'uc-file-un', 'uc-file-unh', 'uc-file-vie');
  }

  if (typeof acode === 'undefined') {
    return { Unicorn: Unicorn, daftarkanMode: daftarkanMode, kelasKata: kelasKata, SNIPPET: SNIPPET, KATA_LENGKAP: KATA_LENGKAP, CSS: CSS, PONY_URI: PONY_URI, IKON_BERKAS: IKON_BERKAS };
  }
  acode.setPluginInit(ID, function (baseUrl, page, options) { bacaBackend(); bacaModeCompiler(); init(baseUrl, page, options || {}); }, {
    list: [
      { key: 'backend', text: 'Mesin eksekusi', info: 'Bawaan: mesin VieUnicorn ARM64 yang sudah dibundel. Bisa dipakai offline dan hasilnya muncul di sini tanpa buka tab Terminal.', select: [['native', 'Mesin VieUnicorn penuh (ARM64)'], ['mini', 'Mode mini (fitur terbatas)']], value: 'native' },
      { key: 'compilerMode', text: 'Mode pemeriksaan kode mini', info: 'Cuma berlaku di mode mini. Mode penuh memakai pemeriksaan dari mesin VieUnicorn.', select: [['penuh', 'Pemeriksaan penuh'], ['menengah', 'Menengah'], ['ketat', 'Kontrol ketat']], value: 'penuh' }
    ],
    cb: function (key, value) { if (key === 'compilerMode') simpanModeCompiler(value); else if (key === 'backend') simpanBackend(value); }
  });
  acode.setPluginUnmount(ID, bersihkan);
})();
