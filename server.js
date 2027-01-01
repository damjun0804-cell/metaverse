// 만연트리 서버: 방 5개 + 채팅 + 꾸미기 + 눈덩이 랭킹 + 카페 의자
// 눈덩이 기록과 채팅은 Supabase에 저장돼서 서버를 다시 켜도 남아요 (환경변수 SUPABASE_URL, SUPABASE_SECRET_KEY 필요)
const http = require("http");
const path = require("path");
const crypto = require("crypto");
const express = require("express");
const { Server, Room, matchMaker } = require("colyseus");
const { WebSocketTransport } = require("@colyseus/ws-transport");

// ---- 저장소(Supabase): 비밀 키는 서버 환경변수로만 받아요. 코드나 GitHub에 쓰면 안 돼요! ----
let createClient = null;
try { createClient = require("@supabase/supabase-js").createClient; } catch (e) { console.warn("supabase-js를 찾지 못했어요. npm install을 해 주세요."); }
const SB_URL = process.env.SUPABASE_URL, SB_KEY = process.env.SUPABASE_SECRET_KEY;
const sbFetch = (u, o = {}) => { // Supabase 요청이 10초 넘게 멈추면 끊어서 오류로 처리해요 (저장 실패 시 자동 재시도됨)
  const t = AbortSignal.timeout(10000);
  const signal = o.signal && AbortSignal.any ? AbortSignal.any([o.signal, t]) : (o.signal || t);
  return fetch(u, { ...o, signal });
};
const db = createClient && SB_URL && SB_KEY ? createClient(SB_URL, SB_KEY, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: sbFetch } }) : null;
console.log(db ? "저장소 연결됨: 눈덩이 기록과 채팅을 저장해요" : "저장소 없음: 눈덩이 기록과 채팅이 서버를 다시 켜면 초기화돼요 (SUPABASE_URL, SUPABASE_SECRET_KEY 설정 필요)");

const LIMIT = 90; // 이동 가능한 최대 반지름(방별 세부 경계는 화면에서 처리)
const HILL_LIMIT = 900; // 눈사람 마을 반지름 (index.html의 roomBounds와 같은 값)
const MAX = 40; // 방 하나당 최대 인원
const RECONNECT_SEC = 20; // 연결이 끊겨도 이 시간 안에 돌아오면 같은 자리에서 이어서 해요
const liveRooms = new Set(); // 만들어진 방 전부
const NCH = 128; // 카페 의자 개수 상한 (화면의 카페 의자 66개 이상을 담을 수 있어야 해요)
const PALETTE = ["#4a90e2", "#e24a6f", "#4ae29a", "#e2b84a", "#9b4ae2", "#e27a4a", "#4ac8e2", "#7ae24a", "#f2f2f2", "#2b2f3a", "#ff8fb1", "#2f7d4f"];
const MAX_IDX = { h: 6, f: 5, a: 6 };
const ROOMS = [
  { id: "plaza", name: "1. 트리 (롤링페이퍼)" },
  { id: "post", name: "2. 만연 마을 (편지)" },
  { id: "hill", name: "3. 눈사람 마을 (랭킹)" },
  { id: "cafe", name: "4. 카페 (쉼터)" },
  { id: "secret", name: "5. 도담이의 창고" },
];
// 집 안 방: 우체통 마을의 집 5채 안쪽. 집마다 방이 따로라서 우체통 방이 끊겨도 집 안은 영향받지 않아요.
// (방 이동 목록 /api/rooms에는 안 나오고, 화면에서 집을 눌러 들어갈 때만 접속해요. 화면 POST_HOUSES 순서 = house1~house5)
const HOUSE_NAMES = ["도담이네", "노트네", "오드네", "시아네", "소리네"]; // 화면 POST_HOUSES 순서와 같아요
const HOUSES = [1, 2, 3, 4, 5].map((n) => ({ id: "house" + n, name: HOUSE_NAMES[n - 1] }));
const ALL_ROOMS = ROOMS.concat(HOUSES); // 실제로 서버에 만들어지는 방
const counts = {};
ALL_ROOMS.forEach((r) => (counts[r.id] = 0));

// 눈덩이 반지름: 굴린 거리에 비례해서 계속 커져요 (최대 크기 제한 없음)
const ballR = (dist) => 0.5 + dist / 100;

// ---- 언덕에 내려놓은 눈덩이 / 눈사람 ----
// 눈덩이를 내려놓으면 그 자리에 놓이고, 내 눈사람 근처에서 내려놓으면 위로 쌓여요 (큰 것이 아래, 작은 것이 위)
const SNOW_MAX = 400;   // 언덕 전체에 둘 수 있는 눈사람(눈덩이 더미) 수. 넘으면 가장 오래된 것부터 사라져요 (화면 안내 문구는 200개로 유지)
const STACK_MAX = 8;   // 한 눈사람에 쌓을 수 있는 눈덩이 수
const SNOW_NAME_MAX = 12;
const snowmen = new Map(); // id -> { id, owner, oname, x, z, a, b:[반지름 큰 순], name, t, dirty }
const snowGone = new Set(); // 저장소에서 지울 id
let snowDbOn = true;
const snowTrash = []; // 불 초능력으로 녹인 눈사람 보관함 (최근 것이 뒤, 최대 50개)
const TRASH_MAX = 50;
async function loadTrash() {
  if (!db) return;
  try {
    const r = await db.from("snowmen_trash").select("data").order("deleted_at", { ascending: false }).limit(TRASH_MAX);
    if (r.error) throw r.error;
    snowTrash.unshift(...r.data.map((e) => e.data).reverse());
  } catch (e) { console.warn("snowmen_trash 테이블이 없어서, 녹인 눈사람은 서버가 켜져 있는 동안만 보관해요:", e.message || e); }
}
async function trashSnow(s) {
  snowTrash.push(s); if (snowTrash.length > TRASH_MAX) snowTrash.shift();
  if (!db) return;
  try { const r = await db.from("snowmen_trash").upsert({ id: s.id, data: s, deleted_at: new Date().toISOString() }); if (r.error) throw r.error; }
  catch (e) { console.warn("눈사람 보관 실패:", e.message || e); }
}
// 눈사람 꾸미기: 각 항목은 "몇 번째 모양/색인지"만 숫자로 저장해요 (화면에서 그림으로 바꿔요)
//  c 몸 색(8가지, 0=기본 흰색) / h 모자(0없음·1신사모자·2털모자) / s 목도리(0없음·1~6 색) / u 단추 / a 나뭇가지 팔 / g (안 씀)
const DECO = { c: 8, h: 3, s: 7, u: 2, a: 2, g: 1 };
const defDeco = () => ({ c: 0, h: 0, s: 0, u: 0, a: 0, g: 0 });
function cleanDeco(k) {
  const o = defDeco();
  if (k && typeof k === "object") for (const key of Object.keys(DECO)) { const v = Math.floor(Number(k[key])); if (Number.isFinite(v) && v >= 0 && v < DECO[key]) o[key] = v; }
  return o;
}
let decoCol = true; // Supabase snowmen 테이블에 deco 컬럼이 있는지 (없으면 꾸밈은 서버를 켜 둔 동안만 유지돼요)
const snowSum = (s) => s.b.reduce((a, r) => a + r, 0); // 눈사람 크기 = 각 층 눈덩이 크기의 합
const snowPub = (s, key) => ({ id: s.id, x: +s.x.toFixed(2), z: +s.z.toFixed(2), a: +s.a.toFixed(2), b: s.b.map((r) => Math.round(r * 100)), n: s.name, o: s.oname, m: s.owner === key ? 1 : 0, k: s.k });

// ---- 저장되는 데이터 (서버 메모리에 두고 주기적으로 Supabase에 반영) ----
const recs = new Map(); // 로그인 확인된 사람의 눈덩이 기록: uid -> { name, dist, dirty }
const CHAT_KEEP = 40; // 방마다 최근 채팅 몇 개를 보여줄지
const CHAT_SHOW_MS = 30000; // 게임 안에서는 30초 지난 채팅을 보여주지 않아요 (DB에는 그대로 남아요)
const chatCache = {}; ALL_ROOMS.forEach((r) => (chatCache[r.id] = []));
let chatBuf = []; // 아직 저장 안 된 채팅

async function loadPersisted() {
  if (!db) return;
  try {
    const r = await db.from("snow_records").select("uid,name,dist").order("dist", { ascending: false }).limit(200);
    if (r.error) throw r.error;
    (r.data || []).forEach((e) => { if (!recs.has(e.uid)) recs.set(e.uid, { name: e.name, dist: e.dist, dirty: false }); });
    console.log("눈덩이 기록 " + recs.size + "건 불러옴");
  } catch (e) { console.error("눈덩이 기록 불러오기 실패:", e.message || e); }
  for (const rm of ALL_ROOMS) {
    try {
      const r = await db.from("chat_logs").select("name,body,created_at").eq("room", rm.id).order("id", { ascending: false }).limit(CHAT_KEEP);
      if (r.error) throw r.error;
      chatCache[rm.id] = (r.data || []).reverse().map((c) => [c.name, c.body, Date.parse(c.created_at)]);
    } catch (e) { console.error("채팅 불러오기 실패(" + rm.id + "):", e.message || e); }
  }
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
async function loadSnow() {
  if (!db) return;
  try {
    const cols = "id,owner,owner_name,x,z,a,balls,name,created_at";
    let r = await db.from("snowmen").select(cols + (decoCol ? ",deco" : "")).order("created_at", { ascending: true }).limit(SNOW_MAX);
    if (r.error && decoCol && /deco/i.test(r.error.message || "")) { // deco 컬럼이 아직 없어요 → 꾸밈 저장 없이 계속
      decoCol = false; console.warn("snowmen 테이블에 deco 컬럼이 없어요. 눈사람 꾸밈을 저장하려면 Supabase SQL 편집기에서 실행하세요:  alter table snowmen add column if not exists deco jsonb;");
      r = await db.from("snowmen").select(cols).order("created_at", { ascending: true }).limit(SNOW_MAX);
    }
    if (r.error) throw r.error;
    (r.data || []).forEach((e) => {
      if (!Array.isArray(e.balls) || !e.balls.length || snowmen.has(e.id)) return;
      snowmen.set(e.id, { id: e.id, owner: e.owner, oname: e.owner_name || "", x: e.x, z: e.z, a: e.a, b: e.balls.map(Number).sort((p, q) => q - p).slice(0, STACK_MAX), name: e.name || "", k: cleanDeco(e.deco), t: Date.parse(e.created_at) || Date.now(), dirty: false });
    });
    console.log("눈사람 " + snowmen.size + "개 불러옴");
  } catch (e) {
    snowDbOn = false;
    console.warn("눈사람 저장소를 쓸 수 없어요 (서버를 다시 켜면 눈사람이 사라져요). Supabase에 snowmen 테이블을 만들어 주세요:", e.message || e);
  }
}
async function flushSnow() {
  if (!db || !snowDbOn) return;
  const rows = [];
  snowmen.forEach((s) => { if (s.dirty) { s.dirty = false; const row = { id: s.id, owner: s.owner, owner_name: s.oname, x: s.x, z: s.z, a: s.a, balls: s.b, name: s.name }; if (decoCol) row.deco = s.k; rows.push(row); } });
  const gone = [...snowGone]; snowGone.clear();
  try {
    if (rows.length) { const r = await db.from("snowmen").upsert(rows, { onConflict: "id" }); if (r.error) throw r.error; }
    if (gone.length) { const r = await db.from("snowmen").delete().in("id", gone); if (r.error) throw r.error; }
  } catch (e) {
    if (decoCol && /deco/i.test(e.message || "")) { decoCol = false; console.warn("snowmen 테이블에 deco 컬럼이 없어요. 눈사람 꾸밈을 저장하려면 Supabase SQL 편집기에서 실행하세요:  alter table snowmen add column if not exists deco jsonb;"); }
    else console.error("눈사람 저장 실패:", e.message || e);
    rows.forEach((x) => { const s = snowmen.get(x.id); if (s) s.dirty = true; });
    gone.forEach((id) => snowGone.add(id));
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
// 눈사람 랭킹 상위 5개: [이름표, 크기(각 층 반지름 합 ×100), 만든 사람]
function topSnow() {
  const arr = [];
  snowmen.forEach((s) => arr.push([s.name ? s.name : (s.oname || "누군가") + "의 눈사람", Math.round(snowSum(s) * 100), s.oname || ""]));
  arr.sort((a, b) => b[1] - a[1]);
  return arr.slice(0, 5);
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
  if (room.startsWith("house")) return { x: (Math.random() - 0.5) * 2, z: (Math.random() - 0.5) * 2 }; // 집 안: 실제 시작 자리는 화면이 집 모델을 불러온 뒤 정해서 알려줘요
  if (room === "secret") return { x: (Math.random() - 0.5) * 5, z: 1 + Math.random() * 4 };
  if (room === "cafe") return { x: (Math.random() - 0.5) * 6, z: 13.8 + Math.random() * 1.8 };
  return { x: (Math.random() - 0.5) * 8, z: 4 + Math.random() * 4 };
}
const pub = (p) => ({ pk: p.cid ? crypto.createHash("sha1").update(p.cid).digest("hex").slice(0, 12) : undefined, id: p.id, i: p.i, x: p.x, z: p.z, y: p.y, r: p.r, n: p.n, l: p.l, s: p.sit, d: p.drink || undefined, fr: p.fire ? 1 : 0, b: p.rolling ? +ballR(p.dist).toFixed(2) : 0 });

// ---- 카페 음료: 손에 들거나 테이블에 올린 음료를 다른 사람도 볼 수 있게 ----
// 커피는 메뉴 정보만, 코코아는 꾸민 모양(3D)을 따로 올려 받아 메모리에만 잠깐 보관해요
const tokens = new Map();  // 올리기 권한: 비밀 토큰 -> 플레이어 (본인에게만 알려줘요)
const cocoas = new Map();  // 코코아 id -> JSON 문자열 (한 사람당 1개)
const COCOA_MAX = "4mb";
const isB64 = (s) => typeof s === "string" && /^[A-Za-z0-9+/]*={0,2}$/.test(s);
function cleanCocoa(body) {
  const parts = body && body.parts;
  if (!Array.isArray(parts) || !parts.length || parts.length > 80) return null;
  const out = [];
  for (const q of parts) {
    if (!q || ![q.pos, q.nor, q.uv, q.idx].every(isB64)) return null;
    const map = typeof q.map === "string" && q.map.startsWith("data:image/jpeg;base64,") && isB64(q.map.slice(23)) ? q.map : null;
    const rep = Array.isArray(q.repeat) && q.repeat.every(Number.isFinite) ? q.repeat.slice(0, 2) : [1, 1];
    out.push({ pos: q.pos, nor: q.nor, uv: q.uv, idx: q.idx, map, repeat: rep, color: (q.color >>> 0) & 0xffffff, side: [0, 1, 2].includes(q.side) ? q.side : 0 });
  }
  return JSON.stringify({ parts: out });
}
function cleanDrink(m, p) {
  if (!m) return null;
  if (m.k === "coffee" && Number.isInteger(m.menu) && m.menu >= 0 && m.menu <= 6) return { k: "coffee", menu: m.menu, ice: !!m.ice, score: Math.max(0, Math.min(100, Math.floor(Number(m.score)) || 0)) };
  if (m.k === "cocoa") return { k: "cocoa", id: m.id && m.id === p.cocoaId ? p.cocoaId : "" };
  return null;
}

// ---- 네컷 부스 (로비): 화면의 BOOTH 위치와 같아야 해요 ----
const BOOTH = { x: 40, z: -35 }, BOOTH_MAX = 20;
const ADMIN_UID = "fdf6d7a4-fdb1-4c58-ba77-ebde5489b3df"; // 불 초능력을 쓸 수 있는 계정 (닉네임과 무관)
const BOOTH_REMOVER = "스비컴"; // 벽의 사진을 내릴 수 있는 닉네임
// '스비컴' 기능 비밀번호 (환경변수 SBICOM_PW가 있으면 그 값을 써요)
const SBICOM_PW = process.env.SBICOM_PW || "2312";
let pwFails = 0, pwLockUntil = 0; // 10번 틀리면 10분 동안 잠가요 (숫자를 계속 넣어보지 못하게)
const isSbicom = (p) => p.n === BOOTH_REMOVER && p.sbOk === true;
// 하도담: 불 초능력·눈사람 복구만 써요 (환경변수 HADODAM_PW가 있으면 그 값을 써요)
const HD_NAME = "하 도 담⊶⸋°", HD_PW = process.env.HADODAM_PW || "6659";
const canUseFire = (p) => isSbicom(p) || (p.n === HD_NAME && p.sbOk === true);
let boothPhotos = []; // 최신 사진 경로가 앞
const BOOTH_ROT = Math.atan2(23, 40); // 화면의 BOOTH_ROT와 같아야 해요
const inBooth = (p) => {
  const c = Math.cos(BOOTH_ROT), s = Math.sin(BOOTH_ROT), dx = p.x - BOOTH.x, dz = p.z - BOOTH.z;
  return Math.abs(dx * c - dz * s) < 4 && Math.abs(dx * s + dz * c) < 7;
};
async function loadBooth() {
  if (!db) return;
  try {
    const all = [];
    for (let from = 0; ; from += 1000) { // 모든 사진을 1000장씩 나눠 불러와요
      const r = await db.from("booth_photos").select("path").order("created_at", { ascending: false }).range(from, from + 999);
      if (r.error) throw r.error;
      all.push(...(r.data || []).map((e) => e.path));
      if (!r.data || r.data.length < 1000) break;
    }
    boothPhotos = [...new Set(boothPhotos.concat(all))];
  } catch (e) { console.warn("booth_photos 표를 쓸 수 없어요 (서버를 다시 켜면 사진 벽이 비워져요):", e.message || e); }
}

class GameRoom extends Room {
  maxClients = MAX;
  autoDispose = false;

  top() { return topSnow(); }
  keyOf(p) { return p.uid || p.id; } // 눈사람 주인 구분: 로그인한 사람은 계정, 아니면 접속 ID
  // 들고 있던 눈사람을 손에서 놓아요. 위치를 바꾸지 않고 부르면 원래 자리로 돌아가요
  releaseSnow(p) {
    if (!p || !p.holding) return;
    const id = p.holding; p.holding = null; this.held.delete(id);
    this.broadcast("snowheld", { id, i: -1 });
  }
  sendSnow(type, s) { // 받는 사람마다 "내 것인지"가 달라서 한 명씩 보내요
    this.clients.forEach((c) => { const q = this.players.get(c.sessionId); if (q && q.ready) c.send(type, snowPub(s, this.keyOf(q))); });
  }
  allSnow(p) { return [...snowmen.values()].map((s) => snowPub(s, this.keyOf(p))); }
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
    liveRooms.add(this); // 공지를 모든 방에 보낼 때 써요
    this.seats = new Map(); // 카페: 의자 번호 -> 앉은 사람
    this.held = new Map(); // 언덕: 들고 있는 눈사람 id -> 든 사람 번호
    this.board = new Map(); // 언덕: 눈덩이 기록
    this.boardDirty = false;

    this.onMessage("ready", (client) => {
      const p = this.players.get(client.sessionId);
      if (!p || (p.ready && !p.resync)) return;
      const first = !p.ready, re = !!p.resync; // re: 끊겼다가 돌아온 연결
      p.ready = true; p.resync = false;
      const others = [...this.players.values()].filter((q) => q.ready && q.id !== p.id).map((q) => ({ ...pub(q), ghost: q.ghost || 0, cam: q.cam, ride: q.ride, rk: q.rk }));
      client.send("init", { held: [...this.held], id: p.id, tok: p.tok, me: pub(p), re: re ? 1 : 0, room: this.roomName, players: others, booth: this.roomName === "plaza" ? boothPhotos : undefined, rank: this.roomName === "hill" ? this.top() : undefined, snow: this.roomName === "hill" ? this.allSnow(p) : undefined, chat: (chatCache[this.roomName] || []).filter((c) => Date.now() - c[2] < CHAT_SHOW_MS), now: Date.now() });
      if (first) this.broadcast("join", pub(p), { except: client }); // 재접속은 다른 사람에게 다시 알리지 않아요
      if (re && p.rolling) p.dirtyBall = true; // 굴리던 눈덩이 크기를 다시 보내요
    });

    // 연결 상태 확인용: 화면이 주기적으로 ping을 보내면 바로 pong으로 답해요 (끊긴 연결을 빨리 알아채요)
    this.onMessage("sbpw", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || (p.n !== BOOTH_REMOVER && p.n !== HD_NAME) || !m) return;
      const now = Date.now();
      if (now < pwLockUntil) { client.send("sbpw", { ok: false, locked: true }); return; }
      p.sbOk = String(m.pw) === (p.n === HD_NAME ? HD_PW : SBICOM_PW);
      if (p.sbOk) pwFails = 0;
      else if (++pwFails >= 10) { pwFails = 0; pwLockUntil = now + 600000; }
      client.send("sbpw", { ok: p.sbOk });
    });

    this.onMessage("ping", (client, t) => { client.send("pong", typeof t === "number" ? t : 0); });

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
        if (uid === ADMIN_UID) client.send("admin", true);
        this.board.delete(p.id);
        if (this.roomName === "hill") {
          if (!recs.has(uid)) { // 상위 200명 밖의 기록은 따로 불러와요
            const q = await db.from("snow_records").select("name,dist").eq("uid", uid).maybeSingle();
            if (q.data) recs.set(uid, { name: q.data.name, dist: q.data.dist, dirty: false });
          }
          // (기록은 최고 기록으로만 남아요. 눈덩이는 내려놓을 수 있게 되어서 접속할 때마다 작게 새로 시작해요)
          client.send("balls", [p.i, Math.round(ballR(p.dist) * 100)]);
          client.send("snowall", this.allSnow(p)); // 로그인 확인 후에야 "내 눈사람"이 정해져요
          if (p.rolling) { p.dirtyBall = true; this.note(p); }
        }
      } catch (e) { console.error("로그인 확인 실패:", e.message || e); }
    });

    // 자유시점 촬영 중인 사람: 0 = 보통, 1 = 투명, 2 = 카메라 모양 (c: [x, y, z, yaw, pitch])
    this.onMessage("ghost", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || !m) return;
      const mode = m.m === 1 || m.m === 2 ? m.m : 0;
      const cam = mode === 2 && Array.isArray(m.c) && m.c.length === 5 && m.c.every(Number.isFinite)
        ? m.c.map((v) => Math.max(-500, Math.min(500, v))) : undefined;
      const now = Date.now(), changed = (p.ghost || 0) !== mode;
      if (!changed && (String(p.cam) === String(cam) || now - (p.camAt || 0) < 80)) return;
      p.ghost = mode; p.cam = cam; p.camAt = now;
      this.broadcast("ghost", { i: p.i, m: mode, c: cam }, { except: client });
    });
    this.onMessage("move", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || !m) return;
      const now = Date.now(); // 초당 30회 넘는 이동 메시지는 무시
      if (now - p.mt > 1000) { p.mt = now; p.mc = 0; }
      if (++p.mc > 30) return;
      let { x, z, r } = m;
      if (![x, z, r].every(Number.isFinite)) return;
      const y = Number.isFinite(m.y) ? Math.max(0, Math.min(this.roomName.startsWith("house") ? 30 : 4, m.y)) : 0; // 점프 높이 (다른 사람 화면에도 보이게 같이 전달)
      const d = Math.hypot(x, z);
      const max = this.roomName === "hill" ? HILL_LIMIT : LIMIT;
      if (d > max) { x = (x / d) * max; z = (z / d) * max; }
      if (p.rolling) { // 눈덩이는 "굴린 거리"만큼 커져요 (한 번에 너무 멀리 간 이동은 계산하지 않아요)
        const dd = Math.hypot(x - p.x, z - p.z);
        if (dd < 4) { p.dist += dd / 2; p.dirtyBall = true; } // 이동속도가 2배라서 거리는 절반만 반영 (커지는 속도는 전과 동일)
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
      const cc = chatCache[this.roomName]; cc.push([p.n, t, ts]); while (cc.length && (cc.length > CHAT_KEEP || ts - cc[0][2] >= CHAT_SHOW_MS)) cc.shift(); // 30초 지난 건 메모리에서도 비워요 (DB는 chatBuf로 따로 저장)
      chatBuf.push({ room: this.roomName, uid: p.uid || null, name: p.n, body: t }); if (chatBuf.length > 500) chatBuf.shift();
    });

    // 언덕: 눈덩이 굴리기 켜기/끄기
    this.onMessage("roll", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "hill") return;
      const on = !!(m && m.on);
      if (on && p.holding) return; // 눈사람을 들고 있을 때는 눈을 굴릴 수 없어요
      if (on && !p.rolling) p.dist = 0; // 새 눈덩이는 작게 시작
      if (!on && p.rolling) this.note(p); // 취소해도 최고 기록은 남겨요
      p.rolling = on;
      p.dirtyBall = true;
      this.broadcast("roll", { i: p.i, on: p.rolling, b: p.rolling ? +ballR(p.dist).toFixed(2) : 0 });
      if (p.rolling) this.note(p);
    });

    // 언덕: 눈덩이 내려놓기 → 그 자리에 놓이고, 내 눈사람 근처라면 위로 쌓여요
    this.onMessage("drop", (client) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "hill" || !p.rolling) return;
      const now = Date.now();
      if (now - (p.lastDrop || 0) < 400) return;
      p.lastDrop = now;
      this.note(p); // 마지막 크기까지 기록
      const R = +ballR(p.dist).toFixed(2), key = this.keyOf(p);
      // 굴리던 눈덩이가 있던 자리(캐릭터 앞)
      let dx = p.x + Math.sin(p.r) * (R + 0.8), dz = p.z + Math.cos(p.r) * (R + 0.8);
      const lim = Math.max(0, HILL_LIMIT - R), dd = Math.hypot(dx, dz); // 땅 밖으로 나가지 않게
      if (dd > lim && dd > 0) { dx *= lim / dd; dz *= lim / dd; }
      // 가까이 있는 "내" 눈사람에 쌓기
      let tgt = null, best = Infinity;
      snowmen.forEach((s) => {
        if (s.owner !== key || s.b.length >= STACK_MAX || this.held.has(s.id)) return; // 누가 들고 있는 눈사람에는 쌓지 않아요
        const d = Math.hypot(dx - s.x, dz - s.z);
        if (d < s.b[0] + R + 2 && d < best) { best = d; tgt = s; }
      });
      p.rolling = false; p.dist = 0; p.dirtyBall = false;
      this.broadcast("roll", { i: p.i, on: false, b: 0 });
      client.send("balls", [p.i, Math.round(ballR(0) * 100)]);
      if (tgt) {
        tgt.b.push(R); tgt.b.sort((a, b) => b - a); tgt.dirty = true; // 작은 것이 위로 가도록 큰 순서로 정렬
        this.sendSnow("snow", tgt);
      } else {
        const id = now.toString(36) + Math.random().toString(36).slice(2, 6);
        const s = { id, owner: key, oname: p.n, x: dx, z: dz, a: p.r + Math.PI, b: [R], name: "", k: defDeco(), t: now, dirty: true }; // 얼굴은 내려놓은 사람 쪽을 봐요
        snowmen.set(id, s);
        this.sendSnow("snow", s);
        if (snowmen.size > SNOW_MAX) { // 너무 많으면 가장 오래된 것부터 치워요
          let old = null; snowmen.forEach((q) => { if (q.id !== id && (!old || q.t < old.t)) old = q; });
          if (old) { snowmen.delete(old.id); snowGone.add(old.id); this.broadcast("snowdel", { id: old.id }); }
        }
      }
    });
    // 눈사람 이름 짓기 (주인만, 눈덩이 2개 이상일 때)
    this.onMessage("snowname", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "hill" || !m) return;
      const s = snowmen.get(String(m.id));
      if (!s || s.owner !== this.keyOf(p) || s.b.length < 2) return;
      s.name = String(m.n || "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, SNOW_NAME_MAX);
      s.dirty = true;
      this.sendSnow("snow", s);
    });
    // 눈사람 꾸미기 (주인만, 눈덩이 2개 이상일 때): 색·모자·목도리·단추·팔·안경
    this.onMessage("snowdeco", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "hill" || !m) return;
      const s = snowmen.get(String(m.id));
      if (!s || s.owner !== this.keyOf(p) || s.b.length < 2) return;
      s.k = cleanDeco(m.k); s.dirty = true;
      if (Number.isFinite(m.a)) s.a = Math.atan2(Math.sin(m.a), Math.cos(m.a)); // 좌우로 돌린 방향
      this.sendSnow("snow", s);
    });
    // 내 눈사람 치우기
    // 불 초능력 소품: 로그인 확인된 관리자 계정과 닉네임 '스비컴'만 들 수 있어요
    this.onMessage("fire", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || (p.uid !== ADMIN_UID && !canUseFire(p))) return;
      p.fire = !!(m && m.on);
      this.broadcast("fire", { i: p.i, on: p.fire }, { except: client });
    });
    // 녹인 눈사람 목록 보기 · 골라서 복구 (관리자 계정·'스비컴'만)
    this.onMessage("snowtrash", (client) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "hill" || (p.uid !== ADMIN_UID && !canUseFire(p))) return;
      client.send("snowtrash", snowTrash.map((s) => ({ id: s.id, n: s.name || (s.oname || "누군가") + "의 눈사람", size: Math.round(snowSum(s) * 100) })).reverse());
    });
    this.onMessage("snowundo", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "hill" || (p.uid !== ADMIN_UID && !canUseFire(p))) return;
      if (snowmen.size >= SNOW_MAX) return client.send("snowundone", { msg: "눈사람이 가득 차서 복구할 수 없어요" });
      const i = snowTrash.findIndex((t) => t.id === String(m && m.id));
      const s = i < 0 ? null : snowTrash.splice(i, 1)[0];
      if (!s) return client.send("snowundone", { msg: "이미 복구됐거나 보관함에 없어요" });
      s.dirty = true; snowGone.delete(s.id); snowmen.set(s.id, s);
      this.sendSnow("snow", s);
      if (db) db.from("snowmen_trash").delete().eq("id", s.id).then((r) => { if (r.error) console.warn("보관함 정리 실패:", r.error.message); });
      client.send("snowundone", { msg: "☃️ 눈사람을 복구했어요" });
    });
    this.onMessage("snowrm", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "hill" || !m) return;
      const s = snowmen.get(String(m.id));
      if (!s || this.held.has(s.id) || (s.owner !== this.keyOf(p) && !(p.fire && (p.uid === ADMIN_UID || canUseFire(p))))) return; // 주인, 또는 불 초능력 상태의 관리자 계정·'스비컴'
      if (p.fire && (p.uid === ADMIN_UID || canUseFire(p))) trashSnow(s); // 불로 녹인 건 보관해 둬요
      snowmen.delete(s.id); snowGone.add(s.id);
      this.broadcast("snowdel", { id: s.id });
    });

    // 눈사람 옮기기: 비밀번호를 확인한 '스비컴'만. 누구의 눈사람이든 들어서 원하는 곳에 놓을 수 있어요
    this.onMessage("snowgrab", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "hill" || !isSbicom(p) || p.holding || p.rolling || !m) return;
      const id = String(m.id);
      if (!snowmen.has(id) || this.held.has(id)) return;
      p.holding = id; this.held.set(id, p.i);
      this.broadcast("snowheld", { id, i: p.i });
    });
    // cancel이면 원래 자리에 두고, 아니면 서버가 알고 있는 내 위치 앞에 내려놓아요
    this.onMessage("snowplace", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || !p.holding) return;
      const s = snowmen.get(p.holding);
      if (s && !(m && m.cancel) && isSbicom(p)) {
        const R = s.b[0];
        let x = p.x + Math.sin(p.r) * (R + 0.8), z = p.z + Math.cos(p.r) * (R + 0.8);
        const lim = Math.max(0, HILL_LIMIT - R), d = Math.hypot(x, z);
        if (d > lim && d > 0) { x *= lim / d; z *= lim / d; }
        s.x = x; s.z = z; s.a = p.r + Math.PI; s.dirty = true;
        this.sendSnow("snow", s);
      }
      this.releaseSnow(p);
    });

    // 네컷 부스: 부스 안에 있는 사람(최대 20명)이 함께 촬영하고, 시작한 사람이 사진을 올려요
    this.onMessage("boothgo", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "plaza" || !inBooth(p)) return;
      const now = Date.now();
      if (now < (this.boothUntil || 0)) { client.send("boothno", "촬영 중이에요. 잠시만 기다려 주세요"); return; }
      this.boothUntil = now + 18000;
      const ids = [p.i];
      this.players.forEach((q) => { if (q !== p && q.ready && !q.hold && !q.ghost && inBooth(q) && ids.length < BOOTH_MAX) ids.push(q.i); });
      this.boothBy = { id: p.id, until: now + 240000 }; // 제목 입력 시간까지 넉넉히
      const color = m && /^#[0-9a-f]{6}$/i.test(String(m.color)) ? String(m.color) : "#3f4fa8";
      const floor = m && /^#[0-9a-f]{6}$/i.test(String(m.floor)) ? String(m.floor) : "#b3202a";   // 부스 바닥색
      const names = {};
      this.players.forEach((q) => { if (ids.includes(q.i)) names[q.i] = q.n; }); // 사진 속 네임택
      this.broadcast("booth", { ids, by: p.i, color, floor, names, hanja: !!(m && m.hanja) });
    });
    this.onMessage("boothpic", async (client, m) => {
      const p = this.players.get(client.sessionId), b = this.boothBy;
      if (!p || !p.uid || !b || b.id !== p.id || Date.now() > b.until || !m || typeof m.path !== "string") return;
      if (m.path.length > 120 || !m.path.startsWith(p.uid + "/") || !/^[0-9a-f-]+\/[0-9a-z-]+\.jpg$/i.test(m.path)) return;
      this.boothBy = null;
      if (boothPhotos.includes(m.path)) return;
      boothPhotos.unshift(m.path);
      this.broadcast("boothadd", m.path);
      if (!db) return;
      try { const r = await db.from("booth_photos").insert({ path: m.path }); if (r.error) throw r.error; }
      catch (e) { console.error("네컷 사진 저장 실패:", e.message || e); }
    });

    // 네컷 사진 내리기: 닉네임이 '스비컴'인 사람만. 벽 목록에서만 빼고 저장소의 사진 파일은 남겨요
    this.onMessage("boothdel", async (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "plaza" || !isSbicom(p) || !m || typeof m.path !== "string") return;
      if (!boothPhotos.includes(m.path)) return;
      if (db) {
        try { const r = await db.from("booth_photos").delete().eq("path", m.path); if (r.error) throw r.error; }
        catch (e) { console.error("네컷 사진 내리기 실패:", e.message || e); client.send("boothno", "사진을 내리지 못했어요. 잠시 후 다시 해 주세요"); return; }
      }
      boothPhotos = boothPhotos.filter((x) => x !== m.path);
      this.broadcast("boothdel", m.path);
    });

    // 따라가기·업히기: 누가 누구에게 붙었는지 알려 줘서 각 화면에서 딱 붙여 그려요 (t: 상대 번호, -1: 그만 / k: 1 따라가기, 2 업히기)
    this.onMessage("ride", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || !m || !Number.isInteger(m.t)) return;
      const t = m.t >= 0 && m.t !== p.i && isSbicom(p) ? m.t : -1;
      const k = m.k === 2 ? 2 : 1;
      if ((p.ride ?? -1) === t && p.rk === k) return;
      p.ride = t; p.rk = k;
      this.broadcast("ride", { i: p.i, t, k }, { except: client });
    });

    // 방 이동 알림: 나를 따라오거나 업힌 사람이 같은 방으로 올 수 있게 해요
    this.onMessage("moved", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || !m || !/^[a-z0-9]{1,16}$/i.test(String(m.to))) return;
      this.broadcast("moved", { i: p.i, to: String(m.to) }, { except: client });
    });

    // 공지: 비밀번호를 확인한 '스비컴'만. 모든 방(집 안 포함)에 보내요
    this.onMessage("notice", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || !isSbicom(p) || !m) return;
      const t = String(m.t || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, 80);
      if (!t || Date.now() - (p.lastNotice || 0) < 3000) return;
      p.lastNotice = Date.now();
      liveRooms.forEach((r) => r.broadcast("notice", { t }));
    });

    // 카페 의자·만연 마을 벤치: 앉기 / 일어나기 (한 자리에는 한 명만)
    this.onMessage("sit", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || (this.roomName !== "cafe" && this.roomName !== "post") || !m) return;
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

    // 카페 음료: 들기 / 치우기 (앉았는지는 'sit'으로 이미 알려져요)
    this.onMessage("drink", (client, m) => {
      const p = this.players.get(client.sessionId);
      if (!p || !p.ready || this.roomName !== "cafe") return;
      const now = Date.now();
      if (now - p.dt > 2000) { p.dt = now; p.dc = 0; }
      if (++p.dc > 10) return;
      p.drink = cleanDrink(m, p);
      if (!p.drink && p.cocoaId) { cocoas.delete(p.cocoaId); p.cocoaId = ""; }
      this.broadcast("drink", { i: p.i, d: p.drink }, { except: client });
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
      if (this.roomName !== "hill") return;
      const list = this.top(), sig = JSON.stringify(list);
      if (sig !== this.rankSig) { this.rankSig = sig; this.broadcast("rank", list); }
    }, 2000);
  }

  onJoin(client, options) {
    let name = String((options && options.name) || "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 12);
    if (!name) name = "손님" + Math.floor(Math.random() * 900 + 100);
    const sp = spawn(this.roomName);
    const cid = String((options && options.cid) || "").slice(0, 40);
    if (cid) this.players.forEach((q) => { if (q.cid === cid && q.hold) q.hold.reject(false); }); // 새로고침 전의 내 캐릭터(분신)를 바로 치워요
    const tok = crypto.randomBytes(16).toString("hex");
    this.players.set(client.sessionId, {
      cid, tok, room: this.roomName, drink: null, cocoaId: "", cocoaAt: 0, dt: 0, dc: 0,
      id: client.sessionId,
      i: this.nextIdx++,
      x: sp.x, z: sp.z, y: 0,
      r: 0, n: name, l: cleanLook(options && options.look),
      ready: false, dirty: false, last: 0, lastLook: 0, mt: 0, mc: 0,
      sit: -1, rolling: false, dist: 0, dirtyBall: false, uid: null, authed: false,
    });
    tokens.set(tok, this.players.get(client.sessionId));
    counts[this.roomName]++;
  }

  async onLeave(client, consented) {
    const p = this.players.get(client.sessionId);
    this.releaseSnow(p); // 나가거나 끊기면 들고 있던 눈사람은 원래 자리로
    // 일부러 나간 게 아니라 네트워크가 끊긴 거라면, 잠시 자리를 비워 두고 돌아오길 기다려요
    if (p && p.ready && !consented && !shuttingDown) {
      p.dirty = false;
      try {
        const hold = this.allowReconnection(client, RECONNECT_SEC);
        p.hold = hold;
        await hold;
        p.hold = null;
        p.resync = true; // 돌아오면 'ready'를 다시 받아 전체 상태를 새로 보내요
        return;
      } catch (e) { p.hold = null; /* 시간 안에 못 돌아왔거나, 같은 탭이 새로 들어왔어요 → 아래에서 정리 */ }
    }
    if (p) this.board.delete(p.id); // 나간 손님의 임시 기록이 랭킹에 남지 않게
    this.players.delete(client.sessionId);
    if (p) { tokens.delete(p.tok); cocoas.delete(p.cocoaId); }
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
let compression = null;
try { compression = require("compression"); } catch (e) { console.warn("compression이 없어서 압축 없이 보내요 (npm install 하면 로딩이 빨라져요)"); }
if (compression) app.use(compression());
app.use(express.static(path.join(__dirname, "public"), {
  maxAge: "7d", // 모델·이미지는 오래 캐시
  setHeaders: (res, p) => { if (p.endsWith(".html")) res.setHeader("Cache-Control", "no-cache"); }, // 화면 코드는 항상 최신으로
}));
app.get("/api/rooms", (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  // 만연 마을 인원수에는 마을 속 집 안에 있는 사람도 더해요 (full은 마을 방 자체의 정원 기준)
  const inHouses = HOUSES.reduce((sum, h) => sum + counts[h.id], 0);
  res.json(ROOMS.map((r) => ({ id: r.id, name: r.name, count: counts[r.id] + (r.id === "post" ? inHouses : 0), max: MAX, full: counts[r.id] >= MAX })));
});

app.post("/api/cocoa",
  (req, res, next) => { // 큰 본문을 읽기 전에 카페에 있는 사람인지 먼저 확인해요
    const p = tokens.get(String(req.get("x-drink-token") || ""));
    if (!p || p.room !== "cafe") return res.sendStatus(403);
    if (Date.now() - p.cocoaAt < 3000) return res.sendStatus(429);
    p.cocoaAt = Date.now(); req.player = p; next();
  },
  express.json({ limit: COCOA_MAX }),
  (req, res) => {
    const p = req.player, json = cleanCocoa(req.body);
    if (!json || tokens.get(p.tok) !== p) return res.sendStatus(400);
    cocoas.delete(p.cocoaId);
    p.cocoaId = crypto.randomBytes(12).toString("hex");
    cocoas.set(p.cocoaId, json);
    res.json({ id: p.cocoaId });
  });
app.get("/api/cocoa/:id", (req, res) => {
  const json = cocoas.get(req.params.id);
  if (!json) return res.sendStatus(404);
  res.type("json").send(json);
});

const server = http.createServer(app);
// pingInterval/pingMaxRetries: 5초마다 확인하고 4번 연속 응답이 없을 때(약 20초) 끊어요 (기본값 3초×2회는 불안정한 와이파이·모바일에서 너무 빨리 끊었어요)
// gracefullyShutdown:false → 종료 처리는 아래 shutdown()이 맡아요 (저장을 끝낸 뒤 종료)
const gameServer = new Server({ transport: new WebSocketTransport({ server, maxPayload: 4096, pingInterval: 5000, pingMaxRetries: 4 }), gracefullyShutdown: false });
let shuttingDown = false;
server.keepAliveTimeout = 65000; // 프록시(Render/Heroku/Nginx 등)보다 길게: 재접속 요청이 가끔 실패하는 걸 막아요
server.headersTimeout = 66000;
ALL_ROOMS.forEach((r) => gameServer.define(r.id, GameRoom));

process.on("unhandledRejection", (e) => console.error("처리되지 않은 오류:", e));
process.on("uncaughtException", (e) => console.error("예상치 못한 오류:", e));

const PORT = process.env.PORT || 2567;
const guard = (fn) => { let busy = false; return async () => { if (busy) return; busy = true; try { await fn(); } finally { busy = false; } }; }; // 이전 저장이 끝나기 전엔 다시 시작하지 않아요
gameServer.listen(PORT).then(async () => {
  try {
    for (const r of ALL_ROOMS) await matchMaker.createRoom(r.id, {});
    console.log("방 " + ALL_ROOMS.length + "개 생성 완료 (일반 " + ROOMS.length + " + 집 " + HOUSES.length + ")");
  } catch (e) {
    console.error("방 생성 실패:", e);
  }
  console.log("서버 실행 중: http://localhost:" + PORT);
  setInterval(guard(flushRecs), 10000);
  setInterval(guard(flushSnow), 10000);
  setInterval(guard(flushChat), 5000);
  // 저장소 불러오기는 접속을 막지 않게 뒤에서 해요 (Supabase가 느려도 방은 바로 열려요)
  loadBooth();
  loadPersisted().then(loadSnow).then(loadTrash).catch((e) => console.error("저장소 불러오기 실패:", e));
});

// 서버가 꺼지기 직전(재배포 등)에 아직 저장 안 된 기록을 마저 저장해요
let closing = false;
async function shutdown() {
  if (closing) return; closing = true; shuttingDown = true;
  console.log("종료 준비: 저장 중...");
  await Promise.race([Promise.all([flushRecs(), flushChat(), flushSnow()]), new Promise((r) => setTimeout(r, 4000))]);
  process.exit(0);
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
