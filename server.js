// 만연트리 서버: 방 5개 + 채팅 + 꾸미기 + 눈덩이 랭킹 + 카페 의자
// 눈덩이 기록과 채팅은 Supabase에 저장돼서 서버를 다시 켜도 남아요 (환경변수 SUPABASE_URL, SUPABASE_SECRET_KEY 필요)
const http = require("http");
const path = require("path");
const express = require("express");
const { Server, Room, matchMaker } = require("colyseus");
const { WebSocketTransport } = require("@colyseus/ws-transport");

// ---- 저장소(Supabase): 비밀 키는 서버 환경변수로만 받아요. 코드나 GitHub에 쓰면 안 돼요! ----
let createClient = null;
try { createClient = require("@supabase/supabase-js").createClient; } catch (e) { console.warn("supabase-js를 찾지 못했어요. npm install을 해 주세요."); }
const SB_URL = process.env.SUPABASE_URL, SB_KEY = process.env.SUPABASE_SECRET_KEY;
const db = createClient && SB_URL && SB_KEY ? createClient(SB_URL, SB_KEY, { auth: { persistSession: false, autoRefreshToken: false } }) : null;
console.log(db ? "저장소 연결됨: 눈덩이 기록과 채팅을 저장해요" : "저장소 없음: 눈덩이 기록과 채팅이 서버를 다시 켜면 초기화돼요 (SUPABASE_URL, SUPABASE_SECRET_KEY 설정 필요)");

const LIMIT = 90; // 이동 가능한 최대 반지름(방별 세부 경계는 화면에서 처리)
const MAX = 40; // 방 하나당 최대 인원
const NCH = 64; // 카페 의자 개수 상한 (화면의 카페 의자 51개 이상을 담을 수 있어야 해요)
const PALETTE = ["#4a90e2", "#e24a6f", "#4ae29a", "#e2b84a", "#9b4ae2", "#e27a4a", "#4ac8e2", "#7ae24a", "#f2f2f2", "#2b2f3a", "#ff8fb1", "#2f7d4f"];
const MAX_IDX = { h: 6, f: 5, a: 6 };
const ROOMS = [
  { id: "plaza", name: "로비" },
  { id: "post", name: "우체통" },
  { id: "hill", name: "눈 덮인 언덕" },
  { id: "cafe", name: "카페" },
  { id: "secret", name: "비밀방" },
];
const counts = {};
ROOMS.forEach((r) => (counts[r.id] = 0));

// 눈덩이 반지름: 굴린 거리가 늘수록 커지고 3.0에 가까워져요
const ballR = (dist) => 0.5 + 2.5 * (1 - Math.exp(-dist / 250));

// ---- 저장되는 데이터 (서버 메모리에 두고 주기적으로 Supabase에 반영) ----
const recs = new Map(); // 로그인 확인된 사람의 눈덩이 기록: uid -> { name, dist, dirty }
const CHAT_KEEP = 40; // 방마다 최근 채팅 몇 개를 보여줄지
const chatCache = {}; ROOMS.forEach((r) => (chatCache[r.id] = []));
let chatBuf = []; // 아직 저장 안 된 채팅

async function loadPersisted() {
  if (!db) return;
  try {
    const r = await db.from("snow_records").select("uid,name,dist").order("dist", { ascending: false }).limit(200);
    if (r.error) throw r.error;
    (r.data || []).forEach((e) => recs.set(e.uid, { name: e.name, dist: e.dist, dirty: false }));
    console.log("눈덩이 기록 " + recs.size + "건 불러옴");
  } catch (e) { console.error("눈덩이 기록 불러오기 실패:", e.message || e); }
  for (const rm of ROOMS) {
    try {
      const r = await db.from("chat_logs").select("name,body,created_at").eq("room", rm.id).order("id", { ascending: false }).limit(CHAT_KEEP);
      if (r.error) throw r.error;
      chatCache[rm.id] = (r.data || []).reverse().map((c) => [c.name, c.body, Date.parse(c.created_at)]);
    } catch (e) { console.error("채팅 불러오기 실패(" + rm.id + "):", e.message || e); }
  }
  try { await db.from("chat_logs").delete().lt("created_at", new Date(Date.now() - 14 * 864e5).toISOString()); } catch (e) {} // 14일 지난 채팅은 정리
}
async function flushRecs() {
  if (!db) return;
  const rows = [];
  recs.forEach((e, uid) => { if (e.dirty) { e.dirty = false; rows.push({ uid, name: e.name, dist: +e.dist.toFixed(2), updated_at: new Date().toISOString() }); } });
  if (!rows.length) return;
  try {
    const r = await db.from("snow_records").upsert(rows, { onConflict: "uid" });
    if (r.error) throw r.error;
  } catch (e) {
    console.error("눈덩이 기록 저장 실패:", e.message || e);
    rows.forEach((x) => { const e2 = recs.get(x.uid); if (e2) e2.dirty = true; }); // 다음에 다시 시도
  }
}
async function flushChat() {
  if (!db || !chatBuf.length) return;
  const rows = chatBuf; chatBuf = [];
  try {
    const r = await db.from("chat_logs").insert(rows);
    if (r.error) throw r.error;
  } catch (e) {
    console.error("채팅 저장 실패:", e.message || e);
    chatBuf = rows.concat(chatBuf).slice(-500);
  }
}
// 랭킹 상위 5명: 로그인 확인된 사람의 저장된 기록 + (확인 전/실패한) 임시 기록
function topList(guests) {
  const arr = [];
  recs.forEach((e) => arr.push([e.name, ballR(e.dist)]));
  guests.forEach((e) => arr.push([e.n, e.best]));
  arr.sort((a, b) => b[1] - a[1]);
  return arr.slice(0, 5).map((e) => [e[0], Math.round(e[1] * 100)]);
}

function cleanLook(l, base) {
  l = l || {};
  const d = base || { c: PALETTE[Math.floor(Math.random() * PALETTE.length)], h: 1, f: 0, a: 0 };
  const ok = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
  return {
    c: PALETTE.includes(l.c) ? l.c : d.c,
    h: ok(l.h, MAX_IDX.h) ? l.h : d.h,
    f: ok(l.f, MAX_IDX.f) ? l.f : d.f,
    a: ok(l.a, MAX_IDX.a) ? l.a : d.a,
  };
}
// 방마다 처음 서는 자리 (카페·비밀방은 벽 안쪽이어야 해요)
function spawn(room) {
  if (room === "secret") return { x: (Math.random() - 0.5) * 5, z: 1 + Math.random() * 4 };
  if (room === "cafe") return { x: (Math.random() - 0.5) * 6, z: 29.8 + Math.random() * 1.8 };
  return { x: (Math.random() - 0.5) * 8, z: 4 + Math.random() * 4 };
}
const pub = (p) => ({ id: p.id, i: p.i, x: p.x, z: p.z, y: p.y, r: p.r, n: p.n, l: p.l, s: p.sit, b: p.rolling ? +ballR(p.dist).toFixed(2) : 0 });

class GameRoom extends Room {
  maxClients = MAX;
  autoDispose = false;

  top() { return topList(this.board.values()); } // [이름, 반지름*100] 상위 5명
  note(p) {
    const R = ballR(p.dist);
    if (p.uid) { // 로그인 확인된 사람: 저장 대상
      const e = recs.get(p.uid);
      if (!e || p.dist > e.dist || e.name !== p.n) { recs.set(p.uid, { name: p.n, dist: Math.max(p.dist, e ? e.dist : 0), dirty: true }); this.boardDirty = true; }
    } else { // 아직 확인 전: 접속하는 동안만 기억
      const e = this.board.get(p.id);
      if (!e || R > e.best) { this.board.set(p.id, { n: p.n, best: R }); this.boardDirty = true; }
    }
  }

  onCreate() {
    this.players = new Map();
    this.nextIdx = 1; // 위치 전송 때 긴 ID 대신 쓰는 짧은 번호
    this.seats = new Map(); // 카페: 의자 번호 -> 앉은 사람
    this.board = new Map(); // 언덕: 눈덩이 기록
    this.boardDirty = false;

    this.onMessage("ready", (client) => {
      const p = this.players.get(client.sessionId);
      if (!p || p.ready) return;
      p.ready = true;
      const others = [...this.players.values()].filter((q) => q.ready && q.id !== p.id).map(pub);
      client.send("init", { id: p.id, me: pub(p), room: this.roomName, players: others, rank: this.roomName === "hill" ? this.top() : undefined, chat: (chatCache[this.roomName] || []).slice() });
      this.broadcast("join", pub(p), { except: client });
    });

    // 화면이 보내주는 로그인 정보를 서버가 직접 확인해서 "누구의 기록인지" 정해요 (남의 기록을 건드릴 수 없게)
    this.onMessage("auth", async (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || p.authed || !db || !m || typeof m.t !== "string" || m.t.length > 3000) return;
      p.authed = true;
      try {
        const r = await db.auth.getUser(m.t);
        const uid = r && r.data && r.data.user && r.data.user.id;
        if (!uid || !this.players.has(client.sessionId)) return;
        p.uid = uid;
        this.board.delete(p.id);
        if (this.roomName === "hill") {
          if (!recs.has(uid)) { // 상위 200명 밖의 기록은 따로 불러와요
            const q = await db.from("snow_records").select("name,dist").eq("uid", uid).maybeSingle();
            if (q.data) recs.set(uid, { name: q.data.name, dist: q.data.dist, dirty: false });
          }
          const e = recs.get(uid);
          if (e) p.dist = Math.max(p.dist, e.dist);
          client.send("balls", [p.i, Math.round(ballR(p.dist) * 100)]); // 내 이어진 눈덩이 크기를 알려줘요
          if (p.rolling) { p.dirtyBall = true; this.note(p); }
        }
      } catch (e) { console.error("로그인 확인 실패:", e.message || e); }
    });

    this.onMessage("move", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || !m) return;
      const now = Date.now(); // 초당 30회 넘는 이동 메시지는 무시
      if (now - p.mt > 1000) { p.mt = now; p.mc = 0; }
      if (++p.mc > 30) return;
      let { x, z, r } = m;
      if (![x, z, r].every(Number.isFinite)) return;
      const y = Number.isFinite(m.y) ? Math.max(0, Math.min(3, m.y)) : 0; // 점프 높이 (다른 사람 화면에도 보이게 같이 전달)
      const d = Math.hypot(x, z);
      if (d > LIMIT) { x = (x / d) * LIMIT; z = (z / d) * LIMIT; }
      if (p.rolling) { // 눈덩이는 "굴린 거리"만큼 커져요 (한 번에 너무 멀리 간 이동은 계산하지 않아요)
        const dd = Math.hypot(x - p.x, z - p.z);
        if (dd < 2) { p.dist += dd; p.dirtyBall = true; }
      }
      if (x !== p.x || z !== p.z || r !== p.r || y !== p.y) p.dirty = true;
      p.x = x; p.z = z; p.r = r; p.y = y;
    });

    this.onMessage("look", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || !m) return;
      const now = Date.now();
      if (now - p.lastLook < 150) return;
      p.lastLook = now;
      p.l = cleanLook(m, p.l);
      this.broadcast("look", { id: p.id, l: p.l }, { except: client });
    });

    this.onMessage("chat", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || !m) return;
      const t = String(m.t || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, 60);
      if (!t) return;
      const now = Date.now();
      if (now - p.last < 600) return;
      p.last = now;
      const ts = Date.now();
      this.broadcast("chat", { id: p.id, n: p.n, t, ts });
      const cc = chatCache[this.roomName]; cc.push([p.n, t, ts]); if (cc.length > CHAT_KEEP) cc.shift();
      chatBuf.push({ room: this.roomName, uid: p.uid || null, name: p.n, body: t }); if (chatBuf.length > 500) chatBuf.shift();
    });

    // 언덕: 눈덩이 굴리기 켜기/끄기
    this.onMessage("roll", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "hill") return;
      p.rolling = !!(m && m.on);
      p.dirtyBall = true;
      this.broadcast("roll", { i: p.i, on: p.rolling, b: p.rolling ? +ballR(p.dist).toFixed(2) : 0 });
      if (p.rolling) this.note(p);
    });

    // 카페: 의자에 앉기 / 일어나기 (한 의자에는 한 명만)
    this.onMessage("sit", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "cafe" || !m) return;
      const c = m.c;
      if (!Number.isInteger(c) || c < 0 || c >= NCH) return;
      const holder = this.seats.get(c);
      if (holder && holder !== p.id) { client.send("sitno", { c }); return; }
      if (p.sit >= 0 && p.sit !== c) this.seats.delete(p.sit);
      this.seats.set(c, p.id);
      p.sit = c;
      client.send("sitok", { c });
      this.broadcast("sit", { i: p.i, c }, { except: client });
    });
    this.onMessage("stand", (client) => {
      const p = this.players.get(client.sessionId);
      if (!p || p.sit < 0) return;
      this.seats.delete(p.sit);
      p.sit = -1;
      this.broadcast("sit", { i: p.i, c: -1 }, { except: client });
    });

    // 0.1초마다, "움직인 사람"만 작은 정수로 묶어서 전송: [번호, x*10, z*10, 각도*10, 점프높이*100, ...]
    this.clock.setInterval(() => {
      const flat = [];
      this.players.forEach((p) => {
        if (p.ready && p.dirty) {
          p.dirty = false;
          flat.push(p.i, Math.round(p.x * 10), Math.round(p.z * 10), Math.round(p.r * 10), Math.round(p.y * 100));
        }
      });
      if (flat.length) this.broadcast("snap", flat);
    }, 100);

    // 0.5초마다 굴리는 중인 눈덩이 크기, 2초마다 랭킹
    this.clock.setInterval(() => {
      const flat = [];
      this.players.forEach((p) => {
        if (p.ready && p.rolling && p.dirtyBall) {
          p.dirtyBall = false;
          flat.push(p.i, Math.round(ballR(p.dist) * 100));
          this.note(p);
        }
      });
      if (flat.length) this.broadcast("balls", flat);
    }, 500);
    this.clock.setInterval(() => {
      if (this.boardDirty) { this.boardDirty = false; this.broadcast("rank", this.top()); }
    }, 2000);
  }

  onJoin(client, options) {
    let name = String((options && options.name) || "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 12);
    if (!name) name = "손님" + Math.floor(Math.random() * 900 + 100);
    const sp = spawn(this.roomName);
    this.players.set(client.sessionId, {
      id: client.sessionId,
      i: this.nextIdx++,
      x: sp.x, z: sp.z, y: 0,
      r: 0, n: name, l: cleanLook(options && options.look),
      ready: false, dirty: false, last: 0, lastLook: 0, mt: 0, mc: 0,
      sit: -1, rolling: false, dist: 0, dirtyBall: false, uid: null, authed: false,
    });
    counts[this.roomName]++;
  }

  onLeave(client) {
    const p = this.players.get(client.sessionId);
    this.players.delete(client.sessionId);
    counts[this.roomName] = Math.max(0, counts[this.roomName] - 1);
    if (p && p.sit >= 0) this.seats.delete(p.sit);
    if (p && p.ready) this.broadcast("leave", client.sessionId);
  }
}

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  next();
});
app.get("/healthz", (req, res) => res.send("ok"));
app.use(express.static(path.join(__dirname, "public")));
app.get("/api/rooms", (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json(ROOMS.map((r) => ({ id: r.id, name: r.name, count: counts[r.id], max: MAX })));
});

const server = http.createServer(app);
const gameServer = new Server({ transport: new WebSocketTransport({ server, maxPayload: 4096 }) });
ROOMS.forEach((r) => gameServer.define(r.id, GameRoom));

process.on("unhandledRejection", (e) => console.error("처리되지 않은 오류:", e));
process.on("uncaughtException", (e) => console.error("예상치 못한 오류:", e));

const PORT = process.env.PORT || 2567;
gameServer.listen(PORT).then(async () => {
  await loadPersisted();
  setInterval(flushRecs, 10000);
  setInterval(flushChat, 5000);
  try {
    for (const r of ROOMS) await matchMaker.createRoom(r.id, {});
    console.log("방 " + ROOMS.length + "개 생성 완료");
  } catch (e) {
    console.error("방 생성 실패:", e);
  }
  console.log("서버 실행 중: http://localhost:" + PORT);
});

// 서버가 꺼지기 직전(재배포 등)에 아직 저장 안 된 기록을 마저 저장해요
let closing = false;
async function shutdown() {
  if (closing) return; closing = true;
  console.log("종료 준비: 저장 중...");
  await Promise.race([Promise.all([flushRecs(), flushChat()]), new Promise((r) => setTimeout(r, 4000))]);
  process.exit(0);
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
