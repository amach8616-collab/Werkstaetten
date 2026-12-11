/* Zugangscode für die Werkstätten (Autor: Alexander Machleid).
   Leichter Schutz im Browser: hält Zufallsbesucher fern, ist aber kein Ersatz für ein echtes Login.
   Neue Codes: Seite „code-erzeugen.html“ öffnen und die Zeile unten in CODES eintragen. Groß-/Kleinschreibung ist egal. */
(function () {
  var CODES = [
    'bdb6f2880a795eda02a5c9717e14c26fc9cc4a722b59922c206ea37ef52beb06' /* Hauptcode */
  ];
  function sha256(s) {
    var K = [], H = [], i, j, m = 1, p, w = [], a, b, c, d, e, f, g, h, t1, t2, x, y;
    function fr(v) { return ((v - Math.floor(v)) * 4294967296) | 0; }
    function r(v, n) { return (v >>> n) | (v << (32 - n)); }
    for (i = 2; K.length < 64; i++) { for (p = 2; p * p <= i; p++) if (i % p === 0) break; if (p * p > i) { K.push(fr(Math.pow(i, 1 / 3))); if (H.length < 8) H.push(fr(Math.pow(i, 0.5))); } }
    var bytes = unescape(encodeURIComponent(s)), n = bytes.length, words = [];
    for (i = 0; i < ((((n + 8) >> 6) + 1) << 4); i++) words[i] = 0;
    for (i = 0; i < n; i++) words[i >> 2] |= bytes.charCodeAt(i) << (24 - (i % 4) * 8);
    words[n >> 2] |= 0x80 << (24 - (n % 4) * 8);
    words[(((n + 8) >> 6) << 4) + 15] = n * 8;
    for (j = 0; j < words.length; j += 16) {
      w = words.slice(j, j + 16);
      for (i = 16; i < 64; i++) { x = w[i - 15]; y = w[i - 2]; w[i] = (w[i - 16] + (r(x, 7) ^ r(x, 18) ^ (x >>> 3)) + w[i - 7] + (r(y, 17) ^ r(y, 19) ^ (y >>> 10))) | 0; }
      a = H[0]; b = H[1]; c = H[2]; d = H[3]; e = H[4]; f = H[5]; g = H[6]; h = H[7];
      for (i = 0; i < 64; i++) {
        t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H = [(H[0] + a) | 0, (H[1] + b) | 0, (H[2] + c) | 0, (H[3] + d) | 0, (H[4] + e) | 0, (H[5] + f) | 0, (H[6] + g) | 0, (H[7] + h) | 0];
    }
    return H.map(function (v) { return ('00000000' + (v >>> 0).toString(16)).slice(-8); }).join('');
  }
  var KEY = 'werkstatt-zugang';
  function hashOf(code) { return sha256('werkstatt|' + String(code).trim().toLowerCase()); }
  function ok() { try { return CODES.indexOf(localStorage.getItem(KEY)) >= 0; } catch (e) { return false; } }
  window.WK = {
    hash: hashOf,
    ok: ok,
    login: function (code) { var h = hashOf(code); if (CODES.indexOf(h) < 0) return false; try { localStorage.setItem(KEY, h); } catch (e) {} return true; },
    logout: function () { try { localStorage.removeItem(KEY); } catch (e) {} }
  };
  var isIndex = /(^|\/)(index\.html)?$/.test(location.pathname) || /code-erzeugen\.html$/.test(location.pathname);
  if (!isIndex && !ok()) {
    var base = location.href.replace(/[^\/]*([?#].*)?$/, '');
    location.replace(base + 'index.html');
  }
})();
