// 6단계 서버: 방 5개 + 채팅 + 꾸미기 동기화 (공개용으로 전송량 절약 + 보안 보강)
const http = require("http");
const path = require("path");
const express = require("express");
const { Server, Room, matchMaker } = require("colyseus");
const { WebSocketTransport } = require("@colyseus/ws-transport");

const LIMIT = 30; // 광장 반지름
const MAX = 40; // 방 하나당 최대 인원
const PALETTE = ["#4a90e2", "#e24a6f", "#4ae29a", "#e2b84a", "#9b4ae2", "#e27a4a", "#4ac8e2", "#7ae24a", "#f2f2f2", "#2b2f3a", "#ff8fb1", "#2f7d4f"];
const MAX_IDX = { h: 6, f: 4, a: 6 };
const ROOMS = [
  { id: "plaza", name: "광장" },
  { id: "garden", name: "트리 정원" },
  { id: "post", name: "편지 우체국" },
  { id: "hill", name: "눈 덮인 언덕" },
  { id: "cafe", name: "카페" },
];
const counts = {};
ROOMS.forEach((r) => (counts[r.id] = 0));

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
const pub = (p) => ({ id: p.id, i: p.i, x: p.x, z: p.z, r: p.r, n: p.n, l: p.l });

class GameRoom extends Room {
  maxClients = MAX;
  autoDispose = false;

  onCreate() {
    this.players = new Map();
    this.nextIdx = 1; // 위치 전송 때 긴 ID 대신 쓰는 짧은 번호

    this.onMessage("ready", (client) => {
      const p = this.players.get(client.sessionId);
      if (!p || p.ready) return;
      p.ready = true;
      const others = [...this.players.values()].filter((q) => q.ready && q.id !== p.id).map(pub);
      client.send("init", { id: p.id, me: pub(p), room: this.roomName, players: others });
      this.broadcast("join", pub(p), { except: client });
    });

    this.onMessage("move", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || !m) return;
      const now = Date.now(); // 초당 30회 넘는 이동 메시지는 무시 (비정상 접속 방지)
      if (now - p.mt > 1000) { p.mt = now; p.mc = 0; }
      if (++p.mc > 30) return;
      let { x, z, r } = m;
      if (![x, z, r].every(Number.isFinite)) return;
      const d = Math.hypot(x, z);
      if (d > LIMIT) { x = (x / d) * LIMIT; z = (z / d) * LIMIT; }
      if (x !== p.x || z !== p.z || r !== p.r) p.dirty = true;
      p.x = x; p.z = z; p.r = r;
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
      this.broadcast("chat", { id: p.id, n: p.n, t });
    });

    // 0.1초마다, "움직인 사람"만 작은 정수로 묶어서 전송: [번호, x*10, z*10, 각도*10, ...]
    this.clock.setInterval(() => {
      const flat = [];
      this.players.forEach((p) => {
        if (p.ready && p.dirty) {
          p.dirty = false;
          flat.push(p.i, Math.round(p.x * 10), Math.round(p.z * 10), Math.round(p.r * 10));
        }
      });
      if (flat.length) this.broadcast("snap", flat);
    }, 100);
  }

  onJoin(client, options) {
    let name = String((options && options.name) || "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 12);
    if (!name) name = "손님" + Math.floor(Math.random() * 900 + 100);
    this.players.set(client.sessionId, {
      id: client.sessionId,
      i: this.nextIdx++,
      x: (Math.random() - 0.5) * 8,
      z: 4 + Math.random() * 4,
      r: 0, n: name, l: cleanLook(options && options.look),
      ready: false, dirty: false, last: 0, lastLook: 0, mt: 0, mc: 0,
    });
    counts[this.roomName]++;
  }

  onLeave(client) {
    const p = this.players.get(client.sessionId);
    this.players.delete(client.sessionId);
    counts[this.roomName] = Math.max(0, counts[this.roomName] - 1);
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
app.get("/healthz", (req, res) => res.send("ok")); // 호스팅 서비스가 서버 상태를 확인하는 주소
app.use(express.static(path.join(__dirname, "public")));
app.get("/api/rooms", (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json(ROOMS.map((r) => ({ id: r.id, name: r.name, count: counts[r.id], max: MAX })));
});

const server = http.createServer(app);
const gameServer = new Server({ transport: new WebSocketTransport({ server, maxPayload: 4096 }) }); // 큰 메시지 거부
ROOMS.forEach((r) => gameServer.define(r.id, GameRoom));

process.on("unhandledRejection", (e) => console.error("처리되지 않은 오류:", e));
process.on("uncaughtException", (e) => console.error("예상치 못한 오류:", e));

const PORT = process.env.PORT || 2567;
gameServer.listen(PORT).then(async () => {
  try {
    for (const r of ROOMS) await matchMaker.createRoom(r.id, {});
    console.log("방 " + ROOMS.length + "개 생성 완료 (6단계 서버)");
  } catch (e) {
    console.error("방 생성 실패:", e);
  }
  console.log("서버 실행 중: http://localhost:" + PORT);
});