<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="icon" href="data:,">
<title>만연트리</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nanum+Brush+Script&display=swap">
<style>
:root{--bg:#cfe3f5;--panel:rgba(255,255,255,.94);--fg:#1d2a3a;--joy:rgba(24,58,112,.34);--knob:#d8343a;--accent:#d8343a;color-scheme:light dark;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#0e1a2c;--panel:rgba(20,28,44,.94);--fg:#e8eef8;--joy:rgba(24,58,112,.34);--knob:#d8343a}}
*{box-sizing:border-box}
html,body{height:100%;margin:0;overflow:hidden;background:var(--bg);font-family:system-ui,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:var(--fg)}
canvas{display:block;width:100%;height:100%;touch-action:none}
.pill{background:var(--panel);color:var(--fg);border-radius:999px;font-size:13px;padding:8px 14px;border:0}
#hud{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 10px);pointer-events:none;white-space:nowrap}
button.pill{cursor:pointer;font:inherit;font-size:13px}
#roomBtn{position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 10px)}
#dressBtn{position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 52px)}
#panel{position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 48px);background:var(--panel);border-radius:14px;padding:8px;width:280px;max-width:calc(100vw - 24px);display:none;flex-direction:column;gap:6px}
#panel button{font:inherit;font-size:14px;padding:10px;white-space:nowrap;gap:10px;border-radius:10px;border:1px solid rgba(128,128,128,.35);background:transparent;color:var(--fg);display:flex;justify-content:space-between;cursor:pointer}
#panel button:disabled{opacity:.5;cursor:default}
#chatBtn{position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 136px);z-index:4}   /* 편지 버튼 바로 아래 (방 이동 목록보다는 아래 겹침) */
#log{position:fixed;left:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));width:min(320px,62vw);display:flex;flex-direction:column;gap:4px;pointer-events:none}
@media (pointer:coarse){#log{bottom:calc(180px + env(safe-area-inset-bottom,0px))}}
#log div{background:rgba(0,0,0,.45);color:#fff;font-size:13px;padding:4px 10px;border-radius:10px;word-break:break-all}
#log .sys{background:rgba(0,0,0,.28);font-size:12px}
#chatHist{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(66px + env(safe-area-inset-bottom,0px));width:min(440px,94vw);max-height:38vh;overflow-y:auto;background:var(--panel);color:var(--fg);border-radius:12px;padding:8px 12px;font-size:13px;line-height:1.55;word-break:break-all;display:none;z-index:6}
#chatbar{position:fixed;left:0;right:0;bottom:0;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));background:var(--panel);display:none;gap:8px}
#chatbar input{flex:1;font-size:16px;padding:10px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:var(--fg)}
#chatbar button{font-size:15px;padding:10px 16px;border:0;border-radius:10px;background:var(--accent);color:#fff}
#joy{position:fixed;left:calc(24px + env(safe-area-inset-left,0px));bottom:calc(32px + env(safe-area-inset-bottom,0px));width:130px;height:130px;border-radius:50%;background:var(--joy);border:3px solid rgba(24,58,112,.8);box-shadow:0 0 0 2px rgba(255,255,255,.85),0 3px 10px rgba(0,0,0,.25);touch-action:none;display:none}
#knob{position:absolute;left:32px;top:32px;width:60px;height:60px;border-radius:50%;background:var(--knob);border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.45)}
@media (pointer:coarse){#joy{display:block}}
#note{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 100px);transform:translateX(-50%);background:var(--accent);color:#fff;padding:10px 16px;border-radius:12px;font-size:14px;line-height:1.4;text-align:center;width:max-content;max-width:86vw;z-index:30;display:none;pointer-events:none}
#toast{position:fixed;z-index:50;left:50%;top:calc(env(safe-area-inset-top,0px) + 56px);transform:translateX(-50%);background:var(--accent);color:#fff;padding:8px 14px;border-radius:10px;font-size:13px;display:none}
#start{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.25)}
#start .box{background:var(--panel);padding:24px;border-radius:16px;width:min(300px,86vw);display:flex;flex-direction:column;gap:12px;text-align:center}
#start input{font-size:16px;padding:10px;border-radius:10px;border:1px solid #8aa;background:transparent;color:var(--fg);text-align:center}
#start button{font-size:16px;padding:10px;border:0;border-radius:10px;background:var(--accent);color:#fff;cursor:pointer}
#start button.sub{background:transparent;color:var(--fg);border:1px solid rgba(128,128,128,.5)}
#msg{font-size:13px;min-height:1.2em}
/* 꾸미기 시트 */
#sheet{position:fixed;left:0;right:0;bottom:0;max-height:44vh;background:var(--panel);border-radius:18px 18px 0 0;padding:12px 12px calc(12px + env(safe-area-inset-bottom,0px));display:none;flex-direction:column;gap:10px}
#tabs{display:flex;gap:6px}
#tabs button{flex:1;font:inherit;font-size:14px;padding:8px 4px;border-radius:10px;border:1px solid rgba(128,128,128,.35);background:transparent;color:var(--fg);cursor:pointer}
#tabs button.on,.opt.on{background:var(--accent);color:#fff;border-color:var(--accent)}
#opts{display:flex;flex-wrap:wrap;gap:8px;overflow-y:auto;align-content:flex-start;min-height:80px}
.opt{font:inherit;font-size:14px;padding:10px 12px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:var(--fg);cursor:pointer}
.sw{width:40px;height:40px;border-radius:50%;border:3px solid transparent;cursor:pointer;box-shadow:0 0 0 1px rgba(128,128,128,.5) inset}
.sw.on{border-color:var(--accent)}
#done{font:inherit;font-size:15px;padding:10px;border:0;border-radius:10px;background:var(--accent);color:#fff;cursor:pointer}
body.dress #log,body.dress #chatBtn,body.dress #joy,body.dress #panel,body.dress #letterBtn,body.dress #treeNear,body.dress #rollBtn,body.dress #nameBtn,body.dress #rank{display:none !important}
#letterBtn{position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 94px)}
#lbadge{background:var(--accent);color:#fff;border-radius:999px;padding:0 6px;margin-left:6px;font-size:11px;display:none}
#loadOv{position:fixed;inset:0;z-index:55;background:var(--bg);color:var(--fg);display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;font-size:16px;font-weight:600;text-align:center;padding:24px}
.lspin{width:46px;height:46px;border:5px solid rgba(128,128,128,.3);border-top-color:var(--accent);border-radius:50%;animation:lspin 1s linear infinite}
@keyframes lspin{to{transform:rotate(360deg)}}
#treeNear{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(40px + env(safe-area-inset-bottom,0px));background:var(--accent);color:#fff;font-size:15px;padding:12px 18px;z-index:4}
@media (pointer:coarse){#treeNear{bottom:calc(190px + env(safe-area-inset-bottom,0px))}}
.pgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.pcard{font:inherit;border:0;border-radius:4px;padding:10px;text-align:left;min-height:88px;box-shadow:0 2px 5px rgba(0,0,0,.3);cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;gap:6px}
.pcard:nth-child(odd){transform:rotate(-1deg)}
.pcard:nth-child(even){transform:rotate(1deg)}
.pcard .pt{font-size:13px;line-height:1.35;word-break:break-word;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.pcard .pa{font-size:11px;opacity:.7}
.pcard.sel{outline:3px solid var(--accent)}
.paperbig{border-radius:6px;padding:14px;box-shadow:0 3px 10px rgba(0,0,0,.3);display:flex;flex-direction:column;gap:8px}
.paperbig .meta{display:flex;justify-content:space-between;align-items:center;font-size:12px;opacity:.9;gap:8px;flex-wrap:wrap}
.paperbig .meta button{font:inherit;font-size:12px;border:0;background:transparent;color:inherit;text-decoration:underline;cursor:pointer}
.paperbig .txt{white-space:pre-wrap;word-break:break-word;font-size:15px;line-height:1.5}
.paperbig img{max-width:100%;border-radius:6px}
.paperbig .likebar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:2px}
.paperbig .likebar button{font:inherit;font-size:14px;border:1px solid currentColor;background:rgba(255,255,255,.25);color:inherit;border-radius:999px;padding:4px 12px;cursor:pointer}
.paperbig .likebar button.on{background:rgba(255,255,255,.6);font-weight:700}
.paperbig .likebar button:disabled{opacity:.5;cursor:default}
.paperbig .likers{font-size:13px;line-height:1.6;word-break:break-word;max-height:120px;overflow-y:auto;background:rgba(255,255,255,.3);border-radius:8px;padding:8px 10px}
.paperbig .likers b{display:block;font-size:12px;margin-bottom:2px;opacity:.8}
#rollBtn{position:fixed;right:14px;bottom:calc(152px + env(safe-area-inset-bottom,0px));background:var(--accent);color:#fff;font-size:15px;padding:12px 16px;z-index:4}
#nameBtn{position:fixed;right:14px;bottom:calc(204px + env(safe-area-inset-bottom,0px));background:var(--accent);color:#fff;font-size:15px;padding:12px 16px;z-index:4}
#rank{position:fixed;left:12px;top:calc(env(safe-area-inset-top,0px) + 54px);background:var(--panel);color:var(--fg);border-radius:14px;padding:8px 12px;font-size:12px;min-width:150px;max-width:46vw;pointer-events:none}
#rank .rt{font-weight:700;margin-bottom:4px}
#rank .rl{line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#rank .me{color:var(--accent);font-weight:700}
#rank .sep{border-top:1px solid rgba(128,128,128,.45);margin:6px 0 5px}
#panel{z-index:5}
.modal{position:fixed;inset:0;background:rgba(0,0,0,.5);display:none;align-items:center;justify-content:center;z-index:20;padding:12px}
.mbox{background:var(--panel);color:var(--fg);width:min(440px,100%);max-height:92vh;overflow-y:auto;border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:10px}
.mhead{display:flex;justify-content:space-between;align-items:center;font-size:16px;font-weight:600}
.mhead button{font:inherit;border:0;background:transparent;color:var(--fg);font-size:20px;cursor:pointer}
.tabs{display:flex;flex-wrap:wrap;gap:6px}
.pal{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}
.pal .opt{padding:6px 9px;font-size:18px}
.hint{font-size:12px;opacity:.7;text-align:center;margin-top:6px}
.comp{display:flex;flex-direction:column;gap:8px}
.comp textarea{font:inherit;font-size:16px;padding:10px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:var(--fg);resize:vertical}
.comp .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.cnt{font-size:12px;opacity:.7;margin-left:auto}
.prev{max-width:140px;border-radius:10px;display:none}
.go2{font:inherit;font-size:15px;padding:10px;border:0;border-radius:10px;background:var(--accent);color:#fff;cursor:pointer}
.go2:disabled{opacity:.5}
.mlist{display:flex;flex-direction:column;gap:8px}
.card{border:1px solid rgba(128,128,128,.35);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:6px}
.card .meta{display:flex;justify-content:space-between;align-items:center;font-size:12px;opacity:.8;gap:8px}
.card .meta button{font:inherit;font-size:12px;border:0;background:transparent;color:var(--fg);text-decoration:underline;cursor:pointer}
.card .txt{white-space:pre-wrap;word-break:break-word;font-size:14px}
.card img{max-width:100%;border-radius:10px}
.empty{text-align:center;opacity:.7;font-size:13px;padding:14px}
#flSearch{font-size:16px;padding:10px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:var(--fg)}
#flList{display:flex;flex-wrap:wrap;gap:8px}
/* 트리 창 꾸미기: 초록 펠트 게시판 + 사탕지팡이 테두리 */
#tm .mbox{--fg:#fdf6e8;color:var(--fg);color-scheme:dark;width:min(480px,100%);border:8px solid transparent;border-radius:22px;padding:12px 14px 18px;
  background:radial-gradient(circle,rgba(255,255,255,.16) 1.5px,transparent 2px) 0 0/34px 34px padding-box,linear-gradient(#1f5a41,#143d2d) padding-box,
  repeating-linear-gradient(45deg,#c8313a 0 10px,#fff8ee 10px 20px) border-box;box-shadow:0 12px 40px rgba(0,0,0,.45)}
#tm .mhead{font-size:20px;border-bottom:2px dashed rgba(255,230,170,.5);padding-bottom:8px;color:#ffe6a8}
#tm .hint{opacity:.85;margin-bottom:4px}
#tm .go2,#tm .pal .opt{border-radius:999px;padding:9px 18px;font-size:15px}
#tm .go2{box-shadow:0 3px 0 #8e1f26}
#tm .pgrid{gap:18px 14px;padding:14px 4px 4px}
#tm .pcard{position:relative;overflow:visible;border:0;border-radius:4px;box-shadow:0 6px 12px rgba(0,0,0,.35);transform:rotate(-1.6deg);transition:transform .15s}
#tm .pcard:nth-child(even){transform:rotate(1.4deg)}
#tm .pcard:hover,#tm .pcard:focus-visible{transform:rotate(0) scale(1.03)}
#tm .pcard::before{content:"";position:absolute;top:-9px;left:50%;width:18px;height:18px;margin-left:-9px;border-radius:50%;
  background:radial-gradient(circle at 35% 30%,#ff9a9a,#c8202c 55%,#7d101a);box-shadow:0 3px 4px rgba(0,0,0,.35)}
#tm .pcard:nth-child(3n+2)::before{background:radial-gradient(circle at 35% 30%,#fff0b0,#e0a921 55%,#8a6208)}
#tm .card{background:rgba(0,0,0,.22);border:1px solid rgba(255,230,170,.55)}
@media (prefers-reduced-motion:reduce){#tm .pcard{transition:none}}
/* 한 줄 미리보기 목록 (누르면 펼쳐져요) */
#tm .pgrid{grid-template-columns:minmax(0,1fr);gap:8px}
#tm .pcard,#tm .pcard:nth-child(even),#tm .pcard:hover{transform:none;flex-direction:row;align-items:center;gap:8px;min-height:44px;padding:8px 12px 8px 30px}
#tm .pcard::before,#tm .pcard:nth-child(3n+2)::before{top:50%;left:9px;width:12px;height:12px;margin:-6px 0 0}
#tm .pcard .pt{flex:1;min-width:0;-webkit-line-clamp:1}
#tm .pcard .pa{white-space:nowrap}
#tm .pcard::after{content:"▾";opacity:.6}
#tm .pcard.sel::after{content:"▴"}
#tm .swatch{width:36px;height:36px;border-radius:50%;border:2px solid rgba(255,255,255,.7);padding:0;cursor:pointer}
#tm .swatch.on{outline:3px solid #ffe6a8;outline-offset:2px}
#tm .pal{gap:12px}
#tm .pgrid .paperbig{cursor:pointer}
#tm .comp{margin-top:18px}
#tm .comp textarea::placeholder{color:inherit;opacity:.65}
#makerUI{position:fixed;inset:0;z-index:60;background:#000}#makerUI iframe{width:100%;height:100%;border:0;display:block}
#makerUI>button{position:absolute;right:12px;top:64px;min-height:40px;padding:0 16px;border:0;border-radius:14px;background:#fffaf3;color:#3c1d17;font:15px Jua,sans-serif;cursor:pointer}
#drinkDrop{font:15px Jua,sans-serif;border:0;border-radius:16px;min-height:48px;padding:0 16px;background:#f7dcd8;color:#3c1d17;cursor:pointer}
#drinkDrop{position:fixed;left:12px;top:50%;z-index:20}
#intro{position:fixed;inset:0;z-index:60;background:#f4f3ef;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:12px;touch-action:pan-y pinch-zoom}
#introImg{width:min(100%,calc((100vh - 100px) * 16 / 9));aspect-ratio:16/9;object-fit:contain;border-radius:12px;box-shadow:0 4px 18px rgba(0,0,0,.18);cursor:pointer;user-select:none}
#introNav{display:flex;align-items:center;gap:16px;color:#333}
#introNav button{font:inherit;font-size:15px;padding:10px 18px;border:0;border-radius:999px;background:#c9594b;color:#fff;cursor:pointer}
#introNav button:disabled{opacity:.35;cursor:default}
</style>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&display=swap">
</head>
<body>
<canvas id="c"></canvas>
<div id="intro">
  <img id="introImg" src="intro/1.jpg" alt="" draggable="false">
  <div id="introNav"><button id="introPrev" type="button">◀ 이전</button><span id="introPage"></span><button id="introNext" type="button">다음 ▶</button></div>
</div>
<script>
// 시작 이야기: intro/1.jpg ~ 7.jpg 를 모두 넘기면 캐릭터 이름 짓기 화면이 나와요
(function(){
  var TOTAL = 7, page = 1, startX = null, swiped = false;
  var box = document.getElementById('intro'), img = document.getElementById('introImg');
  var prev = document.getElementById('introPrev'), next = document.getElementById('introNext');
  for (var i = 2; i <= TOTAL; i++) new Image().src = 'intro/' + i + '.jpg';
  function show(){
    img.src = 'intro/' + page + '.jpg'; img.alt = '이야기 ' + page + '쪽';
    document.getElementById('introPage').textContent = page + ' / ' + TOTAL;
    prev.disabled = page === 1;
    next.textContent = page === TOTAL ? '이름 짓기 ▶' : '다음 ▶';
  }
  function move(d){
    if (page + d > TOTAL){
      box.style.display = 'none'; removeEventListener('keydown', onKey, true);
      document.getElementById('name').focus(); return;
    }
    page = Math.max(1, page + d); show();
  }
  function onKey(e){
    if (e.key === 'Tab') return;
    e.preventDefault(); e.stopPropagation();
    if (e.repeat) return;
    if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') move(1);
    else if (e.key === 'ArrowLeft') move(-1);
  }
  addEventListener('keydown', onKey, true);
  prev.addEventListener('click', function(){ move(-1); });
  next.addEventListener('click', function(){ move(1); });
  img.addEventListener('click', function(){ if (!swiped) move(1); });
  box.addEventListener('pointerdown', function(e){ startX = e.clientX; swiped = false; });
  box.addEventListener('pointerup', function(e){
    if (startX === null) return;
    var dx = e.clientX - startX; startX = null;
    if (Math.abs(dx) > 50){ swiped = true; move(dx < 0 ? 1 : -1); }
  });
  show();
})();
</script>
<div id="hud" class="pill">접속 전</div>
<button id="roomBtn" class="pill" style="display:none">🚪 방 이동</button>
<button id="dressBtn" class="pill" style="display:none">✨ 꾸미기</button>
<button id="letterBtn" class="pill" style="display:none">💌 편지<span id="lbadge"></span></button>
<button id="treeNear" class="pill" style="display:none">🎄 크리스마스 트리 보기</button>
<div id="loadOv"><div class="lspin"></div><div id="loadTxt"></div></div>
<button id="rollBtn" class="pill" style="display:none">⛄ 눈 굴리기 시작</button>
<div id="note"></div>
<button id="nameBtn" class="pill" style="display:none">✏️ 눈사람 이름·꾸미기</button>
<div id="rank" style="display:none"></div>
<div id="panel"></div>
<div id="log"></div>
<button id="chatBtn" class="pill" style="display:none">💬 채팅입력</button>
<div id="chatHist"></div>
<div id="chatbar"><input id="chatIn" maxlength="60" placeholder="메시지 입력 (최대 60자)" autocomplete="off"><button id="chatSend">전송</button></div>
<div id="joy"><div id="knob"></div></div>
<div id="toast"></div>
<div id="sheet"><div id="tabs"></div><div id="opts"></div><button id="done">완료</button></div>
<div id="tm" class="modal"><div class="mbox">
  <div class="mhead"><span id="tmTitle"></span><button id="tmClose" aria-label="닫기">✕</button></div>
  <div id="tmTabs" class="tabs"></div>
  <div id="tmBody"></div>
</div></div>
<div id="start"><div class="box">
  <div style="font-size:18px;font-weight:600">만연트리</div>
  <input id="name" maxlength="12" placeholder="닉네임 (최대 12자)">
  <button id="dress0" class="sub">✨ 캐릭터 꾸미기</button>
  <button id="go">입장하기</button>
  <div id="msg"></div>
</div></div>

<script type="module">
  import { Client } from "https://cdn.jsdelivr.net/npm/colyseus.js@0.15/+esm";
  window.Colyseus = { Client: Client };
</script>
<script type="module">
  import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
  window.SBCreate = createClient;
</script>
<script type="text/template" id="cocoaSrc">
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>나만의 코코아 만들기</title>
<meta name="claude:search" content="컵을 고르고 우유를 붓고 저은 뒤 마시멜로, 휘핑크림, 지팡이 사탕 같은 토핑을 떨어뜨려 나만의 코코아를 만드는 3D 꾸미기 게임. 분홍 벽과 눈 내리는 창문이 있는 방에서 하고, 완성하면 이름을 붙인 카드 이미지가 나온다. Hot chocolate maker, cooking game, dress-up style cafe toy, three.js.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&display=swap">
<style>
/* 분홍 벽 방 하나가 배경이라 밝은/어두운 테마에서 같은 색을 써요 */
:root{color-scheme:light;--wall:#e58b98;--choco:#3c1d17;--cherry:#c3263f;--milk:#fffaf3;--soft:#f7dcd8}
*{box-sizing:border-box;min-width:0}
html,body{height:100%}
body{margin:0;background:var(--wall);color:var(--choco);font:16px/1.45 Jua,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;word-break:keep-all;overflow:hidden}
#c{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:0}
header{position:fixed;left:50%;top:0;transform:translateX(-50%);width:max-content;max-width:100%;padding:12px 26px 12px;pointer-events:none;text-align:center;background:var(--milk);border-radius:0 0 24px 24px}
h1{margin:0;font-size:clamp(28px,5vw,40px);line-height:1.05;font-weight:400;color:var(--cherry)}
#say{margin:4px auto 0;font-size:17px;line-height:1.3;color:var(--choco)}
#mute{position:fixed;right:12px;top:12px;min-height:44px;padding:0 14px;font-size:15px}
#panel{position:fixed;left:50%;bottom:0;transform:translateX(-50%);width:min(620px,100%);background:var(--milk);border-radius:26px 26px 0 0;padding:14px 16px calc(14px + env(safe-area-inset-bottom,0px))}
#steps{display:flex;justify-content:space-between;list-style:none;margin:0 0 12px;padding:0;font-size:15px;color:#8d6a60}
#steps li{flex:1;text-align:center;padding-bottom:6px;border-bottom:4px solid var(--soft)}
#steps .did{border-color:#e9a3ae}#steps .now{color:var(--cherry);border-color:var(--cherry)}
button{font:inherit;color:var(--choco);background:var(--soft);border:0;border-radius:16px;min-height:48px;padding:0 18px;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}
button:hover{background:#f3ccc8}button:disabled{opacity:.45;cursor:default}
button:focus-visible,input:focus-visible{outline:3px solid var(--cherry);outline-offset:2px}
.main{background:var(--cherry);color:#fff;font-size:18px}.main:hover{background:#a81d34}
.hold{touch-action:none;width:100%;min-height:60px;font-size:20px}
.row{display:flex;gap:8px;margin-bottom:10px}.row>*{flex:1}
.row.fit>*{flex:none}
.pick{padding:4px 0 8px;min-height:60px;overflow:hidden;line-height:1.1;font-size:15px}
.pick img{display:block;margin:0 auto;height:56px;pointer-events:none}
.pick[aria-pressed=true]{box-shadow:inset 0 0 0 3px var(--cherry);background:#fff}
.sw{height:44px;min-height:44px;border-radius:50%;padding:0;flex:none!important;width:44px}
.sw[aria-pressed=true]{box-shadow:0 0 0 3px var(--milk),0 0 0 6px var(--cherry)}
.sws{justify-content:space-between;padding:4px 6px}
.pt{padding-top:0}.pt i{display:block;height:34px;margin-bottom:6px;background-size:auto 150%;background-position:30% 40%}
#tops{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:10px}
.bar{height:14px;border-radius:7px;background:var(--soft);overflow:hidden;margin-bottom:10px}.bar i{display:block;height:100%;width:0;background:var(--cherry);border-radius:7px}
label{display:block;margin-bottom:6px}
input{font:inherit;font-size:18px;width:100%;height:50px;border:2px solid #d99ca4;border-radius:14px;background:#fff;color:var(--choco);padding:0 14px;margin-bottom:10px}
dialog{border:0;padding:16px;border-radius:24px;background:var(--milk);color:var(--choco);width:min(420px,calc(100% - 32px));max-height:calc(100% - 24px)}
dialog::backdrop{background:rgba(60,29,23,.72)}
dialog img{display:block;width:100%;max-height:62vh;object-fit:contain;margin:0 auto 12px;border-radius:14px}
dialog p{margin:0 0 10px;text-align:center}
#fail{position:fixed;inset:auto 24px 45%;text-align:center;font-size:20px}
[hidden]{display:none!important}
@media (max-width:620px){header{left:0;transform:none;text-align:left;width:auto;max-width:calc(100% - 108px);padding:10px 18px 10px 16px;border-radius:0 0 24px 0}h1{font-size:26px}#say{font-size:16px}#mute{right:8px;top:8px;padding:0 12px}}
@media (max-height:640px){.pick img{height:38px}.pick{min-height:46px}.hold{min-height:52px}#steps{margin-bottom:8px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<canvas id="c" aria-label="식탁 위 머그컵이 보이는 3D 방"></canvas>
<header><h1>나만의 코코아</h1><p id="say" aria-live="polite">식탁을 차리고 있어요</p></header>
<button id="mute" aria-pressed="false">소리 끄기</button>
<section id="panel" aria-label="코코아 만들기" hidden>
  <ol id="steps"></ol>
  <div id="body"></div>
</section>
<dialog id="card" aria-label="완성 카드">
  <img id="cardImg" alt="">
  <p id="cardSay" hidden>그림을 길게 누르거나 오른쪽 클릭하면 저장할 수 있어요.</p>
  <div class="row"><button id="save" class="main" hidden>이미지 저장</button></div>
  <div class="row"><button id="take" class="main">들고 가기</button></div>
  <div class="row"><button id="more">더 꾸미기</button><button id="again">새로 만들기</button></div>
</dialog>
<p id="fail" hidden></p>

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>
<script>
{
const $ = id => document.getElementById(id), TAU = Math.PI * 2, rand = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ============================================================
   1. 고를 수 있는 것들 — 색, 맛, 토핑은 여기서 바꿔요
   ============================================================ */
const COLORS = [['체리', '#c22f45', '#ffe3dc'], ['우유', '#f8eee0', '#c22f45'], ['솔잎', '#2f7060', '#f5efdc'], ['하늘', '#84bdd8', '#ffffff'], ['귤', '#ee9238', '#fff2d9'], ['밤하늘', '#37406e', '#ffdc8c']];
const PATTERNS = [['무지', null], ['눈송이', 'snow'], ['줄무늬', 'stripe'], ['하트', 'heart'], ['물방울', 'dot']];
// powder: 컵 바닥 가루, dark: 덜 섞인 진한 줄기, mixed: 다 섞인 색
const FLAVORS = [
  {name: '밀크 초코', powder: '#8a5030', dark: '#70391f', mixed: '#a76a45'},
  {name: '다크 초코', powder: '#4b271b', dark: '#331710', mixed: '#5c3323'},
  {name: '화이트 초코', powder: '#f0d9a6', dark: '#e2bf82', mixed: '#f6e2bd'},
  {name: '딸기', powder: '#de6482', dark: '#d2446a', mixed: '#f09db0'}
];
// r: 물 위에서 차지하는 반지름, off: 떠 있는 높이, on: 다른 토핑 위에 얹힐 때 높이, top: 윗면까지 높이
const TOPS = [
  {id: 'mallow', name: '마시멜로', r: .2, off: .06, on: .15, top: .15},
  {id: 'whip', name: '휘핑크림', r: .44, off: -.06, on: -.02, top: .5, dome: true},
  {id: 'cookie', name: '별 쿠키', r: .3, off: .05, on: .05, top: .07},
  {id: 'cane', name: '지팡이 사탕', stick: true}, {id: 'cinnamon', name: '시나몬', stick: true},
  {id: 'powder', name: '초코 가루', bits: true}, {id: 'sprinkle', name: '스프링클', bits: true}
];
// 컵 모양: H 높이, r(t) 높이 비율 t에서의 바깥 반지름
const MUGS = [
  {name: '기본 머그', H: 1.8, r: t => 1},
  {name: '통통 머그', H: 1.6, r: t => .84 + .3 * Math.sin(Math.PI * (.1 + t * .82))},
  {name: '넓은 잔', H: 1.35, r: t => .66 + .56 * Math.pow(t, .75)}
];
const STEPS = ['컵', '붓기', '젓기', '토핑', '완성'];
const my = {mug: 0, color: 0, pattern: 1, flavor: 0, top: 0, fill: 0, mix: 0, name: ''};

/* ============================================================
   2. 소리 (파일 없이 코드로 내요)
   ============================================================ */
let ac = null, mute = false, pourGain = null;
const wake = () => { if (mute) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { mute = true; } };
const tone = (f0, f1, len, vol, type = 'sine', wait = 0) => { if (!ac || mute) return; const t = ac.currentTime + wait, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); };
const plop = r => tone(520 - r * 500, 150, .16, .22), clink = () => tone(rand(1900, 2500), 1500, .07, .035, 'triangle'), yay = () => [523, 659, 784].forEach((f, i) => tone(f, f, .35, .09, 'triangle', i * .09));
const pourSound = (on, f) => {
  if (!ac) return;
  if (!pourGain) { const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), q = ac.createBiquadFilter(); pourGain = ac.createGain(); pourGain.gain.value = 0; s.buffer = b; s.loop = true; q.type = 'bandpass'; q.Q.value = 2.5; s.connect(q).connect(pourGain).connect(ac.destination); s.start(); pourGain.q = q; }
  pourGain.gain.setTargetAtTime(on && !mute ? .14 : 0, ac.currentTime, .05); pourGain.q.frequency.setTargetAtTime(500 + f * 900, ac.currentTime, .1);   // 찰수록 높은 소리
};

/* ============================================================
   3. 모양 만들기 도구
   ============================================================ */
const lin = h => new THREE.Color(h).convertSRGBToLinear();
const paint = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const texture = c => { const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t; };
let env = null;
const std = (color, rough = .5, more = {}) => new THREE.MeshStandardMaterial({color: lin(color), roughness: rough, metalness: 0, envMap: env, envMapIntensity: .35, ...more});
const mesh = (g, m, shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = shadow; return o; };
function surf(nu, nv, f) {                                // f(u,v) → [x,y,z] 로 곡면 만들기. u 방향은 이어 붙음
  const P = [], U = [], I = [], g = new THREE.BufferGeometry();
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { P.push(...f(i / nu, j / nv)); U.push(i / nu, j / nv); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, d = a + nu + 1; I.push(a, a + 1, d, a + 1, d + 1, d); }
  g.setIndex(I); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeVertexNormals();
  const n = g.attributes.normal.array;                    // 이음매가 안 보이게 양 끝 법선을 같게
  for (let j = 0; j <= nv; j++) { const a = j * (nu + 1) * 3, b = a + nu * 3; for (let k = 0; k < 3; k++) n[a + k] = n[b + k] = (n[a + k] + n[b + k]) / 2; }
  return g;
}
const spin = (r, y, nu = 48, nv = 24) => surf(nu, nv, (u, v) => { const a = u * TAU, q = r(v, a); return [q * Math.sin(a), y(v, a), q * Math.cos(a)]; });      // 돌려 깎기
const sp = (v, k) => Math.sign(v) * Math.pow(Math.abs(v), k);
const puck = (R, h, k, star = 0, nu = 40) => spin((v, a) => R * Math.pow(Math.max(0, Math.cos((v - .5) * Math.PI)), k) * (1 + star * Math.cos(5 * a)), v => h * sp(Math.sin((v - .5) * Math.PI), k), nu, 14);   // 모서리가 둥근 납작한 덩어리
const ball = r => spin(v => r * Math.sin(v * Math.PI), v => -r * Math.cos(v * Math.PI), 20, 12);
const tube = (path, r, nv = 40, nu = 14) => surf(nu, nv, (u, v) => { const [x, y] = path(v), [x2, y2] = path(v + .001), l = Math.hypot(x2 - x, y2 - y), nx = (y2 - y) / l, ny = -(x2 - x) / l, a = -u * TAU, q = typeof r === 'function' ? r(v) : r; return [x + nx * Math.cos(a) * q, y + ny * Math.cos(a) * q, Math.sin(a) * q]; });
const bez = (...p) => t => { const s = 1 - t; return [0, 1].map(k => s * s * s * p[0][k] + 3 * s * s * t * p[1][k] + 3 * s * t * t * p[2][k] + t * t * t * p[3][k]); };

const motif = (x, kind, a, b, s, c) => {
  x.fillStyle = x.strokeStyle = c; x.lineCap = 'round'; x.lineWidth = s * .16;
  if (kind === 'dot') { x.beginPath(); x.arc(a, b, s * .5, 0, 7); x.fill(); }
  if (kind === 'heart') { x.beginPath(); x.moveTo(a, b + s * .8); x.bezierCurveTo(a - s * 1.5, b - s * .1, a - s * .75, b - s, a, b - s * .3); x.bezierCurveTo(a + s * .75, b - s, a + s * 1.5, b - s * .1, a, b + s * .8); x.fill(); }
  if (kind === 'snow') for (let i = 0; i < 6; i++) { x.save(); x.translate(a, b); x.rotate(i * TAU / 6); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -s); x.moveTo(-s * .3, -s * .85); x.lineTo(0, -s * .55); x.lineTo(s * .3, -s * .85); x.stroke(); x.restore(); }
};
const pattern = (kind, bg, fg) => paint(1280, 400, (x, w, h) => {
  x.fillStyle = bg; x.fillRect(0, 0, w, h);
  if (kind === 'stripe') { x.fillStyle = fg; for (const y of [.18, .34, .62, .78]) x.fillRect(0, h * y, w, h * .07); return; }
  if (kind) for (let j = 0; j < 3; j++) for (let i = -1; i < 9; i++) motif(x, kind, (i + (j % 2) * .5 + .25) * w / 8, h * (.22 + j * .28), kind === 'dot' ? 38 : kind === 'heart' ? 32 : j === 1 ? 50 : 36, fg);
});

/* ============================================================
   4. 장면 만들기
   ============================================================ */
function start() {
  const canvas = $('c'), renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true});
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.setClearColor(0, 0);
  const dpr = Math.min(devicePixelRatio || 1, matchMedia('(pointer:coarse)').matches ? 1.75 : 2);
  // 유약에 비칠 방 (밝은 창과 따뜻한 벽)
  { const t = texture(paint(256, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#fff1ea'); g.addColorStop(.5, '#eebcbc'); g.addColorStop(1, '#6b3a2e'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.fillRect(30, 18, 34, 34); x.fillRect(150, 10, 50, 26); })); t.mapping = THREE.EquirectangularReflectionMapping; const pm = new THREE.PMREMGenerator(renderer); env = pm.fromEquirectangular(t).texture; }
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .1, 80); scene.background = new THREE.Color('#e58b98');
  const lights = to => { const h = new THREE.HemisphereLight(lin('#fff3ec'), lin('#a8604f'), .62), d = new THREE.DirectionalLight(lin('#fff0dc'), .78); d.position.set(-4, 8, 5); to.add(h, d); return d; };
  const sun = lights(scene); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, {left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: 1, far: 20}); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 4;
  const flat = (w, h, m, x, y, z, to = scene) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); to.add(o); return o; };
  const pic = c => new THREE.MeshBasicMaterial({map: texture(c)});

  // 벽, 창문, 식탁
  flat(40, 16, pic(paint(1024, 410, (x, w, h) => { const g = x.createRadialGradient(w * .5, h * .45, 20, w * .5, h * .45, w * .42); g.addColorStop(0, '#f3aab0'); g.addColorStop(1, '#d8798a'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.10)'; for (let i = 0; i < 64; i += 2) x.fillRect(i * w / 64, 0, w / 64, h); })), 0, 6, -6);
  flat(5.6, 5, pic(paint(700, 625, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3f7f9f'); g.addColorStop(.6, '#9fd0db'); g.addColorStop(1, '#f7e3d6'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const hill = (c, y, a, p) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 30; i++) x.lineTo(w * i / 30, h * y + Math.sin(i * .24 + p) * a); x.lineTo(w, h); x.fill(); };
    const pine = (a, b, s, c, l) => { for (let i = 0; i < 4; i++) { const t = b - s * i * .22, q = s * (.34 - i * .065); x.fillStyle = c; x.beginPath(); x.moveTo(a, t - s * .42); x.quadraticCurveTo(a + q * .4, t - s * .1, a + q, t); x.quadraticCurveTo(a, t + s * .07, a - q, t); x.quadraticCurveTo(a - q * .4, t - s * .1, a, t - s * .42); x.fill(); x.fillStyle = l; x.beginPath(); x.moveTo(a, t - s * .42); x.quadraticCurveTo(a - q * .4, t - s * .1, a - q, t); x.quadraticCurveTo(a - q * .3, t - s * .03, a, t - s * .2); x.fill(); } };
    hill('#8fbfcb', .66, 22, 1); for (let i = 0; i < 8; i++) pine(40 + i * 92, h * .74, 90 + (i * 37) % 50, '#5f9aa3', '#cfe8ea'); hill('#d6ebee', .76, 16, 3); pine(110, h * .97, 250, '#2f6f70', '#f3fbfb'); pine(590, h * .93, 190, '#3b7f7e', '#f3fbfb'); hill('#ffffff', .9, 10, 5);
  })), 0, 4.1, -5.95);
  const white = std('#fff4ea', .6);
  const box = (w, h, d, m, x, y, z, to = scene) => { const o = mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); to.add(o); return o; };
  box(6.1, .3, .3, white, 0, 6.7, -5.85); box(6.7, .3, .8, white, 0, 1.5, -5.7); for (const s of [-1, 0, 1]) box(s ? .28 : .14, 5, .24, white, s * 2.9, 4.1, -5.85); box(5.6, .14, .2, white, 0, 4.3, -5.85);
  const table = mesh(new THREE.PlaneGeometry(44, 24), std('#ffffff', .55, {map: texture(paint(1024, 560, (x, w, h) => { x.fillStyle = '#7a4431'; x.fillRect(0, 0, w, h); for (let j = 0; j < 7; j++) { x.fillStyle = ['#7f4834', '#744030', '#844d38'][j % 3]; x.fillRect(0, j * h / 7, w, h / 7 - 3); x.strokeStyle = 'rgba(60,26,18,.22)'; for (let k = 0; k < 9; k++) { x.lineWidth = 1 + (k * 7 + j) % 3; x.beginPath(); const y = (j + (k + .5) / 9) * h / 7; x.moveTo(0, y); for (let i = 0; i <= 12; i++) x.lineTo(w * i / 12, y + Math.sin(i * 1.3 + k + j * 2) * 3); x.stroke(); } } }))})); table.rotation.x = -Math.PI / 2; table.position.set(0, 0, 6.3); scene.add(table);
  const mat = mesh(spin(v => v < .12 ? 1.6 + .05 * Math.sin(v / .12 * Math.PI) : 1.6 * (1 - (v - .12) / .88), v => Math.min(1, v / .12) * .07, 96, 24), std('#ffffff', .95, {map: texture(paint(1024, 384, (x, w, h) => {      // 위쪽이 가운데, 아래쪽이 가장자리
    for (let j = 0; j < 16; j++) { const c = ['#f9efe2', '#f9efe2', '#7fb9ae', '#f9efe2', '#c96a78', '#f9efe2', '#7fb9ae', '#7fb9ae'][(15 - j) % 8]; x.fillStyle = c; x.fillRect(0, j * h / 16, w, h / 16 + 1); x.strokeStyle = 'rgba(70,30,20,.16)'; x.lineWidth = 2; for (let i = 0; i < 80; i++) { const a = (i + .5) * w / 80, y = j * h / 16; x.beginPath(); x.moveTo(a - 6, y); x.lineTo(a, y + h / 16); x.lineTo(a + 6, y); x.stroke(); } }
  }))})); mat.castShadow = false; scene.add(mat);
  // 뒤쪽 소품: 작은 트리와 마시멜로 그릇
  { const t = new THREE.Group(); for (let i = 0; i < 3; i++) { const c = mesh(spin((v, a) => (.95 - i * .22) * (1 - v) * (1 + .05 * Math.sin(a * 9)), v => .3 + i * .55 + v * .95, 36, 8), std(['#2f7060', '#37806d', '#43907b'][i], .8)); t.add(c); } const s = mesh(puck(.2, .05, .6, .3), std('#ffd46b', .4)); s.rotation.x = Math.PI / 2; s.position.y = 2.5; t.add(s); t.add(mesh(spin(v => .12, v => v * .4, 12, 1), std('#5b3022', .9))); for (let i = 0; i < 11; i++) { const b = mesh(ball(.075), std(['#c22f45', '#ffd46b', '#fff4ea'][i % 3], .25)), a = i * 2.4, y = .42 + i * .16; b.position.set(Math.sin(a) * (.86 - i * .07), y, Math.cos(a) * (.86 - i * .07)); t.add(b); } t.position.set(-3.5, 0, -3); t.scale.setScalar(1.1); scene.add(t); }

  // 창밖의 눈
  const snowN = 90, snowP = new Float32Array(snowN * 3); for (let i = 0; i < snowN; i++) snowP.set([rand(-2.7, 2.7), rand(1.7, 6.5), -5.93 + rand(0, .02)], i * 3);
  const snowG = new THREE.BufferGeometry(); snowG.setAttribute('position', new THREE.BufferAttribute(snowP, 3)); const dotTex = texture(paint(32, 32, x => { const g = x.createRadialGradient(16, 16, 2, 16, 16, 15); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); }));
  const snow = new THREE.Points(snowG, new THREE.PointsMaterial({size: .16, map: dotTex, transparent: true, depthWrite: false})); snow.frustumCulled = false; scene.add(snow);
  // 꼬마전구
  const bulbs = []; { const y = x => 6.35 - .75 * Math.cos(x * 1.55) * .5 - Math.abs(x) * .02; const wire = new THREE.Mesh(tube(t => [-4.6 + 9.2 * t, y(-4.6 + 9.2 * t)], .022, 90, 6), std('#3c1d17', .8)); wire.position.z = -5.5; scene.add(wire); for (let i = 0; i < 12; i++) { const x = -4.4 + i * .8, m = new THREE.MeshBasicMaterial({color: lin(['#ffe08a', '#ff6f7d', '#fff7ec', '#8fe0c8'][i % 4])}), b = new THREE.Mesh(spin(v => .11 * Math.pow(Math.sin(v * Math.PI), .8), v => -.3 * v, 14, 10), m); b.position.set(x, y(x), -5.5); scene.add(b); const g = flat(1, 1, new THREE.MeshBasicMaterial({map: dotTex, color: m.color, transparent: true, opacity: .4, depthWrite: false}), x, y(x) - .16, -5.45); bulbs.push(g); } }

  /* ---------- 컵 (블렌더 머그로 바꿀 때는 buildMug만 고치면 돼요) ---------- */
  const cup = new THREE.Group(); cup.position.y = .08; scene.add(cup);
  const TH = .1, BOT = .14, shape = () => MUGS[my.mug];
  const Ro = (y, m = shape()) => { const t = clamp(y / m.H, 0, 1); return m.r(t) * (t < .1 ? .8 + .2 * Math.sqrt(t / .1) : 1); }, Rin = y => Ro(y) - TH;
  function buildMug(m, body, inner) {
    const g = new THREE.Group(), H = m.H;
    g.add(mesh(surf(72, 26, (u, v) => { const a = u * TAU, y = v * H, r = Ro(y, m); return [r * Math.sin(a), y, r * Math.cos(a)]; }), body));
    g.add(mesh(surf(72, 34, (u, v) => { const a = u * TAU; let r, y; if (v < .25) { const q = v / .25 * Math.PI; r = Ro(H, m) - TH / 2 + TH / 2 * Math.cos(q); y = H + TH / 2 * Math.sin(q); } else if (v < .8) { y = H + (BOT - H) * (v - .25) / .55; r = Ro(y, m) - TH; } else { y = BOT; r = (Ro(BOT, m) - TH) * (1 - (v - .8) / .2); } return [r * Math.sin(a), y, r * Math.cos(a)]; }), inner));
    const a = H * .8, b = H * .24; g.add(mesh(tube(bez([Ro(a, m) - .05, a], [Ro(a, m) + .78, a + .12], [Ro(b, m) + .8, b - .02], [Ro(b, m) - .05, b]), v => .105 + .02 * Math.cos(v * TAU)), body.handle || inner));
    return g;
  }
  let mug = null, bodyMat = null; const inMat = std('#fff8ee', .3);
  const mugMats = () => { const c = COLORS[my.color], m = std('#ffffff', .28, {map: texture(pattern(PATTERNS[my.pattern][1], c[1], c[2])), envMapIntensity: .5}); m.map.wrapS = THREE.RepeatWrapping; m.handle = std(c[1], .28, {envMapIntensity: .5}); return m; };
  const redoMug = () => { if (mug) { cup.remove(mug); mug.children.forEach(o => o.geometry.dispose()); bodyMat.map.dispose(); } bodyMat = mugMats(); mug = buildMug(shape(), bodyMat, inMat); cup.add(mug); mound.scale.set(Rin(BOT + .2) * .92, 1, Rin(BOT + .2) * .92); };
  const level = () => BOT + my.fill * (shape().H * .9 - BOT);

  // 바닥의 코코아 가루
  const mound = mesh(spin(v => Math.max(0, 1 - Math.pow(v, 1.6)), (v, a) => BOT + .26 * v * v * (1 + .1 * Math.sin(a * 3)) + (v < 1 ? .02 * Math.sin(a * 7 + v * 20) * (1 - v) : 0), 40, 12), std('#8a5030', .95)); cup.add(mound);

  /* ---------- 코코아 표면: 저을수록 우유와 초코가 소용돌이치며 섞여요 ---------- */
  const NI = 18, ND = 6, U = {uMilk: {value: lin('#fff6ea')}, uDark: {value: lin('#70391f')}, uMixed: {value: lin('#a76a45')}, uMix: {value: 0}, uTwist: {value: 0}, uDip: {value: 0}, uR: {value: 1}, uItems: {value: Array.from({length: NI}, () => new THREE.Vector3())}, uDrops: {value: Array.from({length: ND}, () => new THREE.Vector3(0, 0, 9))}};
  const liquid = new THREE.Mesh(new THREE.RingGeometry(.001, 1, 64, 10), new THREE.ShaderMaterial({uniforms: U,
    vertexShader: `uniform float uDip; varying vec2 vP; void main(){ vP = vec2(position.x, -position.y); vec3 p = position; p.z += uDip * (dot(vP, vP) - .6); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform vec3 uMilk, uDark, uMixed; uniform float uMix, uTwist, uR, uDip; uniform vec3 uItems[${NI}], uDrops[${ND}]; varying vec2 vP;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){
        float r = length(vP), a = uTwist * (1.15 - r), s = sin(a), c = cos(a); vec2 p = mat2(c, -s, s, c) * vP;
        float v = n(p * 2.6 + 4.) * .6 + n(p * 6. + 9.) * .28 + n(p * 13.) * .12;
        vec3 col = mix(mix(uMilk, uDark, smoothstep(.40, .60, v)), uMixed, uMix * uMix * (3. - 2. * uMix));
        vec3 foam = mix(uMixed, uMilk, .55); col = mix(col, foam, .55 * smoothstep(.90, .985, r + (v - .5) * .08));   // 가장자리 거품
        col = mix(col, foam, .20 * uMix * smoothstep(.5, .8, n(mat2(cos(uTwist * .3), -sin(uTwist * .3), sin(uTwist * .3), cos(uTwist * .3)) * vP * 3.4 + 7.)));
        vec2 w = vP * uR; float hgt = 0.; for (int i = 0; i < ${ND}; i++) { float d = distance(w, uDrops[i].xy), t = uDrops[i].z; hgt += sin(d * 22. - t * 15.) * exp(-t * 3.2) * exp(-abs(d - t * .75) * 5.) ; }
        float shade = 1.; for (int i = 0; i < ${NI}; i++) { float q = uItems[i].z; if (q > 0.) shade *= 1. - .42 * (1. - smoothstep(q * .75, q * 1.4, distance(w + vec2(-.05, .0), uItems[i].xy))); }
        shade *= mix(.70, 1.04, smoothstep(-1.25, -.35, vP.x + vP.y * -.45));                                       // 컵 벽 그림자
        float shine = smoothstep(.78, .9, n(vP * 3. + vec2(uTwist * .3, 0.))) * uDip * 1.5;
        gl_FragColor = vec4(col * shade * (1. + hgt * .22) + shine * .25, 1.);
        #include <encodings_fragment>
      }`}));
  liquid.rotation.x = -Math.PI / 2; cup.add(liquid);
  let dropI = 0; const ripple = (x, z) => { U.uDrops.value[dropI++ % ND].set(x, z, 0); };

  /* ---------- 주전자와 우유 줄기 ---------- */
  const jug = new THREE.Group(), jugIn = new THREE.Group(); jug.add(jugIn); scene.add(jug); let pouring = 0, jugShow = 0;
  { const bow = (v, a) => (.52 + .22 * Math.sin(v * 2.6)) + .26 * Math.pow(v, 6) * Math.exp(-Math.pow(Math.atan2(Math.sin(a + Math.PI / 2), Math.cos(a + Math.PI / 2)), 2) * 7), out = std('#8fd0c4', .25, {envMapIntensity: .5}), inn = std('#fff8ee', .4, {side: THREE.DoubleSide});
    jugIn.add(mesh(spin(bow, v => v * 1.15), out), mesh(spin((v, a) => bow(v, a) - .035, v => .02 + v * 1.12), inn), mesh(tube(bez([.68, .95], [1.35, 1.1], [1.3, .2], [.66, .28]), .07), out), mesh(spin(v => .68 * v, v => .86, 40, 2), std('#fffaf2', .3, {side: THREE.DoubleSide})), mesh(spin(v => .5 * (1 - v) + .001, () => .01, 30, 1), out));
    jugIn.position.set(.8, -1.13, 0); }
  const stream = mesh(spin(v => .075 - .02 * Math.sin(v * 3), v => v, 16, 10), std('#fffaf2', .3)); scene.add(stream);

  /* ---------- 숟가락 ---------- */
  const spoon = new THREE.Group(); { const m = std('#e8c98f', .45); const bowl = mesh(ball(1), m); bowl.scale.set(.24, .3, .09); spoon.add(bowl, mesh(tube(t => [0, .2 + 2.1 * t], t => .05 + .03 * t * t, 6, 12), m)); const tip = mesh(ball(.085), std('#c22f45', .4)); tip.position.y = 2.32; spoon.add(tip); } cup.add(spoon);
  const spoonAt = {x: .4, z: 0, a: 0, show: 0, last: null};

  /* ---------- 김 ---------- */
  const steam = []; for (let i = 0; i < 9; i++) { const m = flat(1, 1, new THREE.MeshBasicMaterial({map: dotTex, transparent: true, opacity: 0, depthWrite: false}), 0, 0, 0); m.userData = {t: i / 9, x: rand(-.4, .4), z: rand(-.3, .3), p: rand(0, 6)}; m.renderOrder = 5; steam.push(m); }

  /* ---------- 토핑 (블렌더 모델로 바꿀 때는 MODEL의 각 줄을 glb로 바꾸면 돼요) ---------- */
  const G = {
    mallow: puck(.19, .15, .42), whip: spin((v, a) => .46 * Math.pow(Math.cos(v * Math.PI / 2), .62) * (1 + .13 * Math.cos(6 * a + v * 9)) * (v < .06 ? .75 + v * 4 : 1), v => .62 * Math.pow(v, 1.15), 60, 26),
    cookie: puck(.26, .06, .5, .2, 60), icing: puck(.2, .035, .5, .2, 60), eye: ball(.045), roll: tube(t => [0, 2.1 * t], .062, 4, 14), cap: spin(v => .036 * (1 - v), () => 0, 14, 1), cane: tube(t => t < .72 ? [0, t / .72 * 1.75] : [.26 - .26 * Math.cos((t - .72) / .28 * 3.3), 1.75 + .26 * Math.sin((t - .72) / .28 * 3.3)], .085, 64, 16), crumb: ball(.03), rod: spin(v => .02 * Math.pow(Math.sin(v * Math.PI), .3), v => (v - .5) * .11, 8, 6)
  };
  const M = {white: std('#fffaf4', .85), pink: std('#ffc3cd', .85), cream: std('#fff6e6', .55), dough: std('#d99a55', .8), ice: std('#fffdf8', .5), cherry: std('#c22f45', .4), bark: std('#a4602f', .85), hole: std('#4b2513', 1), choc: std('#4a2416', .9), tan: std('#8a5030', .9),
    cane: std('#ffffff', .25, {envMapIntensity: .5, map: (() => { const t = texture(paint(128, 128, (x, w, h) => { x.fillStyle = '#fffaf4'; x.fillRect(0, 0, w, h); x.fillStyle = '#c22f45'; for (let k = -1; k < 2; k++) { x.beginPath(); x.moveTo(0, k * h); x.lineTo(w, (k + 1) * h); x.lineTo(w, (k + 1.45) * h); x.lineTo(0, (k + .45) * h); x.fill(); } })); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 7); return t; })()}),
    spr: ['#c22f45', '#ffd46b', '#8fd0c4', '#ff9db0', '#fffaf4'].map(c => std(c, .4))};
  const MODEL = {
    mallow: k => mesh(G.mallow, k % 3 === 2 ? M.pink : M.white),
    whip: () => mesh(G.whip, M.cream),
    cookie: () => { const g = new THREE.Group(), i = mesh(G.icing, M.ice, false); i.position.y = .045; g.add(mesh(G.cookie, M.dough), i); for (const [x, z] of [[-.06, .02], [.06, .02]]) { const e = mesh(G.eye, M.choc, false); e.scale.setScalar(.55); e.position.set(x, .08, z); g.add(e); } const n = mesh(G.eye, M.cherry, false); n.scale.setScalar(.6); n.position.set(0, .08, .07); g.add(n); return g; },
    cane: () => mesh(G.cane, M.cane),
    cinnamon: () => { const g = new THREE.Group(); for (const x of [-.058, .058]) { const r = mesh(G.roll, M.bark), c = mesh(G.cap, M.hole, false), d = mesh(G.cap, M.hole, false); r.position.x = x; c.position.set(x, 2.101, 0); g.add(r, c); const top = mesh(spin(v => .062 * (1 - v), () => 0, 14, 1), M.bark, false); top.position.set(x, 2.1, 0); g.add(top); } return g; },
    powder: () => mesh(G.crumb, Math.random() < .5 ? M.choc : M.tan, false),
    sprinkle: () => { const o = mesh(G.rod, M.spr[Math.floor(Math.random() * 5)], false); o.rotation.set(Math.PI / 2 + rand(-.3, .3), 0, rand(0, 6)); return o; }
  };

  /* ============================================================
     5. 토핑의 움직임: 떨어지고, 퐁당 빠지고, 둥둥 떠다녀요
     ============================================================ */
  const items = [], falling = [], log = [], raft = new THREE.Group(); cup.add(raft); let whirl = 0, bitCount = 0;
  const topOf = (it, d) => it.y + (it.k.dome ? it.k.top * (1 - Math.pow(d / it.k.r, 2) * .75) : it.k.top);
  const under = (x, z) => { let best = null, y = -1; for (const it of items) if (it.k.r) { const d = Math.hypot(x - it.x, z - it.z); if (d < it.k.r * .82) { const t = topOf(it, d); if (t > y) { y = t; best = it; } } } return best; };
  function drop(k, x, z) {
    const R = Rin(level()), d = Math.hypot(x, z), act = {id: k.id, items: [], bits: []};
    if (k.stick) {
      if (items.filter(i => i.k.stick).length >= 4) return tell('막대는 네 개까지 꽂을 수 있어요');
      const a = d < .15 ? rand(-1, 1) : Math.atan2(z, x), H = shape().H, x0 = -.3 * Rin(BOT + .1), y0 = BOT + .08, x1 = Rin(H) - .08, tilt = Math.atan2(x1 - x0, H - y0);
      const g = new THREE.Group(), o = MODEL[k.id](); g.rotation.y = -a; o.rotation.z = -tilt; g.add(o); cup.add(g);
      const s = (level() - y0) / (H - y0), xl = x0 + (x1 - x0) * s;
      const it = {k, obj: g, stickObj: o, x0, y0, tilt, t: 0, x: Math.cos(a) * xl, z: Math.sin(a) * xl, y: 0, r: .1}; items.push(it); act.items.push(it);
    } else if (k.bits) {
      if (bitCount > 260) return tell('가루는 이 정도면 충분해요');
      for (let i = 0; i < 20; i++) { const a = rand(0, TAU), q = Math.sqrt(Math.random()) * .36; let bx = x + Math.cos(a) * q, bz = z + Math.sin(a) * q; const e = Math.hypot(bx, bz), m = R - .06; if (e > m) { bx *= m / e; bz *= m / e; } const o = MODEL[k.id](); o.position.set(bx, shape().H + 1.1 + rand(0, .7), bz); cup.add(o); const b = {o, vy: 0}; falling.push(b); act.bits.push(o); bitCount++; }
      tone(3200, 1800, .12, .03, 'triangle');
    } else {
      if (items.length >= 26) return tell('컵이 꽉 찼어요');
      const m = R - k.r * .9; if (d > m) { x *= m / d; z *= m / d; }
      const o = MODEL[k.id](log.length), p = under(x, z), it = {k, obj: o, x, z, y: shape().H + 1.7, vx: 0, vz: 0, vy: 0, a: rand(0, TAU), wet: false, on: p, r: k.r, tx: k.id === 'mallow' ? rand(-.5, .5) + (Math.random() < .35 ? Math.PI / 2 : 0) : k.id === 'cookie' ? rand(-.25, .25) : 0};
      if (p) { it.dx = x - p.x; it.dz = z - p.z; it.a0 = p.a; } cup.add(o); items.push(it); act.items.push(it);
    }
    log.push(act); redoCount();
  }
  function undo() { const a = log.pop(); if (!a) return; for (const it of a.items) { it.obj.parent.remove(it.obj); items.splice(items.indexOf(it), 1); } for (const o of a.bits) { if (o.parent) o.parent.remove(o); const i = falling.findIndex(b => b.o === o); if (i >= 0) falling.splice(i, 1); bitCount--; } tone(300, 520, .12, .1); redoCount(); }
  const v3 = new THREE.Vector3();
  function moveItems(dt) {
    const L = level(), R = Rin(L), fl = items.filter(i => i.wet && !i.on);
    for (const it of items) {
      if (it.k.stick) { if (it.t < 1) { it.t = Math.min(1, it.t + dt * 2.6); const e = 1 - it.t, s = e * e * 2.4; it.stickObj.position.set(it.x0 + Math.sin(it.tilt) * s, it.y0 + Math.cos(it.tilt) * s, 0); if (it.t === 1) { clink(); ripple(it.x, it.z); plop(.2); } } continue; }
      let ground = L;
      if (it.on) { const p = it.on, a = -(p.a - it.a0), c = Math.cos(a), s = Math.sin(a), d = Math.hypot(it.dx, it.dz); it.x = p.x + it.dx * c - it.dz * s; it.z = p.z + it.dx * s + it.dz * c; ground = topOf(p, d); }
      const goal = ground + (it.on ? it.k.on : it.k.off);
      if (!it.wet) { it.vy -= 17 * dt; it.y += it.vy * dt; if (it.y <= goal) { it.wet = true; if (it.on) { it.y = goal; it.vy = 0; it.on.vy = (it.on.vy || 0) - 1; tone(240, 130, .09, .16); } else { it.vy *= .38; ripple(it.x, it.z); plop(it.r); for (const o of fl) { const dx = o.x - it.x, dz = o.z - it.z, d = Math.hypot(dx, dz) || .1; o.vx += dx / d * .5 / (1 + d * 4); o.vz += dz / d * .5 / (1 + d * 4); } } } }
      else if (it.on) it.y += (goal - it.y) * Math.min(1, dt * 16);
      else { it.vy += ((goal - it.y) * 80 - it.vy * 6.5) * dt; it.y += it.vy * dt; const k = 1 - Math.exp(-dt * 1.6); it.vx += (-whirl * it.z - it.vx) * k; it.vz += (whirl * it.x - it.vz) * k; it.x += it.vx * dt; it.z += it.vz * dt; it.a -= whirl * dt; }
    }
    for (let n = 0; n < 3; n++) for (let i = 0; i < fl.length; i++) {
      const a = fl[i];
      for (let j = i + 1; j < fl.length; j++) { const b = fl[j], dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz) || .01, o = (a.r + b.r) * .96 - d; if (o > 0) { const wa = b.r / (a.r + b.r), q = o * .35; a.x -= dx / d * q * wa; a.z -= dz / d * q * wa; b.x += dx / d * q * (1 - wa); b.z += dz / d * q * (1 - wa); } }
      for (const s of items) if (s.k.stick && s.t === 1) { const dx = a.x - s.x, dz = a.z - s.z, d = Math.hypot(dx, dz) || .01, o = a.r * .9 + s.r - d; if (o > 0) { a.x += dx / d * o * .4; a.z += dz / d * o * .4; } }
      const d = Math.hypot(a.x, a.z), m = R - a.r * .92; if (d > m) { a.x *= m / d; a.z *= m / d; }
    }
    for (const it of items) if (!it.k.stick) { it.obj.position.set(it.x, it.y, it.z); const w = it.wet && !it.on ? clamp(it.vy * .12, -.2, .2) : 0; it.obj.rotation.set(it.tx + w, it.a, w); }
    raft.position.y = L + .012; raft.rotation.y -= whirl * dt;
    for (let i = falling.length - 1; i >= 0; i--) {
      const b = falling[i], p = b.o.position; b.vy -= 11 * dt; p.y += b.vy * dt; const it = under(p.x, p.z), y = it ? topOf(it, Math.hypot(p.x - it.x, p.z - it.z)) - (it.k.dome ? .03 : 0) : L + .012;
      if (p.y <= y) { p.y = y; falling.splice(i, 1); cup.updateMatrixWorld(); v3.copy(p); cup.localToWorld(v3); const to = it ? it.obj : raft; to.worldToLocal(v3); cup.remove(b.o); b.o.position.copy(v3); to.add(b.o); }
    }
    const near = items.filter(i => i.k.stick ? i.t === 1 : !i.on && i.y < L + 1); U.uItems.value.forEach((v, i) => { const it = near[i]; it ? v.set(it.x, it.z, it.r * clamp(1 - (it.y - L - .2) * .8, .2, 1)) : v.set(0, 0, 0); });
    whirl *= Math.exp(-dt * .9);
  }

  /* ============================================================
     6. 단계와 화면 조작
     ============================================================ */
  let step = 0, hold = false, turn = -.35, turnTo = -.35, note = '', noteT = 0, idle = 0;
  const thumb = (() => { const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(28, 1, .1, 30); lights(s); return (o, r, y = 0, up = .55) => { s.add(o); const d = r / Math.tan(14 * Math.PI / 180); c.position.set(0, y + d * up, d * Math.sqrt(1 - up * up)); c.lookAt(0, y, 0); renderer.setPixelRatio(1); renderer.setSize(132, 132, false); renderer.render(s, c); s.remove(o); return canvas.toDataURL(); }; })();
  const topPic = {}; { const pile = (id, n) => { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const o = MODEL[id](), a = rand(0, TAU), q = Math.sqrt(Math.random()) * .3; o.position.set(Math.cos(a) * q, .1 - q * .3, Math.sin(a) * q); o.scale.multiplyScalar(1.8); g.add(o); } return g; }; const lean = o => { const g = new THREE.Group(); o.rotation.z = -.5; o.position.set(-.45, -.95, 0); g.add(o); return g; };
    topPic.mallow = thumb(MODEL.mallow(0), .3); topPic.whip = thumb(MODEL.whip(), .52, .24, .3); topPic.cookie = thumb(MODEL.cookie(), .36, 0, .85); topPic.cane = thumb(lean(MODEL.cane()), 1.15, 0, .1); topPic.cinnamon = thumb(lean(MODEL.cinnamon()), 1.15, 0, .1); topPic.powder = thumb(pile('powder', 90), .42); topPic.sprinkle = thumb(pile('sprinkle', 34), .42); }
  const mugPic = () => { const b = mugMats(), out = MUGS.map(m => { const g = buildMug(m, b, inMat); g.position.x = -.2; g.rotation.y = .3; return thumb(g, 1.5, m.H / 2, .35); }); return out; };

  const tell = t => { note = t; noteT = 2.2; hint(); };
  const hint = () => { const t = noteT > 0 ? note : [
    '마음에 드는 컵을 골라요. 컵을 끌면 돌아가요', my.fill < .6 ? '가루 맛을 고르고, 꾹 눌러 우유를 부어요' : my.fill < 1 ? '더 부어도 되고, 여기서 멈춰도 돼요' : '찰랑찰랑 가득 찼어요',
    my.mix < 1 ? '컵 안을 빙글빙글 저어요' : '골고루 다 섞였어요', '토핑 버튼이나 컵 안을 누를 때마다 하나씩 올라가요', '이름을 붙이면 완성이에요'][step]; if ($('say').textContent !== t) $('say').textContent = t; };
  const press = (id, i, sel) => `aria-pressed="${i === sel}" data-${id}="${i}"`;
  const next = (t, off) => `<div class="row">${step ? '<button id="prev">이전</button>' : ''}<button id="next" class="main" ${off ? 'disabled' : ''}>${t}</button></div>`;
  function ui() {
    $('steps').innerHTML = STEPS.map((s, i) => `<li class="${i === step ? 'now' : i < step ? 'did' : ''}" ${i === step ? 'aria-current="step"' : ''}>${s}</li>`).join('');
    const c = COLORS[my.color];
    if (step === 0) { const p = mugPic(); $('body').innerHTML = `<div class="row">${MUGS.map((m, i) => `<button class="pick" ${press('mug', i, my.mug)}><img src="${p[i]}" alt="">${m.name}</button>`).join('')}</div><div class="row sws">${COLORS.map((k, i) => `<button class="sw" ${press('color', i, my.color)} aria-label="${k[0]}색" style="background:${k[1]}"></button>`).join('')}</div><div class="row">${PATTERNS.map((k, i) => `<button class="pick pt" ${press('pattern', i, my.pattern)}><i style="background-image:url(${pattern(k[1], c[1], c[2]).toDataURL('image/jpeg', .85)})"></i>${k[0]}</button>`).join('')}</div>${next('이 컵으로 할래요')}`; size(); }
    if (step === 1) $('body').innerHTML = `<div class="row">${FLAVORS.map((k, i) => `<button class="pick" ${press('flavor', i, my.flavor)} style="padding:8px 0"><i style="display:block;width:26px;height:26px;border-radius:50%;margin:0 auto 5px;background:${k.powder}"></i>${k.name}</button>`).join('')}</div><button id="hold" class="hold main">꾹 눌러 우유 붓기</button><div style="height:10px"></div>${next('다 부었어요', my.fill < .6)}`;
    if (step === 2) $('body').innerHTML = `<div class="bar" role="progressbar" aria-label="섞인 정도" aria-valuemin="0" aria-valuemax="100"><i id="mixBar"></i></div><button id="hold" class="hold">꾹 눌러 자동으로 젓기</button><div style="height:10px"></div>${next('토핑 올리러 가기', my.mix < 1)}`;
    if (step === 3) $('body').innerHTML = `<div id="tops" role="group" aria-label="토핑. 누를 때마다 하나씩 올라가요">${TOPS.map((k, i) => `<button class="pick" ${press('top', i, my.top)}><img src="${topPic[k.id]}" alt="">${k.name}</button>`).join('')}<button id="undo">하나 빼기</button></div>${next('완성했어요')}`;
    if (step === 4) $('body').innerHTML = `<label for="nm">코코아 이름</label><input id="nm" maxlength="16" autocomplete="off" placeholder="${suggest()}">${next('카드 만들기')}`;
    if (step === 4) { $('nm').value = my.name; $('nm').oninput = e => { my.name = e.target.value; }; $('nm').onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) makeCard(); }; }
    redoCount(); hint(); size();
  }
  const redoCount = () => { const u = $('undo'); if (u) u.disabled = !log.length; };
  const go = n => { step = n; hold = false; idle = 0; turnTo = n === 0 || n === 4 ? -.35 : Math.round(turn / TAU) * TAU; whirl *= .3; ui(); const f = $('body').querySelector('button.main:not([disabled]),button'); if (f && matchMedia('(pointer:fine)').matches) f.focus({preventScroll: true}); };
  $('body').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; wake(); const d = b.dataset;
    if (b.id === 'next') { tone(660, 880, .12, .08, 'triangle'); step === 4 ? makeCard() : go(step + 1); return; }
    if (b.id === 'prev') return go(step - 1); if (b.id === 'undo') return undo();
    for (const k of ['mug', 'color', 'pattern', 'flavor', 'top']) if (d[k] !== undefined) {
      const i = +d[k], same = my[k] === i; my[k] = i; tone(700, 760, .05, .05, 'triangle');
      if (k === 'top') { { const q = Math.sqrt(Math.random()) * Rin(level()) * .7, a = rand(0, TAU); drop(TOPS[i], Math.cos(a) * q, Math.sin(a) * q); } b.parentNode.querySelectorAll('[data-top]').forEach(o => o.setAttribute('aria-pressed', o === b)); return; }
      if (k === 'flavor') { flavor(); b.parentNode.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b)); return; }
      redoMug(); ui(); const f = $('body').querySelector(`[data-${k}="${i}"]`); if (f) f.focus({preventScroll: true});
    }
  });
  const flavor = () => { const f = FLAVORS[my.flavor]; mound.material.color.copy(lin(f.powder)); U.uDark.value.copy(lin(f.dark)); U.uMixed.value.copy(lin(f.mixed)); };
  // 꾹 누르기 (버튼, 스페이스 키)
  $('body').addEventListener('pointerdown', e => { if (e.target.id === 'hold') { wake(); hold = true; e.target.setPointerCapture(e.pointerId); } });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) $('body').addEventListener(t, () => { hold = false; });
  $('body').addEventListener('contextmenu', e => e.preventDefault());
  $('body').addEventListener('keydown', e => { if (e.target.id === 'hold' && (e.key === ' ' || e.key === 'Enter')) { wake(); hold = true; e.preventDefault(); } });
  $('body').addEventListener('keyup', e => { if (e.target.id === 'hold') hold = false; });
  addEventListener('blur', () => { hold = false; });
  const showMute = () => { $('mute').textContent = mute ? '소리 켜기' : '소리 끄기'; $('mute').setAttribute('aria-pressed', mute); };
  try { mute = !!parent.soundMute; } catch (e) {} showMute();   // 커피와 같은 소리 설정
  $('mute').onclick = () => { mute = !mute; try { parent.soundMute = mute; } catch (e) {} showMute(); wake(); };

  // 3D 화면 누르기·끌기
  const ray = new THREE.Raycaster(); let drag = null;
  const onLiquid = e => { ray.setFromCamera({x: e.clientX / innerWidth * 2 - 1, y: 1 - e.clientY / innerHeight * 2}, camera); const o = ray.ray.origin, d = ray.ray.direction, y = cup.position.y + level() + .05, t = (y - o.y) / d.y; v3.set(o.x + d.x * t, y, o.z + d.z * t); cup.worldToLocal(v3); return {x: v3.x, z: v3.z, d: Math.hypot(v3.x, v3.z)}; };
  canvas.addEventListener('pointerdown', e => { wake(); drag = {id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, far: 0, p: onLiquid(e)}; canvas.setPointerCapture(e.pointerId); if (step === 1) hold = true; if (step === 2) moveSpoon(drag.p, true); });
  canvas.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) { canvas.style.cursor = step === 0 || step === 4 ? 'grab' : 'pointer'; return; }
    drag.far = Math.max(drag.far, Math.hypot(e.clientX - drag.x, e.clientY - drag.y)); const p = onLiquid(e), q = drag.p; drag.p = p;
    if (step === 0 || step === 4) turnTo += (e.clientX - drag.lx) * .012; drag.lx = e.clientX;
    if (step === 2) moveSpoon(p);
    if (step === 3 && drag.far > 8) for (const it of items) if (it.wet && !it.on && !it.k.stick) { const d = Math.hypot(it.x - p.x, it.z - p.z); if (d < it.r + .3) { it.vx += clamp((p.x - q.x) * 7, -1.2, 1.2); it.vz += clamp((p.z - q.z) * 7, -1.2, 1.2); } }
  });
  const lift = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (step === 1) hold = false; if (step === 3 && e.type === 'pointerup' && d.far <= 8 && d.p.d < Rin(level()) * 1.35) drop(TOPS[my.top], d.p.x, d.p.z); };
  canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);
  let clinkT = 0;
  function moveSpoon(p, first) {
    const m = Rin(level()) * .66, k = p.d > m ? m / p.d : 1, x = p.x * k, z = p.z * k, a = Math.atan2(z, x);
    if (!first && Math.hypot(x, z) > .12) { let da = a - spoonAt.a; da -= Math.round(da / TAU) * TAU; stir(da); }
    spoonAt.a = a; spoonAt.x = x; spoonAt.z = z; idle = -9;
  }
  function stir(da) {
    da = clamp(da, -.6, .6); const was = my.mix; my.mix = Math.min(1, my.mix + Math.abs(da) / 30); U.uTwist.value -= da * .85; whirl = clamp(whirl + da * .35, -3.2, 3.2);
    clinkT += Math.abs(da); if (clinkT > 2.6) { clinkT = 0; clink(); ripple(spoonAt.x, spoonAt.z); }
    if (was < 1 && my.mix === 1) { yay(); const b = $('next'); if (b) b.disabled = false; hint(); }
  }

  /* ---------- 카메라 ---------- */
  const VIEW = [[0, .28, 1, .82, 3.5], [0, .78, 1, 1.45, 4.4], [0, 1.65, 1, 1.25, 3.5], [0, 1.75, 1, 1.3, 3.3], [0, .72, 1, 1.1, 3.8]];      // 방향 x, y, z, 바라보는 높이, 화면에 담을 크기
  const eye = new THREE.Vector3(0, 4, 12), look = new THREE.Vector3(0, 1, 0), eyeTo = new THREE.Vector3(), lookTo = new THREE.Vector3();
  function size() {
    const w = innerWidth, h = innerHeight, ph = $('panel').offsetHeight, top = 84, free = Math.max(120, h - ph - top);
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); camera.aspect = w / h; camera.setViewOffset(w, h, 0, (h - top - free) / 2 - top / 2, w, h); camera.updateProjectionMatrix();
    const v = VIEW[step], t = 2 * Math.tan(camera.fov * Math.PI / 360), d = Math.max(v[4] / (t * free / h), v[4] * 1.02 / (t * w / h)), l = Math.hypot(v[0], v[1], v[2]);
    lookTo.set(0, v[3], 0); eyeTo.set(v[0] / l * d, v[3] + v[1] / l * d, v[2] / l * d);
  }

  /* ---------- 매 프레임 ---------- */
  function frame(dt, T) {
    const k = r => calm ? 1 : 1 - Math.exp(-dt * r);
    if (noteT > 0 && (noteT -= dt) <= 0) hint();
    turn += (turnTo - turn) * k(7); cup.rotation.y = turn; if (step === 4 && !drag && !calm) turnTo += dt * .25;
    // 붓기
    jugShow += ((step === 1 ? 1 : 0) - jugShow) * k(5); const go2 = step === 1 && hold && my.fill < 1; pouring += ((go2 ? 1 : 0) - pouring) * k(9);
    const sx = .12, sy = cup.position.y + shape().H + .75; jug.position.set(sx + (1 - pouring) * .75 + (1 - jugShow) * 5, sy + (1 - pouring) * .1, 0); jug.rotation.z = pouring * 1.12; jug.visible = jugShow > .02;
    const flow = pouring > .55 && step === 1, surfY = cup.position.y + (my.fill > 0 ? level() : BOT + .1); stream.visible = flow; if (flow) { stream.position.set(sx - .02, surfY - .03, 0); stream.scale.set(1 + Math.sin(T * 40) * .06, sy - surfY + .06, 1 + Math.cos(T * 33) * .06); }
    if (flow && my.fill < 1) { const was = my.fill; my.fill = Math.min(1, my.fill + dt * .27); my.mix = Math.max(0, my.mix - dt * .1); U.uTwist.value += dt * .5; if (Math.random() < dt * 9) ripple(sx + rand(-.08, .08), rand(-.08, .08)); if (was < .6 && my.fill >= .6) { $('next').disabled = false; hint(); } if (my.fill === 1) { yay(); hint(); hold = false; } }
    pourSound(flow && my.fill < 1, my.fill);
    // 젓기
    const sOn = step === 2; spoonAt.show += ((sOn ? 1 : 0) - spoonAt.show) * k(6); idle += dt;
    if (sOn && !drag && (hold || (my.mix === 0 && idle > .6 && !calm))) { const da = dt * (hold ? 7.5 : 1.3), R = Rin(level()) * .55; spoonAt.a += da; spoonAt.x += (Math.cos(spoonAt.a) * R - spoonAt.x) * k(12); spoonAt.z += (Math.sin(spoonAt.a) * R - spoonAt.z) * k(12); if (hold) stir(da); else U.uTwist.value -= da * .3; }
    spoon.visible = spoonAt.show > .02; spoon.position.set(spoonAt.x, level() - .22 + (1 - spoonAt.show) * 3.5, spoonAt.z); spoon.rotation.set(-.12 + spoonAt.z * .22, -spoonAt.a, 0); spoon.rotation.z = -spoonAt.x * .26 - .1;
    if (sOn && $('mixBar')) { $('mixBar').style.width = my.mix * 100 + '%'; $('mixBar').parentNode.setAttribute('aria-valuenow', Math.round(my.mix * 100)); }
    // 표면
    const L = level(); liquid.visible = my.fill > .01; liquid.position.y = L; const R = Rin(L) + .015; liquid.scale.set(R, R, 1); U.uR.value = R; U.uMix.value = my.mix; U.uDip.value = Math.min(.16, Math.abs(whirl) * .05); U.uTwist.value -= whirl * dt * .5; for (const d of U.uDrops.value) d.z += dt; mound.visible = my.fill < .3;
    moveItems(dt);
    // 김, 눈, 전구
    const hot = step >= 2 || my.fill > .5 ? clamp(.25 + my.mix, 0, 1) * (my.fill > 0 ? 1 : 0) : 0;
    for (const s of steam) { const u = s.userData; u.t = (u.t + dt * .17) % 1; s.position.set(u.x + Math.sin(u.p + u.t * 5) * .22, cup.position.y + L + .25 + u.t * 2.3, u.z); s.scale.setScalar(.7 + u.t * 1.5); s.quaternion.copy(camera.quaternion); s.material.opacity = hot * .2 * Math.sin(u.t * Math.PI) * (step === 3 ? .5 : 1); }
    if (!calm) { for (let i = 0; i < snowN; i++) { let y = snowP[i * 3 + 1] - dt * (.35 + (i % 5) * .09); if (y < 1.7) y = 6.5; snowP[i * 3 + 1] = y; snowP[i * 3] += Math.sin(T * .8 + i) * dt * .12; } snowG.attributes.position.needsUpdate = true; bulbs.forEach((b, i) => { b.material.opacity = .32 + .16 * Math.sin(T * 1.6 + i * 1.9); }); }
    eye.lerp(eyeTo, k(4)); look.lerp(lookTo, k(4)); camera.position.copy(eye); camera.lookAt(look);
    renderer.render(scene, camera);
  }

  /* ============================================================
     7. 완성 카드
     ============================================================ */
  const count = () => { const c = {}; log.forEach(a => { c[a.id] = (c[a.id] || 0) + 1; }); return TOPS.filter(k => c[k.id]).map(k => [k, c[k.id]]); };
  function suggest() { const c = count().sort((a, b) => b[1] - a[1]), f = FLAVORS[my.flavor].name; return c.length ? (c[0][1] > 2 ? c[0][0].name + ' 듬뿍 ' : c[0][0].name + ' 올린 ') + f : '담백한 ' + f; }
  let cardCanvas = null;
  async function makeCard() {
    const text = my.name + suggest() + FLAVORS.map(f => f.name).join('') + TOPS.map(k => k.name).join('') + '0123456789개, ';
    try { await Promise.race([document.fonts.load('96px Jua', text), new Promise(r => setTimeout(r, 1500))]); } catch (e) {}
    if ($('card').open) return;
    const W = 1080, HP = 900, HT = 390, cam = new THREE.PerspectiveCamera(30, W / HP, .1, 80); cam.position.set(0, 6, 5.5); cam.lookAt(0, 1.0, 0); cup.rotation.y = -.35;
    const st = steam.map(s => s.quaternion.clone()); steam.forEach(s => s.quaternion.copy(cam.quaternion)); jug.visible = spoon.visible = stream.visible = false;
    renderer.setPixelRatio(1); renderer.setSize(W, HP, false); renderer.render(scene, cam);
    const name = my.name.trim() || suggest(), list = [FLAVORS[my.flavor].name, ...count().map(([k, n]) => k.name + (k.bits ? '' : ' ' + n + '개'))].join(', '), F = 'Jua,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';
    cardCanvas = paint(W, HP + HT, (x, w, h) => {
      x.drawImage(canvas, 0, 0); x.fillStyle = '#c3263f'; x.fillRect(0, HP, w, HT); x.fillStyle = '#fffaf3'; for (let i = 0; i < 18; i++) { x.beginPath(); x.arc(i * 63.5 + 1, HP, 32, 0, Math.PI); x.fill(); }      // 크림이 흘러내린 가장자리
      x.textAlign = 'center'; let s = 96; do { x.font = s + 'px ' + F; s -= 4; } while (x.measureText(name).width > w - 120 && s > 40); x.fillText(name, w / 2, HP + 165);
      x.font = '38px ' + F; x.fillStyle = '#ffdfe0'; const lines = []; let cur = ''; for (const t of list.split(', ')) { const q = cur ? cur + ', ' + t : t; if (x.measureText(q).width > w - 160 && cur) { lines.push(cur + ','); cur = t; } else cur = q; } lines.push(cur); lines.slice(0, 3).forEach((t, i) => x.fillText(t, w / 2, HP + 240 + i * 52));
    });
    steam.forEach((s, i) => s.quaternion.copy(st[i])); size(); renderer.render(scene, camera);
    $('cardImg').src = cardCanvas.toDataURL('image/jpeg', .92); $('cardImg').alt = name + ' 카드. ' + list; $('card').showModal(); yay();
  }
  // 저장: claude.ai 안에서는 저장 기능을, 그냥 HTML 파일로 열면 브라우저 내려받기를 써요
  let saver = null; const ready = ok => { $('save').hidden = !ok; $('cardSay').hidden = !!ok; };
  if (window.claude && claude.use) { ready(false); claude.use('downloads').then(d => { saver = d; ready(d); }).catch(() => ready(false)); } else ready(true);
  $('save').onclick = () => cardCanvas.toBlob(async b => { const filename = '나만의 코코아.jpg'; try { if (saver) await saver.save({filename, data: b}); else { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); } } catch (e) { $('cardSay').hidden = false; } }, 'image/jpeg', .92);
  // 만든 컵을 모양 그대로 카페로 보내요 (같은 재질끼리 묶어요)
  function snapshot() {
    cup.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(cup.matrixWorld).invert(), parts = new Map();
    const walk = o => {
      if (!o.visible || o === spoon) return;
      if (o.isMesh) {
        const m = o.material, g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
        g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
        let p = parts.get(m);
        if (!p) {
          const col = o === liquid ? U.uMilk.value.clone().lerp(U.uMixed.value, .25 + my.mix * .75) : m.color.clone();
          p = {pos: [], nor: [], uv: [], color: col.convertLinearToSRGB().getHex(), side: o === liquid ? THREE.DoubleSide : m.side, map: m.map ? m.map.image.toDataURL() : null, repeat: m.map ? [m.map.repeat.x, m.map.repeat.y] : null};
          parts.set(m, p);
        }
        for (const [k, a] of [['pos', 'position'], ['nor', 'normal'], ['uv', 'uv']]) { const src = g.attributes[a], n = g.attributes.position.count * (k === 'uv' ? 2 : 3); for (let i = 0; i < n; i++) p[k].push(src ? src.array[i] : 0); }
        g.dispose();
      }
      o.children.forEach(walk);
    };
    walk(cup);
    return [...parts.values()];
  }
  $('take').onclick = () => parent.postMessage({cocoa: {name: my.name.trim() || suggest(), parts: snapshot()}}, '*');
  $('more').onclick = () => { $('card').close(); go(3); };
  $('again').onclick = () => { $('card').close(); while (log.length) undo(); Object.assign(my, {fill: 0, mix: 0, name: ''}); U.uTwist.value = 0; whirl = 0; go(0); };

  flavor(); redoMug(); $('panel').hidden = false; go(0); eye.copy(eyeTo); look.copy(lookTo);
  addEventListener('resize', size); if (document.fonts) document.fonts.load('40px Jua', '나만의 코코아').then(size).catch(() => {});
  let last = 0; const loop = t => { const dt = Math.min(.05, Math.max(0, (t - last) / 1000)); last = t; frame(dt, t / 1000); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
}
try { if (!window.THREE) throw new Error('three.js'); start(); } catch (e) { console.error(e); $('say').textContent = ''; $('panel').hidden = true; $('fail').hidden = false; $('fail').textContent = window.THREE ? '이 기기에서는 3D 화면을 열 수 없어요. 다른 브라우저로 열어 보세요.' : '3D 도구를 불러오지 못했어요. 새로고침해 보세요.'; }
}
<\/script>
</body>
</html>

</script>
<script type="text/template" id="coffeeSrc">
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>커피 타이밍 게임</title>
<meta name="claude:search" content="커피머신을 눌러 시작하는 3D 카페 타이밍 게임. 원두 갈기, 탬핑, 추출, 우유 스팀, 얼음 넣기를 타이밍에 맞춰 해서 에스프레소, 아메리카노, 라떼, 카푸치노, 바닐라 라떼, 모카를 따뜻하게 또는 아이스로 직접 만든다. 노란 벽과 빨간 커피머신이 있는 레트로 무인카페. Barista cooking game, coffee shop timing game, three.js.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&display=swap">
<style>
/* 노란 벽 카페 하나가 배경이라 밝은/어두운 테마에서 같은 색을 써요 */
:root{color-scheme:light;--wall:#f4bb3a;--ink:#32160e;--red:#c9331f;--paper:#fffdf8;--soft:#fbe6b8;--teal:#1f7f84}
*{box-sizing:border-box;min-width:0}
html,body{height:100%}
body{margin:0;background:var(--wall);color:var(--ink);font:16px/1.4 Jua,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;word-break:keep-all;overflow:hidden}
#c{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:0}
header{position:fixed;left:50%;top:0;transform:translateX(-50%);width:max-content;max-width:100%;padding:12px 26px;pointer-events:none;text-align:center;background:var(--paper);border-radius:0 0 24px 24px}
h1{margin:0;font-size:clamp(26px,4.6vw,38px);line-height:1.05;font-weight:400;color:var(--red)}
#say{margin:4px 0 0;font-size:17px;line-height:1.3}
button{font:inherit;color:var(--ink);background:var(--soft);border:0;border-radius:16px;min-height:48px;padding:0 16px;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}
button:hover{background:#f7d88f}button:disabled{opacity:.42;cursor:default}
button:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
.main{background:var(--red);color:#fff;font-size:18px}.main:hover{background:#ad2816}
#mute{position:fixed;right:12px;top:12px;min-height:44px;font-size:15px}
#panel{position:fixed;left:50%;bottom:0;transform:translateX(-50%);width:min(620px,100%);background:var(--paper);border-radius:26px 26px 0 0;padding:16px 16px calc(14px + env(safe-area-inset-bottom,0px))}
.row{display:flex;gap:8px}.row>*{flex:1}.row+.row,.grid+.row{margin-top:10px}
.seg{background:var(--soft);border-radius:18px;padding:4px;gap:4px;margin-bottom:10px}.seg button{min-height:44px;border-radius:14px;background:none}.seg [aria-pressed=true]{background:var(--ink);color:#fff}
.seg .ice[aria-pressed=true]{background:var(--teal)}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.grid button{padding:4px 0 8px;line-height:1.15}.grid img{display:block;height:74px;margin:0 auto;pointer-events:none}
#go{width:100%;min-height:68px;font-size:23px;touch-action:none}
#go:active{transform:scale(.98)}
#gauge{position:relative;height:40px;margin:2px 0 12px;border-radius:14px;background:var(--soft);overflow:hidden}
#gauge i{position:absolute;top:0;bottom:0;display:block}
#fill{left:0;width:100%;background:#e9a93a;transform-origin:0 0;transform:scaleX(0)}
#zone{background:var(--teal)}#core{background:#7fe0d2}
#mark{left:0;width:100%;pointer-events:none}#mark::before{content:"";position:absolute;left:-5px;top:0;bottom:0;width:10px;border-radius:5px;background:var(--ink);box-shadow:0 0 0 3px var(--paper)}
#chips{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0 0 12px;padding:0;font-size:15px}
#chips li{padding:5px 11px;border-radius:12px;background:var(--soft);color:#6d4a30}
#chips .now{background:var(--ink);color:#fff}#chips .s100{background:var(--teal);color:#fff}#chips .s80{background:#bfe6df;color:var(--ink)}#chips .s50{background:#f4c95d;color:var(--ink)}#chips .s20{background:#f3a493;color:var(--ink)}
#pop{position:fixed;left:50%;top:30%;transform:translate(-50%,-50%);pointer-events:none;font-size:clamp(40px,9vw,64px);line-height:1.05;text-align:center;white-space:nowrap;color:var(--paper);-webkit-text-stroke:10px var(--ink);paint-order:stroke fill}
#pop small{display:block;font-size:.42em;-webkit-text-stroke-width:7px}
#pop.s100{color:#8ff0e0}#pop.s50{color:#ffd25e}#pop.s20{color:#ffa08c}
#pop.on{animation:pop .95s ease-out both}#pop:not(.on){visibility:hidden}
@keyframes pop{0%{transform:translate(-50%,-30%) scale(.5);opacity:0}18%{transform:translate(-50%,-55%) scale(1.12);opacity:1}30%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-70%)}}
.score{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 10px;font-size:30px;line-height:1}
.score svg{width:104px;height:34px}
.note{margin:0 0 12px;text-align:center}.note span{font-size:15px;color:#7a4a2c}
#fail{position:fixed;inset:auto 24px 45%;text-align:center;font-size:20px}
[hidden]{display:none!important}
@media (max-width:620px){header{left:0;transform:none;text-align:left;max-width:calc(100% - 108px);padding:10px 18px 10px 16px;border-radius:0 0 24px 0}h1{font-size:25px}#say{font-size:16px}#mute{right:8px;top:8px;padding:0 12px}#chips{font-size:14px;gap:5px}#chips li{padding:4px 9px}}
@media (max-height:640px){.grid img{height:46px}#go{min-height:56px}#panel{padding-top:10px}}
@media (prefers-reduced-motion:reduce){#pop.on{animation:none}#go:active{transform:none}}
</style>
</head>
<body>
<canvas id="c" aria-label="커피머신과 그라인더가 있는 3D 카페"></canvas>
<header><h1>커피 타이밍</h1><p id="say" aria-live="polite">가게 문을 여는 중이에요</p></header>
<button id="mute" aria-pressed="false">소리 끄기</button>
<div id="pop" role="status"></div>
<section id="panel" aria-label="조작" hidden></section>
<p id="fail" hidden></p>

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>
<script>
{
const $ = id => document.getElementById(id), TAU = Math.PI * 2, rand = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), one = a => a[Math.floor(Math.random() * a.length)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ============================================================
   1. 레시피와 난이도 — 여기를 바꾸면 게임이 바뀌어요
   cup: 잔 모양, 숫자: 잔을 어디까지 채우는지(0~1), air: 우유에 넣는 공기(1 조금, 2 듬뿍), syrup: 시럽이나 소스 색
   hot / ice: 만드는 순서. ice가 없으면 따뜻하게만 나와요. tip: 다 만들었을 때 알려주는 제작 포인트
   ============================================================ */
const MENU = [
  {name: '에스프레소', cup: 'demi', shot: .72, strict: .8, hot: ['warm', 'grind', 'tamp', 'shot'], tip: '작은 잔은 금방 식어서 먼저 데워 둬요. 샷은 25~30초 사이에 뽑아요.'},
  {name: '아메리카노', cup: 'mug', shot: .3, water: .86, iceWater: .62, iceShot: .86, hot: ['grind', 'tamp', 'shot', 'water'], ice: ['cube', 'water', 'grind', 'tamp', 'shot'], tip: '샷을 먼저 내리고 뜨거운 물을 부어요. 순서를 바꾸면 롱블랙이 돼요.', iceTip: '얼음물을 먼저 만들고 그 위에 갓 뽑은 샷을 올려요.'},
  {name: '카페라떼', cup: 'mug', shot: .3, milk: .84, iceMilk: .62, iceShot: .86, air: 1, foam: .06, hot: ['grind', 'tamp', 'shot', 'air', 'steam', 'milk', 'art'], ice: ['cube', 'milk', 'grind', 'tamp', 'shot'], tip: '거품이 얇고 고와야 하트가 그려져요.', iceTip: '스팀 없이 찬 우유를 쓰고, 샷을 마지막에 올려서 층을 만들어요.'},
  {name: '카푸치노', cup: 'wide', shot: .3, milk: .62, air: 2, foam: .32, hot: ['grind', 'tamp', 'shot', 'air', 'steam', 'milk', 'dust'], tip: '라떼보다 공기를 많이 넣어서 거품을 1cm쯤 두껍게 올려요.'},
  {name: '바닐라 라떼', cup: 'mug', shot: .36, milk: .84, iceMilk: .64, iceShot: .87, air: 1, foam: .06, heart: true, syrup: '#e8b94f', hot: ['syrup', 'grind', 'tamp', 'shot', 'stir', 'air', 'steam', 'milk'], ice: ['syrup', 'milk', 'stir', 'cube', 'grind', 'tamp', 'shot'], tip: '시럽을 뜨거운 샷에 먼저 녹이고 우유를 부어요.', iceTip: '시럽은 우유랑 먼저 섞어요. 안 그러면 바닥에 가라앉아요.'},
  {name: '카페모카', cup: 'mug', shot: .36, milk: .74, iceShot: .34, iceMilk: .76, air: 1, foam: .05, whip: true, syrup: '#3a180d', hot: ['sauce', 'grind', 'tamp', 'shot', 'stir', 'air', 'steam', 'milk', 'whip'], ice: ['sauce', 'grind', 'tamp', 'shot', 'stir', 'cube', 'milk', 'whip'], tip: '초코소스가 되직해서 뜨거운 샷에 먼저 녹여요.', iceTip: '얼음을 넣기 전에 소스를 뜨거운 샷에 다 녹여야 해요.'}
];
// kind: hold 누르고 있다가 떼기, swing 왔다 갔다 할 때 누르기, run 눌러서 시작하고 다시 눌러 멈추기, keep 톡톡 눌러 속도 유지하기
// zone: 맞춰야 하는 칸, rate: 빠르기, hits: 몇 번 맞추는지, low/high: 모자라거나 넘쳤을 때 하는 말, read: 진행 중에 보여줄 숫자 (v 지금 값, m 칸 가운데)
const flowed = (v, m) => Math.max(0, (v / m - .3) / .7);   // 추출 버튼을 누르고 8초쯤 지나야 커피가 나오기 시작해요
const STEP = {
  warm: {name: '잔 데우기', view: 'prep', kind: 'hold', btn: '꾹 눌러 뜨거운 물 붓기', say: '뜨거운 물을 빨간 선까지 부어 잔을 데워요', rate: .42, low: '잔이 덜 데워졌어요', high: '물이 넘칠 뻔했어요'},
  grind: {name: '갈기', view: 'grind', kind: 'hold', btn: '꾹 눌러 갈기', say: '원두 19g에서 손을 떼요', zone: [.64, .80], rate: .40, low: '원두가 모자라요', high: '너무 많이 갈았어요', read: (v, m) => (v / m * 19).toFixed(1) + 'g'},
  tamp: {name: '탬핑', view: 'tamp', kind: 'swing', btn: '지금 누르기', say: '탬퍼가 똑바로 섰을 때 눌러요', zone: [.38, .62], rate: 2.0, hits: 1, low: '기울었어요', high: '기울었어요'},
  shot: {name: '추출', view: 'shot', kind: 'run', btn: '추출 시작', btn2: '멈추기', say: '25~30초 사이, 빨간 선에서 멈춰요', zone: [.535, .705], rate: .20, low: '덜 뽑혔어요', high: '너무 오래 뽑았어요', read: (v, m) => Math.round(v / m * 27.5) + '초, ' + Math.round(flowed(v, m) * 38) + 'g'},
  syrup: {name: '시럽', view: 'prep', kind: 'swing', btn: '펌프 누르기', say: '칸 안에 올 때 눌러서 두 번 짜요', zone: [.38, .62], rate: 2.3, hits: 2, low: '박자가 빗나갔어요', high: '박자가 빗나갔어요'},
  sauce: {name: '초코소스', view: 'prep', kind: 'hold', btn: '꾹 눌러 짜기', say: '초코소스를 바닥에 깔아요. 칸 안에서 손을 떼요', zone: [.52, .72], rate: .42, low: '소스가 모자라요', high: '소스가 너무 많아요'},
  stir: {name: '젓기', view: 'prep', kind: 'keep', btn: '톡톡 눌러 젓기', say: '톡톡 눌러서 바늘을 칸 안에 유지해요', zone: [.44, .72], rate: .34, low: '속도가 들쭉날쭉해요', high: '속도가 들쭉날쭉해요'},
  cube: {name: '얼음', view: 'prep', kind: 'swing', btn: '얼음 떨어뜨리기', say: '얼음이 잔 위에 올 때 떨어뜨려요. 세 개예요', zone: [.38, .62], rate: 1.9, hits: 3, low: '빗나갔어요', high: '빗나갔어요'},
  air: {name: '공기 넣기', view: 'steam', kind: 'hold', btn: '꾹 눌러 공기 넣기', say: ['', '공기를 살짝만 넣어 고운 거품을 만들어요', '공기를 듬뿍 넣어 두꺼운 거품을 만들어요'], zones: [0, [.15, .35], [.52, .70]], rate: .27, low: '거품이 모자라요', high: '거품이 너무 많아요', read: v => '거품 ' + (v * 1.65).toFixed(1) + 'cm'},
  steam: {name: '스팀', view: 'steam', kind: 'hold', btn: '꾹 눌러 데우기', say: '60~65도에서 손을 떼요', zone: [.598, .680], rate: .20, low: '우유가 미지근해요', high: '우유가 너무 뜨거워요', read: v => Math.round(5 + v * 90) + '도'},
  water: {name: '물', view: 'prep', kind: 'hold', btn: '꾹 눌러 붓기', say: '빨간 선까지 물을 부어요', rate: .36, low: '물이 모자라요', high: '물이 너무 많아요'},
  milk: {name: '우유', view: 'prep', kind: 'hold', btn: '꾹 눌러 붓기', say: '빨간 선까지 우유를 부어요', rate: .36, low: '우유가 모자라요', high: '우유가 너무 많아요'},
  art: {name: '라떼 아트', view: 'art', kind: 'hold', btn: '꾹 눌러 하트 그리기', say: '피처를 낮춰 하트를 키우다가 칸 안에서 떼요', zone: [.55, .73], rate: .34, low: '하트가 작아요', high: '하트가 퍼졌어요'},
  dust: {name: '코코아 가루', view: 'art', kind: 'swing', btn: '지금 뿌리기', say: '통이 잔 위에 올 때 세 번 뿌려요', zone: [.36, .64], rate: 2.0, hits: 3, low: '밖에 뿌렸어요', high: '밖에 뿌렸어요'},
  whip: {name: '휘핑크림', view: 'prep', kind: 'hold', btn: '꾹 눌러 크림 올리기', say: '크림을 봉긋하게 올리고 칸 안에서 떼요', zone: [.56, .74], rate: .36, low: '크림이 모자라요', high: '크림이 넘쳐요'}
};
const COLOR = {shot: '#2f1309', crema: '#c78443', milk: '#fbf2e4', hotWater: '#5a2b14', water: '#cfe7ea', cocoa: '#6b3a22', latte: '#c8935f'};

/* ============================================================
   2. 소리
   ============================================================ */
let ac = null, mute = false, hiss = null;
const wake = () => { if (mute) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { mute = true; } };
const tone = (f0, f1, len, vol, type = 'sine', wait = 0) => { if (!ac || mute) return; const t = ac.currentTime + wait, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); };
const chime = s => (s === 100 ? [659, 880, 1175] : s === 80 ? [587, 784] : s === 50 ? [440] : [220, 175]).forEach((f, i) => tone(f, f, .28, .1, 'triangle', i * .08)), bell = () => [1320, 1056].forEach((f, i) => tone(f, f, .5, .08, 'sine', i * .16));
const noise = (vol, freq, q) => {                          // 가는 소리, 추출, 스팀, 붓는 소리를 잡음 하나로
  if (!ac) return;
  if (!hiss) { const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(); hiss = ac.createGain(); hiss.q = ac.createBiquadFilter(); hiss.q.type = 'bandpass'; hiss.gain.value = 0; s.buffer = b; s.loop = true; s.connect(hiss.q).connect(hiss).connect(ac.destination); s.start(); }
  hiss.gain.setTargetAtTime(mute ? 0 : vol, ac.currentTime, .04); if (vol) { hiss.q.frequency.setTargetAtTime(freq, ac.currentTime, .05); hiss.q.Q.value = q; }
};

/* ============================================================
   3. 모양 만들기 도구
   ============================================================ */
const lin = h => new THREE.Color(h).convertSRGBToLinear();
const paint = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const texture = c => { const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t; };
let env = null;
const std = (color, rough = .5, more = {}) => new THREE.MeshStandardMaterial({color: lin(color), roughness: rough, metalness: 0, envMap: env, envMapIntensity: .35, ...more});
const mesh = (g, m, shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = shadow; return o; };
function surf(nu, nv, f) {                                // f(u,v) → [x,y,z] 로 곡면 만들기. u 방향은 이어 붙음
  const P = [], U = [], I = [], g = new THREE.BufferGeometry();
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { P.push(...f(i / nu, j / nv)); U.push(i / nu, j / nv); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, d = a + nu + 1; I.push(a, a + 1, d, a + 1, d + 1, d); }
  g.setIndex(I); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeVertexNormals();
  const n = g.attributes.normal.array;                    // 이음매가 안 보이게 양 끝 법선을 같게
  for (let j = 0; j <= nv; j++) { const a = j * (nu + 1) * 3, b = a + nu * 3; for (let k = 0; k < 3; k++) n[a + k] = n[b + k] = (n[a + k] + n[b + k]) / 2; }
  return g;
}
const spin = (r, y, nu = 48, nv = 24) => surf(nu, nv, (u, v) => { const a = u * TAU, q = r(v, a); return [q * Math.sin(a), y(v, a), q * Math.cos(a)]; });      // 돌려 깎기
const sp = (v, k) => Math.sign(v) * Math.pow(Math.abs(v), k);
const puck = (R, h, k, star = 0, nu = 40) => spin((v, a) => R * Math.pow(Math.max(0, Math.cos((v - .5) * Math.PI)), k) * (1 + star * Math.cos(5 * a)), v => h * sp(Math.sin((v - .5) * Math.PI), k), nu, 14);   // 모서리가 둥근 납작한 덩어리
const ball = r => spin(v => r * Math.sin(v * Math.PI), v => -r * Math.cos(v * Math.PI), 20, 12);
const tube = (path, r, nv = 40, nu = 14) => surf(nu, nv, (u, v) => { const [x, y] = path(v), [x2, y2] = path(v + .001), l = Math.hypot(x2 - x, y2 - y), nx = (y2 - y) / l, ny = -(x2 - x) / l, a = -u * TAU, q = typeof r === 'function' ? r(v) : r; return [x + nx * Math.cos(a) * q, y + ny * Math.cos(a) * q, Math.sin(a) * q]; });
const bez = (...p) => t => { const s = 1 - t; return [0, 1].map(k => s * s * s * p[0][k] + 3 * s * s * t * p[1][k] + 3 * s * t * t * p[2][k] + t * t * t * p[3][k]); };
const s0 = (v, e) => Math.abs(v) < 1e-6 ? 0 : sp(v, e), rbox = (w, h, d, e = .16) => surf(56, 28, (u, v) => { const a = u * TAU, b = (v - .5) * Math.PI, c = s0(Math.cos(b), e); return [w / 2 * c * s0(Math.sin(a), e), h / 2 * s0(Math.sin(b), e), d / 2 * c * s0(Math.cos(a), e)]; });      // 모서리가 둥근 상자
const cyl = (r, h, r2 = r) => spin(v => v < .12 ? r * v / .12 : v < .88 ? r + (r2 - r) * (v - .12) / .76 : r2 * (1 - v) / .12, v => v < .12 ? 0 : v < .88 ? h * (v - .12) / .76 : h, 40, 25);
const torus = (R, r) => surf(56, 10, (u, v) => { const a = u * TAU, b = v * TAU; return [(R + r * Math.cos(b)) * Math.sin(a), r * Math.sin(b), (R + r * Math.cos(b)) * Math.cos(a)]; });

/* ============================================================
   4. 장면
   ============================================================ */
function start() {
  const canvas = $('c'), renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true});
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.setClearColor(0, 0);
  const dpr = Math.min(devicePixelRatio || 1, matchMedia('(pointer:coarse)').matches ? 1.75 : 2);
  { const t = texture(paint(256, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#fffaf0'); g.addColorStop(.5, '#f6d48a'); g.addColorStop(.56, '#6d4a35'); g.addColorStop(1, '#2b7377'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.fillRect(30, 16, 40, 34); x.fillRect(150, 10, 60, 24); })); const pm = new THREE.PMREMGenerator(renderer); env = pm.fromEquirectangular(t).texture; }
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .1, 90); scene.background = new THREE.Color('#f4bb3a');
  const lights = to => { const h = new THREE.HemisphereLight(lin('#fff8ea'), lin('#8a6a48'), .66), d = new THREE.DirectionalLight(lin('#fff3de'), .76); d.position.set(-4, 9, 7); to.add(h, d); return d; };
  const sun = lights(scene); sun.castShadow = true; sun.shadow.mapSize.set(2048, 1024); Object.assign(sun.shadow.camera, {left: -7, right: 7, top: 5, bottom: -5, near: 1, far: 26}); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  const put = (o, x, y, z, to = scene) => { o.position.set(x, y, z); to.add(o); return o; };
  const chrome = std('#dfe3e4', .22, {metalness: .85, envMapIntensity: 1}), red = std('#cc3520', .3, {envMapIntensity: .5}), cream = std('#fff3dc', .4), black = std('#2a1a16', .6), woodM = std('#8a4f2c', .6), dotTex = texture(paint(64, 64, x => { const g = x.createRadialGradient(32, 32, 2, 32, 32, 31); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }));
  const flat = (w, h, m) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), m), pic = (w, h, f) => new THREE.MeshBasicMaterial({map: texture(paint(w, h, f))});

  // 벽: 노란 페인트와 흰 타일, 커피잔 간판
  put(flat(46, 20, pic(1150, 500, (x, w, h) => { const g = x.createRadialGradient(w * .52, h * .42, 20, w * .52, h * .42, w * .46); g.addColorStop(0, '#ffd159'); g.addColorStop(1, '#eba92c'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#fff8e9'; x.fillRect(0, h * .565, w, h); x.fillStyle = '#e9d9bd'; for (let j = 0; j < 12; j++) for (let i = -1; i < 40; i++) { x.fillRect(0, h * .565 + j * 20, w, 2); x.fillRect(i * 30 + (j % 2) * 15, h * .565 + j * 20, 2, 20); } x.fillStyle = '#c9331f'; x.fillRect(0, h * .55, w, 9); })), 0, 4, -7);
  { const sign = put(flat(3.3, 3.3, new THREE.MeshBasicMaterial({transparent: true, map: texture(paint(400, 400, (x, w) => { x.fillStyle = '#c9331f'; x.beginPath(); x.arc(200, 200, 196, 0, 7); x.fill(); x.strokeStyle = '#fff3dc'; x.lineWidth = 9; x.beginPath(); x.arc(200, 200, 172, 0, 7); x.stroke(); x.fillStyle = '#fff3dc'; x.beginPath(); x.moveTo(104, 186); x.lineTo(268, 186); x.bezierCurveTo(268, 286, 236, 300, 186, 300); x.bezierCurveTo(136, 300, 104, 286, 104, 186); x.fill(); x.lineWidth = 17; x.beginPath(); x.arc(270, 224, 30, -1.4, 1.7); x.stroke(); x.lineWidth = 12; x.lineCap = 'round'; for (const a of [150, 188, 226]) { x.beginPath(); x.moveTo(a, 160); x.bezierCurveTo(a - 24, 134, a + 24, 118, a, 90); x.stroke(); } }))})), -2.9, 6.1, -6.9); sign.userData.no = 1; }
  // 선반과 원두 봉투
  { put(mesh(new THREE.BoxGeometry(4.6, .16, .8), woodM), 4.6, 5.1, -6.5); [['#1f7f84', 0], ['#c9331f', .95], ['#fff3dc', 1.9], ['#7a3f22', 2.85]].forEach(([c, i]) => { const b = put(mesh(rbox(.75, 1.15, .45, .3), std(c, .7)), 3.1 + i, 5.76, -6.5); const l = put(flat(.42, .42, pic(64, 64, x => { x.fillStyle = c; x.fillRect(0, 0, 64, 64); x.fillStyle = i === 1.9 ? '#7a3f22' : '#fff3dc'; x.beginPath(); x.ellipse(32, 32, 15, 24, .5, 0, 7); x.fill(); x.strokeStyle = c; x.lineWidth = 5; x.beginPath(); x.moveTo(24, 12); x.bezierCurveTo(44, 28, 20, 36, 40, 52); x.stroke(); })), 0, 0, .235, b); l.rotation.y = 0; }); }
  // 전등
  for (const x of [-5.4, 1, 6.6]) { const l = new THREE.Group(); l.add(mesh(spin(v => .12 + .75 * Math.pow(1 - v, 1.6), v => v * .8, 36, 14), std('#1f7f84', .35), false)); put(new THREE.Mesh(ball(.24), new THREE.MeshBasicMaterial({color: lin('#fff6d8')})), 0, -.02, 0, l); put(mesh(cyl(.03, 6), black, false), 0, .8, 0, l); const g = put(flat(3.4, 3.4, new THREE.MeshBasicMaterial({map: dotTex, transparent: true, opacity: .38, depthWrite: false, color: lin('#fff1c2')})), 0, -.1, .3, l); g.renderOrder = 1; put(l, x, 7.2, -4.6); }
  // 카운터
  const top = mesh(new THREE.PlaneGeometry(46, 16), std('#ffffff', .4, {envMapIntensity: .2, map: texture(paint(1472, 512, (x, w, h) => { x.fillStyle = '#2b8f93'; x.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { x.fillStyle = ['#3aa3a4', '#237d82', '#8fd0c8', '#f0c56a'][i % 9 === 0 ? 3 : i % 3]; x.beginPath(); x.ellipse(Math.random() * w, Math.random() * h, rand(1.5, 5), rand(1, 3.4), rand(0, 3), 0, 7); x.fill(); } }))})); top.rotation.x = -Math.PI / 2; put(top, 0, 0, 5.8);
  put(mesh(new THREE.BoxGeometry(46, .3, .16), cream), 0, -.13, -2.28); put(mesh(new THREE.BoxGeometry(46, 4, .1), std('#f7e3bb', .8)), 0, -2.2, -2.2);

  /* ---------- 커피머신 (블렌더 모델로 바꿀 곳. 움직이는 pf, needle, tamper는 따로 두기) ---------- */
  const machine = new THREE.Group(); put(machine, 0, 0, -.55);
  put(mesh(rbox(3.7, .46, 2.5), red), 0, .24, .1, machine); put(mesh(rbox(3.5, 2.9, 1.15), red), 0, 1.75, -.5, machine); put(mesh(rbox(3.8, 1.05, 2.3), red), 0, 3.45, 0, machine); put(mesh(rbox(3.1, 1.9, .3, .2), chrome), 0, 1.75, .0, machine);
  put(mesh(rbox(3.3, .5, .1, .25), cream), 0, 3.45, 1.13, machine); put(mesh(new THREE.BoxGeometry(2.5, .04, 1.3), black, false), 0, .47, .62, machine); for (let i = 0; i < 11; i++) put(mesh(new THREE.BoxGeometry(.09, .05, 1.25), chrome, false), -1.15 + i * .23, .49, .62, machine);
  put(mesh(cyl(.46, .3, .5), chrome), 0, 2.7, .95, machine);
  for (const z of [-.95, .85]) put(mesh(new THREE.BoxGeometry(3.4, .05, .05), chrome), 0, 4.2, z, machine); for (const x of [-1.7, 1.7]) for (const z of [-.95, .85]) put(mesh(cyl(.03, .3), chrome), x, 3.92, z, machine);
  for (let i = 0; i < 5; i++) { const c = new THREE.Group(); c.add(mesh(spin(v => .2 + .1 * v, v => v * .42, 28, 6), i % 2 ? cream : std('#8fd0c8', .35)), mesh(spin(v => .28 * (1 - v), () => .4, 24, 1), black, false)); put(c, -1.2 + i * .6, 3.97, -.1 + (i % 2) * .3, machine); }
  const dial = new THREE.Group(); put(dial, -.95, 3.45, 1.19, machine); { const d = mesh(cyl(.31, .07), chrome); d.rotation.x = Math.PI / 2; d.position.z = -.03; dial.add(d); put(new THREE.Mesh(new THREE.RingGeometry(.001, .26, 40, 1), new THREE.MeshBasicMaterial({color: lin('#fffdf8')})), 0, 0, .045, dial); for (let i = 0; i <= 8; i++) { const a = 2.2 - i * .55, t = put(flat(.022, .07, new THREE.MeshBasicMaterial({color: lin(i > 6 ? '#c9331f' : '#32160e')})), Math.sin(-a) * .21, Math.cos(a) * .21, .05, dial); t.rotation.z = a; } }
  const needle = new THREE.Group(); put(needle, 0, 0, .06, dial); put(flat(.03, .2, new THREE.MeshBasicMaterial({color: lin('#c9331f')})), 0, .08, 0, needle);
  const lamp = new THREE.MeshBasicMaterial({color: lin('#ffe08a')}); [[.35, lamp], [.75, new THREE.MeshBasicMaterial({color: lin('#1f7f84')})], [1.15, new THREE.MeshBasicMaterial({color: lin('#32160e')})]].forEach(([x, m]) => { const r = mesh(cyl(.15, .06), chrome, false); r.rotation.x = Math.PI / 2; put(r, x, 3.45, 1.16, machine); put(new THREE.Mesh(ball(.105), m), x, 3.45, 1.22, machine).scale.z = .5; });
  // 스팀봉
  const WAND = [2.15, .5]; put(mesh(cyl(.1, .3), chrome), 1.86, 3.05, .75, machine); { const w = mesh(tube(bez([0, 0], [.5, .1], [.34, -.8], [.3, -2.0]), .045, 30, 10), chrome); put(w, WAND[0] - .3, 3.12, WAND[1] + .55, machine); }

  // 그라인더
  const GR = [-3.3, 0]; { const g = new THREE.Group(); put(g, GR[0], 0, GR[1]); put(mesh(rbox(1.4, .24, 2.2), black), 0, .12, .35, g); put(mesh(rbox(1.15, 2.3, 1.15), cream), 0, 1.25, -.1, g); put(mesh(rbox(1.2, .2, 1.2), red), 0, 2.45, -.1, g); put(mesh(cyl(.2, .34, .26), black), 0, 1.62, .68, g); put(mesh(rbox(.5, .3, .6, .3), black), 0, 1.98, .5, g); put(mesh(rbox(.7, .08, .5, .3), chrome), 0, .92, .72, g);
    const beans = put(mesh(spin(v => v < .85 ? .3 + .42 * v / .85 : .72 * (1 - v) / .15, v => v < .85 ? v * .78 : .66 + .04 * Math.sin(v * 60), 30, 24), std('#4a2413', .55)), 0, 2.58, -.1, g); beans.castShadow = false; for (let i = 0; i < 34; i++) { const a = i * 2.4, q = Math.sqrt(i / 34) * .62, b = mesh(ball(.085), std(i % 2 ? '#5b2d18' : '#6d3a20', .4), false); b.scale.set(1, .6, .7); b.rotation.set(rand(-.4, .4), rand(0, 3), rand(-.4, .4)); put(b, Math.sin(a) * q, 3.27 + rand(0, .06), -.1 + Math.cos(a) * q, g); } }

  // 유리: 가장자리만 진하게 보이는 셰이더
  const glassMat = (tint = '#ffffff', base = .1) => new THREE.ShaderMaterial({transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: {uT: {value: lin(tint)}, uB: {value: base}},
    vertexShader: 'varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = mat3(modelMatrix) * normal; vV = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform vec3 uT; uniform float uB; varying vec3 vN, vV; void main(){ vec3 n = normalize(vN), v = normalize(vV); if (dot(n, v) < 0.) n = -n; float f = pow(1. - abs(dot(n, v)), 2.2), s = pow(max(dot(n, normalize(normalize(vec3(-4., 9., 7.)) + v)), 0.), 60.), w = smoothstep(.72, .80, dot(n, normalize(vec3(-.75, .1, .62)))) * (1. - smoothstep(.86, .90, dot(n, normalize(vec3(-.75, .1, .62))))); gl_FragColor = vec4(uT * (.82 + .25 * f), clamp(uB + f * .62 + s * .8 + w * .35, 0., .95));
      #include <encodings_fragment>
    }`});
  const glass = glassMat(), iceMat = glassMat('#eefaff', .34); { const h = put(new THREE.Mesh(spin(v => .32 + .48 * v, v => v * .95, 36, 8), glass), GR[0], 2.55, GR[1] - .1); h.renderOrder = 6; put(mesh(cyl(.84, .1), black), GR[0], 3.5, GR[1] - .1); }

  /* ---------- 포터필터, 탬퍼, 가루 ---------- */
  const pf = new THREE.Group(); { pf.add(mesh(spin(v => v < .7 ? .36 + .05 * v : .39 - .04 * (v - .7) / .3, v => v < .7 ? -.26 + .26 * v / .7 : -.02 * (v - .7), 40, 12), chrome), mesh(spin(v => .37 * (1 - v), () => -.2, 30, 1), std('#5a3a2c', .7), false), mesh(torus(.39, .035), chrome)); const h = mesh(tube(t => [t * 1.35, -.14 + Math.sin(t * 2.6) * -.05], t => .055 + .055 * clamp((t - .3) * 5, 0, 1), 30, 14), black); h.rotation.y = -Math.PI / 2; h.position.z = .36; pf.add(h); const cap = mesh(ball(.115), red); put(cap, 0, -.17, 1.72, pf); put(mesh(cyl(.1, .16), chrome), 0, -.4, 0, pf); for (const s of [-1, 1]) { const t = mesh(tube(bez([0, 0], [s * .13, 0], [s * .15, -.05], [s * .15, -.17]), .045, 10, 10), chrome); put(t, 0, -.36, 0, pf); } }
  scene.add(pf);
  const mound = mesh(spin(v => .35 * (1 - Math.pow(v, 1.7)), (v, a) => .42 * v + .012 * Math.sin(a * 9 + v * 14) * (1 - v), 40, 14), std('#5b2f1a', .95)); put(mound, 0, -.16, 0, pf);
  const cake = mesh(cyl(.35, .1), std('#4b2413', .85)); put(cake, 0, -.16, 0, pf); cake.visible = false;
  const dust = mesh(cyl(.11, 1, .06), std('#5b2f1a', .95), false); scene.add(dust);
  put(mesh(rbox(1.5, .42, 1.3, .2), woodM), -2.35, .21, 2.3); put(mesh(torus(.43, .05), black), -2.35, .44, 2.3);
  const tamper = new THREE.Group(); tamper.add(mesh(cyl(.345, .14), chrome), mesh(spin(v => .09 + .13 * Math.pow(Math.sin(Math.pow(v, 1.6) * Math.PI), 1) + (v < .1 ? .1 * (1 - v * 10) : 0), v => .12 + v * .85, 30, 24), red)); scene.add(tamper);

  /* ---------- 잔과 커피 ---------- */
  const B = .08, T = .035, CUPS = {demi: {H: .5, r: t => .24 + .07 * t, handle: .2}, mug: {H: .95, r: t => .42 + .06 * t, handle: .36}, wide: {H: .82, r: t => .36 + .24 * Math.pow(t, .6), handle: .3}, tall: {H: 1.38, r: t => .36 + .1 * t}};
  const hash = `float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }`;
  function makeCup(type) {
    const k = CUPS[type], g = new THREE.Group(), rin = y => k.r(clamp((y - B) / k.H, 0, 1.1)), full = B + k.H * 1.1;
    const add = (geo, order = 6) => { const m = new THREE.Mesh(geo, glass); m.renderOrder = order; g.add(m); return m; };
    add(spin(v => rin(v * full) + T, v => v * full, 48, 10)); add(torus(rin(full) + T * .6, .022)); add(spin(v => (rin(0) + T) * (1 - v), () => B * .8, 40, 2));
    if (k.handle) add(tube(bez([rin(full * .8) + T, full * .8], [rin(full) + T + k.handle * 1.5, full * .92], [rin(full) + T + k.handle * 1.4, full * .2], [rin(full * .22) + T, full * .22]), .045 + k.handle * .06, 30, 12));
    const sha = mesh(spin(v => (rin(0) + T) * Math.sin(v * Math.PI), v => .02 + .03 * v, 30, 6), std('#eaf3f2', .3)); g.add(sha);
    const N = 7, U = {uL: {value: Array.from({length: N}, () => new THREE.Vector3(9, 1, 0))}, uC: {value: Array.from({length: N}, () => new THREE.Vector3())}, uLevel: {value: 0}, uSoft: {value: .05}, uMid: {value: lin(COLOR.latte)}, uMidA: {value: 0}}, D = {uTop: {value: lin(COLOR.crema)}, uArtC: {value: lin(COLOR.milk)}, uArt: {value: 0}, uMess: {value: 0}, uArtS: {value: 1}, uT: {value: 0}, uDust: {value: 0}};
    const body = new THREE.Mesh(spin(v => Math.max(.001, rin(B + v * k.H * 1.08) - .004), v => B + v * k.H * 1.08, 48, 26), new THREE.ShaderMaterial({transparent: true, uniforms: U,
      vertexShader: 'varying float vY; varying vec3 vN; void main(){ vY = position.y; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform vec3 uL[${N}], uC[${N}]; uniform vec3 uMid; uniform float uLevel, uSoft, uMidA; varying float vY; varying vec3 vN; void main(){ if (vY > uLevel) discard; vec3 c = uC[0]; float a = uL[0].y; for (int i = 1; i < ${N}; i++) { float e = min(uSoft, uL[i].z), q = smoothstep(uL[i-1].x - e, uL[i-1].x + e, vY); c = mix(mix(c, uC[i], q), uMid, uMidA * 3.2 * q * (1. - q)); a = mix(a, uL[i].y, q); } vec3 n = normalize(vN); float d = dot(n, normalize(vec3(-.6, .35, .75))); gl_FragColor = vec4(c * (.80 + .30 * d) + .05 * smoothstep(.93, .99, d), a);
        #include <encodings_fragment>
      }`})); body.renderOrder = 3; g.add(body);
    const disc = new THREE.Mesh(new THREE.RingGeometry(.001, 1, 56, 4), new THREE.ShaderMaterial({uniforms: D, transparent: true,
      vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform vec3 uTop, uArtC; uniform float uArt, uArtS, uMess, uT, uDust; varying vec2 vP; ${hash} void main(){ float r = length(vP), v = n(vP * 4. + uT * .15); vec3 c = uTop * (.88 + .24 * v); c = mix(c, uTop * 1.35 + .03, smoothstep(.86, .97, r));
          vec2 p = (vP + uMess * .55 * (vec2(n(vP * 3. + 5.), n(vP * 3. + 11.)) - .5)) * 1.75 / max(uArtS, .05) + vec2(0., .05); float q = p.x * p.x + p.y * p.y - 1.; float heart = q * q * q - p.x * p.x * p.y * p.y * p.y; float in1 = 1. - smoothstep(-.02, .03, heart); p *= 1.55; q = p.x * p.x + p.y * p.y - 1.; heart = q * q * q - p.x * p.x * p.y * p.y * p.y; float line = (1. - smoothstep(.0, .5, abs(heart))) * .35;
          c = mix(c, uArtC, uArt * (in1 - line * in1 * (1. - uMess))); float dz = (1. - smoothstep(.62, .92, r)) * uDust; c = mix(c, vec3(.15, .05, .02), dz * (.62 * smoothstep(.34, .72, n(vP * 7. + 2.)) + .55 * step(.78, h(floor(vP * 34.))))); gl_FragColor = vec4(c, 1.);
          #include <encodings_fragment>
        }`})); disc.rotation.x = -Math.PI / 2; disc.renderOrder = 4; g.add(disc);
    const ring = new THREE.Mesh(torus(1, .02), new THREE.MeshBasicMaterial({color: lin('#e0301a')})); ring.renderOrder = 7; ring.visible = false; g.add(ring);
    const c = {g, k, type, layers: [], ice: [], blend: 0, foam: 0, D, ring, y: f => B + f * k.H, rin, level: () => c.layers.reduce((s, l) => s + l.a, 0) + c.foam,
      line(f) { ring.visible = f > 0; if (f > 0) { const y = c.y(f), r = rin(y) + T + .006; ring.position.y = y; ring.scale.set(r, 1, r); } },
      draw(t = 0) {
        const L = c.level(); let W = 0; const avg = [0, 0, 0]; for (const l of c.layers) { const w = l.a * (l.w || 1); W += w; l.c.forEach((v, i) => { avg[i] += v * w; }); }
        const mixed = c.layers.some(l => l.milk) && c.layers.some(l => l.shot && l.a > .02), lat = lin(COLOR.latte); if (mixed) [lat.r, lat.g, lat.b].forEach((v, q) => { avg[q] = (avg[q] / W * .2 + v * .8) * W; }); U.uMidA.value = mixed ? .9 * (1 - c.blend) : 0; let y = 0, i = 0;
        for (const l of c.layers) { if (i > N - 2) break; y += l.a; U.uC.value[i].set(...l.c.map((v, q) => v + (avg[q] / W - v) * c.blend)); U.uL.value[i].set(c.y(y), 1 - (1 - l.o) * (1 - c.blend * .6), Math.min(.22, l.a * k.H * .5)); i++; }
        if (c.foam > 0) { const m = lin(COLOR.milk); U.uC.value[i].set(m.r, m.g, m.b); U.uL.value[i].set(9, 1, .012); i++; } const e = Math.max(0, i - 1); for (let j = i; j < N; j++) { U.uC.value[j].copy(U.uC.value[e]); U.uL.value[j].copy(U.uL.value[e]); U.uL.value[j].x = 9; }
        body.visible = disc.visible = L > .004; const yl = c.y(L), r = rin(yl) - .003; U.uLevel.value = yl; U.uSoft.value = .03 + c.blend * .3 + (type === 'tall' ? .09 : .02); disc.position.y = yl; disc.scale.set(r, r, 1); D.uT.value = t;
        c.ice.forEach((o, j) => { const n = c.ice.length, goal = Math.max(o.rest, yl + .04 - (n - 1 - j) * .37); if (o.land) o.m.position.y += (goal - o.m.position.y) * .2; });
      }};
    c.draw(); return c;
  }
  const layer = (hex, o = 1, w = 1) => { const q = lin(hex); return {c: [q.r, q.g, q.b], a: 0, o, w}; };
  const setTop = (c, hex) => c.D.uTop.value.copy(lin(hex));
  const cubeG = rbox(.36, .36, .36, .3), strawG = cyl(.045, 2.0), whipG = spin((v, a) => .46 * Math.pow(Math.cos(v * Math.PI / 2), .62) * (1 + .13 * Math.cos(6 * a + v * 9)) * (v < .06 ? .75 + v * 4 : 1), v => .56 * Math.pow(v, 1.15), 60, 26);
  const slot = i => [[-.05, B + .2, .04], [.06, B + .57, -.03], [-.03, B + .94, .02]][i];
  const newCube = () => { const m = new THREE.Mesh(cubeG, iceMat); m.renderOrder = 1; return m; };
  const addWhip = c => { const w = mesh(whipG, std('#fff6e6', .55)), r = c.rin(c.y(c.level())); w.userData.s = [r * 1.9, .9, r * 1.9]; w.scale.set(...w.userData.s); w.renderOrder = 5; put(w, 0, c.y(c.level()) - .03, 0, c.g); return w; };
  const addDrizzle = (c, w) => { const kx = w.scale.x / 1.9, ky = w.scale.y / .9, d = mesh(surf(12, 60, (u, v) => { const a = v * TAU * 2.6, q = kx * .82 * (1 - v * .86), y = (.1 + v * .4) * ky; return [Math.sin(a) * q + Math.sin(u * TAU) * .022, y + Math.cos(u * TAU) * .022 + .01, Math.cos(a) * q]; }), std('#3a180d', .3), false); d.material.side = THREE.DoubleSide; put(d, 0, w.position.y, 0, c.g); };
  function finish(c, rec, ice, mess) {                     // 마지막 장식: 초코 드리즐, 작은 하트, 빨대
    if (c.whip) addDrizzle(c, c.whip); if (!ice && rec.heart) { c.D.uArt.value = 1; c.D.uArtS.value = .8; c.D.uMess.value = mess; }
    if (ice) { const s = mesh(strawG, red); s.rotation.z = -.16; s.renderOrder = 2; put(s, -.02, B + .02, -.12, c.g); }
  }
  const tag = (l, k) => { l[k] = true; return l; }, pourMilk = ice => tag(layer(COLOR.milk, 1, ice ? 1 : .75), 'milk'), pourWater = ice => tag(ice ? layer(COLOR.water, .5) : layer(COLOR.hotWater, .97), 'water'), pourShot = () => tag(layer(COLOR.shot, .97, 1.2), 'shot');
  const goalOf = (rec, ice, id) => id === 'warm' ? .8 : id === 'shot' ? (ice ? rec.iceShot : rec.shot) : id === 'water' ? (ice ? rec.iceWater : rec.water) : id === 'milk' ? (ice ? rec.iceMilk : rec.milk) : 0;
  const newLayer = (rec, ice, id) => id === 'shot' ? pourShot() : id === 'milk' ? pourMilk(ice) : id === 'water' ? pourWater(ice) : id === 'warm' ? layer(COLOR.water, .5) : id === 'sauce' ? layer(rec.syrup) : null;
  const has = (c, k) => c.layers.some(l => l[k]);
  function look1(c, rec, ice, id) {                        // 지금 붓는 것에 따라 윗면 색
    setTop(c, id === 'shot' ? (has(c, 'milk') ? '#8a5530' : has(c, 'water') ? '#4a2110' : COLOR.crema) : id === 'milk' ? (ice ? (has(c, 'shot') ? '#f1e2cd' : COLOR.milk) : COLOR.latte) : id === 'water' ? (ice ? '#dff0f1' : '#6b3416') : id === 'warm' ? '#dff0f1' : id === 'stir' ? (has(c, 'milk') ? '#f4e2b4' : rec.whip ? '#3f1d10' : '#57290f') : rec.syrup);
  }
  function merge(c) {                                      // 저어서 한 덩어리로
    let W = 0; const q = [0, 0, 0], a = c.level(); for (const l of c.layers) { const w = l.a * (l.shot ? 1.6 : 1); W += w; l.c.forEach((v, i) => { q[i] += v * w; }); }
    const m = {c: q.map(v => v / W), a, o: 1, w: 1}; for (const k of ['milk', 'shot']) if (has(c, k)) m[k] = true; c.layers = [m]; c.blend = 0;
  }
  function readyDrink(rec, ice) {                          // 메뉴판 그림용 완성품: 레시피 순서대로 쌓기
    const c = makeCup(ice ? 'tall' : rec.cup);
    for (const id of ice ? rec.ice : rec.hot) {
      if (id === 'syrup' || id === 'sauce') { const l = layer(rec.syrup); l.a = .09; c.layers.push(l); look1(c, rec, ice, id); }
      else if (id === 'cube') for (let i = 0; i < 3; i++) { const m = newCube(), p = slot(i); put(m, ...p, c.g); m.rotation.set(i, i * 2, .4); c.ice.push({m, rest: p[1], land: true}); }
      else if (id === 'stir') { merge(c); look1(c, rec, ice, id); }
      else if (id === 'shot' || id === 'milk' || id === 'water') { const l = newLayer(rec, ice, id); l.a = goalOf(rec, ice, id) - c.level(); c.layers.push(l); look1(c, rec, ice, id); c.blend = ice ? .14 : c.layers.length > 1 && id !== 'shot' ? .85 : 0; if (id === 'milk' && !ice) { c.foam = rec.foam; if (rec.air === 2) setTop(c, COLOR.milk); } }
      else if (id === 'art') { c.D.uArt.value = 1; } else if (id === 'dust') c.D.uDust.value = .9; else if (id === 'whip') c.whip = addWhip(c);
    }
    finish(c, rec, ice, 0); for (let i = 0; i < 40; i++) c.draw(); return c;
  }

  /* ---------- 주전자 두 개, 시럽 병, 줄기 ---------- */
  const jug = color => { const g = new THREE.Group(), i = new THREE.Group(), bow = (v, a) => (.50 + .18 * Math.sin(v * 2.6)) + .24 * Math.pow(v, 6) * Math.exp(-Math.pow(Math.atan2(Math.sin(a + Math.PI / 2), Math.cos(a + Math.PI / 2)), 2) * 7); const inn = std('#e9ecec', .4, {side: THREE.DoubleSide}), liq = mesh(spin(v => .64 * v, () => .82, 36, 2), std('#fffaf2', .3, {side: THREE.DoubleSide}), false); i.add(mesh(spin(bow, v => v * 1.1), color), mesh(spin((v, a) => bow(v, a) - .035, v => .02 + v * 1.07), inn), mesh(tube(bez([.62, .92], [1.3, 1.05], [1.25, .2], [.62, .28]), .065), color), liq); i.position.set(.76, -1.08, 0); g.add(i); g.scale.setScalar(.74); g.liq = liq; scene.add(g); return g; };
  const milkJug = jug(chrome), kettle = jug(std('#fff3dc', .3, {envMapIntensity: .5})); kettle.liq.material.color.copy(lin('#d9eef0'));
  const stream = mesh(cyl(.045, 1, .06), std('#ffffff', .3), false), shotS = [-1, 1].map(() => mesh(cyl(.02, 1, .034), std('#5b2a12', .3), false)); scene.add(stream, ...shotS);
  const bottle = new THREE.Group(), pump = new THREE.Group(), syr = std('#e8b94f', .25); { bottle.add(mesh(spin(v => v < .08 ? .36 * v / .08 : v < .7 ? .36 : .36 - .24 * Math.sin((v - .7) / .3 * Math.PI / 2), v => v < .08 ? 0 : 1.35 * (v - .08) / .92, 36, 26), syr), mesh(cyl(.14, .16), black)); bottle.children[1].position.y = 1.33; const lab = mesh(spin(() => .366, v => .35 + v * .42, 36, 1), cream, false); bottle.add(lab, pump); pump.add(mesh(cyl(.035, .5), chrome), mesh(tube(t => [-t * .72, .5 - t * t * .1], .05, 16, 10), black)); pump.position.y = 1.4; scene.add(bottle); }
  const squirt = mesh(ball(.07), syr, false); scene.add(squirt);
  // 초코소스 통, 휘핑기, 코코아 통, 긴 숟가락
  const tool = () => { const g = new THREE.Group(); scene.add(g); return g; }, sauceB = tool(), whipper = tool(), shaker = tool(), barSpoon = tool();
  sauceB.add(mesh(spin(v => v < .3 ? .035 + .06 * v / .3 : v < .42 ? .1 + .17 * (v - .3) / .12 : v < .94 ? .27 : .27 * (1 - v) / .06, v => 1.25 * v, 32, 30), std('#4a2012', .35)), put(mesh(spin(() => .276, v => .68 + v * .36, 32, 1), cream, false), 0, 0, 0, sauceB));
  whipper.add(mesh(spin(v => v < .22 ? .03 + .05 * v / .22 : v < .34 ? .1 : v < .9 ? .1 + .17 * Math.min(1, (v - .34) / .1) : .27 * (1 - v) / .1, v => 1.5 * v, 32, 34), chrome), put(mesh(cyl(.13, .2), red), 0, .33, 0, whipper)); whipper.rotation.z = -.22;
  { const c = mesh(cyl(.19, .42), chrome), l = mesh(cyl(.2, .1), red); c.position.y = .1; shaker.add(c, l); }
  barSpoon.add(mesh(tube(t => [0, .1 + 2.0 * t], .024, 6, 10), chrome)); { const b = mesh(ball(1), chrome); b.scale.set(.1, .13, .04); barSpoon.add(b); }
  const puffB = flat(.7, .7, new THREE.MeshBasicMaterial({map: dotTex, transparent: true, opacity: 0, depthWrite: false, color: lin(COLOR.cocoa)})); puffB.renderOrder = 8; scene.add(puffB);
  const tongs = new THREE.Group(); for (const s of [-1, 1]) { const t = mesh(tube(bez([s * .2, -.12], [s * .26, .3], [s * .14, .8], [s * .05, 1.7]), .032, 24, 8), chrome); tongs.add(t); } const held = newCube(); tongs.add(held); scene.add(tongs);
  const loose = [], puffs = []; for (let i = 0; i < 12; i++) { const m = flat(1, 1, new THREE.MeshBasicMaterial({map: dotTex, transparent: true, opacity: 0, depthWrite: false})); m.userData = {t: i / 12, p: rand(0, 6), x: rand(-.2, .2)}; m.renderOrder = 8; scene.add(m); puffs.push(m); }

  // 완성한 커피를 올려두는 나무 쟁반과 화분
  put(mesh(puck(1.05, .05, .2, 0, 64), woodM), 4.5, .05, -1.35);
  { const g = new THREE.Group(), leaf = ['#3f8f4f', '#55a55f', '#2f7a45'].map(c => std(c, .7)); g.add(mesh(spin(v => v < .9 ? .3 + .1 * v : .39 * (1 - v) / .1, v => Math.min(1, v / .9) * .55, 32, 20), std('#c9331f', .5)), mesh(spin(v => .37 * (1 - v), () => .5, 24, 1), std('#4b2413', .9), false)); for (let i = 0; i < 13; i++) { const a = i * 2.4, up = 1 - (i % 4) * .2, l = mesh(ball(.3), leaf[i % 3]), q = new THREE.Group(); l.scale.set(.42, 1.35, .13); l.position.y = .42; q.add(l); q.position.y = .52; q.rotation.set(0, a, 0); l.rotation.x = .95 - up * .75; l.position.z = .34 - up * .22; g.add(q); } put(g, 6.1, 0, -1.7); g.scale.setScalar(1.15); }

  /* ============================================================
     5. 게임 진행
     ============================================================ */
  const SPOT = {prep: [3.3, 0, 1.4], tray: [0, .52, .40], serve: [4.5, .1, -1.35], side: [4.5, 0, -.5], away: [9, 0, 1.4]};
  const VIEW = {intro: [.3, 2.15, -.4, -.06, .20, 1, 6.6], grind: [GR[0], 1.35, .7, .22, .50, 1, 3.2], tamp: [-2.35, 1.05, 2.3, .08, .50, 1, 2.6], shot: [0, 1.72, .4, .14, .16, 1, 3.0], prep: [3.3, 1.32, 1.2, 0, .24, 1, 3.5], steam: [WAND[0] - .05, 1.2, .5, .25, .42, 1, 2.9], art: [3.3, .95, 1.4, 0, 1.15, 1, 2.3], cheers: [4.5, .72, -1.35, -.06, .48, 1, 2.6]};
  let screen = 'intro', view = 'intro', wantIce = false, rec = MENU[0], ice = false, seq = [], at = 0, marks = [], cup = null, S = null, combo = 0, after = null, afterT = 0, score = 0, airK = 1;
  const later = (t, f) => { afterT = t; after = f; };
  const say = t => { if ($('say').textContent !== t) $('say').textContent = t; };
  const full = (r, i) => (i ? '아이스 ' : '') + r.name;
  const thumb = (() => { const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(28, 1, .1, 30); lights(s); return (o, y, r) => { s.add(o); const d = r / Math.tan(14 * Math.PI / 180); c.position.set(0, y + d * .42, d * .9); c.lookAt(0, y, 0); renderer.setPixelRatio(1); renderer.setSize(170, 170, false); renderer.render(s, c); s.remove(o); return canvas.toDataURL(); }; })();
  const pics = {}; MENU.forEach((m, i) => { for (const q of [false, true]) if (q ? m.ice : m.hot) { const c = readyDrink(m, q); c.g.position.x = q ? 0 : -.1; pics[i + (q ? 'i' : 'h')] = thumb(c.g, q ? .82 : m.whip ? .72 : c.y(.5), q ? 1.0 : m.cup === 'demi' ? .62 : .84); } });

  function newDrink(r, i) {
    rec = r; ice = i; seq = i ? r.ice : r.hot; at = 0; marks = []; combo = 0; if (cup) scene.remove(cup.g); loose.splice(0).forEach(o => scene.remove(o.m)); cup = makeCup(i ? 'tall' : r.cup); cup.g.position.set(...SPOT.away); scene.add(cup.g); cup.to = SPOT.away; mound.scale.setScalar(.001); mound.visible = true; cake.visible = false; if (r.syrup) syr.color.copy(lin(r.syrup)); milkJug.liq.position.y = 0; airK = 1;
  }
  function begin() {
    const id = seq[at], d = STEP[id], L0 = cup.level(), goal = goalOf(rec, ice, id);
    S = {id, d, v: 0, t: rand(0, 6), wait: .55, held: false, on: false, done: false, hit: 0, got: [], L0, goal, speed: d.rate, press: 0, prog: 0, good: 0, say: id === 'air' ? d.say[rec.air] : d.say};
    const w = (id === 'shot' && rec.strict || 1), g = (goal - L0) / (1.04 - L0), z = d.zone || (d.zones ? d.zones[rec.air] : [g - .085, g + .085]), half = (z[1] - z[0]) / 2 * w; S.mid = (z[0] + z[1]) / 2; S.zone = [S.mid - half, S.mid + half]; if (d.kind === 'swing') S.v = .5 + .5 * Math.sin(S.t);
    view = d.view; screen = 'play'; cup.line(goal); cup.to = id === 'shot' ? SPOT.tray : view === 'steam' || view === 'grind' || view === 'tamp' ? SPOT.side : SPOT.prep;
    S.lay = newLayer(rec, ice, id); if (S.lay) cup.layers.push(S.lay); if (id === 'cube') held.visible = true; if (id === 'whip') { cup.whip = addWhip(cup); cup.whip.visible = false; } draw();
  }
  const KEEP = 3;                                          // 젓기를 유지하는 시간(초)
  const filled = v => S.id === 'shot' ? Math.min((S.goal - S.L0) * flowed(v, S.mid), 1.05 - S.L0) : S.id === 'sauce' ? v * .15 : v * (1.04 - S.L0);
  const VERDICT = {100: '퍼펙트!', 80: '좋아요', 50: '아쉬워요', 20: '앗!'};
  const judge = v => { const [a, b] = S.zone, q = Math.abs(v - (a + b) / 2) / ((b - a) / 2); return q < .42 ? 100 : q <= 1 ? 80 : q <= 2.1 ? 50 : 20; };
  function pop(s, more) { const p = $('pop'); p.className = ''; p.innerHTML = VERDICT[s] + (more ? `<small>${more}</small>` : ''); void p.offsetWidth; p.className = 'on s' + s; clearTimeout(pop.t); pop.t = setTimeout(() => { p.className = ''; }, 950); chime(s); }
  function settle(v, given) {                              // 한 번 맞춘 결과
    const s = given || judge(v), why = s < 80 ? (v < S.zone[0] ? S.d.low : S.d.high) : ''; combo = s === 100 ? combo + 1 : 0; S.got.push(s); S.hit++; pop(s, why || (combo > 1 ? combo + '번 연속' : ''));
    if (S.hit < (S.d.hits || 1)) { S.wait = .55; return; }
    S.done = true; S.held = false; if (S.id === 'art') cup.D.uMess.value = {100: 0, 80: .22, 50: .6, 20: 1}[s]; if (S.id === 'air') airK = clamp(v / S.mid, .35, 1.4); const avg = S.got.reduce((a, b) => a + b, 0) / S.got.length; marks.push(avg); S.avg = avg; draw(); later(S.id === 'cube' ? 1.2 : .95, next);
  }
  function next() {
    const id = S.id; cup.line(0); if (id === 'milk' && !ice) { cup.foam = Math.min(rec.foam * airK, 1.05 - cup.level()); if (rec.air === 2) setTop(cup, COLOR.milk); } if (id === 'warm') cup.drain = true; S = null;
    if (++at < seq.length) return begin();
    score = Math.round(marks.reduce((a, b) => a + b, 0) / marks.length); finish(cup, rec, ice, clamp((92 - score) / 45, 0, 1)); cup.to = SPOT.serve; view = 'cheers'; screen = 'result'; bell(); draw();
  }
  function press() {
    wake(); if (screen !== 'play' || !S || S.done || S.wait > 0) return;
    if (S.d.kind === 'hold') S.held = true;
    else if (S.d.kind === 'keep') { S.on = true; S.v = Math.min(1, S.v + .16); tone(rand(1700, 2300), 1300, .05, .04, 'triangle'); }
    else if (S.d.kind === 'run') { if (!S.on) { S.on = true; tone(180, 120, .1, .2); $('go').textContent = S.d.btn2; } else if (S.v > .06) { S.on = false; settle(S.v); } }
    else {
      S.press = 1; if (S.id === 'tamp') { tone(140, 60, .18, .35); cake.visible = true; mound.visible = false; cake.rotation.z = (S.v - .5) * .5; }
      if (S.id === 'syrup') { tone(300, 180, .12, .15); S.drip = .001; }
      if (S.id === 'cube') { const x = (S.v - .5) * 2.3, m = newCube(), inn = Math.abs(x) < cup.rin(9) * .72 && cup.ice.length < 3; held.visible = false; m.rotation.set(rand(0, 1), rand(0, 1), rand(0, 1)); if (inn) { const s = slot(cup.ice.length); put(m, x * .4 + s[0], tongs.position.y, s[2], cup.g); cup.ice.push({m, rest: s[1], land: false, vy: 0}); } else { put(m, cup.g.position.x + x, tongs.position.y, cup.g.position.z); loose.push({m, vy: 0, vx: Math.sign(x) * rand(.3, .9), vz: rand(.2, .7)}); } }
      if (S.id === 'dust') { const x = (S.v - .5) * 2.1, c = cup.g.position; tone(2600, 1500, .07, .06, 'triangle'); S.puff = 1; puffB.position.set(c.x + x, shaker.position.y - .2, c.z + .1); if (Math.abs(x) < cup.rin(9)) cup.D.uDust.value += .3; else { const m = flat(.6, .6, new THREE.MeshBasicMaterial({map: dotTex, transparent: true, depthWrite: false, color: lin(COLOR.cocoa)})); m.rotation.x = -Math.PI / 2; put(m, c.x + x, .012, c.z); loose.push({m, vy: 0, vx: 0, vz: 0}); } }
      settle(S.v);
    }
  }
  const release = () => { if (S && S.held && !S.done) { S.held = false; if (S.v > .12) settle(S.v); } };

  /* ============================================================
     6. 화면
     ============================================================ */
  const stars = s => { const n = s >= 90 ? 3 : s >= 70 ? 2 : s >= 45 ? 1 : 0, p = 'M17 3l4.2 8.9 9.8 1.2-7.200 6.700 1.900 9.700L17 24.700 8.300 29.500l1.900-9.700L3 13.100l9.800-1.200z'; return `<svg viewBox="0 0 104 34" role="img" aria-label="별 ${n}개">${[0, 1, 2].map(i => `<path transform="translate(${i * 35})" d="${p}" fill="${i < n ? '#f0a51e' : '#eadfc8'}"/>`).join('')}</svg>`; };
  const chips = () => `<ol id="chips">${seq.map((k, i) => `<li class="${i < marks.length ? 's' + (marks[i] >= 95 ? 100 : marks[i] >= 75 ? 80 : marks[i] >= 45 ? 50 : 20) : i === at ? 'now' : ''}">${STEP[k].name}${i < marks.length && screen === 'result' ? ' ' + Math.round(marks[i]) : ''}</li>`).join('')}</ol>`;
  function draw() {
    $('say').setAttribute('aria-live', screen === 'play' ? 'off' : 'polite');
    const P = $('panel'); let focus = 0;
    if (screen === 'intro') { say('커피머신을 눌러 시작해요'); P.innerHTML = '<div class="row"><button id="open" class="main" style="min-height:60px;font-size:21px">시작하기</button></div>'; }
    if (screen === 'menu') { say('만들 커피를 골라요'); P.innerHTML = `<div class="row seg"><button data-ice="0" aria-pressed="${!wantIce}">따뜻하게</button><button data-ice="1" class="ice" aria-pressed="${wantIce}">아이스</button></div><div class="grid">${MENU.map((m, i) => `<button data-menu="${i}" ${wantIce && !m.ice ? 'disabled' : ''}><img src="${pics[i + (wantIce && m.ice ? 'i' : 'h')]}" alt="">${m.name}</button>`).join('')}</div>`; }
    if (screen === 'play') { say(S.say); const z = S.zone, c = (z[0] + z[1]) / 2, h = (z[1] - z[0]) * .21; P.innerHTML = `${chips()}<div id="gauge"><i id="fill" style="transform:scaleX(${S.d.kind === 'keep' ? S.prog / KEEP : S.v})" ${S.d.kind === 'swing' ? 'hidden' : ''}></i><i id="zone" style="left:${z[0] * 100}%;width:${(z[1] - z[0]) * 100}%"></i><i id="core" style="left:${(c - h) * 100}%;width:${h * 200}%"></i><i id="mark" style="transform:translateX(${S.v * 100}%)"></i></div><button id="go" class="main" ${S.done ? 'disabled' : ''}>${S.on ? S.d.btn2 : S.d.btn}</button>`; focus = !S.done; }
    if (screen === 'result') { say(full(rec, ice) + ' 완성!'); const word = score >= 95 ? '완벽한 한 잔이에요!' : score >= 80 ? '맛있게 됐어요' : score >= 60 ? '나쁘지 않아요. 마실 만해요' : '음… 다시 한번 해볼까요?'; P.innerHTML = `<p class="score">${stars(score)}${score}점</p><p class="note">${word}<br><span>${ice ? rec.iceTip : rec.tip}</span></p>${chips()}<div class="row"><button id="quit">메뉴로</button><button id="take" class="main">들고 가기</button><button id="retry">다시 만들기</button></div>`; focus = 1; }
  }
  const menu = () => { screen = 'menu'; view = 'intro'; S = null; after = null; if (cup) cup.to = SPOT.away; draw(); };
  $('panel').addEventListener('click', e => { if (e.target.closest('#take')) parent.postMessage({coffee: {menu: MENU.indexOf(rec), name: full(rec, ice), ice: ice, score: score}}, '*'); });
  $('panel').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.id === 'go') return; wake(); tone(660, 880, .1, .07, 'triangle');
    if (b.dataset.ice) { wantIce = b.dataset.ice === '1'; draw(); $('panel').querySelector(`[data-ice="${+wantIce}"]`).focus({preventScroll: true}); }
    else if (b.dataset.menu) { newDrink(MENU[+b.dataset.menu], wantIce && !!MENU[+b.dataset.menu].ice); begin(); }
    else if (b.id === 'open' || b.id === 'quit') menu();
    else if (b.id === 'retry') { newDrink(rec, ice); begin(); }
  });
  $('panel').addEventListener('pointerdown', e => { if (e.target.id === 'go') { e.target.setPointerCapture(e.pointerId); press(); } });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) $('panel').addEventListener(t, release);
  $('panel').addEventListener('contextmenu', e => e.preventDefault());
  const typing = e => (e.key === ' ' || e.key === 'Enter') && screen === 'play';
  addEventListener('keydown', e => { if (typing(e) && e.target.id !== 'mute') { e.preventDefault(); if (!e.repeat) press(); } }); addEventListener('keyup', e => { if (typing(e)) release(); }); addEventListener('blur', release);
  const showMute = () => { $('mute').textContent = mute ? '소리 켜기' : '소리 끄기'; $('mute').setAttribute('aria-pressed', mute); };
  try { mute = !!parent.dkMute; } catch (e) {} showMute();   // 코코아와 같은 소리 설정
  $('mute').onclick = () => { mute = !mute; try { parent.dkMute = mute; } catch (e) {} showMute(); wake(); };
  // 커피머신을 누르면 시작, 게임 중에는 화면 아무 데나 눌러도 버튼과 같음
  const ray = new THREE.Raycaster(), hitMachine = e => { ray.setFromCamera({x: e.clientX / innerWidth * 2 - 1, y: 1 - e.clientY / innerHeight * 2}, camera); const o = ray.ray.origin, d = ray.ray.direction, t = (.4 - o.z) / d.z, x = o.x + d.x * t, y = o.y + d.y * t; return Math.abs(x) < 2.1 && y > 0 && y < 4.5; };
  canvas.addEventListener('pointerdown', e => { wake(); if (screen === 'intro') { if (hitMachine(e)) menu(); } else if (screen === 'play') { canvas.setPointerCapture(e.pointerId); press(); } });
  for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, release);
  canvas.addEventListener('pointermove', e => { canvas.style.cursor = screen === 'play' || (screen === 'intro' && hitMachine(e)) ? 'pointer' : 'default'; });

  /* ---------- 카메라 ---------- */
  const eye = new THREE.Vector3(), look = new THREE.Vector3(), eyeTo = new THREE.Vector3(), lookTo = new THREE.Vector3(), v3 = new THREE.Vector3();
  function size() {
    const w = innerWidth, h = innerHeight, ph = $('panel').offsetHeight, topH = 80, free = Math.max(120, h - ph - topH), v = [...VIEW[view]]; if (view === 'cheers' && cup) { v[1] = .1 + cup.k.H * .62; v[6] = 1.35 + cup.k.H * 1.35; }      // 잔 크기에 맞춰 가까이
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); camera.aspect = w / h; camera.setViewOffset(w, h, 0, h / 2 - topH - free / 2, w, h); camera.updateProjectionMatrix();
    const t = 2 * Math.tan(camera.fov * Math.PI / 360), k = view === 'intro' && w < 620 ? .74 : 1, d = Math.max(v[6] * (view === 'intro' ? .8 : 1) / (t * free / h), v[6] * k / (t * w / h)), l = Math.hypot(v[3], v[4], v[5]); lookTo.set(k < 1 ? 0 : v[0], v[1], v[2]); eyeTo.set(lookTo.x + v[3] / l * d, v[1] + v[4] / l * d, v[2] + v[5] / l * d);
  }

  /* ---------- 매 프레임 ---------- */
  const go3 = (o, x, y, z, k) => { o.position.x += (x - o.position.x) * k; o.position.y += (y - o.position.y) * k; o.position.z += (z - o.position.z) * k; };
  let pourA = 0;
  function frame(dt, now) {
    const k = r => calm ? 1 : 1 - Math.exp(-dt * r); if (after && (afterT -= dt) <= 0) { const f = after; after = null; f(); }
    const id = S ? S.id : '', busy = S && !S.done; let flow = false, snd = [0, 400, 1];
    if (busy && S.wait > 0) S.wait -= dt; if (S) S.pour = id === 'milk' || id === 'water' || id === 'warm' || id === 'art';
    if (busy) {
      const d = S.d; S.press = Math.max(0, S.press - dt * 3);
      if (d.kind === 'swing' && S.wait <= 0) { S.t += dt * S.speed * (1 + S.hit * .14); S.v = .5 + .5 * Math.sin(S.t); if (id === 'cube' && !held.visible) held.visible = true; }
      if ((d.kind === 'hold' && S.held) || S.on) {
        flow = !S.pour || pourA > .75; if (flow && d.kind !== 'keep') S.v += dt * S.speed * (id === 'shot' ? .75 + S.v * .9 : 1);
        if (S.lay) { S.lay.a = filled(S.v); if (id !== 'warm' && id !== 'sauce' && cup.layers.length > 1 && !(id === 'shot' && !ice)) cup.blend += ((ice ? .14 : .85) - cup.blend) * k(2.2); look1(cup, rec, ice, id); }
        if (id === 'art') { cup.D.uArt.value = 1; cup.D.uArtS.value = Math.min(1.35, S.v / S.mid); } if (id === 'air') milkJug.liq.position.y = S.v * .2;
        if (d.kind === 'keep') { S.v = Math.max(0, S.v - dt * S.speed); S.prog += dt; if (S.v >= S.zone[0] && S.v <= S.zone[1]) S.good += dt; cup.blend += (.95 - cup.blend) * k(1.6); if (S.prog >= KEEP) { const q = S.good / KEEP; S.on = false; merge(cup); look1(cup, rec, ice, id); settle(S.v, q > .72 ? 100 : q > .5 ? 80 : q > .25 ? 50 : 20); } }
        if (S.v >= 1) { S.v = 1; S.on = false; settle(1); }
      }
      const g = $('mark'); if (g) { g.style.transform = `translateX(${S.v * 100}%)`; $('fill').style.transform = `scaleX(${d.kind === 'keep' ? S.prog / KEEP : S.v})`; }
      if (d.read && S.v > 0 && (S.held || S.on)) say(d.read(S.v, S.mid));
    } else if (S) S.press = Math.max(0, S.press - dt * 3);
    const run = busy && flow;
    // 포터필터와 가루
    const inM = !S || (id !== 'grind' && id !== 'tamp'); if (inM) go3(pf, 0, 2.70, .40, k(6)); else if (id === 'grind') go3(pf, GR[0], 1.28, GR[1] + .68, k(8)); else go3(pf, -2.35, .72, 2.3, k(8)); if (inM && S && S.id !== 'shot' && view === 'prep') pf.position.set(0, 2.70, .40);
    dust.visible = run && id === 'grind'; if (id === 'grind') { const g = Math.max(.02, S.v * 1.25); mound.scale.set(.55 + Math.min(.5, S.v * .6), g, .55 + Math.min(.5, S.v * .6)); if (dust.visible) { dust.position.set(pf.position.x + rand(-.01, .01), 1.2 + S.v * .3, pf.position.z); dust.scale.set(rand(.8, 1.1), .5, rand(.8, 1.1)); snd = [.2, 260, 1.4]; } }
    // 탬퍼
    tamper.visible = view === 'tamp'; if (tamper.visible) { const p = S && S.id === 'tamp' ? S : null, sw = p ? p.v - .5 : 0, dn = p ? (p.done ? 1 : p.press) : 0; tamper.position.set(-2.35 + sw * .5 * (1 - dn), .74 + (1 - dn) * .62, 2.3); tamper.rotation.z = -sw * 1.1 * (dn ? .45 : 1); }
    // 추출
    const shot = run && id === 'shot' && flowed(S.v, S.mid) > 0; shotS.forEach((s, i) => { s.visible = shot; if (shot) { const y0 = cup.g.position.y + cup.y(cup.level()), y1 = pf.position.y - .52; s.position.set(pf.position.x + (i ? .15 : -.15) * (cup.type === 'demi' ? .75 : 1), y0, pf.position.z); s.scale.set(1 + Math.sin(now * 30 + i) * .12, Math.max(.01, y1 - y0), 1); } }); if (run && id === 'shot') snd = shot ? [.07, 1500, .7] : [.05, 180, 2]; needle.rotation.z += ((run && id === 'shot' ? -.9 + Math.sin(now * 14) * .05 : 2.0) - needle.rotation.z) * k(5); lamp.color.copy(lin(shot || (screen === 'intro' && Math.sin(now * 4) > 0) ? '#ff5a36' : '#ffe08a'));
    // 잔
    if (cup) { if (cup.drain) { cup.layers.forEach(l => { l.a = Math.max(0, l.a - dt * 1.6); }); if (cup.level() < .005) { cup.layers = []; cup.drain = false; } } const c = cup.g.position, to = cup.to, far = Math.hypot(to[0] - c.x, to[2] - c.z); go3(cup.g, to[0], to[1] + Math.min(.5, far * .4), to[2], k(6)); if (cup.ring.visible) cup.ring.scale.y = 1 + .5 * Math.sin(now * 7);
      cup.ice.forEach(o => { if (!o.land) { o.vy -= 15 * dt; o.m.position.y += o.vy * dt; if (o.m.position.y <= o.rest) { o.m.position.y = o.rest; o.land = true; tone(rand(2100, 2700), 1500, .08, .06, 'triangle'); tone(900, 500, .05, .06); } } }); cup.draw(now); }
    for (const o of loose) { const p = o.m.position; if (o.vx || p.y > .19) { o.vy -= 15 * dt; p.x += o.vx * dt; p.z += o.vz * dt; p.y += o.vy * dt; if (p.y < .19) { p.y = .19; if (o.vy < -1) tone(1300, 700, .06, .07, 'triangle'); o.vy *= -.35; o.vx *= .6; o.vz *= .6; if (Math.abs(o.vy) < .5) o.vx = o.vy = 0; } } }
    // 집게와 얼음
    tongs.visible = id === 'cube' && S.hit < 3; if (id === 'cube') tongs.position.set(cup.g.position.x + (S.v - .5) * 2.3, cup.g.position.y + B + cup.k.H + .75, cup.g.position.z);
    // 시럽
    bottle.visible = id === 'syrup'; squirt.visible = false; if (bottle.visible) { const c = cup.g.position; bottle.position.set(c.x + .74, Math.max(0, cup.k.H + B - 1.0), c.z); pump.position.y = 1.4 - S.press * .2 + (S.press ? 0 : (S.v - .5) * .06); if (S.drip) { S.drip += dt * 3.2; if (S.drip < 1) { squirt.visible = true; squirt.position.set(c.x, bottle.position.y + 1.72 - S.drip * S.drip * 1.6, c.z); squirt.scale.set(1, 1.6, 1); } else { S.drip = 0; const l = cup.layers[0] || cup.layers[cup.layers.push(layer(rec.syrup)) - 1]; l.a += .04; setTop(cup, rec.syrup); } } }
    // 우유, 물 붓기
    const j = id === 'milk' || id === 'art' ? milkJug : id === 'water' || id === 'warm' ? kettle : null, tilt = j && busy && S.held ? 1 : 0; pourA += (tilt - pourA) * k(tilt ? 10 : 7);
    for (const o of [milkJug, kettle]) { if (o === j) { const c = cup.g.position, ty = c.y + (id === 'art' ? cup.y(cup.level()) + .34 : B + cup.k.H + .5); if (!o.visible) { o.visible = true; o.position.set(c.x + 3, ty + .3, c.z); } go3(o, c.x + .06 + (1 - pourA) * .5, ty + (1 - pourA) * .1, c.z, k(9)); o.rotation.z = pourA * 1.1; } else if (o === milkJug && view === 'steam') { o.visible = true; o.rotation.z = 0; const ty = id === 'air' ? 1.12 - S.v * .06 : 1.24, w = run ? Math.sin(now * 34) * .008 : 0; go3(o, WAND[0] - .56 + w, ty, WAND[1], k(9)); } else o.visible = false; }
    stream.visible = !!(run && j); if (stream.visible) { const c = cup.g.position, y0 = c.y + cup.y(cup.level()) - .02; stream.material.color.copy(lin(id === 'milk' || id === 'art' ? COLOR.milk : ice ? COLOR.water : '#e3eeee')); stream.position.set(c.x + .03, y0, c.z); stream.scale.set(1 + Math.sin(now * 38) * .1, Math.max(.01, j.position.y - y0), 1); snd = [.1, 500 + S.v * 900, 2.2]; }
    // 소스, 젓기, 휘핑, 코코아 가루
    sauceB.visible = id === 'sauce'; if (sauceB.visible) { const c = cup.g.position, y = B + cup.k.H + .3; sauceB.position.set(c.x + (run ? Math.sin(now * 7) * .1 : 0), y, c.z + (run ? Math.cos(now * 7) * .08 : 0)); const q = run ? .8 : 1; sauceB.scale.set(q, 1, 1 / q); if (run) { const y0 = cup.y(cup.level()) - .01; stream.visible = true; stream.material.color.copy(lin(rec.syrup)); stream.position.set(sauceB.position.x, y0, sauceB.position.z); stream.scale.set(.75, y - y0 + .02, .75); snd = [.05, 320, 4]; } }
    barSpoon.visible = id === 'stir' && !S.done; if (barSpoon.visible) { S.a = (S.a || 0) + dt * (S.on ? 2 + S.v * 14 : .8); const c = cup.g.position, q = cup.rin(B) * .5; barSpoon.position.set(c.x + Math.cos(S.a) * q, B + .12, c.z + Math.sin(S.a) * q); barSpoon.rotation.set(Math.sin(S.a) * -.1 - .06, -S.a, -Math.cos(S.a) * -.1); cup.D.uT.value += dt; }
    whipper.visible = id === 'whip' && !S.done; if (id === 'whip') { const w = cup.whip, q = S.v / S.mid; w.visible = S.v > .02; w.scale.set(...w.userData.s.map((v, i) => v * (i === 1 ? .15 + .85 * q : Math.min(1.12, .45 + .55 * q)))); whipper.position.set(cup.g.position.x + (run ? Math.sin(now * 9) * .06 : 0), w.position.y + .56 * w.scale.y + .06, cup.g.position.z); if (run) snd = [.13, 2300, .8]; }
    shaker.visible = id === 'dust' && S.hit < 3; if (id === 'dust') { shaker.position.set(cup.g.position.x + (S.v - .5) * 2.1, B + cup.k.H + .62 - S.press * .12, cup.g.position.z); shaker.rotation.z = (S.v - .5) * .4; }
    if (S && S.puff > 0) { S.puff -= dt * 2.2; puffB.position.y -= dt * 1.1; puffB.scale.setScalar(1.3 - S.puff * .5); puffB.quaternion.copy(camera.quaternion); puffB.material.opacity = Math.max(0, S.puff) * .8; } else puffB.material.opacity = 0;
    if (run && id === 'steam') snd = [.12, 900 + S.v * 2600, 1.1]; if (run && id === 'air') snd = [.10 + .06 * Math.sin(now * 38), 3600, .9]; noise(...snd);
    // 김
    let px = 0, py = 0, pz = 0, amt = 0, sp2 = 1; if (view === 'steam') { px = WAND[0]; py = 1.2; pz = WAND[1]; amt = S && run ? .35 + S.v * .8 : .06; sp2 = 1.8; } else if (cup && !ice && cup.level() > .1 && (screen === 'result' || S && S.pour || id === 'shot' || id === 'stir' || id === 'dust')) { const c = cup.g.position; px = c.x; py = c.y + cup.y(cup.level()); pz = c.z; amt = .5; }
    for (const s of puffs) { const u = s.userData; u.t += dt * .3 * sp2; if (u.t >= 1) u.t -= 1; s.position.set(px + u.x + Math.sin(u.p + u.t * 4) * .12, py + u.t * 1.2, pz); s.scale.setScalar(.35 + u.t * .9); s.quaternion.copy(camera.quaternion); s.material.opacity = amt * .34 * Math.sin(u.t * Math.PI); s.visible = amt > 0; }
    eye.lerp(eyeTo, k(4.5)); look.lerp(lookTo, k(4.5)); camera.position.copy(eye); camera.lookAt(look); renderer.render(scene, camera);
  }

  $('panel').hidden = false; draw(); eye.copy(eyeTo); look.copy(lookTo); addEventListener('resize', size); if (document.fonts) document.fonts.load('40px Jua', '커피 타이밍').then(size).catch(() => {});
  let last = 0; const loop = t => { const dt = Math.min(.05, Math.max(0, (t - last) / 1000)); last = t; frame(dt, t / 1000); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
}
try { if (!window.THREE) throw new Error('three.js'); start(); } catch (e) { console.error(e); $('say').textContent = ''; $('panel').hidden = true; $('fail').hidden = false; $('fail').textContent = window.THREE ? '이 기기에서는 3D 화면을 열 수 없어요. 다른 브라우저로 열어 보세요.' : '3D 도구를 불러오지 못했어요. 새로고침해 보세요.'; }
}
<\/script>
</body>
</html>

</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js"></script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;600&family=Nanum+Pen+Script&display=swap">
<script>
// ===== 병풍 책자 (책자 내용은 아래 PAGES만 바꾸면 돼요) =====
window.BOOKLET = (function(){
/* ============================================================
   1. 책자 내용 — 여기만 바꾸면 돼요
   앞면 4장(1~4) 다음에 뒷면 4장(5~8). 뒤집었을 때 왼쪽부터 5, 6, 7, 8로 보여요.
   img: '그림주소.webp' 를 넣으면 그 그림이, 없으면 art(임시 그림)가 나와요. artist는 없으면 빼면 돼요.
   ============================================================ */
const PAGES = [
  {cover: true, art: 'snow', title: '겨울 그림 모음'},
  {art: 'candle', title: '창가의 촛불', artist: '도토리', text: '정전된 밤, 초 하나를 켜고 창밖을 봤다. 눈은 소리 없이 쌓이고 방 안에는 작은 불빛만 흔들렸다.'},
  {art: 'snowman', title: '빨간 목도리', artist: '모래', text: '골목 끝에 누가 만들어 둔 눈사람. 추워 보여서 목도리를 둘러 주고 왔다.'},
  {art: 'sea', title: '겨울 바다', text: '사람이 없는 바다는 생각보다 시끄럽다. 해가 넘어가기 직전의 색을 기억해 두었다가 그렸다.'},
  {art: 'camellia', title: '동백', artist: '여름', text: '다른 꽃이 모두 진 뒤에 혼자 피는 꽃. 눈 위에 떨어진 뒤에도 한참 동안 붉다.'},
  {art: 'mandarin', title: '귤 한 바구니', artist: '도토리', text: '이불 속에서 까먹다 보면 어느새 빈 바구니. 손끝이 노래지는 계절이다.'},
  {art: 'street', title: '집으로 가는 길', text: '창문마다 켜진 불빛을 세면서 걷는다. 하나, 둘, 셋. 네 번째가 우리 집이다.'},
  {art: 'moon', title: '늦은 산책', artist: '모래', text: '달이 밝아서 손전등을 껐다. 발밑의 눈이 달빛을 받아 길을 알려 주었다.'}
];
const W = 1, H = 1.05;                       // 한 면의 가로·세로 비율
const FONT = '"IBM Plex Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif', PEN = '"Nanum Pen Script",' + FONT;

/* ============================================================
   2. 임시 그림 (진짜 그림이 오면 지워도 돼요)
   ============================================================ */
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const grad = (x, y0, y1, ...c) => { const g = x.createLinearGradient(0, y0, 0, y1); c.forEach((k, i) => g.addColorStop(i / (c.length - 1), k)); return g; };
const box = (x, c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
const dot = (x, c, a, b, r, ry) => { x.fillStyle = c; x.beginPath(); x.ellipse(a, b, r, ry || r, 0, 0, 7); x.fill(); };
const hill = (x, c, w, h, y, amp, ph) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 40; i++) x.lineTo(w * i / 40, y + Math.sin(i / 40 * 5 + ph) * amp + Math.sin(i / 40 * 11 + ph * 2) * amp * .3); x.lineTo(w, h); x.fill(); };
const pine = (x, c, c2, a, b, s) => { box(x, '#3a2620', a - s * .05, b - s * .1, s * .1, s * .14); for (let i = 0; i < 4; i++) { const t = b - s * (.1 + i * .24), q = s * (.36 - i * .07); x.fillStyle = c; x.beginPath(); x.moveTo(a, t - s * .42); x.quadraticCurveTo(a + q * .4, t - s * .1, a + q, t); x.quadraticCurveTo(a, t + s * .06, a - q, t); x.quadraticCurveTo(a - q * .4, t - s * .1, a, t - s * .42); x.fill(); x.fillStyle = c2; x.beginPath(); x.moveTo(a, t - s * .42); x.quadraticCurveTo(a - q * .4, t - s * .1, a - q, t); x.quadraticCurveTo(a - q * .3, t - s * .02, a - q * .1, t - s * .12); x.fill(); } };
const flakes = (x, w, h, n, s, c = '#fff') => { const r = rnd(s); for (let i = 0; i < n; i++) { x.globalAlpha = .45 + r() * .55; dot(x, c, r() * w, r() * h, w * (.002 + r() * .006)); } x.globalAlpha = 1; };
const glow = (x, a, b, r, c) => { const g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, c); g.addColorStop(1, c.slice(0, 7) + '00'); x.fillStyle = g; x.fillRect(a - r, b - r, r * 2, r * 2); };
const ART = {
  snow(x, w, h) { box(x, grad(x, 0, h, '#0f2347', '#2b5486', '#8db4cf'), 0, 0, w, h); glow(x, w * .72, h * .2, w * .4, '#fff3cfaa'); dot(x, '#fff6dc', w * .72, h * .2, w * .1); hill(x, '#5f88ad', w, h, h * .6, h * .05, 1); hill(x, '#a9c6da', w, h, h * .7, h * .04, 3); const r = rnd(5); for (let i = 0; i < 9; i++) pine(x, '#17394a', '#dcebf2', w * (.04 + i * .118), h * (.78 + r() * .05), h * (.16 + r() * .12)); hill(x, '#eef5f8', w, h, h * .83, h * .025, 2); pine(x, '#0f2c3c', '#ffffff', w * .16, h * .97, h * .42); flakes(x, w, h, 150, 9); },
  candle(x, w, h) { box(x, '#2a1a2b', 0, 0, w, h); box(x, grad(x, h * .08, h * .72, '#16294d', '#3c5f8f'), w * .12, h * .07, w * .76, h * .66); hill2(x, w, h); box(x, '#6b3b32', w * .08, h * .72, w * .84, h * .05); box(x, '#4d2a27', w * .475, h * .05, w * .05, h * .68); box(x, '#4d2a27', w * .1, h * .37, w * .8, h * .035); x.strokeStyle = '#5d332d'; x.lineWidth = w * .05; x.strokeRect(w * .1, h * .05, w * .8, h * .69); glow(x, w * .34, h * .5, w * .62, '#ffb35c99'); box(x, '#f3e3c4', w * .29, h * .56, w * .1, h * .17); box(x, '#d9b98c', w * .36, h * .56, w * .03, h * .17); dot(x, '#b88450', w * .34, h * .74, w * .13, h * .018); x.fillStyle = '#ffd877'; x.beginPath(); x.moveTo(w * .34, h * .43); x.quadraticCurveTo(w * .4, h * .52, w * .34, h * .56); x.quadraticCurveTo(w * .28, h * .52, w * .34, h * .43); x.fill(); dot(x, '#fff7dc', w * .34, h * .53, w * .014, h * .022); box(x, grad(x, h * .77, h, '#7d4337', '#3d1f22'), 0, h * .77, w, h * .23); },
  snowman(x, w, h) { box(x, grad(x, 0, h * .8, '#f0b59b', '#f7dcc6'), 0, 0, w, h); hill(x, '#e8c6b8', w, h, h * .58, h * .03, 2); hill(x, '#fdf8f3', w, h, h * .74, h * .02, 4); dot(x, '#e5d5d2', w * .56, h * .885, w * .34, h * .03); for (const [y, r] of [[.75, .27], [.47, .19]]) { dot(x, '#ffffff', w * .5, h * y, w * r); x.save(); x.beginPath(); x.arc(w * .5, h * y, w * r, 0, 7); x.clip(); dot(x, '#dfe3ee', w * .72, h * (y + .06), w * r); dot(x, '#ffffff', w * .43, h * (y - .02), w * r); x.restore(); } dot(x, '#2b2230', w * .43, h * .44, w * .017); dot(x, '#2b2230', w * .56, h * .44, w * .017); x.fillStyle = '#e9802f'; x.beginPath(); x.moveTo(w * .49, h * .465); x.lineTo(w * .7, h * .49); x.lineTo(w * .49, h * .5); x.fill(); x.fillStyle = '#c23327'; x.beginPath(); x.moveTo(w * .31, h * .555); x.quadraticCurveTo(w * .5, h * .64, w * .69, h * .555); x.lineTo(w * .7, h * .61); x.quadraticCurveTo(w * .5, h * .7, w * .3, h * .61); x.fill(); x.fillStyle = '#9d251d'; x.beginPath(); x.moveTo(w * .6, h * .63); x.lineTo(w * .71, h * .61); x.lineTo(w * .77, h * .83); x.lineTo(w * .65, h * .84); x.fill(); x.strokeStyle = '#5b3a2c'; x.lineWidth = w * .016; x.lineCap = 'round'; x.beginPath(); x.moveTo(w * .26, h * .7); x.lineTo(w * .07, h * .58); x.moveTo(w * .13, h * .62); x.lineTo(w * .1, h * .53); x.moveTo(w * .76, h * .69); x.lineTo(w * .94, h * .6); x.stroke(); flakes(x, w, h, 80, 21); },
  sea(x, w, h) { box(x, grad(x, 0, h * .5, '#38406b', '#c96f63', '#f6c078'), 0, 0, w, h * .5); glow(x, w * .5, h * .46, w * .5, '#ffe2a0bb'); dot(x, '#fff0c4', w * .5, h * .47, w * .11); box(x, grad(x, h * .48, h, '#a5626a', '#2c3b63', '#17254a'), 0, h * .48, w, h * .52); const r = rnd(3); for (let i = 0; i < 46; i++) { const y = h * (.5 + Math.pow(i / 46, 1.4) * .42), q = w * (.03 + i / 46 * .2) * (.4 + r()); x.globalAlpha = .85 - i / 80; box(x, '#ffd896', w * .5 - q / 2 + (r() - .5) * w * .12, y, q, h * .005); } x.globalAlpha = 1; for (let k = 0; k < 3; k++) { x.fillStyle = ['#24365f', '#e8eef2', '#b98f79'][k]; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 30; i++) x.lineTo(w * i / 30, h * (.84 + k * .035) + Math.sin(i * .55 + k) * h * .014); x.lineTo(w, h); x.fill(); } },
  camellia(x, w, h) { box(x, grad(x, 0, h, '#dfe7ea', '#f7f7f4'), 0, 0, w, h); x.strokeStyle = '#4a342b'; x.lineCap = 'round'; x.lineWidth = w * .03; x.beginPath(); x.moveTo(w * 1.02, h * .16); x.quadraticCurveTo(w * .6, h * .22, w * .34, h * .5); x.moveTo(w * .7, h * .24); x.quadraticCurveTo(w * .62, h * .5, w * .7, h * .66); x.stroke(); const leaf = (a, b, s, t) => { x.save(); x.translate(a, b); x.rotate(t); x.fillStyle = '#1f5a40'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(s * .5, -s * .42, s, 0); x.quadraticCurveTo(s * .5, s * .42, 0, 0); x.fill(); x.fillStyle = '#2f7a57'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(s * .5, -s * .42, s, 0); x.fill(); x.restore(); }; [[.52, .3, .24, -1.9], [.45, .37, .26, 2.8], [.62, .46, .22, .4], [.7, .6, .24, .9], [.68, .55, .24, 2.6], [.82, .2, .22, -1.2], [.86, .19, .2, .9], [.36, .48, .22, 1.9]].forEach(q => leaf(w * q[0], h * q[1], w * q[2], q[3])); const flower = (a, b, s) => { for (let i = 0; i < 6; i++) { const t = i * 1.047 + .3; dot(x, i % 2 ? '#b3202a' : '#cc2f35', a + Math.cos(t) * s * .5, b + Math.sin(t) * s * .5, s * .52); } dot(x, '#8f1720', a, b, s * .42); dot(x, '#f2c14e', a, b, s * .26); for (let i = 0; i < 10; i++) dot(x, '#fff0b8', a + Math.cos(i * .63) * s * .18, b + Math.sin(i * .63) * s * .18, s * .04); }; flower(w * .3, h * .52, w * .19); flower(w * .68, h * .7, w * .15); flower(w * .58, h * .25, w * .12); hill(x, '#ffffff', w, h, h * .9, h * .012, 1); dot(x, '#b3202a', w * .24, h * .93, w * .07, h * .022); dot(x, '#cc2f35', w * .4, h * .955, w * .05, h * .016); },
  mandarin(x, w, h) { box(x, '#2f5e68', 0, 0, w, h * .6); for (let i = 0; i < 6; i++) box(x, '#356a75', w * (i * .2 - .02), 0, w * .09, h * .6); box(x, grad(x, h * .58, h, '#f1e4cf', '#d9c2a2'), 0, h * .58, w, h * .42); dot(x, '#b89e7e', w * .55, h * .845, w * .42, h * .04); const m = (a, b, s) => { dot(x, '#d96c14', a, b, s, s * .93); x.save(); x.beginPath(); x.ellipse(a, b, s, s * .93, 0, 0, 7); x.clip(); dot(x, '#f28c22', a - s * .14, b - s * .14, s * .96, s * .9); dot(x, '#ffb55a', a - s * .38, b - s * .4, s * .3, s * .22); x.restore(); dot(x, '#3d6b34', a + s * .05, b - s * .8, s * .13, s * .07); }; [[.3, .55], [.52, .5], [.73, .55], [.41, .42], [.62, .41], [.52, .31]].forEach(q => m(w * q[0], h * q[1], w * .135)); x.fillStyle = '#a8703c'; x.beginPath(); x.moveTo(w * .1, h * .58); x.lineTo(w * .92, h * .58); x.quadraticCurveTo(w * .86, h * .84, w * .7, h * .85); x.lineTo(w * .32, h * .85); x.quadraticCurveTo(w * .16, h * .84, w * .1, h * .58); x.fill(); x.save(); x.clip(); for (let j = 0; j < 6; j++) for (let i = 0; i < 12; i++) box(x, (i + j) % 2 ? '#c78c50' : '#915c2e', w * (.08 + i * .072), h * (.6 + j * .045), w * .066, h * .036); x.restore(); box(x, '#d39a5d', w * .085, h * .565, w * .85, h * .03); m(w * .18, h * .9, w * .1); },
  street(x, w, h) { box(x, grad(x, 0, h, '#1a1f47', '#4b3f74', '#c98089'), 0, 0, w, h); flakes(x, w, h * .6, 70, 4); const house = (a, b, q, t, c, c2) => { box(x, c, a, b, q, h - b); box(x, c2, a + q * .72, b, q * .28, h - b); x.fillStyle = '#f3f5fb'; x.beginPath(); x.moveTo(a - q * .1, b + h * .01); x.lineTo(a + q * .5, b - t); x.lineTo(a + q * 1.1, b + h * .01); x.lineTo(a + q * 1.04, b + h * .035); x.lineTo(a - q * .04, b + h * .035); x.fill(); for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) { const X = a + q * (.16 + i * .4), Y = b + h * (.075 + j * .1); glow(x, X + q * .1, Y + h * .025, q * .32, '#ffcf6e88'); box(x, '#ffdb84', X, Y, q * .2, h * .055); box(x, '#8a5a3a', X + q * .09, Y, q * .02, h * .055); } }; house(w * .02, h * .4, w * .3, h * .12, '#5b4470', '#493559'); house(w * .7, h * .36, w * .32, h * .13, '#7a4562', '#613650'); house(w * .33, h * .52, w * .2, h * .08, '#3f3d6c', '#333158'); x.fillStyle = '#e9ecf6'; x.beginPath(); x.moveTo(0, h * .86); x.lineTo(w * .52, h * .68); x.lineTo(w * .72, h * .68); x.lineTo(w, h * .84); x.lineTo(w, h); x.lineTo(0, h); x.fill(); x.fillStyle = '#c4c6df'; x.beginPath(); x.moveTo(w * .57, h * .69); x.lineTo(w * .67, h * .69); x.lineTo(w * .8, h); x.lineTo(w * .3, h); x.fill(); dot(x, '#7e80a8', w * .57, h * .93, w * .07, h * .01); box(x, '#c23327', w * .545, h * .83, w * .05, h * .065); box(x, '#26203a', w * .55, h * .89, w * .016, h * .04); box(x, '#26203a', w * .575, h * .89, w * .016, h * .04); dot(x, '#f2c9a8', w * .57, h * .815, w * .022); dot(x, '#26203a', w * .57, h * .805, w * .024, h * .012); },
  moon(x, w, h) { box(x, grad(x, 0, h, '#0c1330', '#23386b', '#6f8fc0'), 0, 0, w, h); glow(x, w * .4, h * .28, w * .7, '#dfe9ff99'); dot(x, '#f7f4e3', w * .4, h * .28, w * .22); dot(x, '#e4dfc8', w * .47, h * .24, w * .035); dot(x, '#e4dfc8', w * .33, h * .33, w * .05); hill(x, '#41608f', w, h, h * .62, h * .04, 5); hill(x, '#c3d2ea', w, h, h * .74, h * .03, 2); x.strokeStyle = '#10182f'; x.lineCap = 'round'; const br = (a, b, l, t, k) => { const c = a + Math.cos(t) * l, d = b + Math.sin(t) * l; x.lineWidth = Math.max(1.5, k * w * .006); x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); if (k > 1) { br(c, d, l * .76, t - .42, k - 1); br(c, d, l * .7, t + .38, k - 1); } }; br(w * .84, h * .86, h * .17, -1.65, 7); x.fillStyle = '#eaf0fb'; x.beginPath(); x.moveTo(0, h * .84); x.quadraticCurveTo(w * .5, h * .78, w, h * .86); x.lineTo(w, h); x.lineTo(0, h); x.fill(); for (let i = 0; i < 8; i++) dot(x, '#a9bbdc', w * (.3 + (i % 2) * .035 + i * .012), h * (.98 - i * .02), w * .014, h * .006); box(x, '#1b2445', w * .405, h * .745, w * .035, h * .065); dot(x, '#1b2445', w * .422, h * .735, w * .02); x.fillStyle = '#8fa4cc'; x.beginPath(); x.moveTo(w * .41, h * .81); x.lineTo(w * .44, h * .81); x.lineTo(w * .56, h * .92); x.lineTo(w * .5, h * .925); x.fill(); }
};
function hill2(x, w, h) { x.save(); x.beginPath(); x.rect(w * .12, h * .07, w * .76, h * .66); x.clip(); hill(x, '#7f9fc4', w, h, h * .6, h * .02, 2); hill(x, '#e6eef6', w, h, h * .67, h * .015, 4); flakes(x, w, h, 120, 13); x.restore(); }

/* ============================================================
   3. 한 면을 그림으로 만들기: 왼쪽 그림, 오른쪽 제목·작가·설명
   ============================================================ */
function wrap(x, s, w) {                     // 띄어쓰기 기준으로 줄바꿈, 너무 긴 낱말만 글자로 나눔
  const out = []; let cur = '';
  for (const word of s.split(' ')) {
    const t = cur ? cur + ' ' + word : word;
    if (x.measureText(t).width <= w) { cur = t; continue; }
    if (cur) out.push(cur); cur = '';
    for (const ch of word) { if (x.measureText(cur + ch).width > w) { out.push(cur); cur = ch; } else cur += ch; }
  }
  out.push(cur); return out;
}
function drawPage(cv, p, n, img) {
  const w = cv.width, h = cv.height, u = w / 1200, x = cv.getContext('2d');
  const pic = (a, b, c, d) => {
    x.save(); x.beginPath(); x.rect(a, b, c, d); x.clip(); x.translate(a, b);
    if (img) { const k = Math.max(c / img.width, d / img.height); x.drawImage(img, (c - img.width * k) / 2, (d - img.height * k) / 2, img.width * k, img.height * k); }
    else ART[p.art](x, c, d);
    x.restore();
  };
  box(x, '#f8f5ee', 0, 0, w, h);
  if (p.cover) {
    pic(0, 0, w, h); x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'; x.font = 190 * u + 'px ' + PEN;
    wrap(x, p.title, w * .6).forEach((s, i) => x.fillText(s, 90 * u, (240 + i * 175) * u));
  } else {
    pic(64 * u, 64 * u, 640 * u, h - 128 * u);
    const L = 760 * u, tw = 376 * u; let y = 64 * u; x.textBaseline = 'top';
    x.fillStyle = '#241613'; x.font = '600 ' + 66 * u + 'px ' + FONT;
    for (const s of wrap(x, p.title, tw)) { x.fillText(s, L, y); y += 80 * u; }
    if (p.artist) { y += 8 * u; x.fillStyle = '#a5402f'; x.font = '600 ' + 36 * u + 'px ' + FONT; x.fillText(p.artist, L, y); y += 50 * u; }
    y += 40 * u; x.fillStyle = '#3b2b27'; x.font = '400 ' + 36 * u + 'px ' + FONT;
    for (const s of wrap(x, p.text, tw)) { x.fillText(s, L, y); y += 60 * u; }
    x.font = '400 ' + 30 * u + 'px ' + FONT; x.textAlign = 'right'; x.textBaseline = 'alphabetic'; x.fillText(n, w - 64 * u, h - 66 * u); x.textAlign = 'left';
  }
  for (const s of [0, 1]) { const g = x.createLinearGradient(s ? w : 0, 0, s ? w - 46 * u : 46 * u, 0); g.addColorStop(0, 'rgba(60,30,20,.20)'); g.addColorStop(1, 'rgba(60,30,20,0)'); x.fillStyle = g; x.fillRect(s ? w - 46 * u : 0, 0, 46 * u, h); }   // 접히는 자리의 옅은 그늘
}

/* ============================================================
   4. 병풍 책자 — 사이트로 옮길 때는 이 클래스와 위의 1·3번을 가져가면 돼요
   book.group 을 scene에 넣고, 매 프레임 book.update(초) 를 불러 주세요.
   ============================================================ */
class Leaflet {
  constructor(pages, res, aniso, instant) {
    this.n = pages.length / 2; this.pages = pages; this.instant = instant;
    this.group = new THREE.Group(); this.body = new THREE.Group(); this.group.add(this.body);
    this.panels = []; this.t = 0; this.dir = 0;           // t: 0 접힘 → 1 펼침
    this.rot = {x: 0, y: 0}; this.to = {x: 0, y: 0};      // 지금 각도 / 가려는 각도
    this.off = new THREE.Vector3(); this.zoom = 1; this.focus = null; this.zoomTo = 2;
    const edge = new THREE.MeshBasicMaterial({color: 0xd9d2c4, transparent: true}), geo = new THREE.BoxGeometry(W, H, .010);
    this.tex = pages.map((p, i) => {
      const cv = document.createElement('canvas'); cv.width = res; cv.height = Math.round(res * H / W); drawPage(cv, p, i + 1);
      const t = new THREE.CanvasTexture(cv); t.anisotropy = aniso;
      if (p.img) { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => { p.im = im; drawPage(cv, p, i + 1, im); t.needsUpdate = true; this.dirty = true; }; im.src = p.img; }
      return t;
    });
    for (let i = 0; i < this.n; i++) {
      const f = new THREE.MeshBasicMaterial({map: this.tex[i], transparent: true}), b = new THREE.MeshBasicMaterial({map: this.tex[2 * this.n - 1 - i], transparent: true});
      const m = new THREE.Mesh(geo, [edge, edge, edge, edge, f, b]); m.userData.panel = i; m.renderOrder = 2; this.body.add(m); this.panels.push(m);
    }
    this.pose();
  }
  redraw() { this.tex.forEach((t, i) => { drawPage(t.image, this.pages[i], i + 1, this.pages[i].im); t.needsUpdate = true; }); this.dirty = true; }
  angle(i) {                                              // i번째 면이 접힌 각도. 왼쪽부터 차례로 늦게 출발해서 촤르륵 펼쳐져요
    const s = Math.min(1, Math.max(0, (this.t - i * .15) / (1 - (this.n - 1) * .15))), k = 1.25;
    const e = s === 0 ? 0 : s === 1 ? 1 : 1 + (k + 1) * Math.pow(s - 1, 3) + k * Math.pow(s - 1, 2);   // 끝에서 살짝 넘쳤다 돌아옴
    return (i % 2 ? 1 : -1) * (1.542 + (.20 - 1.542) * e);
  }
  pose() {
    let x = 0, z = 0, cx = 0, cz = 0; const P = [];
    for (let i = 0; i < this.n; i++) { const a = this.angle(i), dx = Math.cos(a) * W, dz = -Math.sin(a) * W; P.push([x + dx / 2, z + dz / 2, a]); x += dx; z += dz; cx += P[i][0]; cz += P[i][1]; }
    cx /= this.n; cz /= this.n;
    P.forEach((p, i) => { const m = this.panels[i]; m.position.set(p[0] - cx, 0, p[1] - cz); m.rotation.y = p[2]; });
    const q = this.t * this.t * (3 - 2 * this.t); this.turn = Math.PI / 2 * (1 - q);     // 접혔을 때 1면(표지)이 앞을 보게
  }
  open() { this.dir = 1; this.rot.y -= Math.round(this.rot.y / (2 * Math.PI)) * 2 * Math.PI; this.to.x = this.to.y = 0; }
  close() { this.dir = -1; this.focus = null; this.to.x = 0; this.to.y = Math.round(this.to.y / (2 * Math.PI)) * 2 * Math.PI; }
  get back() { return Math.cos(this.to.y + (this.focus ? this.panels[this.focus.panel].rotation.y : 0)) < 0; }
  flip() { const k = Math.round((this.focus ? this.base() : this.to.y) / Math.PI) + 1; if (this.focus) this.look(this.focus.panel, !this.focus.back); else this.to.y = k * Math.PI; this.to.x = 0; }
  base() { return this.to.y + this.panels[this.focus.panel].rotation.y; }
  look(panel, back) {                                     // 한 면을 정면으로 크게
    const a = this.panels[panel].rotation.y, want = (back ? Math.PI : 0) - a;
    this.to.y = want + Math.round((this.rot.y - want) / (2 * Math.PI)) * 2 * Math.PI; this.to.x = 0; this.focus = {panel, back};
  }
  all() { if (this.focus) this.to.y = Math.round(this.base() / Math.PI) * Math.PI; this.focus = null; this.to.x = 0; }
  page() { return this.focus ? (this.focus.back ? 2 * this.n - 1 - this.focus.panel : this.focus.panel) : -1; }
  step(d) { const f = this.focus; let k = this.page() + d, m = 2 * this.n; k = (k + m) % m; this.look(k < this.n ? k : m - 1 - k, k >= this.n); }
  update(dt) {
    const was = this.t;
    if (this.dir) { this.t = this.instant ? (this.dir > 0 ? 1 : 0) : Math.min(1, Math.max(0, this.t + this.dir * dt / (this.dir > 0 ? 1.7 : 1.1))); if (this.t === 0 || this.t === 1) this.dir = 0; this.pose(); }
    const k = this.instant ? 1 : 1 - Math.exp(-dt * 7.5); let mv = Math.abs(was - this.t);
    const go = (a, b) => { mv += Math.abs(b - a); return a + (b - a) * k; };
    this.rot.x = go(this.rot.x, this.to.x); this.rot.y = go(this.rot.y, this.to.y);
    let tx = 0, tz = 0, s = 1;
    if (this.focus) { s = this.zoomTo; const p = this.panels[this.focus.panel].position, c = Math.cos(this.to.y), n = Math.sin(this.to.y); tx = -(p.x * c + p.z * n) * s; tz = -(-p.x * n + p.z * c) * s; }
    this.zoom = go(this.zoom, s); this.off.x = go(this.off.x, tx); this.off.z = go(this.off.z, tz); this.off.y = go(this.off.y, this.focus ? this.lift || 0 : 0);
    this.body.rotation.set(this.rot.x, this.rot.y + this.turn, 0); this.body.scale.setScalar(this.zoom); this.body.position.copy(this.off);
    this.group.updateMatrixWorld();                       // 조명 대신, 면이 향한 방향으로 종이 밝기를 조금씩 다르게
    for (const m of this.panels) { const e = m.matrixWorld.elements, L = Math.hypot(e[8], e[9], e[10]), d = (e[8] * -.42 + e[9] * .3 + e[10] * .86) / L; m.material[4].color.setScalar(this.focus && m.userData.panel === this.focus.panel ? 1 : .74 + .26 * Math.max(0, d)); m.material[5].color.setScalar(this.focus && m.userData.panel === this.focus.panel ? 1 : .74 + .26 * Math.max(0, -d)); }
    const moving = mv > 1e-4 || this.dirty; this.dirty = false; return moving;
  }
}

return {Leaflet: Leaflet, PAGES: PAGES, W: W, H: H};
})();
</script>
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/DRACOLoader.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/libs/meshopt_decoder.js"></script>
<script>
(function(){
var touch = matchMedia('(pointer:coarse)').matches;
var $ = function(id){ return document.getElementById(id); };

// ---- 방별 분위기 ----
var THEMES = {
  plaza:  {name:'1. 트리 (롤링페이퍼)', sky:0xcfe3f5, ground:0xf4f8ff, leaf:0x2f7d4f, light:.9},
  post:   {name:'2. 만연 마을 (편지)', sky:0x121933, ground:0xaab6e0, leaf:0x5f8a78, light:.56, sun:.22, sunc:0xaec4ff, sunp:[14,22,-10], hc:0xaebdf5, hg:0x3a3f66},   // 눈 내리는 밤 (밝기: light·sun)
  hill:   {name:'3. 눈사람 마을 (랭킹)', sky:0xbfd9ff, ground:0xffffff, leaf:0x3a6f8f, light:1},
  cafe:   {name:'4. 카페 (쉼터)', sky:0x2a1d14, light:1.05, hc:0xfff0dc, hg:0xc9a27a, indoor:true},
  secret: {name:'5. ???', sky:0x15171c, light:.95, hc:0xe8edf7, hg:0x6a6f7c, indoor:true},   // 감옥 안: 차가운 회색 조명
  house:  {name:'집 안',       sky:0xc98474, ground:0xe6d3cc, fog:true, light:.55, sun:0, hc:0xfff1dc, hg:0xb89878, indoor:true}   // 집 안 밝기: light(전체 조명) / sun(햇빛) — 더 어둡게/밝게는 이 두 값과 아래 HOUSE_LAMP·HOUSE_ENV로 조절   // 집 안쪽 맵 (서버 방 house1~house5가 모두 이 분위기를 써요)
};
for (var hn = 1; hn <= 5; hn++) THEMES['house' + hn] = THEMES.house;

var canvas = $('c');
var renderer = new THREE.WebGLRenderer({canvas:canvas, antialias:!touch});
renderer.setPixelRatio(Math.min(devicePixelRatio, touch ? 1.5 : 2));
var scene = new THREE.Scene();
var camera = new THREE.PerspectiveCamera(60, 1, 0.1, 150);
var hemi = new THREE.HemisphereLight(0xffffff, 0x8899bb, .9); scene.add(hemi);
var sun = new THREE.DirectionalLight(0xffffff, .6); sun.position.set(10,20,8); scene.add(sun);
var world = new THREE.Group(); scene.add(world);

function mat(c){ return new THREE.MeshLambertMaterial({color:c}); }
function seeded(seed){ return function(){ seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed>>>15, 1|seed); t = t + Math.imul(t ^ t>>>7, 61|t) ^ t; return ((t ^ t>>>14)>>>0)/4294967296; }; }
var trunkM = mat(0x6b4a2f);
function tree(leafM, x, z, s){
  var g = new THREE.Group();
  var t = new THREE.Mesh(new THREE.CylinderGeometry(.25,.3,1,6), trunkM); t.position.y=.5; g.add(t);
  for (var i=0;i<3;i++){ var c = new THREE.Mesh(new THREE.ConeGeometry(1.7-i*.4,1.8,7), leafM); c.position.y=1.8+i*1.1; g.add(c); }
  g.position.set(x,0,z); g.scale.setScalar(s); world.add(g);
  return g;
}
function snowCaps(g){   // 나뭇가지 3단 위에 눈 쌓기
  for (var j = 0; j < 3; j++) put(new THREE.ConeGeometry((1.7 - j * .4) * .58, .99, 7), cm(0xffffff), 0, 1.8 + j * 1.1 + .435, 0, g);
}

// ======== 방 만들기 (5개 방) ========
var FONT_KO = '"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif';
var buildGen = 0;   // 방을 새로 만들 때마다 +1 (로딩 중이던 GLB가 새 방에 끼어드는 걸 막아요)
var CM = {}, MAIL_POS = {x: 0, z: -8}, NCH = 16;
var roomBounds = {c: 29}, rectCols = [], chairs = [], chairGroup = null, mailGroup = null;
var bobY = 0;   // 걸을 때 위아래로 살짝 흔들리는 높이
function cm(c){ return CM[c] || (CM[c] = new THREE.MeshLambertMaterial({color: c})); }
function bm(c){ return CM['b' + c] || (CM['b' + c] = new THREE.MeshBasicMaterial({color: c})); }
function put(geo, material, x, y, z, parent){ var m = new THREE.Mesh(geo, material); m.position.set(x, y, z); (parent || world).add(m); return m; }
function bx(w, h, d, c, x, y, z, parent){ return put(new THREE.BoxGeometry(w, h, d), cm(c), x, y, z, parent); }
function cyl(rt, rb, h, c, x, y, z, parent){ return put(new THREE.CylinderGeometry(rt, rb, h, 14), cm(c), x, y, z, parent); }
function sph(r, c, x, y, z, parent, basic){ return put(new THREE.SphereGeometry(r, 12, 9), basic ? bm(c) : cm(c), x, y, z, parent); }
function canvasTex(w, h, fn){ var cv = document.createElement('canvas'); cv.width = w; cv.height = h; fn(cv.getContext('2d'), w, h); return new THREE.CanvasTexture(cv); }
function signPlane(w, h, cw, ch, fn){ return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: canvasTex(cw, ch, fn)})); }

function clearWorld(){
  papers.forEach(function(m){ var pg = m.userData.pg; if (pg){ pg.dead = true; clearTimeout(pg.timer); } });
  world.traverse(function(o){
    if (o.userData && o.userData.glbShared) return;   // 보관소가 같이 쓰는 모델은 GPU에서 지우지 않아요 (다시 들어올 때 끊기지 않게)
    if (o.geometry) o.geometry.dispose();
    if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(function(m){
      ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap', 'alphaMap'].forEach(function(k){ if (m[k]) m[k].dispose(); });
    });
  });
  while (world.children.length) world.remove(world.children[0]);
}
// 고정된 물체를 재질별로 하나로 합쳐서 그리는 횟수를 크게 줄여요 (모바일 성능). 실패하면 그대로 둬요.
function mergeKids(grp){   // 한 그룹 안에서 '움직이지 않는' 부품(자식 메쉬)을 같은 재질끼리 하나로 합쳐요 (움직이는 자식 그룹은 그대로 둠)
  var buckets = new Map(), victims = [];
  grp.children.forEach(function(o){
    if (!o.isMesh || Array.isArray(o.material) || !o.geometry.attributes.uv || !o.geometry.attributes.normal) return;
    o.updateMatrix();
    var g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.applyMatrix4(o.matrix);
    var b = buckets.get(o.material); if (!b){ b = []; buckets.set(o.material, b); } b.push(g); victims.push(o);
  });
  var made = [];
  buckets.forEach(function(list, material){
    var n = 0; list.forEach(function(g){ n += g.attributes.position.count; });
    var pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), o3 = 0, o2 = 0;
    list.forEach(function(g){ pos.set(g.attributes.position.array, o3); nor.set(g.attributes.normal.array, o3); uv.set(g.attributes.uv.array, o2); o3 += g.attributes.position.array.length; o2 += g.attributes.uv.array.length; g.dispose(); });
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    made.push(new THREE.Mesh(geo, material));
  });
  victims.forEach(function(v){ grp.remove(v); v.geometry.dispose(); });
  made.forEach(function(m){ grp.add(m); });
}
function mergeWorld(){
  try {
    world.updateMatrixWorld(true);
    var buckets = new Map(), victims = [];
    world.children.forEach(function(ch){
      if (ch.userData.keep || ch.isInstancedMesh) return;
      victims.push(ch);
      ch.traverse(function(o){
        if (!o.isMesh || o.isInstancedMesh || Array.isArray(o.material)) return;
        var g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
        g.applyMatrix4(o.matrixWorld);
        var b = buckets.get(o.material); if (!b){ b = []; buckets.set(o.material, b); } b.push(g);
      });
    });
    var made = [];
    buckets.forEach(function(list, material){
      var n = 0; list.forEach(function(g){ n += g.attributes.position.count; });
      var pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), o3 = 0, o2 = 0;
      list.forEach(function(g){
        pos.set(g.attributes.position.array, o3); nor.set(g.attributes.normal.array, o3); uv.set(g.attributes.uv.array, o2);
        o3 += g.attributes.position.array.length; o2 += g.attributes.uv.array.length; g.dispose();
      });
      var geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      made.push(new THREE.Mesh(geo, material));
    });
    victims.forEach(function(v){ world.remove(v); v.traverse(function(o){ if (o.geometry) o.geometry.dispose(); }); });
    made.forEach(function(m){ world.add(m); });
  } catch(e){ console.error('merge failed', e); }
}

function lamp(x, z){ cyl(.1, .14, 3.6, 0x3a3a3a, x, 1.8, z); cyl(.5, .2, .25, 0x3a3a3a, x, 4.2, z); sph(.38, 0xfff0b0, x, 3.85, z, undefined, true); }
// ---- 만연 마을 밤 불빛 (진짜 조명 대신 그림으로 그려서 휴대폰에서도 가벼워요) ----
function softMat(rgb, a, Type){
  var o = {map: canvasTex(128, 128, function(c){ var g = c.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(.55, 'rgba(' + rgb + ',' + a * .45 + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false};
  return new THREE[Type || 'MeshBasicMaterial'](o);
}
function lightPool(material, x, z, r, y){ var m = put(new THREE.PlaneGeometry(r * 2, r * 2), material, x, y || .09, z); m.rotation.x = -Math.PI / 2; return m; }
function halo(material, x, y, z, size){ var sp = new THREE.Sprite(material); sp.position.set(x, y, z); sp.scale.set(size, size, 1); sp.userData.keep = true; world.add(sp); return sp; }
var nightPool = null, nightHalo = null;
function lampGlow(x, z){ lightPool(nightPool, x, z, 3.6); halo(nightHalo, x, 3.85, z, 2.6); }
function lightWindows(g, material){   // 'window_frames' 부품에서 창틀 테두리를 찾아 그 안에 노란 유리를 끼워요
  var inst = g.children[0], frames = inst && inst.getObjectByName('window_frames');
  if (!frames){ console.warn('창틀(window_frames)을 찾지 못했어요'); return; }
  g.updateMatrixWorld(true);
  var toInst = new THREE.Matrix4().copy(inst.matrixWorld).invert(), list = [];
  frames.traverse(function(o){
    if (!o.isMesh) return;
    var pos = o.geometry.attributes.position, idx = o.geometry.index, m = new THREE.Matrix4().multiplyMatrices(toInst, o.matrixWorld);
    var keys = {}, par = [], pts = [], ids = [], i, j;
    function find(x){ while (par[x] !== x){ par[x] = par[par[x]]; x = par[x]; } return x; }
    for (i = 0; i < pos.count; i++){
      var v = new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(m), k = v.x.toFixed(2) + ',' + v.y.toFixed(2) + ',' + v.z.toFixed(2);
      if (keys[k] === undefined){ keys[k] = par.length; par.push(par.length); }
      ids.push(keys[k]); pts.push(v);
    }
    var n = idx ? idx.count : pos.count;
    for (i = 0; i < n; i += 3){
      var a = find(ids[idx ? idx.getX(i) : i]);
      for (j = 1; j < 3; j++) par[find(ids[idx ? idx.getX(i + j) : i + j])] = a;
    }
    var boxes = {};
    pts.forEach(function(v, i){ var r = find(ids[i]); (boxes[r] || (boxes[r] = new THREE.Box3())).expandByPoint(v); });
    Object.keys(boxes).forEach(function(r){ list.push(boxes[r]); });
  });
  list.forEach(function(b){
    var s = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3()), alongX = s.x > s.z;
    var w = alongX ? s.x : s.z, depth = alongX ? s.z : s.x;
    if (depth < .18 || s.y < .5 || w < .5) return;   // 가는 창살·창턱은 빼고 바깥 테두리만
    var pane = new THREE.Mesh(new THREE.PlaneGeometry(w - .1, s.y - .1), material);
    pane.position.copy(c); if (!alongX) pane.rotation.y = Math.PI / 2;
    inst.add(pane);
  });
}
function crescentMoon(){
  var m = new THREE.SpriteMaterial({map: canvasTex(128, 128, function(c){ c.fillStyle = '#eef2ff'; c.beginPath(); c.arc(64, 64, 50, 0, Math.PI * 2); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(44, 50, 46, 0, Math.PI * 2); c.fill(); }), transparent: true, fog: false});
  halo(m, MAIL_POS.x + 30, 26, MAIL_POS.z - 70, 9);
}
function snowmound(x, z, s){ var m = sph(s, 0xffffff, x, 0, z); m.scale.y = .5; return m; }

function buildRoom(id){
  buildGen++;
  hideLoading();   // (우체국이면 아래 buildPost가 다시 띄워요)
  var th = THEMES[id] || THEMES.plaza;
  clearWorld(); CM = {};
  if (id !== 'post' && id.indexOf('house') !== 0) releaseGlbCache();   // 우체통·집이 아닌 방에서는 큰 모델 메모리를 돌려줘요
  hLight1.intensity = 0; hLight2.intensity = 0;
  giant = null; papers = []; giftCols = []; rectCols = []; chairs = []; chairGroup = null; mailGroup = null; bagGroup = null; bagFig = null; jailAnim = null;
  bobY = 0;
  houseInfo = {}; houseGroups = []; houseG = null; houseM = null; houseLift = 0; houseExitPos = null;
  roomBounds = {c: 87};
  scene.background = new THREE.Color(th.sky);
  scene.fog = (th.indoor && !th.fog) ? null : new THREE.Fog(th.sky, 35, 115);
  hemi.color.setHex(th.hc || 0xffffff); hemi.groundColor.setHex(th.hg || 0x8899bb); hemi.intensity = th.light; sun.intensity = th.sun === undefined ? .6 : th.sun; sun.color.setHex(th.sunc || 0xffffff); sun.position.fromArray(th.sunp || [10, 20, 8]);   // 햇빛 세기는 방마다 (집 안은 약하게)
  snow.visible = !th.indoor;
  if (id === 'cafe') buildCafe();
  else if (id === 'secret') buildSecret();
  else if (id.indexOf('house') === 0) buildHouse(inHouse);
  else {
    var ground = put(new THREE.CircleGeometry(96, 96), cm(th.ground), 0, 0, 0); ground.rotation.x = -Math.PI / 2;
    var leafM = mat(th.leaf);
    if (id === 'post') buildPost(leafM); else if (id !== 'hill') buildPlaza(leafM);   // hill은 하얀 땅만 있어서 따로 만들 게 없어요
  }
  mergeWorld();
}

// 로비 트리와 바닥 (public 폴더의 glb). 두 파일은 같은 배율로 키워서 원본 비율을 지켜요
var TREE_FILE = 'christmas_tree.glb', FLOOR_FILE = 'circle_floor1.glb';
var TREE_S = 4.8;                 // 배율: 트리 키 약 25칸, 바닥 지름 약 25칸. 크기를 바꾸려면 이 숫자만 고치세요 (쪽지 자리·충돌 범위도 따라가요)
var treeMixer = null;             // 트리 파일에 든 전구 반짝임 애니메이션
var circleFloor = null, boothApron = null;   // 돌바닥, 촬영할 때만 보이는 부스 앞 연장 바닥
function buildCircleFloor(){
  loadGlb({file: FLOOR_FILE, x: TREE_POS.x, z: TREE_POS.z, h: 1, solid: false, bulbs: false, onLoad: function(g){
    g.scale.setScalar(TREE_S); circleFloor = g;
  }});
}

// ---------- 1. 로비 ----------
function buildPlaza(leafM){
  buildGiantTree();
  buildBooth();
  buildCircleFloor();
  buildBooklet();
  buildPath();
  buildSantaFly();
  for (var i = 0; i < 30; i++){ var a = i / 30 * Math.PI * 2 + .15; lamp(Math.cos(a) * 75, Math.sin(a) * 75); }
}


// ---- 로비 하늘: 루돌프 등에 탄 산타 ----
var santaFly = null;
function buildSantaFly(){
  var g = new THREE.Group(); g.userData.keep = true; g.scale.setScalar(1.6); world.add(g);
  var brown = 0x9a6436, dark = 0x5a3a22, red = 0xc8202c, white = 0xffffff, skin = 0xf2c6a0, black = 0x22242c;
  function ball(r, c, x, y, z, sx, sy, sz, p){ var m = sph(r, c, x, y, z, p || g); m.scale.set(sx || 1, sy || 1, sz || 1); return m; }
  // 루돌프 (앞쪽이 +z)
  ball(.8, brown, 0, 0, 0, .85, .8, 1.6);
  cyl(.25, .34, 1, brown, 0, .55, 1.15, g).rotation.x = .6;
  ball(.48, brown, 0, 1.05, 1.55, 1, 1, 1.1);
  ball(.27, 0xd9b48c, 0, .92, 2.02);
  sph(.17, 0xff2a2a, 0, 1, 2.3, g, true);   // 빛나는 빨간 코
  [-1, 1].forEach(function(s){
    ball(.07, black, s * .24, 1.2, 1.99);
    ball(.14, brown, s * .46, 1.33, 1.4, 1.4, .7, .6);
    cyl(.05, .08, .9, dark, s * .38, 1.8, 1.4, g).rotation.z = -s * .45;
    cyl(.04, .05, .45, dark, s * .68, 1.95, 1.4, g).rotation.z = -s * 1.2;
    cyl(.04, .05, .4, dark, s * .42, 2, 1.55, g).rotation.x = .7;
  });
  ball(.2, white, 0, .25, -1.3);
  var legs = [];
  [[-.4, .8], [.4, .8], [-.4, -.8], [.4, -.8]].forEach(function(q){
    var leg = new THREE.Group(); leg.position.set(q[0], -.35, q[1]); g.add(leg);
    cyl(.13, .1, .9, brown, 0, -.45, 0, leg); cyl(.13, .14, .2, black, 0, -.95, 0, leg);
    legs.push(leg);
  });
  // 산타 (루돌프 등에 걸터앉음)
  cyl(.34, .46, .8, red, 0, 1, -.15, g);
  cyl(.47, .47, .14, black, 0, .72, -.15, g); bx(.2, .16, .08, 0xf2c14e, 0, .72, .32, g);
  ball(.34, skin, 0, 1.68, -.1);
  ball(.3, white, 0, 1.5, .12, 1, .9, .7);
  [-1, 1].forEach(function(s){
    ball(.05, black, s * .12, 1.74, .22);
    var thigh = cyl(.16, .16, .7, red, s * .55, .55, .05, g); thigh.rotation.z = s * .7;
    ball(.2, black, s * .8, .2, .15, 1, .9, 1.4);
    var arm = cyl(.11, .13, .75, red, s * .4, 1.12, .25, g); arm.rotation.set(-1.1, 0, s * .2);
    ball(.14, white, s * .32, .95, .6);
  });
  ball(.36, white, 0, 1.9, -.12, 1, .3, 1);
  var hat = put(new THREE.ConeGeometry(.3, .65, 12), cm(red), 0, 2.22, -.22, g); hat.rotation.x = -.45;
  ball(.12, white, 0, 2.5, -.38);
  // 등에 멘 선물가방
  ball(.62, 0x7a5230, 0, 1.35, -.72, 1, 1.1, .85);
  cyl(.2, .3, .25, 0x7a5230, 0, 2.05, -.64, g);
  cyl(.24, .24, .08, 0xf2c14e, 0, 1.98, -.65, g);
  bx(.3, .3, .3, 0x2f7d4f, -.18, 2.25, -.67, g).rotation.set(.3, .5, .2);
  bx(.26, .26, .26, 0x3f6fd8, .2, 2.2, -.6, g).rotation.set(-.2, .3, -.3);
  santaFly = {g: g, legs: legs, t: 0};
  moveSantaFly(0);
}
function moveSantaFly(dt){   // 트리 둘레를 크게 돌며 날아요
  var f = santaFly; f.t += dt;
  var a = f.t * .22;
  f.g.position.set(TREE_POS.x + Math.cos(a) * 24, 19 + Math.sin(f.t * 1.1) * 1.4, TREE_POS.z + Math.sin(a) * 24);
  f.g.rotation.set(Math.cos(f.t * 1.1) * -.08, -a, 0, 'YXZ');
  f.legs.forEach(function(l, i){ l.rotation.x = Math.sin(f.t * 6 + (i < 2 ? 0 : Math.PI)) * .6; });
}

// ---- 카페 음료 만들기 (커피 · 코코아) ----
var drinkHits = [], coffeeHits = [], myDrink = null, makerUI = null, soundMute = false;
function openMaker(srcId, title){
  if (makerUI || !joined) return;
  uiOpen = true; keys = {};
  makerUI = document.createElement('div'); makerUI.id = 'makerUI';
  var f = document.createElement('iframe'); f.title = title;
  f.srcdoc = document.getElementById(srcId).textContent.split('<\\/script').join('<\/script');
  var x = document.createElement('button'); x.type = 'button'; x.textContent = '닫기'; x.onclick = closeMaker;
  makerUI.appendChild(f); makerUI.appendChild(x); document.body.appendChild(makerUI);
}
function openCoffee(){ openMaker('coffeeSrc', '커피 만들기'); }
function openDrink(){ openMaker('cocoaSrc', '코코아 만들기'); }
function closeMaker(){ if (makerUI){ makerUI.remove(); makerUI = null; uiOpen = false; keys = {}; } }
addEventListener('message', function(e){
  if (!makerUI || e.source !== makerUI.querySelector('iframe').contentWindow || !e.data) return;
  var c = e.data.coffee, k = e.data.cocoa;
  if (c){ holdDrink(coffeeModel(c), '☕ ' + c.name + ' ' + c.score + '점 · 치우기'); toast(c.name + ' ' + c.score + '점! 의자에 앉으면 테이블에 올려놓아요 ☕', 4000); }
  else if (k){ holdDrink(cocoaModel(k), '🍫 ' + k.name + ' · 치우기'); toast('의자에 앉으면 테이블에 올려놓아요 🍫', 4000); }
  else return;
  closeMaker();
});
function cocoaModel(k){   // 코코아 화면에서 만든 컵을 그대로 옮겨 와요
  var g = new THREE.Group(), inner = new THREE.Group(); inner.scale.setScalar(.22); g.add(inner);
  k.parts.forEach(function(p){
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(p.pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(p.nor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(p.uv, 2));
    var mat = new THREE.MeshLambertMaterial({color: p.color, side: p.side});
    if (p.map){
      var t = new THREE.TextureLoader().load(p.map); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(p.repeat[0], p.repeat[1]); mat.map = t;
    }
    inner.add(new THREE.Mesh(geo, mat));
  });
  return g;
}
function coffeeModel(c){   // 메뉴 순서: 에스프레소, 아메리카노, 카페라떼, 카푸치노, 바닐라 라떼, 카페모카
  var g = new THREE.Group(), m = c.menu;
  function add(geo, col, x, y, z, o){ var q = new THREE.Mesh(geo, new THREE.MeshLambertMaterial(Object.assign({color: col}, o || {}))); q.position.set(x, y, z); g.add(q); return q; }
  var R = c.ice ? .18 : m === 0 ? .13 : m === 3 ? .23 : .2, H = c.ice ? .6 : m === 0 ? .25 : m === 3 ? .39 : .46;
  var liquid = ['#b8763a', '#3a1c0e', '#c8935f', '#d9a46c', '#d9ab73', '#8a4f30'][m];
  if (c.ice){
    add(new THREE.CylinderGeometry(R * .95, R * .8, H * .8, 24), liquid, 0, H * .41, 0);
    add(new THREE.CylinderGeometry(R * 1.05, R * .86, H, 24, 1, true), '#dff3ff', 0, H / 2, 0, {transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false});
    [[-.06, .02], [.06, -.04], [.02, .07]].forEach(function(p, i){ add(new THREE.BoxGeometry(.08, .08, .08), '#eefaff', p[0], H * .82, p[1]).rotation.set(i, i * 2, .4); });
    add(new THREE.CylinderGeometry(.018, .018, H, 8), '#c22f45', .07, H * .8, 0).rotation.z = -.25;
  } else {
    var col = ['#f8eee0', '#2f7060', '#f8eee0', '#ee9238', '#84bdd8', '#c22f45'][m];
    add(new THREE.CylinderGeometry(R, R * .86, H, 24, 1, true), col, 0, H / 2, 0, {side: THREE.DoubleSide});
    add(new THREE.CircleGeometry(R * .86, 24), col, 0, .005, 0).rotation.x = -Math.PI / 2;
    add(new THREE.TorusGeometry(H * .27, .03, 8, 16, Math.PI), col, R * .93, H * .52, 0).rotation.z = -Math.PI / 2;
    add(new THREE.CircleGeometry(R * .97, 24), m === 3 ? '#fbf2e4' : liquid, 0, H * .9, 0).rotation.x = -Math.PI / 2;
  }
  var top = c.ice ? H * .84 : H * .91;
  if (!c.ice && (m === 2 || m === 4) && c.score >= 60){   // 라떼 하트
    var s = new THREE.Shape(); s.moveTo(0, -.09); s.bezierCurveTo(-.17, .02, -.07, .13, 0, .05); s.bezierCurveTo(.07, .13, .17, .02, 0, -.09);
    add(new THREE.ShapeGeometry(s), '#fff6e8', 0, top + .003, 0).rotation.x = -Math.PI / 2;
  }
  if (m === 3) for (var i = 0; i < 24; i++){ var a = i * 2.4, r = R * .7 * Math.sqrt(i / 24); add(new THREE.BoxGeometry(.016, .008, .016), '#6b3a22', Math.cos(a) * r, top + .006, Math.sin(a) * r); }
  if (m === 5) [[.8, .03], [.55, .08], [.3, .13]].forEach(function(q){ add(new THREE.SphereGeometry(R * q[0], 14, 8), '#fffdf8', 0, top + q[1], 0).scale.y = .55; });
  return g;
}
function holdDrink(g, label){   // 코코아·커피 공통: 손에 들고, 앉으면 테이블에
  dropDrink();
  var b = document.createElement('button'); b.type = 'button'; b.id = 'drinkDrop'; b.textContent = label; b.onclick = dropDrink;
  document.body.appendChild(b); scene.add(g); myDrink = {g: g, btn: b};
}

function dropDrink(){
  if (!myDrink) return;
  if (myDrink.g.parent) myDrink.g.parent.remove(myDrink.g);
  myDrink.btn.remove(); myDrink = null; applyLook(player, look);   // 원래 소품을 다시 들어요
}
scene.onBeforeRender = function(){   // 서 있으면 두 손에, 카페 의자에 앉으면 앞 테이블에
  if (!myDrink) return;
  if (curId !== 'cafe'){ dropDrink(); return; }   // 카페를 나가면 자동으로 치워요
  if (player.userData.cane || player.userData.hold) applyLook(player, Object.assign({}, look, {a: 0}));   // 사탕·선물은 잠시 내려놔요
  var g = myDrink.g, limbs = player.userData.limbs, rig = player.userData.rig; if (!limbs) return;
  if (seat){
    if (g.parent !== scene){ scene.add(g); limbs.aL.rotation.z = limbs.aR.rotation.z = 0; }
    g.scale.setScalar(1);
    var fwd = 1.05, top = 1.38, sn = Math.sin(seat.th), cs = Math.cos(seat.th);   // 자리마다 테이블 거리와 높이가 달라요
    var sofaSeat = seat.out === 1.5, wallSeat = cs > .9 && seat.z > 14, barSeat = cs < -.9 && seat.z < -12;
    if (sofaSeat){ fwd = 1.9; top = .87; }                 // 소파 앞 낮은 테이블
    if (wallSeat){ fwd = 16.3 - seat.z; top = 1.52; }      // 입구 벽 1인석 선반
    if (barSeat){ fwd = .85; top = 1.32; }                 // 카운터 앞 스툴
    g.position.set(seat.x + sn * fwd, top, seat.z + cs * fwd); g.rotation.set(0, seat.th, 0);
  } else {
    if (g.parent !== rig) rig.add(g);
    g.scale.setScalar(1); g.position.set(0, .88, .64); g.rotation.set(0, -Math.PI / 2, 0);   // 손잡이는 앞쪽
    limbs.aL.rotation.set(-1.2, 0, .34); limbs.aR.rotation.set(-1.2, 0, -.34);   // 두 손으로 감싸요
    rig.updateMatrixWorld(true);   // 그리기 직전에 바꾼 자세를 바로 화면에 반영해요
  }
};

var SOLID_MARGIN = .25;   // 트리 모델에서 캐릭터가 떨어지는 거리

// ---- GLB 모델 넣기 ----
// loadGlb({file, x, z, h, env}) 또는 loadGlb({file, spots: [[x,z],...], h, env}) 로 모델을 넣어요 (파일은 public 폴더에 두세요)
//  file: 파일 이름 / x,z: 놓을 자리 / h: 키(칸, 1칸=1m, 크기는 이 키에 맞춰 자동 조절)
//  env: 반사용 하늘 그림을 입힐지 (금속 장식이 있으면 true. 없으면 금속 부분이 까맣게 보여요)
//  선택: precise:true(꼭짓점으로 정밀하게 바닥 맞춤) / dy(세로 위치 미세조정, m. 마이너스면 땅속으로) / rot(방향, 라디안) / solid:false(캐릭터가 통과 가능) / bulbs:false(발광 재질을 전구로 바꾸지 않고 파일 그대로 써요)
var dracoLoader = null;              // Draco 압축 glb용 디코더 (한 번만 만들어서 계속 써요)
var skyEnv = null;                   // 금속 장식에 비칠 하늘 그림 (한 번만 만들어요)
function makeSkyEnv(){
  var c = document.createElement('canvas'); c.width = 256; c.height = 128;
  var x = c.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, '#ffffff'); gr.addColorStop(.48, '#cfe3ff'); gr.addColorStop(.52, '#5a6675'); gr.addColorStop(1, '#20262e');
  x.fillStyle = gr; x.fillRect(0, 0, 256, 128);
  x.fillStyle = '#ffffff'; x.fillRect(40, 22, 28, 16); x.fillRect(150, 26, 40, 12);   // 금속에 반짝임이 생기도록 밝은 점
  var t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping;
  t.encoding = THREE.sRGBEncoding;   // 하늘 그림도 sRGB로 읽어요 (반사가 하얗게 뜨지 않게)
  var pm = new THREE.PMREMGenerator(renderer), env = pm.fromEquirectangular(t).texture;
  t.dispose(); pm.dispose();
  return env;
}
// ---- 전구 표현 ----
// 원본(블렌더)의 전구는 '발광 + 번짐 효과'로 빛나 보여요. 웹에서는 번짐 효과가 없으니
// ① 전구는 조명을 안 받는 따뜻한 색으로 칠하고 ② 전구 자리마다 부드러운 빛무리를 겹쳐서 비슷하게 만들어요.
var bulbMats = {}, glowSpriteMat = null;
function bulbMat(emissive){
  var key = emissive.getHexString();
  if (!bulbMats[key]) bulbMats[key] = new THREE.MeshBasicMaterial({color: emissive.clone().lerp(new THREE.Color(1, 1, 1), .35)});   // 주황 + 흰색 약간 = 따뜻한 전구색
  return bulbMats[key];
}
function addBulbGlow(g, meshes){
  if (!glowSpriteMat){
    var tex = canvasTex(64, 64, function(c, w, h){
      var gr = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      gr.addColorStop(0, 'rgba(255,225,170,1)'); gr.addColorStop(.25, 'rgba(255,170,80,.55)'); gr.addColorStop(1, 'rgba(255,140,40,0)');
      c.fillStyle = gr; c.fillRect(0, 0, w, h);
    });
    glowSpriteMat = new THREE.SpriteMaterial({map: tex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .75});
  }
  var cl = [], v = new THREE.Vector3(), R = .09;   // 가까운 점들을 한 전구로 묶어요 (g 안쪽 좌표 기준)
  meshes.forEach(function(m){
    var pos = m.geometry.attributes.position;
    for (var i = 0; i < pos.count; i++){
      v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld); g.worldToLocal(v);
      var hit = null;
      for (var k = 0; k < cl.length; k++){ if (cl[k].p.distanceTo(v) < R){ hit = cl[k]; break; } }
      if (hit){ hit.s.add(v); hit.n++; hit.p.copy(hit.s).divideScalar(hit.n); } else cl.push({s: v.clone(), n: 1, p: v.clone()});
    }
  });
  if (cl.length > 300) return;   // 예상 밖으로 많으면 빛무리는 생략 (성능 보호)
  cl.forEach(function(b){
    if (b.n < 20) return;        // 모서리에서 생긴 작은 조각은 건너뛰어요
    var s = new THREE.Sprite(glowSpriteMat), out = Math.hypot(b.p.x, b.p.z) || 1;
    s.position.set(b.p.x + b.p.x / out * .08, b.p.y, b.p.z + b.p.z / out * .08);   // 나무 바깥쪽으로 살짝 빼서 잎에 덜 가려져요
    s.scale.set(.5, .5, 1); s.raycast = function(){}; g.add(s);
  });
}
// 보이는 메쉬의 실제 꼭짓점으로 크기를 재요 (Box3.setFromObject는 기울어진 부품의 상자를 크게 잡아서 바닥 기준이 낮아질 수 있어요)
function preciseBox(obj){
  obj.updateMatrixWorld(true);
  var box = new THREE.Box3(), v = new THREE.Vector3(), any = false;
  obj.traverseVisible(function(o){
    if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
    var pos = o.geometry.attributes.position;
    for (var i = 0; i < pos.count; i++){ v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); box.expandByPoint(v); any = true; }
  });
  return any ? box : new THREE.Box3().setFromObject(obj);
}
// ---- glb 보관소: 같은 모델을 다시 쓸 때(우체통 방 다시 들어오기, 집 밖↔안) 처음부터 읽고 풀고 크기 재지 않게 한 번만 가공해서 보관해요.
//      (예전에는 방에 들어올 때마다 11MB짜리 집 5개를 매번 새로 읽고, 나갈 때 GPU에서 통째로 지워서 끊겼어요)
var glbCache = {};
// ---- sRGB 출력: GLB 모델에만 적용해요 (눈·캐릭터·직접 만든 물체의 색은 그대로) ----
var GLB_BRIGHT = 1.0;   // GLB가 너무 밝으면 .8처럼 낮추세요
function srgbShader(shader){
  shader.fragmentShader = shader.fragmentShader.replace('#include <encodings_fragment>',
    'gl_FragColor = LinearTosRGB(vec4(gl_FragColor.rgb * float(' + GLB_BRIGHT.toFixed(3) + '), gl_FragColor.a));');
}
function useSRGB(m){ m.onBeforeCompile = srgbShader; m.needsUpdate = true; }
// ---- 로딩 화면: 우체국처럼 큰 모델을 기다릴 때 화면을 가리고, 이동·버튼 입력을 잠가요. 다 불러오면 풀려요.
var loadLock = false, loadTimer = null;
// 만연 마을 로딩 멘트 (여기에 줄을 더하면 늘어나요)
var POST_MSGS = [
  '우체부 배달 편지 분류 중',
  '우연아 사랑해',
  '이시아 우연이들의 기쁨이 되는 중',
  '이시아 몰래 마신 소주병 숨기는 중',
  '오드 몰래 산 불상 숨기는 중',
  '오드 우연이들의 자랑이 되는 중',
  '소리 방에서 골프하다가 깬 창문 수습 중',
  '소리 우연이들의 밤이 되는 중',
  '노트 우연이 줄 밀크티 내리는 중',
  '노트 우연이들의 온기가 되는 중',
  '하도담 터진 말랑이 수습 중',
  '개발자 하도담 집에 폭탄 배달하는 중',
  '디자이너 하도담 집에 구멍 뚫어놓는 중',
  '만연 마을 뚝딱뚝딱 건설 중',
  '우연이들을 기다리는 중'
], postMsg = '';
function nextPostMsg(){   // 방금 나온 것과 다른 멘트를 랜덤으로
  var rest = POST_MSGS.filter(function(m){ return m !== postMsg; });
  postMsg = rest[Math.floor(Math.random() * rest.length)]; return postMsg;
}
function showLoading(text){
  loadLock = true; keys = {}; joyVec.x = joyVec.y = 0;
  $('loadTxt').textContent = text; $('loadOv').style.display = 'flex';
  clearTimeout(loadTimer);
  loadTimer = setTimeout(function(){ if (loadLock){ hideLoading(); toast('일부 건물을 불러오지 못했어요'); } }, 45000);   // 혹시 멈춰도 45초 뒤엔 풀어요
}
function hideLoading(){ loadLock = false; clearTimeout(loadTimer); $('loadOv').style.display = 'none'; }
function glbKey(cfg){ return [cfg.file, cfg.env ? 1 : 0, cfg.bulbs === false ? 0 : 1, cfg.precise ? 1 : 0].join('|'); }
function glbFetch(cfg, cb){   // 이미 불러와 둔 게 있으면 바로, 없으면 불러와서 가공한 뒤 돌려줘요
  var key = glbKey(cfg), e = glbCache[key];
  if (e){ if (e.ready) cb(e); else e.waiters.push(cb); return; }
  e = glbCache[key] = {ready: false, waiters: [cb]};
  var gl = new THREE.GLTFLoader();
  if (window.MeshoptDecoder) gl.setMeshoptDecoder(window.MeshoptDecoder);   // 압축(meshopt)된 glb도 읽어요
  if (THREE.DRACOLoader){                                                    // 압축(draco)된 glb도 읽어요
    if (!dracoLoader){ dracoLoader = new THREE.DRACOLoader(); dracoLoader.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/libs/draco/gltf/'); }
    gl.setDRACOLoader(dracoLoader);
  }
  gl.load(encodeURI(cfg.file), function(gltf){   // 파일 이름에 공백·한글·괄호가 있어도 불러와지게 인코딩
    var obj = gltf.scene;
    obj.traverse(function(o){
      if (o.isLight) o.visible = false;                  // 파일 안 라이트는 끄고 사이트 조명만 써요
      if (o.isMesh && o.material){
        o.userData.glbShared = true;                     // 보관소가 같이 쓰는 모델이라는 표시 (방을 바꿔도 GPU에서 안 지워요)
        var arr = Array.isArray(o.material) ? o.material : [o.material];
        arr.forEach(function(m, mi){
          if (cfg.bulbs !== false && m.emissive && m.emissive.r + m.emissive.g + m.emissive.b > .05){   // 빛나는 전구: 기본색이 거의 흰색이라 조명을 받으면 하얗게 떠요
            var bm2 = bulbMat(m.emissive);                                      // → 조명과 상관없이 따뜻한 전구색으로 그려요
            if (Array.isArray(o.material)) o.material[mi] = bm2; else o.material = bm2;
            o.userData.bulb = true;                                             // 복제본에서도 전구를 찾을 수 있게 표시
            return;
          }
          if (cfg.env){ m.envMap = skyEnv; m.envMapIntensity = 1; }
          useSRGB(m);
        });
      }
    });
    var box = cfg.precise ? preciseBox(obj) : new THREE.Box3().setFromObject(obj), size = box.getSize(new THREE.Vector3()), ctr = box.getCenter(new THREE.Vector3());
    if (!(size.y > 0)){ console.error(cfg.file + ' 높이가 0이라 건너뛰어요'); delete glbCache[key]; var w0 = e.waiters; e.waiters = []; w0.forEach(function(f){ f(null); }); return; }
    console.info('[GLB] 로드됨:', cfg.file, '원본 크기', size.x.toFixed(2), size.y.toFixed(2), size.z.toFixed(2));
    e.scene = obj; e.anims = gltf.animations || []; e.size = size; e.ctr = ctr; e.minY = box.min.y; e.ready = true;
    var w = e.waiters; e.waiters = []; w.forEach(function(f){ f(e); });
  }, undefined, function(err){ delete glbCache[key]; console.error('[GLB] ' + cfg.file + ' 로드 실패 (파일 경로/이름, 압축 방식을 확인하세요)', err); var w1 = e.waiters; e.waiters = []; w1.forEach(function(f){ f(null); }); });
}
function glbDouble(e){   // 안에서 벽·천장을 봐야 하는 '양면' 버전 (모양·그림은 공유하고 재질만 따로 복제해서 가벼워요)
  if (e.dbl) return e.dbl;
  var done = {};
  function dm(m){ return done[m.uuid] || (done[m.uuid] = (function(){ var c = m.clone(); c.side = THREE.DoubleSide; useSRGB(c); if (c.envMapIntensity !== undefined) c.envMapIntensity = HOUSE_ENV; c.needsUpdate = true; return c; })()); }
  e.dbl = e.scene.clone(true);
  e.dbl.traverse(function(o){ if (o.isMesh && o.material) o.material = Array.isArray(o.material) ? o.material.map(dm) : dm(o.material); });
  e.dblMats = done;
  return e.dbl;
}
function disposeMats(o, seen){
  if (o.geometry) o.geometry.dispose();
  if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(function(m){
    ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap', 'alphaMap'].forEach(function(k){ if (m[k]) m[k].dispose(); });
    m.dispose();
  });
}
function releaseGlbCache(){   // 우체통·집이 아닌 방으로 가면 보관해 둔 모델을 비워서 메모리를 돌려줘요
  for (var k in glbCache){
    var e = glbCache[k]; if (!e.scene) continue;
    e.scene.traverse(function(o){ disposeMats(o); });
    if (e.dblMats) for (var u in e.dblMats) e.dblMats[u].dispose();
  }
  glbCache = {};
}
function loadGlb(cfg){
  if (!THREE.GLTFLoader){ console.error('GLTFLoader 로드 실패'); if (cfg.onError) cfg.onError(); return; }
  var gen = buildGen;
  if (cfg.env && !skyEnv) skyEnv = makeSkyEnv();
  glbFetch(cfg, function(e){
    if (gen !== buildGen){ console.warn('[GLB] 방이 바뀌어서 버렸어요:', cfg.file); return; }
    if (!e){ if (cfg.onError) cfg.onError(); return; }   // 불러오기 실패   // 로딩 중 방이 바뀌었으면(다시 들어온 경우 포함) 버려요
    var obj = cfg.double ? glbDouble(e) : e.scene, size = e.size, ctr = e.ctr, minY = e.minY;
    var spots = cfg.spots || [[cfg.x, cfg.z]];           // spots: [[x,z],...] 로 같은 모델을 여러 자리에 놓을 수 있어요
    spots.forEach(function(sp, si){
      var inst = obj.clone(true);                        // 보관소 원본은 그대로 두고 복제 (모양·재질은 공유해서 가벼워요)
      var g = new THREE.Group(); g.add(inst);
      inst.position.set(-ctr.x, -minY, -ctr.z);          // 가운데 정렬 + 바닥에 붙이기
      g.scale.setScalar(cfg.h / size.y); g.position.set(sp[0], cfg.dy || 0, sp[1]);
      if (cfg.rot) g.rotation.y = cfg.rot;
      g.userData.keep = true; if (cfg.tag !== undefined) g.userData.tag = cfg.tag; world.add(g);
      g.updateMatrixWorld(true);
      var bl = []; inst.traverse(function(o){ if (o.userData.bulb) bl.push(o); });
      if (bl.length) addBulbGlow(g, bl);                 // 전구마다 빛무리
      if (cfg.solid !== false){                          // 캐릭터가 통과하지 않게 막아요
        // 회전한 집은 '회전 전' 상자를 재서, 집과 같은 각도로 돌린 상자로 막아요 (회전 후 상자를 재면 대각선으로 커져서 허공에 막혀요)
        var rot0 = g.rotation.y; g.rotation.y = 0; g.updateMatrixWorld(true);
        var b = new THREE.Box3().setFromObject(g);
        g.rotation.y = rot0; g.updateMatrixWorld(true);
        var lx0 = (b.min.x + b.max.x) / 2 - g.position.x, lz0 = (b.min.z + b.max.z) / 2 - g.position.z, c0 = Math.cos(rot0), s0 = Math.sin(rot0);
        rectCols.push({rot: rot0, cx: g.position.x + lx0 * c0 + lz0 * s0, cz: g.position.z - lx0 * s0 + lz0 * c0, hx: (b.max.x - b.min.x) / 2, hz: (b.max.z - b.min.z) / 2, m: SOLID_MARGIN});
      }
      if (cfg.onLoad) cfg.onLoad(g, {size: size, s: cfg.h / size.y, si: si, ctr: ctr, minY: minY, anims: e.anims || []});   // 불러온 뒤 하고 싶은 일 (집 정보 저장 등)
    });
  });
}
// ---------- 2. 우체통 ----------
function bench(x, z, rot){
  var g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  bx(2.2, .14, .7, 0x9b6a3a, 0, .55, 0, g); bx(2.2, .5, .1, 0x9b6a3a, 0, .95, -.3, g);
  bx(.12, .55, .6, 0x3a3a3a, -.9, .27, 0, g); bx(.12, .55, .6, 0x3a3a3a, .9, .27, 0, g);
  world.add(g); giftCols.push({x: x, z: z, r: 1.3});
  return g;
}
function benchSeat(x, z, rot){   // 앉을 수 있는 벤치 (벤치 하나에 한 명)
  var idx = chairs.length, g = bench(x, z, rot);
  g.userData.chair = idx; chairGroup.add(g);
  chairs.push({x: x, z: z, th: rot, sy: .55, out: 1.6});   // out: 일어날 때 벤치 앞으로 나오는 거리
}
// ---- 우체통 장소: 가운데 우체통 둘레에 집 5채 ----
// 집을 만들 때마다 file에 glb 이름만 넣으면 돼요 (null이면 빈 자리). color는 그 집 앞 작은 우편함 색이에요.
// mb: {x, z} 우편함을 직접 옮기고 싶을 때만 (집 중심 기준, x 오른쪽, z 현관 앞). 없으면 계단 옆에 자동 배치
// h: 그 집만 키(칸)를 따로 주고 싶을 때 (없으면 POST_HOUSE_H)
// dy: 그 집만 위아래로 미세조정 (m). 아직 떠 있으면 -0.3 처럼 마이너스, 땅에 박히면 +로
// ▼ 집 안으로 들어가기 (집 앞에서 집을 누르거나 '들어가기' 버튼) — 아래 값은 모두 선택이에요
//  inside: 집 안쪽 맵으로 쓸 glb (없으면 위의 file을 그대로 써요)
//  name: 들어가기 버튼에 보일 이름 (없으면 '집 1', '집 2' ...)
//  ih: 집 안에서의 집 키(m). 기본은 (h 또는 POST_HOUSE_H) × HOUSE_IN_SCALE(4배). 벽·계단 감지도 같이 커져요
//  spawn: {x, z} 시작 자리 (glb 원본 좌표). 없으면 HOUSE_SHELL.spawn (문 안쪽)
//  벽·바닥·문 감지는 5채 모두 같은 HOUSE_SHELL을 써요 (아래 '3. 집 안' 부분)
var POST_HOUSES = [
  // file이 null이면 집 모델 없이 같은 자리에 우편함만 놓여요
  {file: 'cabin_dodam_nolight.glb', color: 0x3950a1, name: '도담이네'},   // Dazzling Blue  #3950a1 — 하도담
  {file: 'cabin_nado_nolight.glb', color: 0xb4a0c9, name: '노트네'},      // Lilac Breeze   #B4A0C9 — note
  {file: 'cabin_nolight.glb', color: 0x7f0021, name: '오드네'},           // Burgundy       #7f0021 — OD
  {file: 'cabin_sia_nolight.glb', color: 0x000000, name: '시아네'},        // Black          #000000 — 시아
  {file: 'cabin_sori_nolight.glb', color: 0xff99cc, name: '소리네'}       // Pink           #FF99CC — SORI
];
var POST_HOUSE_SCALE = 1.5;   // 밖에서 본 집 크기 배율 (집 안 크기는 그대로)
var POST_HOUSE_R = 28, POST_HOUSE_H = 8;   // 우체통에서 집까지 거리 / 집 키(칸, 1칸=1m)
function postHouseSpot(i){   // i번째 집 자리: 뒤쪽 가운데부터 72°씩. 현관(+z)이 우체통을 바라봐요
  var a = i / POST_HOUSES.length * Math.PI * 2, x = MAIL_POS.x + Math.sin(a) * POST_HOUSE_R, z = MAIL_POS.z - Math.cos(a) * POST_HOUSE_R;
  return {x: x, z: z, rot: Math.atan2(MAIL_POS.x - x, MAIL_POS.z - z)};
}
function nearHouseSlot(x, z){   // 집 자리 근처에는 나무·눈더미를 안 심어요
  for (var i = 0; i < POST_HOUSES.length; i++){ var sp = postHouseSpot(i); if (Math.hypot(x - sp.x, z - sp.z) < 15) return true; }
  return false;
}
function smallMailbox(x, z, rot, col){
  var g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  cyl(.08, .08, 1.4, 0x6b4a2f, 0, .7, 0, g); bx(1.1, .8, .8, col, 0, 1.6, 0, g);
  var r2 = put(new THREE.CylinderGeometry(.4, .4, 1.1, 10, 1, false, 0, Math.PI), cm(col), 0, 2.0, 0, g); r2.rotation.z = Math.PI / 2;
  bx(.7, .08, .04, 0x111111, 0, 1.75, .42, g);
  world.add(g); giftCols.push({x: x, z: z, r: .8});
}
function buildPostman(){   // 마을 가운데 우체부 NPC (누르거나 가까이 가면 편지를 쓸 수 있어요)
  var NAVY = 0x27457a, RED = 0xd8343a, SK = 0xffdcb8, DARK = 0x222222, BAG = 0x8a5a32;
  var g = new THREE.Group(); g.position.set(MAIL_POS.x, 0, MAIL_POS.z); g.scale.setScalar(1.35);
  [-.24, .24].forEach(function(x){ cyl(.17, .17, .8, 0x2b2f3a, x, .5, 0, g); bx(.34, .18, .5, DARK, x, .09, .08, g); });   // 다리·신발
  cyl(.4, .52, 1.05, NAVY, 0, 1.4, 0, g);                                     // 제복
  [1.2, 1.45, 1.7].forEach(function(y){ sph(.05, 0xf2c230, 0, y, .49 - (y - 1.2) * .11, g); });   // 단추
  cyl(.12, .11, .85, NAVY, -.55, 1.45, 0, g).rotation.z = -.25; sph(.13, SK, -.66, 1.03, 0, g);    // 왼팔
  cyl(.12, .11, .7, NAVY, .55, 1.55, .2, g).rotation.set(-.8, 0, .25); sph(.13, SK, .64, 1.33, .46, g);   // 편지를 든 팔
  bx(.55, .36, .05, 0xd9b77e, .64, 1.42, .6, g);                                            // 편지 봉투
  var env = signPlane(.55, .36, 220, 144, function(c, w, h){
    c.fillStyle = '#f1d6a2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#9a7443'; c.lineWidth = 5; c.lineJoin = 'round'; c.strokeRect(3, 3, w - 6, h - 6);
    c.beginPath(); c.moveTo(4, h - 4); c.lineTo(88, 66); c.moveTo(w - 4, h - 4); c.lineTo(132, 66); c.stroke();   // 아래 접힌 선
    c.fillStyle = '#f8e4ba'; c.beginPath(); c.moveTo(4, 4); c.lineTo(w / 2, 90); c.lineTo(w - 4, 4); c.closePath(); c.fill(); c.stroke();   // 봉투 뚜껑
    c.fillStyle = '#c8323a'; c.beginPath(); c.moveTo(110, 108); c.bezierCurveTo(78, 88, 88, 62, 110, 78); c.bezierCurveTo(132, 62, 142, 88, 110, 108); c.fill();   // 하트 스티커
  });
  env.position.set(.64, 1.42, .627); g.add(env);
  sph(.46, SK, 0, 2.35, 0, g);                                                // 머리
  [-.16, .16].forEach(function(x){ sph(.055, DARK, x, 2.4, .43, g); sph(.08, 0xff9ab0, x * 1.8, 2.24, .38, g); });
  cyl(.42, .47, .3, NAVY, 0, 2.74, 0, g); cyl(.48, .48, .07, RED, 0, 2.62, 0, g); bx(.55, .06, .3, DARK, 0, 2.6, .46, g);   // 모자
  bx(.3, .6, .6, BAG, -.62, .95, .1, g); bx(.33, .2, .63, 0x6b4224, -.62, 1.22, .1, g);              // 우편 가방
  bx(.09, 1.5, .05, BAG, -.05, 1.5, .5, g).rotation.z = -.65;                  // 가방끈 (반대쪽 어깨에서 가방으로)
  var sign = signPlane(1.3, .46, 256, 90, function(c, w, h){
    c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c0262d'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8);
    c.fillStyle = '#c0262d'; c.textAlign = 'center'; c.font = '800 46px ' + FONT_KO; c.fillText('우체부', w / 2, 61);
  });
  sign.material.side = THREE.DoubleSide; sign.position.set(0, 3.35, 0); g.add(sign);
  // 우체부 오른쪽의 작은 빨간 우체통 (예전 큰 우체통을 줄인 모양, 눌러도 편지 쓰기)
  var RED2 = 0xd8343a, DR = 0x9c2228, mb = new THREE.Group();
  mb.position.set(2.6 / 1.35, 0, 0); mb.scale.setScalar(.55 / 1.35); g.add(mb);
  bx(3.8, .3, 2.8, DR, 0, .15, 0, mb); bx(3.2, 4.0, 2.4, RED2, 0, 2.3, 0, mb);
  var roof = put(new THREE.CylinderGeometry(1.2, 1.2, 3.2, 18, 1, false, 0, Math.PI), cm(RED2), 0, 4.3, 0, mb); roof.rotation.z = Math.PI / 2;
  bx(2.2, .28, .12, 0x111111, 0, 3.6, 1.24, mb); bx(2.0, 1.3, .1, DR, 0, 1.2, 1.22, mb); sph(.1, 0xf2c230, .7, 1.2, 1.3, mb);
  var ms = signPlane(2.4, .8, 512, 170, function(c, w, h){
    c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c0262d'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#c0262d'; c.textAlign = 'center'; c.font = '800 96px ' + FONT_KO; c.fillText('우체통', w / 2, 118);
  });
  ms.position.set(0, 2.4, 1.23); mb.add(ms);
  // 돌길이 모이는 곳을 덮는 둥근 돌 광장 (윗면이 돌길보다 살짝 높아요)
  put(new THREE.CylinderGeometry(5, 5.1, .09, 40), cm(0xbdb6ab), MAIL_POS.x, .045, MAIL_POS.z);
  for (var k = 0; k < 36; k++){   // 가장자리 돌 테두리
    var ka = k / 36 * Math.PI * 2;
    var st = put(new THREE.CylinderGeometry(.46, .5, .12, 7), cm(k % 2 ? 0xa9a39b : 0x948f89), MAIL_POS.x + Math.sin(ka) * 5, .06, MAIL_POS.z + Math.cos(ka) * 5);
    st.rotation.y = ka + k;
  }
  g.userData.keep = true; world.add(g); mailGroup = g;
  giftCols.push({x: MAIL_POS.x, z: MAIL_POS.z, r: 1.3}, {x: MAIL_POS.x + 2.6, z: MAIL_POS.z, r: 1.2});
}
// 집 glb 원본 좌표에서 계단(deck_stairs): x -6.84 ~ -4.75, 앞 끝 z 9.64 (5채 공통)
var STAIR_RIGHT_X = -4.75, STAIR_FRONT_Z = 9.64;
var MAILBOX_SIDE = 1.0, MAILBOX_FRONT = 0.8;   // 계단 오른쪽으로 / 계단 끝보다 앞으로 띄우는 거리(m)
function mailboxByStairs(g, info, hs){
  var m = hs.mb || {x: (STAIR_RIGHT_X - info.ctr.x) * info.s + MAILBOX_SIDE, z: (STAIR_FRONT_Z - info.ctr.z) * info.s + MAILBOX_FRONT};
  var r = g.rotation.y, c = Math.cos(r), sn = Math.sin(r);
  smallMailbox(g.position.x + m.x * c + m.z * sn, g.position.z - m.x * sn + m.z * c, r, hs.color);
}
function stonePath(g, info, seed){   // 우체부에서 그 집 계단 앞까지 자연스럽게 휘는 돌길
  var r = g.rotation.y, c = Math.cos(r), sn = Math.sin(r);
  var lx = (STAIR_RIGHT_X - 1.05 - info.ctr.x) * info.s, lz = (STAIR_FRONT_Z - info.ctr.z) * info.s + .5;   // 계단 가운데 앞
  var V = function(x, z){ return new THREE.Vector3(x, 0, z); };
  var end = V(g.position.x + lx * c + lz * sn, g.position.z - lx * sn + lz * c);
  var dir = V(g.position.x - MAIL_POS.x, g.position.z - MAIL_POS.z).normalize();
  var start = V(MAIL_POS.x, MAIL_POS.z).addScaledVector(dir, 2);
  var curve = new THREE.CubicBezierCurve3(start, start.clone().addScaledVector(dir, 6), end.clone().add(V(sn * 7, c * 7)), end);
  var rnd = seeded(101 + seed), grp = new THREE.Group(), n = Math.max(2, Math.round(curve.getLength() / .8));
  var geo = new THREE.CylinderGeometry(.42, .46, .07, 7), cols = [0xa9a39b, 0xbdb6ab, 0x948f89];
  for (var i = 0; i <= n; i++){
    var p = curve.getPointAt(i / n), t = curve.getTangentAt(i / n);
    [-.42, .42].forEach(function(side){
      var off = side + (rnd() - .5) * .3, along = (rnd() - .5) * .3 + (side > 0 ? .3 : 0);
      var m = put(geo, cm(cols[Math.floor(rnd() * 3)]), p.x - t.z * off + t.x * along, .035, p.z + t.x * off + t.z * along, grp);
      m.rotation.y = rnd() * Math.PI; m.scale.set(.75 + rnd() * .45, 1, .65 + rnd() * .4);
    });
  }
  grp.userData.keep = true; world.add(grp); mergeKids(grp);
}
function snowForest(){   // 마을을 둘러싼 눈 덮인 숲 (집 뒤쪽 45m부터 바깥으로)
  var rnd = seeded(77), greens = [0x2f5d46, 0x3f6f3a, 0x6f8f4e, 0x8aa86a, 0x4f7f78, 0x36584f, 0x9bb8a8];
  [44, 49, 54, 59, 64, 69, 74, 79, 84].forEach(function(ring, ri){
    var n = Math.floor(Math.PI * 2 * ring / 4.6);
    for (var i = 0; i < n; i++){
      var a = (i + ri * .37 + (rnd() - .5) * .6) / n * Math.PI * 2, r = ring + (rnd() - .5) * 3;
      var x = MAIL_POS.x + Math.sin(a) * r, z = MAIL_POS.z - Math.cos(a) * r;
      var k = .7 + rnd() * 1.2, leaf = cm(greens[Math.floor(rnd() * greens.length)]);
      var g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(k); g.rotation.y = rnd() * Math.PI;
      put(new THREE.CylinderGeometry(.25, .3, 1, 6), trunkM, 0, .5, 0, g);
      for (var j = 0; j < 3; j++){
        var R = 1.7 - j * .4, y = 1.8 + j * 1.1;
        put(new THREE.ConeGeometry(R, 1.8, 7), leaf, 0, y, 0, g);
      }
      snowCaps(g); world.add(g);
      if (Math.hypot(x, z) < 88) giftCols.push({x: x, z: z, r: .5 * k});
    }
  });
}
function buildGaps(leafM){   // 집과 집 사이: 나무 3그루 + 가로등 + 벤치
  var n = POST_HOUSES.length;
  chairGroup = new THREE.Group(); chairGroup.userData.keep = true; world.add(chairGroup);
  for (var i = 0; i < n; i++){
    var a = (i + .5) / n * Math.PI * 2, ux = Math.sin(a), uz = -Math.cos(a);
    var at = function(r, side){ return {x: MAIL_POS.x + ux * r - uz * side, z: MAIL_POS.z + uz * r + ux * side}; };
    [[31, -3.6], [33, 0], [31, 3.6]].forEach(function(t){ var p = at(t[0], t[1]); snowCaps(tree(leafM, p.x, p.z, 1.1)); giftCols.push({x: p.x, z: p.z, r: .9}); });
    var l = at(26, 2.6), b = at(26, -.6);
    lamp(l.x, l.z); lampGlow(l.x, l.z); giftCols.push({x: l.x, z: l.z, r: .5});
    benchSeat(b.x, b.z, Math.atan2(MAIL_POS.x - b.x, MAIL_POS.z - b.z));
  }
}
function nearGap(x, z){   // 사이 공간에는 랜덤 나무·눈더미를 안 심어요
  var n = POST_HOUSES.length;
  for (var i = 0; i < n; i++){
    var a = (i + .5) / n * Math.PI * 2;
    if (Math.hypot(x - MAIL_POS.x - Math.sin(a) * 30, z - MAIL_POS.z + Math.cos(a) * 30) < 8) return true;
  }
  return false;
}
function buildPost(leafM){
  nightPool = softMat('255,196,110', .6); nightHalo = softMat('255,220,140', .85, 'SpriteMaterial');
  crescentMoon();
  var winMat = new THREE.MeshBasicMaterial({color: 0xffc766, side: THREE.DoubleSide, transparent: true, opacity: .25, blending: THREE.AdditiveBlending, depthWrite: false, fog: false});   // 속이 비치는 노란 창문 빛 (opacity를 키우면 더 밝아져요)
  lightPool(softMat('220,232,255', .35), MAIL_POS.x, MAIL_POS.z, 4.2, .08);   // 우체부 주변 은은한 빛
  buildPostman();

  lamp(-4.4, -8.5); lamp(4.4, -8.5); lampGlow(-4.4, -8.5); lampGlow(4.4, -8.5);
  giftCols.push({x: -4.4, z: -8.5, r: .5}, {x: 4.4, z: -8.5, r: .5});
  // 우체부 왼쪽에 쌓은 소포 [x, y(바닥 높이), z, 크기, 색]
  [[-1.9, 0, -8, 1.1, 0xb98a58], [-3.1, 0, -8.2, 1.0, 0xc99a68], [-2.5, .84, -8.1, .9, 0xa87848]].forEach(function(p){
    var s = p[3], y = p[1] + s * .4;
    bx(s, s * .8, s, p[4], p[0], y, p[2]); bx(s * .2, s * .82, s * 1.02, 0xf2e6c8, p[0], y, p[2]);
  });
  giftCols.push({x: -1.9, z: -8, r: .75}, {x: -3.1, z: -8.2, r: .7});
  var g0 = buildGen, need = 0, done = 0;
  POST_HOUSES.forEach(function(h){ if (h.file) need++; });   // 불러올 집 개수
  function oneDone(){   // 집 하나 도착(또는 실패). 전부 끝나면 로딩 화면을 닫고 이동·버튼이 다시 움직여요
    if (g0 !== buildGen) return;
    done++;
    if (done === 2) $('loadTxt').textContent = nextPostMsg();   // 집 2개가 로딩되면 한 번 바꿔요
      if (done < need) return;
        setTimeout(function(){ if (g0 === buildGen) hideLoading(); }, 350);   // 첫 화면이 그려질 시간을 잠깐 줘요
  }
  if (need) showLoading(postMsg || nextPostMsg()); else hideLoading();
  POST_HOUSES.forEach(function(hs, i){   // 집 + 계단 옆 작은 우편함
    var sp = postHouseSpot(i);
    var wait = 0;   // 로딩 화면이 가려 주니까 한꺼번에 불러와요
    if (hs.file) setTimeout(function(){ if (g0 !== buildGen) return; try { loadGlb({file: hs.file, spots: [[sp.x, sp.z]], rot: sp.rot, h: (hs.h || POST_HOUSE_H) * POST_HOUSE_SCALE, dy: (hs.dy || 0) * POST_HOUSE_SCALE, precise: true, env: true, bulbs: false,
      tag: i, onLoad: function(g, info){ houseInfo[i] = {g: g, x: sp.x, z: sp.z, rot: sp.rot, hw: info.size.x * info.s / 2, hd: info.size.z * info.s / 2}; houseGroups.push(g); mailboxByStairs(g, info, hs); stonePath(g, info, i); lightWindows(g, winMat);
        g.traverse(function(o){ [].concat(o.material || []).forEach(function(m){ if (m.envMap) m.envMapIntensity = .28; }); });   // 밤: 집에 비치는 하늘빛 줄이기
        var door = houseDoor(i), pm = softMat('255,190,95', .55), pool = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), pm);   // 현관 앞 노란 불빛
        pool.rotation.x = -Math.PI / 2; pool.position.set(door.x, .1, door.z); pool.userData.keep = true; world.add(pool);
        oneDone(); }, onError: oneDone}); } catch(e){ console.error(hs.file, e); oneDone(); } }, wait);
  });
  buildGaps(leafM);
  snowForest();
  var rnd = seeded(31);
  for (var v = 0; v < 40; v++){ var b3 = rnd() * Math.PI * 2, r4 = 36 + rnd() * 44, ms = .8 + rnd() * 1.2; if (!nearHouseSlot(Math.cos(b3) * r4, Math.sin(b3) * r4) && !nearGap(Math.cos(b3) * r4, Math.sin(b3) * r4)) snowmound(Math.cos(b3) * r4, Math.sin(b3) * r4, ms); }
}

// ---------- 3. 집 안 (우체통 방의 집을 눌러서 들어가는 새 맵) ----------
// 집마다 서버에 진짜 방(house1~house5)이 있어요. 들어가기 = 그 방에 접속, 나가기 = 우체통 방에 다시 접속.
// 같은 집에 있는 사람끼리 보이고 채팅도 그 집 안에서만 오가요. 우체통 방 서버가 끊겨도 집 방은 따로 돌아가요.
var inHouse = -1, houseInfo = {}, houseGroups = [], houseG = null, houseExitPos = null, houseReturn = null, pendingSpawn = null;
var HOUSE_NEAR_R = 9;                    // 현관 앞에서 이 거리 안이면 '들어가기' 버튼이 떠요
var HOUSE_LAMP = .4, HOUSE_ENV = .2;     // 집 안 전등 세기(1층; 2층은 85%) / 주변 하늘이 가구에 비치는 반사 세기 (처음 값: 1, 1 → 한 번 줄여 .7, .6 → 지금 .4, .2)
var HOUSE_R = .3;                        // 캐릭터 몸 반지름(m): 벽에서 이만큼 떨어져 막혀요
var HOUSE_IN_SCALE = 4;                  // 집 안 맵에서 집을 바깥보다 몇 배로 키울지 (벽·계단 감지도 같이 커져요)
var houseM = null, houseLift = 0;
// 집 조명 2개는 처음부터 장면에 달아 두고, 집 밖에서는 밝기만 0으로 해요. (조명 개수가 바뀌면 모든 재질의 화면 처리(셰이더)가 다시 만들어져서 방을 드나들 때 크게 끊겨요)
var hLight1 = new THREE.PointLight(0xffd9a0, 0, 80, 1.2), hLight2 = new THREE.PointLight(0xffe2b8, 0, 80, 1.2);
scene.add(hLight1); scene.add(hLight2);        // 집 안 변환 정보 / 지금 바닥 높이(m, 2층이면 위로 올라가요)
var HOUSE_HIDE_DOOR = false;             // true면 문짝을 숨겨서 문이 열린 것처럼 보여요 (문은 어차피 통과돼요)
// ▼ 집 5채는 벽·바닥·문 위치가 모두 같아서, 감지는 한 번만 정의해서 5채에 똑같이 써요. (좌표는 glb 파일 원본 단위, 마커가 아니라 숫자예요)
//   · 레이캐스트를 안 써서 가볍고, 카메라는 전혀 건드리지 않아요
//   · walls: 집 벽 [x0, z0, x1, z1] — 문 자리도 막혀 있어서 문을 통과할 수 없어요
//   · deck: 걸어 다닐 수 있는 데크 가장자리 (밖은 낭떠러지)
//   · floorY: 바닥(데크 윗면) 높이 / spawn: 집 안에서 처음 서는 자리(문 안쪽) / door: 문 위치 / exit: 이 자리 가까이 가면 '밖으로 나가기'가 떠요(문 안쪽)
var HOUSE_SHELL = {
  floorY: 1.76,
  deck: {x0: -8.0, x1: 8.0, z0: -6.4, z1: 7.9},
  walls: [
    [-4.2, -4.85, -3.7, 4.85], // 서쪽 벽 (문도 막혀 있어요 — 문 앞에서 '밖으로 나가기'로만 나가요)
    [3.9, -4.85, 4.3, 4.85],   // 동쪽 벽
    [-4.2, -4.85, 4.3, -4.5],  // 북쪽(뒤) 벽
    [-4.2, 4.5, 4.3, 4.85]     // 남쪽(앞) 벽
  ],
  floor2Y: 6.24,                                           // 2층 바닥 높이
  stair: {x0: 1.3, x1: 2.64, zb: 2.86, zt: -3.5, y0: 2.24, z0: 2.19, slope: .70},   // 계단: 폭(x0~x1), 아래 끝(zb, 남쪽)·위 끝(zt, 북쪽), 높이 = y0 + (z0 - z) * slope
  f2: {x0: -3.45, x1: 3.45, z0: -4.22, z1: 4.12, holeZ1: -.3},                       // 2층 바닥 범위, 계단 구멍의 남쪽 끝
  door: {x: -3.9, z: 2.0},
  spawn: {x: -2.6, z: 2.0},    // 문 안쪽(집 내부)에서 시작
  exit: {x: -3.5, z: 2.0}      // 문 안쪽 — 이 근처에서 '밖으로 나가기'
};
function houseName(i){ return POST_HOUSES[i].name || ('집 ' + (i + 1)); }
function houseDoor(i){   // i번째 집 현관 앞 바깥 자리 (집 모델이 불러와진 뒤에만 있어요)
  var inf = houseInfo[i]; if (!inf) return null;
  var d = inf.hd + 2.5;
  return {x: inf.x + Math.sin(inf.rot) * d, z: inf.z + Math.cos(inf.rot) * d, rot: inf.rot};
}
function nearHouse(){   // 지금 현관 가까이에 있는 집 번호 (없으면 -1)
  for (var i = 0; i < POST_HOUSES.length; i++){
    var d = houseDoor(i);
    if (d && Math.hypot(player.position.x - d.x, player.position.z - d.z) < HOUSE_NEAR_R) return i;
  }
  return -1;
}
function updateHouseUI(){}   // (예전에 항상 떠 있던 나가기 버튼은 없앴어요 — 이제 문 가까이 가면 나가기 버튼이 떠요)
function enterHouse(i){
  if (inHouse >= 0 || curId !== 'post' || !joined || uiOpen || busy) return;
  var hs = POST_HOUSES[i], d = houseDoor(i);
  if (!hs || !hs.file || !d){ toast('아직 들어갈 수 없는 집이에요'); return; }
  if (Math.hypot(player.position.x - d.x, player.position.z - d.z) > HOUSE_NEAR_R + 3){ toast('집 현관 앞으로 가서 눌러 주세요 🏠'); return; }
  houseReturn = {x: d.x, z: d.z, rot: d.rot};
  toast('🏠 ' + houseName(i) + '에 들어가는 중...', 2500);
  enter('house' + (i + 1));   // 집 방에 접속 (성공하면 enter()가 집 안 맵을 만들어요)
}
function leaveHouse(){
  if (inHouse < 0 || busy) return;
  var r = houseReturn || {x: 0, z: 6, rot: 0};
  pendingSpawn = {x: r.x, z: r.z, rot: r.rot};   // 우체통 방에 들어가면 이 자리(집 현관 앞)에 서요
  toast('밖으로 나가는 중...', 2500);
  enter('post');
}
function buildHouse(i){
  var hs = POST_HOUSES[i], H = hs.ih || (hs.h || POST_HOUSE_H) * HOUSE_IN_SCALE;
  loadGlb({file: hs.inside || hs.file, x: 0, z: 0, h: H, precise: true, env: true, bulbs: false, double: true, solid: false,
    onLoad: function(g, info){ houseReady(i, g, info); }});
}
function houseReady(i, g, info){   // 집 모델이 불러와지면: 바닥을 y=0에 맞추고, 벽·계단 감지를 만들고, 시작 자리에 서요
  if (inHouse !== i) return;   // 그 사이 다른 방으로 옮겼으면 버려요
  var hs = POST_HOUSES[i], sh = hs.shell || HOUSE_SHELL, s = info.s;
  function gx(X){ return (X - info.ctr.x) * s; }   // glb 원본 좌표 → 화면 좌표
  function gz(Z){ return (Z - info.ctr.z) * s; }
  function mk(x0, z0, x1, z1){ return {x0: gx(x0), z0: gz(z0), x1: gx(x1), z1: gz(z1), m: HOUSE_R}; }
  function outside(r, B){   // 사각형 r 바깥으로는 못 나가게: 바깥쪽에 큰 막힘 4개
    return [mk(r.x0 - B, r.z0 - B, r.x0, r.z1 + B), mk(r.x1, r.z0 - B, r.x1 + B, r.z1 + B), mk(r.x0, r.z0 - B, r.x1, r.z0), mk(r.x0, r.z1, r.x1, r.z1 + B)];
  }
  houseG = g;
  g.position.y -= (sh.floorY - info.minY) * s; g.updateMatrixWorld(true);   // 바닥(데크 윗면)이 y=0이 되게 내려요
  var gnd = new THREE.Mesh(new THREE.CircleGeometry(96, 96), cm(THEMES.post.ground));   // 창밖 바닥: 우체통 맵과 같은 눈 덮인 땅 (집 기둥 아래 높이)
  gnd.rotation.x = -Math.PI / 2; gnd.position.y = -(sh.floorY - info.minY) * s; gnd.userData.keep = true; world.add(gnd);
  var st = sh.stair, f2 = sh.f2;
  var railL = mk(st.x0 - .4, st.zt - .1, st.x0, st.zb), railR = mk(st.x1, st.zt - .1, st.x1 + .4, st.zb);   // 계단 양옆 난간
  var rects = {1: [], 2: [], S: [railL, railR]};
  sh.walls.forEach(function(w){ rects[1].push(mk(w[0], w[1], w[2], w[3])); });                       // 1층: 벽 (문 자리는 비어 있음)
  // 1층에서는 계단 밑을 자유롭게 지나다닐 수 있어요 (층은 '입구를 지날 때'만 바뀌니까 옆을 열어도 계단으로 새지 않아요).
  // 다만 계단 앞쪽은 계단이 낮아서 머리가 계단에 박히니까, 키가 들어가는 높이가 안 되는 앞부분(lowZ보다 남쪽)만 막아요.
  var lowZ = Math.min(st.zb - .3, st.z0 + (st.y0 - (sh.floorY + 1.9 / s + .45)) / st.slope);
  rects[1] = rects[1].concat(outside(sh.deck, 200), [mk(st.x0 - .4, lowZ, st.x0, st.zb), mk(st.x1, lowZ, st.x1 + .4, st.zb), mk(st.x0, lowZ, st.x1, st.zb - .26)]);   // 데크 가장자리 + 계단 앞 낮은 부분
  rects[2] = outside(f2, 200).concat([mk(st.x0 - .4, st.zt + .2, st.x0, f2.holeZ1), mk(st.x1, st.zt + .2, st.x1 + .4, f2.holeZ1),   // 2층: 바닥 가장자리 + 계단 구멍 난간(위쪽 입구만 열려 있어요)
    mk(st.x0 - .4, f2.holeZ1, st.x1 + .4, f2.holeZ1 + .2)]);
  houseM = {s: s, cx: info.ctr.x, cz: info.ctr.z, sh: sh, lv: 1, rects: rects};
  rectCols = rects[1]; houseLift = 0;
  if (HOUSE_HIDE_DOOR) g.traverse(function(o){ if (o.name === 'Door') o.visible = false; });
  hLight1.distance = hLight2.distance = Math.max(80, s * 30);   // 집이 커진 만큼 빛이 닿는 거리도
  hLight1.intensity = HOUSE_LAMP; hLight1.position.set(gx(0), (4.4 - sh.floorY) * s, gz(0));                              // 1층 조명
  hLight2.intensity = HOUSE_LAMP * .85; hLight2.position.set(gx(0), (sh.floor2Y + 1.6 - sh.floorY) * s, gz(0));               // 2층 조명
  var sp = hs.spawn || sh.spawn;
  player.position.set(gx(sp.x), 0, gz(sp.z));
  facing = Math.atan2(gx(sh.door.x) - player.position.x, gz(sh.door.z) - player.position.z);   // 시작할 때 문 쪽을 바라봐요 (카메라는 이때 한 번만 맞추고, 그 뒤로는 내 마음대로예요)
  player.rotation.y = facing; yaw = facing + Math.PI; lastSent = '';
  houseExitPos = {x: gx(sh.exit.x), z: gz(sh.exit.z)};
}
function houseSetLevel(lv){ houseM.lv = lv; rectCols = houseM.rects[lv]; }   // 1층 / 2층 / 계단(S)마다 막히는 곳이 달라요
function houseStep(dt, px0, pz0){   // 매 프레임: 계단 입구를 지나면 계단 상태로, 끝에서 벗어나면 1층·2층으로 바꾸고 바닥 높이를 맞춰요
  var M = houseM, sh = M.sh, st = sh.stair;
  var X = player.position.x / M.s + M.cx, Z = player.position.z / M.s + M.cz, Z0 = pz0 / M.s + M.cz;
  var inX = X > st.x0 && X < st.x1;
  if (M.lv === 'S'){
    if (Z > st.zb + .1) houseSetLevel(1); else if (Z < st.zt - .1) houseSetLevel(2);
  } else if (M.lv === 1){
    if (inX && Z0 >= st.zb && Z < st.zb) houseSetLevel('S');         // 계단 아래 입구로 들어섬
  } else {
    if (inX && Z0 <= st.zt && Z > st.zt) houseSetLevel('S');         // 2층 계단 위 입구로 들어섬 (내려가기)
  }
  var rawY = M.lv === 1 ? sh.floorY : M.lv === 2 ? sh.floor2Y : Math.max(sh.floorY, Math.min(sh.floor2Y, st.y0 + (st.z0 - Z) * st.slope));
  var target = (rawY - sh.floorY) * M.s;
  houseLift += (target - houseLift) * Math.min(1, dt * 14);
}

// ---------- 4. 카페 (건물 안) ----------
function chairModel(stool){
  var g = new THREE.Group();
  if (stool){ cyl(.38, .38, .12, 0x9b3a2c, 0, .82, 0, g); cyl(.06, .06, .75, 0x3a3a3a, 0, .4, 0, g); cyl(.3, .34, .06, 0x3a3a3a, 0, .03, 0, g); }
  else {
    bx(.8, .1, .8, 0xc98f5a, 0, .72, 0, g); bx(.8, .9, .1, 0xb57a48, 0, 1.22, -.36, g);
    [[-.34, -.34], [.34, -.34], [-.34, .34], [.34, .34]].forEach(function(p){ bx(.08, .68, .08, 0x7a4a2a, p[0], .34, p[1], g); });
  }
  return g;
}
function addChair(x, z, th, stool){
  var idx = chairs.length, g = chairModel(stool);
  g.position.set(x, 0, z); g.rotation.y = th; g.userData.chair = idx; chairGroup.add(g);
  chairs.push({x: x, z: z, th: th, sy: stool ? .58 : .47}); giftCols.push({x: x, z: z, r: .45});
}
function seatAt(x, z, th, g, out){   // 만든 의자 모양(g)을 앉을 수 있는 자리로 등록해요
  g.position.set(x, 0, z); g.rotation.y = th; g.userData.chair = chairs.length; chairGroup.add(g);
  chairs.push({x: x, z: z, th: th, sy: .47, out: out});
}
function groupTable(tx, tz){   // 원목 단체석 8자리
  var TOP = 0x8a5a30, LEG = 0x5a3a22;
  bx(8.4, .22, 2.9, TOP, tx, 1.3, tz);
  [-2.9, 2.9].forEach(function(x){ bx(.3, 1.19, 2, LEG, tx + x, .6, tz); });
  bx(5.8, .2, .25, LEG, tx, .3, tz);
  [-2.2, 1.8].forEach(function(x){ bx(.8, .04, .55, 0x9aa0a8, tx + x, 1.43, tz); bx(.8, .5, .04, 0x9aa0a8, tx + x, 1.68, tz - .28); });   // 노트북
  cyl(.14, .14, .34, 0x5b4636, tx, 1.58, tz); cyl(.12, .1, .16, 0xffffff, tx + .4, 1.49, tz + .2);
  rectCols.push({x0: tx - 4.2, x1: tx + 4.2, z0: tz - 1.45, z1: tz + 1.45});
  [-3, -1, 1, 3].forEach(function(x){
    [-1, 1].forEach(function(side){
      var g = new THREE.Group(), W = 0x7a4a26;
      bx(.85, .12, .8, 0x9b6a3a, 0, .72, 0, g); bx(.95, .24, .12, W, 0, 1.45, -.38, g);
      [-.43, .43].forEach(function(a){ bx(.1, .1, .8, W, a, 1.12, 0, g); bx(.08, 1.45, .08, W, a, .73, -.36, g); bx(.08, 1.1, .08, W, a, .55, .32, g); });
      var cz = tz + side * 2.05; seatAt(tx + x, cz, side < 0 ? 0 : Math.PI, g); giftCols.push({x: tx + x, z: cz, r: .45});
    });
  });
}
function sofa(x, z, th, n){   // 흰 패브릭 소파 (n인용, 칸마다 한 명)
  var W = 1.4, c = Math.cos(th), sn = Math.sin(th), CLOTH = 0xf1ebdf, WOOD = 0xb57a48;
  for (var i = 0; i < n; i++){
    var off = (i - (n - 1) / 2) * W, g = new THREE.Group();
    bx(W - .04, .36, 1.3, CLOTH, 0, .54, 0, g); bx(W - .04, .95, .35, CLOTH, 0, 1.18, -.52, g); bx(W, .14, 1.35, WOOD, 0, .3, 0, g);
    [[0, -1], [n - 1, 1]].forEach(function(e){ if (i !== e[0]) return; var a = e[1] * (W / 2 + .1); bx(.18, .1, 1.35, WOOD, a, 1.0, 0, g); bx(.12, 1, .12, WOOD, a, .5, .55, g); bx(.12, 1, .12, WOOD, a, .5, -.55, g); });
    seatAt(x + off * c, z - off * sn, th, g, 1.5);
  }
  var hw = n * W / 2 + .2, side = Math.abs(sn) > .5;
  rectCols.push({x0: x - (side ? .7 : hw), x1: x + (side ? .7 : hw), z0: z - (side ? hw : .7), z1: z + (side ? hw : .7)});
}
function sofaZone(x, z){   // 소파석 5자리: 3인 + 2인이 타원 테이블을 사이에 두고 마주 봐요
  sofa(x + 2.3, z, -Math.PI / 2, 3); sofa(x - 2.3, z, Math.PI / 2, 2);
  [-.9, .9].forEach(function(a){ cyl(.65, .65, .1, 0xfdfbf6, x, .82, z + a); cyl(.07, .05, .8, 0xb57a48, x, .4, z + a); });
  bx(1.3, .1, 1.8, 0xfdfbf6, x, .82, z);
}
function wallBar(x, wz){   // 입구 벽 1인석 7자리: 원목 선반 테이블 + 나무 스툴 (x: 가운데, wz: 벽 위치)
  var W = 0xb98250, z = wz - .55, i;
  bx(14, .14, 1.1, W, x, 1.45, z);
  [-6.93, 6.93].forEach(function(a){ bx(.14, 1.4, 1.1, W, x + a, .7, z); });
  rectCols.push({x0: x - 7, x1: x + 7, z0: wz - 1.1, z1: wz});
  for (i = 0; i < 7; i++) addChair(x - 6 + i * 2, wz - 1.85, 0, true);
  [-6.4, 6.4].forEach(function(a){ cyl(.22, .16, .35, 0xc4704a, x + a, 1.7, z); sph(.34, 0x3f7a4a, x + a, 2.1, z); });   // 화분
}
function cafeTable(tx, tz, n, base){
  var up = .5;   // 책상 높이를 올린 만큼
  cyl(1.15, 1.15, .12, 0xe3c9a0, tx, .82 + up, tz); cyl(.14, .2, .8 + up, 0x5a3a22, tx, (.8 + up) / 2, tz); cyl(.35, .65, .2, 0x5a3a22, tx, .15, tz);   // 바닥판: 러그(높이 .06)보다 위로 올려서 안 묻혀요
  cyl(.07, .07, .22, 0xfff4dc, tx, .99 + up, tz); sph(.07, 0xffd27a, tx, 1.16 + up, tz, undefined, true);
  cyl(.12, .1, .16, 0xffffff, tx + .5, .96 + up, tz + .25);
  giftCols.push({x: tx, z: tz, r: 1.45});
  for (var k = 0; k < n; k++){
    var a = base + k * Math.PI * 2 / n, cx = tx + Math.cos(a) * 1.85, cz = tz + Math.sin(a) * 1.85;
    addChair(cx, cz, Math.atan2(tx - cx, tz - cz), false);   // 의자는 테이블 쪽을 봐요
  }
}
var IMG_VER = 2;   // GitHub에서 2.png · 3.png를 바꿀 때마다 1씩 올려 주세요 (예전 그림이 남지 않게)
function buildCafe(){
  // 카페 크기 40x34 (서버 spawn 위치도 여기에 맞춰야 해요)
  var HX = 20, HZ = 17, WH = 8.5, i, WALL = 0xf0e0c8, WOOD = 0x6b4528;
  roomBounds = {hx: 19.2, hz: 16.2, cx: 19.7, cz: 16.7, cy: 7.8};
  var wood = canvasTex(256, 256, function(c, w, h){
    for (var k = 0; k < 8; k++){ c.fillStyle = k % 2 ? '#a56f40' : '#b98250'; c.fillRect(0, k * 32, w, 32); c.fillStyle = 'rgba(60,30,10,.35)'; c.fillRect(0, k * 32, w, 2); c.fillRect((k * 83) % 240, k * 32, 2, 32); }
  });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(11, 9);
  var floor = put(new THREE.PlaneGeometry(HX * 2, HZ * 2), new THREE.MeshLambertMaterial({map: wood}), 0, 0, 0); floor.rotation.x = -Math.PI / 2;
  // 벽 · 천장 · 서까래
  bx(HX * 2 + .8, WH, .4, WALL, 0, WH / 2, -HZ - .2); bx(HX * 2 + .8, WH, .4, WALL, 0, WH / 2, HZ + .2);
  bx(.4, WH, HZ * 2, WALL, -HX - .2, WH / 2, 0); bx(.4, WH, HZ * 2, WALL, HX + .2, WH / 2, 0);
  bx(HX * 2, 1.3, .12, WOOD, 0, .65, -HZ + .06); bx(HX * 2, 1.3, .12, WOOD, 0, .65, HZ - .06);
  bx(.12, 1.3, HZ * 2, WOOD, -HX + .06, .65, 0); bx(.12, 1.3, HZ * 2, WOOD, HX - .06, .65, 0);
  bx(HX * 2 + .8, .3, HZ * 2 + .8, 0xe7d3b3, 0, WH + .15, 0);
  for (i = 0; i < 6; i++) bx(HX * 2, .3, .35, 0x5a3a22, 0, WH - .15, -15 + i * 6);
  // 창문 (눈 내리는 바깥)
  var paneMat = new THREE.MeshBasicMaterial({map: canvasTex(128, 128, function(c, w, h){
    var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#bcd8f5'); g.addColorStop(1, '#eaf3fc'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    var r = seeded(3); c.fillStyle = 'rgba(255,255,255,.9)'; for (var k = 0; k < 40; k++){ c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 2.2, 0, 7); c.fill(); }
  })});
  function win(x, z, rotY){
    var g = new THREE.Group(); g.position.set(x, 3.7, z); g.rotation.y = rotY;
    bx(3.4, 3.0, .12, 0xfdf6ec, 0, 0, -.06, g); put(new THREE.PlaneGeometry(3, 2.6), paneMat, 0, 0, .01, g);
    bx(3, .08, .08, 0xfdf6ec, 0, 0, .04, g); bx(.08, 2.6, .08, 0xfdf6ec, 0, 0, .04, g); world.add(g);
  }
  for (i = -2; i <= 2; i++){ win(-HX + .02, i * 6.5, Math.PI / 2); win(HX - .02, i * 6.5, -Math.PI / 2); }   // 좌우 창문
  // 좌우 벽 포스터 (창문 사이, 한쪽에 2장씩). 3.png 아래쪽 흰 여백은 잘라서 보여요
  var posterTex = new THREE.TextureLoader().load('3.png?v=' + IMG_VER, undefined, undefined, function(){ console.warn('포스터 그림(3.png)을 불러오지 못했어요'); });
  var PV = 1432 / 1587;   // 그림에서 실제로 쓰는 세로 비율
  posterTex.repeat.set(1, PV); posterTex.offset.set(0, 1 - PV);
  posterTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  var posterMat = new THREE.MeshBasicMaterial({map: posterTex});
  [-1, 1].forEach(function(side){
    [-9.75, 3.25].forEach(function(z){
      bx(.06, 2.32, 1.85, 0x6b4528, side * (HX - .03), 3.7, z);   // 나무 액자
      put(new THREE.PlaneGeometry(1.725, 2.2), posterMat, side * (HX - .08), 3.7, z).rotation.y = -side * Math.PI / 2;
    });
  });
  [-15, -10, -5, 5, 10, 15].forEach(function(x){ win(x, HZ - .02, Math.PI); });
  // 문 + 리스
  bx(2.8, 3.7, .16, 0x5a3a22, 0, 1.85, HZ - .08); bx(2.3, 3.3, .1, 0x8a5a3a, 0, 1.65, HZ - .17); bx(1.1, 1.3, .06, 0xcfe8ff, 0, 2.3, HZ - .24);
  sph(.09, 0xf2c230, .8, 1.6, HZ - .25); put(new THREE.TorusGeometry(.5, .13, 8, 18), cm(0x2f7d4f), 0, 3.0, HZ - .3); sph(.14, 0xd8343a, 0, 2.5, HZ - .32);
  function machineHit(mx){   // 기계를 누르면 만들기 시작
    var m = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 1.4), new THREE.MeshBasicMaterial({visible: false}));
    m.position.set(mx, 2.3, -HZ + 2.5); m.userData.keep = true; world.add(m); return m;
  }
  drinkHits = [machineHit(-3)]; coffeeHits = [machineHit(7)];   // 왼쪽 코코아, 오른쪽 커피
  // 카운터 · 계산대 · 커피머신 · 선반 (뒷벽을 따라 길게)
  var CZ = -HZ + 2.7, CX = 0;   // 뒷벽 배치: 메뉴판 · 작업대(카운터) · 메뉴판 순서로, 카운터를 가운데에 놓아요
  bx(22, 1.2, 1.6, 0x7a4a2a, CX, .6, CZ); bx(22.4, .12, 1.9, 0xd9b98a, CX, 1.26, CZ);
  bx(.9, .55, .7, 0x333333, CX + 2.5, 1.6, CZ);
  bx(.9, .55, .7, 0x333333, CX - 7, 1.6, CZ);
  for (i = 0; i < 9; i++) cyl(.12, .1, .18, 0xffffff, CX - 9.2 + i * 2.3, 1.41, CZ + .3);
  cyl(.25, .25, .5, 0xcfe8ff, CX - 1, 1.6, CZ - .2); cyl(.25, .25, .5, 0xcfe8ff, CX + 5.5, 1.6, CZ - .2); cyl(.25, .25, .5, 0xcfe8ff, CX - 9, 1.6, CZ - .2);
  rectCols.push({x0: CX - 11.2, x1: CX + 11.2, z0: CZ - 1.1, z1: CZ + 1.1});
  bx(20, .12, .6, 0x5a3a22, CX, 3.1, -HZ + .35); bx(20, .12, .6, 0x5a3a22, CX, 4.4, -HZ + .35);
  function sign(text, bg, x){   // 기계 위 이름표
    var c = document.createElement('canvas'); c.width = 256; c.height = 80;
    var k = c.getContext('2d'); k.fillStyle = bg; k.fillRect(0, 0, 256, 80); k.strokeStyle = '#fff3d6'; k.lineWidth = 6; k.strokeRect(6, 6, 244, 68);
    k.fillStyle = '#fff3d6'; k.font = '700 42px Jua, sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(text, 128, 43);
    put(new THREE.PlaneGeometry(1.7, .53), new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(c)}), x, 3.45, CZ);
  }
  // 코코아 기계: 둥근 빨간 통 + 크림색 뚜껑 + 마시멜로 머그
  var hx = CX - 3, hz = CZ - .2;
  cyl(.7, .75, .18, 0x5c3323, hx, 1.41, hz); cyl(.6, .6, 1.05, 0xc22f45, hx, 2.02, hz); cyl(.62, .62, .14, 0xfff3d6, hx, 2.2, hz);
  sph(.56, 0xfff3d6, hx, 2.52, hz); sph(.13, 0x5c3323, hx, 3.1, hz);
  bx(.16, .16, .3, 0xd9b98a, hx, 1.82, hz + .7); bx(.08, .25, .08, 0x5c3323, hx, 2.0, hz + .8);
  cyl(.18, .16, .3, 0xfff3d6, hx, 1.47, hz + .8); sph(.08, 0xffffff, hx - .05, 1.64, hz + .8); sph(.07, 0xffd9e2, hx + .08, 1.63, hz + .82);
  sign('🍫 코코아', '#9c2338', hx);
  // 커피머신: 각진 은색·초록 에스프레소 머신 + 원두통 + 포터필터 + 스팀봉
  var ex = CX + 7;
  bx(1.9, .9, .8, 0x2f7060, ex, 2.12, hz - .05); bx(2.0, .12, .95, 0xc9ced6, ex, 2.62, hz); bx(2.0, .16, 1.05, 0x8d949e, ex, 1.4, hz + .05);
  bx(1.7, .32, .05, 0xc9ced6, ex, 2.35, hz + .37);
  cyl(.34, .22, .5, 0x3a2418, ex - .5, 2.93, hz); cyl(.36, .36, .08, 0x222222, ex - .5, 3.2, hz);
  [-.55, -.3].forEach(function(dx){ sph(.07, 0xfff3d6, ex + dx, 2.35, hz + .42); }); sph(.07, 0x7dff9a, ex + .6, 2.35, hz + .42, undefined, true);
  cyl(.2, .2, .2, 0xc9ced6, ex, 2.07, hz + .46); bx(.12, .1, .5, 0x1c1c1c, ex, 1.94, hz + .75);
  cyl(.035, .035, .7, 0xe8edf2, ex + .7, 1.9, hz + .5); cyl(.14, .12, .24, 0xffffff, ex, 1.6, hz + .48);
  sign('☕ 커피', '#1f4d42', ex);
  var JC = [0xd8343a, 0x2f7d4f, 0xf2c230, 0x3a6fd8, 0x9b4ae2, 0xff8fb1];
  for (i = 0; i < 22; i++){ cyl(.14, .14, .5, JC[i % 6], CX - 9.45 + i * .9, 3.42, -HZ + .35); bx(.4, .4, .4, JC[(i + 2) % 6], CX - 9.45 + i * .9, 4.7, -HZ + .35); }
  var menuTex = new THREE.TextureLoader().load('2.png?v=' + IMG_VER, undefined, undefined, function(){ console.warn('메뉴판 그림(2.png)을 불러오지 못했어요'); });
  menuTex.anisotropy = renderer.capabilities.getMaxAnisotropy();   // 비스듬히 봐도 글씨가 덜 뭉개지게
  var menuMat = new THREE.MeshBasicMaterial({map: menuTex});
  [-15.5, 15.5].forEach(function(x){   // 왼쪽·오른쪽 메뉴판 (그림 비율 1123:1587)
    bx(3.45, 4.77, .06, 0x6b4528, x, 3.8, -HZ + .03);   // 나무 액자
    put(new THREE.PlaneGeometry(3.25, 4.59), menuMat, x, 3.8, -HZ + .08);
  });
  // 러그
  put(new THREE.CircleGeometry(9, 56), cm(0x8a2f2f), 0, .02, 0).rotation.x = -Math.PI / 2;
  put(new THREE.CircleGeometry(7.7, 56), cm(0xf0e2c8), 0, .04, 0).rotation.x = -Math.PI / 2;
  put(new THREE.CircleGeometry(6.9, 56), cm(0x8a2f2f), 0, .06, 0).rotation.x = -Math.PI / 2;
  // 의자(앉을 수 있어요): 총 74개 (서버 NCH=128 이하여야 해요)
  chairGroup = new THREE.Group(); chairGroup.userData.keep = true; world.add(chairGroup);
  var tables = [];
  [-5, 5].forEach(function(x){ [-7, 0, 7].forEach(function(z){ tables.push([x, z]); }); });
  // 원형 테이블 6
  var groups = [[-14.5, -8.5], [14.5, -8.5]];   // 단체석 2
  var sofas = [[15.5, 0], [15.5, 8], [-15.5, 0], [-15.5, 8]];   // 소파석 4
  [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5].forEach(function(x){ addChair(CX + x, CZ + 1.5, Math.PI, true); });
  tables.forEach(function(t, k){ cafeTable(t[0], t[1], 3, .6 + (k % 4) * .35); });
  groups.forEach(function(g){ groupTable(g[0], g[1]); });
  sofas.forEach(function(f){ sofaZone(f[0], f[1]); });
  wallBar(-10.3, HZ); wallBar(10.3, HZ);   // 입구 문 양옆 1인석 7 + 7 (전체 74자리)
  // 조명
  var shade = new THREE.MeshLambertMaterial({color: 0xd9a14a, side: THREE.DoubleSide});
  function pend(x, z, y){ cyl(.02, .02, WH - y, 0x222222, x, (WH + y) / 2, z); put(new THREE.CylinderGeometry(.2, .7, .5, 14, 1, true), shade, x, y, z); sph(.17, 0xfff0b0, x, y - .1, z, undefined, true); }
  tables.forEach(function(t){ pend(t[0], t[1], 6.5); });
  groups.forEach(function(g){ pend(g[0] - 2, g[1], 6.5); pend(g[0] + 2, g[1], 6.5); });
  sofas.forEach(function(f){ pend(f[0], f[1], 6.5); });
  [-7.5, -1.5, 4.5].forEach(function(x){ pend(CX + x, CZ, 5.9); });
  // 좌우 벽 쪽에 tree_web.glb 트리 (왼쪽 3, 오른쪽 3) (로비 트리 키 6칸의 50% = 3칸)
  var CAFE_TREE_SPOTS = [[-17.8, -15], [-17.8, -3.8], [-17.8, 14], [17.8, -15], [17.8, -4], [17.8, 14]];
  try { loadGlb({file: 'tree_web.glb', spots: CAFE_TREE_SPOTS, h: 3, env: true, onLoad: function(g, info){   // 모델 폭을 재서 좌우 벽에 딱 붙여요
    var side = g.position.x < 0 ? -1 : 1, nx = side * (HX - .12 - info.size.x * info.s / 2), dx = nx - g.position.x;
    g.position.x = nx; g.updateMatrixWorld(true); rectCols[rectCols.length - 1].cx += dx;   // 막히는 자리도 같이 옮겨요
  }}); } catch(e){ console.error('카페 트리 모델 실패', e); }
  var LC = [0xff4a4a, 0xffd84a, 0x6fd0ff, 0x7aff9a];
  // 천장 전구 줄
  var pts = [], nb = Math.floor((HX * 2 - .8) / .8), ns = Math.floor((HZ * 2 - 1.2) / .8);
  for (i = 0; i < nb; i++) pts.push([-HX + .4 + i * .8, WH - .45 - .25 * Math.abs(Math.sin(i * .5)), -HZ + .25]);
  for (i = 0; i < ns; i++){ var sy = WH - .45 - .25 * Math.abs(Math.sin(i * .5)); pts.push([-HX + .25, sy, -HZ + .6 + i * .8]); pts.push([HX - .25, sy, -HZ + .6 + i * .8]); }
  var im = new THREE.InstancedMesh(new THREE.SphereGeometry(.12, 6, 5), new THREE.MeshBasicMaterial({color: 0xffffff}), pts.length);
  var mm = new THREE.Matrix4(), cc = new THREE.Color();
  pts.forEach(function(p, k){ mm.setPosition(p[0], p[1], p[2]); im.setMatrixAt(k, mm); cc.setHex(LC[k % 4]); im.setColorAt(k, cc); });
  im.frustumCulled = false; world.add(im);
}

// ---------- 5. 비밀방 ----------
function buildSecret(){   // ???: 철창 감방에 갇힌 개발자·화가, 복도에서 둘을 지켜보는 사장(샌드백).
  var H = 8, WH = 6, XB = 4.4;   // 방 반쪽 크기 / 벽 높이 / 감방 철창이 서 있는 x 위치(±)
  roomBounds = {hx: 7.2, hz: 7.2, cx: 7.6, cz: 7.6, cy: 5.4};
  var rnd = seeded(77), BAR = 0x2a2d33, RAIL = 0x1f2125, PI = Math.PI;
  function tex(w, h, fn, rep){ var t = canvasTex(w, h, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep[0], rep[1]); return t; }
  function lamb(t){ return new THREE.MeshLambertMaterial({map: t, side: THREE.DoubleSide}); }
  function surf(w, h, x, y, z, rx, ry, m){ var p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); world.add(p); return p; }
  function soft(p){ p.material.transparent = true; p.material.depthWrite = false; p.material.polygonOffset = true; p.material.polygonOffsetFactor = -2; p.material.polygonOffsetUnits = -2; return p; }
  function decal(w, h, x, y, z, ry, cw, ch, fn){ var p = soft(signPlane(w, h, cw, ch, fn)); p.position.set(x, y, z); p.rotation.y = ry; world.add(p); return p; }          // 벽에 붙이는 투명 그림
  function flat(w, h, x, y, z, yaw, cw, ch, fn, parent){ var p = soft(signPlane(w, h, cw, ch, fn)); p.rotation.order = 'YXZ'; p.rotation.set(-PI / 2, yaw, 0); p.position.set(x, y, z); (parent || world).add(p); return p; }   // 바닥·책상 위에 눕혀 붙이는 그림
  // --- 바닥·벽·천장 그림 ---
  var wallT = tex(512, 512, function(c, w, h){   // 낡은 회색 벽돌 + 얼룩
    c.fillStyle = '#4b4d53'; c.fillRect(0, 0, w, h);
    var rows = 8, bh = h / rows, bw = w / 4;
    for (var r = 0; r < rows; r++) for (var k = -1; k < 5; k++){ var g = 98 + Math.floor(rnd() * 38); c.fillStyle = 'rgb(' + g + ',' + (g + 2) + ',' + (g + 9) + ')'; c.fillRect(k * bw + (r % 2) * bw / 2 + 2, r * bh + 2, bw - 4, bh - 4); }
    for (var i = 0; i < 70; i++){ c.fillStyle = 'rgba(18,20,24,' + (.05 + rnd() * .09) + ')'; c.beginPath(); c.arc(rnd() * w, rnd() * h, 6 + rnd() * 26, 0, 7); c.fill(); }
    for (var j = 0; j < 7; j++){ var sx = rnd() * w, g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, 'rgba(25,30,36,.0)'); g2.addColorStop(.35, 'rgba(25,30,36,.22)'); g2.addColorStop(1, 'rgba(25,30,36,0)'); c.fillStyle = g2; c.fillRect(sx, 0, 5 + rnd() * 9, h); }
  }, [4, 1.5]);
  var floorT = tex(512, 512, function(c, w, h){   // 콘크리트 바닥 타일 + 금 + 얼룩
    c.fillStyle = '#5b5e65'; c.fillRect(0, 0, w, h);
    for (var i = 0; i < 400; i++){ c.fillStyle = 'rgba(' + (rnd() < .5 ? '30,32,38' : '120,124,132') + ',' + (.05 + rnd() * .1) + ')'; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 4, 2 + rnd() * 4); }
    c.strokeStyle = '#34363c'; c.lineWidth = 4; for (var t = 0; t <= 4; t++){ c.beginPath(); c.moveTo(t * w / 4, 0); c.lineTo(t * w / 4, h); c.moveTo(0, t * h / 4); c.lineTo(w, t * h / 4); c.stroke(); }
    c.lineWidth = 2; for (var q = 0; q < 5; q++){ c.beginPath(); var cx0 = rnd() * w, cy0 = rnd() * h; c.moveTo(cx0, cy0); for (var s = 0; s < 5; s++){ cx0 += (rnd() - .5) * 60; cy0 += (rnd() - .5) * 60; c.lineTo(cx0, cy0); } c.stroke(); }
    for (var b = 0; b < 12; b++){ c.fillStyle = 'rgba(15,17,20,' + (.06 + rnd() * .08) + ')'; c.beginPath(); c.arc(rnd() * w, rnd() * h, 14 + rnd() * 34, 0, 7); c.fill(); }
  }, [4, 4]);
  var ceilT = tex(256, 256, function(c, w, h){ c.fillStyle = '#44464c'; c.fillRect(0, 0, w, h); for (var i = 0; i < 160; i++){ c.fillStyle = 'rgba(20,22,26,' + (.05 + rnd() * .1) + ')'; c.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 8, 3 + rnd() * 8); } }, [3, 3]);
  var wallM = lamb(wallT);
  surf(16, 16, 0, 0, 0, -PI / 2, 0, lamb(floorT));            // 바닥
  surf(16, 16, 0, WH, 0, PI / 2, 0, lamb(ceilT));             // 천장
  surf(16, WH, 0, WH / 2, -H, 0, 0, wallM);                   // 벽 4개
  surf(16, WH, 0, WH / 2, H, 0, PI, wallM);
  surf(16, WH, -H, WH / 2, 0, 0, PI / 2, wallM);
  surf(16, WH, H, WH / 2, 0, 0, -PI / 2, wallM);
  // --- 천장 보·배관·갇힌 전등 ---
  [-6, -2, 2, 6].forEach(function(z){ bx(16, .35, .4, 0x2f3137, 0, WH - .18, z); });
  [-3.6, 3.6].forEach(function(x){ var pp = cyl(.14, .14, 16, 0x6b6f78, x, WH - .55, 0); pp.rotation.x = PI / 2; });
  var pe = cyl(.12, .12, 16, 0x5d616a, 0, WH - .9, -7.3); pe.rotation.z = PI / 2;
  var poolM = new THREE.MeshBasicMaterial({color: 0xfff0c8, transparent: true, opacity: .13, depthWrite: false});
  var winM = new THREE.MeshBasicMaterial({color: 0xcfe3ff}), shaftM = new THREE.MeshBasicMaterial({color: 0xdfeeff, transparent: true, opacity: .16, depthWrite: false});
  function cageLamp(x, z, pool){
    cyl(.025, .025, .6, 0x222222, x, WH - .3, z);
    bx(.5, .12, .5, 0x2a2c31, x, WH - .66, z); sph(.2, 0xfff0bd, x, WH - .82, z, undefined, true);
    for (var a = 0; a < 4; a++){ var ang = a * PI / 2 + PI / 4; bx(.03, .4, .03, 0x15161a, x + Math.cos(ang) * .24, WH - .8, z + Math.sin(ang) * .24); }
    var lp = new THREE.Mesh(new THREE.CircleGeometry(pool, 24), poolM);
    lp.rotation.x = -PI / 2; lp.position.set(x, .03, z); world.add(lp);
  }
  [[0, -5.6, 2.6], [0, 5.6, 2.6], [-6.3, -4, 1.8], [-6.3, 4, 1.8], [6.3, -4, 1.8], [6.3, 4, 1.8]].forEach(function(l){ cageLamp(l[0], l[1], l[2]); });
  // --- 철창 ---
  function barLine(x, z0, z1){
    var len = z1 - z0, n = Math.max(1, Math.round(len / .42));
    for (var i = 0; i <= n; i++) put(new THREE.CylinderGeometry(.045, .045, WH - .1, 6), cm(BAR), x, (WH - .1) / 2, z0 + len * i / n);
    [.25, 2.9, WH - .15].forEach(function(y){ bx(.12, .12, len, RAIL, x, y, (z0 + z1) / 2); });
    rectCols.push({x0: x - .08, x1: x + .08, z0: z0, z1: z1, m: .25});
  }
  function cellDoor(x, zHinge, s){   // 닫혀 있는 감방 문 (자물쇠 잠김 — 못 지나가요)
    var d = new THREE.Group();
    bx(.1, 3.3, .1, RAIL, 0, 1.65, 0, d); bx(.1, 3.3, .1, RAIL, 0, 1.65, 1.6, d);
    bx(.1, .1, 1.6, RAIL, 0, .2, .8, d); bx(.1, .1, 1.6, RAIL, 0, 3.3, .8, d); bx(.1, .1, 1.6, RAIL, 0, 1.7, .8, d);
    for (var i = 1; i < 6; i++) put(new THREE.CylinderGeometry(.04, .04, 3.2, 6), cm(BAR), 0, 1.65, i * 1.6 / 6, d);
    bx(.16, .3, .12, 0x7a6a2a, 0, 1.4, 1.5, d);
    d.position.set(x, 0, zHinge); world.add(d);
    rectCols.push({x0: x - .1, x1: x + .1, z0: zHinge, z1: zHinge + 1.6, m: .25});
  }
  var CELL_NAME = {'-1,-4': '그림방', '-1,4': '개발실', '1,-4': '빈 감방', '1,4': '빈 감방'};
  [-1].forEach(function(s){   // 감방은 서쪽 둘(개발실·그림방)만 남겼어요
    var xb = s * XB, ry = -s * PI / 2;
    [[-8, -4.8], [-3.2, 0], [0, 3.2], [4.8, 8]].forEach(function(r){ barLine(xb, r[0], r[1]); });
    [-4.8, 3.2].forEach(function(zh){ bx(.12, .12, 1.6, RAIL, xb, 3.4, zh + .8); cellDoor(xb, zh, s); });
    bx(3.6, WH, .3, 0x666971, s * (XB + H) / 2, WH / 2, 0); rectCols.push({x0: s * XB - (s > 0 ? 0 : 3.6), x1: s * XB + (s > 0 ? 3.6 : 0), z0: -.15, z1: .15, m: .25});
    [-4, 4].forEach(function(zc){   // 감방 팻말
      var label = CELL_NAME[s + ',' + zc];
      decal(1.5, .56, xb - s * .08, 4.1, zc, ry, 256, 96, function(c, w, h){ c.fillStyle = '#2a2d33'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c9ccd3'; c.lineWidth = 5; c.strokeRect(5, 5, w - 10, h - 10); c.fillStyle = '#e8eaee'; c.font = '800 46px ' + FONT_KO; c.textAlign = 'center'; c.fillText(label, w / 2, 62); });
    });
  });
  // --- 감방 안 공통: 이층 침대·(빈 감방만)변기·높은 창 ---
  function bunk(cx, cz){
    var L = 3.0, W = 1.1;
    [-1, 1].forEach(function(a){ [-1, 1].forEach(function(b){ bx(.1, 2.3, .1, 0x2b2d33, cx + a * (W / 2 - .05), 1.15, cz + b * (L / 2 - .05)); }); });
    [.5, 1.45].forEach(function(y, k){ bx(W, .1, L, 0x3a3d44, cx, y, cz); bx(W - .1, .14, L - .1, k ? 0x7b5b3a : 0x56627a, cx, y + .12, cz); bx(W - .3, .12, .7, 0xdcdcd2, cx, y + .25, cz - L / 2 + .5); });
    bx(.06, .9, .06, 0x2b2d33, cx + (cx < 0 ? .5 : -.5), 1.0, cz + L / 2 + .02);
    rectCols.push({x0: cx - W / 2, x1: cx + W / 2, z0: cz - L / 2, z1: cz + L / 2, m: .3});
  }
  function toilet(x, z, s){
    bx(.7, .5, .55, 0xdfe2e6, x, .25, z); cyl(.27, .24, .14, 0xeceef1, x, .56, z); bx(.22, .55, .55, 0xdfe2e6, x + s * .22, .85, z);
    bx(.5, .12, .45, 0xdfe2e6, x, 1.0, z + 1.0); bx(.35, .5, .3, 0xc9ccd1, x, .6, z + 1.0);
    rectCols.push({x0: x - .4, x1: x + .4, z0: z - .35, z1: z + 1.3, m: .2});
  }
  [-1, 1].forEach(function(s){
    var wx = s * 7.4;
    if (s < 0){ bunk(wx, -5.7); bunk(wx, 5.7); }   // 침대는 갇힌 두 칸에만
    [-4, 4].forEach(function(zc){   // 높은 창
      var win = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .9), winM); win.position.set(s * (H - .03), 4.2, zc); win.rotation.y = -s * PI / 2; world.add(win);
      bx(.14, .1, 1.7, 0x1c1e22, s * (H - .06), 3.72, zc); bx(.14, .1, 1.7, 0x1c1e22, s * (H - .06), 4.68, zc);
      for (var i = 0; i < 5; i++) put(new THREE.CylinderGeometry(.035, .035, .96, 6), cm(BAR), s * (H - .08), 4.2, zc - .6 + i * .3);
      var sh = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 2.6), shaftM);
      sh.rotation.x = -PI / 2; sh.position.set(s * 6.5, .035, zc); world.add(sh);
    });
  });
  // --- 사람 만들기 (서 있거나 앉은 모습, 팔을 움직일 수 있어요) ---
  function person(o){
    var g = new THREE.Group(), seat = !!o.seated, hip = seat ? .52 : .8, SK = o.skin || 0xffdcb8, P = o.pants, S = o.shirt, HAIR = o.hair, fm = !!o.female, f = {};   // fm: 여자 얼굴·머리
    [-1, 1].forEach(function(s){
      if (seat){ var th = cyl(.12, .12, .5, P, s * .13, hip, .25, g); th.rotation.x = PI / 2; cyl(.105, .095, .5, P, s * .13, .27, .5, g); var sh = sph(.14, 0x2a2a30, s * .13, .05, .55, g); sh.scale.set(1, .55, 1.5); }
      else { cyl(.12, .105, hip - .06, P, s * .13, (hip - .06) / 2 + .06, 0, g); var sh2 = sph(.14, fm ? 0x0b0b0d : 0x2a2a30, s * .13, .07, .05, g); sh2.scale.set(1, .55, 1.5); }
      var arm = new THREE.Group(); arm.position.set(s * .36, hip + .7, 0); g.add(arm);
      cyl(.085, .075, .62, S, 0, -.31, 0, arm); sph(.09, SK, 0, -.64, 0, arm);
      f[s < 0 ? 'armL' : 'armR'] = arm;
    });
    cyl(.28, .3, .74, S, 0, hip + .4, 0, g);
    var head = new THREE.Group(); head.position.set(0, hip + 1.0, 0); g.add(head); f.head = head;
    sph(.27, SK, 0, 0, 0, head).scale.set(fm ? .93 : 1, 1, fm ? .96 : 1);
    sph(.29, HAIR, 0, .07, -.05, head).scale.set(1, .85, 1); sph(.2, HAIR, 0, .2, .1, head).scale.set(1.2, .5, .8);
    if (!fm) [-1, 1].forEach(function(s){ sph(.035, 0x1b1a22, s * .1, .0, .245, head); });
    if (!fm) bx(.1, .02, .02, 0x6b2d2d, 0, -.1, .255, head);
    if (o.glasses){ [-1, 1].forEach(function(s){ put(new THREE.TorusGeometry(.065, .012, 6, 12), bm(0x1b1a22), s * .1, .0, .262, head); }); bx(.06, .012, .012, 0x1b1a22, 0, .01, .262, head); }
    if (o.headphones){ var hp = put(new THREE.TorusGeometry(.3, .03, 6, 14, PI), cm(0x2b2d33), 0, .03, 0, head); [-1, 1].forEach(function(s){ var cup = cyl(.09, .09, .06, 0x2b2d33, s * .3, .03, 0, head); cup.rotation.z = PI / 2; }); }
    if (o.hood) sph(.3, S, 0, hip + .8, -.12, g).scale.set(1, .55, .8);
    if (o.beret){ var be = cyl(.3, .28, .07, 0xa02828, .04, .29, 0, head); be.rotation.z = .12; sph(.035, 0xa02828, .04, .35, 0, head); }
    if (fm){   // 긴 생머리 · 반짝이는 눈 · 속눈썹 · 볼터치 · 입술
      sph(.25, HAIR, 0, -.22, -.17, head).scale.set(1.05, 1.9, .5);
      [-1, 1].forEach(function(s){
        sph(.07, HAIR, s * .245, -.17, -.02, head).scale.set(.8, 3.6, 1);
        sph(.046, 0x1b1a22, s * .1, .005, .238, head).scale.set(1, 1.25, .7);
        sph(.014, 0xffffff, s * .1 + .016, .028, .275, head);
        bx(.045, .012, .012, 0x1b1a22, s * .148, .048, .25, head).rotation.z = s * .6;
        sph(.038, 0xff9ab0, s * .15, -.07, .215, head).scale.set(1, .55, .35);
      });
      sph(.035, 0xd9556e, 0, -.11, .25, head).scale.set(1.4, .6, .5);
    }
    (o.splat || []).forEach(function(sp){ sph(.035, sp[2], sp[0], hip + sp[1], .3, g); });
    mergeKids(head); mergeKids(f.armL); mergeKids(f.armR); mergeKids(g);   // 움직이지 않는 부품끼리 합쳐서 가볍게
    g.userData.keep = true;
    f.g = g; return f;
  }
  function chain(x0, z0, x1, z1){ var n = 6; for (var i = 0; i <= n; i++){ var t = i / n; sph(.04, 0x1c1d21, x0 + (x1 - x0) * t, .05, z0 + (z1 - z0) * t); } sph(.2, 0x1c1d21, x1, .2, z1); }   // 발목에 쇠사슬 + 쇠공
  function monitor(x, y, z, yaw, screenFn, sticky){
    var m = new THREE.Group(); m.position.set(x, y, z); m.rotation.y = yaw; world.add(m);
    bx(.12, .26, .08, 0x1f2227, 0, .13, 0, m); bx(.4, .03, .22, 0x1f2227, 0, .015, 0, m);
    bx(.98, .6, .06, 0x15171a, 0, .56, 0, m);
    var sc = signPlane(.88, .5, 256, 148, screenFn); sc.position.set(0, .56, .035); m.add(sc);
    (sticky || []).forEach(function(k){ bx(.11, .11, .01, k[2], k[0], k[1], .04, m).rotation.z = k[3] || 0; });
  }
  // === 개발실(서쪽 앞 감방): 컴퓨터 책상에 갇힌 개발자 ===
  bx(2.6, .08, 1.0, 0x7a6248, -6.5, .8, .65); [-1.2, 1.2].forEach(function(dx){ [.2, 1.1].forEach(function(zz){ bx(.08, .8, .08, 0x3a3f46, -6.5 + dx, .4, zz); }); });
  bx(.36, .8, .6, 0x1f2227, -7.5, .4, .55); sph(.03, 0x4cff7a, -7.5, .66, .86, undefined, true);   // 본체 + 초록 불
  monitor(-7.05, .84, .38, .55, function(c, w, h){ c.fillStyle = '#0f1420'; c.fillRect(0, 0, w, h); var cols = ['#6fb6ff', '#c3e88d', '#f78c6c', '#c792ea', '#89ddff'], y = 14; for (var i = 0; i < 9; i++){ c.fillStyle = cols[i % 5]; var x0 = 12 + (i % 4) * 16, len = 50 + rnd() * 120; c.fillRect(x0, y, len, 7); c.fillStyle = '#4a5470'; c.fillRect(x0 + len + 8, y, 24 + rnd() * 50, 7); y += 15; } c.fillStyle = '#8fa0c0'; c.font = '800 17px ' + FONT_KO; c.fillText('// TODO: 퇴근', 12, h - 16); }, [[-.4, .7, 0xffe066, .1], [.43, .62, 0xff9ab0, -.08]]);
  monitor(-5.95, .84, .38, .2, function(c, w, h){ c.fillStyle = '#1a0f12'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff6b6b'; c.font = '900 24px monospace'; c.fillText('BUILD FAILED', 14, 34); c.fillStyle = '#e8c4c4'; c.font = '700 16px ' + FONT_KO; ['야근 12일차', 'TODO: 퇴근', '버그 247개 남음', '카페인 부족'].forEach(function(t, i){ c.fillText(t, 14, 64 + i * 22); }); }, [[.42, .68, 0x7ad0ff, .12]]);
  bx(.62, .03, .2, 0x2a2d33, -6.5, .835, 1.12); bx(.08, .03, .12, 0x2a2d33, -5.8, .835, 1.12);   // 키보드·마우스
  [[-5.35, .28, 0xb23a3a], [-5.5, .45, 0x2f7de0], [-5.28, .62, 0x3fb34a]].forEach(function(cn){ cyl(.05, .05, .17, cn[2], cn[0], .9, cn[1]); });   // 에너지 드링크 캔
  cyl(.07, .06, .12, 0xf2f2ee, -7.45, .88, .98); bx(.5, .05, .5, 0xc9a56e, -5.65, .845, .8);       // 머그컵 + 피자 박스
  var dev = person({seated: true, shirt: 0x3a3f55, pants: 0x2a2c35, hair: 0x4a3a2c, glasses: true, headphones: true, hood: true});
  dev.g.position.set(-6.5, 0, 1.75); dev.g.rotation.y = PI; world.add(dev.g);
  bx(.5, .06, .5, 0x2d2f35, -6.5, .5, 1.75); bx(.5, .7, .06, 0x2d2f35, -6.5, .88, 2.06); cyl(.05, .05, .5, 0x1c1d21, -6.5, .25, 1.75);   // 의자
  chain(-6.37, 1.25, -5.7, 1.9);
  rectCols.push({x0: -7.8, x1: -5.2, z0: .1, z1: 1.15, m: .3}); giftCols.push({x: -6.5, z: 1.85, r: .5});
  decal(2.0, 1.2, -(H - .03), 2.7, 2.4, PI / 2, 400, 240, function(c, w, h){   // 화이트보드 TODO
    c.fillStyle = '#f2f2ee'; c.fillRect(0, 0, w, h); c.strokeStyle = '#9a9a96'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8);
    c.font = '800 28px ' + FONT_KO; c.fillStyle = '#c0392b'; c.textAlign = 'left'; c.fillText('TODO', 24, 46); c.font = '700 26px ' + FONT_KO;
    [['서버유지', false], ['건물 입장', true], ['눈사람 랭킹', true], ['못해내면 야근', false]].forEach(function(it, i){
      var y = 94 + i * 38;
      c.strokeStyle = '#1f3a8a'; c.lineWidth = 3; c.strokeRect(24, y - 22, 24, 24);
      if (it[1]){ c.strokeStyle = '#1f9d55'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(26, y - 10); c.lineTo(35, y); c.lineTo(54, y - 32); c.stroke(); }   // 체크 표시
      c.fillStyle = i === 3 ? '#c0392b' : '#1f3a8a'; c.fillText(it[0], 62, y);
    });
  });
  // === 그림방(서쪽 뒤 감방): 종이와 붓에 갇힌 화가 ===
  bx(2.6, .08, .9, 0x8a7355, -6.5, 1.0, -.55); [-1.2, 1.2].forEach(function(dx){ [-.95, -.15].forEach(function(zz){ bx(.08, 1.0, .08, 0x4a4036, -6.5 + dx, .5, zz); }); });
  function xmasTree(c, w, h, done, v){   // 크리스마스 트리 그림 (done=false면 그리는 중: 아랫단은 윤곽선만)
    c.fillStyle = '#f6f4ec'; c.fillRect(0, 0, w, h); var cx = w * .5;
    c.fillStyle = '#7b4a2a'; c.fillRect(cx - w * .05, h * .74, w * .1, h * .17);
    [[.2, .46, .17], [.34, .62, .25], [.5, .78, .33]].forEach(function(t, i){
      c.beginPath(); c.moveTo(cx, h * t[0]); c.lineTo(cx - w * t[2], h * t[1]); c.lineTo(cx + w * t[2], h * t[1]); c.closePath();
      if (done || i < 2){ c.fillStyle = i % 2 ? '#2f7d4f' : '#3f9a5f'; c.fill(); }
      c.strokeStyle = '#1d4d30'; c.lineWidth = Math.max(2, w / 90); c.stroke();
    });
    c.fillStyle = '#f2c230'; c.beginPath(); for (var k = 0; k < 10; k++){ var r = k % 2 ? w * .035 : w * .08, a = -Math.PI / 2 + k * Math.PI / 5; c.lineTo(cx + Math.cos(a) * r, h * .15 + Math.sin(a) * r); } c.closePath(); c.fill();   // 꼭대기 별
    var orn = [[.43, .4, '#d8343a'], [.58, .5, '#f2c230'], [.36, .6, '#3a6fd8'], [.64, .66, '#d8343a'], [.5, .7, '#f2c230'], [.4, .74, '#3a6fd8']];
    orn.forEach(function(o, i){ if (!done && i > 2) return; c.fillStyle = o[2]; c.beginPath(); c.arc(w * (o[0] + (v % 2 ? .02 : 0)), h * o[1], w * .028, 0, 7); c.fill(); });
    if (done){ c.fillStyle = '#ffffff'; c.strokeStyle = '#cfd8e0'; c.lineWidth = 1; for (var q = 0; q < 10; q++){ c.beginPath(); c.arc(w * (.08 + (q * .097) % .85), h * (.1 + (q * .37) % .8), w * .012, 0, 7); c.fill(); c.stroke(); } }
  }
  [[-7.3, -.72, .3], [-6.85, -.42, -.5], [-5.75, -.62, .7], [-5.8, -.3, -.2], [-7.05, -.3, .4]].forEach(function(pp, i){   // 책상 위에 이미 그린 트리 그림들
    flat(.52, .38, pp[0], 1.045 + i * .002, pp[1], pp[2], 256, 188, function(c, w, h){ xmasTree(c, w, h, true, i); });
  });
  flat(.72, .52, -6.15, 1.062, -.7, .08, 320, 232, function(c, w, h){ xmasTree(c, w, h, false, 0); });   // 지금 붓이 닿아 있는 그림: 그리는 중인 트리
  cyl(.08, .07, .2, 0x7a8aa0, -5.55, 1.14, -.3); [0, .04, -.04, .08].forEach(function(dx, bi){ var bs = cyl(.012, .012, .36, 0x6b4a2a, -5.55 + dx, 1.32, -.3 + (bi - 1.5) * .02); bs.rotation.z = (bi - 1.5) * .12; sph(.025, [0xd8343a, 0x3a6fd8, 0xf2c230, 0x15131c][bi], -5.55 + dx + (bi - 1.5) * .045, 1.49, -.3 + (bi - 1.5) * .02); });   // 붓통
  cyl(.06, .06, .12, 0x15131c, -7.45, 1.1, -.6); cyl(.28, .28, .025, 0xd9b68a, -7.0, 1.055, -.32); [[-.12, 0xd8343a], [0, 0x3a6fd8], [.12, 0xf2c230], [.06, 0x4f8f5a]].forEach(function(pc, pi){ sph(.045, pc[1], -7.0 + pc[0], 1.075, -.32 + (pi % 2 ? .1 : -.05)).scale.set(1, .4, 1); });   // 잉크병 + 팔레트
  var pnt = person({female: true, shirt: 0xf1f1ec, pants: 0x3a4a63, hair: 0x2a1c14, beret: true, splat: [[.1, .55, 0xd8343a], [-.12, .35, 0x3a6fd8], [.15, .22, 0xf2c230], [-.05, .62, 0x4f8f5a]]});
  pnt.g.position.set(-6.5, 0, -1.6); pnt.g.rotation.y = 0; world.add(pnt.g);
  cyl(.012, .012, .4, 0x6b4a2a, 0, -.84, 0, pnt.armR); sph(.03, 0xd8343a, 0, -1.04, 0, pnt.armR);   // 오른손에 붓
  chain(-6.37, -1.55, -5.6, -2.3);
  rectCols.push({x0: -7.8, x1: -5.2, z0: -1.0, z1: 0, m: .3}); giftCols.push({x: -6.5, z: -1.6, r: .5});
  for (var cp = 0; cp < 14; cp++){ var px = -7.3 + rnd() * 2.2, pz = -3.8 + rnd() * 2.2; if (px > -5.0 || (pz < -2.7 && px < -6.6)) continue; var ball = sph(.1 + rnd() * .04, 0xf3f1e8, px, .09, pz); ball.scale.set(1, .85, 1); }   // 바닥에 구겨진 종이
  [[-5.6, -3.2, .4], [-5.2, -2.3, -.9], [-6.2, -3.5, 1.3]].forEach(function(fp){ flat(.5, .36, fp[0], .04, fp[1], fp[2], 128, 94, function(c, w, h){ c.fillStyle = '#f6f4ec'; c.fillRect(0, 0, w, h); c.strokeStyle = '#999'; c.lineWidth = 2; for (var q = 0; q < 4; q++){ c.beginPath(); c.moveTo(10, 14 + q * 20); c.lineTo(110, 10 + q * 20); c.stroke(); } }); });
  [[-(H - .03), 2.6, -2.4, 1.2, .9, 0], [-(H - .03), 3.8, -2.4, 1.0, .75, 1]].forEach(function(pn){   // 벽에 붙인 트리 그림
    decal(pn[3], pn[4], pn[0], pn[1], pn[2], PI / 2, 256, 192, function(c, w, h){ xmasTree(c, w, h, true, pn[5]); c.strokeStyle = '#2a2d33'; c.lineWidth = 3; c.strokeRect(6, 6, w - 12, h - 12); });
  });
  // --- 벽의 날짜 세는 줄(글씨 없음) ---
  function tally(c, w, h, text){
    c.strokeStyle = 'rgba(235,235,225,.78)'; c.lineWidth = 3; c.lineCap = 'round';
    for (var g = 0; g < 7; g++){ var gx0 = 14 + g * 34, gy0 = 18 + (g % 2) * 4; for (var k = 0; k < 4; k++){ c.beginPath(); c.moveTo(gx0 + k * 6, gy0); c.lineTo(gx0 + k * 6 + (rnd() - .5) * 2, gy0 + 30); c.stroke(); } c.beginPath(); c.moveTo(gx0 - 3, gy0 + 26); c.lineTo(gx0 + 24, gy0 + 4); c.stroke(); }
    if (text){ c.fillStyle = 'rgba(235,235,225,.6)'; c.font = '900 26px ' + FONT_KO; c.textAlign = 'left'; c.save(); c.translate(18, 88); c.rotate(-.04); c.fillText(text, 0, 0); c.restore(); }
  }
  decal(2.0, .8, (H - .03), 3.0, 5.2, -PI / 2, 256, 100, function(c, w, h){ tally(c, w, h, ''); });
  decal(1.6, .6, (H - .03), 3.0, -3.2, -PI / 2, 256, 100, function(c, w, h){ tally(c, w, h, ''); });
  // --- 안쪽 벽: 사장 책상 · 열쇠판 · 마감 포스터 · 수칙 ---
  bx(3.2, .1, 1.2, 0x4a3825, 0, .98, -7.35); bx(3.1, .96, .1, 0x3a2b1c, 0, .48, -6.8); bx(.1, .96, 1.1, 0x3a2b1c, -1.5, .48, -7.35); bx(.1, .96, 1.1, 0x3a2b1c, 1.5, .48, -7.35);
  bx(.7, .45, .06, 0x15171a, -.8, 1.4, -7.5); put(new THREE.PlaneGeometry(.6, .35), bm(0x6fd08a), -.8, 1.4, -7.46);   // 사장 모니터 (매출 그래프)
  bx(.9, .03, .6, 0xe9e4d4, .7, 1.04, -7.2); cyl(.09, .08, .18, 0xb23a3a, 1.35, 1.12, -7.0); bx(.7, .16, .05, 0xc9a23a, .1, 1.1, -6.9);   // 서류·컵·명패
  decal(.64, .12, .1, 1.1, -6.87, 0, 256, 48, function(c, w, h){ c.fillStyle = '#3a2b1c'; c.font = '900 32px ' + FONT_KO; c.textAlign = 'center'; c.fillText('하 도 담', w / 2, 36); });
  rectCols.push({x0: -1.6, x1: 1.6, z0: -8, z1: -6.7, m: .3});
  bx(2.0, 1.1, .08, 0x3c2f22, 0, 3.4, -H + .05);
  for (var kk = 0; kk < 9; kk++){ var kx = -.8 + kk * .2; cyl(.012, .012, .3, 0xb89a3a, kx, 3.25, -H + .12); bx(.1, .06, .02, 0xd9b84a, kx, 3.08 - (kk % 2) * .08, -H + .13); }
  decal(1.1, 1.5, -3.2, 3.0, -H + .03, 0, 256, 340, function(c, w, h){   // 포스터: 크리스마스까지 무조건 배포
    c.fillStyle = '#e9e4d2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a1c1c'; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = '#2f7d4f'; c.beginPath(); c.moveTo(w / 2, 26); c.lineTo(w / 2 - 34, 78); c.lineTo(w / 2 + 34, 78); c.closePath(); c.fill(); c.beginPath(); c.moveTo(w / 2, 52); c.lineTo(w / 2 - 46, 112); c.lineTo(w / 2 + 46, 112); c.closePath(); c.fill(); c.fillStyle = '#7b4a2a'; c.fillRect(w / 2 - 7, 112, 14, 16);   // 작은 트리
    c.fillStyle = '#8a1c1c'; c.textAlign = 'center'; c.font = '900 31px ' + FONT_KO; c.fillText('크리스마스까지', w / 2, 168);
    c.font = '900 64px ' + FONT_KO; c.fillText('무조건', w / 2, 238); c.fillStyle = '#2a2d33'; c.font = '900 84px ' + FONT_KO; c.fillText('배포', w / 2, 316);
  });
  ruleSheet = decal(1.5, 1.2, 3.4, 3.0, -H + .03, 0, 300, 240, function(c, w, h){   // 사칙 (5번 누르면 멤버 인증)
    c.fillStyle = '#e6e3d6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a2d33'; c.lineWidth = 6; c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = '#2a2d33'; c.textAlign = 'center'; c.font = '900 34px ' + FONT_KO; c.fillText('사 칙', w / 2, 50);
    c.textAlign = 'left'; c.font = '700 22px ' + FONT_KO; ['1. 탈옥 금지', '2. 보안 유지', '3. 강제 노동'].forEach(function(t, i){ c.fillText(t, 20, 96 + i * 40); });
  });
  // --- 출입구(앞쪽 벽) · 바닥 안전선 ---
  bx(2.5, 3.9, .22, 0x3a3e45, 0, 1.95, H - .12); bx(2.9, .3, .3, 0x25272c, 0, 4.0, H - .14); bx(.3, 4.0, .3, 0x25272c, -1.35, 2.0, H - .14); bx(.3, 4.0, .3, 0x25272c, 1.35, 2.0, H - .14);
  bx(1.0, .35, .24, 0x0d0e11, 0, 3.0, H - .13); for (var wi = 0; wi < 4; wi++) bx(.04, .4, .06, 0x6b6f78, -.33 + wi * .22, 3.0, H - .26);
  bx(.12, .5, .12, 0x7d8189, .9, 1.7, H - .3); sph(.22, 0xd02c2c, 0, 4.45, H - .35, undefined, true);
  decal(2.8, .5, 0, 5.1, H - .03, PI, 512, 92, function(c, w, h){ c.fillStyle = '#2a2d33'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9b323'; c.lineWidth = 6; c.strokeRect(5, 5, w - 10, h - 10); c.fillStyle = '#f2f2ee'; c.font = '900 52px ' + FONT_KO; c.textAlign = 'center'; c.fillText('???', w / 2, 64); });
  [-3.85].forEach(function(x){ bx(.14, .02, 15.6, 0xd9b323, x, .015, 0); });
  cyl(.5, .5, .02, 0x24262b, 0, .01, 4.2);   // 배수구
  jailAnim = {dev: dev, pnt: pnt, t: 0};
  buildSandbag();
}

// ---------- 비밀방 샌드백 ----------
function buildSandbag(){   // 공주 사장: 복도 뒤편에 서서 멀리서 감방 둘을 지켜봐요. 맞으면 발끝을 축으로 오뚝이처럼 흔들려요.
  var BX = 3.0, BZ = -1.0, BS = .85, SKINC = 0xffe6dc, HAIR = 0x15131c, PI = Math.PI;   // BX·BZ: 사장 위치 (감방은 서쪽 x=-4.4 너머). 감방에 가깝게 하려면 BX를 작게(예: -2)
  var piv = new THREE.Group(); piv.position.set(BX, 0, BZ);                  // 발끝이 축
  var hold = new THREE.Group(); hold.scale.setScalar(BS); hold.position.y = 1.75 * BS; hold.rotation.y = -PI / 2; piv.add(hold);   // 서쪽(감방)을 바라봐요
  var fig = new THREE.Group(); hold.add(fig);                                // 캐릭터 본체 (맞으면 찌그러져요)
  var PINKD = 0xff8fbc, PINKL = 0xffc4dc, WHITE_ = 0xffffff, GOLD_ = 0xf2c230, GEM = 0x6fd0ff;
  function ring(r, tube, c, y){ var t = put(new THREE.TorusGeometry(r, tube, 8, 28), cm(c), 0, y, 0, fig); t.rotation.x = PI / 2; return t; }
  // 머리카락 (뒤통수, 앞머리, 옆머리, 뒷머리)
  sph(.8, HAIR, 0, .95, -.15, fig).scale.set(1, 1.05, 1);
  sph(.7, HAIR, 0, 1.22, .22, fig).scale.set(1.12, .5, .9);
  sph(.72, HAIR, 0, .05, -.36, fig).scale.set(1.08, 1.9, .55);
  [-1, 1].forEach(function(s){ sph(.2, HAIR, s * .66, .15, -.08, fig).scale.set(1, 5.2, 1); });   // 묶지 않은 긴 생머리
  // 얼굴: 반짝이는 큰 눈 + 속눈썹 + 볼터치 + 미소
  sph(.62, SKINC, 0, .8, .38, fig).scale.set(1, 1, .6);
  [-1, 1].forEach(function(s){
    sph(.09, 0x15131c, s * .23, .78, .73, fig).scale.set(1, 1.2, .7);
    sph(.028, WHITE_, s * .23 + .03, .82, .8, fig);
    bx(.12, .025, .03, HAIR, s * .34, .89, .74, fig).rotation.z = s * .55;
    bx(.2, .03, .03, HAIR, s * .24, 1.01, .73, fig).rotation.z = s * -.12;
    sph(.1, 0xff8a9a, s * .39, .62, .68, fig).scale.set(1, .6, .5);
    sph(.06, GOLD_, s * .63, .55, .42, fig);   // 귀걸이
  });
  var mouth = put(new THREE.TorusGeometry(.11, .03, 6, 10, PI), bm(0xd63a5e), 0, .58, .75, fig); mouth.rotation.z = PI;
  // 드레스: 윗옷 · 허리 리본 · 풍성한 치마
  cyl(.34, .38, .65, PINKD, 0, -.2, 0, fig);
  ring(.2, .035, GOLD_, .14); sph(.08, GEM, 0, .06, .3, fig);   // 목걸이
  cyl(.4, 1.12, 1.05, PINKD, 0, -1.02, 0, fig);
  cyl(.405, .8, .55, PINKL, 0, -.77, 0, fig);
  ring(.39, .07, WHITE_, -.52);
  ring(.8, .045, WHITE_, -1.04);
  for (var f = 0; f < 18; f++){ var fa = f / 18 * PI * 2; sph(.15, WHITE_, Math.cos(fa) * 1.08, -1.52, Math.sin(fa) * 1.08, fig).scale.set(1, .7, 1); }   // 치맛단 프릴
  [-1, 1].forEach(function(s){ sph(.16, WHITE_, s * .17, -.54, .44, fig).scale.set(1.2, .7, .5); });   // 리본
  sph(.08, GOLD_, 0, -.54, .48, fig);
  // 팔: 볼록 소매 + 흰 장갑, 오른손에는 별 요술봉
  [-1, 1].forEach(function(s){
    sph(.25, PINKL, s * .46, -.02, .02, fig);
    cyl(.09, .08, .62, SKINC, s * .57, -.34, .12, fig).rotation.z = s * .22;
    cyl(.095, .085, .28, WHITE_, s * .62, -.54, .12, fig).rotation.z = s * .22;
    sph(.12, WHITE_, s * .65, -.7, .12, fig);
  });
  cyl(.03, .03, 1.1, GOLD_, .78, -.35, .3, fig).rotation.z = -.2;
  var star = put(new THREE.ExtrudeGeometry(starShape(.25, .11), {depth: .08, bevelEnabled: false}), cm(0xffe14a), .9, .24, .26, fig);
  star.rotation.z = -.2;
  // 구두
  [-1, 1].forEach(function(s){ sph(.19, 0xe8508a, s * .24, -1.66, .95, fig).scale.set(1, .5, 1.4); });
  mergeKids(fig);   // 몸·옷·머리카락 등은 같은 재질끼리 합쳐서 가볍게
  // 머리 위 '사장' 명찰
  var tag = signPlane(1.3, .46, 256, 90, function(c, w, h){ c.fillStyle = '#c9a23a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#6b5416'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); c.fillStyle = '#3a2b1c'; c.font = '900 46px ' + FONT_KO; c.textAlign = 'center'; c.fillText('하 도 담', w / 2, 60); });
  tag.material.side = THREE.DoubleSide; tag.position.set(0, 2.2, .2); fig.add(tag);
  piv.userData.keep = true; piv.userData.dir = -1;                           // dir -1: 발끝이 축이라 매달린 샌드백과 흔들리는 방향이 반대
  world.add(piv); bagGroup = piv; bagFig = fig;
  giftCols.push({x: BX, z: BZ, r: .95});
}
// 맞았을 때: 보는 방향으로 밀려나며 흔들리고, 찌그러지고, 효과 글자가 떠올라요
function bagHit(pt, dx, dz){
  var l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
  var s = bagS, P = 2.4 + Math.random() * .6, cap = 3.5;
  s.vz = Math.max(-cap, Math.min(cap, s.vz + dx * P));
  s.vx = Math.max(-cap, Math.min(cap, s.vx - dz * P));
  s.sv += (Math.random() - .5) * 5; s.pulse = 1;
  var t = ['퍽!', '딱!', '으악!', '아야!', '헉!', '꺅!'][Math.floor(Math.random() * 6)];
  var sp = textSprite([t], 40, 'rgba(216,52,58,.92)'); sp.position.copy(pt); sp.position.y += .4; scene.add(sp);
  pops.push({sp: sp, t: 0});
  if (curId === 'secret'){   // 하도담을 때리면 탈출 정답이 크게 떠올라요
    var an = textSprite(['하도담 바보'], 52, 'rgba(24,26,34,.94)'); an.position.copy(pt); an.position.y += 1.3; scene.add(an);
    pops.push({sp: an, t: 0, life: 1.8});
  }
}
function stepBag(dt){
  pops = pops.filter(function(p){
    p.t += dt; var lf = p.life || .8;
    if (p.t > lf){ killSprite(p.sp); return false; }
    p.sp.position.y += dt * (p.life ? .6 : 1.4); p.sp.material.opacity = Math.min(1, (lf - p.t) / (lf * .45)); return true;
  });
  if (jailAnim){   // 개발자는 타자를 치고, 화가는 붓질을 해요
    jailAnim.t += dt; var jt = jailAnim.t, dv = jailAnim.dev, pt = jailAnim.pnt;
    dv.armL.rotation.x = -1.05 + Math.sin(jt * 15) * .1; dv.armR.rotation.x = -1.05 + Math.sin(jt * 15 + 2.4) * .1; dv.head.rotation.x = .1 + Math.sin(jt * .8) * .04;
    pt.armR.rotation.x = -1.15 + Math.sin(jt * 3.1) * .12; pt.armR.rotation.z = Math.sin(jt * 2.3) * .3; pt.armL.rotation.x = -.6; pt.head.rotation.x = .2 + Math.sin(jt * 1.1) * .05;
  }
  if (!bagGroup) return;
  var s = bagS, K = bagGroup.userData.dir ? 24 : 16, C = 1.3;
  s.vx += (-K * s.ax - C * s.vx) * dt; s.ax += s.vx * dt;
  s.vz += (-K * s.az - C * s.vz) * dt; s.az += s.vz * dt;
  s.sv += (-3 * s.sa - .8 * s.sv) * dt; s.sa += s.sv * dt;
  s.pulse = Math.max(0, s.pulse - dt * 4);
  var bd = bagGroup.userData.dir || 1;   // 매달린 샌드백은 1, 서 있는 사장은 -1
  bagGroup.rotation.x = s.ax * bd; bagGroup.rotation.z = s.az * bd; bagFig.rotation.y = s.sa;
  bagFig.scale.set(1 + .1 * s.pulse, 1 - .12 * s.pulse, 1 + .1 * s.pulse);
}

// ======== 캐릭터 꾸미기 ========
var PALETTE = ['#4a90e2','#e24a6f','#4ae29a','#e2b84a','#9b4ae2','#e27a4a','#4ac8e2','#7ae24a','#f2f2f2','#2b2f3a','#ff8fb1','#2f7d4f'];
var LABELS = {
  h: ['없음','🎅 산타 모자','🦌 루돌프 뿔','🎩 눈사람 모자','🧝 요정 모자','🧢 비니','👑 별 왕관'],
  f: ['기본','😊 볼터치','😄 웃는 눈','😎 선글라스','🔴 루돌프 코','👓 동그란 안경'],
  a: ['없음','🧣 빨간 목도리','🧣 초록 목도리','🍬 지팡이 사탕','🎁 선물 상자','🎄 미니 트리','🔔 방울 목걸이']
};
var RED=0xd8343a, WHITE=0xffffff, GREEN=0x2f7d4f, GOLD=0xf2c230, BLACK=0x222222, BROWN=0x7b4a2a, PINK=0xff9ab0, BLUE=0x3a6fd8, SKIN=0xffdcb8, PI=Math.PI;

// 별 모양 (왕관 장식용): 위쪽을 향한 5각 별을 얇게 눌러 만들어요
function starShape(ro, ri){
  var sh = new THREE.Shape();
  for (var k = 0; k < 10; k++){ var r = k % 2 ? ri : ro, a = Math.PI/2 + k*Math.PI/5, x = Math.cos(a)*r, y = Math.sin(a)*r; if (k) sh.lineTo(x, y); else sh.moveTo(x, y); }
  sh.closePath(); return sh;
}
// 같은 모양/재질은 모든 캐릭터가 공유 (모바일 성능)
var GE = {
  knee:new THREE.SphereGeometry(.15,10,8),
  body:new THREE.CylinderGeometry(.44,.5,1.1,12), head:new THREE.SphereGeometry(.5,12,10),
  arm:new THREE.CylinderGeometry(.1,.095,.66,8).translate(0,-.33,0), hand:new THREE.SphereGeometry(.12,8,6),
  leg:new THREE.CylinderGeometry(.15,.13,.46,8).translate(0,-.23,0), foot:new THREE.SphereGeometry(.17,8,6).scale(1,.55,1.4),
  eye:new THREE.SphereGeometry(.06,6,6), smile:new THREE.TorusGeometry(.1,.025,6,10,PI), arc:new THREE.TorusGeometry(.08,.025,6,8,PI),
  lens:new THREE.BoxGeometry(.28,.17,.08), bridge:new THREE.BoxGeometry(.1,.03,.06), cheek:new THREE.SphereGeometry(.09,8,6), nose:new THREE.SphereGeometry(.1,8,8),
  santa:new THREE.ConeGeometry(.44,.8,10), pom:new THREE.SphereGeometry(.14,8,8), brimS:new THREE.CylinderGeometry(.48,.48,.14,12),
  antA:new THREE.CylinderGeometry(.04,.05,.7,6), antB:new THREE.CylinderGeometry(.03,.04,.35,6),
  topH:new THREE.CylinderGeometry(.33,.33,.7,12), topBrim:new THREE.CylinderGeometry(.5,.5,.08,12), topBand:new THREE.CylinderGeometry(.335,.335,.12,12),
  elf:new THREE.ConeGeometry(.45,1,10), rim:new THREE.CylinderGeometry(.47,.47,.14,12), bell:new THREE.SphereGeometry(.1,8,8),
  beanie:new THREE.SphereGeometry(.46,14,10,0,PI*2,0,1.45).scale(1,1.35,1), cuff:new THREE.CylinderGeometry(.48,.48,.14,12), pom2:new THREE.SphereGeometry(.15,8,8),
  crown:new THREE.TorusGeometry(.43,.045,6,24), star5:new THREE.ExtrudeGeometry(starShape(.16,.07), {depth:.05, bevelEnabled:false}).translate(0,0,-.025),
  scarf:new THREE.TorusGeometry(.46,.12,8,14), tail:new THREE.BoxGeometry(.22,.6,.09),
  stick:new THREE.CylinderGeometry(.07,.07,1.3,10), stripe:new THREE.CylinderGeometry(.078,.078,.13,10), hook:new THREE.TorusGeometry(.22,.07,8,16,PI), cap:new THREE.SphereGeometry(.07,8,6),
  gift:new THREE.BoxGeometry(.5,.45,.5), rib1:new THREE.BoxGeometry(.52,.47,.1), rib2:new THREE.BoxGeometry(.1,.47,.52), bow:new THREE.SphereGeometry(.1,8,8),
  mTree:new THREE.ConeGeometry(.4,.9,7), mTrunk:new THREE.CylinderGeometry(.07,.07,.2,6), star:new THREE.SphereGeometry(.08,6,6),
  glass:new THREE.TorusGeometry(.15,.025,6,18), gbridge:new THREE.BoxGeometry(.1,.03,.03), gtemple:new THREE.BoxGeometry(.02,.02,.2),
  neck:new THREE.TorusGeometry(.46,.04,6,14), bell2:new THREE.SphereGeometry(.12,8,8)
};
var MC = {}, MB = {};
function mc(h){ return MC[h] || (MC[h] = new THREE.MeshLambertMaterial({color:h})); }
function mb(h){ return MB[h] || (MB[h] = new THREE.MeshBasicMaterial({color:h})); }
function P(rig, geo, col, x, y, z, rot, basic){
  var m = new THREE.Mesh(geo, basic ? mb(col) : mc(col));
  m.position.set(x, y, z); if (rot) m.rotation.set(rot[0], rot[1], rot[2]); rig.add(m); return m;
}
function hexInt(h){ return parseInt(h.slice(1), 16); }
function cleanLook(l){
  l = l || {};
  var ok = function(v, max){ return Math.floor(v) === v && v >= 0 && v <= max; };
  return {c: PALETTE.indexOf(l.c) >= 0 ? l.c : PALETTE[0], h: ok(l.h,6) ? l.h : 1, f: ok(l.f,5) ? l.f : 0, a: ok(l.a,6) ? l.a : 0};
}

function applyLook(g, look){
  var rig = g.userData.rig, s, i;
  while (rig.children.length) rig.remove(rig.children[0]);
  look = cleanLook(look);
  var bodyCol = hexInt(look.c);
  P(rig, GE.body, bodyCol, 0,.9,0);
  P(rig, GE.head, SKIN, 0,1.9,0);
  // 팔다리: 어깨/엉덩이를 축으로 흔들려요 (animLimbs)
  function mkArm(sx){ var pv = new THREE.Group(); pv.position.set(sx*.58, 1.3, 0); rig.add(pv); P(pv, GE.arm, bodyCol, 0,0,0); P(pv, GE.hand, SKIN, 0,-.7,0); return pv; }
  function mkLeg(sx){
    var pv = new THREE.Group(); pv.position.set(sx*.2, .45, 0); rig.add(pv); P(pv, GE.leg, 0x3a4a6a, 0,0,0);
    var kn = new THREE.Group(); kn.position.set(0, -.46, 0); pv.add(kn);   // 무릎: 앉을 때 정강이가 아래로 꺾여요
    var shin = P(kn, GE.leg, 0x3a4a6a, 0,0,0); shin.visible = false;
    var kb = P(kn, GE.knee, 0x3a4a6a, 0,0,0); kb.visible = false;   // 무릎을 둥글게
    var ft = P(kn, GE.foot, 0x2a2420, 0,.1,.07);
    pv.userData = {kn: kn, shin: shin, ft: ft, kb: kb}; return pv;
  }
  g.userData.limbs = {aL: mkArm(-1), aR: mkArm(1), lL: mkLeg(-1), lR: mkLeg(1)};
  g.userData.hold = look.a === 4;   // 선물 상자는 두 팔로 안고 있어요
  g.userData.cane = null;
  // 얼굴
  var f = look.f;
  if (f === 2){ P(rig, GE.arc, BLACK, -.18,1.93,.46, null, true); P(rig, GE.arc, BLACK, .18,1.93,.46, null, true); }
  else if (f === 3){ P(rig, GE.lens, BLACK, -.17,1.97,.47, null, true); P(rig, GE.lens, BLACK, .17,1.97,.47, null, true); P(rig, GE.bridge, BLACK, 0,1.99,.48, null, true); }
  else { P(rig, GE.eye, BLACK, -.18,1.95,.45, null, true); P(rig, GE.eye, BLACK, .18,1.95,.45, null, true); }
  if (f === 5){ P(rig, GE.glass, 0x2b2b2b, -.18,1.95,.475, null, true); P(rig, GE.glass, 0x2b2b2b, .18,1.95,.475, null, true); P(rig, GE.gbridge, 0x2b2b2b, 0,1.97,.49, null, true); P(rig, GE.gtemple, 0x2b2b2b, -.33,1.95,.4, null, true); P(rig, GE.gtemple, 0x2b2b2b, .33,1.95,.4, null, true); }
  if (f === 1){ P(rig, GE.cheek, PINK, -.3,1.8,.4); P(rig, GE.cheek, PINK, .3,1.8,.4); }
  if (f === 4) P(rig, GE.nose, RED, 0,1.86,.5);
  P(rig, GE.smile, BLACK, 0,1.8,.47, [0,0,PI], true);
  // 모자
  switch (look.h){
    case 1: P(rig,GE.santa,RED,0,2.6,0); P(rig,GE.pom,WHITE,0,3.0,0); P(rig,GE.brimS,WHITE,0,2.2,0); break;
    case 2: [-1,1].forEach(function(s){ P(rig,GE.antA,BROWN,s*.28,2.65,0,[0,0,-s*.45]); P(rig,GE.antB,BROWN,s*.52,2.9,0,[0,0,-s*1.0]); }); break;
    case 3: P(rig,GE.topH,BLACK,0,2.65,0); P(rig,GE.topBrim,BLACK,0,2.3,0); P(rig,GE.topBand,RED,0,2.45,0); break;
    case 4: P(rig,GE.elf,GREEN,0,2.7,0); P(rig,GE.rim,RED,0,2.2,0); P(rig,GE.bell,GOLD,0,3.2,0); break;
    case 5: P(rig,GE.beanie,BLUE,0,2.15,0); P(rig,GE.cuff,WHITE,0,2.24,0); P(rig,GE.pom2,WHITE,0,2.82,0); break;   // 높고 갸름하게, 눈썹 위로 올려 써서 얼굴을 안 가려요
    case 6: P(rig,GE.crown,GOLD,0,2.17,0,[PI/2,0,0]);   // 머리 곡면에 맞춘 금색 띠 + 둘레의 별 5개 (앞쪽 별이 가장 커요)
      for (i=0;i<5;i++){ var an = PI/2 + i*PI*2/5, sc = i === 0 ? 1.3 : 1; var st = P(rig,GE.star5,GOLD,Math.cos(an)*.43,2.16+.13*sc,Math.sin(an)*.43,[0,PI/2-an,0],true); st.scale.setScalar(sc); } break;
  }
  // 소품
  switch (look.a){
    case 1: case 2: var sc = look.a === 1 ? RED : GREEN; P(rig,GE.scarf,sc,0,1.5,0,[PI/2,0,0]); P(rig,GE.tail,sc,.28,1.2,.48,[0,0,.12]); break;
    case 3:   // 지팡이 사탕: 한 팔을 앞으로 내밀어 손으로 쥐고 세워서 들어요 (animLimbs가 손 위치를 따라 움직여요)
      var candy = new THREE.Group(); rig.add(candy); g.userData.cane = candy;
      P(candy,GE.stick,WHITE,0,-.2,0);                                                       // 몸통 (아래 -.85 ~ 위 .45, 손잡이는 원점)
      [-.75,-.48,-.21,.06,.33].forEach(function(y){ P(candy,GE.stripe,RED,0,y,0); });        // 빨간 줄무늬
      P(candy,GE.hook,RED,.22,.45,0); P(candy,GE.cap,RED,.44,.45,0);                          // 위쪽 갈고리
      break;
    case 4: P(rig,GE.gift,RED,0,.85,.7); P(rig,GE.rib1,GOLD,0,.85,.7); P(rig,GE.rib2,GOLD,0,.85,.7); P(rig,GE.bow,GOLD,0,1.14,.7); break;
    case 5: P(rig,GE.mTree,GREEN,0,1.15,-.7); P(rig,GE.mTrunk,BROWN,0,.65,-.7); P(rig,GE.star,GOLD,0,1.65,-.7); break;
    case 6: P(rig,GE.neck,GOLD,0,1.46,0,[PI/2,0,0]); P(rig,GE.bell2,GOLD,0,1.32,.5); break;
  }
}

function textSprite(lines, fs, bg){
  var cv = document.createElement('canvas'), cx = cv.getContext('2d'), lh = fs*1.35;
  cx.font = '600 '+fs+'px system-ui,sans-serif';
  var w = 40; lines.forEach(function(l){ w = Math.max(w, cx.measureText(l).width + 32); });
  cv.width = Math.min(512, Math.ceil(w)); cv.height = Math.ceil(lines.length*lh + 16);
  cx.font = '600 '+fs+'px system-ui,sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
  cx.fillStyle = bg; cx.beginPath();
  if (cx.roundRect) cx.roundRect(0,0,cv.width,cv.height,18); else cx.rect(0,0,cv.width,cv.height); cx.fill();
  cx.fillStyle = '#fff';
  lines.forEach(function(l,i){ cx.fillText(l, cv.width/2, 8 + lh*(i+.5)); });
  var sp = new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv), depthTest:false, transparent:true}));
  var sc = .011; sp.scale.set(cv.width*sc, cv.height*sc, 1); sp.renderOrder = 10;
  sp.userData.h = cv.height*sc; return sp;
}
function killSprite(sp){ if (!sp) return; if (sp.parent) sp.parent.remove(sp); sp.material.map.dispose(); sp.material.dispose(); }
function setLabel(g, name){
  g.children.filter(function(c){ return c.userData.isLabel; }).forEach(killSprite);
  var lb = textSprite([name], 30, 'rgba(0,0,0,.5)'); lb.position.y = 3.9; lb.userData.isLabel = true; g.add(lb);
}

// 걷기/앉기/눈 굴리기에 맞춰 팔다리를 움직여요. phase: 걸음 위상, move: 0~1, pose: 팔을 앞으로 뻗기
function animLimbs(g, phase, move, pose, dt){
  var u = g.userData, L = u.limbs; if (!L) return;
  var kk = Math.min(1, dt*10);
  u.amp = (u.amp||0) + (move - (u.amp||0))*kk;
  u.ap = (u.ap||0) + (((pose || u.hold) ? 1 : 0) - (u.ap||0))*kk;
  var sit = u.sitS || 0, sw = Math.sin(phase)*u.amp*(1-sit), ap = u.ap;
  var cane = u.cane; u.cp = (u.cp||0) + ((cane ? 1 : 0) - (u.cp||0))*kk; var cpw = u.cp*(1-ap);   // 사탕 들기 자세 비율
  L.lL.rotation.x = sw*.75 - 1.45*sit; L.lR.rotation.x = -sw*.75 - 1.45*sit;
  [L.lL, L.lR].forEach(function(l){   // 앉으면 허벅지는 앞으로, 정강이는 아래로 (몸통에서 이어져 나와요)
    var k = l.userData; l.position.z = .3*sit; k.kn.rotation.x = 1.45*sit;
    k.shin.visible = k.kb.visible = sit > .05; k.shin.scale.y = Math.max(sit, .01); k.ft.position.y = .1 - .56*sit;
  });
  L.aL.rotation.x = -sw*.8*(1-ap) - 1.2*ap - .45*sit*(1-ap);
  L.aR.rotation.x = (sw*.8*(1-ap) - 1.2*ap - .45*sit*(1-ap))*(1-cpw) + (-1.0 + sw*.12)*cpw;   // 사탕을 들면 오른팔을 앞으로
  if (cane){ var ca = L.aR.rotation.x; cane.position.set(.58, 1.3 - .7*Math.cos(ca), -.7*Math.sin(ca)); }   // 손 끝에 사탕을 세워 둬요
}
function makeAvatar(look, name){
  var g = new THREE.Group(), rig = new THREE.Group(); g.add(rig); g.userData.rig = rig;
  applyLook(g, look);
  if (name) setLabel(g, name);
  scene.add(g); return g;
}
function say(g, text){
  killSprite(g.userData.bub); clearTimeout(g.userData.bt);
  var lines = []; for (var i=0;i<text.length && lines.length<3;i+=14) lines.push(text.slice(i,i+14));
  var sp = textSprite(lines, 28, 'rgba(216,52,58,.92)');
  sp.position.y = 4.4 + sp.userData.h/2; g.add(sp); g.userData.bub = sp;
  g.userData.bt = setTimeout(function(){ killSprite(sp); g.userData.bub = null; }, 5000);
}

// 내 꾸미기 (브라우저에 저장)
var look = null;
try { var saved = localStorage.getItem('xmasLook'); if (saved) look = cleanLook(JSON.parse(saved)); } catch(e) {}
if (!look) look = cleanLook({c: PALETTE[Math.floor(Math.random()*PALETTE.length)], h:1, f:0, a:0});
function saveLook(){ try { localStorage.setItem('xmasLook', JSON.stringify(look)); } catch(e) {} }

var player = makeAvatar(look, '');
player.position.set(0, 0, 6);
var others = {}, idMap = {};   // idMap: 서버가 위치를 보낼 때 쓰는 짧은 번호 -> 접속 ID
function addOther(p){
  if (others[p.id]) return;
  var g = makeAvatar(p.l, p.n); g.position.set(p.x,0,p.z); g.rotation.y = p.r;
  others[p.id] = {g:g, n:p.n, i:p.i, tx:p.x, tz:p.z, tr:p.r, ty:p.y || 0, jy:p.y || 0, by:0, bs:{m:null, r:.5}, bR:p.b || 0}; idMap[p.i] = p.id;
  if (p.s >= 0){ g.userData.sitTarget = 1; g.userData.sitS = 1; g.userData.sitY = chairs[p.s] ? chairs[p.s].sy : .47; }
}
function removeOther(id){ var o = others[id]; if (!o) return; if (o.bs && o.bs.m) scene.remove(o.bs.m); scene.remove(o.g); delete idMap[o.i]; delete others[id]; }
function clearOthers(){ for (var id in others) removeOther(id); idMap = {}; }

// ---- 눈 ----
var N = touch ? 400 : 900, pos = new Float32Array(N*3);
for (var i=0;i<N;i++){ pos[i*3]=(Math.random()-.5)*60; pos[i*3+1]=Math.random()*20; pos[i*3+2]=(Math.random()-.5)*60; }
var sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos,3));
var snow = new THREE.Points(sg, new THREE.PointsMaterial({color:0xffffff,size:.18,transparent:true,opacity:.9})); scene.add(snow);

// ---- 입력 ----
var keys = {};
// 점프/달리기는 '스비컴 #9524' 계정만 쓸 수 있어요 (닉네임 + 계정 ID 앞 4자리)
var canMove = false, runOn = false, jy = 0, jv = 0, jumpBtn = null, runBtn = null;
function setMover(){
  canMove = !!uid && uid.slice(0, 4) === '9524' && myName === '스비컴';
  if (!canMove){ runOn = false; }
  if (canMove && touch && !jumpBtn){
    jumpBtn = h('button', 'pill', '⤴ 점프'); runBtn = h('button', 'pill', '🏃 달리기');
    jumpBtn.style.cssText = 'position:fixed;right:14px;bottom:calc(150px + env(safe-area-inset-bottom,0px));z-index:6';
    runBtn.style.cssText = 'position:fixed;right:14px;bottom:calc(206px + env(safe-area-inset-bottom,0px));z-index:6';
    jumpBtn.addEventListener('pointerdown', function(e){ e.preventDefault(); keys.Space = true; setTimeout(function(){ keys.Space = false; }, 120); });
    runBtn.addEventListener('click', function(){ runOn = !runOn; runBtn.textContent = runOn ? '🏃 달리는 중' : '🏃 달리기'; });
    document.body.appendChild(jumpBtn); document.body.appendChild(runBtn);
  }
  if (jumpBtn) jumpBtn.style.display = runBtn.style.display = canMove ? '' : 'none';
}
addEventListener('keydown', function(e){
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA'){ if (e.target.id === 'chatIn'){ if (e.key==='Enter') sendChat(); if (e.key==='Escape') closeChat(); } return; }
  if (e.key === 'Enter' && room && !dress && !uiOpen && !loadLock) { openChat(); return; }
  keys[e.code] = true;
});
addEventListener('keyup', function(e){ keys[e.code] = false; });
addEventListener('blur', function(){ keys = {}; });
var joyVec = {x:0,y:0}, joyId = null, joy = $('joy'), knob = $('knob');
function joyMove(e){
  var r = joy.getBoundingClientRect(), dx = e.clientX-(r.left+r.width/2), dy = e.clientY-(r.top+r.height/2);
  var max=45, len=Math.hypot(dx,dy)||1, k=Math.min(1,len/max);
  joyVec.x = dx/len*k; joyVec.y = dy/len*k;
  knob.style.transform = 'translate('+(dx/len*k*max)+'px,'+(dy/len*k*max)+'px)';
}
joy.addEventListener('pointerdown', function(e){ joyId=e.pointerId; joy.setPointerCapture(joyId); joyMove(e); });
joy.addEventListener('pointermove', function(e){ if (e.pointerId===joyId) joyMove(e); });
function joyEnd(e){ if (e.pointerId!==joyId) return; joyId=null; joyVec.x=joyVec.y=0; knob.style.transform=''; }
joy.addEventListener('pointerup', joyEnd); joy.addEventListener('pointercancel', joyEnd);
var yaw=0, pitch=.5, lookId=null, lx=0, ly=0;
// 줌: PC는 마우스 휠, 모바일은 두 손가락 핀치. zoomT = 카메라 목표 거리 (0이면 1인칭)
var ZMAX = 20, zoomT = 10, FP_D = 1.5, pts = {}, pinchD = 0, multiTouch = false;
function nPts(){ return Object.keys(pts).length; }
function pinchDist(){ var ids = Object.keys(pts), a = pts[ids[0]], b = pts[ids[1]]; return Math.hypot(a.x-b.x, a.y-b.y); }
function zoomBy(f){   // f > 1: 멀어지기, f < 1: 가까워지기
  if (dress) return;
  if (zoomT <= 0){ if (f > 1) zoomT = 1.9; return; }
  zoomT = Math.min(Math.max(ZMAX, rolling ? myR * 5 : 0), zoomT * f);   // 눈덩이가 아주 커지면 더 멀리 볼 수 있어요
  if (zoomT < 1.4) zoomT = 0;   // 가장 가까이 오면 1인칭
}
function minPitch(d){ return -1.2; }   // 3인칭·1인칭 모두 위를 올려다볼 수 있어요 (드래그를 아래로 내리면 위를 봐요)
canvas.addEventListener('contextmenu', function(e){ e.preventDefault(); });   // 우클릭 메뉴 막기
canvas.addEventListener('pointerdown', function(e){
  if (e.pointerType === 'mouse' && e.button !== 0) return;   // 마우스는 왼쪽 버튼만 써요 (우클릭·휠클릭은 무시)
  pts[e.pointerId] = {x: e.clientX, y: e.clientY}; canvas.setPointerCapture(e.pointerId); $('panel').style.display='none';
  var n = nPts();
  if (n === 1){ lookId = e.pointerId; lx = e.clientX; ly = e.clientY; }
  else if (n === 2){ lookId = null; multiTouch = true; pinchD = pinchDist(); }
});
canvas.addEventListener('pointermove', function(e){
  var q = pts[e.pointerId]; if (!q) return;
  if (e.pointerType === 'mouse' && !(e.buttons & 1)){ lookEnd(e); return; }   // 왼쪽 버튼이 이미 떼어졌으면 시점 회전 종료 (pointerup을 놓쳐도 마우스를 안 따라가요)
  q.x = e.clientX; q.y = e.clientY;
  if (nPts() >= 2){ var d = pinchDist(); if (pinchD > 0 && d > 0) zoomBy(pinchD / d); pinchD = d; return; }
  if (e.pointerId !== lookId) return;
  yaw -= (e.clientX-lx)*.006; pitch = Math.min(1.2, Math.max(minPitch(camD), pitch+(e.clientY-ly)*.005)); lx=e.clientX; ly=e.clientY;
});
function lookEnd(e){
  delete pts[e.pointerId]; pinchD = 0;
  var ids = Object.keys(pts);
  if (!ids.length){ multiTouch = false; lookId = null; }
  else if (ids.length === 1){ lookId = +ids[0]; lx = pts[ids[0]].x; ly = pts[ids[0]].y; }   // 핀치 끝나면 남은 손가락으로 시점 회전
}
canvas.addEventListener('pointerup', lookEnd); canvas.addEventListener('pointercancel', lookEnd);
canvas.addEventListener('wheel', function(e){
  e.preventDefault();
  var dy = e.deltaY * (e.deltaMode === 1 ? 33 : 1);
  zoomBy(Math.exp(Math.max(-150, Math.min(150, dy)) * .0015));
}, {passive: false});
function resize(){ renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

// ---- UI: 채팅 / 토스트 / 방 이동 ----
function toast(t, ms){ var el = $('toast'); el.textContent = t; el.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(function(){ el.style.display='none'; }, ms || 3000); }
function showNote(t, ms){ var el = $('note'); el.textContent = t; el.style.display = 'block'; el.style.whiteSpace = 'pre-line'; clearTimeout(showNote.t); showNote.t = setTimeout(function(){ el.style.display = 'none'; }, ms || 2000); }   // 다른 알림에 덮어쓰이지 않는 전용 알림창
function addLog(text, sys){
  var d = document.createElement('div'); d.textContent = text; if (sys) d.className = 'sys';
  var log = $('log'); log.appendChild(d);
  while (log.children.length > 6) log.removeChild(log.firstChild);
  setTimeout(function(){ if (d.parentNode) d.parentNode.removeChild(d); }, 20000);
}
var chatHist = [];
var CHAT_SHOW_MS = 30000;   // 게임 안에서는 30초 지난 채팅을 보여주지 않아요 (DB에는 서버가 계속 저장)
function pruneHist(){ var lim = Date.now() - CHAT_SHOW_MS; while (chatHist.length && chatHist[0].at < lim) chatHist.shift(); }
function pushHist(n, t, ts){ chatHist.push({n: n, t: t, ts: ts, at: Date.now()}); if (chatHist.length > 100) chatHist.shift(); if ($('chatHist').style.display === 'block') renderChatHist(); }
setInterval(function(){ var n = chatHist.length; pruneHist(); if (n !== chatHist.length && $('chatHist').style.display === 'block') renderChatHist(); }, 1000);
function renderChatHist(){
  pruneHist();
  var el = $('chatHist'); el.textContent = '';
  if (!chatHist.length) return;
  chatHist.slice(-40).forEach(function(c){
    var d = document.createElement('div'), tm = c.ts ? new Date(c.ts).toLocaleTimeString('ko-KR', {hour: '2-digit', minute: '2-digit'}) + ' ' : '';
    d.textContent = tm + c.n + ': ' + c.t; el.appendChild(d);
  });
  el.scrollTop = el.scrollHeight;
}
function openChat(){ $('chatbar').style.display = 'flex'; $('chatHist').style.display = 'block'; renderChatHist(); $('chatIn').focus(); }
function closeChat(){ $('chatbar').style.display = 'none'; $('chatHist').style.display = 'none'; $('chatIn').blur(); keys = {}; }
function sendChat(){
  var inp = $('chatIn'), t = inp.value.trim();
  if (t && room) room.send('chat', {t:t});
  inp.value = ''; closeChat();
}
$('chatBtn').addEventListener('click', function(){ $('chatbar').style.display === 'flex' ? closeChat() : openChat(); });
$('chatSend').addEventListener('click', sendChat);

var panelTimer = null;
function renderPanel(list){
  var p = $('panel'); p.innerHTML = '';
  list.forEach(function(r){
    var b = document.createElement('button'), full = r.count >= r.max, here = r.id === curId;
    var a = document.createElement('span'), c = document.createElement('span');
    a.textContent = (THEMES[r.id] && THEMES[r.id].name) || r.name; c.textContent = here ? '현재' : (full ? '가득 참' : r.count + '/' + r.max);
    b.appendChild(a); b.appendChild(c); b.disabled = here || full;
    b.addEventListener('click', function(){ p.style.display = 'none'; clearInterval(panelTimer); if (curId === 'secret') askExitQuiz(function(){ enter(r.id); }); else enter(r.id); });
    p.appendChild(b);
  });
}
// 비밀방에서 나갈 때는 퀴즈를 맞혀야 해요
var QUIZ_Q = '도담이를 눌러보세요', QUIZ_A = '하도담바보';
function askExitQuiz(onOk){
  keys = {}; uiOpen = true;
  var ov = document.createElement('div');
  ov.style.cssText = 'position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center';
  var box = document.createElement('div');
  box.style.cssText = 'background:var(--panel);color:var(--fg);padding:22px;border-radius:16px;width:min(320px,88vw);display:flex;flex-direction:column;gap:12px;text-align:center';
  var t = h('div', '', '🔒 ??? 탈출 퀴즈'); t.style.cssText = 'font-size:18px;font-weight:600';
  var q = h('div', '', QUIZ_Q); q.style.fontSize = '15px';
  var inp = document.createElement('input'); inp.maxLength = 20; inp.placeholder = '정답 입력'; inp.autocomplete = 'off';
  inp.style.cssText = 'font-size:16px;padding:10px;border-radius:10px;border:1px solid rgba(128,128,128,.5);background:transparent;color:var(--fg);text-align:center';
  var err = h('div', '', ''); err.style.cssText = 'font-size:13px;min-height:1.2em;color:#d8343a';
  var ok = h('button', '', '확인'), no = h('button', '', '취소');
  ok.style.cssText = 'font:inherit;font-size:16px;padding:10px;border:0;border-radius:10px;background:var(--accent);color:#fff;cursor:pointer';
  no.style.cssText = 'font:inherit;font-size:15px;padding:10px;border-radius:10px;border:1px solid rgba(128,128,128,.5);background:transparent;color:var(--fg);cursor:pointer';
  function close(){ document.body.removeChild(ov); uiOpen = false; keys = {}; }
  function submit(){
    if (inp.value.replace(/\s+/g, '') === QUIZ_A){ close(); onOk(); }
    else { err.textContent = '틀렸어요! 다시 생각해 보세요 🤔'; inp.select(); }
  }
  ok.addEventListener('click', submit); no.addEventListener('click', close);
  inp.addEventListener('keydown', function(e){ e.stopPropagation(); if (e.key === 'Enter') submit(); else if (e.key === 'Escape') close(); });
  [t, q, inp, err, ok, no].forEach(function(e){ box.appendChild(e); });
  ov.appendChild(box); document.body.appendChild(ov); inp.focus();
}
function refreshPanel(){ fetch('/api/rooms').then(function(r){ return r.json(); }).then(renderPanel).catch(function(){}); }
$('roomBtn').addEventListener('click', function(){
  var p = $('panel');
  if (p.style.display === 'flex'){ p.style.display = 'none'; clearInterval(panelTimer); return; }
  p.style.display = 'flex'; refreshPanel(); clearInterval(panelTimer); panelTimer = setInterval(refreshPanel, 4000);
});

// ---- 꾸미기 시트 ----
var dress = false, prevPitch = .5, tab = 'h', joined = false, uiOpen = false;
var TABS = [['c','몸 색'],['h','모자'],['f','얼굴'],['a','소품']];
function setLook(key, val){
  look[key] = val; applyLook(player, look); saveLook();
  if (room) room.send('look', look);
  renderSheet();
}
function renderSheet(){
  var tabs = $('tabs'), opts = $('opts'); tabs.innerHTML = ''; opts.innerHTML = '';
  TABS.forEach(function(t){
    var b = document.createElement('button'); b.textContent = t[1]; if (t[0] === tab) b.className = 'on';
    b.addEventListener('click', function(){ tab = t[0]; renderSheet(); }); tabs.appendChild(b);
  });
  if (tab === 'c'){
    PALETTE.forEach(function(c){
      var b = document.createElement('button'); b.className = 'sw' + (look.c === c ? ' on' : ''); b.style.background = c; b.setAttribute('aria-label', c);
      b.addEventListener('click', function(){ setLook('c', c); }); opts.appendChild(b);
    });
  } else {
    LABELS[tab].forEach(function(name, i){
      var b = document.createElement('button'); b.className = 'opt' + (look[tab] === i ? ' on' : ''); b.textContent = name;
      b.addEventListener('click', function(){ setLook(tab, i); }); opts.appendChild(b);
    });
  }
}
function openDress(){
  if (dress) return; dress = true; prevPitch = pitch; pitch = .2;
  document.body.classList.add('dress'); $('sheet').style.display = 'flex'; $('start').style.display = 'none'; $('panel').style.display = 'none';
  closeChat(); renderSheet();
}
function closeDress(){
  dress = false; pitch = prevPitch; document.body.classList.remove('dress'); $('sheet').style.display = 'none';
  if (!joined) $('start').style.display = 'flex';
}
$('dressBtn').addEventListener('click', openDress);
$('dress0').addEventListener('click', openDress);
$('done').addEventListener('click', closeDress);

// ---- 서버 연결 ----
var hud = $('hud'), room = null, curId = null, myName = '', client = null, busy = false;
function updateHud(){
  if (!room) return;
  hud.textContent = (inHouse >= 0 ? '🏠 ' + houseName(inHouse) + ' 안' : THEMES[curId].name) + ' · ' + (Object.keys(others).length + 1) + '명' + (rtt ? ' · ' + rtt + 'ms' : '') + (touch ? '' : ' · WASD 이동 / 휠 확대·축소 / Enter 채팅');
}
function enter(id){
  if (busy) return; busy = true;
  if (id === 'post') showLoading(nextPostMsg());
  var msg = $('msg'); msg.textContent = '접속 중...';
  if (!client) client = new Colyseus.Client((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host);
  var opts = {name: myName || $('name').value, look: look, cid: CID};
  return client.join(id, opts).catch(function(e){
    if (e && /no rooms found/.test(e.message)) return client.joinOrCreate(id, opts);
    throw e;
  }).then(function(r){
    var old = room; room = r; curId = id; busy = false; joined = true; lostGen++; reconnKick = null;
    if (old) old.leave();
    $('start').style.display = 'none'; $('roomBtn').style.display = ''; $('chatBtn').style.display = ''; $('dressBtn').style.display = ''; $('letterBtn').style.display = '';
    var hm = /^house(\d)$/.exec(id), wasIn = inHouse >= 0; inHouse = hm ? +hm[1] - 1 : -1;   // 집 방(house1~5)이면 몇 번째 집인지
    if (id !== 'post') pendingSpawn = null;
    updateHouseUI();
    clearOthers(); buildRoom(id); resetRoomState();
    if (id === 'hill') showNote('눈사람은 마을 전체에 200개까지 저장되며\n오래된 눈사람은 녹아 없어질 수 있습니다', 10000);
    bindRoom(r);
  }).catch(function(e){
    busy = false; console.error(e); hideLoading();
    var t = joined ? '그 방에 들어갈 수 없어요 (가득 찼거나 서버 오류)' : '서버에 연결하지 못했어요. 서버가 켜져 있는지 확인해 주세요.';
    if (joined) toast(t); else msg.textContent = t;
  });
}
// ---- 연결 유지: 끊기면 자동 재접속 + 연결 상태 확인(ping) ----
var lastPong = 0, rtt = 0, lostGen = 0, reconnKick = null, pongSeen = false, leaving = false;
var CID = (function(){ try { var v = sessionStorage.getItem('cid'); if (!v){ v = Math.random().toString(36).slice(2) + Date.now().toString(36); sessionStorage.setItem('cid', v); } return v; } catch (e) { return Math.random().toString(36).slice(2); } })();   // 이 탭의 식별값 (새로고침해도 같아요)
window.addEventListener('pagehide', function(e){ if (e.persisted || !room) return; leaving = true; try { room.leave(); } catch (x) {} });   // 탭을 닫거나 새로고침하면 서버에 "나갈게요"를 알려서 캐릭터가 남지 않게 해요
function bindRoom(r){
  lastPong = Date.now(); pongSeen = false;
  r.onMessage('booth', function(m){ startBooth(m, r); });
  r.onMessage('boothdel', function(path){ if (room === r) removeBoothPhoto(path); });
  r.onMessage('boothno', function(t){ if (room === r) toast(t); });
  r.onMessage('boothadd', function(path){ if (room !== r || boothList.indexOf(path) >= 0) return; boothList.unshift(path); drawBoothWall(); });
  r.onMessage('init', function(d){
    if (room !== r) return;
    if (curId === 'plaza'){ boothList = d.booth || []; drawBoothWall(); }
    myName = d.me.n; look = cleanLook(d.me.l); saveLook(); applyLook(player, look);
    setLabel(player, myName);
    if (!d.re) cloud().then(function(){ setMover(); startPoll(); return sb.auth.getSession(); }).then(function(res){   // 재접속이면 로그인·편지 다시 불러오지 않아요 (서버가 내 정보를 기억해요)
      var ss = res && res.data && res.data.session;
      if (ss && room === r) r.send('auth', {t: ss.access_token});   // 서버가 확인해서 내 기록을 불러와요
      if (curId === TREE_ROOM) return loadPosts();
    }).catch(cloudErr);
    if (!d.re){
      if (inHouse >= 0){ if (!houseG){ player.position.set(0, 0, 0); facing = Math.PI; yaw = 0; } lastSent = ''; }   // 집 안: 시작 자리는 모델이 불러와지면 정해져요
      else if (pendingSpawn){ player.position.set(pendingSpawn.x, 0, pendingSpawn.z); facing = pendingSpawn.rot; player.rotation.y = facing; yaw = pendingSpawn.rot + Math.PI; lastSent = ''; pendingSpawn = null; }   // 집에서 나오면 현관 앞
      else if (curId === 'plaza'){   // 광장: 트리에서 떨어진 가장자리 쪽, 책자 앞에서 트리를 보고 시작
        player.position.set(SPAWN.x + (Math.random() - .5) * 3, 0, SPAWN.z + Math.random()); facing = Math.PI; player.rotation.y = facing; yaw = 0; lastSent = ''; }
      else { player.position.set(d.me.x, 0, d.me.z); facing = 0; yaw = 0; }
    }   // 재접속이면 내 위치·시점은 그대로 둬요
    clearOthers(); d.players.forEach(addOther); updateHud();
    chatHist = []; var skew = d.now ? Date.now() - d.now : 0;   // 서버-내 시계 차이 보정
    (d.chat || []).forEach(function(c){ chatHist.push({n: c[0], t: c[1], ts: c[2], at: c[2] + skew}); }); pruneHist();   // 최근 30초 채팅만
    if (!d.re) chatHist.slice(-4).forEach(function(c){ addLog(c.n + ': ' + c.t, true); });
    myIdx = d.me.i; if (curId === 'hill'){ updateRank(d.rank || []); clearSnow(); (d.snow || []).forEach(upsertSnow); }
    if (d.re) addLog('다시 연결됐어요 ✅', true); else addLog(THEMES[curId].name + '에 입장했어요', true);
  });
  r.onMessage('join', function(p){ if (room!==r) return; addOther(p); updateHud(); addLog(p.n + '님이 입장했어요', true); });
  r.onMessage('leave', function(pid){ if (room!==r) return; var o = others[pid]; if (o) addLog(o.n + '님이 나갔어요', true); removeOther(pid); updateHud(); });
  r.onMessage('sit', function(m){ if (room!==r) return; var o = others[idMap[m.i]]; if (!o) return; o.g.userData.sitTarget = m.c >= 0 ? 1 : 0; if (m.c >= 0 && chairs[m.c]) o.g.userData.sitY = chairs[m.c].sy; });
  r.onMessage('sitok', function(m){ if (room!==r) return; if (seatPending === m.c) doSit(m.c); });
  r.onMessage('sitno', function(m){ if (room!==r) return; seatPending = -1; toast('다른 의자를 선택해주세요 🪑'); });
  r.onMessage('roll', function(m){
    if (room!==r) return;
    if (m.i === myIdx){ if (!m.on && rolling){ rolling = false; myR = .5; roomUI(); } return; }   // 내려놓기가 서버에서 처리되면 굴리기가 끝나요
    var o = others[idMap[m.i]]; if (o) o.bR = m.on ? m.b : 0;
  });
  r.onMessage('snow', function(m){ if (room!==r) return; var prev = snowmen[m.id], n0 = prev ? prev.d.b.length : 0; upsertSnow(m); if (m.m && n0 < 2 && m.b.length >= 2) toast('눈사람이 완성됐어요! ⛄ 가까이 가면 이름을 짓고 꾸밀 수 있어요', 4000); });
  r.onMessage('snowall', function(a){ if (room!==r) return; clearSnow(); (a || []).forEach(upsertSnow); });
  r.onMessage('snowdel', function(m){ if (room!==r) return; removeSnow(m.id); });
  r.onMessage('balls', function(a){
    if (room!==r) return;
    for (var j=0; j+1<a.length; j+=2){
      var R = a[j+1] / 100;
      if (a[j] === myIdx){ myR = R; var me = $('rankMe'); if (me) me.textContent = '내 눈덩이 ' + (R*2).toFixed(1) + 'm'; }
      else { var o = others[idMap[a[j]]]; if (o) o.bR = R; }
    }
  });
  r.onMessage('rank', function(l){ if (room!==r) return; updateRank(l); });
  r.onMessage('look', function(m){ if (room!==r) return; var o = others[m.id]; if (o) applyLook(o.g, m.l); });
  r.onMessage('snap', function(a){
    if (room !== r) return;
    for (var j=0; j+4<a.length; j+=5){   // [번호, x*10, z*10, 각도*10, 점프높이*100] 반복
      var o = others[idMap[a[j]]];
      if (o){ o.tx=a[j+1]/10; o.tz=a[j+2]/10; o.tr=a[j+3]/10; o.ty=a[j+4]/100; }
    }
  });
  r.onMessage('chat', function(m){
    if (room !== r) return;
    pushHist(m.n, m.t, m.ts);
    addLog(m.n + ': ' + m.t, false);
    var tgt = (m.id === r.sessionId) ? player : (others[m.id] && others[m.id].g);
    if (tgt) say(tgt, m.t);
  });
  r.onMessage('pong', function(t){ if (room !== r) return; lastPong = Date.now(); pongSeen = true; if (t) rtt = lastPong - t; });
  r.onLeave(function(code){ connLost(r, 'onLeave code=' + code); });   // 사용자가 직접 나간 게 아니면 자동으로 다시 연결해요
  r.onError(function(c, m){ console.warn('room error', c, m); });
  r.send('ready');
}
// 연결이 끊겼을 때: ① 같은 자리로 재접속(서버가 20초간 자리를 비워 둬요) → ② 안 되면 같은 방에 새로 입장
function connLost(r, why){
  if (room !== r || leaving) return;
  console.warn('[연결] 끊김 감지 →', why || '?');   // 내가 일부러 방을 옮긴 경우는 무시
  room = null; var gen = ++lostGen, id = curId, token = r.reconnectionToken, n = 0, mode = token ? 'token' : 'fresh', inflight = false, timer = null;
  hud.textContent = '연결이 불안정해요 · 다시 연결하는 중... 📡';
  try { r.connection && r.connection.close(); } catch (e) {}
  function giveUp(){ hud.textContent = '연결이 끊겼어요 · 새로고침 해주세요'; reconnKick = null; }
  function later(ms){ clearTimeout(timer); timer = setTimeout(attempt, ms); }
  function attempt(){
    if (gen !== lostGen || room || inflight) return;
    inflight = true; n++;
    var opts = {name: myName, look: look, cid: CID}, p;
    if (mode === 'token') p = client.reconnect(token);
    else p = client.join(id, opts).catch(function(e){ if (e && /no rooms found/.test(e.message)) return client.joinOrCreate(id, opts); throw e; });
    p.then(function(nr){
      inflight = false;
      if (gen !== lostGen || room){ try { nr.leave(); } catch (e) {} return; }
      room = nr; reconnKick = null;
      if (mode === 'fresh'){ clearOthers(); resetRoomState(); }   // 새로 입장한 경우: 서버가 내 예전 상태를 몰라요
      bindRoom(nr); updateHud();
    }).catch(function(e){
      inflight = false; if (gen !== lostGen) return;
      if (mode === 'token' && n >= 14){ mode = 'fresh'; n = 0; }   // 약 40초 동안 재접속이 안 되면 새로 입장
      else if (mode === 'fresh' && n >= 40){ giveUp(); return; }
      later(mode === 'token' ? Math.min(500 + n * 500, 3000) : Math.min(2000 + n * 1000, 8000));
    });
  }
  reconnKick = function(){ clearTimeout(timer); attempt(); };   // 인터넷이 다시 연결되면 바로 시도
  attempt();
}
// 5초마다 ping → 응답이 12초 넘게 없으면 (와이파이 전환·절전 등으로 몰래 끊긴 연결) 끊긴 것으로 보고 재접속
setInterval(function(){
  if (!room || document.hidden) return;
  if (pongSeen && Date.now() - lastPong > 12000){ connLost(room, 'pong 12초 무응답'); return; }   // 서버가 ping을 모르는 구버전이면(pong을 한 번도 못 받음) 이 검사는 건너뛰어요
  try { room.send('ping', Date.now()); } catch (e) {}
  updateHud();
}, 5000);
// 탭으로 돌아오면 바로 연결을 확인해요 (백그라운드에서 소켓이 죽는 휴대폰 대응)
document.addEventListener('visibilitychange', function(){
  if (document.hidden) return;
  if (room){ lastPong = Date.now() - 8000; try { room.send('ping', Date.now()); } catch (e) {} }
  else if (reconnKick) reconnKick();
});
window.addEventListener('online', function(){ if (reconnKick) reconnKick(); });

function go(){ enter('plaza'); }
$('go').addEventListener('click', go);
$('name').addEventListener('keydown', function(e){ if (e.key === 'Enter') go(); });


// ======== 5단계: 큰 공용 트리(장식 = 글/사진) + 개인 편지 (Supabase) ========
var SB_URL = 'https://kczfdmfazhuuxrtceyxg.supabase.co';
var SB_KEY = 'sb_publishable_K4W0EhqWiuhJSD638m-oHQ_iIRwx1jW'; // 공개용 키 (웹페이지에 넣어도 안전)
var TREE_ROOM = 'plaza';              // 큰 트리가 서 있는 방 (바꾸려면 방 id로: plaza/post/hill/cafe/secret)
var BOOTH = {x: 48, z: -4}, PHOTO_WALL = {x: 48, z: 14};
var TREE_POS = {x: 0, z: -12}, TREE_R = 8.5 * TREE_S / 3.2, MAX_POSTS = 20;
var sb = null, uid = null, isAdmin = false, cloudP = null, lastSend = 0, posts = [], pollOn = false, lastN = 0;
var PAPERS = [
  {n: '노랑 메모지',     bg: '#fff3a6', fg: '#3a2a1a'},
  {n: '분홍 편지지',     bg: '#ffd9e2', fg: '#4a2a33'},
  {n: '연두 메모지',     bg: '#d4f1dc', fg: '#1f3a2a'},
  {n: '하늘 편지지',     bg: '#d4e8ff', fg: '#1f2f4a'},
  {n: '줄 노트',         bg: '#fdf6e3', fg: '#3a2a1a', lines: true},
  {n: '크리스마스 카드', bg: '#c9353a', fg: '#ffffff'}
];
var giant = null, papers = [], giftCols = [];
var TB = [4.4, 7.4, 10.4, 13].map(function(v){ return v * TREE_S / 3.2; }), TR = [5.9, 4.7, 3.7, 2.8].map(function(v){ return v * TREE_S / 3.2; }), TS = [1, .85, .7, .5];   // 쪽지 4단: 매다는 높이 / 트리 겉면 반지름 / 쪽지 크기 (TREE_S 3.2 기준)
var CELL_W = 128, CELL_H = 160, ATL_W = 2048, ATL_H = 1024, COLS = 16, PER = 96;   // 종이 한 장 크기 / 한 장짜리 그림판에 96장

function lsGet(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
function lsSet(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
function h(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function fmt(d){ return new Date(d).toLocaleString('ko-KR', {month:'numeric', day:'numeric', hour:'2-digit', minute:'2-digit'}); }

// ---- 3D 큰 트리 ----
var treeProf = null, PH = .6, PA = 48;   // 잎 표면 지도: 높이 PH칸 · 각도 PA등분마다 가장 바깥 반지름
function measureTree(g){
  g.updateMatrixWorld(true);
  var prof = {}, v = new THREE.Vector3();
  g.traverse(function(o){
    if (!o.isMesh || !o.geometry.attributes.position || papers.indexOf(o) >= 0 || o.userData.isBow) return;
    var at = o.geometry.attributes.position;
    for (var i = 0; i < at.count; i++){
      v.fromBufferAttribute(at, i);
      if (at.normalized) v.divideScalar({Int8Array: 127, Uint8Array: 255, Int16Array: 32767, Uint16Array: 65535}[(at.data || at).array.constructor.name] || 1);   // 압축된 좌표 풀기
      v.applyMatrix4(o.matrixWorld);
      var x = v.x - g.position.x, z = v.z - g.position.z, r = Math.hypot(x, z);
      var k = Math.floor(v.y / PH) + '_' + ((Math.round(Math.atan2(z, x) / (Math.PI * 2) * PA) + PA) % PA);
      if (!(prof[k] >= r)) prof[k] = r;
    }
  });
  treeProf = prof;
}
function leafR(y, phi, fallback){
  var r = treeProf && treeProf[Math.floor(y / PH) + '_' + ((Math.round(phi / (Math.PI * 2) * PA) % PA) + PA) % PA];
  return r > 1 ? Math.min(r, fallback * 1.25) : fallback;
}
function buildGiantTree(){
  var g = new THREE.Group(); g.position.set(TREE_POS.x, 0, TREE_POS.z);
  g.userData.keep = true; world.add(g); giant = g; treeMixer = null;
  loadGlb({file: TREE_FILE, x: TREE_POS.x, z: TREE_POS.z, h: 1, solid: false, bulbs: false, onLoad: function(m, info){
    world.remove(m); m.position.set(0, .12 * TREE_S, 0); m.scale.setScalar(TREE_S); g.add(m);   // 바닥 윗면 높이만큼 올려 놓아요
    measureTree(m.parent); lastSig = ''; update3DOrn();   // 잎 표면에 맞춰 쪽지를 다시 달아요
    if (info.anims.length){
      treeMixer = new THREE.AnimationMixer(m.children[0]);
      info.anims.forEach(function(c){ treeMixer.clipAction(c).play(); });
    }
  }});
  update3DOrn();
}

// 트리 아래 선물상자
// ---- 트리에 달리는 종이 쪽지 (진짜 글씨가 들어가요) ----
function wrapText(cx, text, maxW, maxLines){
  var out = [], cur = '';
  Array.from(text).forEach(function(ch){
    if (ch === '\n'){ out.push(cur); cur = ''; return; }
    if (cx.measureText(cur + ch).width > maxW){ out.push(cur); cur = ch; } else cur += ch;
  });
  out.push(cur);
  if (out.length > maxLines){
    out = out.slice(0, maxLines); var l = out[maxLines - 1];
    while (l.length > 1 && cx.measureText(l + '…').width > maxW) l = l.slice(0, -1);
    out[maxLines - 1] = l + '…';
  }
  return out;
}
function drawPaper(cx, p, ox, oy, bmp){
  var st = PAPERS[p.ornament] || PAPERS[0], FONT = '"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif';
  cx.save(); cx.translate(ox, oy);
  cx.fillStyle = st.bg; cx.fillRect(0, 0, CELL_W, CELL_H);
  cx.strokeStyle = 'rgba(0,0,0,.2)'; cx.lineWidth = 2; cx.strokeRect(1, 1, CELL_W - 2, CELL_H - 2);
  if (p.photo_path){
    // 사진 쪽지: 폴라로이드처럼 사진 그대로 + 짧은 글
    cx.fillStyle = '#e4e9f0'; cx.fillRect(8, 16, 112, 112);
    if (bmp){
      var sw = Math.min(bmp.width, bmp.height);
      cx.drawImage(bmp, (bmp.width - sw) / 2, (bmp.height - sw) / 2, sw, sw, 8, 16, 112, 112);
    } else {
      cx.fillStyle = '#8a97a8'; cx.font = '28px sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('📷', 64, 72);
    }
    cx.strokeStyle = 'rgba(0,0,0,.3)'; cx.lineWidth = 1; cx.strokeRect(8.5, 16.5, 111, 111);
    cx.fillStyle = st.fg; cx.textBaseline = 'top'; cx.textAlign = 'left'; cx.font = '700 12px ' + FONT;
    wrapText(cx, p.body, CELL_W - 16, 2).forEach(function(l, i){ cx.fillText(l, 8, 132 + i * 14); });
  } else {
    if (st.lines){ cx.strokeStyle = 'rgba(70,110,190,.35)'; cx.lineWidth = 1; for (var y = 42; y < CELL_H - 12; y += 18){ cx.beginPath(); cx.moveTo(8, y); cx.lineTo(CELL_W - 8, y); cx.stroke(); } }
    cx.fillStyle = st.fg; cx.textBaseline = 'top'; cx.textAlign = 'left'; cx.font = '700 15px ' + FONT;
    wrapText(cx, p.body, CELL_W - 20, 6).forEach(function(l, i){ cx.fillText(l, 10, 22 + i * 18); });
    cx.globalAlpha = .7; cx.textAlign = 'right'; cx.font = '600 11px ' + FONT;
    cx.fillText('- ' + p.author_name, CELL_W - 8, CELL_H - 18);
    cx.globalAlpha = 1;
  }
  cx.fillStyle = 'rgba(255,255,255,.78)'; cx.fillRect(CELL_W / 2 - 22, 0, 44, 16);   // 붙인 테이프
  cx.strokeStyle = 'rgba(0,0,0,.15)'; cx.lineWidth = 1; cx.strokeRect(CELL_W / 2 - 22, .5, 44, 15);
  cx.restore();
}
// 쪽지가 달릴 자리: 저장된 난수(x, y)로 단·각도·줄 길이를 정해요. 가지 끝(테두리 안쪽)에서 줄에 매달려 내려와요.
// n: 최신순 번호(0 = 가장 새 쪽지). 스폰 쪽 맨 아래에서 시작해 한 바퀴 돌고, 층이 차면 위층으로 밀려 올라가요
function lerpBy(y, table){   // 높이에 맞는 값 (TB 높이표 기준)
  var k = 0; while (k < TB.length - 2 && y > TB[k + 1]) k++;
  return table[k] + (table[k + 1] - table[k]) * (y - TB[k]) / (TB[k + 1] - TB[k]);
}
function hangSlot(n){
  for (var lap = 0;; lap++){
    for (var row = 0; row < 8; row++){
      var y = TB[0] + row * 2.1 + lap % 2 * 1.05, R = Math.max(2.5, lerpBy(y, TR)), sc = Math.max(.75, Math.min(1, lerpBy(y, TS)));
      var count = Math.floor(2 * Math.PI * R * .85 / (1.9 * sc));
      if (n < count) return {y: y, R: R, sc: sc, phi: Math.PI / 2 - (n + lap % 2 * .5) / count * Math.PI * 2};
      n -= count;
    }
  }
}
function hangSpec(p, n){
  var x = p.x, y = p.y, s2 = (x * 1000.37 + y * 77.7) % 1, s3 = (x * 7919.13 + y * 104.3) % 1, s4 = (x * 313.7 + y * 5791.1) % 1;
  var slot = hangSlot(n), R = slot.R, sc = slot.sc, phi = slot.phi, dx = Math.cos(phi), dz = Math.sin(phi);
  var yA = slot.y + .8 - (n % 2) * .3 - s4 * .1, hw = .72 * sc, hh = .9 * sc, ls = (.14 + s4 * .14) * sc;    // 반 폭, 반 높이, 줄 길이
  var surf = leafR(yA, phi, R), low = leafR(yA - ls - 2 * hh, phi, R);
  var rTop = Math.min(Math.max(surf + .2, low - .05), surf + 1), rBot = rTop + .22;   // 거의 세로로 세워서 옆에서 보이게
  var A = [dx * (surf - .15), yA, dz * (surf - .15)];                    // 걸린 자리 (가지 속)
  var yaw = (s3 - .5) * .15, cy = Math.cos(yaw), sy = Math.sin(yaw);
  var nx = dx * cy - dz * sy, nz = dx * sy + dz * cy;
  var roll = (n % 2 ? -1 : 1) * (.03 + s2 * .05), cr = Math.cos(roll), sr = Math.sin(roll);   // 종이 전체를 번갈아 갸우뚱
  var side = [nz, 0, -nx], rt = [side[0] * cr, sr, side[2] * cr];
  var T = [dx * rTop, yA - ls, dz * rTop], out = rBot - rTop, down = Math.sqrt(Math.max(.1, 4 * hh * hh - out * out));
  var d = [dx * out + side[0] * sr * down, -down * cr, dz * out + side[2] * sr * down];
  var TL = [T[0] - rt[0] * hw, T[1] - rt[1] * hw, T[2] - rt[2] * hw], TRr = [T[0] + rt[0] * hw, T[1] + rt[1] * hw, T[2] + rt[2] * hw];
  var BL = [TL[0] + d[0], TL[1] + d[1], TL[2] + d[2]], BR = [TRr[0] + d[0], TRr[1] + d[1], TRr[2] + d[2]];
  // 빨간 리본: 날개 두 개 + 꼬리 두 개
  var B = [A[0] + dx * .33, A[1] - .04, A[2] + dz * .33];
  function P(a, b){ return [B[0] + side[0] * a * sc, B[1] + b * sc, B[2] + side[2] * a * sc]; }
  var bow = [].concat(P(0,0), P(-.24,.13), P(-.24,-.11), P(0,0), P(.24,-.11), P(.24,.13),
                      P(0,0), P(-.16,-.26), P(-.06,-.27), P(0,0), P(.06,-.27), P(.16,-.26));
  return {q: [].concat(TL, TRr, BR, BL), s: [].concat(B, TL, B, TRr), bow: bow, a: B, n: [dx, 0, dz], ph: s2 * 6.28};
}
// 4) 걸린 자리를 중심으로 좌우로 천천히 흔들어요
function swingPapers(t){
  papers.forEach(function(m){
    var u = m.userData, parts = [[m, 12], [u.lines, 12], [u.bow, 36]];
    parts.forEach(function(pt, pi){
      var at = pt[0].geometry.attributes.position, arr = at.array, base = u.base[pi], len = pt[1];
      u.specs.forEach(function(sp, k){
        var ang = Math.sin(t * 1.6 + sp.ph) * (pi === 2 ? .03 : .11), c = Math.cos(ang), sn = Math.sin(ang), n = sp.n, a = sp.a;
        for (var i = k * len; i < (k + 1) * len; i += 3){
          var x = base[i] - a[0], y = base[i+1] - a[1], z = base[i+2] - a[2], dot = (n[0] * x + n[2] * z) * (1 - c);
          arr[i]   = a[0] + x * c - n[2] * y * sn + n[0] * dot;
          arr[i+1] = a[1] + y * c + (n[2] * x - n[0] * z) * sn;
          arr[i+2] = a[2] + z * c + n[0] * y * sn + n[2] * dot;
        }
      });
      at.needsUpdate = true;
    });
  });
}

// 사진 미리보기(썸네일) 내려받기: 한 번 받은 건 기억해 두고, 동시에 4장까지만 받아요
var thumbCache = {}, thumbWait = {}, thumbQ = [], thumbBusy = 0, lastSig = '';
async function fetchThumb(path){
  var r = await sb.storage.from('photos').download(path.replace(/\.jpg$/, '_t.jpg'));
  if (r.error || !r.data) r = await sb.storage.from('photos').download(path);   // 미리보기가 없던 옛 사진은 원본 사용
  if (r.error || !r.data) throw (r.error || new Error('no photo'));
  return await createImageBitmap(r.data);
}
function pumpThumbs(){
  while (thumbBusy < 4 && thumbQ.length){
    var path = thumbQ.shift(); thumbBusy++;
    (function(path){
      fetchThumb(path).then(function(bmp){
        thumbCache[path] = bmp; var w = thumbWait[path] || []; delete thumbWait[path]; w.forEach(function(cb){ cb(bmp); });
      }).catch(function(){ thumbCache[path] = 'fail'; delete thumbWait[path]; })
        .then(function(){ thumbBusy--; pumpThumbs(); });
    })(path);
  }
}
function wantThumb(path, cb){
  var c = thumbCache[path];
  if (c){ if (c !== 'fail') cb(c); return; }
  if (thumbWait[path]){ thumbWait[path].push(cb); return; }
  thumbWait[path] = [cb]; thumbQ.push(path); pumpThumbs();
}
function update3DOrn(){
  if (!giant) return;
  var list = posts.slice(-400), sig = list.map(function(p){ return p.id; }).join(',');
  if (sig === lastSig && papers.length) return;      // 바뀐 게 없으면 다시 만들지 않아요
  lastSig = sig;
  papers.forEach(function(m){
    var pg = m.userData.pg, ln = m.userData.lines; pg.dead = true; clearTimeout(pg.timer);
    giant.remove(m); m.geometry.dispose(); m.material.map.dispose(); m.material.dispose();
    giant.remove(ln); ln.geometry.dispose(); ln.material.dispose();
    var bw = m.userData.bow; giant.remove(bw); bw.geometry.dispose(); bw.material.dispose();
  });
  papers = [];
  var pages = Math.ceil(list.length / PER);
  for (var pi = 0; pi < pages; pi++){
    var chunk = list.slice(pi * PER, pi * PER + PER), n = chunk.length, pg = {dead: false, tex: null, timer: null};
    var cv = document.createElement('canvas'); cv.width = ATL_W; cv.height = ATL_H; var cx = cv.getContext('2d');
    var pos = new Float32Array(n * 12), uv = new Float32Array(n * 8), idx = new Uint16Array(n * 6), lp = new Float32Array(n * 12), bp = new Float32Array(n * 36), specs = [], ids = [];
    chunk.forEach(function(p, k){
      var col = k % COLS, row = Math.floor(k / COLS), ox = col * CELL_W, oy = row * CELL_H;
      var cached = p.photo_path ? thumbCache[p.photo_path] : null;
      drawPaper(cx, p, ox, oy, (cached && cached !== 'fail') ? cached : null);
      if (p.photo_path && !cached) wantThumb(p.photo_path, function(bmp){
        if (pg.dead) return;
        drawPaper(cx, p, ox, oy, bmp);
        if (!pg.timer) pg.timer = setTimeout(function(){ pg.timer = null; if (!pg.dead && pg.tex) pg.tex.needsUpdate = true; }, 400);
      });
      var u0 = col * CELL_W / ATL_W, u1 = (col + 1) * CELL_W / ATL_W, v1 = 1 - row * CELL_H / ATL_H, v0 = 1 - (row + 1) * CELL_H / ATL_H;
      uv.set([u0, v1, u1, v1, u1, v0, u0, v0], k * 8);
      var sp = hangSpec(p, list.length - 1 - (pi * PER + k));
      pos.set(sp.q, k * 12); lp.set(sp.s, k * 12); bp.set(sp.bow, k * 36); specs.push(sp);
      idx.set([k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3], k * 6);
      ids.push(p.id);
    });
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(new THREE.BufferAttribute(idx, 1));
    var tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4; pg.tex = tex;
    var mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({map: tex, side: THREE.DoubleSide}));
    var lgeo = new THREE.BufferGeometry(); lgeo.setAttribute('position', new THREE.BufferAttribute(lp, 3));
    var lines = new THREE.LineSegments(lgeo, new THREE.LineBasicMaterial({color: 0xfff1c1}));   // 매다는 줄
    lines.raycast = function(){}; lines.frustumCulled = false;
    mesh.userData.ids = ids; mesh.userData.isPaper = true; mesh.userData.pg = pg; mesh.userData.lines = lines; mesh.frustumCulled = false;
    var bgeo = new THREE.BufferGeometry(); bgeo.setAttribute('position', new THREE.BufferAttribute(bp, 3));
    var bow = new THREE.Mesh(bgeo, new THREE.MeshBasicMaterial({color: 0xc8202c, side: THREE.DoubleSide}));
    bow.raycast = function(){}; bow.frustumCulled = false; bow.userData.isBow = true;
    mesh.userData.bow = bow; mesh.userData.specs = specs; mesh.userData.base = [pos.slice(), lp.slice(), bp.slice()];
    giant.add(lines); giant.add(bow); giant.add(mesh); papers.push(mesh);
  }
}

// ---- Supabase 연결 ----
function cloud(){
  if (cloudP) return cloudP;
  cloudP = (async function(){
    if (!window.SBCreate) throw new Error('저장소 라이브러리를 아직 불러오지 못했어요. 새로고침 후 다시 시도해 주세요.');
    if (!sb) sb = window.SBCreate(SB_URL, SB_KEY);
    var s = (await sb.auth.getSession()).data.session;
    if (!s){ var r = await sb.auth.signInAnonymously(); if (r.error) throw r.error; s = r.data.session; }
    uid = s.user.id;
    var up = await sb.from('profiles').upsert({id: uid, nickname: myName || '손님', updated_at: new Date().toISOString()});
    if (up.error) throw up.error;
    try {   // 관리자인지 확인 (admins 표에 내 uid가 있으면 관리자). 실패해도 일반 유저로 계속 진행
      var ad = await sb.from('admins').select('user_id').eq('user_id', uid).maybeSingle();
      isAdmin = !!(ad && ad.data);
    } catch(e){ isAdmin = false; }
    return true;
  })().catch(function(e){ cloudP = null; throw e; });
  return cloudP;
}
function cloudErr(e){
  console.error(e);
  var m = (e && (e.message || e.code)) || '';
  var t = '저장 서버 오류가 났어요. 잠시 후 다시 시도해 주세요.';
  if (/anonymous/i.test(m)) t = '익명 로그인이 꺼져 있어요. Supabase에서 Allow anonymous sign-ins를 켜 주세요.';
  else if (/rate|too many|429/i.test(m)) t = '접속이 잠시 몰렸어요. 1~2분 뒤 다시 시도해 주세요.';
  else if (/permission denied/i.test(m)) t = '표 사용 권한이 없어요. supabase-step5-v2.sql을 실행했는지 확인해 주세요.';
  else if (/row-level security/i.test(m)) t = '허용되지 않는 작업이에요. (쪽지는 한 사람당 최대 ' + MAX_POSTS + '개까지 달 수 있어요)';
  else if (/does not exist|42P01|schema cache|PGRST205/i.test(m)) t = '표가 아직 없어요. supabase-step5-v2.sql을 SQL Editor에서 실행해 주세요.';
  else if (/라이브러리/.test(m)) t = m;
  toast(t, 6000);
}
async function loadPosts(){
  var r = await sb.from('tree_posts').select('id,author_id,author_name,ornament,x,y,body,photo_path,created_at', {count: 'exact'}).order('created_at', {ascending: false}).limit(400);
  if (r.error) throw r.error;
  lastPostCount = r.count; posts = (r.data || []).reverse(); update3DOrn();   // 최신 400장을 오래된 순으로
  await loadLikes();
}
// ---- 하트(좋아요) ----
var likes = [], likesBy = {};
async function loadLikes(){
  try {
    var all = [];
    for (var from = 0; from < 10000; from += 1000){   // 1000개씩 나눠서 가져오기
      var r = await sb.from('tree_post_likes').select('post_id,user_id,user_name,created_at').order('created_at', {ascending: true}).range(from, from + 999);
      if (r.error) throw r.error;
      all = all.concat(r.data || []);
      if (!r.data || r.data.length < 1000) break;
    }
    likes = all;
  } catch(e){ likes = []; }   // 좋아요 표가 아직 없어도 쪽지는 정상 표시
  likesBy = {};
  likes.forEach(function(l){ (likesBy[l.post_id] = likesBy[l.post_id] || []).push(l); });
}
function likeList(pid){ return likesBy[pid] || []; }
function iLiked(pid){ return likeList(pid).some(function(l){ return l.user_id === uid; }); }
async function toggleLike(p){
  var was = iLiked(p.id);
  if (was){
    likesBy[p.id] = likeList(p.id).filter(function(l){ return l.user_id !== uid; });
  } else {
    (likesBy[p.id] = likeList(p.id)).push({post_id: p.id, user_id: uid, user_name: myName || '손님', created_at: new Date().toISOString()});
  }
  renderTree();   // 먼저 화면에 반영
  try {
    var r = was
      ? await sb.from('tree_post_likes').delete().eq('post_id', p.id).eq('user_id', uid)
      : await sb.from('tree_post_likes').insert({post_id: p.id, user_id: uid, user_name: myName || '손님'});
    if (r.error && !(r.error.code === '23505')) throw r.error;   // 이미 눌렀던 경우(중복)는 무시
  } catch(e){
    cloudErr(e); await loadLikes(); renderTree();   // 실패하면 서버 상태로 되돌림
  }
}
var lastPostCount = -1;
async function checkPosts(){
  if (curId !== TREE_ROOM || !sb || !uid || uiOpen || document.visibilityState !== 'visible') return;
  try {
    var r = await sb.from('tree_posts').select('id', {count: 'exact', head: true});
    if (!r.error && r.count !== lastPostCount) await loadPosts();
  } catch(e){}
}

// ---- 공통 UI ----
function openModal(id){ keys = {}; closeChat(); uiOpen = true; $(id).style.display = 'flex'; }
function closeModals(){ $('tm').style.display = 'none'; uiOpen = false; }
$('tmClose').addEventListener('click', closeModals);

async function resizeImage(file){
  var bmp = await createImageBitmap(file);
  var sc = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  var cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * sc); cv.height = Math.round(bmp.height * sc);
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  var q = .82, blob = null;
  for (var n = 0; n < 4; n++){
    blob = await new Promise(function(res){ cv.toBlob(res, 'image/jpeg', q); });
    if (blob && blob.size <= 1.8 * 1024 * 1024) break;
    q -= .15;
  }
  if (!blob) throw new Error('resize failed');
  return blob;
}
async function makeThumb(blob){
  var bmp = await createImageBitmap(blob), sw = Math.min(bmp.width, bmp.height);
  var cv = document.createElement('canvas'); cv.width = cv.height = 256;
  cv.getContext('2d').drawImage(bmp, (bmp.width - sw) / 2, (bmp.height - sw) / 2, sw, sw, 0, 0, 256, 256);
  return await new Promise(function(res){ cv.toBlob(res, 'image/jpeg', .78); });
}
async function uploadPhoto(blob, withThumb){
  var id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2);
  var path = uid + '/' + id + '.jpg';
  var up = await sb.storage.from('photos').upload(path, blob, {contentType: 'image/jpeg'});
  if (up.error) throw up.error;
  if (withThumb){   // 트리에 붙일 작은 미리보기 (실패해도 글은 올라가요)
    try { var tb = await makeThumb(blob); if (tb) await sb.storage.from('photos').upload(path.replace(/\.jpg$/, '_t.jpg'), tb, {contentType: 'image/jpeg'}); } catch(e){}
  }
  return path;
}
async function attachPhoto(card, path){
  if (!path) return;
  try {
    var r = await sb.storage.from('photos').createSignedUrl(path, 3600);
    if (r.data && r.data.signedUrl){ var im = h('img'); im.alt = '첨부 사진'; im.src = r.data.signedUrl; card.appendChild(im); }
  } catch(e){}
}
function photoRow(holder){
  var wrap = h('div', ''), row = h('div', 'row'), file = document.createElement('input');
  file.type = 'file'; file.accept = 'image/*'; file.style.display = 'none';
  var prev = h('img', 'prev'), btn = h('button', 'opt', holder.photo ? '📷 사진 바꾸기' : '📷 사진 첨부');
  if (holder.photo){ prev.src = URL.createObjectURL(holder.photo); prev.style.display = 'block'; }
  btn.addEventListener('click', function(){ file.click(); });
  file.addEventListener('change', async function(){
    var f = file.files[0]; if (!f) return;
    try { holder.photo = await resizeImage(f); prev.src = URL.createObjectURL(holder.photo); prev.style.display = 'block'; btn.textContent = '📷 사진 바꾸기'; }
    catch(e){ toast('사진을 읽을 수 없어요. 다른 사진을 골라 주세요'); }
  });
  row.appendChild(btn); wrap.appendChild(row); wrap.appendChild(file); wrap.appendChild(prev);
  return wrap;
}
function delButton(onDelete){
  var del = h('button', '', '삭제');
  del.addEventListener('click', async function(){
    if (!del.dataset.sure){ del.dataset.sure = '1'; del.textContent = '한 번 더 누르면 삭제'; setTimeout(function(){ del.dataset.sure = ''; del.textContent = '삭제'; }, 3000); return; }
    try { await onDelete(); } catch(e){ cloudErr(e); }
  });
  return del;
}

// ---- 큰 트리 창 ----
var tp = {mode: 'view', sel: null, pick: 0, text: '', photo: null};
function myCount(){ return posts.filter(function(p){ return p.author_id === uid; }).length; }
function preview(t){ t = t.replace(/\s+/g, ' '); return t.length > 60 ? t.slice(0, 60) + '…' : t; }
async function openTreeModal(selId){
  openModal('tm');
  $('tmTitle').textContent = '🎄 만연트리'; $('tmTabs').innerHTML = ''; $('tmBody').textContent = '불러오는 중...';
  try {
    await cloud(); await loadPosts();
    tp.mode = 'view'; tp.sel = selId || null; tp.text = ''; tp.photo = null; renderTree();
  } catch(e){ cloudErr(e); closeModals(); }
}
function detailCard(p){
  var st = PAPERS[p.ornament] || PAPERS[0], card = h('div', 'paperbig');
  card.style.background = st.bg; card.style.color = st.fg;
  var meta = h('div', 'meta'); meta.appendChild(h('span', '', p.author_name + ' · ' + fmt(p.created_at)));
  var acts = h('span', '');
  if (p.author_id === uid || isAdmin){   // 내 쪽지이거나, 관리자면 삭제 가능
    acts.appendChild(delButton(async function(){
      var d = await sb.from('tree_posts').delete().eq('id', p.id); if (d.error) throw d.error;
      if (p.photo_path) sb.storage.from('photos').remove([p.photo_path, p.photo_path.replace(/\.jpg$/, '_t.jpg')]);
      tp.sel = null; await loadPosts(); renderTree();
    }));
  }
  var cl = h('button', '', '닫기'); cl.addEventListener('click', function(){ tp.sel = null; renderTree(); });
  acts.appendChild(document.createTextNode(' ')); acts.appendChild(cl);
  meta.appendChild(acts); card.appendChild(meta); card.appendChild(h('div', 'txt', p.body)); attachPhoto(card, p.photo_path);
  // 하트 버튼 + 누른 사람 목록
  var ll = likeList(p.id), on = iLiked(p.id), bar = h('div', 'likebar');
  var lk = h('button', on ? 'on' : '', on ? '♥ 좋아요 취소' : '♡ 좋아요');   // 하트 버튼: 누르면 좋아요/취소
  lk.addEventListener('click', function(){ toggleLike(p); });
  var cnt = h('button', '', '좋아요 ' + ll.length + '개 ' + (tp.likeOpen === p.id ? '▴' : '▾'));   // 개수 버튼: 누르면 누른 사람 목록
  cnt.disabled = !ll.length;
  cnt.addEventListener('click', function(){ tp.likeOpen = (tp.likeOpen === p.id ? null : p.id); renderTree(); });
  bar.appendChild(lk); bar.appendChild(cnt); card.appendChild(bar);
  if (ll.length && tp.likeOpen === p.id){
    var box = h('div', 'likers'); box.appendChild(h('b', '', '♥ 좋아요 누른 사람 (' + ll.length + ')'));
    box.appendChild(document.createTextNode(ll.map(function(l){ return l.user_name; }).join(', ')));
    card.appendChild(box);
  }
  return card;
}
function renderTree(){
  var body = $('tmBody'); body.innerHTML = ''; $('tmTabs').innerHTML = '';
  if (tp.mode === 'compose'){ renderCompose(body); return; }
  body.appendChild(h('div', 'hint', '쪽지 ' + posts.length + '개 · 눌러서 펼쳐 보세요 (내 쪽지 ' + myCount() + '/' + MAX_POSTS + ')'));
  var row = h('div', 'pal');
  var add = h('button', 'go2', '✍️ 쪽지 달기');
  add.disabled = myCount() >= MAX_POSTS;
  if (add.disabled) add.textContent = '쪽지는 최대 ' + MAX_POSTS + '개까지예요';
  add.addEventListener('click', function(){ tp.mode = 'compose'; tp.sel = null; renderTree(); });
  var rf = h('button', 'opt', '🔄 새로고침');
  rf.addEventListener('click', async function(){ try { await loadPosts(); renderTree(); } catch(e){ cloudErr(e); } });
  row.appendChild(add); row.appendChild(rf); body.appendChild(row);
  if (!posts.length){ body.appendChild(h('div', 'empty', '아직 달린 쪽지가 없어요. 첫 쪽지를 달아 보세요!')); return; }
  var grid = h('div', 'pgrid');
  posts.slice().reverse().forEach(function(p){
    var st = PAPERS[p.ornament] || PAPERS[0], c = h('button', 'pcard' + (tp.sel === p.id ? ' sel' : ''));
    c.style.background = st.bg; c.style.color = st.fg;
    c.appendChild(h('div', 'pt', preview(p.body))); c.appendChild(h('div', 'pa', (p.photo_path ? '📷 ' : '') + '- ' + p.author_name + (likeList(p.id).length ? '  ♥ ' + likeList(p.id).length : '')));
    c.setAttribute('aria-expanded', tp.sel === p.id);
    c.addEventListener('click', function(){ tp.sel = tp.sel === p.id ? null : p.id; renderTree(); });
    if (tp.sel !== p.id){ grid.appendChild(c); return; }
    var open = detailCard(p);   // 접힌 줄 자리에 펼친 쪽지를 대신 놓아요
    open.addEventListener('click', function(e){
      if (e.target.closest('button,a,img,input,.likers')) return;
      tp.sel = null; renderTree();
    });
    grid.appendChild(open);
    setTimeout(function(){ if (open.isConnected) open.scrollIntoView({block: 'nearest'}); }, 0);
  });
  body.appendChild(grid);
}
function renderCompose(body){
  var st = PAPERS[tp.pick] || PAPERS[0];
  body.appendChild(h('div', 'hint', '종이를 고르고 글을 적으면, 트리 위 아무 곳에 쪽지로 달려요 🎄'));
  var pal = h('div', 'pal');
  PAPERS.forEach(function(s, i){
    var b = h('button', 'swatch' + (tp.pick === i ? ' on' : '')); b.style.background = s.bg;
    b.title = s.n; b.setAttribute('aria-label', s.n); b.setAttribute('aria-pressed', tp.pick === i);
    b.addEventListener('click', function(){ tp.pick = i; renderTree(); });
    pal.appendChild(b);
  });
  body.appendChild(pal);
  var comp = h('div', 'comp');
  var ta = h('textarea'); ta.maxLength = 300; ta.rows = 6; ta.placeholder = '쪽지에 담을 글을 적어 주세요 (모두에게 보여요)'; ta.value = tp.text;
  ta.style.background = st.bg; ta.style.color = st.fg; ta.style.border = '1px solid rgba(0,0,0,.25)';
  var cnt = h('div', 'cnt', ta.value.length + '/300');
  ta.addEventListener('input', function(){ tp.text = ta.value; cnt.textContent = ta.value.length + '/300'; });
  comp.appendChild(ta); comp.appendChild(cnt); comp.appendChild(photoRow(tp));
  var send = h('button', 'go2', '트리에 달기'), cancel = h('button', 'opt', '취소');
  cancel.addEventListener('click', function(){ tp.mode = 'view'; renderTree(); });
  send.addEventListener('click', async function(){
    var t = tp.text.trim();
    if (!t && tp.photo) t = '📷';
    if (!t){ toast('글이나 사진을 넣어 주세요'); return; }
    if (Date.now() - lastSend < 3000){ toast('잠시 후에 다시 시도해 주세요'); return; }
    send.disabled = true;
    try {
      await cloud();
      var path = tp.photo ? await uploadPhoto(tp.photo, true) : null;
      var ins = await sb.from('tree_posts').insert({author_id: uid, author_name: myName || '손님', ornament: tp.pick,
        x: +Math.random().toFixed(4), y: +Math.random().toFixed(4), body: t, photo_path: path}).select('id').single();
      if (ins.error) throw ins.error;
      lastSend = Date.now(); toast('쪽지를 트리에 달았어요 🎄');
      tp.mode = 'view'; tp.text = ''; tp.photo = null; tp.sel = ins.data ? ins.data.id : null;
      await loadPosts(); renderTree();
    } catch(e){ cloudErr(e); send.disabled = false; }
  });
  var br = h('div', 'pal'); br.appendChild(send); br.appendChild(cancel);
  body.appendChild(comp); body.appendChild(br);
}

// ---- 편지 ----
var lt = {tab: 'in', to: null, text: '', photo: null, atBox: false, isMember: false};
// 편지를 보낼 수 있는 사람은 이 5명뿐이에요. 편지는 to_member(멤버 key)로 보관하고,
// ??? 방의 사칙을 눌러 비밀번호로 인증한 멤버만 받은 편지를 볼 수 있어요.
var MEMBERS = [
  {key: 'sia',   name: '시아', color: '#000000'},
  {key: 'note',  name: '노트', color: '#b4a0c9'},
  {key: 'sori',  name: '소리', color: '#ff99cc'},
  {key: 'od',    name: '오드', color: '#7f0021'},
  {key: 'dodam', name: '도담', color: '#3950a1'}
];
var myKeyCache = null, myKeyAt = 0;
async function getMyKey(force){   // 내가 5명 중 누구인지 (비밀번호로 인증했으면 그 멤버 key, 아니면 null)
  if (myKeyCache) return myKeyCache;
  if (!force && Date.now() - myKeyAt < 120000) return null;   // 멤버가 아니면 2분 동안은 다시 묻지 않아요
  myKeyAt = Date.now();
  try { var q = await sb.rpc('my_member_key'); if (q && !q.error && q.data) myKeyCache = q.data; } catch(e){}
  return myKeyCache;
}
// ---- 멤버 본인 인증: ??? 맵의 사칙을 5번 누르면 열려요. 비밀번호는 코드에 없고 Supabase에서 확인해요 ----
var ruleSheet = null, ruleTaps = 0, ruleTapAt = 0;
function tapRules(){
  var now = Date.now(); ruleTaps = now - ruleTapAt < 3000 ? ruleTaps + 1 : 1; ruleTapAt = now;
  if (ruleTaps >= 5){ ruleTaps = 0; openMemberAuth(); }
}
function openMemberAuth(){
  var ov = boothOverlay(), pick = null, row = h('div', '', ''), pw = document.createElement('input'), go = h('button', 'pill', '인증하기'), msg = h('div', '', '');
  msg.style.cssText = 'min-height:24px;margin:12px auto;font-size:15px;font-weight:700';
  function say(t, ok){ msg.textContent = t; msg.style.color = ok ? '#8ef0a8' : '#ffb3b3'; }
  ov.appendChild(h('h3', '', '멤버 본인 인증'));
  MEMBERS.forEach(function(m){
    var b = h('button', 'pill', m.name); b.style.margin = '4px';
    b.onclick = function(){ pick = m; Array.prototype.forEach.call(row.children, function(x){ x.style.outline = ''; }); b.style.outline = '4px solid #ffd84a'; };
    row.appendChild(b);
  });
  pw.type = 'password'; pw.placeholder = '비밀번호'; pw.autocomplete = 'off'; pw.style.cssText = 'display:block;margin:16px auto;font-size:16px;padding:10px;width:220px';
  go.onclick = async function(){
    if (!pick || !pw.value){ say('이름을 고르고 비밀번호를 입력해 주세요'); return; }
    go.disabled = true; say('확인하는 중...', true);
    try {
      await cloud();
      var r = await sb.rpc('claim_member', {p_key: pick.key, p_pw: pw.value}); if (r.error) throw r.error;
      if (r.data === 'ok'){
        myKeyCache = pick.key; lastN = 0; pw.value = '';
        say(pick.name + '님 인증 완료! 편지함에서 받은 편지를 볼 수 있어요 💌', true); pollLetters();
        setTimeout(function(){ if (ov.isConnected){ ov.remove(); uiOpen = false; keys = {}; } }, 2500); return;
      }
      say(r.data === 'locked' ? '여러 번 틀렸어요. 10분 뒤에 다시 해 주세요' : r.data === 'unset' ? '아직 비밀번호가 설정되지 않았어요' : '비밀번호가 맞지 않아요');
    } catch(e){ cloudErr(e); say('인증하지 못했어요. 잠시 후 다시 시도해 주세요'); }
    pw.value = ''; go.disabled = false;
  };
  ov.append(row, pw, msg, go);
}
function inboxFilter(q, key){   // 받은 편지: 비밀번호로 인증한 멤버 key 앞으로 온 것만
  return q.eq('to_member', key || '');
}

function setBadge(n){ var b = $('lbadge'); b.textContent = n; b.style.display = n ? 'inline-block' : 'none'; }
async function pollLetters(){
  if (!sb || !uid || document.visibilityState !== 'visible') return;
  try {
    var seen = lsGet('xmasSeen') || '1970-01-01T00:00:00Z';
    var key = await getMyKey();
    if (!key){ setBadge(0); lastN = 0; return; }   // 받는 대상이 아니면 새 편지 알림도 없어요
    var r = await inboxFilter(sb.from('letters').select('id', {count: 'exact', head: true}), key).gt('created_at', seen);
    if (r.error) return;
    var n = r.count || 0; setBadge(n);
    if (n > lastN) toast('💌 새 편지가 도착했어요!', 4000);
    lastN = n;
  } catch(e){}
}
function startPoll(){
  if (pollOn) return; pollOn = true;
  pollLetters(); setInterval(pollLetters, 20000);
  setInterval(checkPosts, 45000);
}
async function openLetters(tab, to, atBox){
  openModal('tm');
  $('tmTitle').textContent = '💌 편지함'; $('tmTabs').innerHTML = ''; $('tmBody').textContent = '불러오는 중...';
  try { await cloud(); lt.isMember = !!(await getMyKey(true)); lt.atBox = !!atBox; if (to) lt.to = to; lt.tab = tab || 'in'; if (lt.tab === 'in' && !lt.isMember) lt.tab = 'out'; renderLetters(); }
  catch(e){ cloudErr(e); closeModals(); }
}
function renderLetters(){
  var tabs = $('tmTabs'); tabs.innerHTML = '';
  [['in', '받은 편지'], ['out', '보낸 편지'], ['write', '✉️ 편지 쓰기']].filter(function(t){ return t[0] !== 'in' || lt.isMember; }).forEach(function(t){
    var b = h('button', 'opt' + (lt.tab === t[0] ? ' on' : ''), t[1]);
    b.addEventListener('click', function(){ lt.tab = t[0]; renderLetters(); });
    tabs.appendChild(b);
  });
  if (lt.tab === 'write') writePane(); else letterList(lt.tab);
}
async function letterList(kind){
  var body = $('tmBody'); body.innerHTML = '';
  var list = h('div', 'mlist', '불러오는 중...'); body.appendChild(list);
  try {
    var q = sb.from('letters').select('*').order('created_at', {ascending: false}).limit(50);
    q = kind === 'in' ? inboxFilter(q, await getMyKey()) : q.eq('from_id', uid);
    var r = await q; if (r.error) throw r.error;
    var rows = r.data || []; list.textContent = '';
    if (!rows.length){ list.appendChild(h('div', 'empty', kind === 'in' ? '받은 편지가 아직 없어요' : '보낸 편지가 아직 없어요')); return; }
    if (kind === 'in'){ lsSet('xmasSeen', rows[0].created_at); setBadge(0); lastN = 0; }
    rows.forEach(function(m){
      var card = h('div', 'card'), meta = h('div', 'meta');
      meta.appendChild(h('span', '', (kind === 'in' ? '보낸 사람: ' + m.from_name : '받는 사람: ' + m.to_name) + ' · ' + fmt(m.created_at)));
      var acts = h('span', '');
      if (kind === 'out') acts.appendChild(delButton(async function(){
        var d = await sb.from('letters').delete().eq('id', m.id); if (d.error) throw d.error;
        if (m.photo_path) sb.storage.from('photos').remove([m.photo_path, m.photo_path.replace(/\.jpg$/, '_t.jpg')]);
        card.remove();
      }));
      meta.appendChild(acts);
      card.appendChild(meta); card.appendChild(h('div', 'txt', m.body)); attachPhoto(card, m.photo_path); list.appendChild(card);
    });
  } catch(e){ cloudErr(e); list.textContent = '불러오지 못했어요'; }
}
function writePane(){
  var body = $('tmBody'); body.innerHTML = '';
  if (!lt.atBox){   // 편지 쓰기는 우체통 방 가운데 우체부에게서만 열려요
    var nb = h('div', 'comp');
    nb.appendChild(h('div', 'hint', '✉️ 편지는 \"만연 마을\" 가운데에 있는 우체부에게서만 쓸 수 있어요'));
    if (curId !== 'post'){
      var gob = h('button', 'go2', '📮 만연 마을로 가기'); gob.addEventListener('click', function(){ closeModals(); enter('post'); });
      nb.appendChild(gob);
    } else nb.appendChild(h('div', 'hint', '우체부 가까이 가서 \"✉️ 편지 작성하기\"를 눌러 주세요'));
    body.appendChild(nb); return;
  }
  var box = h('div', 'comp');
  if (!lt.to){
    box.appendChild(h('div', 'hint', '편지를 받을 사람을 골라 주세요'));
    MEMBERS.forEach(function(m){
      var b = h('button', 'opt', ''), dot = h('span', '', '● ');
      dot.style.color = m.color; b.appendChild(dot); b.appendChild(document.createTextNode(m.name));
      b.addEventListener('click', function(){ lt.to = {key: m.key, name: m.name}; writePane(); });
      box.appendChild(b);
    });
    body.appendChild(box); return;
  }
  var chip = h('div', 'row');
  chip.appendChild(h('b', '', '받는 사람: ' + lt.to.name));
  var chg = h('button', 'opt', '바꾸기'); chg.addEventListener('click', function(){ lt.to = null; writePane(); });
  chip.appendChild(chg); box.appendChild(chip);
  var ta = h('textarea'); ta.maxLength = 500; ta.rows = 5; ta.placeholder = lt.to.name + '님만 볼 수 있는 편지예요 💌'; ta.value = lt.text;
  var cnt = h('div', 'cnt', ta.value.length + '/500');
  ta.addEventListener('input', function(){ lt.text = ta.value; cnt.textContent = ta.value.length + '/500'; });
  box.appendChild(ta); box.appendChild(cnt); box.appendChild(photoRow(lt));
  var send = h('button', 'go2', '편지 보내기');
  send.addEventListener('click', async function(){
    var t = lt.text.trim();
    if (!t){ toast('편지 내용을 입력해 주세요'); return; }
    if (Date.now() - lastSend < 3000){ toast('잠시 후에 다시 보내 주세요'); return; }
    var mem = MEMBERS.filter(function(m){ return m.key === lt.to.key; })[0];
    if (!mem){ toast('받는 사람을 다시 골라 주세요'); lt.to = null; writePane(); return; }
    send.disabled = true;
    try {
      await cloud();
      var path = lt.photo ? await uploadPhoto(lt.photo) : null;
      var row = {from_id: uid, from_name: myName || '손님', to_member: mem.key, to_name: mem.name, body: t, photo_path: path};
      var ins = await sb.from('letters').insert(row);
      if (ins.error) throw ins.error;
      lastSend = Date.now(); toast('편지를 보냈어요 💌');
      lt.text = ''; lt.photo = null; lt.to = null; lt.tab = 'out'; renderLetters();
    } catch(e){ cloudErr(e); send.disabled = false; }
  });
  box.appendChild(send); body.appendChild(box);
}
$('letterBtn').addEventListener('click', function(){ openLetters('in'); });

// ======== 방별 기능: 우체통 / 눈덩이 / 카페 의자 ========
var seat = null, seatPending = -1, rolling = false, myR = .5, myIdx = -1, nearFn = null, curSpec = '';
var jailAnim = null;   // 감방 안 개발자·화가 움직임 (비밀방에서만)
var bagGroup = null, bagFig = null, bagS = {ax: 0, az: 0, vx: 0, vz: 0, sa: 0, sv: 0, pulse: 0}, pops = [];
var myBallS = {m: null, r: .5};
var ballGeo = new THREE.SphereGeometry(1, 20, 14);
var ballMat = new THREE.MeshLambertMaterial({map: canvasTex(256, 128, function(c, w, h){
  c.fillStyle = '#f6fbff'; c.fillRect(0, 0, w, h); var r = seeded(5);
  for (var i = 0; i < 60; i++){ c.fillStyle = 'rgba(150,180,215,' + (.15 + r() * .25) + ')'; c.beginPath(); c.arc(r() * w, r() * h, 4 + r() * 14, 0, 7); c.fill(); }
})});
function makeBall(){ var m = new THREE.Mesh(ballGeo, ballMat); scene.add(m); return m; }
// 눈덩이: 캐릭터 앞에서 굴러가요. 크기는 서버가 알려주는 값으로 서서히 커져요.
function stepBall(b, gx, gz, rotY, tR, dt){
  if (tR <= 0){ if (b.m){ scene.remove(b.m); b.m = null; } return; }
  if (!b.m){ b.m = makeBall(); b.r = tR; b.m.position.set(gx + Math.sin(rotY) * (tR + .8), tR, gz + Math.cos(rotY) * (tR + .8)); }
  b.r += (tR - b.r) * Math.min(1, dt * 6);
  var bd = b.r + .8, tx = gx + Math.sin(rotY) * bd, tz = gz + Math.cos(rotY) * bd, kb = Math.min(1, dt * 10), ox = b.m.position.x, oz = b.m.position.z;
  b.m.position.x += (tx - ox) * kb; b.m.position.z += (tz - oz) * kb; b.m.position.y = b.r; b.m.scale.setScalar(b.r);
  b.m.rotation.x += (b.m.position.z - oz) / b.r; b.m.rotation.z -= (b.m.position.x - ox) / b.r;
}
// ---- 내려놓은 눈덩이 / 눈사람 ----
// 서버가 알려주는 데이터 {id, x, z, a(바라보는 각도), b(반지름*100 목록, 큰 것부터), n(이름), o(만든 사람), m(1이면 내 것)}
var snowGroup = new THREE.Group(); scene.add(snowGroup);
var snowmen = {}, snowCols = [], nameTarget = null, stackHint = false;
var eyeGeo = new THREE.SphereGeometry(1, 10, 8), noseGeo = new THREE.ConeGeometry(1, 1, 10);
var eyeMat = new THREE.MeshLambertMaterial({color: 0x111111}), noseMat = new THREE.MeshLambertMaterial({color: 0xff8a1f});
function snowRadii(d){ return d.b.map(function(v){ return v / 100; }); }
// 눈사람 꾸미기: 서버가 보내는 k = {c 몸색, h 모자, s 목도리, u 단추, a 팔, g 안경} (숫자는 아래 목록의 번호)
var BODY_COLS = [0xffffff, 0xffd6e7, 0xcfe8ff, 0xd4f5dc, 0xfff3b8, 0xe3d4ff, 0xffd9b8, 0xb8c2cc];
var SCARF_COLS = [0, 0xe53935, 0x1e88e5, 0x43a047, 0xfdd835, 0xec407a, 0x8e24aa];
var HAT_NAMES = ['없음', '🎩 신사모자', '🧶 털모자'];
var bodyMats = {};
function bodyMat(c){ if (!c) return ballMat; return bodyMats[c] || (bodyMats[c] = (function(){ var m = ballMat.clone(); m.color.setHex(BODY_COLS[c]); return m; })()); }
var cylU = new THREE.CylinderGeometry(1, 1, 1, 14), boxU = new THREE.BoxGeometry(1, 1, 1);
var tubeU = new THREE.TorusGeometry(1, .16, 8, 22), halfU = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
function snowDeco(g, k, r, ys){
  var top = r.length - 1, rt = r[top], yt = ys[top], bi = Math.max(0, top - 1), rb = r[bi], yb = ys[bi], i;
  function add(geo, mat, sx, sy, sz, x, y, z, rz){ var m = new THREE.Mesh(geo, mat); m.scale.set(sx, sy, sz); m.position.set(x, y, z); if (rz) m.rotation.z = rz; g.add(m); return m; }
  if (k.h === 1){   // 신사모자
    add(cylU, cm(0x222222), rt * .75, rt * .06, rt * .75, 0, yt + rt * .9, 0);
    add(cylU, cm(0x222222), rt * .45, rt * .7, rt * .45, 0, yt + rt * 1.25, 0);
    add(cylU, cm(0xc62828), rt * .46, rt * .12, rt * .46, 0, yt + rt * 1.0, 0);
  } else if (k.h === 2){   // 털모자
    add(halfU, cm(0xe53935), rt * .9, rt * .9, rt * .9, 0, yt + rt * .45, 0);
    add(cylU, cm(0xfafafa), rt * .93, rt * .16, rt * .93, 0, yt + rt * .45, 0);
    add(eyeGeo, cm(0xfafafa), rt * .17, rt * .17, rt * .17, 0, yt + rt * 1.43, 0);
  }
  if (k.s > 0 && SCARF_COLS[k.s]){   // 목도리: 머리 아래를 한 바퀴 + 앞으로 늘어진 끝자락
    var sm = cm(SCARF_COLS[k.s]), ny = yt - rt * .72, ty = ny - rt * .34, dy = ty - yb;
    var ring = add(tubeU, sm, rt * .74, rt * .74, rt * .74, 0, ny, 0); ring.rotation.x = Math.PI / 2;
    add(boxU, sm, rt * .2, rt * .62, rt * .08, rt * .32, ty, Math.sqrt(Math.max(0, rb * rb - dy * dy)) + rt * .07);
  }
  if (k.u){   // 단추 3개 (머리 바로 아래 몸통 앞쪽)
    [.35, 0, -.35].forEach(function(f){ var yy = f * rb; add(eyeGeo, cm(0x222222), rb * .075, rb * .075, rb * .075, 0, yb + yy, Math.sqrt(Math.max(0, rb * rb - yy * yy)) * .99); });
  }
  if (k.a){   // 나뭇가지 팔
    [-1, 1].forEach(function(sx){
      var phi = .65, len = rb * 1.1, sxp = sx * rb * .92, syp = yb + rb * .25;
      add(cylU, cm(0x6d4c41), rb * .035, len, rb * .035, sxp + sx * Math.cos(phi) * len / 2, syp + Math.sin(phi) * len / 2, 0, -sx * (Math.PI / 2 - phi));
    });
  }
}
function refreshSnowCols(){
  snowCols = []; for (var id in snowmen){ var d = snowmen[id].d; snowCols.push({x: d.x, z: d.z, r: d.b[0] / 100}); }
}
function removeSnowObj(sm){
  sm.g.children.filter(function(c){ return c.userData.isLabel; }).forEach(killSprite);
  snowGroup.remove(sm.g);
}
function removeSnow(id){ var sm = snowmen[id]; if (!sm) return; removeSnowObj(sm); delete snowmen[id]; refreshSnowCols(); }
function clearSnow(){ for (var id in snowmen) removeSnowObj(snowmen[id]); snowmen = {}; snowCols = []; }
function upsertSnow(d){
  if (curId !== 'hill') return;
  var old = snowmen[d.id]; if (old) removeSnowObj(old);
  var g = new THREE.Group(), r = snowRadii(d), y = 0, ys = [], i, kk = d.k || {c: 0, h: 0, s: 0, u: 0, a: 0, g: 0};
  for (i = 0; i < r.length; i++){   // 큰 눈덩이가 아래, 작은 눈덩이가 위. 살짝 겹쳐서 눈사람처럼 보여요
    y = i === 0 ? r[0] : ys[i-1] + r[i-1] + r[i] - r[i] * .25; ys.push(y);
    var b = new THREE.Mesh(ballGeo, bodyMat(kk.c)); b.position.y = y; b.scale.setScalar(r[i]); b.rotation.set(i * 1.3, i * 2.1, 0); g.add(b);
  }
  var top = r.length - 1, rt = r[top], H = ys[top] + rt;
  if (r.length >= 2){   // 눈덩이가 두 개 이상이면 눈과 코가 생겨요 (맨 위 눈덩이 앞쪽)
    [-1, 1].forEach(function(sx){
      var e = new THREE.Mesh(eyeGeo, eyeMat); e.scale.setScalar(rt * .1);
      e.position.set(sx * rt * .3, ys[top] + rt * .25, rt * .93); g.add(e);
    });
    var nose = new THREE.Mesh(noseGeo, noseMat); nose.scale.set(rt * .11, rt * .55, rt * .11); nose.rotation.x = Math.PI / 2;
    nose.position.set(0, ys[top] - rt * .02, rt * .92 + rt * .27); g.add(nose);
    snowDeco(g, kk, r, ys);
  }
  if (d.n){
    var lb = textSprite(['⛄ ' + d.n], 30, 'rgba(0,0,0,.55)'); lb.position.y = H + .6 + lb.userData.h / 2; lb.userData.isLabel = true; g.add(lb);
  }
  g.position.set(d.x, 0, d.z); g.rotation.y = d.a; g.userData.snowId = d.id; snowGroup.add(g);
  snowmen[d.id] = {d: d, g: g};
  refreshSnowCols();
}
// 내가 굴리는 눈덩이를 내려놓을 자리(캐릭터 앞)가 내 눈사람 근처인지 (서버와 같은 기준)
function stackTarget(){
  var R = myR, dx = player.position.x + Math.sin(facing) * (R + .8), dz = player.position.z + Math.cos(facing) * (R + .8), best = null, bd = 1e9;
  for (var id in snowmen){
    var d = snowmen[id].d; if (!d.m || d.b.length >= 8) continue;
    var dd = Math.hypot(dx - d.x, dz - d.z);
    if (dd < d.b[0] / 100 + R + 2 && dd < bd){ bd = dd; best = d; }
  }
  return best;
}
// 이름을 지을 수 있는(내 것, 눈덩이 2개 이상) 가장 가까운 눈사람
function nameCandidate(){
  var best = null, bd = 1e9;
  for (var id in snowmen){
    var d = snowmen[id].d; if (!d.m || d.b.length < 2) continue;
    var dd = Math.hypot(player.position.x - d.x, player.position.z - d.z);
    if (dd < d.b[0] / 100 + 4 && dd < bd){ bd = dd; best = d; }
  }
  return best;
}
function openSnowName(id){
  var sm = snowmen[id]; if (!sm || !room) return;
  var d = sm.d;
  if (!d.m){ toast('⛄ ' + (d.n || '이름 없는 눈사람') + ' · ' + (d.o || '누군가') + '님의 눈사람', 3000); return; }
  if (d.b.length < 2){ toast('눈덩이를 하나 더 쌓으면 눈사람이 돼요! 이름도 짓고 꾸밀 수 있어요 ⛄', 3500); return; }
  keys = {}; uiOpen = true;
  var work = {c: 0, h: 0, s: 0, u: 0, a: 0, g: 0}, kx; for (kx in work) if (d.k && d.k[kx]) work[kx] = d.k[kx];
  var saved = false;
  function preview(){ upsertSnow(Object.assign({}, d, {k: Object.assign({}, work)})); }   // 고르는 즉시 눈사람에 보여줘요
  var ov = document.createElement('div');
  ov.style.cssText = 'position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.35);display:flex;align-items:flex-end;justify-content:center;padding:8px';
  var box = document.createElement('div');
  box.style.cssText = 'background:var(--panel);color:var(--fg);padding:16px;border-radius:16px;width:min(360px,94vw);max-height:78vh;overflow:auto;display:flex;flex-direction:column;gap:10px;text-align:center';
  var t = h('div', '', '⛄ 눈사람 이름·꾸미기'); t.style.cssText = 'font-size:18px;font-weight:600';
  var inp = document.createElement('input'); inp.maxLength = 12; inp.placeholder = '이름 (최대 12자)'; inp.autocomplete = 'off'; inp.value = d.n || '';
  inp.style.cssText = 'font-size:16px;padding:10px;border-radius:10px;border:1px solid rgba(128,128,128,.5);background:transparent;color:var(--fg);text-align:center';
  var line = 'border:2px solid rgba(128,128,128,.4)', on = 'border:2px solid var(--accent)';
  function row(label, build){
    var w = h('div', ''), l = h('div', '', label); l.style.cssText = 'font-size:13px;opacity:.75;margin-bottom:4px';
    var r = h('div', ''); r.style.cssText = 'display:flex;gap:6px;justify-content:center;flex-wrap:wrap';
    build(r); w.appendChild(l); w.appendChild(r); box.appendChild(w);
  }
  function hex(c){ return '#' + ('000000' + c.toString(16)).slice(-6); }
  function pick(key, val, el, group){   // 같은 줄에서 하나만 고르기
    el.addEventListener('click', function(){ work[key] = val; group.forEach(function(g){ g.el.style.cssText = g.base + ';' + (g.val === val ? on : line); }); preview(); });
  }
  function choices(r, key, items, mk){
    var group = [];
    items.forEach(function(v, idx){
      var el = mk(v, idx), base = el.style.cssText; group.push({el: el, base: base, val: idx});
      el.style.cssText = base + ';' + (work[key] === idx ? on : line); pick(key, idx, el, group); r.appendChild(el);
    });
  }
  function swatch(col){ var e = document.createElement('button'); e.style.cssText = 'width:30px;height:30px;border-radius:50%;cursor:pointer;padding:0;background:' + (col === 0 ? 'transparent' : hex(col)); if (col === 0) e.textContent = '🚫'; return e; }
  function tag(txt){ var e = h('button', '', txt); e.style.cssText = 'font:inherit;font-size:14px;padding:6px 10px;border-radius:10px;background:transparent;color:var(--fg);cursor:pointer'; return e; }
  box.appendChild(t); box.appendChild(inp);
  row('몸 색', function(r){ choices(r, 'c', BODY_COLS, function(c){ return swatch(c); }); });
  row('모자', function(r){ choices(r, 'h', HAT_NAMES, function(n){ return tag(n); }); });
  row('목도리', function(r){ choices(r, 's', SCARF_COLS, function(c){ return swatch(c); }); });
  row('소품', function(r){
    [['u', '🔘 단추'], ['a', '🌿 나뭇가지 팔']].forEach(function(it){
      var el = tag(it[1]); function paint(){ el.style.border = work[it[0]] ? '2px solid var(--accent)' : '2px solid rgba(128,128,128,.4)'; }
      paint(); el.addEventListener('click', function(){ work[it[0]] = work[it[0]] ? 0 : 1; paint(); preview(); }); r.appendChild(el);
    });
  });
  var ok = h('button', '', '저장'), rm = h('button', '', '🗑 눈사람 치우기'), no = h('button', '', '닫기');
  ok.style.cssText = 'font:inherit;font-size:16px;padding:10px;border:0;border-radius:10px;background:var(--accent);color:#fff;cursor:pointer';
  rm.style.cssText = no.style.cssText = 'font:inherit;font-size:14px;padding:10px;border-radius:10px;border:1px solid rgba(128,128,128,.5);background:transparent;color:var(--fg);cursor:pointer';
  function close(){ document.body.removeChild(ov); uiOpen = false; keys = {}; if (!saved && snowmen[id]) upsertSnow(d); }   // 저장 안 하고 닫으면 원래 모습으로
  function save(){
    saved = true;
    if (room){ if (inp.value.trim() !== (d.n || '')) room.send('snowname', {id: id, n: inp.value}); room.send('snowdeco', {id: id, k: work}); }
    close(); toast('저장했어요 ⛄', 2000);
  }
  var armed = false;
  rm.addEventListener('click', function(){   // 실수로 지우지 않게 한 번 더 눌러야 해요
    if (!armed){ armed = true; rm.textContent = '정말 치울까요? 한 번 더 누르세요'; return; }
    saved = true; if (room) room.send('snowrm', {id: id}); close();
  });
  ok.addEventListener('click', save); no.addEventListener('click', close);
  ov.addEventListener('click', function(e){ if (e.target === ov) close(); });
  inp.addEventListener('keydown', function(e){ e.stopPropagation(); if (e.key === 'Enter') save(); else if (e.key === 'Escape') close(); });
  [ok, rm, no].forEach(function(e){ box.appendChild(e); });
  ov.appendChild(box); document.body.appendChild(ov);
}
$('nameBtn').addEventListener('click', function(){ if (nameTarget) openSnowName(nameTarget); });

// 앉기/일어나기 동작: 몸이 의자 높이만큼 부드럽게 올라가요
function animSit(g, on, sy, dt){
  var s = g.userData.sitS || 0; s += ((on ? 1 : 0) - s) * Math.min(1, dt * 9); g.userData.sitS = s;
  g.userData.rig.position.y = (sy || .47) * s;
}
// 벽 · 가구에 막히기
function collide(pos){
  if (roomBounds.hx){ pos.x = Math.max(-roomBounds.hx, Math.min(roomBounds.hx, pos.x)); pos.z = Math.max(-roomBounds.hz, Math.min(roomBounds.hz, pos.z)); }
  else { var d = Math.hypot(pos.x, pos.z); if (d > roomBounds.c){ pos.x *= roomBounds.c / d; pos.z *= roomBounds.c / d; } }
  if (giant){
    var tdx = pos.x - TREE_POS.x, tdz = pos.z - TREE_POS.z, tdd = Math.hypot(tdx, tdz);
    if (tdd < TREE_R){ if (tdd < .001) pos.z = TREE_POS.z + TREE_R; else { var tk = TREE_R / tdd; pos.x = TREE_POS.x + tdx * tk; pos.z = TREE_POS.z + tdz * tk; } }
  }
  giftCols.forEach(function(gc){
    var gx = pos.x - gc.x, gz = pos.z - gc.z, gd = Math.hypot(gx, gz);
    if (gd < gc.r){ var gk = gc.r / (gd || 1); pos.x = gc.x + gx * gk; pos.z = gc.z + gz * gk; }
  });
  snowCols.forEach(function(sc){
    var sx = pos.x - sc.x, sz = pos.z - sc.z, sd = Math.hypot(sx, sz), sr = sc.r + .4;
    if (sd < sr){ var sk = sr / (sd || 1); if (sd < .001){ pos.x = sc.x + sr; } else { pos.x = sc.x + sx * sk; pos.z = sc.z + sz * sk; } }
  });
  rectCols.forEach(function(rc){
    var m = rc.m === undefined ? .45 : rc.m;
    if (rc.rot !== undefined){   // 회전한 상자: 상자 기준 좌표로 바꿔서 밀어낸 뒤 되돌려요
      var rc_c = Math.cos(rc.rot), rc_s = Math.sin(rc.rot), rdx = pos.x - rc.cx, rdz = pos.z - rc.cz;
      var lx = rdx * rc_c - rdz * rc_s, lz = rdx * rc_s + rdz * rc_c, hx = rc.hx + m, hz = rc.hz + m;
      if (Math.abs(lx) < hx && Math.abs(lz) < hz){
        if (hx - Math.abs(lx) < hz - Math.abs(lz)) lx = (lx < 0 ? -hx : hx); else lz = (lz < 0 ? -hz : hz);
        pos.x = rc.cx + lx * rc_c + lz * rc_s; pos.z = rc.cz - lx * rc_s + lz * rc_c;
      }
      return;
    }
    var x0 = rc.x0 - m, x1 = rc.x1 + m, z0 = rc.z0 - m, z1 = rc.z1 + m;
    if (pos.x > x0 && pos.x < x1 && pos.z > z0 && pos.z < z1){
      var dl = pos.x - x0, dr = x1 - pos.x, dt = pos.z - z0, db = z1 - pos.z, mn = Math.min(dl, dr, dt, db);
      if (mn === dl) pos.x = x0; else if (mn === dr) pos.x = x1; else if (mn === dt) pos.z = z0; else pos.z = z1;
    }
  });
}
function openMail(){   // 우체부 가까이에서만 편지를 쓸 수 있어요
  var dx = player.position.x - MAIL_POS.x, dz = player.position.z - MAIL_POS.z;
  if (dx * dx + dz * dz > 11 * 11){ toast('우체부 가까이 가서 눌러 주세요'); return; }
  openLetters('write', null, true);
}
function interactSpec(){   // 가까이 가면 나타나는 버튼
  if (boothRun) return null;
  if (curId === 'cafe' && !seat){
    var ms = [[drinkHits[0], '🍫 코코아 만들기', openDrink], [coffeeHits[0], '☕ 커피 만들기', openCoffee]];
    for (var di = 0; di < ms.length; di++){ if (!ms[di][0]) continue; var dp = ms[di][0].position;
      if (Math.hypot(player.position.x - dp.x, player.position.z - dp.z) < 4.5) return {x: dp.x, z: dp.z, r: 4.5, label: ms[di][1], fn: ms[di][2]}; }
  }
  if (curId === 'plaza' && inBooth()) return {x: player.position.x, z: player.position.z, r: 1, label: '📸 다 같이 네컷 찍기', fn: openColorPicker};
  if (inHouse >= 0) return (houseExitPos && houseM && houseM.lv === 1) ? {x: houseExitPos.x, z: houseExitPos.z, r: 3.2, label: '🚪 밖으로 나가기', fn: leaveHouse} : null;
  if (curId === 'post' && mailGroup){ var hi = nearHouse(); if (hi >= 0){ var hd0 = houseDoor(hi); return {x: hd0.x, z: hd0.z, r: HOUSE_NEAR_R, label: '🏠 ' + houseName(hi) + ' 들어가기', fn: function(){ enterHouse(hi); }}; } }
  if (curId === 'plaza' && Math.hypot(player.position.x - BOOK_POS.x, player.position.z - BOOK_POS.z) < 7.6) return {x: BOOK_POS.x, z: BOOK_POS.z, r: 7.6, label: '📖 책자 펼쳐 보기', fn: openBooklet};
  if (curId === TREE_ROOM && giant) return {x: TREE_POS.x, z: TREE_POS.z, r: TREE_R + 5.4, label: '🎄 크리스마스 트리 보기', fn: openTreeModal};
  if (curId === 'post' && mailGroup) return {x: MAIL_POS.x, z: MAIL_POS.z, r: 11, label: '✉️ 편지 작성하기', fn: openMail};
  return null;
}
$('treeNear').addEventListener('click', function(){ if (nearFn) nearFn(); });

// ---- 병풍 책자 (광장 스폰 자리 앞) ----
var SPAWN = {x: 0, z: 24}, BOOK_POS = {x: 0, z: 18}, BOOK_TOP = 1.3, BOOK_S = 1.4;
var bk = null;
function buildBooklet(){
  put(new THREE.BoxGeometry(1.5, BOOK_TOP, .9), cm(0xf4eee3), BOOK_POS.x, BOOK_TOP / 2, BOOK_POS.z);   // 받침대
  put(new THREE.BoxGeometry(1.62, .08, 1.02), cm(0xa5402f), BOOK_POS.x, .04, BOOK_POS.z);
  rectCols.push({x0: BOOK_POS.x - .75, x1: BOOK_POS.x + .75, z0: BOOK_POS.z - .45, z1: BOOK_POS.z + .45});
  if (!bk) makeBooklet();
}
function makeBooklet(){
  var B = window.BOOKLET, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var book = new B.Leaflet(B.PAGES, matchMedia('(pointer:coarse)').matches ? 800 : 1200, renderer.capabilities.getMaxAnisotropy(), calm);
  var over = new THREE.Scene();   // 펼쳐 볼 때는 따로 그려서 나무나 다른 사람에게 가려지지 않아요
  var dim = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshBasicMaterial({color: 0x2a0d09, transparent: true, opacity: 0, depthWrite: false, depthTest: false}));
  dim.renderOrder = 1; over.add(dim);
  var ui = h('div'); ui.style.cssText = 'position:fixed;inset:0;z-index:45;display:none;touch-action:none';
  var cap = h('div'); cap.style.cssText = 'position:absolute;left:16px;right:16px;bottom:130px;max-height:30%;overflow:auto;color:#fff;display:none;white-space:pre-line;font-size:15px;line-height:1.5;text-shadow:0 1px 4px #000;pointer-events:none';
  var nav = h('div'); nav.style.cssText = 'position:absolute;left:0;right:0;bottom:0;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px));display:flex;flex-wrap:wrap;justify-content:center;gap:8px';
  ui.appendChild(cap); ui.appendChild(nav); document.body.appendChild(ui);
  function btn(label, fn){ var b = h('button', 'pill', label); b.onclick = function(){ fn(); sync(); b.blur(); }; nav.appendChild(b); return b; }
  var bPrev = btn('이전 면', function(){ book.step(-1); }), bAll = btn('전체 보기', function(){ book.all(); }), bNext = btn('다음 면', function(){ book.step(1); });
  var bFlip = btn('뒤집기', function(){ book.flip(); }), bClose = btn('접어서 내려놓기', closeBooklet);
  function sync(){
    var f = !!book.focus, p = f && B.PAGES[book.page()];
    bPrev.hidden = bNext.hidden = bAll.hidden = !f; bClose.hidden = f;
    bFlip.textContent = f ? '이 면 뒤집기' : book.back ? '앞면 보기' : '뒷면 보기';
    cap.style.display = p && innerWidth < 700 ? 'block' : 'none';
    cap.textContent = p ? [p.title, p.artist, p.text].filter(Boolean).join('\n') : '';
  }
  var ray = new THREE.Raycaster(), drag = null;
  function at(e){ ray.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), camera); return ray.intersectObjects(book.panels)[0]; }
  ui.addEventListener('pointerdown', function(e){ if (e.target !== ui) return; drag = {id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, far: 0}; ui.setPointerCapture(e.pointerId); });
  ui.addEventListener('pointermove', function(e){
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.lx, dy = e.clientY - drag.ly; drag.lx = e.clientX; drag.ly = e.clientY; drag.far = Math.max(drag.far, Math.hypot(e.clientX - drag.x, e.clientY - drag.y));
    if (!book.focus && drag.far > 6){ book.to.y += dx * .0075; book.to.x = Math.max(-.7, Math.min(.7, book.to.x + dy * .005)); }
  });
  function up(e){
    if (!drag || e.pointerId !== drag.id) return; var d = drag; drag = null; if (e.type === 'pointercancel') return;
    if (d.far > 6){ var dx = e.clientX - d.x; if (book.focus && Math.abs(dx) > 40) book.step(dx < 0 ? 1 : -1); else if (!book.focus) book.to.x *= .35; sync(); return; }
    var hit = at(e);
    if (!hit){ if (book.focus) book.all(); }
    else if (book.t === 1){ var m = hit.face.materialIndex, i = hit.object.userData.panel; if (m < 4) return; if (book.focus && book.focus.panel === i) book.all(); else book.look(i, m === 5); }
    sync();
  }
  ui.addEventListener('pointerup', up); ui.addEventListener('pointercancel', up);
  addEventListener('keydown', function(e){
    if (!bk || !bk.open) return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape'){ if (book.focus) book.all(); else closeBooklet(); }
    else if (book.t < 1) return;
    else if (e.key === 'f' || e.key === 'F') book.flip();
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ if (book.focus) book.step(e.key === 'ArrowRight' ? 1 : -1); else book.look(book.back ? book.n - 1 : 0, book.back); }
    sync();
  }, true);
  bk = {book: book, over: over, dim: dim, ui: ui, sync: sync, open: false, fly: 0};
  var words = B.PAGES.map(function(p){ return p.title + (p.artist || '') + (p.text || ''); }).join('');
  if (document.fonts) Promise.all([document.fonts.load('600 40px "IBM Plex Sans KR"', words), document.fonts.load('400 40px "IBM Plex Sans KR"', words), document.fonts.load('40px "Nanum Pen Script"', words)]).then(function(){ book.redraw(); }).catch(function(){});
}
function openBooklet(){
  if (!bk || bk.open || uiOpen || dress || boothRun) return;
  keys = {}; closeChat(); uiOpen = true; bk.open = true; bk.ui.style.display = 'block'; bk.book.open(); bk.sync();
}
function closeBooklet(){
  if (!bk || !bk.open) return;
  bk.open = false; bk.ui.style.display = 'none'; bk.book.close(); uiOpen = false; keys = {};
}
function bookStep(dt){   // 매 프레임: 받침대와 눈앞 사이를 날아다니고 펼쳐져요
  if (!bk) return;
  var b = bk.book, B = window.BOOKLET;
  if (bk.open && curId !== 'plaza') closeBooklet();
  var goal = bk.open || b.t > .25 ? 1 : 0;
  bk.fly += (goal - bk.fly) * (1 - Math.exp(-dt * 5.5)); if (Math.abs(goal - bk.fly) < .002) bk.fly = goal;
  var D = 2.4, vh = 2 * D * Math.tan(camera.fov * Math.PI / 360), vw = vh * camera.aspect, small = innerWidth < 700, free = Math.max(.5, 1 - 100 / innerHeight);
  var s = Math.min(vw * .95 / (b.n * B.W), vh * free * .74 / B.H);
  b.zoomTo = Math.min(vw * .93 / B.W, vh * (small ? .56 : free * .92) / B.H) / s; b.lift = small ? vh * .16 / s : vh * .035 / s;
  b.update(dt);
  camera.updateMatrixWorld();
  var e = bk.fly * bk.fly * (3 - 2 * bk.fly), home = new THREE.Vector3(BOOK_POS.x, BOOK_TOP + B.H * BOOK_S / 2 + .004, BOOK_POS.z);
  var view = new THREE.Vector3(0, small ? 0 : vh * .03, -D).applyMatrix4(camera.matrixWorld);
  var parent = bk.fly > 0 ? bk.over : scene; if (b.group.parent !== parent) parent.add(b.group);
  b.group.visible = curId === 'plaza';
  b.group.position.copy(home).lerp(view, e);
  b.group.quaternion.identity().slerp(camera.quaternion, e);
  b.group.scale.setScalar(BOOK_S + (s - BOOK_S) * e);
  bk.dim.material.opacity = e * .62; bk.dim.position.set(0, 0, -8).applyMatrix4(camera.matrixWorld); bk.dim.quaternion.copy(camera.quaternion);
}
function bookOverlayRender(){
  if (!bk || bk.fly <= 0 || curId !== 'plaza') return;
  renderer.autoClear = false; renderer.clearDepth(); renderer.render(bk.over, camera); renderer.autoClear = true;
}

// ---- 눈 치운 흙길: 책자 → 트리 앞 → 네컷 부스 ----
var PATH_POINTS = [[0, 18], [0, 3], [42, -4], [45, -4]], PATH_W = 3;   // 꺾이는 점 [x, z]와 길 폭 (칸)
function pathDist(x, z){   // 길 가운데 선까지의 거리
  var best = 1e9;
  for (var i = 0; i < PATH_POINTS.length - 1; i++){
    var a = PATH_POINTS[i], b = PATH_POINTS[i + 1], dx = b[0] - a[0], dz = b[1] - a[1];
    var t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
    best = Math.min(best, Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t));
  }
  return best;
}
function buildPath(){
  var rnd = seeded(1224), half = PATH_W / 2;
  [[PATH_W + .5, .03, 0xa89a8c], [PATH_W, .06, 0x6f5039]].forEach(function(layer){   // 녹은 눈이 섞인 가장자리 위에 흙
    var w = layer[0], hgt = layer[1], m = cm(layer[2]);
    for (var i = 0; i < PATH_POINTS.length - 1; i++){
      var a = PATH_POINTS[i], b = PATH_POINTS[i + 1], dx = b[0] - a[0], dz = b[1] - a[1];
      put(new THREE.BoxGeometry(w, hgt, Math.hypot(dx, dz)), m, a[0] + dx / 2, hgt / 2, a[1] + dz / 2).rotation.y = Math.atan2(dx, dz);
    }
    PATH_POINTS.slice(1, -1).forEach(function(c){ put(new THREE.CylinderGeometry(w / 2, w / 2, hgt, 24), m, c[0], hgt / 2, c[1]); });
  });
  for (var i = 0; i < PATH_POINTS.length - 1; i++){
    var a = PATH_POINTS[i], b = PATH_POINTS[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len;
    function at(t, side){ return [a[0] + ux * t - uz * side, a[1] + uz * t + ux * side]; }
    for (var t = 0; t < len; t += .55){
      // 흙 얼룩 · 덜 치워진 눈 자국 · 자갈
      var p = at(t, (rnd() - .5) * (PATH_W - .8)), r = rnd(), col = r < .45 ? 0x5a3f2c : r < .8 ? 0x82624a : r < .9 ? 0xe6eef8 : 0x8f8a84;
      var spot = put(new THREE.CylinderGeometry(.14 + rnd() * .26, .2 + rnd() * .26, .012, 7), cm(col), p[0], .064 + rnd() * .006, p[1]); spot.scale.z = .6 + rnd() * .8; spot.rotation.y = rnd() * 3;
      // 양옆에 밀어 쌓은 눈더미
      [-1, 1].forEach(function(s){
        var q = at(t + rnd() * .3, s * (half + .45 + rnd() * .2)), rad = .26 + rnd() * .26;
        if (pathDist(q[0], q[1]) < half + .35 || onBoothFloor({x: q[0] + 1, z: q[1]})) return;   // 꺾이는 안쪽과 부스 입구는 비워요
        var lump = put(new THREE.SphereGeometry(rad, 8, 5), cm(rnd() < .8 ? 0xf7faff : 0xdde6f2), q[0], rad * .15, q[1]); lump.scale.y = .6 + rnd() * .3;
      });
    }
  }
}

// ---- 네컷 부스 + 사진 벽 (로비) ----
var boothRun = null, boothList = [], boothWall = null, boothMesh = {};
var boothCam = new THREE.PerspectiveCamera(36, 16/9, .1, 300);
var BOOTH_H = .15;   // 부스 바닥판 높이 (돌바닥 윗면보다 높아야 안 겹쳐요)
function onBoothFloor(p){ return Math.abs(p.x - BOOTH.x) < 4 && Math.abs(p.z - BOOTH.z) < 7; }
function boothLift(p){ return curId === 'plaza' && onBoothFloor(p) ? BOOTH_H : 0; }   // 부스 안에서는 그만큼 올라서요
function inBooth(){ return onBoothFloor(player.position); }
var boothMat = null, boothProp = null, boothPicker = null, boothColor = '#3f4fa8';
function buildCameraProp(){   // 부스 앞 삼각대 카메라 (사진에는 안 찍혀요)
  var x = BOOTH.x - 8.4, z = BOOTH.z, g = new THREE.Group(); g.userData.keep = true; g.position.set(x, 0, z); world.add(g);
  [0, 1, 2].forEach(function(k){ var a = k * Math.PI * 2 / 3, leg = cyl(.06, .06, 2.1, 0x2b2f3a, Math.cos(a) * .35, 1, Math.sin(a) * .35, g); leg.rotation.set(-Math.sin(a) * .34, 0, Math.cos(a) * .34); });
  bx(.7, .8, 1.2, 0x22242c, 0, 2.4, 0, g); bx(.4, .2, .4, 0x444857, 0, 2.9, -.25, g);
  var lens = cyl(.28, .32, .45, 0x111318, .55, 2.4, 0, g); lens.rotation.z = -Math.PI / 2;
  var glass = cyl(.2, .2, .04, 0x6fb6ff, .8, 2.4, 0, g); glass.rotation.z = -Math.PI / 2;
  sph(.08, 0xff4a4a, -.36, 2.65, .4, g, true);
  boothProp = g; giftCols.push({x: x, z: z, r: .7});
}
function openColorPicker(){   // 촬영 전에 벽·바닥 색을 고르고 미리 봐요
  var ov = boothPicker = boothOverlay(), view = document.createElement('canvas'), go = h('button', 'pill', '📸 이 색으로 촬영 시작');
  view.width = 560; view.height = 380; view.style.cssText = 'display:block;margin:8px auto;width:min(240px,70%);height:auto;border-radius:10px';   // 작은 미리보기 (height:auto가 없으면 게임 화면 스타일 때문에 길게 늘어나요)
  function redraw(){ drawPreview(view, boothColor, boothFloorColor); }
  function colorRow(title, colors, value, save){
    var box = h('div', '', ''), pick = document.createElement('input'), code = document.createElement('input');
    function set(v){ save(v); pick.value = v; code.value = v; redraw(); }
    box.appendChild(h('h3', '', title));
    colors.forEach(function(col){
      var b = h('button', '', ''); b.style.cssText = 'width:44px;height:44px;margin:5px;border-radius:50%;border:3px solid #fff;background:' + col;
      b.setAttribute('aria-label', title + ' ' + col); b.onclick = function(){ set(col); }; box.appendChild(b);
    });
    var line = h('div', '', ''); pick.type = 'color'; code.type = 'text'; code.maxLength = 7; code.placeholder = '#ff8800';
    code.style.cssText = 'width:110px;font-size:16px;padding:8px;margin:0 8px';
    pick.oninput = function(){ set(pick.value); };
    code.oninput = function(){ var v = code.value.trim(); if (v.charAt(0) !== '#') v = '#' + v; if (/^#[0-9a-f]{6}$/i.test(v)){ save(v.toLowerCase()); pick.value = v.toLowerCase(); redraw(); } };
    line.append(pick, code); box.appendChild(line); set(value); return box;
  }
  ov.append(view,
    colorRow('벽 색', ['#3f4fa8', '#d8343a', '#ffffff', '#111111', '#ffc1d6', '#b9dcff', '#c8f0c8', '#fff0a8', '#d9c6ff'], boothColor, function(v){ boothColor = v; }),
    colorRow('바닥 색', ['#b3202a', '#3f4fa8', '#ffffff', '#111111', '#ffc1d6', '#c8f0c8', '#8b6a4f', '#9aa0a8'], boothFloorColor, function(v){ boothFloorColor = v; }),
    go);
  boothRedraw = redraw;
  go.style.cssText = 'display:block;margin:18px auto';
  go.onclick = function(){ closePicker(); if (room) room.send('boothgo', {color: boothColor, floor: boothFloorColor}); };
}
function closePicker(){ if (boothPicker && boothPicker.parentNode){ boothPicker.remove(); uiOpen = false; keys = {}; } boothPicker = null; }
// ---- 부스 포토월: 바닥 가운데 문양(손과 장미)을 격자로 반복해요 ----
var BOOTH_BASE = '#3f4fa8';   // 포토월 기본색
var BOOTH_LOGO = 'data:image/png;base64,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';
var boothLogo = new Image(), boothWallCv = null, boothWallTex = null, boothPaint = BOOTH_BASE;
var BOOTH_CARPET = '#b3202a', boothFloorColor = BOOTH_CARPET, boothFloorPaint = BOOTH_CARPET, boothFloorMat = null, boothRedraw = null;
boothLogo.onload = function(){ paintBooth(boothPaint, boothFloorPaint); if (boothRedraw) boothRedraw(); };
boothLogo.src = BOOTH_LOGO;
function outlinedLogo(){   // 원래 색 그대로, 어떤 벽 색에서도 보이게 흰 테두리를 둘러요
  var p = 6, W = boothLogo.width + p * 2, H = boothLogo.height + p * 2;
  var w = document.createElement('canvas'); w.width = boothLogo.width; w.height = boothLogo.height;
  var wx = w.getContext('2d'); wx.drawImage(boothLogo, 0, 0);
  wx.globalCompositeOperation = 'source-in'; wx.fillStyle = '#ffffff'; wx.fillRect(0, 0, w.width, w.height);
  var c = document.createElement('canvas'); c.width = W; c.height = H;
  var x = c.getContext('2d');
  for (var k = 0; k < 16; k++) x.drawImage(w, p + Math.cos(k * Math.PI / 8) * 4, p + Math.sin(k * Math.PI / 8) * 4);
  x.drawImage(boothLogo, p, p);
  return c;
}
function drawBackdrop(cv, color){   // 고른 색 칸과 흰 칸이 번갈아 나와요 (부스 벽과 미리보기가 같이 써요)
  var x = cv.getContext('2d'), COLS = 7, ROWS = 6, W = cv.width / COLS, H = cv.height / ROWS;
  var n = parseInt(color.slice(1), 16), light = (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 165;   // 밝은 색이면 문양을 진하게
  var onWhite = light ? '#222228' : color;
  var a = boothLogo.complete && boothLogo.width ? outlinedLogo() : null;
  for (var r = 0; r < ROWS; r++) for (var i = 0; i < COLS; i++){
    var white = (r + i) % 2 === 1;
    x.fillStyle = white ? '#ffffff' : color; x.fillRect(i * W, r * H, W + 1, H + 1);
    if (white){   // 흰 칸: 필기체 '만연'
      x.fillStyle = onWhite; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = Math.round(H * .78) + 'px "Nanum Brush Script", cursive';
      x.fillText('만연', i * W + W / 2, r * H + H / 2);
    } else if (a){ var k = Math.min(W * .9 / a.width, H * .96 / a.height), lw = a.width * k, lh = a.height * k; x.drawImage(a, i * W + (W - lw) / 2, r * H + (H - lh) / 2, lw, lh); }   // 색 칸: 문양
  }
}
function paintBooth(color, floor){   // 부스에 벽 색과 바닥 색을 입혀요
  boothPaint = color; boothFloorPaint = floor;
  if (boothMat) boothMat.color.set(color);
  if (boothFloorMat) boothFloorMat.color.set(floor);
  if (boothWallCv){ drawBackdrop(boothWallCv, color); boothWallTex.needsUpdate = true; }
}
function drawPreview(cv, color, floor){   // 촬영 전 미리보기: 위는 벽, 아래는 바닥
  var x = cv.getContext('2d'), W = cv.width, H = cv.height, wall = document.createElement('canvas');
  wall.width = W; wall.height = Math.round(W * 4 / 7); drawBackdrop(wall, color);
  x.fillStyle = floor; x.fillRect(0, 0, W, H); x.drawImage(wall, 0, 0);
}
function loadBoothFont(){   // 글씨체는 늦게 도착할 수 있어서, 다 받으면 다시 그려요
  if (!document.fonts) return;
  document.fonts.load('100px "Nanum Brush Script"', '만연').then(function(){ paintBooth(boothPaint, boothFloorPaint); if (boothRedraw) boothRedraw(); })
    .catch(function(e){ console.warn('필기체 글꼴을 불러오지 못했어요', e); });
}
function buildBooth(){   // 입구가 트리 쪽(-x)을 향해요
  var x = BOOTH.x, z = BOOTH.z, g = new THREE.Group();
  g.position.set(x, 0, z); g.rotation.y = -Math.PI / 2; world.add(g);
  boothMat = new THREE.MeshBasicMaterial({color: 0x3f4fa8, fog: false});   // 뒷벽 테두리·옆벽: 고른 색으로 바뀌어요
  buildCameraProp();
  boothFloorMat = new THREE.MeshBasicMaterial({color: 0xb3202a, fog: false});
  put(new THREE.BoxGeometry(14, BOOTH_H, 8), boothFloorMat, 0, BOOTH_H / 2, 0, g);   // 돌바닥보다 높은 부스 바닥판 (고른 색으로 바뀌어요)
  put(new THREE.BoxGeometry(14.6, 8, .4), boothMat, 0, 4, -4.2, g);
  [-7.2, 7.2].forEach(function(a){ put(new THREE.BoxGeometry(.4, 8, 8.4), boothMat, a, 4, -.2, g); rectCols.push({x0: x - 4, x1: x + 4.4, z0: z + a - .2, z1: z + a + .2}); });   // 좌우 빨간 벽
  boothWallCv = document.createElement('canvas'); boothWallCv.width = 1792; boothWallCv.height = 1024;
  boothWallTex = new THREE.CanvasTexture(boothWallCv); boothWallTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  put(new THREE.PlaneGeometry(14, 8), new THREE.MeshBasicMaterial({map: boothWallTex, fog: false}), 0, 4, -3.98, g);
  // 촬영할 때만 보이는 연장 바닥: 부스 앞쪽(카메라 쪽)까지 부스 바닥색으로 덮어요
  boothApron = new THREE.Group(); boothApron.userData.keep = true; boothApron.visible = false; world.add(boothApron);
  put(new THREE.BoxGeometry(4, BOOTH_H, 14), boothFloorMat, x - 6, BOOTH_H / 2, z, boothApron);
  paintBooth(BOOTH_BASE, BOOTH_CARPET);
  loadBoothFont();
  rectCols.push({x0: x + 4, x1: x + 4.4, z0: z - 7.3, z1: z + 7.3});
  rectCols.push({x0: PHOTO_WALL.x - .2, x1: PHOTO_WALL.x + .2, z0: PHOTO_WALL.z - 9.6, z1: PHOTO_WALL.z + 9.6});
  boothWall = new THREE.Group(); boothWall.userData.keep = true; world.add(boothWall); boothMesh = {};
  boothWall.position.set(PHOTO_WALL.x, 0, PHOTO_WALL.z); boothWall.rotation.y = Math.PI / 2;   // 사진이 트리 쪽을 봐요
  drawBoothWall();
}
function drawBoothWall(){   // 모든 사진을 붙여요. 한 줄에 8장, 4줄이 넘으면 벽이 위로 높아져요
  var g = boothWall; if (!g || curId !== 'plaza') return;
  var rows = Math.max(4, Math.ceil(boothList.length / 8)), H = rows * 1.55 + 2, wx = 0, wz = 0;   // 벽 묶음 안쪽 좌표
  if (g.userData.rows !== rows){
    (g.userData.board || []).forEach(function(m){ g.remove(m); m.geometry.dispose(); if (m.material.map) m.material.map.dispose(); m.material.dispose(); });
    var board = new THREE.Mesh(new THREE.BoxGeometry(19.2, H, .4), new THREE.MeshLambertMaterial({color: 0x6b4528})); board.position.set(wx, H / 2, wz);
    g.add(board); g.userData.board = [board]; g.userData.rows = rows;
  }
  boothList.forEach(function(path, i){
    var m = boothMesh[path];
    if (!m){
      m = boothMesh[path] = signPlane(2.2, 1.43, 384, 248, function(c, w, h){ c.fillStyle = '#d9c7ad'; c.fillRect(0, 0, w, h); });
      m.rotation.y = Math.PI; m.userData.photo = path; g.add(m);
      cloud().then(function(){ wantThumb(path, function(bmp){
        if (boothMesh[path] !== m) return;
        var tx = m.material.map; tx.image.getContext('2d').drawImage(bmp, 0, 0, 384, 248); tx.needsUpdate = true;
      }); }).catch(function(e){ console.warn('사진 벽 불러오기 실패', e); });
    }
    // 왼쪽(벽을 바라볼 때)부터 최신순, 아랫줄이 차면 오래된 사진부터 윗줄로
    m.position.set(wx + 8.05 - (i % 8) * 2.3, 1.2 + Math.floor(i / 8) * 1.55, wz - .23);
  });
}
function boothOverlay(){
  var ov = document.createElement('div');
  ov.style.cssText = 'position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.85);overflow:auto;padding:16px;text-align:center;color:#fff';
  var close = h('button', 'pill', '닫기'); close.onclick = function(){ document.body.removeChild(ov); uiOpen = false; keys = {}; };
  ov.appendChild(close); document.body.appendChild(ov); uiOpen = true; keys = {};
  return ov;
}
var BOOTH_REMOVER = '스비컴', photoView = null;   // 이 닉네임만 크게 보는 사진을 5번 눌러 벽에서 내릴 수 있어요
function removeBoothPhoto(path){   // 벽에서 사진 한 장을 빼고 나머지를 다시 붙여요
  boothList = boothList.filter(function(x){ return x !== path; });
  var m = boothMesh[path];
  if (m){ delete boothMesh[path]; if (boothWall) boothWall.remove(m); m.geometry.dispose(); if (m.material.map) m.material.map.dispose(); m.material.dispose(); }
  drawBoothWall();
  if (photoView && photoView.path === path){
    if (photoView.ov.isConnected){ photoView.ov.remove(); uiOpen = false; keys = {}; toast('사진을 벽에서 내렸어요'); }
    photoView = null;
  }
}
function openPhoto(path){   // 벽의 사진을 누르면 크게 보고 저장해요
  var ov = boothOverlay(), msg = h('div', '', '사진을 불러오는 중...'); ov.appendChild(msg);
  cloud().then(function(){ return sb.storage.from('photos').download(path); }).then(function(r){
    if (r.error) throw r.error;
    var url = URL.createObjectURL(r.data), img = document.createElement('img'), save = h('button', 'pill', '⬇️ 저장하기');
    img.src = url; img.style.cssText = 'display:block;max-width:100%;max-height:70vh;margin:14px auto';
    save.onclick = function(){ var a = document.createElement('a'); a.href = url; a.download = 'manyeon-4cut-' + Date.now() + '.jpg'; document.body.appendChild(a); a.click(); a.remove(); };
    msg.textContent = ''; ov.appendChild(img); ov.appendChild(save);
    var taps = 0, tapAt = 0;
    img.style.touchAction = 'manipulation';   // 휴대폰에서 연달아 눌러도 확대되지 않게
    img.onclick = function(){
      if (myName !== BOOTH_REMOVER) return;
      var now = Date.now(); taps = now - tapAt < 1500 ? taps + 1 : 1; tapAt = now;   // 1.5초 안에 이어서 눌러야 세요
      if (taps >= 5 && room){ taps = 0; photoView = {path: path, ov: ov}; room.send('boothdel', {path: path}); }
    };
  }).catch(function(e){ console.error(e); msg.textContent = '사진을 불러오지 못했어요. 닫고 다시 눌러 주세요.'; });
}
// 촬영할 때만: 캐릭터를 작게, 이름표·말풍선·눈은 빼요. 위치와 방향은 움직인 그대로 찍혀요
function boothPose(){   // 원래대로 돌리는 함수를 돌려줘요
  var undo = [], snowOn = snow.visible, list = [{i: myIdx, g: player}];
  for (var id in others) list.push(others[id]);
  list.forEach(function(o){
    var g = o.g, inShot = boothRun.ids.indexOf(o.i) >= 0, sc = g.scale.x, vis = g.visible;
    var tags = g.children.filter(function(c){ return (c.userData.isLabel || c === g.userData.bub) && c.visible; });
    undo.push(function(){ g.scale.setScalar(sc); g.visible = vis; tags.forEach(function(c){ c.visible = true; }); });
    g.visible = inShot; if (!inShot) return;
    g.scale.setScalar(.8); tags.forEach(function(c){ c.visible = false; });
  });
  snow.visible = false;
  var prop = boothProp; prop.visible = false;
  var stone = circleFloor, stoneOn = stone && stone.visible;   // 촬영 화면에서는 돌바닥을 숨기고 연장 바닥을 켜요
  if (stone) stone.visible = false;
  boothApron.visible = true;
  return function(){ undo.forEach(function(f){ f(); }); snow.visible = snowOn; prop.visible = true; if (stone) stone.visible = stoneOn; boothApron.visible = false; };
}
var BOOTH_FRONT = 3.2, BOOTH_SIDE = 5.2;   // 촬영 중 이동 한계: 부스 가운데에서 앞으로 / 좌우로 (칸). 작을수록 더 일찍 막혀요
var boothZoom = 1.1;   // 찍는 사람이 마지막에 고른 줌
function boothFov(z){ return 2 * Math.atan(Math.tan(6.8 * Math.PI / 180) / z) * 180 / Math.PI; }
function boothPlace(cam){   // 배경에 맞춰 고정한 정면 카메라. 멀리서 당겨 찍어 앞뒤 사람 크기 차이를 줄여요
  var y = Math.max(1.3, 3.6 / boothRun.zoom - .3);   // 당길수록 시점을 낮춰 발이 덜 잘리게
  cam.position.set(BOOTH.x - 29.8, y, BOOTH.z); cam.lookAt(BOOTH.x, y, BOOTH.z);
  cam.near = 23.8;   // 카메라와 부스 사이의 사진 벽은 안 찍혀요
}
function boothView(){   // 촬영 중 화면: 세로 화면에서도 사진에 담기는 범위가 모두 보이게
  boothCam.aspect = innerWidth / innerHeight;
  boothCam.fov = Math.max(boothFov(boothRun.zoom), 2 * Math.atan(Math.tan(6.8 * Math.PI / 180) / boothRun.zoom * 16/9 / boothCam.aspect) * 180 / Math.PI);
  boothPlace(boothCam); boothCam.updateProjectionMatrix(); return boothCam;
}
function boothRender(){ var undo = boothPose(); renderer.render(scene, boothView()); undo(); }
function boothShot(){
  var size = renderer.getSize(new THREE.Vector2()), pr = renderer.getPixelRatio(), undo = boothPose();
  var cv = document.createElement('canvas'); cv.width = 640; cv.height = 360;
  boothCam.aspect = 16/9; boothCam.fov = boothFov(boothRun.zoom); boothPlace(boothCam); boothCam.updateProjectionMatrix();
  renderer.setPixelRatio(1); renderer.setSize(1280, 720, false); renderer.render(scene, boothCam);
  cv.getContext('2d').drawImage(renderer.domElement, 0, 0, 640, 360);
  renderer.setPixelRatio(pr); renderer.setSize(size.x, size.y, false); undo(); boothRender();
  return cv;
}
function toJpeg(cv){ return new Promise(function(res, rej){ cv.toBlob(function(b){ b ? res(b) : rej(new Error('사진 만들기 실패')); }, 'image/jpeg', .85); }); }
function boothCompose(shots){
  var cv = document.createElement('canvas'); cv.width = 1360; cv.height = 880;
  var c = cv.getContext('2d'); c.fillStyle = '#7f0021'; c.fillRect(0, 0, 1360, 880);
  shots.forEach(function(s, i){ c.drawImage(s, 30 + (i % 2) * 660, 30 + Math.floor(i / 2) * 380); });
  c.fillStyle = '#fff4dc'; c.font = '800 48px ' + FONT_KO; c.textAlign = 'center';
  c.fillText('만연 네컷 · ' + new Date().toLocaleString('ko-KR', {year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit'}), 680, 835);
  return cv;
}
async function boothUpload(cv, r){   // 시작한 사람의 화면이 벽에 올려요 (실패하면 다시 올리기)
  try {
    await cloud();
    var path = await uploadPhoto(await toJpeg(cv), false);
    var tb = document.createElement('canvas'); tb.width = 384; tb.height = 248; tb.getContext('2d').drawImage(cv, 0, 0, 384, 248);
    try { await sb.storage.from('photos').upload(path.replace(/\.jpg$/, '_t.jpg'), await toJpeg(tb), {contentType: 'image/jpeg'}); } catch(e){}
    if (room !== r){ toast('방을 옮겨서 사진을 벽에 붙이지 못했어요'); return; }
    r.send('boothpic', {path: path});
  } catch(e){
    cloudErr(e);
    var ov = boothOverlay(), again = h('button', 'pill', '사진 다시 올리기'); ov.appendChild(again);
    again.onclick = function(){ document.body.removeChild(ov); uiOpen = false; boothUpload(cv, r); };
  }
}
function startBooth(m, r){
  if (boothRun || room !== r || curId !== 'plaza' || m.ids.indexOf(myIdx) < 0) return;
  closePicker();
  if (uiOpen || dress){ toast('창이 열려 있어 이번 촬영에서 빠졌어요'); return; }
  var run = boothRun = {ids: m.ids, color: m.color || '#3f4fa8', zoom: m.by === myIdx ? boothZoom : 1.1}, shots = [], label = document.createElement('div');
  label.style.cssText = 'position:fixed;left:0;right:0;top:14%;z-index:30;text-align:center;font-size:44px;font-weight:800;color:#fff;text-shadow:0 2px 8px #000;pointer-events:none';
  document.body.appendChild(label); yaw = -Math.PI / 2; $('panel').style.display = 'none';
  var zoomBox = null;
  if (m.by === myIdx){   // 찍는 사람만: 카운트다운 중에 줌 조절
    zoomBox = document.createElement('label'); zoomBox.textContent = '🔍 줌 ';
    zoomBox.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:calc(14% + 70px);z-index:31;display:flex;align-items:center;gap:8px;padding:10px 16px;border-radius:24px;background:rgba(0,0,0,.6);color:#fff;white-space:nowrap';
    var zr = document.createElement('input'); zr.type = 'range'; zr.min = 1; zr.max = 2.5; zr.step = .05; zr.value = run.zoom; zr.style.width = '200px';
    zr.oninput = function(){ run.zoom = boothZoom = +zr.value; }; zr.onchange = function(){ zr.blur(); };   // 손을 떼면 다시 방향키로 움직여요
    zoomBox.appendChild(zr); document.body.appendChild(zoomBox);
  }
  paintBooth(run.color, m.floor || BOOTH_CARPET);
  function end(){ paintBooth(BOOTH_BASE, BOOTH_CARPET); label.remove(); if (zoomBox) zoomBox.remove(); boothRun = null; }
  function tick(n, sec){
    if (room !== r || curId !== 'plaza'){ end(); return; }
    if (sec > 0){ label.textContent = (n + 1) + '번째 컷 · ' + sec; setTimeout(function(){ tick(n, sec - 1); }, 1000); return; }
    label.textContent = '📸 찰칵!';
    try { shots.push(boothShot()); } catch(e){ console.error(e); toast('이 기기에서는 촬영하지 못했어요'); end(); return; }
    if (n < 3){ setTimeout(function(){ tick(n + 1, 3); }, 900); return; }
    end(); toast('사진 벽에 붙일게요. 벽에서 사진을 눌러 저장하세요 🖼️', 5000);
    if (m.by === myIdx) boothUpload(boothCompose(shots), r);
  }
  tick(0, 3);
}

// ---- 카페 의자 ----
function trySit(idx){
  if (!room || seat || (curId !== 'cafe' && curId !== 'post')) return;
  var c = chairs[idx]; if (!c) return;
  if (Math.hypot(player.position.x - c.x, player.position.z - c.z) > 10){ toast('의자 가까이 가서 눌러 주세요 🪑'); return; }
  seatPending = idx; room.send('sit', {c: idx});
}
function doSit(idx){
  var c = chairs[idx]; if (!c) return;
  seat = {idx: idx, x: c.x, z: c.z, th: c.th, sy: c.sy, out: c.out}; seatPending = -1;
  facing = c.th; player.rotation.y = facing; player.userData.sitY = c.sy;
}
function standUp(){
  if (!seat) return;
  if (myDrink && player.userData.limbs){ player.userData.limbs.aL.rotation.z = 0; player.userData.limbs.aR.rotation.z = 0; }
  var s = seat; seat = null; if (room) room.send('stand');
  var d = s.out || -1.0;   // 카페 의자는 뒤로, 벤치는 앞으로 일어나요
  player.position.x = s.x + Math.sin(s.th) * d; player.position.z = s.z + Math.cos(s.th) * d;
}

// ---- 눈사람 랭킹 (눈사람 각 층 눈덩이 크기의 합) ----
function mySnowBest(){   // 내 눈사람 중 가장 큰 것 (m)
  var best = 0; for (var id in snowmen){ var d = snowmen[id].d; if (!d.m) continue; var sum = 0; d.b.forEach(function(v){ sum += v; }); if (sum > best) best = sum; }
  return best / 50;
}
function updateRank(list){
  var el = $('rank'); el.innerHTML = '';
  el.appendChild(h('div', 'rt', '⛄ 눈사람 랭킹'));
  if (!list || !list.length) el.appendChild(h('div', 'rl', '아직 눈사람이 없어요'));
  else list.forEach(function(e, i){ el.appendChild(h('div', 'rl' + (e[2] && e[2] === myName ? ' me' : ''), (i + 1) + '. ' + e[0] + '  ' + (e[1] / 50).toFixed(1) + 'm')); });
  el.appendChild(h('div', 'sep'));   // 랭킹과 내 기록을 나누는 줄
  var best = mySnowBest(); if (best > 0) el.appendChild(h('div', 'rl', '내 최고 눈사람 ' + best.toFixed(1) + 'm'));
  var me = h('div', 'rl', '내 눈덩이 ' + (myR * 2).toFixed(1) + 'm'); me.id = 'rankMe'; el.appendChild(me);
}
function roomUI(){
  var hill = curId === 'hill' && joined;
  $('rollBtn').style.display = hill ? '' : 'none'; $('rank').style.display = hill ? '' : 'none';
  $('rollBtn').textContent = rolling ? (stackHint ? '🧱 눈사람에 쌓기' : '✋ 눈덩이 내려놓기') : '⛄ 눈 굴리기 시작';
  if (!hill){ nameTarget = null; $('nameBtn').style.display = 'none'; }
}
function resetRoomState(){
  seat = null; seatPending = -1; rolling = false; myR = .5; stackHint = false; nameTarget = null; clearSnow();
  if (myBallS.m){ scene.remove(myBallS.m); myBallS.m = null; }
  player.userData.sitS = 0; player.userData.rig.position.y = 0;
  nearOn = false; $('treeNear').style.display = 'none';
  roomUI();
}
$('rollBtn').addEventListener('click', function(){
  if (!room || curId !== 'hill') return;
  if (rolling){ room.send('drop'); return; }   // 내려놓기: 서버가 그 자리에 놓거나 내 눈사람 위에 쌓아요 (끝나면 'roll' 메시지로 굴리기가 꺼져요)
  rolling = true; room.send('roll', {on: true}); roomUI();
  toast('걸어 다니면 눈덩이가 점점 커져요! 내려놓기를 누르면 그 자리에 놓여요 ⛄', 4000);
});

// 3D 물체를 직접 눌러도 열려요 (짧게 톡 누를 때만. 드래그는 시점 회전)
var tapS = null;
canvas.addEventListener('pointerdown', function(e){ if (e.pointerType === 'mouse' && e.button !== 0) return; tapS = {x: e.clientX, y: e.clientY, t: performance.now()}; });
canvas.addEventListener('pointerup', function(e){
  var s0 = tapS; tapS = null;
  if (!s0 || !joined || uiOpen || dress || multiTouch || loadLock) return;
  if (Math.hypot(e.clientX - s0.x, e.clientY - s0.y) > 8 || performance.now() - s0.t > 400) return;
  var rc = new THREE.Raycaster();
  rc.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1), camera);
  if (curId === 'cafe' && !seat && rc.intersectObjects(drinkHits).length){ openDrink(); return; }
  if (curId === 'cafe' && !seat && rc.intersectObjects(coffeeHits).length){ openCoffee(); return; }
  if (curId === 'plaza' && bk && !boothRun && rc.intersectObjects(bk.book.panels).length){ openBooklet(); return; }
  if (curId === 'plaza' && boothWall && !boothRun){   // 사진 벽의 사진을 눌렀는지 먼저 확인
    var ph = rc.intersectObjects(boothWall.children);
    if (ph.length && ph[0].object.userData.photo){ openPhoto(ph[0].object.userData.photo); return; }
  }
  if (giant && curId === TREE_ROOM){
    var hits = rc.intersectObject(giant, true);
    if (!hits.length) return;
    var ht = hits[0], pid = null;
    if (ht.object.userData.isPaper) pid = ht.object.userData.ids[Math.floor(ht.faceIndex / 2)];
    openTreeModal(pid);
  } else if (mailGroup && curId === 'post'){
    var bn = chairGroup ? rc.intersectObject(chairGroup, true) : [];
    if (bn.length){ var bo = bn[0].object; while (bo && bo.userData.chair === undefined) bo = bo.parent; if (bo) trySit(bo.userData.chair); }
    else if (rc.intersectObject(mailGroup, true).length) openMail();
    else if (houseGroups.length){   // 집을 눌렀으면 그 집 안으로
      var hh = rc.intersectObjects(houseGroups, true);
      if (hh.length){ var ho = hh[0].object; while (ho && ho.userData.tag === undefined) ho = ho.parent; if (ho) enterHouse(ho.userData.tag); }
    }
  } else if (chairGroup && curId === 'cafe'){
    var ch = rc.intersectObject(chairGroup, true);
    if (ch.length){ var o = ch[0].object; while (o && o.userData.chair === undefined) o = o.parent; if (o) trySit(o.userData.chair); }
  } else if (curId === 'hill'){
    var sh = rc.intersectObject(snowGroup, true);
    if (sh.length){ var so = sh[0].object; while (so && so.userData.snowId === undefined) so = so.parent; if (so) openSnowName(so.userData.snowId); }
  } else if (bagGroup && curId === 'secret'){
    if (ruleSheet && rc.intersectObject(ruleSheet).length){ tapRules(); return; }
    var bh = rc.intersectObject(bagGroup, true);
    if (bh.length) bagHit(bh[0].point, rc.ray.direction.x, rc.ray.direction.z);
  }
});

buildRoom('plaza');

// ---- 메인 루프 ----
var qLevel = 0, fpsAcc = 0, fpsN = 0, cullD2 = 1444;
function applyQuality(l){   // 화면이 버벅이면 화질을 한 단계씩 낮춰요 (1: 해상도↓ 2: 눈 절반 3: 눈 끄기)
  qLevel = l;
  var pr = Math.min(devicePixelRatio, touch ? 1.5 : 2);
  if (l >= 1) pr = Math.min(pr, 1.25);
  if (l >= 2) pr = 1;
  renderer.setPixelRatio(pr); resize();
  sg.setDrawRange(0, l >= 3 ? 0 : (l >= 2 ? Math.floor(N / 2) : N));
  cullD2 = l >= 3 ? 484 : (l >= 2 ? 900 : 1444);
}
var clock = new THREE.Clock(), facing = 0, walk = 0, SPEED = 6, sendT = 0, lastSent = '';
var camD = 10, camLook = 1.6, nearOn = false;
var DRESS_SPIN = .15;   // 꾸미기 중 카메라가 도는 속도 (값이 작을수록 천천히. 예전엔 0.5)
function angleLerp(a,b,t){ var d = ((b-a+Math.PI*3)%(Math.PI*2))-Math.PI; return a+d*t; }
function loop(){
  var dt = Math.min(clock.getDelta(), .05);
  if (curId === 'plaza' && santaFly){ moveSantaFly(dt); swingPapers(santaFly.t); }
  var hpx = player.position.x, hpz = player.position.z;   // 이번 프레임 이동 전 위치 (계단 입구 지나는지 보려고)
  if (loadLock){ fpsAcc = 0; fpsN = 0; }   // 로딩 중 끊김은 화질 자동 하향에 안 세요
  else if (joined && !document.hidden){
    fpsAcc += dt;
    if (++fpsN >= 90){ if (fpsAcc / fpsN > 1 / 26 && qLevel < 3) applyQuality(qLevel + 1); fpsAcc = 0; fpsN = 0; }
  }
  var moving = joined && !dress && !uiOpen && !loadLock;
  var ix = moving ? (keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joyVec.x : 0;
  var iy = moving ? (keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joyVec.y : 0;
  var len = Math.hypot(ix,iy); if (len>1){ ix/=len; iy/=len; len=1; }
  if (seat && len > .35) standUp();
  if (seat){   // 앉아 있는 동안: 의자 자리로 부드럽게 이동
    var ks = Math.min(1, dt * 10);
    player.position.x += (seat.x - player.position.x) * ks; player.position.z += (seat.z - player.position.z) * ks; player.position.y = 0; bobY = 0;
    facing = angleLerp(facing, seat.th, ks); player.rotation.y = facing;
  } else if (len > .05){
    var mx = -Math.sin(yaw)*iy + Math.cos(yaw)*ix, mz = -Math.cos(yaw)*iy - Math.sin(yaw)*ix;
    var spd = SPEED * (rolling ? Math.max(.45, 1 - (myR - .5) * .2) : 1) * (canMove && (keys.ShiftLeft || keys.ShiftRight || runOn) ? 1.8 : 1);
    var nSub = Math.max(1, Math.ceil(spd*dt/.12));   // 얇은 벽을 빠르게 뚫고 지나가지 않게 잘게 나눠서 이동
    for (var si = 0; si < nSub; si++){
      player.position.x += mx*spd*dt/nSub; player.position.z += mz*spd*dt/nSub; collide(player.position);
    }
    facing = angleLerp(facing, Math.atan2(mx,mz), Math.min(1,dt*12)); player.rotation.y = facing;
    walk += dt*10*len; bobY = Math.abs(Math.sin(walk))*.07;
  } else bobY *= .85;
  if (inHouse >= 0 && houseM) houseStep(dt, hpx, hpz); else houseLift = 0;
  if (boothRun && curId === 'plaza'){   // 촬영 중에는 카메라에 담기는 범위 밖으로 못 나가요 (앞, 좌우)
    player.position.x = Math.max(BOOTH.x - BOOTH_FRONT, player.position.x);
    player.position.z = Math.max(BOOTH.z - BOOTH_SIDE, Math.min(BOOTH.z + BOOTH_SIDE, player.position.z));
  }
  if (!seat) player.position.y = bobY + houseLift + boothLift(player.position);   // 2층에 있으면 그만큼 위에 서요
  if (canMove && !seat){   // 점프: 스페이스바 (모바일은 점프 버튼)
    if (keys.Space && moving && jy === 0 && jv === 0) jv = 9;
    if (jv !== 0 || jy > 0){ jv -= 24 * dt; jy += jv * dt; if (jy <= 0){ jy = 0; jv = 0; } }
    player.position.y += jy;
  } else { jy = 0; jv = 0; }

  animSit(player, !!seat, seat ? seat.sy : player.userData.sitY, dt);
  animLimbs(player, walk, (!seat && len > .05) ? len : 0, rolling, dt);
  stepBall(myBallS, player.position.x, player.position.z, facing, rolling ? myR : 0, dt);
  stepBag(dt);
  sendT += dt;
  if (room && sendT >= .1){
    sendT = 0;
    var m = {x:+player.position.x.toFixed(2), z:+player.position.z.toFixed(2), r:+facing.toFixed(2), y:+(jy + houseLift).toFixed(2)};   // y: 점프 높이 + 2층 높이 (다른 사람 화면에도 같은 층으로 보이게)
    var key = m.x+','+m.z+','+m.r+','+m.y;
    if (key !== lastSent){ lastSent = key; room.send('move', m); }
  }
  var k = 1 - Math.exp(-dt*12), t = performance.now()/1000;
  for (var id in others){
    var o = others[id], g = o.g, px = g.position.x, pz = g.position.z;
    g.position.x += (o.tx-px)*k; g.position.z += (o.tz-pz)*k;
    g.rotation.y = angleLerp(g.rotation.y, o.tr, k);
    var sp = Math.hypot(o.tx-px, o.tz-pz);
    o.by = sp > .02 ? Math.abs(Math.sin(t*10 + o.i*1.7))*.07 : o.by*.85;
    o.jy += (o.ty - o.jy) * Math.min(1, dt*20);   // 다른 사람의 점프 높이를 부드럽게 따라가요
    g.position.y = o.by + o.jy + boothLift(g.position);
    var cdx = g.position.x - player.position.x, cdz = g.position.z - player.position.z;
    g.visible = (cdx*cdx + cdz*cdz) < cullD2;   // 아주 먼 캐릭터는 그리지 않아요
    animSit(g, !!g.userData.sitTarget, g.userData.sitY, dt);
    animLimbs(g, t*10 + o.i*1.7, sp > .02 ? 1 : 0, (o.bR || 0) > 0, dt);
    stepBall(o.bs, g.position.x, g.position.z, g.rotation.y, o.bR || 0, dt);
    if (o.bs.m) o.bs.m.visible = g.visible;
  }

  var spec = (joined && !uiOpen && !dress && !loadLock) ? interactSpec() : null;
  var nearNow = !!spec && Math.hypot(player.position.x - spec.x, player.position.z - spec.z) < spec.r;
  if (nearNow !== nearOn || (nearNow && curSpec !== spec.label)){
    nearOn = nearNow; curSpec = nearNow ? spec.label : ''; nearFn = nearNow ? spec.fn : null;
    var nb2 = $('treeNear'); nb2.style.display = nearNow ? '' : 'none'; if (nearNow) nb2.textContent = spec.label;
  }
  if (curId === 'hill' && joined){   // 눈덩이 쌓기 / 이름 짓기 버튼 표시
    var sh2 = rolling && !uiOpen && !dress && !!stackTarget();
    if (sh2 !== stackHint){ stackHint = sh2; roomUI(); }
    var nc = (!rolling && !uiOpen && !dress) ? nameCandidate() : null, nid = nc ? nc.id : null;
    if (nid !== nameTarget){ nameTarget = nid; $('nameBtn').style.display = nid ? '' : 'none'; }
  }
  // 카메라: 평소엔 뒤에서 따라가고, 꾸미기 중엔 가까이 + 천천히 회전
  if (!joined && !dress) yaw += dt*.15;
  if (dress && lookId === null) yaw += dt*DRESS_SPIN;
  var kc = 1 - Math.exp(-dt*6);
  var zt = dress ? 6.5 : zoomT;
  camD += (zt - camD)*kc; if (Math.abs(zt - camD) < .004) camD = zt;
  var fpW = Math.max(0, Math.min(1, 1 - camD/3));   // 1인칭에 가까울수록 1
  camLook += ((dress ? .35 : 1.6 + .15*fpW) - camLook)*kc;
  var mp = minPitch(camD); if (pitch < mp) pitch += (mp - pitch)*kc;
  var fp = camD < FP_D && !dress;   // 1인칭: 내 캐릭터는 숨기고 눈높이에서 봐요
  player.visible = !fp;
  var tx = player.position.x, tz = player.position.z;
  var eyeLift = player.userData.rig.position.y * fpW + houseLift;   // 앉아 있으면 눈높이도 올라가요 / 2층이면 카메라도 같이 올라가요 (방향·거리는 그대로)
  var cp = Math.cos(pitch), cdx3 = Math.sin(yaw)*cp, cdy3 = Math.sin(pitch), cdz3 = Math.cos(yaw)*cp;
  camera.position.set(tx + cdx3*camD, camLook + .2 + eyeLift + cdy3*camD, tz + cdz3*camD);
  if (roomBounds.hx){   // 건물 안에서는 카메라가 벽 밖으로 나가지 않게
    camera.position.x = Math.max(-roomBounds.cx, Math.min(roomBounds.cx, camera.position.x));
    camera.position.z = Math.max(-roomBounds.cz, Math.min(roomBounds.cz, camera.position.z));
    camera.position.y = Math.min(camera.position.y, roomBounds.cy);
  }
  var rawCamY = camera.position.y;
  camera.position.y = Math.max(camera.position.y, .3);
  if (camD >= .5 && camera.position.y > rawCamY + .001){   // 3인칭에서 카메라가 땅에 닿아도 올려다보는 각도는 그대로 (하늘·천장이 보여요)
    camera.lookAt(camera.position.x - cdx3*camD, camera.position.y - cdy3*camD, camera.position.z - cdz3*camD);
  } else if (camD >= .5) camera.lookAt(tx, camLook + .2 + eyeLift, tz);
  else camera.lookAt(camera.position.x - cdx3*.5, camera.position.y - cdy3*.5, camera.position.z - cdz3*.5);
  var p = sg.attributes.position.array;
  for (var i=0;i<N;i++){ p[i*3+1] -= dt*1.6; if (p[i*3+1]<0) p[i*3+1]=20; }
  sg.attributes.position.needsUpdate = true; snow.position.set(tx,0,tz);
  if (treeMixer && curId === TREE_ROOM) treeMixer.update(dt);
  bookStep(dt);
  if (boothRun) boothRender(); else { renderer.render(scene, camera); bookOverlayRender(); }
  requestAnimationFrame(loop);
}
loop();
})();
</script>
</body>
</html>
