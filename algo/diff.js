/* 伪代码比对引擎：归一化 + 逐词 LCS */
(function () {
  'use strict';

  const FULL = {
    '（': '(', '）': ')', '［': '[', '］': ']', '｛': '{', '｝': '}',
    '，': ',', '。': '.', '：': ':', '；': ';', '、': ',',
    '＋': '+', '－': '-', '＊': '*', '／': '/', '＝': '=',
    '＜': '<', '＞': '>', '！': '!', '｜': '|', '＆': '&',
    '　': ' ', '“': '"', '”': '"', '‘': "'", '’': "'",
    '→': '->', '−': '-', '–': '-', '—': '-'
  };
  const SYM = { '≤': '<=', '≦': '<=', '≥': '>=', '≧': '>=', '≠': '!=', '×': '*', '÷': '/', '∞': 'inf' };
  const OP_TOKEN = /^(<=|>=|!=|==|<-|\+\+|--|&&|\|\|)$/;
  const DROP_ALWAYS = new Set([';', ',', ':', '.']);
  const DROP_LOOSE = new Set(['then', 'do', 'begin', 'end', '*', '⌊', '⌋', '⌈', '⌉']);

  function stripComment(line) {
    const trimmed = line.trimStart();
    if (trimmed.startsWith('//') || trimmed.startsWith('#')) return '';
    const idx = line.indexOf('//');
    if (idx >= 0) {
      const rest = line.slice(idx + 2);
      if (/[一-鿿]/.test(rest)) return line.slice(0, idx);
    }
    const hi = line.indexOf('#');
    if (hi >= 0 && /[一-鿿]/.test(line.slice(hi + 1))) return line.slice(0, hi);
    return line;
  }

  const TOKEN_RE = /\d+(?:\.\d+)?|[A-Za-z_][A-Za-z0-9_]*|<=|>=|!=|==|<-|\+\+|--|&&|\|\||\s+|[\s\S]/gu;

  function tokenizeLine(raw, loose) {
    const text = stripComment(raw);
    const out = [];
    TOKEN_RE.lastIndex = 0;
    let m;
    while ((m = TOKEN_RE.exec(text)) !== null) {
      const tok = m[0];
      if (!tok || /^\s+$/.test(tok)) continue;
      let n = tok;
      if (n === '←' || n === '⟵' || n === '⟸') n = loose ? '=' : '<-';
      else if (SYM[n]) n = SYM[n];
      else if (FULL[n]) n = FULL[n];
      if (!OP_TOKEN.test(n)) n = n.toLowerCase();
      let drop = DROP_ALWAYS.has(n);
      if (!drop && loose && DROP_LOOSE.has(n)) drop = true;
      if (drop) continue;
      out.push({ raw: tok, norm: n, start: m.index, end: m.index + tok.length, matched: false, line: 0 });
    }
    return out;
  }

  function splitLines(code) { return String(code || '').replace(/\r/g, '').split('\n'); }

  function compare(userCode, refCode, loose) {
    const uRaw = splitLines(userCode);
    const rRaw = splitLines(refCode);
    const uLines = uRaw.map(raw => ({ raw, toks: tokenizeLine(raw, loose), status: 'empty' }));
    const rLines = rRaw.map(raw => ({ raw, toks: tokenizeLine(raw, loose), status: 'empty' }));

    const uFlat = [], rFlat = [];
    uLines.forEach((ln, li) => ln.toks.forEach(t => { t.line = li; uFlat.push(t); }));
    rLines.forEach((ln, li) => ln.toks.forEach(t => { t.line = li; rFlat.push(t); }));

    const N = uFlat.length, M = rFlat.length;
    const W = M + 1;
    const dp = new Int32Array((N + 1) * W);
    for (let i = 1; i <= N; i++) {
      const ui = uFlat[i - 1].norm;
      for (let j = 1; j <= M; j++) {
        if (ui === rFlat[j - 1].norm) dp[i * W + j] = dp[(i - 1) * W + (j - 1)] + 1;
        else {
          const a = dp[(i - 1) * W + j], b = dp[i * W + (j - 1)];
          dp[i * W + j] = a >= b ? a : b;
        }
      }
    }
    let i = N, j = M, matched = 0;
    while (i > 0 && j > 0) {
      if (uFlat[i - 1].norm === rFlat[j - 1].norm) {
        uFlat[i - 1].matched = true;
        rFlat[j - 1].matched = true;
        matched++; i--; j--;
      } else if (dp[(i - 1) * W + j] >= dp[i * W + (j - 1)]) i--;
      else j--;
    }

    const unmatchedU = N - matched, unmatchedR = M - matched;
    const precision = N ? matched / N : 0;
    const recall = M ? matched / M : 0;
    const score = (N && M && (precision + recall) > 0)
      ? Math.round(200 * precision * recall / (precision + recall)) : 0;

    uLines.forEach(ln => {
      if (!ln.toks.length) { ln.status = 'empty'; return; }
      ln.status = ln.toks.every(t => t.matched) ? 'ok' : 'err';
    });
    rLines.forEach(ln => {
      if (!ln.toks.length) { ln.status = 'empty'; return; }
      ln.status = ln.toks.every(t => t.matched) ? 'ok' : 'miss';
    });

    return {
      score, matched, totalU: N, totalR: M, unmatchedU, unmatchedR, precision, recall,
      uLines, rLines, perfect: N > 0 && unmatchedU === 0 && unmatchedR === 0
    };
  }

  window.PseudoDiff = { compare, tokenizeLine, splitLines };
})();
