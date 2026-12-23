/* ═══════════════════════════════════════════════════════════════════════
   3호 · Inside-Actor — 드라마 대본 학습 화면
   작품별 → 시즌·화수 순서로 열리고, 화마다
   📌 정리 · 🔤 표현 · ✅ 퀴즈 · 🎬 대본(파트별 이어 듣기) 네 탭을 봅니다.
   2호 영상·강의(video-lectures)의 드라마 카드 디자인·동작을 그대로 옮겼습니다.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var subEl = document.getElementById('hdrSub');
  var CACHE = {}, MAN = null, renderToken = 0;
  var state = { work: null, season: null, ep: null, tab: 'summary', part: 1, q: {}, rate: 1, playing: false };
  var RATES = [0.7, 1, 1.25, 1.5];

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  /* 발음 강세·장음 — 강세는 정확히 한 음절(한 글자)만 보라색 굵은 밑줄,
     장음은 그 음절 바로 뒤에 '-'. 낱말 끝 [강]은 첫 음절을 강조하고,
     강세가 첫 음절이 아닌 낱말은 STRESS_AT에 적어 둔다. */
  var STRESS_AT = {
    '제네트':1, '존고러오라러':1, '터나르':1, '키뉴치터니':1, '메그프로발':1, '이좀라저':1, '우탄':1, '터란':1,
    '이겐':1, '샤라너크':1, '에베데트':1, '엘셰타르':1, '죌드셰그오스타이':1, '죌드셰게트':1, '메그네지':1, '퍼저스토반':1,
    '베귈':1, '볼트보르':1, '인카브':1, '피자트':1, '세크레녜벤':1, '버러미트':1, '어미트':1, '펠베헤트':1,
    '소크냐':1, '세크레니벤':1, '메레그':1, '나드라고트':1, '버러미옌':1, '나드라그':1, '아기나크':1, '비셸리':1,
    '메레게':1, '소크냐반':1, '쉬레테슈너피':1, '부리야버':1, '멘니':1, '부리버':1, '이데게시':1, '세레티':1,
    '엘메지':1, '메지':1, '에쥐슈트':1, '냐크란초트':1, '냐크란츠':1, '어런':1, '머치커':1, '냐크란촌':1,
    '리러':1, '메그베시':1, '레메리':1, '레카낙':1, '테체니':1, '미클로시':1, '민덴':1, '레겔':1,
    '코란':1, '이시크':1, '에지':1, '테아트':1, '어즈':1, '어우토야발':1, '돌고즈니':1, '문카여':1,
    '케즈되디크':1, '서카치':1, '벤데게크':1, '쇼크':1, '퀴뢴뵈죄':1, '오르사그보울':1, '버라차고시크':1, '볼도그':1,
    '어미코르':1, '베세르게트':1, '벤데게켈':1, '어코르':1, '어널머시':1, '이로더이':1, '문카야트':1, '이즈걸머사브':1,
    '세레트':1, '바샤롤니':1, '베셀게트니':1, '터랄니':1, '볼티':1, '이슈콜라반':1, '페테르네크':1, '케베시':1,
    '미팅에크':1, '뢰비드':1, '쉬네테케트':1, '메헤트':1, '하재':1, '레겔리트':1, '벤데게크네크':1, '니엘베트':1,
    '베세르네크':1, '버라차고시':1, '엠베렐':1, '투드':1, '터라르코즈니':1, '유디트낙':1, '사미토게프':1, '케페르뉴트':1,
    '사미토게페헤즈':1, '페케테':1, '베시':1, '케스펜젤':1, '호스날':1, '케스펜스트':1, '너됴니':1, '어조크':1,
    '프로발':1, '어우토여':1, '인둘':1, '버인둘':1, '네지':1, '볼토크':1, '야르토크':1, '케슈테크':1,
    '되은퇴트':1, '부스알':1, '레메르테':1, '케시크':1, '어코르트':1, '케슈니':1, '엘쇠':1, '레기':1,
    '텐니':1, '죄버레':1, '이덴':1, '엘쾰트외즈니':1, '릴러':1, '치푀트':1, '어커르':1, '벤니':1,
    '치노시':1, '치푀':1, '치푀볼트번':1, '펠프로바알':1, '엘뢰쇠르':1, '피로시':1, '케녤메시':1, '네지벤외트에제르':1,
    '포린트':1, '레테시':1, '볼트보올':1, '문카보올':1, '문커헤예엔':1, '어우토파얀':1, '마르크칼':1, '허러드니':1,
    '어우토파여':1, '투주폴트':1, '메르게시':1, '어우토야반':1, '민디그':1, '주폴트':1, '민덴놉':1, '모토르케레크파르트':1,
    '헤예트':1, '프로바여':1, '베인디터니':1, '어우토야트':1, '이지':1, '메네트렌데트':1, '바로시':1, '부소크':1,
    '러슈어크':1, '폰토션':1, '자르너크':1, '우지':1, '호지':1, '엘케슈니':1, '문카볼':1, '켈레크':1,
    '이소크':1, '어우토믈':1, '메제크':1, '문캄':1, '버조크':1, '투도크':1, '베세르게테크':1, '보레':1,
    '기리':1, '그와이흐':1, '코기드':1, '부이티':1, '흘루글리드':1, '글레디드':1, '시아라드':1, '이에이호에드':1,
    '기베일가르':1, '하피스':1, '버라트야트':1, '어바웃':2, '어바우트':2, '어겐':2, '어나더':2, '어너더':2,
    '비코즈':2, '컴퓨터':2, '컴퓨터즈':2, '디사이드':2, '디사이디드':2, '디사이즈':2, '익사이티드':2, '익사이팅':2,
    '익스펜시브':3, '익스펙팅':3, '어프레이드':3, '어슬립':2, '어레인지':2, '어레인지즈':2, '캐퍼티어리어':3, '일렉트로닉':4,
    '일렉트로닉스':4, '인스테드':3, '릴레이티드':2, '릴랙스':2, '투데이':2, '투게더':2, '투모로':2, '버케이션':3,
    '베지터블':2, '유니버시티':3, '프러페셔널':3, '프리페어링':3, '어클록':2, '어클락':2, '비포':2, '비f포':2,
    '이그잼즈':3, '프러스트레이티드':5, '피아노':2, '티비':2, '알렉스의':1
  };
  function pronUnits(t) {
    var u = [], i = 0;
    while (i < t.length) {
      var c = t.charAt(i);
      if ((c === 'v' || c === 'f') && /[가-힣]/.test(t.charAt(i + 1))) { u.push([i, i + 2]); i += 2; }
      else if (/[가-힣]/.test(c)) { u.push([i, i + 1]); i += 1; }
      else i += 1;
    }
    return u;
  }
  function stressToken(tok) {
    var base = '', marks = [], i = 0;
    while (i < tok.length) {
      if (tok.charAt(i) === '[') {
        var e = tok.indexOf(']', i);
        if (e > i) {
          var tag = tok.slice(i, e + 1);
          if (tag === '[강]' || tag === '[장]' || tag === '[강·장]') { marks.push({ t: tag, at: base.length }); i = e + 1; continue; }
        }
      }
      base += tok.charAt(i); i += 1;
    }
    var units = pronUnits(base);
    if (!units.length) return base;
    var idx = -1, longs = {}, a, b;
    var comb = null, mk = null, stressCount = 0;
    for (a = 0; a < marks.length; a++) {
      if (marks[a].t === '[강·장]' && !comb) comb = marks[a];
      if (marks[a].t === '[강]') { stressCount += 1; if (!mk) mk = marks[a]; }
    }
    if (comb) {
      for (a = 0; a < units.length; a++) if (units[a][1] <= comb.at) idx = a;
    } else if (mk) {
      var key = String(base).replace(/[^가-힣vVfF]/g, '');
      var hit = STRESS_AT[base];
      if (hit == null) hit = STRESS_AT[key];
      if (hit != null && hit > 0) idx = Math.min(hit, units.length) - 1;
      else if (stressCount > 1) idx = 0;
      else {
        idx = -1;
        for (a = 0; a < units.length; a++) if (units[a][0] === mk.at) { idx = a; break; }
        if (idx < 0) idx = 0;
      }
    }
    for (a = 0; a < marks.length; a++) {
      if (marks[a].t !== '[장]' && marks[a].t !== '[강·장]') continue;
      var last = -1, next = -1;
      for (b = 0; b < units.length; b++) {
        if (units[b][1] <= marks[a].at) last = b;
        else if (next < 0 && units[b][0] >= marks[a].at) next = b;
      }
      if (last >= 0) longs[last] = 1;
      else if (next >= 0) longs[next] = 1;
    }
    var out = '', prev = 0;
    for (a = 0; a < units.length; a++) {
      out += base.slice(prev, units[a][0]);
      var txt = base.slice(units[a][0], units[a][1]);
      out += (a === idx) ? '<span class="pron-stress">' + txt + '</span>' : txt;
      prev = units[a][1];
      if (longs[a]) out += '-';
    }
    return out + base.slice(prev);
  }
  function stressHtml(s) {
    return esc(String(s == null ? '' : s)).replace(/[^\s<>\[\]&()（）]*(?:\[(?:강·장|[강장])\][^\s<>\[\]&()（）]*)+/g, stressToken);
  }
  function mdInline(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  }
  /* 강의 자막의 알아듣지 못한 부분 표시 — 글자 대신 회색 배지로 보여 준다 */
  function scriptText(s) {
    return esc(s).replace(/\[INAUDIBLE\]|\[들리지 않음\]/g, '<span class="inaud">안 들림</span>');
  }


  var voices = [];
  function refreshVoices() {
    try { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch (e) { voices = []; }
  }
  if (window.speechSynthesis) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }
  var BAD = /(sandy|shelley|eddy|flo|grandma|grandpa|reed|rocko|albert|zarvox|trinoids|whisper|bells|bubbles|jester|organ|superstar|wobble|bahh|boing|cellos|good news|bad news|pipe organ|deranged|hysterical|kathy|fred)/i;
  function pickVoice() {
    var best = null, score = -1;
    for (var i = 0; i < voices.length; i++) {
      var v = voices[i] || {};
      var lg = String(v.lang || '').toLowerCase();
      if (lg.indexOf('en') !== 0) continue;
      var s = 1;
      if (lg === 'en-gb') s += 5;
      if (/google uk english female|google uk english male|daniel|serena|kate|arthur|stephanie|sonia|libby|ryan|en-gb/i.test(v.name || '')) s += 3;
      if (BAD.test(v.name || '')) s -= 8;
      if (s > score) { score = s; best = v; }
    }
    return best;
  }
  /* 저장소에 실어 둔 mp3(audio/en/<해시>.mp3)를 먼저 재생한다.
     삼성 인터넷·인앱 브라우저는 기기 TTS(speechSynthesis)를 자주 버리지만 mp3는 그대로 난다.
     mp3가 없는 문장만 기기 TTS로 읽고, 그때도 cancel() 직후 speak()가 버려지는 문제를 보정한다. */
  var AUDIO_BASE = 'audio/';
  var AUDIO_DIR = 'en';
  var AUDIO_MAN = null, audioLoading = null;
  var audioEl = (typeof Audio === 'function') ? new Audio() : null;
  var audioTok = 0;
  function audioNorm(t) { return String(t == null ? '' : t).replace(/\s+/g, ' ').trim(); }
  /* mp3 생성기(gen_mp3.py)와 같은 해시 — FNV-1a 32bit(UTF-8) */
  function hashText(s) {
    var t = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(), h = 0x811c9dc5;
    if (typeof TextEncoder !== 'undefined') {
      var b = new TextEncoder().encode(t);
      for (var i = 0; i < b.length; i++) { h ^= b[i]; h = Math.imul(h, 0x01000193) >>> 0; }
    } else {
      for (var j = 0; j < t.length; j++) { h ^= (t.charCodeAt(j) & 0xff); h = Math.imul(h, 0x01000193) >>> 0; }
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  function ensureAudio() {
    if (AUDIO_MAN) return Promise.resolve();
    if (audioLoading) return audioLoading;
    audioLoading = fetch(AUDIO_BASE + 'index.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        AUDIO_MAN = {};
        var list = (j && j.hashes && j.hashes[AUDIO_DIR]) || [];
        for (var i = 0; i < list.length; i++) AUDIO_MAN[list[i]] = 1;
      })
      .catch(function () { AUDIO_MAN = {}; });
    return audioLoading;
  }
  ensureAudio();   /* 화면을 열자마자 목록을 받아 둔다 — 첫 탭부터 mp3가 나가게 */
  function stopAudio() {
    audioTok++;
    if (!audioEl) return;
    try { audioEl.pause(); } catch (e) { }
    try { audioEl.currentTime = 0; } catch (e) { }
  }
  /* mp3로 재생을 시작했으면 true, 음원이 없어 기기 TTS로 넘겨야 하면 false */
  function playMp3(text, cb, onMiss) {
    if (!audioEl || !text) return false;
    var t = ++audioTok, missed = false;
    function miss() { if (missed) return; missed = true; if (onMiss) onMiss(); }
    function start() {
      if (t !== audioTok) return;
      var key = hashText(audioNorm(text));
      if (!AUDIO_MAN || !AUDIO_MAN[key]) { miss(); return; }
      try {
        audioEl.pause();
        audioEl.currentTime = 0;
        audioEl.src = AUDIO_BASE + AUDIO_DIR + '/' + key + '.mp3';
        audioEl.playbackRate = state.rate || 1;
        audioEl.onended = function () { if (t === audioTok && cb) cb(); };
        audioEl.onerror = function () { if (t === audioTok) miss(); };
        var pr = audioEl.play();
        if (pr && pr.catch) pr.catch(function () { if (t === audioTok) miss(); });
      } catch (e) { miss(); }
    }
    if (!AUDIO_MAN) { ensureAudio().then(start); return true; }
    start();
    return true;
  }

  /* 기기 TTS — 삼성 인터넷은 cancel() 직후 곧바로 speak() 를 부르면 발화를 오류 없이 버린다.
     그래서 끊은 뒤 CANCEL_GAP 만큼 쉬었다 말을 걸고, START_WAIT 안에 시작 신호가 없으면
     같은 발화를 한 번 더 건 뒤 다음 문장으로 넘어간다. */
  var CANCEL_GAP = 240, START_WAIT = 900;
  var cancelAt = -1e9, ttsGen = 0, curUtter = null;
  function ttsCancel() {
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) { } }
    cancelAt = Date.now();
    curUtter = null;
  }
  function speakTts(text, cb) {
    if (!window.speechSynthesis || !text) { if (cb) cb(); return; }
    text = String(text).replace(/\[INAUDIBLE\]/gi, ' ').replace(/\[들리지 않음\]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!text) { if (cb) cb(); return; }
    var gen = ++ttsGen, done = false, started = false, tries = 0;
    var u = new SpeechSynthesisUtterance(text);
    var v = pickVoice();
    if (v) { u.voice = v; u.lang = v.lang || 'en-GB'; } else u.lang = 'en-GB';
    u.rate = state.rate;
    function fin() { if (done) return; done = true; curUtter = null; if (cb) cb(); }
    u.onstart = function () { started = true; };
    u.onend = fin;
    u.onerror = fin;
    curUtter = u;
    function fire() {
      if (done || gen !== ttsGen) return;
      try { window.speechSynthesis.resume(); } catch (e) { }
      try { window.speechSynthesis.speak(u); } catch (e) { fin(); }
    }
    function watch() {
      setTimeout(function () {
        if (done || gen !== ttsGen || started) return;
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) return;
        if (tries < 2) { tries++; setTimeout(fire, 160); return; }
        fin();   /* 계속 버려지면 다음 문장으로 넘어간다 */
      }, START_WAIT);
    }
    var gap = CANCEL_GAP - (Date.now() - cancelAt);
    setTimeout(function () { if (done || gen !== ttsGen) return; fire(); watch(); }, gap > 0 ? gap : 0);
  }
  function speak(text, cb) {
    if (!text) { if (cb) cb(); return; }
    /* 앞서 읽던 소리는 끊는다 */
    ttsGen++;
    if (curUtter || (window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending))) ttsCancel();
    if (playMp3(text, cb, function () { speakTts(text, cb); })) return;
    speakTts(text, cb);
  }
  function stopSpeak() {
    ttsGen++;
    stopAudio();
    ttsCancel();
  }
  /* 첫 터치에서 TTS 엔진을 한 번 깨운다 — 안드로이드·삼성 인터넷은 첫 speak() 를 삼키는 일이 있다 */
  var woke = false;
  function ttsWake() {
    if (woke || !window.speechSynthesis) return;
    woke = true;
    try {
      var w = new SpeechSynthesisUtterance(' ');
      w.volume = 0; w.rate = 2;
      window.speechSynthesis.speak(w);
    } catch (e) { }
    setTimeout(refreshVoices, 450);
  }
  document.addEventListener('pointerdown', ttsWake, { once: true, passive: true });
  document.addEventListener('click', ttsWake, { once: true, passive: true });

  document.addEventListener('visibilitychange', function () { if (document.hidden) stopSpeak(); });

  /* ---------------- 자료 불러오기 ---------------- */
  function loadMan() {
    if (MAN) return Promise.resolve(MAN);
    return fetch('data/index.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { MAN = j; return j; });
  }
  function normalize(d) {
    if (!d || !d.script) return d;
    d.script.forEach(function (p) {
      p.sents = (p.sents || []).map(function (s) {
        if (!s) return ['', '', '', ''];
        if (s.length >= 4) return s;
        if (s.length === 3) return ['', s[0], s[1], s[2]];
        return ['', s[0], '', s[1] || ''];
      });
    });
    return d;
  }
  function load(ref) {
    var e = epMeta(ref);
    if (!e) return Promise.reject(new Error('없는 화입니다: ' + ref));
    if (CACHE[e.id]) return Promise.resolve(CACHE[e.id]);
    return fetch('data/' + e.path, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { CACHE[e.id] = normalize(j); return CACHE[e.id]; });
  }
  function workOf(id) {
    if (!MAN) return null;
    for (var i = 0; i < MAN.works.length; i++) if (MAN.works[i].id === id) return MAN.works[i];
    return null;
  }
  function seasonOf(w, sid) {
    if (!w) return null;
    for (var i = 0; i < w.seasons.length; i++) if (w.seasons[i].id === sid) return w.seasons[i];
    return null;
  }
  function epMeta(ref) {
    if (!MAN || !ref) return null;
    var p = String(ref).split('/');
    if (p.length < 3) return null;
    var s = seasonOf(workOf(p[0]), p[1]);
    if (!s) return null;
    for (var i = 0; i < s.eps.length; i++) if (s.eps[i].id === ref) return s.eps[i];
    return null;
  }
  function countEps(w) {
    var n = 0;
    w.seasons.forEach(function (s) { n += s.eps.length; });
    return n;
  }
  function totalEps() {
    var n = 0;
    MAN.works.forEach(function (w) { n += countEps(w); });
    return n;
  }
  function epsOf(w, sid) {
    var s = seasonOf(w, sid);
    return s ? s.eps.slice().sort(function (a, b) { return a.ep - b.ep; }) : [];
  }

  /* ---------------- 길잡이 · 카드 ---------------- */
  function crumbs(items) {
    return '<div class="crumbs">' + items.map(function (it, i) {
      var t = i === items.length - 1 ? '<b>' + esc(it.label) + '</b>'
        : '<a href="' + esc(it.href) + '">' + esc(it.label) + '</a>';
      return t + (i === items.length - 1 ? '' : '<span class="sep">›</span>');
    }).join('') + '</div>';
  }
  function epRow(e) {
    return '<a class="ep" href="#' + e.id + '">' +
      '<span class="code">' + esc(e.code) + '</span>' +
      '<span class="bd"><span class="ttl">' + e.ep + '화 · ' + esc(e.en) + '</span>' +
      '<span class="sm">대사 ' + e.sents + '줄 · 표현 ' + e.vocab + ' · 퀴즈 ' + e.quiz + ' · 대본 ' + e.parts + '파트</span></span>' +
      '<span class="go">열기 ›</span></a>';
  }
  function workCard(w) {
    return '<a class="wcard" href="#' + w.id + '">' +
      '<span class="ic">' + esc(w.ico) + '</span>' +
      '<span class="bd"><b>' + esc(w.name) + '</b>' +
      '<span class="m">' + esc(w.en) + ' · ' + esc(w.meta) + '</span>' +
      '<span class="m" style="color:var(--purple);font-weight:800">' + (w.seasons.length > 1 ? (function(){ var ss = w.seasons.map(function(x){ var m = String(x.id || '').match(/[0-9]+/); return m ? String(parseInt(m[0], 10)) : ''; }); return '시즌 ' + (ss.every(function(x){ return x; }) ? ss.join('·') : w.seasons.length + '개'); })() : '시즌 1') + ' · ' + countEps(w) + '화</span>' +
      '<span class="ds">' + esc(w.desc) + '</span></span>' +
      '<span class="go">›</span></a>';
  }
  function seasonCard(w, s) {
    return '<a class="wcard" href="#' + w.id + '/' + s.id + '">' +
      '<span class="ic">' + (/스페셜|special/i.test(s.name) ? '✨' : '📺') + '</span>' +
      '<span class="bd"><b>' + esc(s.name) + '</b>' +
      '<span class="m">' + esc(s.meta || (s.eps.length + '화')) + '</span>' +
      '<span class="ds">' + s.eps.map(function (e) { return e.ep + '화'; }).join(' · ') + '</span></span>' +
      '<span class="go">›</span></a>';
  }

  /* ---------------- 1단계 · 작품 목록 ---------------- */
  function renderWorks() {
    var h = '<div class="card" style="padding:12px 13px">' +
      '<h2 style="margin:0">🎬 드라마 대본 · ' + MAN.works.length + '작품 ' + totalEps() + '화</h2>' +
      '<p class="desc" style="margin:5px 0 0">작품 → 시즌 → 화 순서로 들어갑니다. 화를 열면 📌 정리 · 🔤 표현 · ✅ 퀴즈 · 🎬 대본이 나오고, 오른쪽 위 <b>📝 메모</b>로 고칠 점을 그 자리에서 적어 둘 수 있어요.</p>' +
      '</div>';
    h += '<div class="works">' + MAN.works.map(workCard).join('') + '</div>';
    /* 예정 작품(MAN.soon)이 있을 때만 "다음에 올릴 작품" 묶음을 그린다 — 비어 있으면 빈 카드가 남지 않게 */
    var soon = MAN.soon || [];
    var h2 = '';
    if (soon.length) {
      h2 += '<section class="work"><div class="work-head"><span class="ic">➕</span><div class="bd">' +
        '<h2>다음에 올릴 작품</h2><div class="ds">새 대본을 받으면 작품 묶음을 하나 더 만들어 이어 붙입니다.</div>' +
        '</div></div><div class="eps">' + soon.map(function (s) {
          return '<div class="ep soon"><span class="code">예정</span><span class="bd">' +
            '<span class="ttl">' + esc(s.ico || '🎬') + ' ' + esc(s.name) + '</span></span>' +
            '<span class="soon-tag">준비 중</span></div>';
        }).join('') + '</div></section>';
    }
    h2 += '<p class="note">작품별 대사 원문과 한국어 발음·뜻의 출처는 각 화면 아래에 적었습니다. 임의 창작은 없습니다.</p>';
    return h + h2;
  }

  /* ---------------- 2단계 · 작품 → 시즌 ---------------- */
  function renderWork(w) {
    var h = crumbs([{ label: '작품 목록', href: '#' }, { label: w.name.replace(/[《》]/g, '') }]);
    h += '<div class="card"><div class="row" style="gap:9px;align-items:flex-start">' +
      '<span class="ic" style="flex:none;width:42px;height:42px;border-radius:12px;background:var(--purple2);display:flex;align-items:center;justify-content:center;font-size:1.25rem">' + esc(w.ico) + '</span>' +
      '<div style="min-width:0;flex:1"><h2 style="margin:0">' + esc(w.name) + '</h2>' +
      '<div class="meta" style="margin-top:2px">' + esc(w.en) + ' · ' + esc(w.meta) + '</div>' +
      '<p class="desc" style="margin:6px 0 0">' + esc(w.desc) + '</p></div></div></div>';
    if (w.seasons.length === 1) {
      var s = w.seasons[0];
      h += '<div class="card" style="padding:11px 13px;display:flex;align-items:baseline;gap:8px">' +
        '<h2 style="margin:0;font-size:.94rem">📺 ' + esc(s.name) + '</h2>' +
        '<span class="chip pp">' + s.eps.length + '화</span>' +
        '<span class="meta">' + esc(s.meta || '') + '</span></div>';
      h += '<section class="work"><div class="eps">' + epsOf(w, s.id).map(epRow).join('') + '</div></section>' +
        '<p class="note">' + esc(s.name) + '의 ' + s.eps.length + '화를 차례로 놓았습니다. 화를 누르면 대본이 열립니다.</p>';
    } else {
      h += '<h2 class="step">시즌 선택</h2><div class="works">' + w.seasons.map(function (s) {
        return seasonCard(w, s);
      }).join('') + '</div>';
    }
    return h;
  }

  /* ---------------- 3단계 · 시즌 → 화 ---------------- */
  function renderSeason(w, s) {
    var h = crumbs([{ label: '작품 목록', href: '#' }, { label: w.name.replace(/[《》]/g, ''), href: '#' + w.id }, { label: s.name }]);
    h += '<div class="card" style="padding:12px 13px"><h2 style="margin:0">📺 ' + esc(w.name) + ' · ' + esc(s.name) + '</h2>' +
      '<p class="desc" style="margin:5px 0 0">' + esc(s.meta || (s.eps.length + '화')) + ' — 1화부터 차례로 열립니다.</p></div>';
    h += '<section class="work"><div class="eps">' + epsOf(w, s.id).map(epRow).join('') + '</div></section>';
    return h;
  }

  /* ---------------- 탭 · 배속 ---------------- */
  function tabsHtml(d) {
    var vc = d.vc || String(d.vocab.length);
    var tabs = [['summary', '📌 정리'], ['vocab', '🔤 표현 ' + vc], ['quiz', '✅ 퀴즈'], ['script', '🎬 대본']];
    return '<div class="tabs">' + tabs.map(function (t) {
      return '<button class="tab' + (t[0] === state.tab ? ' on' : '') + '" data-tab="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div>';
  }
  function rateBar() {
    return '<div class="row" style="margin:4px 0 8px"><span class="meta">배속</span>' +
      RATES.map(function (r) {
        return '<button class="btn sm' + (state.rate === r ? ' on' : '') + '" data-rate="' + r + '">' + r + 'x</button>';
      }).join('') + '</div>';
  }

  /* ---------------- 화면 위치(📝 메모) ---------------- */
  function headerShort() {
    if (!MAN) return '작품 목록';
    var w = state.work ? workOf(state.work) : null;
    if (!w) return '작품 목록';
    var nm = w.name.replace(/[《》]/g, '');
    if (state.ep) { var e = epMeta(state.ep); return nm + ' ' + (e ? e.code : ''); }
    var s = state.season ? seasonOf(w, state.season) : null;
    return nm + (s ? ' ' + s.name : '');
  }
  function mark() {
    if (!MAN || !state.work) { window.__lqMemoLoc = '작품 목록'; return; }
    var w = workOf(state.work);
    var nm = w ? w.name : '';
    if (state.ep) {
      var e = epMeta(state.ep);
      var tabName = ({ summary: '핵심 정리', vocab: '표현', quiz: '확인 퀴즈', script: '🎬 대본' })[state.tab] || '';
      window.__lqMemoLoc = nm + ' ' + (e ? e.code : '') + ' · ' + tabName;
    } else if (state.season) {
      var s = seasonOf(w, state.season);
      window.__lqMemoLoc = nm + ' · ' + (s ? s.name : '');
    } else {
      window.__lqMemoLoc = nm;
    }
  }

  /* ---------------- 앞뒤 화 이동 ---------------- */
  function pagerHtml(e) {
    var w = workOf(state.work), s = seasonOf(w, state.season);
    if (!w || !s) return '';
    var eps = epsOf(w, s.id), idx = -1;
    for (var i = 0; i < eps.length; i++) if (eps[i].id === e.id) idx = i;
    var prev = idx > 0 ? eps[idx - 1] : null;
    var next = (idx >= 0 && idx < eps.length - 1) ? eps[idx + 1] : null;
    if (!prev && !next) return '';
    return '<div class="pager">' +
      (prev ? '<a class="btn" href="#' + prev.id + '">‹ ' + esc(prev.code) + '<span>' + prev.ep + '화 · ' + esc(prev.en) + '</span></a>' : '') +
      (next ? '<a class="btn primary" href="#' + next.id + '">' + esc(next.code) + ' ›<span style="color:#dbeafe">' + next.ep + '화 · ' + esc(next.en) + '</span></a>' : '') +
      '</div>';
  }

  /* ---------------- 핵심 정리 ---------------- */
  function renderSummary(d) {
    var h = '<div class="card"><h2>' + esc(d.title) + '</h2>' +
      '<div class="map">' + d.info.map(function (r) {
        return '<div class="mapline"><div><b>' + esc(r[0]) + '</b></div><div><span>' + esc(r[1]) + '</span></div></div>';
      }).join('') + '</div>' +
      '<p class="desc" style="margin-top:8px">' + esc(d.one_line) + '</p></div>';
    h += '<div class="card"><h2>등장인물</h2>' + d.characters.map(function (c) {
      return '<div class="blk"><b>' + esc(c[0]) + '</b><p>' + esc(c[1]) + '</p></div>';
    }).join('') + '</div>';
    h += '<div class="card"><h2>줄거리</h2>' + d.plot.map(function (p) {
      return '<div class="blk"><b>' + esc(p[0]) + '. ' + esc(p[1]) + '</b><p>' + mdInline(p[2]) + '</p></div>';
    }).join('') + '</div>';
    if (d.scenes && d.scenes.length) h += '<div class="card"><h2>장면 안내</h2>' + d.scenes.map(function (s) {
      var sub = (s[2] == null ? '' : String(s[2])).trim();
      return '<div class="blk"><b>' + esc(s[0]) + ' · ' + esc(s[1]) + '</b>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>';
    }).join('') + '</div>';
    h += '<div class="card"><h2>명대사</h2>' + d.quotes.map(function (q, i) {
      return '<div class="quote"><div class="en">' + esc(q[0]) + '</div>' +
        '<div class="pron">' + stressHtml(q[1]) + '</div>' +
        '<div class="ko">' + esc(q[2]) + '</div>' +
        '<div class="acts"><button class="btn sm" data-say="' + i + '">🔊 듣기</button></div></div>';
    }).join('') + rateBar() + '</div>';
    return h + '<p class="note">' + esc(d.note) + ' · <a href="' + esc(d.source) + '" target="_blank" rel="noopener">' + esc(d.source_label || '원본 대본·영상 열기') + ' ↗</a></p>';
  }

  /* ---------------- 표현 ---------------- */
  function renderVocab(d) {
    return '<div class="card"><h2>주요 표현 ' + d.vocab.length + '</h2>' +
      '<p class="desc">발음은 순수 한글 영국식 RP로 적고, 강세는 해당 음절에 보라색 굵은 밑줄, 장음은 그 음절 뒤에 ‘-’, v/f/th 소리는 소리 앞에 v/f/th로 표기합니다(예: v바이올린, f푸드, th더, th댓). 🔊 를 누르면 원어를 읽어 줍니다.</p>' +
      rateBar() + d.vocab.map(function (w, i) {
        var en = w[0], pron = w[1], mean = w[2], ex = w[3] || '', exKo = w[4] || '';
        return '<div class="word"><div class="row" style="justify-content:space-between"><div class="en">' + esc(en) + '</div>' +
          '<button class="btn sm" data-say="' + i + '">🔊</button></div>' +
          '<div class="pron">' + stressHtml(pron) + '</div><div class="mean">' + mdInline(mean) + '</div>' +
          (ex ? '<div class="ex">' + esc(ex) + (exKo ? '<em>' + esc(exKo) + '</em>' : '') +
            '<div class="acts"><button class="btn sm" data-sayex="' + i + '">🔊 예문</button></div></div>' : '') + '</div>';
      }).join('') + '</div>';
  }

  /* ---------------- 퀴즈 ---------------- */
  function quizCard(id, idx, qText, body, ansHtml, note) {
    var st = state.q[id] || {};
    return '<div class="q" data-qid="' + id + '"><div class="qn">' + (idx + 1) + '</div>' +
      '<div class="qt">' + mdInline(qText) + '</div>' + body +
      '<div class="ansbox' + (st.shown ? ' show' : '') + '"><b>' + (note || '정답') + '</b> ' + ansHtml + '</div></div>';
  }
  function renderQuiz(d) {
    var qz = d.quiz, h = '';
    h += '<div class="card"><h2>확인 퀴즈</h2><p class="desc">답을 고르면 바로 채점되고, 해설이 붙습니다. 틀려도 괜찮아요 — 해설을 한 번 읽고 넘어가세요.</p></div>';
    if (qz.ox && qz.ox.length) {
      h += '<div class="card"><h2>O / X</h2>' + qz.ox.map(function (q, i) {
        var id = 'ox' + i, st = state.q[id] || {};
        return quizCard(id, i, q[0],
          '<div class="row"><button class="btn sm' + (st.pick === 'O' ? (st.pick === q[1] ? ' ok' : ' no') : '') + '" data-ox="' + id + '" data-v="O">O</button>' +
          '<button class="btn sm' + (st.pick === 'X' ? (st.pick === q[1] ? ' ok' : ' no') : '') + '" data-ox="' + id + '" data-v="X">X</button>' +
          (st.pick ? '<span class="chip' + (st.pick === q[1] ? '' : ' warn') + '">' + (st.pick === q[1] ? '정답' : '정답은 ' + q[1]) + '</span>' : '') + '</div>',
          (q[2] ? esc(q[2]) : esc(q[1])), '해설');
      }).join('') + '</div>';
    }
    if (qz.blanks && qz.blanks.length) {
      h += '<div class="card"><h2>빈칸 채우기</h2>' + qz.blanks.map(function (q, i) {
        var id = 'bl' + i, st = state.q[id] || {};
        return quizCard(id, i, q[0],
          '<div class="note" style="margin:0 0 6px">' + stressHtml(q[1]) + '</div>' +
          '<div class="row"><input type="text" data-blank="' + id + '" value="' + esc(st.val || '') + '" placeholder="빈칸에 들어갈 말" autocomplete="off" spellcheck="false">' +
          '<button class="btn sm primary" data-check="' + id + '">확인</button>' +
          (st.pick ? '<span class="chip' + (st.ok ? '' : ' warn') + '">' + (st.ok ? '정답' : '다시') + '</span>' : '') + '</div>',
          esc(q[2]), '정답');
      }).join('') + '</div>';
    }
    if (qz.choice && qz.choice.length) {
      h += '<div class="card"><h2>4지선다</h2>' + qz.choice.map(function (q, i) {
        var id = 'choice' + i, st = state.q[id] || {}, opts = q[1] || [];
        return quizCard(id, i, q[0], '<div class="opts">' + opts.map(function (o, oi) {
          var cls = '';
          if (st.pick != null) { if (oi === q[2]) cls = ' ok'; else if (oi === st.pick) cls = ' no'; }
          return '<button class="opt' + cls + '" data-opt="' + id + '" data-i="' + oi + '">' + esc(o) + '</button>';
        }).join('') + '</div>', esc(q[3] || opts[q[2]] || ''), '해설');
      }).join('') + '</div>';
    }
    if (d.answers && d.answers.length) {
      h += '<details class="part"><summary><b>정답 · 해설 전체 보기</b><span class="t">' + d.answers.length + '문항</span></summary>' +
        '<div class="pbody"><div class="map">' + d.answers.map(function (a) {
          return '<div class="mapline"><div><b>' + esc(a[0]) + '</b><span>' + esc(a[1]) + '</span></div><div><span>' + stressHtml(a[2]) + '</span></div></div>';
        }).join('') + '</div></div></details>';
    }
    return h;
  }

  /* ---------------- 대본 ---------------- */
  function totalSents(d) {
    var n = 0; d.script.forEach(function (s) { n += s.sents.length; }); return n;
  }
  function renderScript(d) {
    var part = null;
    d.script.forEach(function (s) { if (s.part === state.part) part = s; });
    if (!part) part = d.script[0];
    var title = d.script_title || ('1화 대본' + (d.sub && d.sub.split(' · ')[1] ? ' · ' + d.sub.split(' · ')[1] : ''));
    var h = '<div class="card"><h2>' + esc(title) + '</h2>' +
      '<p class="desc">문장마다 영어 원문 · 한국어 발음 · 한국어 뜻이 있습니다. 발음은 순수 한글 영국식 RP로 적고, 강세는 해당 음절에 보라색 굵은 밑줄, 장음은 그 음절 뒤에 ‘-’, v/f/th 소리는 소리 앞에 v/f/th로 표기합니다(예: v바이올린, f푸드, th더, th댓). ' +
      '파트 탭으로 나눠 실었고, 문장을 누르면 그 문장을 읽어 줍니다(원어 MP3, 없으면 기기 음성).</p>' +
      '<div class="tabs" style="padding-bottom:4px">' + d.script.map(function (s) {
        return '<button class="tab' + (s.part === part.part ? ' on' : '') + '" data-spart="' + s.part + '">' +
          (s.tab ? esc(s.tab) : '장면 ' + s.part) + ' · ' + s.sents.length + '</button>';
      }).join('') + '</div>' + rateBar() +
      '<div class="row"><button class="btn primary" data-playall="' + part.part + '">▶️ 이 파트 이어 듣기</button>' +
      '<button class="btn" data-stopall="1">⏹ 멈추기</button></div></div>';
    h += '<div class="card sents" id="sents">' + part.sents.map(function (s, i) {
      return '<div class="sent" data-sent="' + i + '" role="button" tabindex="0">' +
        '<div class="no">' + (i + 1) + (s[0] ? ' · <b>' + esc(s[0]) + '</b>' : '') + '</div>' +
        '<div class="en">' + scriptText(s[1]) + '</div><div class="pron">' + stressHtml(s[2]) + '</div><div class="ko">' + esc(s[3]) + '</div>' +
        '<div class="acts"><button class="btn sm" data-playsent="' + i + '">🔊 듣기</button></div></div>';
    }).join('') + '</div>';
    return h;
  }

  /* ---------------- 바인딩 ---------------- */
  function each(root, sel, fn) {
    Array.prototype.forEach.call((root || document).querySelectorAll(sel), fn);
  }
  function bindCommon(d) {
    each(app, '[data-tab]', function (b) {
      b.onclick = function () { stopSpeak(); state.tab = b.getAttribute('data-tab'); render(true); };
    });
    each(app, '[data-rate]', function (b) {
      b.onclick = function () { state.rate = Number(b.getAttribute('data-rate')); render(true); };
    });
  }
  function bindSummary(d) {
    each(app, '[data-say]', function (b) {
      b.onclick = function () { speak(d.quotes[Number(b.getAttribute('data-say'))][0]); };
    });
  }
  function bindVocab(d) {
    each(app, '[data-say]', function (b) {
      b.onclick = function () { speak(d.vocab[Number(b.getAttribute('data-say'))][0]); };
    });
    each(app, '[data-sayex]', function (b) {
      b.onclick = function () { var w = d.vocab[Number(b.getAttribute('data-sayex'))]; if (w && w[3]) speak(w[3]); };
    });
  }
  function bindQuiz(d) {
    each(app, '[data-ox]', function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-ox'), v = b.getAttribute('data-v');
        state.q[id] = { pick: v, shown: true };
        render(true);
      };
    });
    each(app, '[data-opt]', function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-opt');
        state.q[id] = { pick: Number(b.getAttribute('data-i')), shown: true };
        render(true);
      };
    });
    each(app, '[data-blank]', function (inp) {
      inp.oninput = function () {
        var id = inp.getAttribute('data-blank');
        state.q[id] = state.q[id] || {};
        state.q[id].val = inp.value;
      };
    });
    each(app, '[data-check]', function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-check');
        var inp = app.querySelector('[data-blank="' + id + '"]');
        var val = inp ? inp.value : '';
        var idx = Number(id.replace('bl', ''));
        var answer = d.quiz.blanks[idx][2];
        var ok = String(val).trim().toLowerCase() === String(answer).trim().toLowerCase();
        state.q[id] = { val: val, pick: 'x', ok: ok, shown: true };
        render(true);
      };
    });
  }
  function bindScript(d) {
    var part = null;
    d.script.forEach(function (s) { if (s.part === state.part) part = s; });
    if (!part) part = d.script[0];
    each(app, '[data-spart]', function (b) {
      b.onclick = function () { stopPlay(); state.part = Number(b.getAttribute('data-spart')); render(true); };
    });
    function playSent(i) {
      stopPlay();
      var row = app.querySelector('[data-sent="' + i + '"]');
      each(app, '.sent.playing', function (x) { x.classList.remove('playing'); });
      if (row) row.classList.add('playing');
      speak(part.sents[i][1], function () { if (row) row.classList.remove('playing'); });
    }
    each(app, '[data-playsent]', function (b) {
      b.onclick = function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        playSent(Number(b.getAttribute('data-playsent')));
      };
    });
    each(app, '.sent', function (row) {
      row.onclick = function () { playSent(Number(row.getAttribute('data-sent'))); };
      row.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playSent(Number(row.getAttribute('data-sent'))); }
      };
    });
    var all = app.querySelector('[data-playall]');
    if (all) all.onclick = function () { playFrom(part, 0); };
    var st = app.querySelector('[data-stopall]');
    if (st) st.onclick = function () { stopPlay(); };
  }
  var playToken = 0;
  function stopPlay() {
    playToken++;
    state.playing = false;
    stopSpeak();
  }
  function playFrom(part, i) {
    stopPlay();
    var tok = ++playToken;
    state.playing = true;
    function step(k) {
      if (tok !== playToken || k >= part.sents.length) { state.playing = false; return; }
      var row = app.querySelector('[data-sent="' + k + '"]');
      each(app, '.sent.playing', function (x) { x.classList.remove('playing'); });
      if (row) {
        row.classList.add('playing');
        if (row.scrollIntoView) try { row.scrollIntoView({ block: 'center' }); } catch (e) { }
      }
      speak(part.sents[k][1], function () { if (tok === playToken) step(k + 1); });
    }
    step(i);
  }

  /* ---------------- 렌더 ---------------- */
  function render(keepScroll) {
    var y = window.scrollY;
    mark();
    if (subEl) subEl.textContent = headerShort();
    var tok = ++renderToken;
    var w = state.work ? workOf(state.work) : null;

    /* 1단계 — 작품 목록 */
    if (!w) {
      document.title = '🎭 드라마 대본 — 작품 목록';
      app.innerHTML = renderWorks();
      if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
      return;
    }
    /* 2단계 — 작품(시즌 선택) / 3단계 — 시즌(화 선택) */
    if (!state.ep) {
      var s = state.season ? seasonOf(w, state.season) : null;
      if (s) {
        document.title = '🎭 ' + w.name + ' ' + s.name + ' — 3호 드라마 대본';
        app.innerHTML = renderSeason(w, s);
      } else {
        document.title = '🎭 ' + w.name + ' — 3호 드라마 대본';
        app.innerHTML = renderWork(w);
      }
      if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
      return;
    }
    /* 화 — 탭 */
    var e = epMeta(state.ep);
    document.title = '🎭 ' + (e ? e.code + ' · ' + e.en : '드라마') + ' — 3호 드라마 대본';
    var trail = crumbs([
      { label: '작품 목록', href: '#' },
      { label: w.name.replace(/[《》]/g, ''), href: '#' + w.id }
    ]);
    app.innerHTML = trail + '<div class="card"><p class="desc">불러오는 중…</p></div>';
    load(state.ep).then(function (d) {
      if (tok !== renderToken) return;
      var body = '';
      if (state.tab === 'summary') body = renderSummary(d);
      else if (state.tab === 'vocab') body = renderVocab(d);
      else if (state.tab === 'quiz') body = renderQuiz(d);
      else body = renderScript(d);
      app.innerHTML = trail + tabsHtml(d) + body + (e ? pagerHtml(e) : '');
      bindCommon(d);
      if (state.tab === 'summary') bindSummary(d);
      else if (state.tab === 'vocab') bindVocab(d);
      else if (state.tab === 'quiz') bindQuiz(d);
      else bindScript(d);
      if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    }).catch(function (err) {
      if (tok !== renderToken) return;
      app.innerHTML = trail + '<div class="card"><h2>자료를 불러오지 못했어요</h2><p class="desc">' + esc(err.message) + '</p>' +
        '<button class="btn" onclick="location.reload()">다시 시도</button></div>';
    });
  }

  /* ---------------- 주소(hash) — 작품/시즌/화 ---------------- */
  function segs() {
    var h = String(location.hash || '').replace(/^#\/?/, '');
    if (!h) return [];
    var p = h.split('/');
    if (p.length === 1) return [p[0]];
    if (p.length === 2) return [p[0], p[1]];
    return [p[0], p[1], p[0] + '/' + p[1] + '/' + p[2]];
  }
  function applyHash() {
    var p = segs();
    var w = p[0] ? workOf(p[0]) : null;
    state.work = w ? w.id : null;
    state.season = null; state.ep = null;
    if (w && p[1]) {
      var s = seasonOf(w, p[1]);
      if (s) state.season = s.id;
    }
    if (w && p[2]) {
      var e = epMeta(p[2]);
      if (e && e.season === state.season) state.ep = e.id;
    }
    state.tab = 'summary'; state.part = 1; state.q = {};
  }
  function go(hash) {
    stopPlay();
    var target = hash || '';
    if (location.hash.replace(/^#/, '') !== target) {
      if (target) location.hash = target;
      else { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; } }
    }
    applyHash();
    render();
  }
  function onHashChange() {
    var before = [state.work, state.season, state.ep].join('|');
    applyHash();
    if (before === [state.work, state.season, state.ep].join('|')) return;
    render();
  }
  window.addEventListener('hashchange', onHashChange);
  window.addEventListener('popstate', onHashChange);

  loadMan().then(function () {
    applyHash();
    render();
  }).catch(function (e) {
    app.innerHTML = '<div class="card"><h2>목록을 불러오지 못했어요</h2><p class="desc">' + esc(e.message) + '</p>' +
      '<button class="btn" onclick="location.reload()">다시 시도</button></div>';
  });

  window.addEventListener('beforeunload', stopSpeak);
})();
