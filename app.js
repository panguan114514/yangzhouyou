(function () {
  const KEY = "ciit-english-tutor-v1";
  const T = window.TUTOR;
  const explain = window.createExplainer(T);
  const app = document.getElementById("app");

  const memory = {
    view: "home",
    draft: { name: "", major: "供应链运营", hometown: "", level: "beginner" },
    word: null,
    quiz: null,
    scene: null,
    sos: { group: 0, index: 0 },
    match: null,
    reading: null,
    write: null,
    paraShown: false,
    wordQuery: ""
  };

  let voiceTipShown = false;

  function defaultState() {
    return {
      ready: false,
      name: "",
      major: "供应链运营",
      hometown: "",
      level: "beginner",
      theme: "light",
      streak: 0,
      lastStudy: "",
      studyDates: [],
      day: "",
      reviewsToday: 0,
      quizToday: 0,
      todayCorrect: 0,
      didGrammar: false,
      didListen: false,
      didWrite: false,
      points: 0,
      words: {},
      grammarDone: {},
      mistakes: [],
      seenQuiz: [],
      askHistory: [],
      stats: { correct: 0, answered: 0 }
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const saved = JSON.parse(raw);
      const base = defaultState();
      return {
        ...base,
        ...saved,
        words: saved.words || {},
        grammarDone: saved.grammarDone || {},
        mistakes: Array.isArray(saved.mistakes) ? saved.mistakes : [],
        studyDates: Array.isArray(saved.studyDates) ? saved.studyDates : [],
        seenQuiz: Array.isArray(saved.seenQuiz) ? saved.seenQuiz : [],
        askHistory: Array.isArray(saved.askHistory) ? saved.askHistory : [],
        stats: saved.stats || base.stats
      };
    } catch (err) {
      return defaultState();
    }
  }

  let state = load();

  function save() {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function todayStr() {
    const dt = new Date();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    return dt.getFullYear() + "-" + m + "-" + d;
  }

  function addDays(dateStr, n) {
    const parts = dateStr.split("-").map(Number);
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    dt.setDate(dt.getDate() + n);
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    return dt.getFullYear() + "-" + m + "-" + d;
  }

  function touchDay() {
    const t = todayStr();
    if (state.day !== t) {
      state.day = t;
      state.reviewsToday = 0;
      state.quizToday = 0;
      state.todayCorrect = 0;
      state.didGrammar = false;
      state.didListen = false;
      state.didWrite = false;
      save();
    }
  }

  function markStudied() {
    const t = todayStr();
    if (state.lastStudy === t) return;
    state.streak = state.lastStudy === addDays(t, -1) ? state.streak + 1 : 1;
    state.lastStudy = t;
    if (state.studyDates.indexOf(t) < 0) state.studyDates.push(t);
    if (state.studyDates.length > 90) state.studyDates = state.studyDates.slice(-90);
  }

  function maybeStreak() {
    const enough = state.reviewsToday >= 4 || state.didGrammar || state.quizToday >= 5 || state.didListen || state.didWrite;
    if (enough) markStudied();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function wordById(id) {
    return T.words.find(function (w) { return w.id === id; });
  }

  function packById(id) {
    return T.packs.find(function (p) { return p.id === id; });
  }

  function displayName() {
    return state.name || "同学";
  }

  function greet() {
    const h = new Date().getHours();
    if (h < 5) return "还没睡呀";
    if (h < 11) return "早上好";
    if (h < 14) return "中午好";
    if (h < 18) return "下午好";
    return "晚上好";
  }

  function classHint() {
    const d = new Date().getDay();
    const h = new Date().getHours();
    const weekday = d >= 1 && d <= 5;
    const classHour = (h >= 8 && h < 12) || (h >= 13 && h < 17);
    if (weekday && classHour) return "现在可能在上课。听不懂就点右上角「急救」，那几句够用。";
    return "";
  }

  function recommendedPack() {
    const order = state.level === "exam"
      ? ["phrase", "blevel", "chain", "campus", "survival"]
      : state.level === "basic"
        ? ["campus", "chain", "phrase", "survival", "blevel"]
        : ["survival", "campus", "chain", "phrase", "blevel"];
    for (let i = 0; i < order.length; i++) {
      const id = order[i];
      const words = T.words.filter(function (w) { return w.pack === id; });
      const mastered = words.filter(function (w) { return (state.words[w.id] && state.words[w.id].box >= 3); }).length;
      if (mastered < words.length) return id;
    }
    return order[0];
  }

  function buildQueue(packId) {
    const today = todayStr();
    const pool = T.words.filter(function (w) { return !packId || w.pack === packId; });
    const due = pool.filter(function (w) {
      return state.words[w.id] && state.words[w.id].due <= today;
    });
    const freshPack = packId || recommendedPack();
    const fresh = T.words.filter(function (w) {
      return w.pack === freshPack && !state.words[w.id] && (!packId || w.pack === packId);
    });
    const queue = shuffle(due).slice(0, 8);
    for (let i = 0; i < fresh.length && queue.length < 8; i++) queue.push(fresh[i]);
    if (!queue.length) {
      return shuffle(pool).slice(0, 8);
    }
    return queue;
  }

  function sentenceOfDay() {
    const list = T.sos.reduce(function (acc, g) { return acc.concat(g.items); }, []);
    const n = Number(todayStr().replace(/-/g, ""));
    return list[n % list.length];
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme === "dark" ? "dark" : "light";
  }

  function canSpeak() {
    return typeof window.speechSynthesis !== "undefined";
  }

  function pickVoice() {
    if (!canSpeak()) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return voices.find(function (v) { return /en-US/i.test(v.lang) && /aria|jenny|guy|sara|natural/i.test(v.name); })
      || voices.find(function (v) { return /^en-US/i.test(v.lang); })
      || voices.find(function (v) { return /^en/i.test(v.lang); })
      || null;
  }

  function speak(text, rate) {
    if (!canSpeak() || !text) {
      toast("这台设备读不出声音，先看句子也行。");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate || 0.88;
    const v = pickVoice();
    if (v) u.voice = v;
    else if (!voiceTipShown) {
      voiceTipShown = true;
      toast("如果发音像中文，可在 Windows 里添加英语语音。");
    }
    window.speechSynthesis.speak(u);
  }

  function canRecognize() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition) && window.isSecureContext;
  }

  function toast(msg) {
    let t = document.getElementById("toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }

  function highlight(ex, en) {
    const i = ex.toLowerCase().indexOf(en.toLowerCase());
    if (i < 0) return esc(ex);
    return esc(ex.slice(0, i)) + "<mark>" + esc(ex.slice(i, i + en.length)) + "</mark>" + esc(ex.slice(i + en.length));
  }

  function go(view) {
    memory.view = view;
    const titles = {
      home: "今日", words: "单词", "word-study": "背词", grammar: "语法", lesson: "语法",
      speak: "听说", scene: "跟读", exam: "刷题", quiz: "做题", reading: "阅读",
      match: "匹配", write: "写作", "write-task": "写作", sos: "急救", mistakes: "错题", me: "我的", para: "翻译", ask: "提问"
    };
    document.title = "工院英语伴学 · " + (titles[view] || "伴学");
    render();
    window.scrollTo(0, 0);
  }

  function nav(active) {
    const items = [
      ["home", "今日"],
      ["ask", "提问"],
      ["words", "单词"],
      ["grammar", "语法"],
      ["me", "我的"]
    ];
    return items.map(function (it) {
      return '<button type="button" class="tab' + (active === it[0] ? " active" : "") + '" data-action="go" data-view="' + it[0] + '">' + it[1] + "</button>";
    }).join("");
  }

  function sideNav(active) {
    const items = [
      ["home", "今日"],
      ["ask", "提问"],
      ["words", "单词"],
      ["grammar", "语法"],
      ["speak", "听说"],
      ["exam", "刷题"],
      ["write", "写作"],
      ["sos", "课上急救"],
      ["me", "我的"]
    ];
    return items.map(function (it) {
      return '<button type="button" class="nav-btn' + (active === it[0] ? " active" : "") + '" data-action="go" data-view="' + it[0] + '">' + it[1] + "</button>";
    }).join("");
  }

  function shell(body, active) {
    const streak = state.streak ? "连续 " + state.streak + " 天" : "今天还没打卡";
    return ''
      + '<div class="app">'
      + '<aside class="side">'
      + '<div class="brand"><div class="brand-mark">英</div><div><b>工院英语伴学</b><span>' + esc(T.school.zh) + "</span></div></div>"
      + '<nav class="side-nav">' + sideNav(active) + "</nav>"
      + '<div class="side-foot">' + streak + "<br>每天 15 分钟就够。</div>"
      + "</aside>"
      + '<div class="main"><div class="wrap">'
      + '<header class="topbar"><h1>工院英语伴学</h1><div class="top-actions">'
      + '<button type="button" class="btn ghost" data-action="theme">' + (state.theme === "dark" ? "浅色" : "深色") + "</button>"
      + '<button type="button" class="sos-btn" data-action="go" data-view="sos">急救</button>'
      + "</div></header>"
      + body
      + "</div></div></div>"
      + '<nav class="tabbar">' + nav(active) + "</nav>";
  }

  function last14() {
    const today = todayStr();
    let html = '<div class="dots" aria-label="最近 14 天">';
    for (let i = 13; i >= 0; i--) {
      const d = addDays(today, -i);
      html += '<span class="dot' + (state.studyDates.indexOf(d) >= 0 ? " on" : "") + '" title="' + d + '"></span>';
    }
    return html + "</div>";
  }

  function viewHome() {
    touchDay();
    const sent = sentenceOfDay();
    const hint = classHint();
    const wordsDone = state.reviewsToday >= 8;
    const quizDone = state.quizToday >= 5;
    const allDone = wordsDone && state.didGrammar && quizDone;
    const pack = packById(recommendedPack());
    return ''
      + '<p class="kicker">' + esc(new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "long" }).format(new Date())) + "</p>"
      + '<h2 class="greet">' + greet() + "，" + esc(displayName()) + "</h2>"
      + '<p class="sub">英语差不是问题。今天只做短的：几个词、一个语法点、几道题。做满任意一项，就算打卡。</p>'
      + (hint ? '<p class="hint">' + esc(hint) + "</p>" : "")
      + (allDone ? '<p class="hint">今天三件事做完了，可以停。多做不会更优秀，只会更烦。</p>' : "")
      + '<article class="card gap"><p class="kicker">问一问</p><p class="zh">查单词、看一句话有没有常见错误、问语法。断网也能用，讲不稳的不编。</p>'
      + '<div class="ask-inline gap"><input id="home-ask" type="text" maxlength="200" placeholder="例如：shipment 什么意思">'
      + '<button type="button" class="btn primary" data-action="ask-from-home">查</button></div></article>'
      + '<article class="sentence-card">'
      + '<p class="kicker">今日一句</p>'
      + '<p class="en">' + esc(sent.en) + "</p>"
      + '<p class="zh">' + esc(sent.zh) + "</p>"
      + '<p class="small">' + esc(sent.when) + "</p>"
      + '<div class="row gap"><button type="button" class="btn primary" data-action="speak" data-text="' + esc(sent.en) + '">朗读</button>'
      + '<button type="button" class="btn" data-action="speak" data-text="' + esc(sent.en) + '" data-rate="0.72">慢一点</button></div>'
      + "</article>"
      + '<div class="tasks">'
      + taskBtn("start-daily-words", wordsDone, "单词", state.reviewsToday + " / 8", "先复习到期的，再从「" + pack.title + "」学新的。满 4 个即打卡。")
      + taskBtn("go-grammar", state.didGrammar, "语法", state.didGrammar ? "已做" : "未做", "中文讲规则，再做 4 题。")
      + taskBtn("go", quizDone, "刷题", state.quizToday + " / 5", "按高职英语 B 级的题型练手感，不是真题原卷。", "exam")
      + "</div>"
      + '<div class="grid-2">'
      + entry("go", "speak", "听说", "自我介绍、课堂、请假、确认订单。")
      + entry("go", "write", "写作", "请假条、通知、发货邮件。")
      + entry("go", "sos", "课上急救", "听不懂时，打开就能说。")
      + entry("go", "mistakes", "错题", state.mistakes.length ? state.mistakes.length + " 题还要再看" : "做错的题会记在这里")
      + "</div>"
      + last14()
      + '<p class="small">最近 14 天。断了就从 1 再开始，不补签。</p>';
  }

  function taskBtn(action, done, title, meta, desc, view) {
    return '<button type="button" class="task' + (done ? " done" : "") + '" data-action="' + action + '"' + (view ? ' data-view="' + view + '"' : "") + '>'
      + '<span class="tick">' + (done ? "✓" : "") + "</span>"
      + "<span><b>" + title + "</b><span class=\"small\">" + esc(desc) + "</span></span>"
      + "<strong>" + esc(meta) + "</strong></button>";
  }

  function entry(action, view, title, desc) {
    return '<button type="button" class="entry" data-action="' + action + '" data-view="' + view + '"><strong>' + title + "</strong><span>" + esc(desc) + "</span></button>";
  }

  function viewWords() {
    const q = memory.wordQuery.trim().toLowerCase();
    const packs = T.packs.map(function (p) {
      const words = T.words.filter(function (w) { return w.pack === p.id; });
      const mastered = words.filter(function (w) { return state.words[w.id] && state.words[w.id].box >= 3; }).length;
      const learning = words.filter(function (w) { return state.words[w.id] && state.words[w.id].box < 3; }).length;
      return '<button type="button" class="lesson" data-action="start-pack" data-pack="' + p.id + '">'
        + '<span class="tag">' + esc(p.level) + "</span>"
        + "<strong>" + esc(p.title) + "</strong>"
        + "<span>" + esc(p.desc) + "</span>"
        + '<span>记住 ' + mastered + " · 在学 " + learning + " · 共 " + words.length + "</span></button>";
    }).join("");
    const list = T.words.filter(function (w) {
      if (!q) return false;
      return w.en.toLowerCase().indexOf(q) >= 0 || w.zh.indexOf(memory.wordQuery.trim()) >= 0;
    }).slice(0, 12);
    const found = list.map(function (w) {
      return '<button type="button" class="entry" data-action="speak" data-text="' + esc(w.en) + '"><strong>' + esc(w.en) + "</strong><span>" + esc(w.zh) + " · 点一下听读音</span></button>";
    }).join("");
    return ''
      + '<p class="kicker">单词</p>'
      + '<h2 class="greet">先认，再背。</h2>'
      + '<p class="sub">点一组，一次 8 个。不认识没关系，它会再出现。</p>'
      + '<div class="field"><span>查一个词</span><input id="word-q" type="search" placeholder="输入英文或中文" value="' + esc(memory.wordQuery) + '" data-input="filter-words"></div>'
      + (q ? '<div class="stack gap">' + (found || '<p class="small">没有这个词。可以先听急救句，不必每个词都会。</p>') + "</div>" : "")
      + '<div class="stack gap">' + packs + "</div>";
  }

  function viewWordStudy() {
    const session = memory.word;
    if (!session || session.index >= session.queue.length) {
      const s = session ? session.stats : { know: 0, hard: 0, again: 0 };
      return ''
        + '<p class="kicker">这组结束</p>'
        + '<h2 class="greet">今天这点就够了。</h2>'
        + '<p class="sub">会了 ' + s.know + " 个，模糊 " + s.hard + " 个，还要再看 " + s.again + " 个。错的词明天还会遇见。</p>"
        + '<div class="row gap"><button type="button" class="btn primary" data-action="go" data-view="home">回今日</button>'
        + '<button type="button" class="btn" data-action="go" data-view="grammar">去看语法</button></div>';
    }
    const w = session.queue[session.index];
    const rec = state.words[w.id];
    const pack = packById(w.pack);
    const shown = session.flipped;
    return ''
      + '<p class="kicker">' + esc(pack.title) + " · 第 " + (session.index + 1) + " 张 · 还剩 " + (session.queue.length - session.index - 1) + " 张</p>"
      + '<div class="progress"><span style="width:' + Math.round(session.index / session.queue.length * 100) + '%"></span></div>'
      + '<article class="card word-stage">'
      + (session.zhFirst && !shown
        ? '<p class="word-en">' + esc(w.zh) + '</p><p class="zh">先想英文，再翻开</p>'
        : '<p class="word-en">' + esc(w.en) + "</p><p class=\"say\">" + esc(w.say) + "</p>" + (w.ipa ? '<p class="ipa">' + esc(w.ipa) + " · 以朗读为准</p>" : ""))
      + '<div class="row gap" style="justify-content:center">'
      + '<button type="button" class="btn primary" data-action="speak" data-text="' + esc(w.ex || w.en) + '">朗读</button>'
      + '<button type="button" class="btn" data-action="speak" data-text="' + esc(w.en) + '" data-rate="0.7">慢读单词</button>'
      + "</div>"
      + (shown
        ? '<div class="gap"><p class="zh">' + esc(w.zh) + "</p><p class=\"en\" style=\"font-size:28px\">" + highlight(w.ex, w.en) + "</p><p class=\"zh\">" + esc(w.exzh) + "</p>"
          + (w.note ? '<p class="small">' + esc(w.note) + "</p>" : "") + "</div>"
        : '<div class="gap"><button type="button" class="btn block" data-action="reveal">看意思</button><p class="small">空格键也可以。看不懂就翻开，没有人会笑你。</p></div>')
      + (shown
        ? '<div class="row gap" style="justify-content:center"><button type="button" class="btn bad" data-action="rate" data-rate="again">不认识</button><button type="button" class="btn warn" data-action="rate" data-rate="hard">模糊</button><button type="button" class="btn good" data-action="rate" data-rate="know">会了</button></div>'
          + (rec ? '<p class="small">这个词你见过。熟悉度 ' + rec.box + " / 5</p>" : "")
        : "")
      + "</article>"
      + '<div class="row gap"><button type="button" class="btn ghost" data-action="toggle-zh">' + (session.zhFirst ? "改为英文先出" : "改为中文先出") + '</button><button type="button" class="btn ghost" data-action="go" data-view="words">结束这组</button></div>';
  }

  function viewGrammar() {
    const cards = T.lessons.map(function (ls) {
      const best = state.grammarDone[ls.id];
      const status = best >= 3 ? "已过" : best ? "再练一次" : "未学";
      return '<button type="button" class="lesson" data-action="open-lesson" data-id="' + ls.id + '">'
        + '<span class="tag">' + esc(ls.level) + " · " + ls.minutes + " 分钟 · " + status + "</span>"
        + "<strong>" + esc(ls.title) + "</strong>"
        + "<span>" + esc(ls.summary) + "</span></button>";
    }).join("");
    return ''
      + '<p class="kicker">语法</p>'
      + '<h2 class="greet">规则用中文讲。</h2>'
      + '<p class="sub">入门三关先做：be 动词、一般现在时、怎么提问。进阶的可以后做，不影响今天打卡。</p>'
      + '<div class="stack gap">' + cards + "</div>";
  }

  function viewLesson() {
    const ls = T.lessons.find(function (x) { return x.id === memory.lessonId; });
    if (!ls) return "<p>这关找不到了。</p>";
    const points = ls.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
    const examples = ls.examples.map(function (ex) {
      return '<div class="gap"><p class="en" style="font-size:26px">' + esc(ex.en) + '</p><p class="zh">' + esc(ex.zh) + '</p><button type="button" class="btn" data-action="speak" data-text="' + esc(ex.en) + '">朗读</button></div>';
    }).join("");
    return ''
      + '<p class="kicker">' + esc(ls.level) + "</p>"
      + '<h2 class="greet">' + esc(ls.title) + "</h2>"
      + '<p class="sub">' + esc(ls.summary) + "</p>"
      + '<article class="card"><ul>' + points + "</ul><p class=\"hint\">课上怎么用：" + esc(ls.use) + "</p></article>"
      + examples
      + '<div class="row gap"><button type="button" class="btn primary" data-action="start-lesson-quiz" data-id="' + ls.id + '">做这 4 题</button>'
      + '<button type="button" class="btn ghost" data-action="go" data-view="grammar">返回</button></div>';
  }

  function viewQuiz() {
    const qz = memory.quiz;
    if (!qz) return '<p>没有进行中的题。</p>';
    if (qz.done) {
      const total = qz.items.length;
      let line = "先把解析记住，比分数重要。";
      if (qz.correct === total) line = "这关可以过。";
      else if (qz.correct >= Math.ceil(total * 0.6)) line = "过了。错的那几题在错题本里。";
      else line = "正常。错了不代表白做，解析看完就有收获。";
      return ''
        + '<p class="kicker">' + esc(qz.title) + "</p>"
        + '<h2 class="greet">' + qz.correct + " / " + total + "</h2>"
        + '<p class="sub">' + line + "</p>"
        + '<div class="row gap"><button type="button" class="btn primary" data-action="go" data-view="home">回今日</button>'
        + (state.mistakes.length ? '<button type="button" class="btn" data-action="go" data-view="mistakes">看错题</button>' : "")
        + "</div>";
    }
    const q = qz.items[qz.index];
    const hideStem = qz.kind === "listen" && qz.picked === null && canSpeak();
    const options = q.options.map(function (op, i) {
      let cls = "option";
      if (qz.picked !== null) {
        if (i === q.answer) cls += " right";
        else if (i === qz.picked) cls += " wrong";
      }
      return '<button type="button" class="' + cls + '" data-action="pick" data-i="' + i + '">' + esc(op) + "</button>";
    }).join("");
    return ''
      + '<p class="kicker">' + esc(qz.title) + " · " + (qz.index + 1) + " / " + qz.items.length + "</p>"
      + '<div class="progress"><span style="width:' + Math.round(qz.index / qz.items.length * 100) + '%"></span></div>'
      + (hideStem
        ? '<article class="card word-stage"><p class="zh">先听，再选中文</p><button type="button" class="btn primary" data-action="speak" data-text="' + esc(q.stem) + '">播放</button> <button type="button" class="btn" data-action="speak" data-text="' + esc(q.stem) + '" data-rate="0.72">慢放</button></article>'
        : '<p class="en">' + esc(q.stem) + "</p>" + (qz.kind === "listen" ? '<div class="row gap"><button type="button" class="btn" data-action="speak" data-text="' + esc(q.stem) + '">再听一次</button></div>' : ""))
      + '<div class="options gap">' + options + "</div>"
      + (qz.picked === null
        ? '<div class="row gap"><button type="button" class="btn ghost" data-action="show-answer">先看答案</button></div>'
        : '<div class="explain"><b>' + (qz.picked === q.answer ? "对了。" : "先记住。") + "</b> " + esc(q.explain) + "</div>"
          + '<div class="row gap"><button type="button" class="btn primary" data-action="next-q">' + (qz.index + 1 >= qz.items.length ? "看结果" : "下一题") + "</button></div>");
  }

  function viewSpeak() {
    const intro = '<button type="button" class="scene-card" data-action="open-scene" data-id="intro"><span class="tag">先背这个</span><strong>我的自我介绍</strong><span>用你填的专业拼一句能说出口的介绍。名字可以先空着。</span></button>';
    const scenes = T.dialogues.map(function (d) {
      return '<button type="button" class="scene-card" data-action="open-scene" data-id="' + d.id + '"><strong>' + esc(d.title) + "</strong><span>" + esc(d.scene) + "</span></button>";
    }).join("");
    return ''
      + '<p class="kicker">听说</p>'
      + '<h2 class="greet">出声，比只看有用。</h2>'
      + '<p class="sub">麦克风如果用不了，听完自己读出声，也算练。口音不标准没有关系。</p>'
      + '<div class="stack gap">' + intro + scenes
      + '<button type="button" class="scene-card" data-action="start-listen"><strong>听力选择 · 12 题</strong><span>先听句子，再选中文。这台设备若不能朗读，会直接显示英文。</span></button>'
      + "</div>";
  }

  function introLines() {
    const majorEn = T.majors[state.major] || "";
    const placeEn = T.places[state.hometown] || "";
    const lines = [
      { role: "You", en: "Hello.", zh: "你好。自我介绍从这一个词开始也行。" },
      { role: "You", en: "My name is ______.", zh: "我叫" + (state.name || "（你的名字）") + "。拼音不熟，就先说中文名。" },
      { role: "You", en: "I am a freshman.", zh: "我是大一新生。" },
      { role: "You", en: T.school.short, zh: "我在常州一所职业院校读书。紧张时用这句短的。" },
      { role: "You", en: "I study at " + T.school.en + ".", zh: "全称：" + T.school.zh + "。" + T.school.note }
    ];
    if (majorEn) lines.push({ role: "You", en: "My major is " + majorEn + ".", zh: "我的专业是" + state.major + "。" });
    else if (state.major) lines.push({ role: "You", en: "My major is ______.", zh: "我的专业是" + state.major + "。这个专业的英文先空着，不要瞎拼。" });
    if (placeEn) lines.push({ role: "You", en: "I am from " + placeEn + ".", zh: "我来自" + state.hometown + "。" });
    else if (state.hometown) lines.push({ role: "You", en: "I am from ______.", zh: "我来自" + state.hometown + "。这个地名先说中文就行。" });
    lines.push({ role: "You", en: "My English is not very good, but I practice a little every day.", zh: "我英语不太好，但我会每天练一点。说完这句，停住就好。" });
    lines.push({ role: "You", en: "Thank you.", zh: "谢谢。" });
    return lines;
  }

  function currentScene() {
    if (!memory.scene) return null;
    if (memory.scene.id === "intro") {
      return { id: "intro", title: "我的自我介绍", scene: "一句一句读。读不利索就只读短句那几句。", lines: introLines() };
    }
    return T.dialogues.find(function (d) { return d.id === memory.scene.id; });
  }

  function viewScene() {
    const scene = currentScene();
    if (!scene) return "<p>这段对话找不到了。</p>";
    const idx = memory.scene.index || 0;
    const bubbles = scene.lines.map(function (line, i) {
      const me = line.role === "You" || line.role === "B";
      return '<div class="bubble' + (me ? " me" : "") + (i === idx ? " on" : "") + '">'
        + '<div class="who">' + esc(line.role) + "</div>"
        + '<div class="line-en">' + esc(line.en) + "</div>"
        + "<div class=\"zh\">" + esc(line.zh) + "</div></div>";
    }).join("");
    const line = scene.lines[idx];
    return ''
      + '<p class="kicker">跟读</p>'
      + '<h2 class="greet">' + esc(scene.title) + "</h2>"
      + '<p class="sub">' + esc(scene.scene) + "</p>"
      + '<div class="bubbles gap">' + bubbles + "</div>"
      + '<article class="card gap"><p class="small">当前这句</p><p class="en" style="font-size:28px">' + esc(line.en) + "</p>"
      + '<div class="row"><button type="button" class="btn primary" data-action="speak" data-text="' + esc(line.en) + '">朗读</button>'
      + '<button type="button" class="btn" data-action="speak" data-text="' + esc(line.en) + '" data-rate="0.7">慢读</button>'
      + '<button type="button" class="btn" data-action="shadow">我来读</button></div>'
      + '<p id="shadow-result" class="small"></p></article>'
      + '<div class="row gap"><button type="button" class="btn" data-action="scene-prev">上一句</button>'
      + '<button type="button" class="btn primary" data-action="scene-next">' + (idx + 1 >= scene.lines.length ? "读完了" : "下一句") + "</button>"
      + '<button type="button" class="btn ghost" data-action="go" data-view="speak">返回</button></div>'
      + (canRecognize() ? "" : '<p class="small">这台浏览器读不了你的声音也没关系。听完自己出声读一遍，点「我来读」会告诉你怎么练。</p>');
  }

  function viewExam() {
    return ''
      + '<p class="kicker">刷题</p>'
      + '<h2 class="greet">按 B 级的样子练。</h2>'
      + '<p class="sub">高等学校英语应用能力考试，高职里常叫 B 级。这里的题是按那个题型新写的，用来练手感，不是真题原卷。</p>'
      + '<div class="grid-2">'
      + entry("start-exam", "", "词汇语法 · 10 题", "选择填空。不会就点「先看答案」。")
      + entry("start-match", "m1", "匹配 · 供应链", "英文对中文。")
      + entry("start-match", "m2", "匹配 · 校园", "再来一组校园词。")
      + entry("start-reading", "r1", "阅读 · 参观仓库", "短文三问，可以回看原文。")
      + entry("start-reading", "r2", "阅读 · 英语课", "更短的一篇。")
      + entry("start-trans", "", "翻译选择", "给英文，选中文。B 级就是这个方向。")
      + entry("go", "para", "一段翻译", "先自己试，再对参考译文。不打分。")
      + entry("start-cloze", "", "填空 5 题", "只填一个词或一个短语。")
      + "</div>";
  }

  function viewMatch() {
    const set = memory.match;
    if (!set) return "<p>没有匹配题。</p>";
    const rows = set.items.map(function (item, i) {
      const picked = set.picks[i] || "";
      const opts = set.options.map(function (op) {
        return '<option value="' + esc(op) + '"' + (op === picked ? " selected" : "") + ">" + esc(op) + "</option>";
      }).join("");
      return '<label class="field"><span>' + (i + 1) + ". " + esc(item.en) + '</span><select data-match="' + i + '"' + (set.submitted ? " disabled" : "") + '><option value="">请选择</option>' + opts + "</select></label>";
    }).join("");
    let result = "";
    if (set.submitted) {
      const bits = set.items.map(function (item, i) {
        const ok = set.picks[i] === item.answer;
        return "<li>" + esc(item.en) + " → " + esc(item.answer) + (ok ? " · 对" : " · 你选了 " + esc(set.picks[i] || "空")) + "</li>";
      }).join("");
      result = '<div class="explain"><b>' + set.score + " / " + set.items.length + "</b><ul>" + bits + "</ul></div>";
    }
    return ''
      + '<p class="kicker">匹配</p>'
      + '<h2 class="greet">' + esc(set.title) + "</h2>"
      + '<p class="sub">' + esc(set.prompt) + "</p>"
      + '<article class="card">' + rows + "</article>"
      + result
      + '<div class="row gap"><button type="button" class="btn primary" data-action="check-match">对答案</button><button type="button" class="btn ghost" data-action="go" data-view="exam">返回</button></div>';
  }

  function viewReading() {
    const rd = memory.reading;
    if (!rd) return "<p>没有阅读。</p>";
    const passage = T.readings.find(function (r) { return r.id === rd.id; });
    const qs = passage.questions.map(function (q, qi) {
      const opts = q.options.map(function (op, i) {
        let cls = "option";
        if (rd.submitted) {
          if (i === q.answer) cls += " right";
          else if (rd.picks[qi] === i) cls += " wrong";
        } else if (rd.picks[qi] === i) cls += " picked";
        return '<button type="button" class="' + cls + '" data-action="pick-read" data-q="' + qi + '" data-i="' + i + '">' + esc(op) + "</button>";
      }).join("");
      const explain = rd.submitted ? '<div class="explain">' + esc(q.explain) + "</div>" : "";
      return '<article class="card gap"><p><b>' + (qi + 1) + ". " + esc(q.stem) + "</b></p><div class=\"options\">" + opts + "</div>" + explain + "</article>";
    }).join("");
    return ''
      + '<p class="kicker">阅读</p>'
      + '<h2 class="greet">' + esc(passage.title) + "</h2>"
      + '<article class="card"><p class="passage">' + esc(passage.text) + "</p></article>"
      + (rd.showZh ? '<article class="card gap"><p class="zh">' + esc(passage.zh) + "</p></article>" : "")
      + qs
      + '<div class="row gap"><button type="button" class="btn" data-action="toggle-read-zh">' + (rd.showZh ? "收起中文" : "看中文大意") + "</button>"
      + '<button type="button" class="btn primary" data-action="submit-read">对答案</button>'
      + '<button type="button" class="btn ghost" data-action="go" data-view="exam">返回</button></div>'
      + '<p class="small">先做题再看中文。看了中文也不算作弊，这是在学，不是在考。</p>';
  }

  function viewPara() {
    const p = T.paragraph;
    const notes = p.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("");
    return ''
      + '<p class="kicker">翻译</p>'
      + '<h2 class="greet">先试着看懂，再对译文。</h2>'
      + '<article class="card"><p class="passage">' + esc(p.en) + '</p><div class="row gap"><button type="button" class="btn" data-action="speak" data-text="' + esc(p.en) + '">朗读</button></div></article>'
      + '<div class="field"><span>你的中文，写不写都行</span><textarea id="para-try" placeholder="看懂多少写多少，不用写漂亮。">' + esc(memory.paraTry || "") + "</textarea></div>"
      + (memory.paraShown ? '<article class="card gap"><p class="kicker">参考译文</p><p>' + esc(p.zh) + "</p><ul>" + notes + "</ul></article>" : "")
      + '<div class="row gap"><button type="button" class="btn primary" data-action="show-para">对一下译文</button><button type="button" class="btn ghost" data-action="go" data-view="exam">返回</button></div>'
      + '<p class="small">自由翻译不自动打分。和参考译文意思接近，就算过。</p>';
  }

  function viewWrite() {
    const cards = T.writings.map(function (w) {
      return '<button type="button" class="scene-card" data-action="open-write" data-id="' + w.id + '"><strong>' + esc(w.title) + "</strong><span>" + esc(w.scene) + "</span></button>";
    }).join("");
    return ''
      + '<p class="kicker">写作</p>'
      + '<h2 class="greet">应用文就三五句。</h2>'
      + '<p class="sub">B 级写作常考请假条、通知、留言、短信或邮件。先填空，再看范文。</p>'
      + '<div class="stack gap">' + cards + "</div>";
  }

  function viewWriteTask() {
    const w = T.writings.find(function (x) { return x.id === memory.writeId; });
    if (!w) return "<p>这篇找不到了。</p>";
    const body = w.parts.map(function (part, i) {
      if (part.t !== undefined && part.b === undefined) return esc(part.t).replace(/\n/g, "<br>");
      const cls = memory.writeResult ? (memory.writeResult[i] ? "blank ok" : "blank no") : "blank";
      const val = memory.writeValues && memory.writeValues[i] ? memory.writeValues[i] : "";
      return '<input class="' + cls + '" data-blank="' + i + '" placeholder="' + esc(part.hint) + '" aria-label="' + esc(part.hint) + '" value="' + esc(val) + '">';
    }).join("");
    const notes = w.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("");
    const shown = memory.writeShown;
    return ''
      + '<p class="kicker">写作</p>'
      + '<h2 class="greet">' + esc(w.title) + "</h2>"
      + '<p class="sub">' + esc(w.scene) + "</p>"
      + '<article class="card"><div class="model">' + body + "</div></article>"
      + (shown ? '<article class="card gap"><p class="kicker">范文</p><div class="model">' + esc(w.model) + '</div><p class="zh">' + esc(w.zh) + "</p><ul>" + notes + '</ul><button type="button" class="btn" data-action="copy-model" data-id="' + w.id + '">复制范文</button> <button type="button" class="btn" data-action="speak" data-text="' + esc(w.model.replace(/\n/g, " ")) + '">朗读范文</button></article>' : "")
      + '<div class="row gap"><button type="button" class="btn primary" data-action="check-write">对一下</button><button type="button" class="btn ghost" data-action="go" data-view="write">返回</button></div>';
  }

  function viewCloze() {
    const rows = T.clozes.map(function (c, i) {
      const val = memory.clozeValues && memory.clozeValues[i] ? memory.clozeValues[i] : "";
      const mark = memory.clozeResult ? (memory.clozeResult[i] ? " ok" : " no") : "";
      return '<label class="field"><span>' + esc(c.before.trim()) + " ______ " + esc(c.after.trim()) + " · " + esc(c.hint) + '</span>'
        + '<input type="text" class="' + mark.trim() + '" data-cloze="' + i + '" value="' + esc(val) + '" autocomplete="off">'
        + (memory.clozeResult ? '<span class="small">' + esc(c.explain) + " 参考：" + esc(c.answers[0]) + "</span>" : "")
        + "</label>";
    }).join("");
    return ''
      + '<p class="kicker">填空</p>'
      + '<h2 class="greet">只填一个词。</h2>'
      + '<p class="sub">大小写都行。不会就先空着，对完答案再记。</p>'
      + '<article class="card">' + rows + "</article>"
      + '<div class="row gap"><button type="button" class="btn primary" data-action="check-cloze">对答案</button><button type="button" class="btn ghost" data-action="go" data-view="exam">返回</button></div>';
  }

  function viewSos() {
    const g = T.sos[memory.sos.group] || T.sos[0];
    const item = g.items[memory.sos.index] || g.items[0];
    const tabs = T.sos.map(function (group, i) {
      return '<button type="button" class="chip' + (i === memory.sos.group ? " on" : "") + '" data-action="sos-group" data-i="' + i + '">' + esc(group.title) + "</button>";
    }).join("");
    return ''
      + '<p class="kicker">课上急救 · ' + (memory.sos.index + 1) + " / " + g.items.length + "</p>"
      + '<div class="chips">' + tabs + "</div>"
      + '<div class="big-sos"><p class="en">' + esc(item.en) + "</p><p class=\"zh\">" + esc(item.zh) + "</p><p class=\"hint\">" + esc(item.when) + "</p></div>"
      + '<div class="row gap" style="justify-content:center"><button type="button" class="btn primary" data-action="speak" data-text="' + esc(item.en) + '">大声朗读</button>'
      + '<button type="button" class="btn" data-action="speak" data-text="' + esc(item.en) + '" data-rate="0.7">慢一点</button></div>'
      + '<div class="row gap" style="justify-content:center"><button type="button" class="btn" data-action="sos-prev">上一句</button><button type="button" class="btn" data-action="sos-next">下一句</button></div>';
  }

  function viewMistakes() {
    if (!state.mistakes.length) {
      return '<p class="kicker">错题</p><h2 class="greet">还没有错题。</h2><p class="sub">做题时错了，或者点了「先看答案」，会记在这里。</p>';
    }
    const list = state.mistakes.slice(0, 20).map(function (m) {
      return '<article class="card"><p class="en" style="font-size:22px">' + esc(m.stem) + "</p><p class=\"zh\">答案：" + esc(m.options[m.answer]) + "</p><p class=\"small\">" + esc(m.explain) + "</p></article>";
    }).join("");
    return ''
      + '<p class="kicker">错题 · ' + state.mistakes.length + " 题</p>"
      + '<h2 class="greet">再遇见一次就好。</h2>'
      + '<div class="row gap"><button type="button" class="btn primary" data-action="retry-mistakes">再练这些</button></div>'
      + '<div class="stack gap">' + list + "</div>";
  }

  function viewMe() {
    const known = Object.keys(state.words).filter(function (id) { return state.words[id].box >= 3; }).length;
    const voice = pickVoice();
    return ''
      + '<p class="kicker">我的</p>'
      + '<h2 class="greet">' + esc(displayName()) + "</h2>"
      + '<p class="sub">' + esc(state.major || "未填专业") + (state.hometown ? " · " + esc(state.hometown) : "") + "</p>"
      + '<div class="stats gap">'
      + stat(state.streak, "连续天数")
      + stat(known, "记住的词")
      + stat(state.points, "学习分")
      + stat(state.stats.answered ? Math.round(state.stats.correct / state.stats.answered * 100) + "%" : "—", "做对比例")
      + "</div>"
      + '<article class="card gap"><p class="kicker">专转本先别慌</p><p>专转本英语比现在这个台阶高。眼下先做三件事：课上能说出「请再说一遍」；分清 am / is / are 和三个时态；能写请假条和三句邮件。这三件做到，B 级才有底。这个页面负责把地基垫平，不替代课本和老师。</p></article>'
      + '<article class="card gap"><p class="kicker">设置</p>'
      + '<div class="field"><span>怎么称呼你</span><input id="set-name" type="text" value="' + esc(state.name) + '" maxlength="20"></div>'
      + '<div class="field"><span>专业</span><input id="set-major" type="text" value="' + esc(state.major) + '" maxlength="30"></div>'
      + '<div class="field"><span>家乡，选填</span><input id="set-home" type="text" value="' + esc(state.hometown) + '" maxlength="20"></div>'
      + '<div class="field"><span>现在的台阶</span><select id="set-level"><option value="beginner"' + (state.level === "beginner" ? " selected" : "") + '>单词还发虚</option><option value="basic"' + (state.level === "basic" ? " selected" : "") + '>简单句能看懂</option><option value="exam"' + (state.level === "exam" ? " selected" : "") + ">想过 B 级</option></select></div>"
      + '<div class="row gap"><button type="button" class="btn primary" data-action="save-settings">保存</button></div></article>'
      + '<article class="card gap"><p class="kicker">进度只在这台浏览器里</p><p class="small">换浏览器或清缓存会丢。可以先导出。' + (voice ? "已找到英语语音：" + esc(voice.name) + "。" : "还没找到英语语音。Windows 设置 → 时间和语言 → 语音，添加英语后，朗读会自然很多。") + "</p>"
      + '<div class="row"><button type="button" class="btn" data-action="export">导出进度</button><button type="button" class="btn" data-action="import">导入进度</button><button type="button" class="btn bad" data-action="reset">清空</button></div></article>';
  }

  function stat(n, label) {
    return '<article class="stat card"><b>' + esc(n) + "</b><span>" + esc(label) + "</span></article>";
  }

  function viewAsk() {
    const result = memory.askResult;
    const samples = ["shipment 什么意思", "He don't understand.", "为什么用 is", "quantity 和 quality", "请假怎么说"];
    const chips = samples.map(function (q) {
      return '<button type="button" class="chip" data-action="ask-sample" data-q="' + esc(q) + '">' + esc(q) + "</button>";
    }).join("");
    const history = (state.askHistory || []).slice(0, 6).map(function (q) {
      return '<button type="button" class="chip" data-action="ask-sample" data-q="' + esc(q) + '">' + esc(q) + "</button>";
    }).join("");
    let body = "";
    if (result) {
      const bullets = (result.bullets || []).map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("");
      const paras = (result.paragraphs || []).map(function (p) { return '<p class="zh">' + esc(p) + "</p>"; }).join("");
      body = '<article class="card ask-result">'
        + '<p class="kicker">' + esc(result.kicker) + "</p>"
        + '<p class="en">' + esc(result.title) + "</p>"
        + (result.subtitle ? '<p class="zh">' + esc(result.subtitle) + "</p>" : "")
        + paras
        + (bullets ? '<ul class="note-list">' + bullets + "</ul>" : "")
        + (result.example ? '<p class="en" style="font-size:26px">' + esc(result.example.en) + '</p><p class="zh">' + esc(result.example.zh || "") + "</p>" : "")
        + '<div class="row gap">'
        + (result.speak ? '<button type="button" class="btn primary" data-action="speak" data-text="' + esc(result.speak) + '">朗读</button><button type="button" class="btn" data-action="speak" data-text="' + esc(result.speak) + '" data-rate="0.72">慢一点</button>' : "")
        + (result.lessonId ? '<button type="button" class="btn" data-action="open-lesson" data-id="' + esc(result.lessonId) + '">' + esc(result.lessonLabel || "去学这一关") + "</button>" : "")
        + "</div></article>";
    }
    return ''
      + '<p class="kicker">问一问</p>'
      + '<h2 class="greet">丢一个词，或贴一句话。</h2>'
      + '<p class="sub">查意思、看常见语法错误、问「为什么用 is」。这是离线辅导，断网也能用。讲不稳的会直说，不编答案。</p>'
      + '<div class="field"><span>单词、句子，或一句中文问题</span>'
      + '<textarea id="ask-q" maxlength="240" placeholder="例如：The goods will arrive on Monday.">' + esc(memory.askQuery || "") + "</textarea></div>"
      + '<div class="row gap"><button type="button" class="btn primary" data-action="ask">问一问</button></div>'
      + '<div class="chips gap">' + chips + "</div>"
      + body
      + (history ? '<p class="small gap">最近问过</p><div class="chips">' + history + "</div>" : "");
  }

  function viewWelcome() {
    const level = memory.draft.level;
    return ''
      + '<div class="welcome"><p class="kicker">' + esc(T.school.zh) + "</p>"
      + "<h1>英语差，就从能说出口的短句开始。</h1>"
      + "<p class=\"sub\">给大一同学的英语伴学。不用注册，不用联网。每天 15 分钟：几个单词、一个语法点、几道题。进度存在这台电脑的这个浏览器里。</p>"
      + '<article class="card gap"><div class="field"><span>怎么称呼你，可以不填</span><input id="f-name" type="text" maxlength="20" placeholder="你的名字" value="' + esc(memory.draft.name) + '"></div>'
      + '<div class="field"><span>专业</span><input id="f-major" type="text" maxlength="30" value="' + esc(memory.draft.major) + '"></div>'
      + '<div class="chips gap">' + ["供应链运营", "机械制造", "电气自动化", "计算机", "商务", "电子商务"].map(function (m) {
        return '<button type="button" class="chip" data-action="chip-major" data-major="' + m + '">' + m + "</button>";
      }).join("") + "</div>"
      + '<div class="field"><span>家乡，选填。写了会放进自我介绍</span><input id="f-home" type="text" maxlength="20" placeholder="例如：扬州" value="' + esc(memory.draft.hometown) + '"></div>'
      + '<div class="field"><span>英语现在大概什么程度</span><div class="levels">'
      + levelCard("beginner", "单词还发虚", "从救命句和 be 动词开始。", level)
      + levelCard("basic", "简单句能看懂", "校园英语，加上供应链常用词。", level)
      + levelCard("exam", "想过 B 级", "按考试题型练。基础不稳也可以选，不会锁关。", level)
      + "</div></div>"
      + '<div class="row gap"><button type="button" class="btn primary" data-action="start">开始今天的 15 分钟</button></div>'
      + '<p class="small">不用安装。进度只存在这台浏览器里，换浏览器之前先到「我的」里导出。</p></article></div>';
  }

  function levelCard(id, title, desc, current) {
    return '<button type="button" class="level' + (current === id ? " on" : "") + '" data-action="pick-level" data-level="' + id + '"><b>' + title + "</b><span>" + desc + "</span></button>";
  }

  function render() {
    applyTheme();
    if (!state.ready) {
      app.innerHTML = viewWelcome();
      return;
    }
    touchDay();
    const view = memory.view;
    const active = { "word-study": "words", lesson: "grammar", scene: "speak", quiz: "exam", reading: "exam", match: "exam", para: "exam", cloze: "exam", "write-task": "write", mistakes: "me", sos: "sos", ask: "ask" }[view] || view;
    let body = "";
    if (view === "home") body = viewHome();
    else if (view === "ask") body = viewAsk();
    else if (view === "words") body = viewWords();
    else if (view === "word-study") body = viewWordStudy();
    else if (view === "grammar") body = viewGrammar();
    else if (view === "lesson") body = viewLesson();
    else if (view === "quiz") body = viewQuiz();
    else if (view === "speak") body = viewSpeak();
    else if (view === "scene") body = viewScene();
    else if (view === "exam") body = viewExam();
    else if (view === "match") body = viewMatch();
    else if (view === "reading") body = viewReading();
    else if (view === "para") body = viewPara();
    else if (view === "cloze") body = viewCloze();
    else if (view === "write") body = viewWrite();
    else if (view === "write-task") body = viewWriteTask();
    else if (view === "sos") body = viewSos();
    else if (view === "mistakes") body = viewMistakes();
    else if (view === "me") body = viewMe();
    else body = viewHome();
    app.innerHTML = shell(body, active);
  }

  function readDraft() {
    const name = document.getElementById("f-name");
    const major = document.getElementById("f-major");
    const home = document.getElementById("f-home");
    if (name) memory.draft.name = name.value;
    if (major) memory.draft.major = major.value;
    if (home) memory.draft.hometown = home.value;
  }

  function startWords(packId) {
    const queue = buildQueue(packId);
    if (!queue.length) {
      toast("这组今天没有词。");
      return;
    }
    memory.word = {
      queue: queue,
      index: 0,
      flipped: false,
      zhFirst: false,
      stats: { know: 0, hard: 0, again: 0 }
    };
    go("word-study");
  }

  function startQuiz(items, opts) {
    memory.quiz = {
      items: items,
      index: 0,
      title: opts.title,
      kind: opts.kind,
      lessonId: opts.lessonId || "",
      picked: null,
      correct: 0,
      done: false
    };
    go("quiz");
  }

  function pushMistake(q, your) {
    const item = {
      id: q.id,
      stem: q.stem,
      options: q.options,
      answer: q.answer,
      explain: q.explain,
      your: your,
      n: 1
    };
    const old = state.mistakes.find(function (m) { return m.id === q.id; });
    if (old) item.n = old.n + 1;
    state.mistakes = [item].concat(state.mistakes.filter(function (m) { return m.id !== q.id; })).slice(0, 60);
  }

  function recordAnswer(ok, q, your, countExam) {
    state.stats.answered++;
    if (ok) {
      state.stats.correct++;
      state.todayCorrect++;
      state.points += 5;
      if (memory.quiz.kind === "mistake") {
        state.mistakes = state.mistakes.filter(function (m) { return m.id !== q.id; });
      }
    } else {
      state.points += 1;
      pushMistake(q, your);
    }
    if (countExam) state.quizToday++;
    memory.quiz.correct += ok ? 1 : 0;
    maybeStreak();
    save();
  }

  function rateWord(id, rating) {
    const today = todayStr();
    const rec = state.words[id] || { box: 0, due: today, right: 0, wrong: 0 };
    if (rating === "again") {
      rec.box = 0;
      rec.due = today;
      rec.wrong++;
    } else if (rating === "hard") {
      rec.due = addDays(today, 1);
    } else {
      rec.box = Math.min(5, rec.box + 1);
      rec.right++;
      rec.due = addDays(today, [0, 2, 4, 8, 16, 30][rec.box]);
    }
    state.words[id] = rec;
    state.reviewsToday++;
    state.points += rating === "know" ? 4 : 3;
    maybeStreak();
    save();
  }

  const handlers = {
    go: function (el) { go(el.dataset.view || "home"); },
    theme: function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      save();
      applyTheme();
      render();
    },
    "pick-level": function (el) {
      readDraft();
      memory.draft.level = el.dataset.level;
      render();
    },
    "chip-major": function (el) {
      const input = document.getElementById("f-major");
      if (input) input.value = el.dataset.major;
      memory.draft.major = el.dataset.major;
    },
    start: function () {
      readDraft();
      state.ready = true;
      state.name = memory.draft.name.trim().slice(0, 20);
      state.major = memory.draft.major.trim().slice(0, 30) || "供应链运营";
      state.hometown = memory.draft.hometown.trim().slice(0, 20);
      state.level = memory.draft.level || "beginner";
      state.day = todayStr();
      save();
      go("home");
    },
    speak: function (el) {
      speak(el.dataset.text, Number(el.dataset.rate) || 0.88);
    },
    "start-daily-words": function () { startWords(null); },
    "start-pack": function (el) { startWords(el.dataset.pack); },
    reveal: function () {
      if (memory.word) memory.word.flipped = true;
      render();
    },
    "toggle-zh": function () {
      if (!memory.word) return;
      memory.word.zhFirst = !memory.word.zhFirst;
      memory.word.flipped = false;
      render();
    },
    rate: function (el) {
      const session = memory.word;
      if (!session || !session.flipped) return;
      const rating = el.dataset.rate;
      const w = session.queue[session.index];
      rateWord(w.id, rating);
      session.stats[rating]++;
      if (rating === "again" && session.queue.length < 16) {
        const later = session.queue.slice(session.index + 1).some(function (item) { return item.id === w.id; });
        if (!later) session.queue.push(w);
      }
      session.index++;
      session.flipped = false;
      render();
    },
    "go-grammar": function () {
      const order = ["be", "present", "questions", "there", "past", "future", "modal", "link", "perfect", "passive"];
      const next = order.find(function (id) { return (state.grammarDone[id] || 0) < 3; }) || "be";
      memory.lessonId = next;
      go("lesson");
    },
    "open-lesson": function (el) {
      memory.lessonId = el.dataset.id;
      go("lesson");
    },
    "start-lesson-quiz": function (el) {
      const ls = T.lessons.find(function (x) { return x.id === el.dataset.id; });
      startQuiz(ls.quiz, { title: ls.title, kind: "grammar", lessonId: ls.id });
    },
    pick: function (el) {
      const qz = memory.quiz;
      if (!qz || qz.picked !== null || qz.done) return;
      const i = Number(el.dataset.i);
      const q = qz.items[qz.index];
      qz.picked = i;
      recordAnswer(i === q.answer, q, i, qz.kind === "exam" || qz.kind === "mistake");
      render();
    },
    "show-answer": function () {
      const qz = memory.quiz;
      if (!qz || qz.picked !== null) return;
      const q = qz.items[qz.index];
      qz.picked = -1;
      recordAnswer(false, q, -1, qz.kind === "exam" || qz.kind === "mistake");
      render();
    },
    "next-q": function () {
      const qz = memory.quiz;
      if (!qz || qz.picked === null) return;
      qz.index++;
      qz.picked = null;
      if (qz.index >= qz.items.length) {
        qz.done = true;
        if (qz.kind === "grammar") {
          state.didGrammar = true;
          const prev = state.grammarDone[qz.lessonId] || 0;
          state.grammarDone[qz.lessonId] = Math.max(prev, qz.correct);
        }
        if (qz.kind === "listen") state.didListen = true;
        maybeStreak();
        save();
      }
      render();
    },
    "open-scene": function (el) {
      memory.scene = { id: el.dataset.id, index: 0 };
      go("scene");
    },
    "scene-prev": function () {
      if (memory.scene) memory.scene.index = Math.max(0, memory.scene.index - 1);
      render();
    },
    "scene-next": function () {
      const scene = currentScene();
      if (!scene || !memory.scene) return;
      if (memory.scene.index + 1 >= scene.lines.length) {
        state.didListen = true;
        maybeStreak();
        save();
        toast("这段读完了。今天算练过听说。");
        go("speak");
        return;
      }
      memory.scene.index++;
      render();
    },
    shadow: function () {
      const scene = currentScene();
      if (!scene) return;
      const line = scene.lines[memory.scene.index];
      const box = document.getElementById("shadow-result");
      if (!canRecognize()) {
        if (box) box.textContent = "麦克风用不了。你现在出声读一遍，读完就算练过。不用等打分。";
        speak(line.en, 0.8);
        return;
      }
      const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new Rec();
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      if (box) box.textContent = "在听。读完这句就停。";
      rec.onresult = function (ev) {
        const heard = ev.results[0][0].transcript || "";
        const norm = function (s) { return s.toLowerCase().replace(/[^a-z\s]/g, "").replace(/\s+/g, " ").trim(); };
        const expect = norm(line.en).split(" ").filter(Boolean);
        const got = {};
        norm(heard).split(" ").forEach(function (w) { if (w) got[w] = true; });
        const hit = expect.filter(function (w) { return got[w]; }).length;
        const score = expect.length ? hit / expect.length : 0;
        let msg = "麦克风听到：" + heard + "。";
        if (score >= 0.7) msg += "读到了。";
        else if (score >= 0.4) msg += "有几个词对了，再听一遍慢的。";
        else msg += "没对上。口音重或句子里有空格时，机器常听错，不要因此怀疑自己。";
        if (box) box.textContent = msg;
      };
      rec.onerror = function () {
        if (box) box.textContent = "没听清。自己出声读一遍也算数。";
      };
      rec.start();
    },
    "start-listen": function () {
      startQuiz(T.listen, { title: "听力选择", kind: "listen" });
    },
    "start-exam": function () {
      const unseen = T.choices.filter(function (q) { return state.seenQuiz.indexOf(q.id) < 0; });
      const pool = unseen.length >= 10 ? unseen : T.choices;
      const items = shuffle(pool).slice(0, 10);
      items.forEach(function (q) {
        state.seenQuiz.push(q.id);
      });
      state.seenQuiz = state.seenQuiz.slice(-40);
      save();
      startQuiz(items, { title: "词汇语法", kind: "exam" });
    },
    "start-trans": function () {
      startQuiz(T.translations, { title: "翻译选择", kind: "exam" });
    },
    "start-cloze": function () {
      memory.clozeValues = {};
      memory.clozeResult = null;
      go("cloze");
    },
    "check-cloze": function () {
      if (memory.clozeResult) return;
      const values = {};
      const result = {};
      let score = 0;
      document.querySelectorAll("[data-cloze]").forEach(function (input) {
        const i = Number(input.dataset.cloze);
        values[i] = input.value;
        const c = T.clozes[i];
        const val = input.value.trim().toLowerCase();
        const good = c.answers.some(function (a) { return a === val; });
        result[i] = good;
        if (good) score++;
        else pushMistake({ id: c.id, stem: c.before + "______" + c.after, options: c.answers, answer: 0, explain: c.explain }, -1);
      });
      memory.clozeValues = values;
      memory.clozeResult = result;
      state.quizToday += T.clozes.length;
      state.stats.answered += T.clozes.length;
      state.stats.correct += score;
      state.points += score * 4;
      maybeStreak();
      save();
      toast(score + " / " + T.clozes.length);
      render();
    },
    "start-match": function (el) {
      const src = T.matchSets.find(function (m) { return m.id === el.dataset.view; });
      memory.match = { id: src.id, title: src.title, prompt: src.prompt, items: src.items, options: src.options, picks: [], submitted: false, score: 0 };
      go("match");
    },
    "check-match": function () {
      const set = memory.match;
      if (!set || set.submitted) return;
      const selects = document.querySelectorAll("[data-match]");
      set.picks = [];
      selects.forEach(function (sel) { set.picks[Number(sel.dataset.match)] = sel.value; });
      let score = 0;
      set.items.forEach(function (item, i) {
        const ok = set.picks[i] === item.answer;
        if (ok) score++;
        else pushMistake({ id: "match-" + set.id + "-" + i, stem: item.en, options: set.options, answer: set.options.indexOf(item.answer), explain: item.en + " 是「" + item.answer + "」。" }, set.options.indexOf(set.picks[i]));
      });
      set.score = score;
      set.submitted = true;
      state.quizToday += set.items.length;
      state.stats.answered += set.items.length;
      state.stats.correct += score;
      state.points += score * 3;
      maybeStreak();
      save();
      render();
    },
    "start-reading": function (el) {
      memory.reading = { id: el.dataset.view, picks: {}, submitted: false, showZh: false };
      go("reading");
    },
    "pick-read": function (el) {
      if (!memory.reading || memory.reading.submitted) return;
      memory.reading.picks[el.dataset.q] = Number(el.dataset.i);
      render();
    },
    "toggle-read-zh": function () {
      if (memory.reading) memory.reading.showZh = !memory.reading.showZh;
      render();
    },
    "submit-read": function () {
      const rd = memory.reading;
      if (!rd || rd.submitted) return;
      const passage = T.readings.find(function (r) { return r.id === rd.id; });
      let score = 0;
      passage.questions.forEach(function (q, i) {
        const ok = rd.picks[i] === q.answer;
        if (ok) score++;
        else pushMistake({ id: passage.id + "-" + i, stem: q.stem, options: q.options, answer: q.answer, explain: q.explain }, rd.picks[i]);
        state.stats.answered++;
        if (ok) state.stats.correct++;
      });
      rd.submitted = true;
      rd.showZh = true;
      state.quizToday += passage.questions.length;
      state.points += score * 4;
      maybeStreak();
      save();
      toast(score + " / " + passage.questions.length);
      render();
    },
    "show-para": function () {
      const ta = document.getElementById("para-try");
      memory.paraTry = ta ? ta.value : (memory.paraTry || "");
      memory.paraShown = true;
      state.didWrite = true;
      maybeStreak();
      save();
      render();
    },
    "open-write": function (el) {
      memory.writeId = el.dataset.id;
      memory.writeShown = false;
      memory.writeResult = null;
      memory.writeValues = {};
      go("write-task");
    },
    "check-write": function () {
      const w = T.writings.find(function (x) { return x.id === memory.writeId; });
      const result = {};
      const values = {};
      let blanks = 0;
      let ok = 0;
      document.querySelectorAll("[data-blank]").forEach(function (input) {
        const i = Number(input.dataset.blank);
        const part = w.parts[i];
        values[i] = input.value;
        const val = input.value.trim().toLowerCase();
        const good = part.loose ? val.length > 0 : part.answers.some(function (a) { return a === val; });
        result[i] = good;
        blanks++;
        if (good) ok++;
      });
      memory.writeValues = values;
      memory.writeResult = result;
      const firstCheck = !memory.writeShown;
      memory.writeShown = true;
      if (firstCheck && ok >= Math.ceil(blanks * 0.6)) {
        state.didWrite = true;
        state.points += 8;
        maybeStreak();
        save();
      }
      render();
      toast(ok + " / " + blanks + " 个空对了");
    },
    "copy-model": function (el) {
      const w = T.writings.find(function (x) { return x.id === el.dataset.id; });
      const done = function (ok) { toast(ok ? "范文已复制" : "复制失败，手动选中范文即可"); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(w.model).then(function () { done(true); }, function () { done(false); });
      } else done(false);
    },
    "sos-group": function (el) {
      memory.sos.group = Number(el.dataset.i);
      memory.sos.index = 0;
      render();
    },
    "sos-prev": function () {
      const g = T.sos[memory.sos.group];
      memory.sos.index = (memory.sos.index - 1 + g.items.length) % g.items.length;
      render();
    },
    "sos-next": function () {
      const g = T.sos[memory.sos.group];
      memory.sos.index = (memory.sos.index + 1) % g.items.length;
      render();
    },
    "retry-mistakes": function () {
      const items = state.mistakes.slice(0, 8).map(function (m) {
        return { id: m.id, stem: m.stem, options: m.options, answer: m.answer, explain: m.explain };
      });
      startQuiz(items, { title: "错题再练", kind: "mistake" });
    },
    "save-settings": function () {
      state.name = (document.getElementById("set-name").value || "").trim().slice(0, 20);
      state.major = (document.getElementById("set-major").value || "").trim().slice(0, 30) || state.major;
      state.hometown = (document.getElementById("set-home").value || "").trim().slice(0, 20);
      state.level = document.getElementById("set-level").value || state.level;
      save();
      toast("已保存");
      render();
    },
    export: function () {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "工院英语伴学-进度.json";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    },
    import: function () {
      document.getElementById("import-file").click();
    },
    "ask-from-home": function () {
      const input = document.getElementById("home-ask");
      runAsk(input ? input.value : "");
    },
    "ask-sample": function (el) {
      runAsk(el.dataset.q || "");
    },
    ask: function () {
      const box = document.getElementById("ask-q");
      runAsk(box ? box.value : (memory.askQuery || ""));
    },
    reset: function () {
      if (!window.confirm("确定清空这台浏览器里的学习记录吗？清了不能恢复，除非你之前导出过。")) return;
      state = defaultState();
      save();
      memory.view = "home";
      render();
    }
  };

  document.body.addEventListener("click", function (e) {
    const el = e.target.closest("[data-action]");
    if (!el || !app.contains(el)) return;
    const fn = handlers[el.dataset.action];
    if (!fn) return;
    e.preventDefault();
    fn(el, e);
  });

  document.body.addEventListener("input", function (e) {
    const el = e.target.closest("[data-input]");
    if (!el) return;
    if (el.dataset.input === "filter-words") {
      memory.wordQuery = el.value;
      const keep = el.value;
      render();
      const again = document.getElementById("word-q");
      if (again) {
        again.focus();
        again.setSelectionRange(keep.length, keep.length);
      }
    }
  });

  function runAsk(raw) {
    const q = String(raw || "").trim();
    memory.askQuery = q;
    memory.askResult = explain.ask(q);
    if (q) {
      state.askHistory = [q].concat((state.askHistory || []).filter(function (item) { return item !== q; })).slice(0, 8);
      save();
    }
    if (memory.view !== "ask") go("ask");
    else {
      render();
      const box = document.getElementById("ask-q");
      if (box) box.focus();
    }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target && (e.target.id === "ask-q" || e.target.id === "home-ask") && !e.shiftKey) {
      e.preventDefault();
      if (e.target.id === "home-ask") handlers["ask-from-home"]();
      else handlers.ask();
      return;
    }
    if (e.target && e.target.matches && e.target.matches("input, textarea, select")) return;
    if (memory.view === "word-study" && memory.word && memory.word.index < memory.word.queue.length) {
      if (e.key === " ") {
        e.preventDefault();
        handlers.reveal();
      } else if (memory.word.flipped && (e.key === "1" || e.key === "2" || e.key === "3")) {
        handlers.rate({ dataset: { rate: e.key === "1" ? "again" : e.key === "2" ? "hard" : "know" } });
      }
    }
  });

  document.getElementById("import-file").addEventListener("change", function (e) {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data || typeof data !== "object" || !data.words) throw new Error("bad");
        state = load();
        const base = defaultState();
        state = {
          ...base,
          ...data,
          ready: true,
          words: data.words || {},
          grammarDone: data.grammarDone || {},
          mistakes: data.mistakes || [],
          studyDates: data.studyDates || [],
          seenQuiz: data.seenQuiz || [],
          stats: data.stats || base.stats
        };
        save();
        toast("进度已导入");
        go("home");
      } catch (err) {
        toast("这个文件读不了");
      }
    };
    reader.readAsText(file);
  });

  if (canSpeak()) {
    window.speechSynthesis.onvoiceschanged = function () { pickVoice(); };
  }

  render();
})();
