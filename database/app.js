/* 数据库系统概论 · 期末冲刺 — 页面渲染与交互 */
(function () {
  "use strict";

  var CHAPTERS = window.CHAPTERS || [];
  var MIDTERM = window.MIDTERM || null;
  var MOCKS = window.MOCKS || [];
  var CHEATSHEET = window.CHEATSHEET || [];

  var LS_KEY = "db-final-reviewed-v1";
  var reviewed = {};
  try { reviewed = JSON.parse(localStorage.getItem(LS_KEY) || "{}") || {}; } catch (e) { reviewed = {}; }

  var main = document.getElementById("main");
  var sidebar = document.getElementById("sidebar");
  var toastEl = document.getElementById("toast");

  /* ---------------- utils ---------------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function stars(n) {
    n = Math.max(0, Math.min(3, n || 0));
    return "★".repeat(n) + "☆".repeat(3 - n);
  }
  function saveReviewed() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(reviewed)); } catch (e) {}
  }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toastEl.classList.remove("show"); }, 1600);
  }
  function letter(i) { return "ABCD"[i] || "?"; }

  /* ---------------- sidebar ---------------- */
  function buildNav() {
    var html = "";
    html += '<div class="nav-group"><p class="nav-title">Start</p>';
    html += navBtn("overview", "00", "考试总览");
    html += "</div>";

    html += '<div class="nav-group"><p class="nav-title">Chapter Notes · 章节知识点</p>';
    CHAPTERS.forEach(function (c) {
      html += navBtn("ch-" + c.id, c.n, c.title, reviewed[c.id]);
    });
    html += "</div>";

    html += '<div class="nav-group"><p class="nav-title">Past Paper · 期中真题</p>';
    html += navBtn("midterm", "17", "Midterm 标准答案");
    html += "</div>";

    html += '<div class="nav-group"><p class="nav-title">Mock Exams · 模拟卷</p>';
    MOCKS.forEach(function (m, i) {
      html += navBtn("mock-" + m.id, String(i + 1).padStart(2, "0"), m.title);
    });
    html += "</div>";

    html += '<div class="nav-group"><p class="nav-title">Appendix · 速查</p>';
    html += navBtn("cheatsheet", "SQL", "语法速查表");
    html += "</div>";

    sidebar.innerHTML = html;
    sidebar.querySelectorAll("[data-route]").forEach(function (b) {
      b.addEventListener("click", function () {
        location.hash = "#" + b.getAttribute("data-route");
        sidebar.classList.remove("open");
      });
    });
  }

  function navBtn(route, num, label, done) {
    return '<button class="nav-link' + (done ? " is-done" : "") + '" data-route="' + esc(route) + '">' +
      '<span class="n">' + esc(num || "·") + "</span><span>" + esc(label) + "</span>" +
      '<span class="done-dot"></span></button>';
  }

  function markActive(route) {
    sidebar.querySelectorAll(".nav-link").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-route") === route);
    });
  }

  /* ---------------- router ---------------- */
  function currentRoute() {
    var h = location.hash.replace(/^#/, "");
    return h || "overview";
  }

  function render() {
    var route = currentRoute();
    var html = "";

    if (route === "overview") {
      html = renderOverview();
    } else if (route.indexOf("ch-") === 0) {
      var id = route.slice(3);
      var idx = CHAPTERS.findIndex(function (c) { return c.id === id; });
      if (idx < 0) { html = notFound(); } else { html = renderChapter(CHAPTERS[idx], idx); }
    } else if (route === "midterm") {
      html = renderMidterm();
    } else if (route.indexOf("mock-") === 0) {
      var mid = route.slice(5);
      var mock = MOCKS.find(function (m) { return m.id === mid; });
      html = mock ? renderMock(mock) : notFound();
    } else if (route === "cheatsheet") {
      html = renderCheatsheet();
    } else {
      html = notFound();
    }

    main.innerHTML = html;
    markActive(route);
    wire(route);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }

  function notFound() {
    return '<div class="view active"><div class="panel"><h3>页面不存在</h3><p class="note">从左侧目录重新选择。</p></div></div>';
  }

  /* ---------------- overview ---------------- */
  function renderOverview() {
    var total = CHAPTERS.length;
    var mocks = MOCKS.length;
    var topics = [
      ["SQL 查询（SELECT / JOIN / 嵌套 / 聚合）", "hot", "大题必考"],
      ["E-R 图设计与转关系模式", "hot", "大题高频"],
      ["函数依赖、候选码、2NF/3NF/BCNF", "hot", "大题高频"],
      ["三级模式与两级映像、数据独立性", "core", "选择/判断"],
      ["关系代数（选择、投影、连接、除）", "core", "大题可能"],
      ["事务 ACID、锁、2PL、恢复策略", "core", "选择/判断"],
      ["GRANT / REVOKE、视图、完整性约束", "core", "小题"],
      ["索引类型与聚簇索引", "core", "选择/判断"],
      ["查询优化启发式规则", "", "简答可能"]
    ];
    var rank = topics.map(function (t) {
      var cls = t[1] ? ' class="' + t[1] + '"' : "";
      return "<li><span class=\"tag" + cls + "\">" + esc(t[2]) + "</span><span>" + esc(t[0]) + "</span></li>";
    }).join("");

    function chBtn(c) {
      return '<button class="nav-link" style="border:1px solid var(--line);margin:0 0 8px;width:100%" data-goto="ch-' + c.id + '">' +
        '<span class="n">' + esc(c.n) + '</span><span><b>' + esc(c.title) + '</b><br><span class="note">' + esc(c.en) + '</span></span></button>';
    }
    var half = Math.ceil(CHAPTERS.length / 2);
    var chCol1 = CHAPTERS.slice(0, half).map(chBtn).join("");
    var chCol2 = CHAPTERS.slice(half).map(chBtn).join("");

    return '' +
    '<div class="view active" id="view-overview">' +
      '<div class="hero">' +
        '<div class="hero-kicker">Final Exam · Closed Book · All in English</div>' +
        "<h2>把知识点串成一张网，再用英文题练手。</h2>" +
        '<p>依据《数据库系统概论》第六版整理 11 章知识点与考点；期中 17 题全部给出标准 SQL 与解析；3 套全英模拟卷按“选择 + 判断 + SQL 大题 + 综合大题”配置，答案默认展开，可一键隐藏后限时自测。</p>' +
        '<div class="hero-actions">' +
          '<button class="btn primary" data-goto="ch-ch3">从第 3 章 SQL 开始</button>' +
          '<button class="btn ghost" data-goto="midterm">看期中标准答案</button>' +
          '<button class="btn ghost" data-goto="mock-' + (MOCKS[0] ? MOCKS[0].id : "mock1") + '">直接做模拟卷</button>' +
        "</div>" +
      "</div>" +

      '<div class="stats-grid">' +
        '<div class="stat-card"><div class="stat-num">' + total + '</div><div class="stat-name">章知识点</div><p>第 1–11 章全覆盖</p></div>' +
        '<div class="stat-card"><div class="stat-num">17</div><div class="stat-name">期中查询题</div><p>逐题标准答案 + 解析</p></div>' +
        '<div class="stat-card"><div class="stat-num">' + mocks + '</div><div class="stat-name">套模拟卷</div><p>全英 · 答案可折叠</p></div>' +
        '<div class="stat-card"><div class="stat-num">' + Object.keys(reviewed).filter(function (k) { return reviewed[k]; }).length + '</div><div class="stat-name">章已标记复习</div><p>进度存在本机浏览器</p></div>' +
      "</div>" +

      '<div class="cols">' +
        '<div class="panel"><h3>建议复习顺序</h3><ol class="steps">' +
          "<li><b>先过第 3 章 SQL。</b><br>对照期中 17 题，把 SELECT、JOIN、嵌套、聚合、更新、视图逐个写一遍。大题分值最高。</li>" +
          "<li><b>补第 2、6、7 章。</b><br>关系代数、函数依赖与范式、E-R 设计，是“不局限于第三章”后最可能出的大题。</li>" +
          "<li><b>扫第 1、4、5 章。</b><br>三级模式、独立性、GRANT/REVOKE、完整性约束，主要出选择判断。</li>" +
          "<li><b>最后看第 8–11 章。</b><br>游标、查询优化、恢复、并发，记住关键词和判定规则即可。</li>" +
          "<li><b>限时做 3 套模拟卷。</b><br>先点“隐藏答案”，做完再逐题展开订正。</li>" +
        "</ol></div>" +
        '<div class="panel"><h3>高频考点（按出题概率）</h3><ul class="rank-list">' + rank + "</ul></div>" +
      "</div>" +

      '<div class="panel"><h3>章节地图</h3><div class="cols" style="grid-template-columns:1fr 1fr"><div>' + chCol1 + "</div><div>" + chCol2 + "</div></div></div>" +

      '<div class="panel"><h3>考试信息</h3><ul>' +
        "<li><b>语言：</b>全英文试卷；本站题目为英文，关键词附中文括注，解析用中文。</li>" +
        "<li><b>题型：</b>选择题（Multiple Choice）、判断题（True / False）、大题（SQL 查询 + 综合设计/分析）。</li>" +
        "<li><b>大题范围：</b>不局限于第 3 章，因此模拟卷的综合题覆盖关系代数、E-R 设计、范式分解、并发与恢复。</li>" +
        "<li><b>教材：</b>《数据库系统概论》第六版（王珊、萨师煊）。第 1–3 章以你提供的课件为准，其余章节按教材标准内容整理。</li>" +
      "</ul></div>" +
    "</div>";
  }

  /* ---------------- chapter ---------------- */
  function renderChapter(c, idx) {
    var sections = (c.sections || []).map(function (s) {
      return '<div class="kp-card">' +
        "<h3>" + esc(s.h) + (s.en ? ' <span class="en">' + esc(s.en) + "</span>" : "") +
          (s.star ? ' <span class="stars" style="font-size:12px;margin-left:auto">' + stars(s.star) + "</span>" : "") + "</h3>" +
        '<div class="body">' + (s.html || "") + "</div>" +
        (s.exam ? '<div class="exam-tip"><b>考点 · Exam tip：</b>' + s.exam + "</div>" : "") +
      "</div>";
    }).join("");

    var terms = (c.terms && c.terms.length) ?
      '<div class="panel"><h3>中英术语对照</h3><table class="terms-table"><thead><tr><th>English</th><th>中文</th><th>说明</th></tr></thead><tbody>' +
      c.terms.map(function (t) {
        return "<tr><td>" + esc(t[0]) + "</td><td>" + esc(t[1]) + "</td><td>" + esc(t[2] || "") + "</td></tr>";
      }).join("") + "</tbody></table></div>" : "";

    var pitfalls = (c.pitfalls && c.pitfalls.length) ?
      '<div class="panel"><h3>易错点 · Common mistakes</h3><ul class="pitfalls">' +
      c.pitfalls.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul></div>" : "";

    var prev = idx > 0 ? CHAPTERS[idx - 1] : null;
    var next = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;

    return '<div class="view active" id="view-chapter">' +
      '<div class="chapter-head">' +
        '<div style="flex:1;min-width:260px">' +
          '<div class="num">CHAPTER ' + esc(c.n) + " · " + esc(c.id.toUpperCase()) + "</div>" +
          "<h2>" + esc(c.title) + "</h2>" +
          '<div class="en">' + esc(c.en) + "</div>" +
          (c.intro ? '<div class="chapter-intro">' + c.intro + "</div>" : "") +
        "</div>" +
        '<div style="text-align:right;flex:none">' +
          '<div class="stars">' + stars(c.star) + "</div>" +
          '<label class="review-toggle" style="margin-top:12px"><input type="checkbox" id="reviewChk"' + (reviewed[c.id] ? " checked" : "") + "> 已复习本章</label>" +
        "</div>" +
      "</div>" +
      sections + terms + pitfalls +
      '<div class="chapter-nav">' +
        (prev ? '<button class="btn" data-goto="ch-' + prev.id + '">← 第' + esc(prev.n) + "章 " + esc(prev.title) + "</button>" : "<span></span>") +
        (next ? '<button class="btn" data-goto="ch-' + next.id + '">第' + esc(next.n) + "章 " + esc(next.title) + " →</button>" : "<span></span>") +
      "</div>" +
    "</div>";
  }

  /* ---------------- midterm ---------------- */
  function renderMidterm() {
    var qs = (MIDTERM.questions || []).map(function (q) {
      return '<div class="q-card">' +
        '<div class="q-head"><span class="q-no">Q' + q.n + '</span><div>' +
          '<div class="q-stem">' + esc(q.en) + "</div>" +
          (q.cn ? '<div class="q-cn">（' + esc(q.cn) + "）</div>" : "") +
        "</div></div>" +
        '<div class="q-body">' +
          '<div class="answer"><span class="ans-label">ANSWER</span><div class="sql-answer">' +
            (q.sql ? "<pre><code>" + esc(q.sql) + "</code></pre>" : "") +
            (q.explain ? '<div class="why"><b>解析：</b>' + q.explain + "</div>" : "") +
          "</div></div>" +
          (q.point ? '<div class="exam-tip"><b>复习知识点：</b>' + q.point + "</div>" : "") +
        "</div>" +
      "</div>";
    }).join("");

    return '<div class="view active" id="view-midterm">' +
      '<div class="paper-head">' +
        "<div><h2>Midterm · 标准答案</h2>" +
        '<div class="meta">DB “library” · 17 queries · 题目 → 标准 SQL → 解析</div></div>' +
        '<div class="paper-tools"><span class="hint">答案默认显示</span>' +
          '<button class="btn small toggle-answers" data-target="view-midterm">隐藏答案</button></div>' +
      "</div>" +
      '<div class="schema-box"><h4>Database schema · 表结构</h4><pre><code>' + esc(MIDTERM.schema || "") + "</code></pre>" +
        (MIDTERM.note ? '<p class="note" style="margin:8px 0 0">' + MIDTERM.note + "</p>" : "") + "</div>" +
      qs +
      '<div class="panel" style="margin-top:18px"><h3>这批题考了什么</h3><ul>' +
        "<li><b>单表条件查询：</b>Q1、Q2、Q11 —— WHERE、IN、LIKE。</li>" +
        "<li><b>聚合与分组：</b>Q3、Q6、Q7、Q10 —— COUNT / AVG / MAX + GROUP BY + HAVING。</li>" +
        "<li><b>多表连接：</b>Q4、Q5、Q8、Q9、Q12 —— JOIN … ON，注意 borrowing.borrow_id 对应 readers.reader_ID。</li>" +
        "<li><b>嵌套与集合：</b>Q12、Q13、Q14 —— 子查询、NOT IN / NOT EXISTS、INTERSECT。</li>" +
        "<li><b>数据更新：</b>Q15–Q17 —— INSERT / UPDATE / DELETE，以及 DELETE 带子查询。</li>" +
      "</ul></div>" +
    "</div>";
  }

  /* ---------------- mock ---------------- */
  function renderMock(m) {
    var sections = (m.sections || []).map(function (sec) {
      var qs = (sec.questions || []).map(function (q, i) {
        return renderQuestion(sec.kind, q, i);
      }).join("");
      return '<div class="section-head"><h3>' + esc(sec.title) + '</h3><span class="cn">' + esc(sec.cn || "") + '</span><span class="score">' + esc(sec.score || "") + "</span></div>" + qs;
    }).join("");

    return '<div class="view active" id="view-' + esc(m.id) + '">' +
      '<div class="paper-head">' +
        "<div><h2>" + esc(m.title) + "</h2>" +
        '<div class="meta">' + esc(m.en || "") + " · " + esc(m.minutes ? m.minutes + " minutes" : "") + " · Total " + esc(m.total || 100) + " points</div></div>" +
        '<div class="paper-tools"><span class="hint">答案默认显示，可隐藏后自测</span>' +
          '<button class="btn small toggle-answers" data-target="view-' + esc(m.id) + '">隐藏答案</button></div>' +
      "</div>" +
      (m.desc ? '<div class="panel" style="margin-bottom:14px"><p style="margin:0">' + m.desc + "</p></div>" : "") +
      (m.schema ? '<div class="schema-box"><h4>Schema · 表结构</h4><pre><code>' + esc(m.schema) + "</code></pre></div>" : "") +
      sections +
    "</div>";
  }

  function renderQuestion(kind, q, i) {
    var head = '<div class="q-head"><span class="q-no">' + (i + 1) + '</span><div style="flex:1"><div class="q-stem">' +
      esc(q.q) + "</div>" + (q.cn ? '<div class="q-cn">（' + esc(q.cn) + "）</div>" : "") + "</div>" +
      (q.score ? '<span class="q-meta">' + esc(q.score) + "</span>" : "") + "</div>";

    var body = "";

    if (kind === "mcq") {
      body += '<ul class="options">' + (q.opts || []).map(function (o, j) {
        return '<li><span class="opt-letter">' + letter(j) + ".</span>" + esc(o) + "</li>";
      }).join("") + "</ul>";
      body += '<div class="answer"><span class="ans-label">ANSWER</span><b class="tf-answer">' + letter(q.ans) + "</b>" +
        (q.why ? '<div class="why"><b>解析：</b>' + q.why + "</div>" : "") + "</div>";
    } else if (kind === "tf") {
      body += '<div class="answer"><span class="ans-label">ANSWER</span><b class="tf-answer">' + (q.ans ? "TRUE (T)" : "FALSE (F)") + "</b>" +
        (q.why ? '<div class="why"><b>解析：</b>' + q.why + "</div>" : "") + "</div>";
    } else if (kind === "sql") {
      body += '<div class="answer"><span class="ans-label">ANSWER</span><div class="sql-answer"><pre><code>' + esc(q.sql) + "</code></pre>" +
        (q.why ? '<div class="why"><b>得分点：</b>' + q.why + "</div>" : "") + "</div></div>";
    } else {
      body += '<div class="answer"><span class="ans-label">ANSWER</span>' + (q.answer || "") +
        (q.why ? '<div class="why"><b>得分点：</b>' + q.why + "</div>" : "") + "</div>";
    }

    return '<div class="q-card">' + head + '<div class="q-body">' + body + '<span class="answer-flag">（答案已隐藏 — 先自己作答）</span></div></div>';
  }

  /* ---------------- cheatsheet ---------------- */
  function renderCheatsheet() {
    var cards = CHEATSHEET.map(function (c) {
      return '<div class="cheat-card"><h3>' + esc(c.title) + "</h3>" + c.html + "</div>";
    }).join("");
    return '<div class="view active" id="view-cheatsheet">' +
      '<div class="page-head"><div class="page-kicker">Appendix</div><h2>SQL & 理论速查表</h2>' +
      '<div class="sub">考前最后半小时看这一页。</div></div>' +
      '<div class="cheat-grid">' + cards + "</div></div>";
  }

  /* ---------------- wiring ---------------- */
  function wire(route) {
    main.querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () { location.hash = "#" + b.getAttribute("data-goto"); });
    });

    var chk = document.getElementById("reviewChk");
    if (chk) {
      chk.addEventListener("change", function () {
        var id = route.slice(3);
        reviewed[id] = chk.checked;
        saveReviewed();
        var nav = sidebar.querySelector('[data-route="' + route + '"]');
        if (nav) nav.classList.toggle("is-done", chk.checked);
        toast(chk.checked ? "已标记本章复习完成" : "已取消标记");
      });
    }

    main.querySelectorAll(".toggle-answers").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.getAttribute("data-target"));
        if (!target) return;
        var hidden = target.classList.toggle("hidden");
        btn.textContent = hidden ? "显示答案" : "隐藏答案";
        if (hidden) toast("答案已隐藏，开始作答吧");
      });
    });
  }

  /* ---------------- boot ---------------- */
  if (window.MOCKS == null) { window.MOCKS = []; }
  buildNav();
  render();

  window.addEventListener("hashchange", render);
  document.getElementById("menuBtn").addEventListener("click", function () {
    sidebar.classList.toggle("open");
  });
  document.addEventListener("click", function (e) {
    if (window.innerWidth <= 980 && sidebar.classList.contains("open") &&
        !sidebar.contains(e.target) && e.target.id !== "menuBtn") {
      sidebar.classList.remove("open");
    }
  });
})();
