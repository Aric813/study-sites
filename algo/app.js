/* 算法分析与设计 · 期末冲刺 —— 交互逻辑 */
(function () {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const KNOWLEDGE = window.KNOWLEDGE || [];
  const PSEUDO = window.PSEUDO || [];
  const PSEUDO_ANNOT = window.PSEUDO_ANNOT || {};
  const QUIZ = window.QUIZ || [];
  const MOCK = window.MOCK || [];
  const PRACTICE = window.PRACTICE || [];

  const CH_NAME = {
    ch1: '第1章 概述', ch2: '第2章 递归与分治', ch3: '第3章 动态规划',
    ch4: '第4章 贪心', ch5: '第5章 图算法 I', ch6: '第6章 图算法 II',
    ch7: '第7章 堆与下限', ch8: '补充 回溯/分支限界', misc: '综合'
  };
  const LV_NAME = { 1: '基础', 2: '进阶', 3: '挑战' };
  const TYPE_NAME = { single: '选择', tf: '判断', fill: '填空', calc: '计算', short: '简答' };

  /* ================= 进度存储 ================= */
  const KEY = 'algo-exam-progress-v1';
  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { progress = {}; }
  progress.sections = progress.sections || {};
  progress.pseudo = progress.pseudo || {};
  progress.practice = progress.practice || {};

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch (e) { /* ignore */ }
    updateStats();
  }
  function prec(id) {
    return progress.pseudo[id] || { attempts: 0, best: 0, mastered: false };
  }
  function reviewedCount() { return Object.keys(progress.sections).filter(k => progress.sections[k]).length; }
  function totalSections() { return KNOWLEDGE.reduce((a, c) => a + c.sections.length, 0); }
  function masteredCount() { return PSEUDO.filter(p => prec(p.id).mastered).length; }
  function attemptsCount() { return PSEUDO.reduce((a, p) => a + prec(p.id).attempts, 0); }

  function updateStats() {
    $('#stat-mastered').textContent = masteredCount();
    $('#stat-reviewed').textContent = reviewedCount();
    $('#stat-attempts').textContent = attemptsCount();
    $('#ov-chapters').textContent = KNOWLEDGE.length;
    $('#ov-pseudo').textContent = PSEUDO.length;
    $('#ov-quiz').textContent = QUIZ.length;
    $('#ov-mock').textContent = MOCK.length;
    $('#ov-practice').textContent = PRACTICE.length;
    $('#ov-reviewed').textContent = reviewedCount();
    $('#ov-reviewed-sub').textContent = '共 ' + totalSections() + ' 节';
    $('#ov-pseudo-sub').textContent = '已掌握 ' + masteredCount() + ' / ' + PSEUDO.length;
    $('#pseudo-total').textContent = PSEUDO.length + ' 题';
    $('#know-total').textContent = KNOWLEDGE.length + ' 章 · ' + totalSections() + ' 节';
    const pct = PSEUDO.length ? Math.round(masteredCount() / PSEUDO.length * 100) : 0;
    $('#ring-pct').textContent = pct + '%';
    const C = 2 * Math.PI * 52;
    const ring = $('#ring-fg');
    if (ring) {
      ring.style.strokeDasharray = C;
      ring.style.strokeDashoffset = C * (1 - pct / 100);
    }
  }

  /* ================= 视图切换 ================= */
  function switchView(v) {
    $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.view === v));
    $$('.view').forEach(s => s.classList.toggle('active', s.id === 'view-' + v));
    if (v === 'knowledge') renderKnowledge();
    if (v === 'pseudo') renderPseudoList() || renderPseudoPanel();
    if (v === 'mock') renderMock();
    if (v === 'practice') renderPractice();
    if (v === 'quiz') renderQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $$('.tab').forEach(t => t.addEventListener('click', () => switchView(t.dataset.view)));
  $$('[data-goto]').forEach(b => b.addEventListener('click', () => switchView(b.dataset.goto)));

  /* ================= 知识点 ================= */
  let activeChapter = KNOWLEDGE.length ? KNOWLEDGE[0].id : '';
  let knowQuery = '';

  function htmlToText(html) {
    const d = document.createElement('div');
    d.innerHTML = html || '';
    return d.textContent || '';
  }
  function sectionText(sec) {
    let t = sec.title + ' ' + htmlToText(sec.html) + ' ' + (sec.tip || '') + ' ' + (sec.code || '');
    if (sec.table) t += ' ' + sec.table.head.join(' ') + ' ' + sec.table.rows.map(r => r.join(' ')).join(' ');
    return t;
  }
  function starHTML(n) {
    return '<span class="stars" title="重要度">' + '★'.repeat(n) + '☆'.repeat(3 - n) + '</span>';
  }
  function tableHTML(tb) {
    let h = '<table class="k-table"><thead><tr>';
    h += tb.head.map(x => '<th>' + esc(x) + '</th>').join('');
    h += '</tr></thead><tbody>';
    h += tb.rows.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('');
    return h + '</tbody></table>';
  }
  function sectionHTML(ch, sec, idx, withChapter) {
    const key = ch.id + ':' + idx;
    const done = !!progress.sections[key];
    let h = '<article class="sec-card" id="sec-' + key + '">';
    if (withChapter) h += '<div class="muted" style="font-size:11.5px;letter-spacing:.08em;margin-bottom:4px">' + esc(ch.title) + '</div>';
    h += '<div class="sec-head"><h3>' + esc(sec.title) + '</h3>' + starHTML(sec.star || 2);
    h += '<button class="review-btn' + (done ? ' done' : '') + '" data-sec="' + key + '">' + (done ? '✓ 已复习' : '标记已复习') + '</button>';
    h += '</div>';
    if (sec.html) h += sec.html;
    if (sec.table) h += tableHTML(sec.table);
    if (sec.code) h += '<div class="code-block"><pre>' + esc(sec.code) + '</pre></div>';
    if (sec.tip) h += '<div class="tip"><b>考点提示 · </b>' + sec.tip + '</div>';
    return h + '</article>';
  }

  function renderKnowledgeSidebar() {
    const box = $('#know-chapters');
    box.innerHTML = KNOWLEDGE.map(c => {
      const done = c.sections.filter((s, i) => progress.sections[c.id + ':' + i]).length;
      return '<button class="chap-btn' + (c.id === activeChapter && !knowQuery ? ' active' : '') + '" data-ch="' + c.id + '">' +
        '<span class="n">' + esc(c.num) + '</span><span>' + esc(c.title) + '</span>' +
        '<span class="cnt">' + done + '/' + c.sections.length + '</span></button>';
    }).join('');
    $$('.chap-btn', box).forEach(b => b.addEventListener('click', () => {
      activeChapter = b.dataset.ch;
      knowQuery = '';
      $('#know-search').value = '';
      renderKnowledge();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }));
  }

  function renderKnowledge() {
    renderKnowledgeSidebar();
    const box = $('#know-content');
    if (knowQuery.trim()) {
      const q = knowQuery.trim().toLowerCase();
      let out = '<div class="chapter-head"><h2>搜索结果</h2><p>关键词：' + esc(knowQuery.trim()) + '</p></div>';
      let count = 0;
      KNOWLEDGE.forEach(ch => {
        ch.sections.forEach((sec, i) => {
          if (sectionText(sec).toLowerCase().includes(q)) {
            count++;
            out += sectionHTML(ch, sec, i, true);
          }
        });
      });
      box.innerHTML = count ? out : '<div class="no-result">没有找到相关知识点，换个关键词试试。</div>';
    } else {
      const ch = KNOWLEDGE.find(c => c.id === activeChapter) || KNOWLEDGE[0];
      if (!ch) { box.innerHTML = ''; return; }
      let out = '<div class="chapter-head"><h2>' + esc(ch.title) + '</h2><p>' + esc(ch.subtitle || '') + '</p>';
      if (ch.supplement) out += '<div class="chapter-exam" style="background:var(--accent-soft);color:var(--accent-ink);border-color:#cfe0d8">补充模块：课件中没有对应 PPT，按教材标准内容整理</div>';
      if (ch.exam) out += '<div class="chapter-exam">' + esc(ch.exam) + '</div>';
      out += '</div>';
      out += ch.sections.map((sec, i) => sectionHTML(ch, sec, i, false)).join('');
      box.innerHTML = out;
    }
    bindReviewButtons(box);
  }

  function bindReviewButtons(root) {
    $$('.review-btn', root).forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.sec;
      progress.sections[k] = !progress.sections[k];
      if (!progress.sections[k]) delete progress.sections[k];
      save();
      b.classList.toggle('done', !!progress.sections[k]);
      b.textContent = progress.sections[k] ? '✓ 已复习' : '标记已复习';
      renderKnowledgeSidebar();
    }));
  }

  $('#know-search').addEventListener('input', e => {
    knowQuery = e.target.value;
    renderKnowledge();
  });

  /* ================= 伪代码比对 ================= */
  const { compare } = window.PseudoDiff;

  function renderDiffLines(lines, kind) {
    let out = '';
    lines.forEach((ln, idx) => {
      const hasComp = ln.toks.length > 0;
      if (!hasComp && !ln.raw.trim()) { out += '<div class="d-line"><span class="ln">' + (idx + 1) + '</span><span class="tx"> </span></div>'; return; }
      if (!hasComp) {
        out += '<div class="d-line"><span class="ln">' + (idx + 1) + '</span><span class="tx">' + esc(ln.raw) + '</span></div>';
        return;
      }
      let cls = 'd-line';
      if (kind === 'user' && ln.status === 'err') cls += ' err';
      if (kind === 'ref' && ln.status === 'miss') cls += ' miss';
      let html = '';
      let pos = 0;
      ln.toks.forEach(t => {
        if (t.start > pos) html += esc(ln.raw.slice(pos, t.start));
        if (!t.matched) {
          html += '<span class="' + (kind === 'user' ? 'wrong' : 'gap') + '">' + esc(ln.raw.slice(t.start, t.end)) + '</span>';
        } else {
          html += esc(ln.raw.slice(t.start, t.end));
        }
        pos = t.end;
      });
      if (pos < ln.raw.length) html += esc(ln.raw.slice(pos));
      out += '<div class="' + cls + '"><span class="ln">' + (idx + 1) + '</span><span class="tx">' + html + '</span></div>';
    });
    return out;
  }

  /* ================= 伪代码面板 ================= */
  let activePid = PSEUDO.length ? PSEUDO[0].id : '';
  let pMode = 'preview';
  let pAnnot = true;
  let pChapter = 'all';
  let sortMode = 'loose';
  let drafts = {};
  let lastResult = null;
  let lastUserCode = '';

  function currentProblem() { return PSEUDO.find(p => p.id === activePid) || PSEUDO[0]; }
  function filteredPseudo() {
    return pChapter === 'all' ? PSEUDO : PSEUDO.filter(p => p.ch === pChapter);
  }

  function renderPseudoList() {
    const box = $('#pseudo-list');
    const list = filteredPseudo();
    box.innerHTML = list.map(p => {
      const rec = prec(p.id);
      return '<button class="p-item' + (p.id === activePid ? ' active' : '') + '" data-pid="' + p.id + '">' +
        '<span class="dot' + (rec.mastered ? ' done' : '') + '"></span>' +
        '<span class="title">' + esc(p.title) + '</span>' +
        '<span class="lv">' + LV_NAME[p.level] + '</span></button>';
    }).join('');
    $$('.p-item', box).forEach(b => b.addEventListener('click', () => {
      if (pMode === 'write') {
        const ta = $('#p-textarea');
        if (ta) drafts[activePid] = ta.value;
      }
      activePid = b.dataset.pid;
      pMode = 'preview';
      renderPseudoPanel();
      renderPseudoList();
    }));
    const total = $('#pseudo-total');
    if (total) total.textContent = list.length + ' 题';
  }

  function headerHTML(p) {
    const rec = prec(p.id);
    let h = '<div class="p-head">';
    h += '<span class="badge ch">' + esc(CH_NAME[p.ch] || p.ch) + '</span>';
    h += '<span class="badge lv' + p.level + '">' + LV_NAME[p.level] + '</span>';
    if (rec.mastered) h += '<span class="badge mastered">已掌握</span>';
    h += '<span class="badge">最好 ' + rec.best + '% · ' + rec.attempts + ' 次</span>';
    h += '<h2>' + esc(p.title) + '</h2></div>';
    return h;
  }

  function keypointsHTML(p) {
    return '<div class="keypoints"><h4>关键得分点</h4><div class="kp-list">' +
      p.keypoints.map(k => '<span class="kp">' + esc(k) + '</span>').join('') + '</div></div>';
  }

  function renderPseudoPanel() {
    const box = $('#pseudo-panel');
    if (!box) return;
    const p = currentProblem();
    if (!p) { box.innerHTML = ''; return; }
    let h = '<div class="p-card">' + headerHTML(p);
    h += '<div class="p-problem"><b>题目 · </b>' + esc(p.problem) + '</div>';
    h += '<details class="hint-box"><summary>记忆锚点（想不出来时再看）</summary><p>' + esc(p.hint) + '</p></details>';

    if (pMode === 'preview') {
      h += keypointsHTML(p);
      const annot = PSEUDO_ANNOT[p.id];
      const showAnnot = !!annot && pAnnot;
      h += '<div class="answer-head"><span>参考答案' + (showAnnot ? ' · 逐行注释版' : ' · 纯代码') + '</span>' +
        (annot ? '<button class="annot-toggle" id="btn-annot">' + (showAnnot ? '看纯代码' : '看逐行注释') + '</button>' : '') + '</div>';
      h += '<div class="code-block"><pre>' + esc(showAnnot ? annot : p.code) + '</pre></div>';
      if (showAnnot) h += '<p class="annot-note">注释只帮助理解，默写时比对的是不含注释的纯代码。</p>';
      h += '<div class="p-actions"><button class="btn primary" id="btn-start">开始默写</button>' +
        '<span class="status">先看懂结构，再遮住答案默写</span></div>';
    } else if (pMode === 'write') {
      h += '<div class="write-area"><textarea id="p-textarea" spellcheck="false" placeholder="在这里默写伪代码…&#10;可以不写行号，缩进随意，注释和空行不计分。">' +
        esc(drafts[p.id] || '') + '</textarea>';
      h += '<div class="write-hint"><span>宽松比对：忽略 then/do、分号、乘号、取整括号，← 与 = 视为相同</span>' +
        '<span><kbd>Ctrl</kbd>+<kbd>Enter</kbd> 提交 · <kbd>Tab</kbd> 缩进</span></div></div>';
      h += '<div class="p-actions"><button class="btn primary" id="btn-submit">提交批改</button>' +
        '<button class="btn" id="btn-clear">清空</button>' +
        '<button class="btn ghost" id="btn-giveup">放弃并看答案</button>' +
        '<span class="status" id="write-status"></span></div>';
    } else {
      const res = lastResult;
      if (res) {
        const cls = res.score >= 100 ? 'ok' : res.score >= 70 ? 'mid' : 'bad';
        h += '<div class="result-top"><div class="score-big ' + cls + '">' + res.score + '<span style="font-size:16px">%</span></div>';
        h += '<div class="score-meta"><b>匹配 ' + res.matched + ' / ' + res.totalR + ' 个词</b><br>' +
          '漏写或写错 ' + res.unmatchedR + ' 个 · 多写 ' + res.unmatchedU + ' 个</div></div>';
        if (res.perfect) h += '<div class="done-banner">✓ 完全正确，已标记为「已掌握」</div>';
        h += '<div class="legend"><span><i style="background:#f6c9c1"></i>红色：写错或多写</span>' +
          '<span><i style="background:#f3ddb8"></i>黄色：漏写</span>' +
          '<span><i style="background:#e4f2e9"></i>绿色：正确</span></div>';
        h += '<div class="diff-box"><div class="diff-head"><span>你的答案</span><span>逐词比对</span></div><div class="diff-body">' +
          renderDiffLines(res.uLines, 'user') + '</div></div>';
        h += '<details class="ref-box"><summary>展开参考答案（黄色为漏写的词）</summary><div class="diff-box" style="margin-top:8px"><div class="diff-body">' +
          renderDiffLines(res.rLines, 'ref') + '</div></div></details>';
      }
      h += '<div class="explain-block"><h4>解析与易错点</h4><p>' + p.explain + '</p></div>';
      h += '<div class="p-actions"><button class="btn primary" id="btn-again">再默写一次</button>' +
        '<button class="btn" id="btn-next">下一题</button>' +
        '<button class="btn ghost" id="btn-back">回到题目概览</button></div>';
    }
    h += '</div>';
    box.innerHTML = h;
    bindPanelEvents(p);
  }

  function bindPanelEvents(p) {
    const annotBtn = $('#btn-annot');
    if (annotBtn) annotBtn.addEventListener('click', () => { pAnnot = !pAnnot; renderPseudoPanel(); });

    const start = $('#btn-start');
    if (start) start.addEventListener('click', () => { pMode = 'write'; renderPseudoPanel(); const ta = $('#p-textarea'); if (ta) ta.focus(); });

    const ta = $('#p-textarea');
    if (ta) {
      ta.addEventListener('input', () => { drafts[p.id] = ta.value; });
      ta.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); submitAnswer(p); }
        if (e.key === 'Tab') {
          e.preventDefault();
          const s = ta.selectionStart, en = ta.selectionEnd;
          ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(en);
          ta.selectionStart = ta.selectionEnd = s + 4;
          drafts[p.id] = ta.value;
        }
      });
    }
    const submit = $('#btn-submit');
    if (submit) submit.addEventListener('click', () => submitAnswer(p));
    const clear = $('#btn-clear');
    if (clear) clear.addEventListener('click', () => {
      const t = $('#p-textarea');
      if (t) { t.value = ''; drafts[p.id] = ''; t.focus(); }
    });
    const giveup = $('#btn-giveup');
    if (giveup) giveup.addEventListener('click', () => { pMode = 'preview'; renderPseudoPanel(); });

    const again = $('#btn-again');
    if (again) again.addEventListener('click', () => {
      drafts[p.id] = '';
      lastUserCode = '';
      pMode = 'write';
      renderPseudoPanel();
      const t = $('#p-textarea'); if (t) t.focus();
    });
    const next = $('#btn-next');
    if (next) next.addEventListener('click', () => {
      const list = filteredPseudo();
      const idx = list.findIndex(x => x.id === p.id);
      if (idx >= 0 && list.length > 1) {
        activePid = list[(idx + 1) % list.length].id;
        pMode = 'preview';
        renderPseudoPanel();
        renderPseudoList();
      }
    });
    const back = $('#btn-back');
    if (back) back.addEventListener('click', () => { pMode = 'preview'; renderPseudoPanel(); });
  }

  function submitAnswer(p) {
    const ta = $('#p-textarea');
    if (!ta) return;
    const code = ta.value;
    if (!code.trim()) {
      const st = $('#write-status');
      if (st) st.textContent = '先写点什么再提交吧。';
      return;
    }
    const res = compare(code, p.code, true);
    const rec = prec(p.id);
    rec.attempts = (rec.attempts || 0) + 1;
    rec.best = Math.max(rec.best || 0, res.score);
    if (res.perfect) rec.mastered = true;
    progress.pseudo[p.id] = rec;
    save();
    lastUserCode = code;
    drafts[p.id] = code;
    lastResult = res;
    pMode = 'result';
    renderPseudoPanel();
    renderPseudoList();
  }

  $$('#pseudo-filter .mini-pill').forEach(b => b.addEventListener('click', () => {
    $$('#pseudo-filter .mini-pill').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    pChapter = b.dataset.ch;
    const list = filteredPseudo();
    if (list.length && !list.some(x => x.id === activePid)) {
      activePid = list[0].id;
      pMode = 'preview';
      renderPseudoPanel();
    }
    renderPseudoList();
  }));

  /* ================= 其他题型 ================= */
  let quizChapter = 'all';
  let quizType = 'all';
  let quizQuery = '';

  function quizChapters() {
    const set = [];
    QUIZ.forEach(q => { if (!set.includes(q.ch)) set.push(q.ch); });
    return set;
  }

  function renderQuizFilters() {
    const chBox = $('#quiz-chapters');
    chBox.innerHTML = '<button class="pill active" data-ch="all">全部章节</button>' +
      quizChapters().map(c => '<button class="pill" data-ch="' + c + '">' + esc(CH_NAME[c] || c) + '</button>').join('');
    $$('.pill', chBox).forEach(b => b.addEventListener('click', () => {
      $$('.pill', chBox).forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      quizChapter = b.dataset.ch;
      renderQuiz();
    }));

    const tBox = $('#quiz-types');
    const types = ['all', 'single', 'tf', 'fill', 'calc', 'short'];
    tBox.innerHTML = types.map(t =>
      '<button class="pill' + (t === quizType ? ' active' : '') + '" data-t="' + t + '">' +
      (t === 'all' ? '全部题型' : TYPE_NAME[t]) + '</button>').join('');
    $$('.pill', tBox).forEach(b => b.addEventListener('click', () => {
      $$('.pill', tBox).forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      quizType = b.dataset.t;
      renderQuiz();
    }));
  }

  function renderQuiz() {
    renderQuizFilters();
    const q = quizQuery.trim().toLowerCase();
    const list = QUIZ.filter(item =>
      (quizChapter === 'all' || item.ch === quizChapter) &&
      (quizType === 'all' || item.type === quizType) &&
      (!q || (item.q + ' ' + (item.explain || '') + ' ' + (item.answer || '')).toLowerCase().includes(q))
    );
    $('#quiz-meta').textContent = '共 ' + list.length + ' 题' + (list.length !== QUIZ.length ? '（题库共 ' + QUIZ.length + ' 题）' : '');

    const box = $('#quiz-list');
    box.innerHTML = list.map((item, i) => {
      let h = '<article class="q-card">';
      h += '<div class="q-head"><span class="q-type t-' + item.type + '">' + TYPE_NAME[item.type] + '</span>' +
        '<span class="badge">' + esc(CH_NAME[item.ch] || item.ch) + '</span>' +
        '<span class="q-num">#' + (QUIZ.indexOf(item) + 1) + '</span></div>';
      h += '<div class="q-text">' + esc(item.q) + '</div>';

      if (item.options && item.type === 'single') {
        h += '<div class="q-options">' + item.options.map((op, oi) => {
          const letter = String.fromCharCode(65 + oi);
          const ok = letter === item.answer;
          return '<div class="q-opt' + (ok ? ' correct' : '') + '"><span class="lab">' + letter + '</span><span>' + esc(op) + '</span></div>';
        }).join('') + '</div>';
      }
      if (item.type === 'tf') {
        const opts = item.options || ['正确', '错误'];
        h += '<div class="q-options">' + opts.map(op => {
          const ok = op === item.answer;
          return '<div class="q-opt' + (ok ? ' correct' : '') + '"><span class="lab">' + (ok ? '✓' : '·') + '</span><span>' + esc(op) + '</span></div>';
        }).join('') + '</div>';
      }

      h += '<div class="q-answer"><span class="lab">答案</span>' + esc(item.answer) + '</div>';
      h += '<div class="q-explain"><span class="lab">解析</span><p>' + esc(item.explain || '') + '</p></div>';
      return h + '</article>';
    }).join('') || '<div class="no-result">没有符合条件的题目。</div>';
  }

  $('#quiz-search').addEventListener('input', e => { quizQuery = e.target.value; renderQuiz(); });

  /* ================= 练习题册 ================= */
  const PRACTICE_TYPE_ORDER = ['贪心', '动态规划', '回溯', '二分', '双指针与链表', '堆与栈', '图搜索', '字符串与模拟', '数学与证明'];
  let practiceType = 'all';
  let practiceQuery = '';
  let activePractice = PRACTICE.length ? PRACTICE[0].id : '';

  function currentPractice() {
    return PRACTICE.find(p => p.id === activePractice) || PRACTICE[0];
  }
  function practiceDone(id) { return !!progress.practice[id]; }
  function filteredPractice() {
    const q = practiceQuery.trim().toLowerCase();
    return PRACTICE.filter(p => {
      if (practiceType !== 'all' && p.type !== practiceType) return false;
      if (!q) return true;
      return (p.num + ' ' + p.title + ' ' + p.type + ' ' + p.problem + ' ' + p.idea + ' ' + (p.tags || []).join(' '))
        .toLowerCase().includes(q);
    });
  }
  function practiceTypes() {
    const set = [];
    PRACTICE.forEach(p => { if (!set.includes(p.type)) set.push(p.type); });
    const ordered = PRACTICE_TYPE_ORDER.filter(t => set.includes(t));
    const rest = set.filter(t => !PRACTICE_TYPE_ORDER.includes(t));
    return ordered.concat(rest);
  }

  function renderPracticeFilters() {
    const box = $('#practice-filter');
    if (!box) return;
    box.innerHTML = '<button class="mini-pill' + (practiceType === 'all' ? ' active' : '') + '" data-ptype="all">全部</button>' +
      practiceTypes().map(t => '<button class="mini-pill' + (practiceType === t ? ' active' : '') + '" data-ptype="' + esc(t) + '">' + esc(t) + '</button>').join('');
    $$('.mini-pill', box).forEach(b => b.addEventListener('click', () => {
      practiceType = b.dataset.ptype;
      const list = filteredPractice();
      if (list.length && !list.some(p => p.id === activePractice)) activePractice = list[0].id;
      renderPractice();
    }));
  }

  function renderPracticeList() {
    const box = $('#practice-list');
    if (!box) return;
    const list = filteredPractice();
    box.innerHTML = list.map(p => {
      const done = practiceDone(p.id);
      return '<button class="practice-item' + (p.id === activePractice ? ' active' : '') + '" data-eid="' + p.id + '">' +
        '<span class="pi-num">' + String(p.num).padStart(2, '0') + '</span>' +
        '<span class="pi-body"><b>' + esc(p.title) + '</b><small>' + esc(p.type) + ' · ' + esc(p.source) + '</small></span>' +
        '<span class="dot' + (done ? ' done' : '') + '"></span></button>';
    }).join('') || '<div class="no-result" style="padding:14px 4px">没有符合条件的题目。</div>';
    $$('.practice-item', box).forEach(b => b.addEventListener('click', () => {
      activePractice = b.dataset.eid;
      renderPractice();
      const panel = $('#practice-panel');
      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
    const total = $('#practice-total');
    if (total) total.textContent = list.length + ' / ' + PRACTICE.length + ' 题';
  }

  function practiceSampleHTML(p) {
    if (!p.sampleIn && !p.sampleOut) return '';
    let h = '<div class="sample-box">';
    if (p.sampleIn) h += '<div class="sample-col"><span class="sample-lab">样例输入</span><pre>' + esc(p.sampleIn) + '</pre></div>';
    if (p.sampleOut) h += '<div class="sample-col"><span class="sample-lab">样例输出</span><pre>' + esc(p.sampleOut) + '</pre></div>';
    h += '</div>';
    if (p.sampleNote) h += '<p class="muted" style="font-size:13px">说明：' + esc(p.sampleNote) + '</p>';
    return h;
  }

  function practicePanelHTML(p) {
    const done = practiceDone(p.id);
    let h = '<article class="prac-card">';
    h += '<div class="prac-head">';
    h += '<div class="prac-kicker">练习题 ' + p.num + ' · ' + esc(p.source) + '</div>';
    h += '<h2>' + esc(p.title) + '</h2>';
    h += '<div class="prac-badges"><span class="prac-type">' + esc(p.type) + '</span>' +
      (p.tags || []).map(t => '<span class="badge">' + esc(t) + '</span>').join('') +
      '<button class="review-btn' + (done ? ' done' : '') + '" id="practice-master">' + (done ? '✓ 已掌握' : '标记已掌握') + '</button></div>';
    h += '</div>';

    h += '<section class="prac-sec"><h3><span class="sec-no">一</span>描述问题</h3>' +
      '<p>' + esc(p.problem) + '</p>' +
      '<div class="io-grid"><div><b>输入</b><p>' + esc(p.input) + '</p></div><div><b>输出</b><p>' + esc(p.output) + '</p></div></div>' +
      practiceSampleHTML(p) + '</section>';

    h += '<section class="prac-sec"><h3><span class="sec-no">二</span>解决思路</h3><p>' + esc(p.idea) + '</p></section>';

    h += '<section class="prac-sec"><h3><span class="sec-no">三</span>算法设计分析' +
      (p.designKind ? '<small>按 PDF 的「' + esc(p.designKind) + '」模板拆分（省略画图）</small>' : '') + '</h3>';
    h += '<ol class="design-steps">' + p.steps.map(s =>
      '<li><b>' + esc(s.t) + '</b><p>' + esc(s.d) + '</p></li>').join('') + '</ol></section>';

    h += '<section class="prac-sec"><h3><span class="sec-no">四</span>算法描述（伪代码 · 逐行注释）</h3>' +
      '<div class="code-block pseudo-code"><pre>' + esc(p.pseudo) + '</pre></div>' +
      '<div class="complexity-box"><b>复杂度</b><span>' + esc(p.complexity) + '</span></div></section>';

    h += '<section class="prac-sec"><h3><span class="sec-no">五</span>程序编写（Java）</h3>' +
      '<div class="code-block java-code"><pre>' + esc(p.code) + '</pre></div></section>';

    h += '<section class="prac-sec"><h3><span class="sec-no">六</span>运行结果</h3>' +
      '<div class="run-box"><pre>' + esc(p.result) + '</pre></div></section>';

    if (p.pitfalls && p.pitfalls.length) {
      h += '<div class="pitfalls"><h4>易错点</h4><ul>' + p.pitfalls.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>';
    }

    h += '<div class="prac-nav"><button class="btn" id="prac-prev">← 上一题</button>' +
      '<span class="muted">共 ' + PRACTICE.length + ' 题 · 按 PPT 题单顺序</span>' +
      '<button class="btn" id="prac-next">下一题 →</button></div>';
    return h + '</article>';
  }

  function renderPractice() {
    renderPracticeFilters();
    renderPracticeList();
    const box = $('#practice-panel');
    if (!box) return;
    const p = currentPractice();
    if (!p) { box.innerHTML = ''; return; }
    box.innerHTML = practicePanelHTML(p);

    const master = $('#practice-master');
    if (master) master.addEventListener('click', () => {
      const id = p.id;
      progress.practice[id] = !progress.practice[id];
      if (!progress.practice[id]) delete progress.practice[id];
      save();
      renderPractice();
    });

    const prev = $('#prac-prev'), next = $('#prac-next');
    const list = filteredPractice();
    const idx = list.findIndex(x => x.id === p.id);
    const go = (delta) => {
      if (!list.length) return;
      const ni = (idx + delta + list.length) % list.length;
      activePractice = list[ni].id;
      renderPractice();
      const panel = $('#practice-panel');
      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (prev) prev.addEventListener('click', () => go(-1));
    if (next) next.addEventListener('click', () => go(1));
  }

  $('#practice-search').addEventListener('input', e => {
    practiceQuery = e.target.value;
    const list = filteredPractice();
    if (list.length && !list.some(p => p.id === activePractice)) activePractice = list[0].id;
    renderPractice();
  });

  /* ================= 模拟卷 ================= */
  let mockId = MOCK.length ? MOCK[0].id : '';
  let mockHide = false;

  function currentMock() { return MOCK.find(m => m.id === mockId) || MOCK[0]; }
  function mockQuestionCount(m) { return m.sections.reduce((a, s) => a + s.questions.length, 0); }
  function nl2br(s) { return esc(String(s || '')).replace(/\n/g, '<br>'); }

  function renderMockList() {
    const box = $('#mock-list');
    if (!box) return;
    box.innerHTML = MOCK.map(m =>
      '<button class="mock-item' + (m.id === mockId ? ' active' : '') + '" data-mid="' + m.id + '">' +
        '<span class="mi-top"><b>' + esc(m.title) + '</b><span>' + m.total + ' 分</span></span>' +
        '<span class="mi-sub">' + esc(m.subtitle) + '</span>' +
        '<span class="mi-meta">' + m.duration + ' 分钟 · ' + mockQuestionCount(m) + ' 小题</span>' +
      '</button>'
    ).join('');
    $$('.mock-item', box).forEach(b => b.addEventListener('click', () => {
      mockId = b.dataset.mid;
      mockHide = false;
      renderMock();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }));
    const total = $('#mock-total');
    if (total) total.textContent = MOCK.length + ' 套';
  }

  function mockStructureHTML(m) {
    return '<div class="mock-structure">' + m.sections.map(s =>
      '<div class="mock-chip"><b>' + esc(s.name.replace(/^[一二三四五六]、/, '')) + '</b><span>' + s.score + ' 分</span></div>'
    ).join('') + '</div>';
  }

  function mockOptionsHTML(sec, q) {
    if (sec.key === 'single' && q.options) {
      return '<div class="q-options">' + q.options.map((op, i) => {
        const letter = String.fromCharCode(65 + i);
        return '<div class="q-opt' + (letter === q.answer ? ' correct' : '') + '"><span class="lab">' +
          letter + '</span><span>' + esc(op) + '</span></div>';
      }).join('') + '</div>';
    }
    if (sec.key === 'tf') {
      return '<div class="q-options">' + ['正确', '错误'].map(op => {
        const ok = op === q.answer;
        return '<div class="q-opt' + (ok ? ' correct' : '') + '"><span class="lab">·</span><span>' +
          esc(op) + '</span></div>';
      }).join('') + '</div>';
    }
    return '';
  }

  function mockQuestionHTML(sec, q, idx) {
    let h = '<article class="mock-q" data-q="' + sec.key + '-' + idx + '">';
    h += '<div class="mq-head"><span class="mq-num">' + (idx + 1) + '</span>' +
      '<span class="badge ch">' + esc(CH_NAME[q.ch] || q.ch) + '</span>' +
      '<span class="mq-pts">' + q.points + ' 分</span>' +
      '<button class="mq-toggle" type="button">显示答案</button></div>';
    h += '<div class="mq-text">' + nl2br(q.q) + '</div>';
    h += mockOptionsHTML(sec, q);
    h += '<div class="mq-answer"><span class="lab">参考答案</span><div class="mq-body">';
    if (sec.key === 'single') {
      const oi = q.answer.charCodeAt(0) - 65;
      h += '<b>' + esc(q.answer) + '.</b> ' + esc(q.options[oi] || '');
    } else if (sec.key === 'tf') {
      h += '<b>' + esc(q.answer) + '</b>';
    } else {
      h += '<div class="mq-ans-text">' + nl2br(q.answer) + '</div>';
    }
    if (q.code) h += '<div class="code-block"><pre>' + esc(q.code) + '</pre></div>';
    h += '</div></div>';
    h += '<div class="mq-kp"><span class="lab">知识点分析</span><div class="mq-body">' + nl2br(q.kp) + '</div></div>';
    return h + '</article>';
  }

  function bindMockEvents() {
    const paper = $('#mock-paper');
    if (!paper) return;
    const toggleAll = $('#mock-toggle-all');
    if (toggleAll) toggleAll.addEventListener('click', () => {
      mockHide = !mockHide;
      paper.classList.toggle('hide-answers', mockHide);
      toggleAll.textContent = mockHide ? '显示全部答案' : '隐藏答案';
      $$('.mock-q', paper).forEach(c => c.classList.remove('revealed'));
      $$('.mq-toggle', paper).forEach(b => { b.textContent = '显示答案'; });
    });
    $$('.mq-toggle', paper).forEach(b => b.addEventListener('click', () => {
      const card = b.closest('.mock-q');
      card.classList.toggle('revealed');
      b.textContent = card.classList.contains('revealed') ? '收起答案' : '显示答案';
    }));
    const print = $('#mock-print');
    if (print) print.addEventListener('click', () => window.print());
  }

  function renderMock() {
    renderMockList();
    const box = $('#mock-panel');
    if (!box) return;
    const m = currentMock();
    if (!m) { box.innerHTML = ''; return; }
    let h = '<div class="mock-paper' + (mockHide ? ' hide-answers' : '') + '" id="mock-paper">';
    h += '<div class="mock-head">';
    h += '<div class="mock-head-top"><div><div class="mock-kicker">按老师公布题型 · 闭卷 90 分钟</div>' +
      '<h2>' + esc(m.title) + '</h2><p class="mock-sub">' + esc(m.subtitle) + '</p></div>' +
      '<div class="mock-score"><strong>' + m.total + '</strong><span>总分</span></div></div>';
    h += '<div class="mock-badges"><span class="badge ch">' + esc(m.focus) + '</span>' +
      '<span class="badge">' + m.duration + ' 分钟</span>' +
      '<span class="badge">' + m.sections.length + ' 大题 · ' + mockQuestionCount(m) + ' 小题</span></div>';
    h += '<p class="mock-intro">' + esc(m.intro) + '</p>';
    h += mockStructureHTML(m);
    h += '<div class="mock-controls"><button class="btn primary" id="mock-toggle-all">' +
      (mockHide ? '显示全部答案' : '隐藏答案') + '</button>' +
      '<button class="btn" id="mock-print">打印本卷</button>' +
      '<span class="muted">答案与知识点分析默认展开；隐藏后可逐题展开。</span></div>';
    h += '</div>';
    m.sections.forEach(sec => {
      h += '<section class="mock-sec" id="mock-sec-' + sec.key + '">';
      h += '<div class="mock-sec-head"><h3>' + esc(sec.name) + '</h3><span class="mock-sec-score">' + sec.score + ' 分</span></div>';
      h += '<p class="mock-sec-desc">' + esc(sec.desc) + '</p>';
      h += sec.questions.map((q, qi) => mockQuestionHTML(sec, q, qi)).join('');
      h += '</section>';
    });
    h += '</div>';
    box.innerHTML = h;
    bindMockEvents();
  }

  function renderMockQuickLinks() {
    const box = $('#fmt-papers');
    if (!box) return;
    box.innerHTML = MOCK.map(m =>
      '<button class="fmt-paper" data-paper="' + m.id + '">' +
        '<span class="fp-title">' + esc(m.title) + '</span>' +
        '<span class="fp-sub">' + esc(m.subtitle) + '</span>' +
        '<span class="fp-meta">' + m.duration + ' 分钟 · ' + m.total + ' 分</span>' +
      '</button>'
    ).join('');
    $$('.fmt-paper', box).forEach(b => b.addEventListener('click', () => {
      mockId = b.dataset.paper;
      mockHide = false;
      switchView('mock');
    }));
  }

  /* ================= 重置 ================= */
  $('#reset-progress').addEventListener('click', () => {
    if (!confirm('确定要清空全部学习进度吗？已复习标记、默写记录都会删除，且无法恢复。')) return;
    progress = { sections: {}, pseudo: {}, practice: {} };
    save();
    renderKnowledge();
    renderPseudoList();
    renderPseudoPanel();
    renderPractice();
    renderQuiz();
  });

  /* ================= 初始化 ================= */
  updateStats();
  renderKnowledge();
  renderPseudoList();
  renderPseudoPanel();
  renderMockQuickLinks();
  renderMock();
  renderPractice();
  renderQuiz();

})();
