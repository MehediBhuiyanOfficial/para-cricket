import { t as e } from "./peer-C56cfVkN.js";
import {
  $ as t,
  A as n,
  B as r,
  C as i,
  D as a,
  E as o,
  F as s,
  G as c,
  H as l,
  I as u,
  J as d,
  K as f,
  L as p,
  M as m,
  N as h,
  O as g,
  P as ee,
  Q as _,
  R as v,
  S as te,
  T as ne,
  U as re,
  V as ie,
  W as ae,
  X as oe,
  Y as se,
  Z as ce,
  _ as le,
  a as ue,
  b as de,
  c as fe,
  d as pe,
  et as me,
  f as he,
  g as ge,
  h as _e,
  i as et,
  j as tt,
  k as nt,
  l as rt,
  m as it,
  n as at,
  nt as ot,
  o as st,
  p as y,
  q as ct,
  r as lt,
  s as ut,
  t as dt,
  tt as b,
  u as ft,
  v as pt,
  w as mt,
  x,
  y as ht,
  z as gt,
} from "./three-BJ6mJbQQ.js";
(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) t(e);
  new MutationObserver((e) => {
    for (let n of e)
      if (n.type === `childList`)
        for (let e of n.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && t(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    var t;
    if (e.ep) return;
    e.ep = !0;
    let n =
      ((t = {}),
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t);
    fetch(e.href, n);
  }
})();
var BUILD_STAMP = `build ২০২৭-০১-০২-para-rules-rebuild`;
var _t = `para-cricket:`, _tOld = `bedbeton:`,
  S = {
    get(e) {
      try {
        let v = localStorage.getItem(_t + e);
        if (v === null) {
          v = localStorage.getItem(_tOld + e);
          if (v !== null) localStorage.setItem(_t + e, v);
        }
        return v;
      } catch {
        return null;
      }
    },
    set(e, t) {
      try {
        localStorage.setItem(_t + e, t);
      } catch {}
    },
    remove(e) {
      try {
        localStorage.removeItem(_t + e);
      } catch {}
    },
  },

careerLoad=()=>{try{return JSON.parse(S.get(`career`)||`{}`)}catch{return{}}},
careerText=(c)=>c&&c.played?`জয় ${O(c.wins||0)} · হার ${O(c.losses||0)} · টানা জয় ${O(c.streak||0)} · সবচেয়ে লম্বা ইনিংস ${O(c.bestRally||0)} বল`:`এখনো কোনো ম্যাচ খেলো নাই — প্রথম জয়টা তোলো!`,
careerSave=(win,rally)=>{let c=careerLoad();c.played=(c.played||0)+1;win?(c.wins=(c.wins||0)+1,c.streak=(c.streak||0)+1,c.bestStreak=Math.max(c.bestStreak||0,c.streak)):(c.losses=(c.losses||0)+1,c.streak=0);c.bestRally=Math.max(c.bestRally||0,rally||0);S.set(`career`,JSON.stringify(c));return c},
  C = (e, t, n) => Math.max(t, Math.min(n, e)),
  w = (e, t, n) => e + (t - e) * n,
  en = (e) => {
    let t = C(e, 0, 1);
    return t * t * (3 - 2 * t);
  },
  T = (e, t) => 1 - Math.exp(-e * t),
  E = (e, t) => e + Math.random() * (t - e),
  D = (e) => e[(Math.random() * e.length) | 0],
  tn = () =>
    (Math.random() + Math.random() + Math.random() + Math.random() - 2) * 1.7,
  nn = class {
    ctx = null;
    out;
    on = S.get(`mute`) !== `1`;
    noise;
    silent = null;
    where = `village`;
    beds = new Map();
    motor = null;
    ready = [];
    onReady(e) {
      this.ctx ? e() : this.ready.push(e);
    }
    unlock() {
      if (this.ctx) {
        this.ctx.state !== `running` && this.ctx.resume();
        return;
      }
      let e = (this.ctx = new AudioContext());
      ((this.out = e.createGain()), (this.out.gain.value = +!!this.on));
      let t = e.createDynamicsCompressor();
      ((t.threshold.value = -14),
        (t.ratio.value = 5),
        (t.attack.value = 0.003),
        (t.release.value = 0.14),
        this.out.connect(t).connect(e.destination),
        e.resume());
      let n = e.sampleRate * 1.5;
      this.noise = e.createBuffer(1, n, e.sampleRate);
      let r = this.noise.getChannelData(0);
      for (let e = 0; e < n; e++) r[e] = Math.random() * 2 - 1;
      (this.session(`playback`),
        this.crickets(),
        this.lane(),
        this.place(this.where),
        this.ready.splice(0).forEach((e) => e()));
    }
    toggle() {
      return (
        (this.on = !this.on),
        S.set(`mute`, this.on ? `0` : `1`),
        this.ctx &&
          this.out.gain.setTargetAtTime(+!!this.on, this.ctx.currentTime, 0.02),
        this.on
      );
    }
    session(e) {
      let t = navigator.audioSession;
      if (t)
        try {
          t.type = e;
          return;
        } catch {}
      if (this.silent || !/iPhone|iPad/.test(navigator.userAgent)) return;
      let n = new Uint8Array(844),
        r = new DataView(n.buffer),
        i = (e, t) => [...t].forEach((t, r) => (n[e + r] = t.charCodeAt(0)));
      (i(0, `RIFF`),
        r.setUint32(4, 836, !0),
        i(8, `WAVEfmt `),
        r.setUint32(16, 16, !0),
        r.setUint16(20, 1, !0),
        r.setUint16(22, 1, !0),
        r.setUint32(24, 8e3, !0),
        r.setUint32(28, 8e3, !0),
        r.setUint16(32, 1, !0),
        r.setUint16(34, 8, !0),
        i(36, `data`),
        r.setUint32(40, 800, !0),
        n.fill(128, 44),
        (this.silent = new Audio(
          URL.createObjectURL(new Blob([n], { type: `audio/wav` })),
        )),
        (this.silent.loop = !0),
        this.silent.play().catch(() => (this.silent = null)));
    }
    burst(e, t, n, r, i, a = 0) {
      let o = this.ctx;
      if (!o) return;
      let s = o.currentTime + a,
        c = o.createBufferSource(),
        l = o.createBiquadFilter(),
        u = o.createGain();
      ((c.buffer = this.noise),
        (c.loop = !0),
        (l.type = `bandpass`),
        l.frequency.setValueAtTime(e, s),
        i && l.frequency.exponentialRampToValueAtTime(i, s + n),
        (l.Q.value = t),
        u.gain.setValueAtTime(r, s),
        u.gain.exponentialRampToValueAtTime(8e-4, s + n),
        c.connect(l).connect(u).connect(this.out),
        c.start(s, Math.random()),
        c.stop(s + n));
    }
    tone(e, t, n, r, i = `sine`, a = 0) {
      let o = this.ctx;
      if (!o) return;
      let s = o.currentTime + a,
        c = o.createOscillator(),
        l = o.createGain();
      ((c.type = i),
        c.frequency.setValueAtTime(e, s),
        c.frequency.exponentialRampToValueAtTime(t, s + n),
        l.gain.setValueAtTime(1e-4, s),
        l.gain.linearRampToValueAtTime(r, s + 0.008),
        l.gain.exponentialRampToValueAtTime(8e-4, s + n),
        c.connect(l).connect(this.out),
        c.start(s),
        c.stop(s + n + 0.02));
    }
    hit(e) {
      // Para cricket: wooden bat thock on tape ball (synth, no assets).
      if (e === `slog`) {
        (this.burst(900, 0.9, 0.14, 1.15, 240),
          this.burst(2400, 1.6, 0.05, 0.5),
          this.tone(210, 62, 0.24, 0.85, `triangle`));
        return;
      }
      let t = e === `drop` ? 0.3 : e === `drive` ? 0.7 : 0.6;
      (this.burst(1100, 1.1, 0.09, t, 380),
        this.tone(340, 130, 0.11, t * 0.65, `triangle`));
    }
    bounce() {
      // Tape-tennis ball bouncing on packed earth / pitch.
      (this.burst(520, 0.9, 0.08, 0.42, 180),
        this.tone(190, 85, 0.1, 0.34, `sine`));
    }
    wicket() {
      // Stumps rattling: short wooden clatter + bail tick.
      [0, 0.045, 0.1, 0.17].forEach((e, t) => {
        (this.burst(1500 - t * 180, 2.2, 0.05, 0.5 / (t + 1), void 0, e),
          this.tone(880 - t * 130, 620 - t * 90, 0.09, 0.28 / (t + 1), `square`, e));
      });
    }
    crowd(e = 1) {
      // Crowd cheer swell for 4/6/wicket: noise bed + claps + a whistle.
      let o = this.ctx;
      if (!o) return;
      let s = o.currentTime,
        c = o.createBufferSource(),
        l = o.createBiquadFilter(),
        u = o.createGain();
      ((c.buffer = this.noise),
        (c.loop = !0),
        (l.type = `bandpass`),
        l.frequency.setValueAtTime(650, s),
        l.frequency.exponentialRampToValueAtTime(1150, s + 0.35),
        l.frequency.exponentialRampToValueAtTime(700, s + 1.5),
        (l.Q.value = 0.55),
        u.gain.setValueAtTime(1e-4, s),
        u.gain.exponentialRampToValueAtTime(0.34 * e, s + 0.28),
        u.gain.exponentialRampToValueAtTime(8e-4, s + 1.6),
        c.connect(l).connect(u).connect(this.out),
        c.start(s, Math.random()),
        c.stop(s + 1.65),
        this.claps(1.15 * e),
        this.tone(2350, 2650, 0.32, 0.045 * e, `sine`, 0.12));
    }
    whistle() {
      (this.tone(2200, 2250, 0.16, 0.07, `sine`),
        this.tone(2200, 2250, 0.22, 0.07, `sine`, 0.22));
    }
    perfect() {
      (this.burst(3100, 2.5, 0.05, 0.5),
        this.tone(1250, 700, 0.06, 0.2, `triangle`));
    }
    swish(e = 1) {
      this.burst(900, 1, 0.16, 0.16 * e, 2600);
    }
    thud() {
      (this.burst(260, 0.8, 0.09, 0.35), this.tone(170, 90, 0.08, 0.25));
    }
    footstep(e) {
      (this.burst(E(170, 260), 0.9, 0.07, 0.16 * e),
        this.burst(E(1800, 2600), 1.5, 0.035, 0.03 * e));
    }
    tinRoof() {
      [0, 0.13, 0.22, 0.28].forEach((e, t) => {
        (this.tone(1900 + t * 160, 1500, 0.3, 0.2 / (t + 1), `square`, e),
          this.tone(830, 760, 0.4, 0.22 / (t + 1), `triangle`, e));
      });
    }
    claps(e = 1) {
      for (let t = 0; t < 16; t++) {
        let t = 0.06 + Math.random() ** 1.3 * 0.95;
        (this.burst(E(950, 1500), 1.1, 0.05, E(0.08, 0.2) * e, void 0, t),
          this.burst(E(2200, 3e3), 1.4, 0.025, 0.05 * e, void 0, t));
      }
    }
    powerCut() {
      (this.tone(240, 45, 0.7, 0.3, `triangle`),
        this.burst(2600, 0.8, 0.06, 0.4));
    }
    powerBack() {
      (this.burst(2600, 0.8, 0.06, 0.35),
        this.tone(100, 104, 0.5, 0.1, `triangle`),
        this.claps(1.2));
    }
    sandalFly() {
      this.burst(500, 1, 0.5, 0.3, 1500);
    }
    sandalSlap() {
      this.burst(900, 0.8, 0.14, 0.9);
    }
    crickets() {
      let e = this.ctx,
        t = e.createOscillator(),
        n = e.createGain(),
        r = e.createOscillator(),
        i = e.createGain(),
        a = e.createOscillator(),
        o = e.createGain(),
        s = e.createGain(),
        c = e.createGain();
      ((t.frequency.value = 4300),
        (r.frequency.value = 23),
        (i.gain.value = 0.5),
        (n.gain.value = 0.5),
        (a.frequency.value = 0.55),
        (o.gain.value = 0.5),
        (s.gain.value = 0.5),
        (c.gain.value = 0),
        this.beds.set(`village`, c),
        r.connect(i).connect(n.gain),
        a.connect(o).connect(s.gain),
        t.connect(n).connect(s).connect(c).connect(this.out),
        t.start(),
        r.start(),
        a.start());
    }
    lane() {
      let e = this.ctx,
        t = e.createBufferSource(),
        n = e.createBiquadFilter(),
        r = e.createGain();
      ((t.buffer = this.noise),
        (t.loop = !0),
        (n.type = `lowpass`),
        (n.frequency.value = 380),
        (r.gain.value = 0),
        t.connect(n).connect(r).connect(this.out),
        t.start(),
        this.beds.set(`city`, r));
      let i = () => {
        setTimeout(
          () => {
            (this.where === `city` &&
              !document.hidden &&
              (Math.random() < 0.55 ? this.horn() : this.bell()),
              i());
          },
          E(6e3, 17e3),
        );
      };
      i();
    }
    place(e) {
      if (((this.where = e), (e = e === `bali` || e === `pukur` ? `village` : e === `chhad` ? `city` : e), this.ctx))
        for (let [t, n] of this.beds)
          n.gain.setTargetAtTime(
            t === e ? (t === `city` ? 0.055 : 0.01) : 0,
            this.ctx.currentTime,
            0.5,
          );
    }
    horn() {
      let e = D([330, 392, 440]);
      for (let t = 0; t < (Math.random() < 0.5 ? 2 : 1); t++)
        (this.tone(e, e * 0.99, 0.28, 0.018, `sawtooth`, t * 0.36),
          this.tone(e * 1.25, e * 1.24, 0.28, 0.014, `sawtooth`, t * 0.36));
    }
    bell() {
      for (let e = 0; e < 4; e++)
        (this.tone(2350, 2330, 0.35, 0.02, `sine`, e * 0.13),
          this.tone(3760, 3740, 0.2, 0.01, `sine`, e * 0.13));
    }
    balcony() {
      (this.thud(),
        [0, 0.05, 0.17].forEach((e, t) =>
          this.tone(
            620 - t * 90,
            560 - t * 90,
            0.3,
            0.16 / (t + 1),
            `triangle`,
            e,
          ),
        ),
        this.burst(1500, 2, 0.12, 0.2, 700, 0.2));
    }
    generator(e) {
      let t = this.ctx;
      if ((this.motor?.stop(), (this.motor = null), !t || !e)) return;
      [0, 0.17, 0.32].forEach((e) => this.burst(150, 0.8, 0.13, 0.5, 90, e));
      let n = t.createGain(),
        r = t.createGain(),
        i = t.createOscillator(),
        a = t.createGain(),
        o = t.createBiquadFilter(),
        s = t.createBufferSource(),
        c = t.currentTime;
      (n.gain.setValueAtTime(1e-4, c + 0.3),
        n.gain.linearRampToValueAtTime(0.07, c + 0.9),
        (r.gain.value = 0.6),
        (a.gain.value = 0.4),
        (i.type = `square`),
        (i.frequency.value = 17),
        i.connect(a).connect(r.gain),
        (o.type = `lowpass`),
        (o.frequency.value = 850),
        (s.buffer = this.noise),
        (s.loop = !0));
      let l = [51, 102, 153].map((e, n) => {
        let r = t.createOscillator(),
          i = t.createGain();
        return (
          (r.type = `sawtooth`),
          (r.frequency.value = e),
          (i.gain.value = 0.5 / (n + 1)),
          r.connect(i).connect(o),
          r
        );
      });
      (s.connect(o).connect(r).connect(n).connect(this.out),
        [i, s, ...l].forEach((e) => e.start(c + 0.3)),
        (this.motor = {
          gain: n,
          stop: () => {
            let e = t.currentTime;
            (n.gain.cancelScheduledValues(e),
              n.gain.setTargetAtTime(1e-4, e, 0.18),
              [i, s, ...l].forEach((t) => t.stop(e + 1.2)));
          },
        }));
    }
  },
  rn = new URL(`voice-8Xrqs4db.mp3`, import.meta.url).href,
  an = new URL(`voice-D97LRse1.mp3`, import.meta.url).href,
  O = (e) => String(e).replace(/\d/g, (e) => `০১২৩৪৫৬৭৮৯`[Number(e)]),
  on = (e) =>
    e
      .replace(`{n}!`, ``)
      .replace(/[!?।,\s]+/g, ` `)
      .trim(),
  k = {
    ask: `পাড়ার ক্রিকেট`,
    no3d: `এই browser-এ ৩ডি চলে না। Chrome বা Safari দিয়া খোল।`,
    start: `ওই, বল মার!`,
    memes: [
      `লাইনে পড়ছে!`,
      `বল হয় নাই!`,
      `চোট্টামি করিস না!`,
      `আউট! আউট!`,
      `আমি রেডি ছিলাম না!`,
      `পাড়ার ক্রিকেট`,
      `এইটা কোনো ছক্কা হইলো?`,
      `হারলে চা তোর!`,
    ],
    slog: [`ছক্কা!!`, `ছক্কা!!`, `ছক্কা!!`, `চাপ!!`],
    whiff: [`হাওয়া!`, `বাতাস কাটলি?`, `বল কই, ব্যাট কই!`],
    timing: {
      perfect: `একদম!`,
      early: `আগে মারছস!`,
      late: `দেরি!`,
      lunge: `ডাইভ!`,
      far: `নাগাল পাইলি না!`,
    },
    chacha: {
      start: [
        `খেলা দেখমু, চা খামু।`,
        `আমগো আমলে কাঠের ব্যাট আছিলো!`,
        `শীত পড়ছে রে বাবা!`,
      ],
      slog: [`ওরে ছক্কা রে!`, `বল তো ফাইট্টা গেল!`, `এইটা আমার ভাতিজা!`],
      out: [`এত জোরে মারে ক্যান?`, `বাতাসে নিয়া গেছে!`, `আউট! আমি নিজে দেখছি।`],
      net: [`স্টাম্পে মারলে হইবো?`, `স্টাম্প কি তোর শত্রু?`],
      in: [`বল দেখস না? চশমা ল!`, `দৌড়া রে, দৌড়া!`, `দারুণ জায়গায় ফালাইছে!`],
      bowl: [`বোলিংই তো পারস না!`, `বল হয় নাই, ঠিকই কইছে।`],
      roof: [`বাঁশ আন! বল চালে!`, `ওই বলের দাম আশি ট্যাকা!`],
      long: [`কী খেলতাছে রে!`, `চা ঠান্ডা হইয়া গেল!`, `এই ওভার শেষ হইবো না?`],
      bowlSlog: [`বোলিংয়ে ছক্কা মারে না রে!`],
      dark: [`বিল দেয় নাই নাকি?`, `আগুনের কাছে আয় সবাই!`],
      over: [`কাইল আবার হইবো!`, `যা, ঘুমা এহন।`],
    },
    city: {
      watcher: {
        start: [
          `গেট কিন্তু ১২টায় বন্ধ!`,
          `মামা, আস্তে খেইলেন, বাড়িওয়ালা আছে!`,
          `আমি ডিউটিতে, তাও দেখমু।`,
        ],
        slog: [`ওরে ছক্কা রে!`, `গেট কাইপ্পা উঠছে!`, `মামা, কবজি তো লোহা!`],
        out: [
          `আউট! আমি গেট থেইকা দেখছি।`,
          `বল তো রোড ৭ পার হইছে!`,
          `এত জোরে মারে ক্যান?`,
        ],
        net: [`স্টাম্পে মারলে হইবো?`, `স্টাম্প কি ভাড়া দেয় নাই?`],
        in: [
          `বল দেখেন নাই মামা?`,
          `দৌড়ান মামা, দৌড়ান!`,
          `দারুণ জায়গায় ফালাইছে!`,
        ],
        bowl: [`বোলিংই তো পারেন না!`, `বল হয় নাই, ঠিকই কইছে।`],
        roof: [`আন্টির কাছে তিনটা জমছে!`, `ওই বলের দাম আশি ট্যাকা!`],
        long: [`কী খেলতাছে রে!`, `মামা, চা তো ঠান্ডা!`, `এই ওভার শেষ হইবো না?`],
        bowlSlog: [`বোলিংয়ে ছক্কা মারে না মামা!`],
        dark: [`খাড়ান, জেনারেটর ছাড়তাছি!`, `আবার লোডশেডিং!`],
        over: [`কাইল আবার হইবো!`, `যান, গেট লাগামু এহন।`],
      },
      roof: `বল আন্টির বারান্দায়!`,
      fetch: [`আন্টি, বলটা দেন!`, `আন্টি, এইবারই শেষ!`, `আন্টি, নতুন বল ছিল!`],
      aunty: [
        `আবার?! এইবার আর দিমু না!`,
        `তিনটা জমছে, একসাথে নিস!`,
        `কাইল পানি মারুম কইলাম!`,
      ],
      uncle: [
        `রাত কয়টা বাজে?!`,
        `এইটা কি খেলার জায়গা?`,
        `গাড়ির কাচ ভাঙলে খবর আছে!`,
        `আস্তে! আমার প্রেশার আছে!`,
        `কাইল তোগো আব্বারে কমু!`,
      ],
      sorry: [`সরি আঙ্কেল!`, `আঙ্কেল, এক ওভার খেলেন?`, `আঙ্কেল, আর দুই রান!`],
      generator: `জেনারেটর ছাড়ছে!`,
      ammu: [
        `{n}! উপরে আয়, ভাত দিছি!`,
        `{n}! কয়বার ডাকুম?`,
        `{n}! কাইল না তোর পরীক্ষা?`,
        `{n}! লিফট নাই, নামাইস না আমারে!`,
      ],
    },
    ammu: {
      call: [
        `{n}! ভাত খাইতে আয়!`,
        `{n}! কয়বার ডাকুম?`,
        `{n}! কাইল না তোর পরীক্ষা?`,
        `{n}! মাফলার পরছস?`,
      ],
      reply: [`আইতাছি আম্মু! আর এক রান!`, `এইটাই শেষ ওভার, আম্মু!`],
      answer: `আইতাছি আম্মু!`,
      ok: [`পাঁচ মিনিট, কইলাম!`, `ভাত ঠান্ডা হইলে গরম কইরা দিমু না!`],
      angry: [`খাড়া, স্যান্ডেলটা কই!`],
    },
    sandalHit: `ও মাগো!`,
    power: { off: `যাহ্! কারেন্ট গেল!`, on: `আইছে রে! কারেন্ট আইছে!` },
    result: {
      out: `আউট!!`,
      net: `বোল্ড!`,
      roof: `বল টিনের চালে!`,
      bowl: `বল হয় নাই!`,
      win: `রান!`,
      lose: `গেল রে!`,
      slogWin: `ছক্কায় শেষ!`,
      slogLose: `চাপ খাইলি!`,
    },
    over: {
      win: `জিতছি রে!`,
      lose: `হাইরা গেছস!`,
      winText: `আইজকার চা-সিঙাড়া হেরা খাওয়াইবো।`,
      loseText: `চা-সিঙাড়ার বিল তোর। কাইল প্রতিশোধ লইস।`,
    },
    card: {
      wrist: [`এই যে`, `কবজি!`],
      winner: `কবজিওয়ালা`,
      loser: `কবজি ঢিলা`,
      by: { village: `প্রচারে: এলাকাবাসী`, bali: `প্রচারে: বালির মাঠের পোলাপান`, pukur: `প্রচারে: পুকুর পাড়ের পোলাপান`, city: `প্রচারে: ১২ নম্বর গলি`, chhad: `প্রচারে: ছাদের পোলাপান` },
      stats: {
        slogs: `টা ছক্কা`,
        speed: `সবচেয়ে জোরে`,
        rally: `সবচেয়ে লম্বা ইনিংস`,
      },
      stamp: {
        zero: [`আন্ডা`, `খাওয়াইছি!`],
        close: [`অল্পের লাইগা`, `বাঁচছি!`],
        crush: [`ধুইয়া`, `দিছি!`],
        ammu: [`আম্মু ডাকছে,`, `তাও জিতছি!`],
        uncle: [`বাড়িওয়ালাও`, `চুপ!`],
        slog: [`ছক্কার`, `রাজা!`],
        usual: [`চা-সিঙাড়া`, `হেগো বিলে!`],
      },
    },
    botNames: [`বল্টু`, `মফিজ`, `কুদ্দুস`, `রাসেল ভাই`, `জসীম`, `টুকু`],
    bot: {
      leave: [`ছাইড়া দে, আউট!`],
      win: [`হে হে!`, `দেখছস?`],
      lose: [`ধুর!`, `ব্যাটটা ভালা না।`, `আলো চোখে লাগছে!`],
    },
    loading: [
      `মাঠ ঝাড়ু দিতেছি...`,
      `বাল্ব লাগাইতেছি...`,
      `পিচে ক্রিজ আঁকতেছি...`,
      `স্টাম্প বসাইতেছি...`,
      `চাচারে ডাকতেছি...`,
      `কুয়াশা নামতেছে...`,
    ],
  },
  sn = {
    village: { watcher: k.chacha, roof: k.result.roof, ammu: k.ammu.call },
    bali: { watcher: k.chacha, roof: k.result.roof, ammu: k.ammu.call },
    pukur: { watcher: k.chacha, roof: k.result.roof, ammu: k.ammu.call },
    city: k.city,
    chhad: { watcher: k.chacha, roof: k.result.roof, ammu: k.ammu.call },
  },
  cn = 22050,
  ln = 6,
  un = Object.assign({
    "../assets/voices/ওই বল মার.mp3": rn,
    "../assets/voices/কি খেলবি পাড়ার ক্রিকেট.mp3": an,
  }),
  dn = [
    k.slog,
    k.whiff,
    k.ammu.call,
    k.city.ammu,
    k.ammu.ok,
    k.city.uncle,
    k.city.aunty,
    k.city.fetch,
    k.city.sorry,
    k.bot.win,
    k.bot.lose,
  ],
  fn = class {
    audio;
    own = new Map();
    host = new Map();
    shipped = new Map();
    busy = new Map();
    db = null;
    onChange = () => void 0;
    constructor(e) {
      ((this.audio = e), e.onReady(() => void this.load()));
    }
    has(e) {
      return this.own.has(on(e));
    }
    *mine() {
      for (let [e, t] of this.own) t.raw && (yield [e, t.raw.slice().buffer]);
    }
    clearHost() {
      this.host.clear();
    }
    addFromHost(e, t) {
      if (this.host.size > 90 || !this.audio.ctx) return;
      let n =
        t instanceof ArrayBuffer
          ? new Uint8Array(t)
          : ArrayBuffer.isView(t)
            ? new Uint8Array(t.buffer, t.byteOffset, t.byteLength)
            : null;
      !n ||
        n.byteLength < 200 ||
        n.byteLength > 33e4 ||
        this.host.set(
          e,
          this.wrap(new Int16Array(n.slice(0, n.byteLength & -2).buffer)),
        );
    }
    play(e, t, n = 1) {
      let { ctx: r, on: i } = this.audio,
        a = this.find(e);
      if (!r || !i || !a) return;
      let o = r.currentTime,
        s = this.busy.get(t);
      if (s && s.end > o) {
        if (t === `watcher` || t === `bot`) return;
        s.gain.gain.linearRampToValueAtTime(0, o + 0.05);
      }
      let c = r.createBufferSource(),
        l = r.createGain();
      ((c.buffer = a),
        (l.gain.value = n),
        c.connect(l).connect(this.audio.out),
        c.start(),
        this.busy.set(t, { gain: l, end: o + a.duration * 0.92 }));
    }
    async add(e, t) {
      let n = await this.clean(await this.audio.ctx.decodeAudioData(t));
      if (!n) throw Error(`quiet`);
      let r = on(e);
      return (this.own.set(r, this.wrap(n)), this.store(r, n));
    }
    async remove(e) {
      let t = on(e);
      (this.own.delete(t), await this.store(t, null));
    }
    get(e) {
      let t = on(e);
      return this.own.get(t) ?? this.host.get(t) ?? this.shipped.get(t);
    }
    find(e) {
      let t = this.get(e);
      if (t) return t;
      let n = dn.find((t) => t.includes(e))?.filter((e) => this.get(e));
      return n?.length ? this.get(D(n)) : void 0;
    }
    wrap(e) {
      let t = this.audio.ctx.createBuffer(1, Math.max(1, e.length), cn),
        n = t.getChannelData(0);
      for (let t = 0; t < e.length; t++) n[t] = e[t] / 32768;
      return ((t.raw = e), t);
    }
    async load() {
      try {
        let e = (await this.open()).transaction(`voice`).objectStore(`voice`),
          t = (e) =>
            new Promise((t, n) => {
              ((e.onsuccess = () => t(e.result)),
                (e.onerror = () => n(e.error)));
            }),
          [n, r] = await Promise.all([t(e.getAllKeys()), t(e.getAll())]);
        n.forEach((e, t) => this.own.set(String(e), this.wrap(r[t])));
      } catch {}
      this.onChange();
      for (let [e, t] of Object.entries(un)) {
        let n = on(
          decodeURIComponent(
            e
              .split(`/`)
              .pop()
              .replace(/\.\w+$/, ``),
          ),
        );
        fetch(t)
          .then((e) => {
            if (!e.ok) throw Error(`voice ${e.status}`);
            return e.arrayBuffer();
          })
          .then((e) => this.audio.ctx.decodeAudioData(e))
          .then((e) => this.shipped.set(n, e))
          .catch(() => void 0);
      }
    }
    open() {
      return (this.db ??= new Promise((e, t) => {
        let n = indexedDB.open(`para-cricket`, 1);
        ((n.onupgradeneeded = () => n.result.createObjectStore(`voice`)),
          (n.onsuccess = () => e(n.result)),
          (n.onerror = () => t(n.error)));
      }));
    }
    async store(e, t) {
      try {
        let n = await this.open();
        return (
          await new Promise((r, i) => {
            let a = n.transaction(`voice`, `readwrite`),
              o = a.objectStore(`voice`);
            (t ? o.put(t, e) : o.delete(e),
              (a.oncomplete = () => r()),
              (a.onerror = () => i(a.error)));
          }),
          !0
        );
      } catch {
        return !1;
      }
    }
    async clean(e) {
      let t = e.length,
        n = e.sampleRate,
        r = new Float32Array(t);
      for (let n = 0; n < e.numberOfChannels; n++) {
        let i = e.getChannelData(n);
        for (let n = 0; n < t; n++) r[n] = r[n] + i[n] / e.numberOfChannels;
      }
      let i = Math.round(n * 0.01),
        a = [];
      for (let e = 0; e + i <= t; e += i) {
        let t = 0;
        for (let n = 0; n < i; n++) t += r[e + n] ** 2;
        a.push(Math.sqrt(t / i));
      }
      let o = Math.max(0, ...a);
      if (o < 0.004) return null;
      let s = Math.max(o * 0.09, 0.003),
        c = a.findIndex((e) => e > s),
        l = a.length - 1;
      for (; l > c && a[l] < s;) l--;
      let u = Math.max(0, c - 2) * i,
        d = Math.min(t, (l + 9) * i, u + n * ln),
        f = Math.max(1, Math.round(((d - u) / n) * cn)),
        p = new OfflineAudioContext(1, f, cn),
        m = p.createBufferSource(),
        h = p.createBiquadFilter(),
        g = p.createBuffer(1, d - u, n);
      (g.getChannelData(0).set(r.subarray(u, d)),
        (m.buffer = g),
        (h.type = `highpass`),
        (h.frequency.value = 90),
        m.connect(h).connect(p.destination),
        m.start());
      let ee = (await p.startRendering()).getChannelData(0),
        _ = 0,
        v = 0,
        te = 0;
      for (let e of ee) {
        let t = Math.abs(e);
        ((te = Math.max(te, t)), t > 0.02 * o && ((_ += e * e), v++));
      }
      let ne = Math.min(
          0.24 / (Math.sqrt(_ / Math.max(1, v)) + 1e-6),
          3.2 / (te + 1e-6),
        ),
        re = new Int16Array(f),
        ie = Math.min(200, f >> 1);
      for (let e = 0; e < f; e++)
        re[e] =
          Math.tanh(ee[e] * ne * 1.1) *
          31e3 *
          Math.min(1, e / 60, (f - 1 - e) / ie);
      return re;
    }
  },
  pn = `GTM-W8S5QF8J`,
  mn = {
    easy: {
      label: `বল্টু (সহজ)`,
      short: `সহজ`,
      speed: 3.3,
      miss: 0.18,
      skill: 0.62,
      slog: 0.18,
      pace: 0.7,
      guide: 2,
    },
    normal: {
      label: `মফিজ (মাঝারি)`,
      short: `মাঝারি`,
      speed: 4.5,
      miss: 0.06,
      skill: 0.85,
      slog: 0.48,
      pace: 0.78,
      guide: 2,
    },
    hard: {
      label: `পাড়ার চ্যাম্পিয়ন (কঠিন)`,
      short: `কঠিন`,
      speed: 5.4,
      miss: 0.02,
      skill: 0.95,
      slog: 0.75,
      pace: 0.88,
      guide: 1,
    },
  },
  hn = {
    more: {
      label: `বেশি`,
      range: 3.6,
      pull: 0.95,
      reach: 1.9,
      lunge: 2.9,
      window: 0.5,
      floor: 0.74,
      hold: !0,
    },
    some: {
      label: `মিডিয়াম`,
      range: 2,
      pull: 0.65,
      reach: 1.6,
      lunge: 2.45,
      window: 0.42,
      floor: 0.52,
      hold: !0,
    },
    none: {
      label: `নাই`,
      range: 0,
      pull: 0,
      reach: 1.2,
      lunge: 2.05,
      window: 0.24,
      floor: 0.12,
      hold: !1,
    },
  },
  A = {
    points: [1, 2, 3],
    defaultPoints: 2,
    defaultAssist: `some`,
    onlineAssist: `some`,
    defaultDifficulty: `normal`,
    playerSpeed: 6.3,
    playerAccel: 36,
    botAccel: 26,
    chargeTime: 0.5,
    contactLag: 0.08,
    slogSpeed: 40,
    onlinePace: 0.78,
    rallySpeedup: { each: 0.016, shots: 20 },
    roofChance: 0,
    remoteGrace: 0.38,
    loadShedding: { firstAfter: 45, every: 80, lasts: 6.5 },
    ammuCalls: {
      firstAfter: [150, 240],
      every: [300, 480],
      notBefore: 45,
      answerIn: 6,
    },
    uncleCalls: { firstAfter: [60, 110], every: [160, 280] },
    maxPlayers: 4,
  },
  j = (e) => {
    let t = document.getElementById(e);
    if (!t) throw Error(`#${e} is missing`);
    return t;
  },
  M = (e, t = ``, n = ``) => {
    let r = document.createElement(e);
    return (t && (r.className = t), n && (r.textContent = n), r);
  },
  N = matchMedia(`(pointer: coarse)`).matches || `ontouchstart` in window,
  P = `claude` in window || /(^|\.)claude[\w-]*\.\w+$/i.test(location.hostname),
  gn = (e) => {
    try {
      navigator.vibrate?.(e);
    } catch {}
  };
function F(e) {
  for (let t of document.querySelectorAll(`.screen`)) t.hidden = t.id !== e;
}
function I(e, t, n, r) {
  let i = () =>
    e.replaceChildren(
      ...t.map(([e, t]) => {
        let a = M(`button`, ``, t);
        return (
          (a.type = `button`),
          a.setAttribute(`aria-pressed`, String(n() === e)),
          (a.onclick = () => {
            (r(e), i());
          }),
          a
        );
      }),
    );
  return (i(), i);
}
function _n(e, t, n, r) {
  let i = () =>
      [...e.children].forEach((e, n) => {
        let r = M(`img`);
        ((r.src = t[n][2]), (r.alt = ``), e.prepend(r));
      }),
    a = I(
      e,
      t.map(([e, t]) => [e, t]),
      n,
      (e) => {
        (r(e), queueMicrotask(i));
      },
    );
  return (
    i(),
    () => {
      (a(), i());
    }
  );
}
var er = location.protocol === `https:` && !P;
function tr(...e) {
  (window.dataLayer ??= []).push(arguments);
}
if (er) {
  let e = `denied`;
  tr(`consent`, `default`, {
    ad_storage: e,
    ad_user_data: e,
    ad_personalization: e,
    analytics_storage: `granted`,
  });
  let t = new URL(location.href);
  (t.searchParams.delete(`room`),
    tr(`set`, `page_location`, t.href),
    tr(`js`, new Date()));
}
function nr(e, t = {}) {
  er && tr(`event`, e, t);
}
function rr() {
  er &&
    setTimeout(() => {
      let e = document.createElement(`script`);
      ((e.async = !0),
        (e.src = `https://www.googletagmanager.com/gtm.js?id=${pn}`),
        document.head.append(e));
    }, 1500);
}
var ir = class {
    m;
    world;
    hud;
    audio;
    voice;
    answerAmmu;
    tips = 0;
    timers = new Set();
    constructor(e, t, n, r, i, a) {
      ((this.m = e),
        (this.world = t),
        (this.hud = n),
        (this.audio = r),
        (this.voice = i),
        (this.answerAmmu = a),
        this.listen());
    }
    get quiet() {
      return this.m.demo || !this.m.running;
    }
    later(e, t) {
      let n = window.setTimeout(() => {
        (this.timers.delete(n), this.m.running && t());
      }, e * 1e3);
      this.timers.add(n);
    }
    reset() {
      (this.timers.forEach((e) => clearTimeout(e)), this.timers.clear());
    }
    say(e, t, n = {}) {
      if (
        !this.quiet &&
        (this.hud.say(e, n.text ?? t, n.seconds), n.voice !== null)
      ) {
        let r = this.m.player(e);
        this.voice.play(n.voice ?? t, r?.bot ? `bot` : e);
      }
    }
    comment(e, t = 0) {
      let lines = sn[this.m.place].watcher[e];
      lines && this.side(`watcher`, D(lines), t);
    }
    side(e, t, n = 0, r = 1.8) {
      this.later(n, () => {
        (this.say(e, t), this.quiet || this.world.talks(e, r));
      });
    }
    announce(e, t) {
      (this.hud.shout(e, t), this.voice.play(e, `shout`, 1.1));
    }
    listen() {
      let { m: e, world: t, hud: n, audio: r } = this;
      (e.on(`start`, ({ demo: i }) => {
        (this.reset(),
          t.setPlayers(),
          t.setDark(!1),
          r.place(e.place),
          (this.tips = 0),
          i
            ? n.show(!1)
            : (n.clear(),
              n.show(!0),
              n.score(),
              this.later(0.3, () => this.announce(k.start, !0)),
              this.comment(`start`, 2.2)));
      }),
        e.on(`score`, () => {
          e.demo || n.score();
        }),
        e.on(`bowl`, ({ bowler: t, note: r }) => {
          n.myBowl(t === e.me);
          if (!e.demo && r) this.announce(r, !0);
          else if (!e.demo && e.freeHit && t !== e.me)
            n.hint(`ফ্রি হিট! বোল্ড/ক্যাচে আউট নাই, তবে রান আউট হয় — বড় শট মার`, 3.5);
        }),
        e.on(`swing`, ({ player: n, kind: i }) => {
          (t.players.get(n.id)?.swing(i, i === `bowl` ? 0.375 : A.contactLag),
            i !== `bowl` && r.swish(n === e.me ? 1 : 0.4));
        }),
        e.on(`whiff`, () => {
          Math.random() < 0.45 &&
            e.me &&
            e.incoming(e.me) &&
            this.say(e.me.id, D(k.whiff));
        }),
        e.on(`tell`, ({ word: e }) => {
          (n.timing(e), e === `perfect` && r.perfect());
        }),
        e.on(`hit`, ({ flight: e, by: t, word: n }) =>
          this.hit(e.kind, t, n, e.bowl),
        ),
        e.on(`bounce`, ({ at: n }) => {
          (t.bounced(n), e.demo || r.bounce());
        }),
        e.on(`landed`, ({ at: n, roof: i }) => {
          (t.landed(n, i),
            e.demo ||
              (i && e.place === `city`
                ? r.balcony()
                : i
                  ? r.tinRoof()
                  : r.thud()));
        }),
        e.on(`point`, ({ win: e, why: t, note: n }) => this.point(e, t, n)),
        e.on(`over`, ({ win: n }) => {
          if (e.demo) return;
          let i = n === e.me?.team;
          (r.claps(1.5),
            t.cheer(),
            this.voice.play(i ? k.over.win : k.over.lose, `shout`),
            this.later(1.4, () => this.comment(`over`)));
        }),
        e.on(`meme`, ({ player: e, i: t }) => {
          let n = k.memes[t];
          n && this.say(e.id, n);
        }),
        e.on(`say`, ({ who: e, line: n }) => {
          (this.say(e, n), e === `watcher` && t.talks(`watcher`, 1.6));
        }),
        e.on(`power`, ({ on: n }) => {
          (t.setDark(!n),
            e.demo ||
              (n
                ? (r.powerBack(), this.say(`kids`, k.power.on), t.cheer())
                : (r.powerCut(),
                  this.announce(k.power.off, !0),
                  this.comment(`dark`, 1.6))));
        }),
        e.on(`ammu`, ({ player: e, i: t }) => this.ammuCalls(e, t)),
        e.on(`ammuOk`, ({ player: n }) => {
          (n === e.me && (j(`ammu`).hidden = !0),
            this.say(n.id, k.ammu.answer),
            this.later(1.2, () => {
              (this.say(`ammu`, D(k.ammu.ok)), t.talks(`ammu`, 1.6));
            }));
        }),
        e.on(`sandal`, ({ player: e }) => {
          ((j(`ammu`).hidden = !0),
            this.say(`ammu`, D(k.ammu.angry)),
            t.throwSandal(e));
        }),
        e.on(`uncle`, ({ i: t }) => {
          (this.side(`uncle`, k.city.uncle[t % k.city.uncle.length], 0, 2.6),
            e.me &&
              this.later(
                1.9,
                () => e.me && this.say(e.me.id, D(k.city.sorry)),
              ));
        }),
        (t.onGenerator = (n) => {
          (e.demo && n) ||
            (r.generator(n),
            n && (this.announce(k.city.generator, !0), t.cheer()));
        }),
        e.on(`left`, ({ player: r, old: i }) => {
          let a = t.players.get(r.id);
          (a && (a.tag.text = r.name),
            e.demo || n.hint(`${i} ভাত খাইতে গেছে, ${r.name} নামছে`, 4));
        }),
        (t.onStep = (e) => r.footstep(e)),
        (t.onSandal = (n) => {
          if (!n) return r.sandalFly();
          (r.sandalSlap(),
            this.say(n.id, k.sandalHit),
            n === e.me && (t.rig.bump(0.6), gn(60)));
        }));
    }
    hit(e, t, n, r) {
      let { m: i, world: a, hud: o, audio: s } = this;
      a.impact(r ? `bowl` : e);
      r && !this.quiet && s.swish(0.65);
      if ((r && (o.myBowl(!1), o.hideHint()), t !== i.me)) {
        let n = a.players.get(t.id);
        n &&
          !n.anim.swinging &&
          n.swing(r ? `bowl` : e === `drive` ? `clear` : e, 0);
      }
      if (
        !this.quiet &&
        (s.hit(e),
        t === i.me && gn(e === `slog` ? 38 : 12),
        e === `slog` && (o.flash(), a.rig.bump(0.45), a.rig.punch()),
        i.shots === 14 && this.comment(`long`),
        i.me && t.team !== i.me.team && this.tips < 3)
      ) {
        let e = i.help.hold,
          t = [
            e
              ? `দাগের কাছে যা, মার চাইপা রাখ`
              : `দাগে দৌড়া! গোলটা দাগে মিললে ছাড়`,
            e ? `ঠিক সময়ে ছাড়লে আরো ভালো মার হয়` : `আগে চাইপা ধরলে বেশি power`,
            N ? `Button টাইনা ডানে বামে মার` : `Arrow দিয়া ডানে বামে মার`,
          ][this.tips++];
        o.hint(t, 4.5);
      }
    }
    point(e, t, note) {
      let { m: n, world: r, audio: i } = this;
      this.hud.myBowl(!1);
      let big = [`four`, `six`, `noball-four`, `noball-six`, `bowled`, `caught`, `runout`, `wicket`].includes(t);
      if (big && !n.demo) r.cheer([`bowled`, `caught`, `runout`, `wicket`].includes(t));
      if (!n.demo) {
        if (t === `six` || t === `noball-six`) i.crowd(1.25);
        else if (t === `four` || t === `noball-four`) i.crowd(1);
        else if ([`bowled`, `caught`, `runout`, `wicket`].includes(t))
          (i.wicket(), i.crowd(0.75));
        else if (t === `wide` || t === `noball`) i.whistle();
      }
      note && !n.demo && this.later(1.15, () => this.hud.hint(note, 4));
      let ci = 0;
      if (big || t === `runs2`)
        for (let t of r.players.values())
          t.player.team === e && t.anim.celebrate(1.5, ci++);
      if (n.demo) return;
      let a = e === n.me?.team,
        o = k.result;
      if (
        (this.announce(
          ({wide:`ওয়াইড! +১`,noball:`নো-বল! ফ্রি হিট`,"noball-four":`নো-বল + চার!`,"noball-six":`নো-বল + ছক্কা!`,four:`চার!`,six:`ছক্কা!`,wicket:`উইকেট!`,bowled:`বোল্ড!`,caught:`ক্যাচ আউট!`,runout:`রান আউট!`,dot:`ডট বল`,runs:`রান!`,runs1:`১ রান`,runs2:`২ রান`,over:`ওভার শেষ`,innings:`ইনিংস শেষ`}[t]||(t === `in`
            ? a
              ? o.win
              : o.lose
            : t === `slog`
              ? a
                ? o.slogWin
                : o.slogLose
              : t === `roof`
                ? sn[n.place].roof
                : o[t])),
          !0,
        ),
        t === `roof` && n.place === `city`)
      ) {
        (n.me &&
          this.later(1.1, () => n.me && this.say(n.me.id, D(k.city.fetch))),
          Math.random() < 0.7
            ? this.side(`aunty`, D(k.city.aunty), 2.5, 2.4)
            : this.comment(`roof`, 2.5),
          i.claps(a ? 0.8 : 0.35));
        return;
      }
      (big || i.claps(a ? 0.45 : 0.2),
          Math.random() < 0.7 &&
            this.comment(
              { four: `in`, six: `slog`, "noball-four": `in`, "noball-six": `slog`, bowled: `net`, caught: `out`,
                runout: `out`, wide: `bowl`, noball: `bowl`,
                dot: `in`, runs1: `in`, runs2: `in` }[t] || `in`,
              1.1,
            ));
      let s = n.players.filter((e) => e.bot);
      if (s.length && Math.random() < 0.3) {
        let t = D(s);
        this.later(1.9, () =>
          this.say(t.id, D(t.team === e ? k.bot.win : k.bot.lose)),
        );
      }
    }
    ammuCalls(e, t) {
      let n = sn[this.m.place].ammu,
        r = n[t % n.length];
      if (
        (this.say(`ammu`, r, { text: r.replace(`{n}`, e.name), seconds: 4.5 }),
        this.world.talks(`ammu`, 3),
        e !== this.m.me)
      )
        return;
      let i = j(`ammu`);
      ((i.textContent = D(k.ammu.reply)),
        (i.hidden = !1),
        (j(`tray`).hidden = !0),
        (i.onclick = () => {
          ((i.hidden = !0), this.answerAmmu());
        }));
    }
  },
  ar = new URL(`intro-CGL1aByZ.mp3`, import.meta.url).href,
  or = [
    { at: 0.05, pop: `কি খেলবি` },
    { at: 1.25, pop: `পাড়ার ক্রিকেট` },
    { at: 2.55, text: `যেইডা পুরা চাইর বছর আগে` },
    { at: 4.2, text: `যেইডা পুরা চাইর বছর আগে ছাইড়া দিছিলাম!` },
  ],
  sr = 2.05,
  cr = class {
    audio;
    box = j(`s-ask`);
    text = j(`ask-text`);
    logo = this.box.querySelector(`.logo img`);
    bytes = fetch(ar)
      .then((e) => (e.ok ? e.arrayBuffer() : null))
      .catch(() => null);
    playing = null;
    asked = !1;
    constructor(e) {
      ((this.audio = e),
        this.box.addEventListener(`click`, () => {
          this.step === `tap`
            ? this.talk()
            : this.step === `talk` && (this.step = `answer`);
        }));
    }
    begin() {
      this.start();
    }
    get step() {
      return this.box.dataset.step ?? ``;
    }
    set step(e) {
      this.box.dataset.step = e;
    }
    async start() {
      this.audio.on
        ? !document.hidden && (await lr())
          ? await this.talk()
          : this.asked || (this.step = `tap`)
        : (this.step = `answer`);
    }
    async talk() {
      if (this.asked) return;
      ((this.asked = !0), this.audio.unlock(), (this.step = `talk`));
      let { ctx: e, out: t } = this.audio,
        n = setTimeout(() => (this.step = `answer`), 1500),
        r = await this.bytes,
        i = r && e ? await e.decodeAudioData(r).catch(() => null) : null;
      if ((clearTimeout(n), !i || !e || this.box.hidden)) {
        this.step = `answer`;
        return;
      }
      let a = e.createBufferSource(),
        o = e.createGain();
      ((a.buffer = i),
        a.connect(o).connect(t),
        a.start(),
        (this.playing = { source: a, gain: o, from: e.currentTime }),
        (a.onended = () => (this.playing = null)),
        this.follow(e, 0),
        setTimeout(() => this.step === `talk` && (this.step = `answer`), 2650));
    }
    follow(e, t) {
      let n = this.playing;
      if (!n || this.box.hidden) return;
      let r = e.currentTime - n.from,
        i = or[t];
      (r >= sr && this.step === `talk` && (this.step = `answer`),
        i &&
          r >= i.at &&
          (i.text && (this.text.textContent = i.text),
          i.pop &&
            this.logo.animate(
              [
                { transform: `scale(1)` },
                {
                  transform: `scale(1.13) rotate(${i.pop === `পাড়ার ক্রিকেট` ? 3 : -3}deg)`,
                  offset: 0.35,
                },
                { transform: `scale(1)` },
              ],
              { duration: 520, easing: `cubic-bezier(0.2, 1.6, 0.4, 1)` },
            ),
          t++),
        requestAnimationFrame(() => this.follow(e, t)));
    }
    hush() {
      let { ctx: e } = this.audio;
      this.playing &&
        e &&
        (this.playing.gain.gain.setTargetAtTime(0, e.currentTime, 0.06),
        this.playing.source.stop(e.currentTime + 0.4),
        (this.playing = null));
    }
  };
async function lr() {
  let e = navigator.getAutoplayPolicy;
  if (e) return e.call(navigator, `audiocontext`) === `allowed`;
  try {
    let e = new AudioContext(),
      t = await new Promise((t) => {
        (e.state === `running` && t(!0),
          (e.onstatechange = () => t(e.state === `running`)),
          setTimeout(() => t(e.state === `running`), 250));
      });
    return (e.close(), t);
  } catch {
    return !1;
  }
}
var ur = new URL(`city_denim-Dswj-88S.webp`, import.meta.url).href,
  dr = new URL(`city_hoodie-AHtFw4RG.webp`, import.meta.url).href,
  pr = new URL(`city_track-Bh6wgCsA.webp`, import.meta.url).href,
  mr = new URL(`chador-BNAOAx4S.webp`, import.meta.url).href,
  hr = new URL(`jersey-BcQDnPYc.webp`, import.meta.url).href,
  gr = new URL(`lungi-YvoDykoN.webp`, import.meta.url).href,
  _r = new URL(`monkey-DTtwBk3-.webp`, import.meta.url).href,
  basicPortrait = new URL(`player-basic-court29.webp`, import.meta.url).href,
  ei = new URL(`place-city-cricket-20270102.webp`, import.meta.url).href,
  L = {
    village: {
      label: `গ্রামের উঠান`,
      picture: new URL(`place-village-cricket-20270102.webp`, import.meta.url).href,
      outfits: [
        { label: `লুঙ্গি আর মাফলার`, model: `player_lungi`, portrait: gr },
        { label: `মাংকি টুপি`, model: `player_monkey`, portrait: _r },
        { label: `চাদর`, model: `player_chador`, portrait: mr },
        { label: `ক্রিকেট জার্সি`, model: `player_jersey`, portrait: hr },
        { label: `নতুন ছেলে (টি-শার্ট)`, model: `player_basic`, portrait: basicPortrait },
      ],
    },
    bali: {
      label: `বালির মাঠ`,
      picture: new URL(`place-bali-cricket-20270102.webp`, import.meta.url).href,
      outfits: [
        { label: `লুঙ্গি আর মাফলার`, model: `player_lungi`, portrait: gr },
        { label: `মাংকি টুপি`, model: `player_monkey`, portrait: _r },
        { label: `চাদর`, model: `player_chador`, portrait: mr },
        { label: `ক্রিকেট জার্সি`, model: `player_jersey`, portrait: hr },
        { label: `নতুন ছেলে (টি-শার্ট)`, model: `player_basic`, portrait: basicPortrait },
      ],
    },
    pukur: {
      label: `পুকুর পাড়`,
      picture: new URL(`place-pukur-cricket-20270102.webp`, import.meta.url).href,
      outfits: [
        { label: `লুঙ্গি আর মাফলার`, model: `player_lungi`, portrait: gr },
        { label: `মাংকি টুপি`, model: `player_monkey`, portrait: _r },
        { label: `চাদর`, model: `player_chador`, portrait: mr },
        { label: `ক্রিকেট জার্সি`, model: `player_jersey`, portrait: hr },
        { label: `নতুন ছেলে (টি-শার্ট)`, model: `player_basic`, portrait: basicPortrait },
      ],
    },
    city: {
      label: `ঢাকার গলি`,
      picture: ei,
      outfits: [
        { label: `হুডি আর জিন্স`, model: `city_hoodie`, portrait: dr },
        { label: `ক্রিকেট জার্সি`, model: `player_jersey`, portrait: hr },
        { label: `ডেনিম আর মাফলার`, model: `city_denim`, portrait: ur },
        { label: `ট্র্যাকস্যুট`, model: `city_track`, portrait: pr },
        { label: `নতুন ছেলে (টি-শার্ট)`, model: `player_basic`, portrait: basicPortrait },
      ],
    },
    chhad: {
      label: `ছাদ`,
      picture: new URL(`place-chhad-cricket-20270102.webp`, import.meta.url).href,
      outfits: [
        { label: `লুঙ্গি আর মাফলার`, model: `player_lungi`, portrait: gr },
        { label: `হুডি আর জিন্স`, model: `city_hoodie`, portrait: dr },
        { label: `চাদর`, model: `player_chador`, portrait: mr },
        { label: `ক্রিকেট জার্সি`, model: `player_jersey`, portrait: hr },
        { label: `নতুন ছেলে (টি-শার্ট)`, model: `player_basic`, portrait: basicPortrait },
      ],
    },
  },
  OC = [
    [`লাল`, `#e23b2e`, `#ff9d94`],
    [`নীল`, `#2f6bb3`, `#8fc1ff`],
    [`সবুজ`, `#2e9e4f`, `#9fe8a8`],
    [`হলুদ`, `#f2c230`, `#ffe28a`],
    [`বেগুনি`, `#8a4fd3`, `#d3a6ff`],
    [`আসল রঙ`, `#f5efe0`, `#ffffff`],
  ],
  outfitTexCache = new Map(),
  recolorOutfit = (mat, hex) => {
    // Strong visible recolor: repaint the body texture's clothing pixels
    // in the chosen colour (skin kept), instead of a pale multiply tint
    // that was invisible over the already-coloured/dark texture.
    let m = mat.clone();
    try {
      let img = mat.map?.image;
      if (!img || !img.width) throw 0;
      let key = (mat.map.uuid || ``) + hex,
        canvas = outfitTexCache.get(key);
      if (!canvas) {
        canvas = document.createElement(`canvas`);
        canvas.width = img.width;
        canvas.height = img.height;
        let ctx = canvas.getContext(`2d`, { willReadFrequently: !0 });
        ctx.drawImage(img, 0, 0);
        let data = ctx.getImageData(0, 0, canvas.width, canvas.height),
          px = data.data,
          tr = parseInt(hex.slice(1, 3), 16),
          tg = parseInt(hex.slice(3, 5), 16),
          tb = parseInt(hex.slice(5, 7), 16);
        // Only the main garment (dominant saturated hue) is
        // recoloured: pants, shoes, hair and skin keep their
        // colours, so a red jersey does not turn the whole body pink.
        let hueOf = (r, g, b) => {
          let mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
          if (!d) return -1;
          let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
          return ((h / 6) + 1) % 1;
        }, buckets = new Array(24).fill(0);
        for (let i = 0; i < px.length; i += 4) {
          let r = px[i], g = px[i + 1], b = px[i + 2],
            mx = Math.max(r, g, b), mn = Math.min(r, g, b);
          if (mx < 40) continue;
          let sat = mx ? (mx - mn) / mx : 0,
            skin = r > 60 && r >= g && g >= b && r - b > 8 && r - b < 150 && g - b > 10 && sat < 0.65;
          if (skin || sat < 0.35) continue;
          buckets[Math.floor(hueOf(r, g, b) * 24) % 24]++;
        }
        let mainHue = buckets.indexOf(Math.max(...buckets)) / 24;
        for (let i = 0; i < px.length; i += 4) {
          let r = px[i], g = px[i + 1], b = px[i + 2],
            mx = Math.max(r, g, b), mn = Math.min(r, g, b);
          if (mx < 14) continue; // unused UV background
          let sat = mx ? (mx - mn) / mx : 0,
            skin = r > 60 && r >= g && g >= b && r - b > 8 && r - b < 150 && g - b > 10 && sat < 0.65;
          if (skin || sat < 0.3) continue;
          let dh = Math.abs(hueOf(r, g, b) - mainHue);
          if (Math.min(dh, 1 - dh) > 0.055) continue; // other garments stay
          let lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255,
            f = 0.55 + lum * 0.8;
          px[i] = Math.min(255, tr * f) * 0.92 + r * 0.08;
          px[i + 1] = Math.min(255, tg * f) * 0.92 + g * 0.08;
          px[i + 2] = Math.min(255, tb * f) * 0.92 + b * 0.08;
        }
        ctx.putImageData(data, 0, 0);
        // Jersey back/chest numeral: repaint Latin 9 as Bengali ৯
        // (only when the white-on-red digit is actually there).
        try {
          let W = canvas.width, H = canvas.height,
            probe = ctx.getImageData(W * 0.44, H * 0.82, W * 0.12, H * 0.11).data,
            white = 0, red = 0;
          for (let i = 0; i < probe.length; i += 4) {
            if (probe[i] > 180 && probe[i + 1] > 180 && probe[i + 2] > 180) white++;
            if (probe[i] > 110 && probe[i] > probe[i + 1] * 1.8) red++;
          }
          if (white > probe.length / 4 * 0.03 && red > probe.length / 4 * 0.2) {
            let stamp = (cx, cy, w, h, fontPx) => {
              ctx.drawImage(canvas, cx - w * 1.15, cy - h / 2, w, h, cx - w / 2, cy - h / 2, w, h);
              ctx.save();
              ctx.translate(cx, cy);
              ctx.rotate(-Math.PI / 2); // UV space: upright on the back
              ctx.font = `800 ${fontPx}px "Baloo Da 2","Hind Siliguri",sans-serif`;
              ctx.textAlign = `center`; ctx.textBaseline = `middle`;
              ctx.lineWidth = fontPx * 0.09; ctx.strokeStyle = `#24356e`;
              ctx.strokeText(`৯`, 0, 0);
              ctx.fillStyle = `#ffffff`;
              ctx.fillText(`৯`, 0, 0);
              ctx.restore();
            };
            stamp(W * 0.5, H * 0.875, W * 0.13, H * 0.12, W * 0.105);
            stamp(W * 0.375, H * 0.49, W * 0.045, H * 0.04, W * 0.034);
          }
        } catch {}
        outfitTexCache.set(key, canvas);
      }
      let tex = mat.map.clone();
      ((tex.image = canvas), (tex.needsUpdate = !0), (m.map = tex));
      m.color.set(`#ffffff`);
    } catch {
      m.color.set(hex); // fallback: strong multiply, still clearly visible
    }
    return m;
  },

  ti = `city`,
  ni = (e) => typeof e == `string` && Object.hasOwn(L, e),
  ri = (e, t) => L[e].outfits[Math.max(0, Math.min(4, Math.trunc(t) || 0))],
  ii = { name: `Mehedi`, site: ``, email: `` },
  ai = (e, t) => {
    let n = M(`a`, `act dim`, t);
    return (
      (n.href = e),
      e.startsWith(`mailto:`) || ((n.target = `_blank`), (n.rel = `noopener`)),
      n
    );
  };
function oi(e) {
  let t = j(`about-links`);
  (ii.site && t.append(ai(ii.site, `${ii.name}-এর website`)),
    ii.email && t.append(ai(`mailto:${ii.email}`, ii.email)),
    (t.hidden = !t.childElementCount),
    (j(`about`).onclick = () => {
      (F(`s-about`), (j(`s-about`).scrollTop = 0));
    }),
    (j(`about-back`).onclick = e));
}
var si = class {
    box = j(`howto`);
    seen = S.get(`howtoSeen`) === `1`;
    constructor() {
      let { box: e } = this,
        t = (t, n) => {
          e.querySelector(`[data-key="${t.code}"]`)?.classList.toggle(
            `down`,
            n,
          );
        };
      ((j(`howto-ok`).onclick = () => e.close()),
        (e.onkeydown = (e) => {
          ((e.code === `Space` || e.code.startsWith(`Arrow`)) &&
            e.preventDefault(),
            t(e, !0));
        }),
        (e.onkeyup = (e) => {
          (e.code === `Space` && e.preventDefault(), t(e, !1));
        }));
    }
    show(e, t = 0) {
      return this.seen ? Promise.resolve() : this.open(e, t);
    }
    open(e = `বুঝছি!`, t = 1) {
      return (
        (this.seen = !0),
        S.set(`howtoSeen`, `1`),
        (j(`howto-ok`).textContent = e),
        (j(`howto-goal`).textContent = t
          ? `২ ওভার, ৩ উইকেট। ওয়াইড/নো-বলে +১, নো-বলের পর ফ্রি হিট। টাই হইলে সুপার ওভার!`
          : ``),
        this.box.open
          ? Promise.resolve()
          : new Promise((e) => {
              (this.box.addEventListener(`close`, () => e(), { once: !0 }),
                this.box.showModal());
            })
      );
    }
    close() {
      this.box.close();
    }
  },
  ci = (e) =>
    (
      /[?&]room=([a-z0-9]{5})/i.exec(e)?.[1] ??
      /code\W*([a-z0-9]{5})\b/i.exec(e)?.[1] ??
      e
    )
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, ``)
      .slice(0, 5),
  li = (e, t, n) =>
    typeof e == `number` && Number.isFinite(e) ? C(e, t, n) : 0,
  R = (e, t, n) => Math.trunc(li(e, t, n)),
  ui = (e, t) =>
    Array.isArray(e) && e.length === 3
      ? t.map(([t, n], r) => li(e[r], t, n))
      : null,
  di = [`clear`, `drop`, `slog`],
  fi = [...di, `drive`],
  pi = (e) =>
    String(e ?? ``)
      .replace(/[\p{Cc}\p{Cf}]/gu, (e) => (e === `‌` || e === `‍` ? e : ``))
      .trim()
      .slice(0, 14) || `দোস্ত`;
function mi(e) {
  if (!e || typeof e != `object`) return null;
  let t = e;
  switch (t.t) {
    case `hi`:
      return { t: `hi`, name: pi(t.name), outfit: R(t.outfit, 0, 4) };
    case `at`:
      return { t: `at`, x: li(t.x, -4.4, 4.4), z: li(t.z, -7.9, 7.9) };
    case `swing`:
      return di.includes(t.kind) ? { t: `swing`, kind: t.kind } : null;
    case `meme`:
      return { t: `meme`, i: R(t.i, 0, k.memes.length - 1) };
    case `wear`:
      return { t: `wear`, outfit: R(t.outfit, 0, 4) };
    case `ammuOk`:
    case `swap`:
    case `leave`:
      return { t: t.t };
    case `hit`: {
      let e = ui(t.from, [
          [-6, 6],
          [0.2, 3.4],
          [-8.5, 8.5],
        ]),
        n = ui(t.v, [
          [-95, 95],
          [-95, 95],
          [-95, 95],
        ]);
      return !e || !n || !fi.includes(t.kind)
        ? null
        : {
            t: `hit`,
            id: R(t.id, 0, 1e6),
            by: ``,
            kind: t.kind,
            from: e,
            v: n,
            bowl: t.bowl === !0,
            spin: li(t.spin, -1, 1),
            quality: li(t.quality, 0, 1) || 0.75,
            roof: t.roof === !0, delivery: t.delivery ? { wide: t.delivery.wide === !0, noball: t.delivery.noball === !0 } : null,
            word: R(t.word, 0, 999),
          };
    }
    default:
      return null;
  }
}
var hi = new Set([
  `lobby`,
  `start`,
  `bowl`,
  `hit`,
  `swing`,
  `pos`,
  `point`,
  `over`,
  `meme`,
  `power`,
  `ammu`,
  `ammuOk`,
  `sandal`,
  `uncle`,
  `left`,
  `voice`,
  `wait`,
  `full`,
  `bye`,
]);
function gi(e) {
  if (!e || typeof e != `object` || !hi.has(e.t ?? ``)) return null;
  let t = e;
  if (t.t === `lobby` || t.t === `start`) {
    if (!Array.isArray(t.players) || t.players.length > 4) return null;
    (t.players.forEach((e) => {
      ((e.name = pi(e.name)),
        (e.outfit = R(e.outfit, 0, 4)),
        (e.team = +(e.team === 1)));
    }),
      (t.size = t.size === 2 ? 2 : 1),
      (t.target = 2),
      (t.place = ni(t.place) ? t.place : `village`));
  }
  if (t.t === `hit`) {
    let e = ui(t.from, [
        [-6, 6],
        [0.2, 3.4],
        [-8.5, 8.5],
      ]),
      n = ui(t.v, [
        [-95, 95],
        [-95, 95],
        [-95, 95],
      ]);
    if (!e || !n) return null;
    ((t.from = e), (t.v = n));
  }
  return (
    t.t === `uncle` && (t.i = R(t.i, 0, 999)),
    t.t === `left` && ((t.old = pi(t.old)), (t.name = pi(t.name))),
    t
  );
}
var _i = `room`,
  ea = 18e5,
  ta = (e) => `para-cricket-room-${e}`,
  na = (e) => S.set(_i, JSON.stringify({ ...e, at: Date.now() })),
  ra = () => S.remove(_i);
async function ia() {
  try {
    let e = JSON.parse(S.get(_i) ?? `null`);
    return !e ||
      typeof e.code != `string` ||
      typeof e.token != `string` ||
      !ni(e.place) ||
      !(Date.now() - e.at < ea) ||
      ((await navigator.locks?.query())?.held ?? []).some(
        (t) => t.name === ta(e.code),
      )
      ? null
      : e;
  } catch {
    return null;
  }
}
function aa(e) {
  let t = () => void 0,
    n = new Promise((e) => (t = e));
  return (navigator.locks?.request(ta(e), () => n).catch(() => void 0), t);
}
var oa = {
    code: `Code ৫ অক্ষরের হয়।`,
    notFound: `এই code-এর কোনো room পাই নাই।`,
    full: `Room ভরা, ৪ জন হইয়া গেছে।`,
    network: `Room bowler-এ যোগাযোগ হয় নাই। Net থাকলেও মাঝে মাঝে এমন হয় — আবার চেষ্টা কর, না হলে একলা খেল।`,
    unsupported: `এই browser-এ room চলে না। Chrome বা Safari দিয়া খোল।`,
    busy: ``,
  },
  sa = (e) => `${O(e)} বনাম ${O(e)}`,
  ca = (e) => `${O(e)} ওভার · ৩ উইকেট`,
  la = Object.keys(L).map((e) => [e, L[e].label, L[e].picture]),
  ua = (e, t) => e.replaceChildren(...t.map((e) => M(`i`, ``, e))),
  da = [`name`, `friends-name`, `door-name`],
  fa = class {
    o;
    code = j(`code`);
    known = null;
    news = 0;
    copyText = ``;
    constructor(e) {
      this.o = e;
      for (let e of da) {
        let t = j(e);
        ((t.value = S.get(`name`) ?? ``),
          (t.oninput = () => {
            S.set(`name`, t.value.trim());
            for (let n of da) n !== e && (j(n).value = t.value);
          }));
      }
      (this.friendsScreen(), this.waitScreen(), this.lobbyScreen());
    }
    get player() {
      return j(`name`).value.trim();
    }
    get invited() {
      return ci(new URLSearchParams(location.search).get(`room`) ?? ``);
    }
    address(e) {
      let t = new URL(location.href);
      (e ? t.searchParams.set(`room`, e) : t.searchParams.delete(`room`),
        history.replaceState(null, ``, t));
    }
    link(e) {
      return `${location.origin}${location.pathname}?room=${e}`;
    }
    async door() {
      let { choice: e } = this.o,
        t = this.invited,
        n = await ia();
      return n && (!t || t === n.code)
        ? ((e.place = n.place), this.back(n), !0)
        : t.length === 5 &&
            (this.knock(
              `দোস্ত তোরে খেলতে ডাকছে!`,
              t,
              `Room-এ ঢুকুম`,
              () => this.enter(t),
              `না, একলা খেলুম`,
              () => {
                (this.address(``), this.o.menu());
              },
            ),
            (j(`door-who`).hidden = !1),
            !0);
    }
    back(e) {
      let { room: t } = this.o,
        n = t.resume(e);
      (this.knock(
        `তোর room এখনো খোলা!`,
        e.code,
        `Room-এ ফিরা যাই`,
        async () => {
          let e = await n;
          e
            ? e !== `busy` && (ra(), t.close(), this.o.menu())
            : this.lobby();
        },
        `Room বন্ধ কর`,
        () => {
          (ra(), t.close(), this.o.menu());
        },
      ),
        (j(`door-who`).hidden = !0));
    }
    knock(e, t, n, r, i, a) {
      ((j(`door-title`).textContent = e),
        (j(`door-code`).textContent = t),
        (j(`door-go`).textContent = n),
        (j(`door-no`).textContent = i),
        (j(`door`).onsubmit = async (e) => {
          (e.preventDefault(),
            this.o.audio.unlock(),
            F(`s-load`),
            await this.o.loaded,
            r());
        }),
        (j(`door-no`).onclick = a),
        F(`s-door`));
    }
    friends(e = ``) {
      let t = j(`friends-error`);
      ((t.textContent = e),
        (t.hidden = !e),
        F(`s-friends`),
        e && t.scrollIntoView({ block: `nearest` }));
    }
    friendsScreen() {
      let { room: e, match: t, audio: n, choice: r } = this.o,
        i = j(`host`);
      ((i.onclick = async () => {
        (n.unlock(), (t.difficulty = r.level));
        let a = i.textContent;
        ((i.disabled = !0), (i.textContent = `Room খুলতেছি...`));
        let o = await e.open(this.player, r.outfit, r.points, r.place);
        ((i.disabled = !1),
          (i.textContent = a),
          o !== `busy` && (o ? this.friends(oa[o]) : this.lobby()));
      }),
        (this.code.oninput = () => (this.code.value = ci(this.code.value))),
        (j(`join-form`).onsubmit = (e) => {
          (e.preventDefault(),
            n.unlock(),
            this.code.blur(),
            ci(this.code.value).length === 5
              ? this.enter(this.code.value, !0)
              : this.friends(oa.code));
        }),
        (j(`friends-back`).onclick = () => {
          (e.close(), this.o.menu());
        }));
    }
    async enter(e, t = !1) {
      let { room: n, match: r, choice: i } = this.o;
      ((this.code.value = e), this.wait(`Room-এ ঢুকতেছি`, e, `একটু খাড়া...`));
      let a = await n.join(e, this.player, i.outfit, () =>
        this.wait(
          `দোস্তরে খুঁজতেছি`,
          e,
          `${t ? `Code ঠিক আছে তো? ঠিক থাকলে সে` : `সে`} মনে হয় এহন অন্য app-এ। তারে ক game-টা খুইলা রাখতে। সে ফিরলেই তুই নিজে নিজে ঢুইকা যাবি, এই screen বন্ধ করিস না।`,
        ),
      );
      if (a !== `busy`) {
        if (a) return this.friends(oa[a]);
        (r.stop(), this.address(e), this.lobby());
      }
    }
    wait(e, t, n) {
      ((j(`wait-title`).textContent = e),
        (j(`wait-code`).textContent = t),
        (j(`wait-text`).textContent = n),
        F(`s-wait`));
    }
    waitScreen() {
      let { room: e, match: t, hud: n } = this.o;
      ((j(`wait-leave`).onclick = () => {
        (this.address(``), this.o.leave(), this.friends());
      }),
        e.on(`away`, () => {
          (n.show(!1),
            t.stop(),
            (this.known = null),
            this.wait(
              `দোস্ত বাইরে গেছে`,
              this.code.value,
              `সে মনে হয় অন্য app-এ, নাইলে net গেছে। ফিরলেই তোরে আবার ঢুকায়া দিমু, এই screen বন্ধ করিস না।`,
            ));
        }),
        e.on(`back`, () => this.lobby()));
    }
    lobby() {
      (F(`s-lobby`),
        (j(`s-lobby`).scrollTop = 0),
        this.o.room.isHost || this.o.howTo.show(`বুঝছি!`));
    }
    lobbyScreen() {
      let { room: e, match: t, howTo: n, choice: r } = this.o,
        i = I(
          j(`c-room-size`),
          [
            [1, sa(1)],
            [2, sa(2)],
          ],
          () => e.lobby?.size ?? 1,
          (t) => e.configure({ size: t }),
        ),
        a = I(
          j(`c-room-points`),
          A.points.map((e) => [e, ca(e)]),
          () => e.lobby?.target ?? A.defaultPoints,
          (t) => e.configure({ target: t }),
        ),
        o = _n(
          j(`c-room-place`),
          la,
          () => e.lobby?.place ?? r.place,
          (t) => e.configure({ place: t }),
        );
      (e.on(`lobby`, (t) => {
        (this.draw(t), e.isHost && (i(), a(), o()));
      }),
        e.on(`waiting`, () => e.lobby && this.draw(e.lobby)),
        e.on(`line`, ({ up: e }) => {
          (j(`lobby-state`).classList.toggle(`down`, !e),
            (j(`lobby-state`).textContent = e
              ? `Room খোলা আছে`
              : `Net গেছে, আবার জোড়া লাগাইতেছি...`));
        }),
        e.on(`closed`, ({ reason: e }) =>
          this.o.leave(
            e === `host`
              ? `যার room সে বন্ধ কইরা দিছে।`
              : `দোস্তরে আর পাইলাম না। Code দিয়া আবার ঢোক।`,
          ),
        ),
        e.voice.on(`mic`, (e) => {
          j(`mic`).className = `icon ${e === `on` ? `on` : `off`}`;
          let t = j(`lobby-mic`);
          ((t.textContent = e === `on` ? `Mic চালু আছে` : `Mic চালু কর`),
            t.classList.toggle(`on`, e === `on`));
        }),
        (j(`begin`).onclick = async () => {
          let t = e.lobby,
            r = j(`begin`);
          t &&
            ((r.disabled = !0),
            await Promise.all([
              this.o.ready(t.place, r),
              n.show(`বুঝছি, খেলা শুরু!`, t.target),
            ]),
            (r.disabled = !1),
            e.lobby?.code === t.code && (F(null), e.begin()));
        }),
        (j(`swap`).onclick = () => e.swap()),
        (j(`lobby-leave`).onclick = () => this.o.leave()),
        (j(`lobby-mic`).onclick = j(`mic`).onclick =
          () => void this.toggleMic()));
      let s = N && `share` in navigator;
      ((j(`share`).hidden = !s),
        j(`copy`).classList.toggle(`dim`, s),
        j(`copy`).classList.toggle(`red`, !s),
        j(`invite`).classList.toggle(`pair`, s),
        (j(`share`).onclick = () => void this.share()),
        (j(`copy`).textContent = this.copyText =
          s ? `Copy কর` : `Link copy কর`),
        (j(`copy`).onclick = () => void this.copy()),
        t.on(`start`, ({ demo: e }) => {
          e || (n.close(), F(null));
        }));
    }
    draw(e) {
      let { room: t } = this.o,
        { isHost: n } = t,
        r = e.players[0]?.name ?? ``,
        i = this.gossip(e);
      (j(`s-lobby`).classList.toggle(`host`, n),
        (j(`lobby-code`).textContent = e.code),
        (j(`lobby-head`).textContent = n ? `তোর room` : `${r}-এর room-এ ঢুকছস`));
      for (let r of [0, 1]) {
        let a = e.players.filter((e) => e.team === r),
          o = a.map((n) => {
            let r = M(`li`, i.has(n.id) ? `new` : ``),
              a = M(`img`);
            return (
              (a.src = L[e.place].outfits[n.outfit].portrait),
              (a.alt = ``),
              r.append(
                a,
                M(`span`, ``, n.name + (n.id === t.selfId ? ` (তুই)` : ``)),
              ),
              r
            );
          });
        for (let t = a.length; t < e.size; t++) {
          let e = M(`li`, `bot`);
          (e.append(
            M(`span`, ``, n ? `খালি, দোস্ত না আইলে বট খেলবো` : `খালি, বট খেলবো`),
          ),
            o.push(e));
        }
        j(`team-${r}`).replaceChildren(...o);
      }
      let a = e.players.find((e) => e.id === t.selfId);
      (_n(
        j(`c-room-outfit`),
        L[e.place].outfits.map((e, t) => [t, e.label, e.portrait]),
        () => a?.outfit ?? 0,
        (e) => {
          ((this.o.choice.outfit = e), S.set(`outfit`, String(e)), t.wear(e));
        },
      ),
        ua(j(`room-now`), [L[e.place].label, ca(e.target), sa(e.size)]),
        (j(`begin`).textContent =
          e.players.length < 2 ? `বট লইয়াই শুরু কর` : `খেলা শুরু!`),
        (j(`lobby-leave`).textContent = n
          ? `Room বন্ধ কর`
          : `Room থেইকা বাইর হ`),
        this.news || this.note(e),
        this.o.show(e.place));
    }
    note(e) {
      let { room: t } = this.o,
        n = e.players[0]?.name ?? ``;
      j(`lobby-note`).textContent = t.isHost
        ? e.players.length < 2
          ? `দোস্ত ঢুকলেই তার নাম উপরে দেখবি। তারপর শুরু কর।`
          : `সবাই রেডি? শুরু কর!`
        : t.waiting
          ? `খেলা চলতেছে, পরের দানে তুই নামবি।`
          : `${n} শুরু করলেই খেলা নামবো। এই screen-এ থাক।`;
    }
    gossip(e) {
      let { room: t, match: n, hud: r, audio: i } = this.o,
        a = new Map(e.players.map((e) => [e.id, e.name])),
        o = this.known,
        s = new Set();
      if (((this.known = a), !o?.has(t.selfId))) return s;
      let c = ``;
      for (let [e, t] of a) o.has(e) || (s.add(e), (c = `${t} ঢুকছে!`));
      if (s.size) (gn(60), i.perfect());
      else for (let [e, t] of o) a.has(e) || (c = `${t} চইলা গেছে।`);
      return (
        c &&
          ((j(`lobby-note`).textContent = c),
          n.running && !n.demo && r.hint(c, 3),
          clearTimeout(this.news),
          (this.news = window.setTimeout(() => {
            ((this.news = 0), t.lobby && this.note(t.lobby));
          }, 3500))),
        s
      );
    }
    left() {
      ((this.known = null), this.address(``));
    }
    async toggleMic() {
      let { room: e, audio: t, hud: n } = this.o;
      if (!e.online)
        return n.hint(`Voice chat বন্ধুদের সাথে room-এ খেললে চলে`, 3);
      if ((t.session(`play-and-record`), !(await e.voice.toggle()))) {
        let e = window.isSecureContext
          ? `Mic-এর permission দে, browser setting থেকে`
          : `Mic চালাইতে https link লাগবো`;
        (n.hint(e, 5), (j(`lobby-note`).textContent = e));
      }
    }
    async share() {
      let e = this.o.room.lobby?.code ?? ``;
      try {
        await navigator.share({
          title: `পাড়ার ক্রিকেট`,
          text: `${k.ask} Link-এ চাপ দে, সোজা আমার room-এ ঢুইকা যাবি। Code: ${e}`,
          url: this.link(e),
        });
      } catch (e) {
        e.name !== `AbortError` && (await this.copy());
      }
    }
    async copy() {
      let e = j(`copy`),
        t = this.link(this.o.room.lobby?.code ?? ``);
      try {
        (await navigator.clipboard.writeText(t),
          (e.textContent = `Copy হইছে!`),
          setTimeout(() => (e.textContent = this.copyText), 2e3));
      } catch {
        j(`lobby-note`).textContent = t;
      }
    }
  },
  pa = (e, t, n) => (e && e in t ? e : n),
  ma = () => {
    let e = S.get(`place`);
    return ni(e) ? e : ti;
  },
  ha = class {
    o;
    choice = {
      outfit: Math.min(
        4,
        Math.max(0, Math.trunc(Number(S.get(`outfit`))) || 0),
      ),
      place: ma(),
      outfitColor: Math.min(5, Math.max(0, Math.trunc(Number(S.get(`outfitColor`))) || 0)),
      size: 1,
      level: pa(S.get(`level`), mn, A.defaultDifficulty),
      points: A.defaultPoints,
      assist: pa(S.get(`assist`), hn, A.defaultAssist),
    };
    intro;
    howTo = new si();
    rooms;
    constructor(e) {
      ((this.o = e),
        (this.intro = new cr(e.audio)),
        this.ask(),
        (this.rooms = new fa({
          match: e.match,
          room: e.room,
          hud: e.hud,
          audio: e.audio,
          howTo: this.howTo,
          choice: this.choice,
          loaded: e.loaded,
          show: (e) => this.show(e),
          ready: (e, t) => this.ready(e, t),
          menu: () => e.entered(),
          leave: (e) => this.leave(e),
        })),
        this.options(),
        this.buttons(),
        this.resultScreen());
    }
    async begin() {
      (P || !(await this.rooms.door())) && this.intro.begin();
    }
    ask() {
      this.o.match.on(`start`, ({ demo: e }) => !e && this.intro.hush());
      let e = j(`no`),
        t = [`না`, `ধরতে পারবি না!`, `খেলতেই হইবো!`, `আরে হ চাপ!`, `ভীতু নাকি?`],
        n = 0,
        r = k.ask,
        { audio: i, voice: a } = this.o,
        o = (i) => {
          (i.preventDefault(),
            (e.textContent = t[++n % t.length]),
            (e.style.cssText = `position:fixed;min-width:0;font-size:22px;padding:6px 16px`),
            (e.style.left = `${E(10, innerWidth - e.offsetWidth - 10)}px`),
            (e.style.top = `${E(innerHeight * 0.3, innerHeight - 90)}px`),
            this.intro.hush(),
            a.play(r, `shout`));
        };
      (e.addEventListener(`pointerdown`, o),
        e.addEventListener(`pointerenter`, (e) => {
          e.pointerType === `mouse` && o(e);
        }),
        e.addEventListener(`click`, (e) => {
          e.detail === 0 && o(e);
        }),
        (j(`yes`).onclick = () => {
          (i.unlock(),
            a.has(r) && (this.intro.hush(), a.play(r, `shout`)),
            this.o.entered());
        }));
    }
    options() {
      let e = this.choice,
        t = () =>
          ua(j(`more-now`), [
            ca(e.points),
            sa(e.size),
            `বট: ${mn[e.level].short}`,
          ]),
        n = (e, n) => {
          (S.set(e, String(n)), t());
        },
        r = () => {
          let t = L[e.place].outfits,
            pv = () => {
              let o = t[e.outfit] ?? t[0],
                img = j(`outfit-preview-img`);
              ((img.src = o.portrait),
                (img.style.borderColor = OC[e.outfitColor][1]),
                (img.style.boxShadow = `0 0 0 5px ${OC[e.outfitColor][1]}`),
                (j(`outfit-preview-label`).textContent = o.label + (e.outfitColor < 5 ? ` · ${OC[e.outfitColor][0]}` : ``)));
            },
            cols = () => {
              j(`c-outfit-color`).replaceChildren(
                ...OC.map(([label, dot], idx) => {
                  let b = M(`button`, ``, ``);
                  return (
                    (b.type = `button`),
                    (b.title = label),
                    b.setAttribute(`aria-label`, label),
                    b.setAttribute(`aria-pressed`, String(e.outfitColor === idx)),
                    (b.style.background = dot),
                    (b.onclick = () => {
                      ((e.outfitColor = idx), n(`outfitColor`, idx), cols(), pv());
                    }),
                    b
                  );
                }),
              );
            };
          (_n(
            j(`c-outfit`),
            t.map((e, t) => [t, e.label, e.portrait]),
            () => e.outfit,
            (t) => {
              ((e.outfit = t), n(`outfit`, t), pv());
            },
          ),
            pv(),
            cols());
        };
      (r(),
        _n(
          j(`c-place`),
          la,
          () => e.place,
          (t) => {
            ((e.place = t), n(`place`, t), r(), this.show(t));
          },
        ),
        I(
          j(`c-size`),
          [
            [1, sa(1)],
            [2, sa(2)],
          ],
          () => e.size,
          (n) => {
            ((e.size = n), t());
          },
        ),
        I(
          j(`c-level`),
          Object.entries(mn).map(([e, t]) => [e, t.label]),
          () => e.level,
          (t) => {
            ((e.level = t), n(`level`, t));
          },
        ),
        I(
          j(`c-points`),
          A.points.map((e) => [e, ca(e)]),
          () => e.points,
          (n) => {
            ((e.points = n), t());
          },
        ),
        I(
          j(`c-assist`),
          Object.entries(hn).map(([e, t]) => [e, t.label]),
          () => e.assist,
          (t) => {
            ((e.assist = t), (this.o.match.assist = t), n(`assist`, t));
          },
        ),
        (this.o.match.assist = e.assist),
        t());
      for (let e of document.querySelectorAll(`details`))
        e.ontoggle = () =>
          e.open && e.scrollIntoView({ block: `nearest`, behavior: `smooth` });
      if (P) {
        for (let e of [`friends`, `mic`]) j(e).hidden = !0;
        j(`preview-note`).hidden = !1;
      }
    }
    async show(e) {
      let { match: t, room: n } = this.o;
      await this.o.loaded;
      try {
        await this.o.scene(e);
      } catch {
        return;
      }
      t.demo &&
        e === (n.lobby?.place ?? this.choice.place) &&
        t.place !== e &&
        this.o.demo();
    }
    async ready(e, t) {
      let n = t.textContent,
        r = setTimeout(() => (t.textContent = `মাঠ সাজাইতেছি...`), 200);
      (await this.o.scene(e).catch(() => void 0),
        clearTimeout(r),
        (t.textContent = n));
    }
    open(e = ``) {
      let t = j(`menu-error`);
      ((t.textContent = e),
        (t.hidden = !e),
        this.cleanHome(),
        F(`s-menu`),
        (j(`career-line`).textContent = careerText(careerLoad())));
    }
    // court12: Home is ONE screen. Name/place/outfit/settings live only in
    // panels. This also repairs a stale cached pre-court11 HTML page: if the
    // panels are missing, build them and move the legacy sections inside,
    // then hide every other direct child of the menu form.
    cleanHome() {
      let menu = j(`s-menu`),
        form = j(`menu`);
      menu.classList.add(`menu-clean`);
      menu.style.overflow = `hidden`;
      form.classList.add(`menu-main`);
      form.style.overflow = `hidden`;
      let header = menu.querySelector(`header`),
        career = document.getElementById(`career-line`);
      if (header && career && !header.contains(career)) header.append(career);
      let makePanel = (key, title) => {
        let panel = document.getElementById(`panel-${key}`);
        if (!panel) {
          panel = document.createElement(`section`);
          panel.className = `menu-sheet`;
          panel.id = `panel-${key}`;
          panel.hidden = true;
          panel.innerHTML =
            `<div class="sheet-head"><h2>${title}</h2>` +
            `<button class="sheet-close" type="button" data-close-panel>হইছে</button></div>` +
            `<div class="sheet-body"></div>`;
          form.append(panel);
        }
        return panel;
      };
      let outfitPanel = makePanel(`outfit`, `পোশাক`),
        placePanel = makePanel(`place`, `জায়গা ও খেলা`),
        outfitBody = outfitPanel.querySelector(`.sheet-body`),
        placeBody = placePanel.querySelector(`.sheet-body`);
      let moveIn = (el, body) => {
        if (el && body && !body.contains(el)) body.append(el);
      };
      let nameInput = document.getElementById(`name`);
      moveIn(nameInput?.closest(`div`) || nameInput, outfitBody);
      moveIn(document.getElementById(`fs-outfit`), outfitBody);
      moveIn(document.getElementById(`voices`), outfitBody);
      moveIn(document.getElementById(`fs-place`), placeBody);
      let settings = document
        .getElementById(`c-points`)
        ?.closest(`.stack,fieldset`);
      moveIn(settings, placeBody);
      moveIn(document.getElementById(`more-now`), placeBody);
      let allowed = new Set([
        `instant`,
        `preview-note`,
        `menu-error`,
        `about`,
        `panel-outfit`,
        `panel-place`,
        `solo`,
        `friends`,
      ]);
      for (let el of [...form.children]) {
        if (
          allowed.has(el.id) ||
          el.classList.contains(`menu-row`) ||
          el.classList.contains(`menu-spacer`)
        )
          continue;
        el.hidden = true;
        el.style.display = `none`;
      }
      j(`solo`).hidden = true;
      j(`friends`).hidden = true;
      this.menuPanel(null);
    }
    menuPanel(e) {
      for (let t of [`outfit`, `place`]) {
        let n = e === t,
          panel = j(`panel-${t}`);
        panel.hidden = !n;
        panel.classList.toggle(`open`, n);
        j(`go-${t}`).setAttribute(`aria-expanded`, String(n));
      }
    }
    buttons() {
      let { room: e, referee: t, studio: n, audio: r } = this.o,
        i = this.choice;
      this.cleanHome();
      ((j(`solo`).onclick = async () => {
        (r.unlock(),
          e.close(),
          (j(`solo`).disabled = !0, j(`instant`).disabled = !0),
          await Promise.all([
            this.ready(i.place, j(`instant`)),
            this.howTo.show(`বুঝছি, খেলা শুরু!`, i.points),
          ]),
          (j(`solo`).disabled = !1, j(`instant`).disabled = !1),
          F(null),
          t.start({
            humans: [
              {
                id: e.selfId,
                name: this.rooms.player || `আমি`,
                outfit: i.outfit,
                team: 0,
              },
            ],
            size: i.size,
            target: i.points,
            difficulty: i.level,
            place: i.place,
          }));
      }),
        (j(`instant`).onclick = () => j(`solo`).click()),
        (j(`friends2`).onclick = () => j(`friends`).click()),
        document.getElementById(`go-howto`) &&
          (j(`go-howto`).onclick = () => void this.howTo.open(`বুঝছি!`, 1)),
        document.getElementById(`menu-share`) &&
          (j(`menu-share`).onclick = (e) => void paraShare(e.currentTarget)),
        (j(`go-outfit`).onclick = () => this.menuPanel(j(`panel-outfit`).hidden ? `outfit` : null)),
        (j(`go-place`).onclick = () => this.menuPanel(j(`panel-place`).hidden ? `place` : null)),
        document.querySelectorAll(`[data-close-panel]`).forEach((e) => {
          e.onclick = () => this.menuPanel(null);
        }),
        (j(`friends`).onclick = () => {
          (r.unlock(), this.rooms.friends());
        }),
        oi(() => this.open()),
        (j(`voices`).onclick = () => {
          (this.intro.hush(), n.open());
        }),
        (j(`menu`).onsubmit = (e) => {
          (e.preventDefault(), j(`name`).blur());
        }));
    }
    resultScreen() {
      let { match: e, room: t, hud: n, referee: r, card: i } = this.o;
      (e.on(`over`, ({ win: r }) => {
        if (e.demo) return;
        let a = e.me?.team ?? 0,
          o = r === a,
          s = k.over;
        ((j(`over-title`).textContent = o ? s.win : s.lose),
          (j(`over-score`).textContent =
            `${O(e.score[a])}/${O(e.wickets?.[a] || 0)} (${O(Math.floor((e.balls?.[a] || 0) / 6))}.${O((e.balls?.[a] || 0) % 6)} ওভার) — ${O(e.score[+(a === 0)])}/${O(e.wickets?.[+(a === 0)] || 0)}`),
          (j(`over-text`).textContent = o ? s.winText : s.loseText),
          (j(`over-career`).textContent = careerText(careerSave(o, i.stats.longest))),
          (j(`again`).hidden = !t.isHost));
        let c = i.collect(r);
        setTimeout(() => {
          e.phase === `over` && !e.demo && (n.show(!1), F(`s-over`), i.show(c));
        }, 1100);
      }),
        document.getElementById(`over-share`) &&
          (j(`over-share`).onclick = (ev) => {
            let a = e.me?.team ?? 0;
            void paraShare(
              ev.currentTarget,
              ` আমি ${O(e.score[a])}/${O(e.wickets?.[a] || 0)} করছি, আমারে হারাইতে পারবি?`,
            );
          }),
        (j(`again`).onclick = () => {
          (F(null), t.online ? t.begin() : r.setup && r.start(r.setup));
        }),
        (j(`over-leave`).onclick = () => this.leave()));
      let a = 0;
      j(`quit`).onclick = () => {
        if (performance.now() - a < 2500) return this.leave();
        ((a = performance.now()), n.hint(`সত্যি বাইর হবি? আবার চাপ`, 2.5));
      };
    }
    leave(e = ``) {
      let { room: t, match: n, hud: r } = this.o;
      (r.show(!1),
        n.stop(),
        t.close(),
        this.rooms.left(),
        this.open(e),
        this.o.demo());
    }
  };
var PARA_URL = `https://mehedibhuiyanofficial.github.io/para-cricket/`;
async function paraShare(btn, extra = ``) {
  let text = `পাড়ার ক্রিকেট খেলবি? টেপ-টেনিস বল, ছক্কা আর চাচার বকা — browser-এই চলে, install লাগে না!${extra}`;
  try {
    if (!navigator.share) throw 0;
    await navigator.share({ title: `পাড়ার ক্রিকেট`, text, url: PARA_URL });
    return;
  } catch (e) {
    if (e?.name === `AbortError`) return;
  }
  let full = `${text}\n${PARA_URL}`;
  try {
    await navigator.clipboard.writeText(full);
  } catch {
    let ta = document.createElement(`textarea`);
    ((ta.value = full), document.body.append(ta), ta.select(),
      document.execCommand?.(`copy`), ta.remove());
  }
  if (btn) {
    let old = btn.innerHTML;
    ((btn.textContent = `Link copy হইছে!`),
      setTimeout(() => (btn.innerHTML = old), 2200));
  }
}
function ga(e) {
  try {
    return !P && !!navigator.canShare?.({ files: [e] });
  } catch {
    return !1;
  }
}
async function _a(e, text) {
  try {
    return (await navigator.share({ files: [e], text, title: `পাড়ার ক্রিকেট` }), `done`);
  } catch (e) {
    return e.name === `AbortError` ? `cancelled` : `failed`;
  }
}
async function eo(e) {
  if (P) return to(e);
  let t = document.createElement(`a`),
    n = URL.createObjectURL(e);
  return (
    (t.href = n),
    (t.download = e.name),
    document.body.append(t),
    t.click(),
    t.remove(),
    setTimeout(() => URL.revokeObjectURL(n), 6e4),
    `done`
  );
}
async function to(e) {
  try {
    let t = await window.claude?.use(`downloads`);
    return t ? (await t.save({ filename: e.name, data: e }), `done`) : `failed`;
  } catch (e) {
    return e.code === `declined` ? `cancelled` : `failed`;
  }
}
var no = 9.81,
  ro = 17,
  io = no / (ro * ro),
  ao = 0.04,
  z = 1 / 120;
function oo(e, t, spin = 0) {
  // Para cricket ball path: gravity + light drag + pitch bounce/roll.
  // path.end stays the FIRST landing (rules), path continues bouncing.
  // spin: leg/off-spin turn — slight drift in the air, sharp turn
  // off the pitch after the first bounce.
  let [n, r, i] = e,
    [a, o, s] = t,
    u = [n, r, i],
    first = null,
    bounceAt = -1;
  for (let step = 1; step < 1200; step++) {
    let drag = io * Math.hypot(a, o, s) * z;
    ((a -= a * drag), (o -= o * drag + no * z), (s -= s * drag));
    if (spin && (!first || step * z - bounceAt < 0.35))
      a += spin * (first ? 7.5 : 0.5) * z;
    ((n += a * z), (r += o * z), (i += s * z));
    if (r <= ao && o < 0) {
      r = ao;
      if (!first) { first = [n, r, i]; bounceAt = step * z; }
      if (Math.abs(o) > 1.15) {
        // tape-tennis bounce: lively up, friction slows horizontal travel
        o = -o * 0.62; a *= 0.82; s *= 0.82;
      } else {
        // roll out briefly, then stop
        o = 0; a *= 0.86; s *= 0.86;
        if (Math.hypot(a, s) < 0.35 || step * z - bounceAt > 0.8) {
          u.push(n, r, i); break;
        }
      }
    }
    if (first && step * z - bounceAt > 0.85) { u.push(n, r, i); break; }
    u.push(n, r, i);
  }
  return so(u, bounceAt, first);
}
function so(e, t = -1, first = null) {
  let n = e.length / 3;
  return {
    points: Float32Array.from(e),
    count: n,
    duration: (n - 1) * z,
    end: first ?? [e[e.length - 3], e[e.length - 2], e[e.length - 1]],
    bounce: t,
  };
}
function co(e, t, n) {
  let r = Math.max(0, Math.min(e.count - 1, t / z)),
    i = Math.min(r | 0, Math.max(0, e.count - 2)),
    a = r - i,
    o = i * 3,
    s = e.points,
    c = Math.min(o + 3, s.length - 3);
  return (
    (n[0] = s[o] + (s[c] - s[o]) * a),
    (n[1] = s[o + 1] + (s[c + 1] - s[o + 1]) * a),
    (n[2] = s[o + 2] + (s[c + 2] - s[o + 2]) * a),
    n
  );
}
function lo(e, t, n, r) {
  let i = 0,
    a = e,
    o = Math.cos(n) * t,
    s = Math.sin(n) * t,
    c = 9;
  for (let e = 0; e < 900; e++) {
    let e = io * Math.hypot(o, s) * z;
    ((o -= o * e), (s -= s * e + no * z));
    let t = i,
      n = a;
    if (
      ((i += o * z),
      (a += s * z),
      t < r && i >= r && (c = n + (a - n) * ((r - t) / (i - t))),
      a <= ao)
    )
      break;
  }
  return [i, i < r ? -1 : c];
}
function uo(e, t, n, r) {
  let i = 1,
    a = 95;
  for (let o = 0; o < 22; o++) {
    let o = (i + a) / 2;
    lo(e, o, n, r)[0] < t ? (i = o) : (a = o);
  }
  return a;
}
var fo = {
  clear: () => 0.18,
  drop: () => 0.16,
  bowlLong: () => -0.03,
  bowlShort: () => 0.1,
  bowlYorker: () => -0.12,
  bowlFast: () => -0.09,
  bowlSlow: () => 0.22,
  bowlSpin: () => 0.16,
};
function po(e, t, n, r, i, a) {
  // Aim at first landing only; no net to clear in cricket.
  let o = t - e[0], s = n - e[2], c = Math.max(0.1, Math.hypot(o, s)), u = e[1];
  let f = r === `slog` ? 0.34 : r === `drive` ? 0.1 : fo[r](u > 1.7);
  let p = uo(u, c, f, c);
  p = Math.min(p, 42);
  let m = (Math.cos(f) * p) / c;
  return [o * m, Math.sin(f) * p, s * m];
}
var mo = class {
  m;
  slogs = 0;
  fastest = 0;
  longest = 0;
  ammu = !1;
  uncle = !1;
  constructor(e) {
    ((this.m = e),
      e.on(`start`, () => {
        ((this.slogs = this.fastest = this.longest = 0),
          (this.ammu = this.uncle = !1));
      }),
      e.on(`hit`, ({ flight: t, by: n }) => {
        if (
          ((this.longest = Math.max(this.longest, e.shots)),
          n !== e.me || t.kind !== `slog`)
        )
          return;
        this.slogs++;
        let r = t.path.points,
          i = Math.hypot(r[3] - r[0], r[4] - r[1], r[5] - r[2]) / z;
        this.fastest = Math.max(this.fastest, Math.round(i * 3.6));
      }),
      e.on(`uncle`, () => (this.uncle = !0)),
      e.on(`ammu`, ({ player: t }) => {
        t === e.me && (this.ammu = !0);
      }));
  }
  card(e) {
    let { me: t, players: n, score: r } = this.m;
    if (!t || this.m.demo) return null;
    let i = ({ name: e, outfit: t, team: n }) => ({
        name: e,
        outfit: t,
        team: n,
      }),
      a = n
        .filter((p) => p.team === e)
        .sort((e, n) => Number(n === t) - Number(e === t)),
      o = e === 0 ? [r[0], r[1]] : [r[1], r[0]];
    return {
      win: t.team === e,
      winners: a.map(i),
      losers: n.filter((t) => t.team !== e).map(i),
      score: o,
      myScore: [r[t.team], r[1-t.team]],
      career: careerLoad(),
      slogs: this.slogs,
      fastest: this.fastest,
      longest: this.longest,
      stamp: ho(o, this.slogs, this.ammu, this.uncle),
      place: this.m.place,
    };
  }
};
function ho([e, t], n, r, i = !1) {
  return t === 0
    ? `zero`
    : e - t <= 2
      ? `close`
      : r
        ? `ammu`
        : e >= t * 2
          ? `crush`
          : i
            ? `uncle`
            : n >= e * 0.6
              ? `slog`
              : `usual`;
}
var go = `modulepreload`,
  _o = function (e, t) {
    return new URL(e, t).href;
  },
  es = {},
  ts = {},
  ns = function (e) {
    return e.pathname.endsWith(`.css`);
  },
  rs = function (e, t, n) {
    if (t in e) return e[t];
    let r = n();
    if (!r) {
      e[t] = void 0;
      return;
    }
    let i = r.then(
      () => {
        e[t] = void 0;
      },
      (n) => {
        throw (delete e[t], n);
      },
    );
    return ((e[t] = i), i);
  },
  is = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e,
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      r = (function (e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      })(
        t
          .map((t) => {
            var r;
            t = _o(t, n);
            let i =
                ((r = t),
                import.meta.resolve
                  ? new URL(import.meta.resolve(r))
                  : new URL(r, import.meta.url)),
              o = ns(i);
            return rs(es, i.href, () => {
              if (e === void 0) {
                e = { all: new Set(), styles: new Set() };
                let t = document.getElementsByTagName(`link`);
                for (let n = t.length - 1; n >= 0; n--) {
                  let r = t[n];
                  (e.all.add(r.href),
                    r.rel === `stylesheet` && e.styles.add(r.href));
                }
              }
              let t = o ? e.styles : e.all,
                n = o ? ts[i.href] : void 0;
              if (!n && t.has(i.href)) return;
              let r = document.createElement(`link`);
              if (
                ((r.rel = o ? `stylesheet` : go),
                o || (r.as = `script`),
                (r.crossOrigin = ``),
                (r.href = i.href),
                a && r.setAttribute(`nonce`, a),
                n && delete ts[i.href],
                n?.isConnected
                  ? n.replaceWith(r)
                  : document.head.appendChild(r),
                o)
              )
                return new Promise((e, t) => {
                  let n = (a) => {
                    (r.removeEventListener(`load`, n),
                      r.removeEventListener(`error`, n),
                      a.type === `error`
                        ? ((ts[i.href] = r),
                          t(Error(`Unable to preload CSS for ${i}`)))
                        : e(a));
                  };
                  (r.addEventListener(`load`, n),
                    r.addEventListener(`error`, n));
                });
            });
          })
          .filter((e) => e !== void 0),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
        throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  };
function as() {
  let e = `Developed By Mehedi Bhuiyan`;
  return !P && !/^(localhost|\d+\.\d+\.\d+\.\d+)(:|$)/.test(e)
    ? e.replace(/^www\./, ``)
    : new Date().toLocaleDateString(`bn-BD`, {
        day: `numeric`,
        month: `long`,
        year: `numeric`,
      });
}
var os = class {
    stats;
    box = j(`card`);
    img = j(`card-img`);
    file = null;
    data = null;
    round = 0;
    constructor(e) {
      ((this.stats = new mo(e)),
        e.on(`start`, () => this.clear()),
        (j(`card-share`).onclick = () => void this.share()),
        (j(`card-save`).onclick = () => void this.save()));
      let t = () => {
        this.box.classList.toggle(`full`);
      };
      ((this.img.onclick = t),
        (this.img.onkeydown = (e) => {
          (e.key === `Enter` ||
            (e.key === `Escape` && this.box.classList.contains(`full`))) &&
            t();
        }));
    }
    collect(e) {
      return this.stats.card(e);
    }
    async show(e) {
      if ((this.clear(), !e)) return;
      this.data = e;
      let t = this.round;
      ((this.box.hidden = !1),
        this.screen.classList.add(`with-card`),
        this.screen.classList.toggle(`guest`, !!j(`again`).hidden),
        await new Promise((e) => setTimeout(e, 60)));
      try {
        let { drawCard: n } = await is(
            async () => {
              let { drawCard: e } = await import(`./card-YVIi3cKi.js?v=para-judgefix2`);
              return { drawCard: e };
            },
            [],
            import.meta.url,
          ),
          r = await n(e, as()),
          i = await new Promise((e) => r.toBlob(e, `image/jpeg`, 0.92));
        if (t !== this.round) return;
        if (!i) throw Error(`no picture`);
        ((this.file = new File([i], `para-cricket-${e.score.join(`-`)}.jpg`, {
          type: `image/jpeg`,
        })),
          (this.img.src = URL.createObjectURL(i)),
          (this.img.alt = `${e.win?`জেতার`:`হারার`} কার্ড: ${e.winners.map((e) => e.name).join(`, `)} ${O(e.score.join(`-`))} ${e.losers.map((e) => e.name).join(`, `)}`),
          (this.img.hidden = !1),
          (j(`card-wait`).hidden = !0),
          (j(`card-actions`).hidden = !1),
          (j(`card-share`).hidden = !ga(this.file)),
          this.note(
            P
              ? `এই preview-তে share চলে না, site deploy করলে চলবে। এখন ছবি নামাইয়া দেখ।`
              : ``,
          ));
      } catch (e) {
        (console.error(`victory card`, e), t === this.round && this.clear());
      }
    }
    get screen() {
      return j(`s-over`);
    }
    note(e) {
      j(`card-note`).textContent = e;
    }
    clear() {
      (this.round++,
        this.img.src && URL.revokeObjectURL(this.img.src),
        this.img.removeAttribute(`src`),
        (this.file = null),
        (this.data = null),
        (this.img.hidden = this.box.hidden = j(`card-actions`).hidden = !0),
        (j(`card-wait`).hidden = !1),
        this.box.classList.remove(`full`),
        this.screen.classList.remove(`with-card`),
        this.note(``));
    }
    async share() {
      if (!this.file) return;
      let d=this.data||{}, link=location.origin+location.pathname, cap=(d.win?`জিতছি রে! ${O((d.myScore||d.score||[]).join(`-`))} — আমারে হারাইতে পারবি?`:`হাইরা গেছি ${O((d.myScore||d.score||[]).join(`-`))} — প্রতিশোধের দান খেলবি?`)+`\nপাড়ার ক্রিকেট `+link;
      let e = await _a(this.file, cap);
      (e === `done` && nr(`card_share`),
        e === `failed` &&
          (this.note(`Share খুলল না। ছবি নামাইয়া দিয়া দে।`),
          j(`card-save`).focus()));
    }
    async save() {
      if (!this.file) return;
      let e = await eo(this.file);
      e !== `cancelled` &&
        (e === `done` && nr(`card_save`),
        this.note(
          e === `failed` || N
            ? `ছবি না নামলে কার্ডের উপর আঙুল চাইপা ধর, save করার option আইবো।`
            : `Downloads folder-এ দেখ।`,
        ));
    }
  },
  ss = class {
    map = new Map();
    on(e, t) {
      let n = this.map.get(e);
      return (
        n || this.map.set(e, (n = new Set())),
        n.add(t),
        () => n.delete(t)
      );
    }
    emit(e, t) {
      this.map.get(e)?.forEach((e) => e(t));
    }
  },
  B = (e) => (e === 0 ? 1 : -1),
  cs = (e) => +(e === 0);
function ls(e, t, n, r, i = 2.15) {
  let a = B(t.team),
    o = e.path.points,
    s = null,
    c = 1 / 0;
  for (let l = Math.ceil(e.t / z); l < e.path.count; l += 3) {
    let u = o[l * 3],
      d = o[l * 3 + 1],
      f = o[l * 3 + 2];
    if (f * a < 0.35 || d > i || d < 0.35) continue;
    let p =
        Math.max(0, Math.hypot(u - t.x, f - t.z) - 0.7) / n - (l * z - e.t) / r,
      m = { t: l * z, x: u, y: d, z: f };
    if (p <= 0) return m;
    p < c && ((c = p), (s = m));
  }
  return s;
}
var V = (e, t, n) => co(e.path, t, n),
  us = class {
    id;
    name;
    outfit;
    team;
    bot;
    x = 0;
    z = 0;
    vx = 0;
    vz = 0;
    netX = 0;
    netZ = 0;
    cooldown = 0;
    lunge = 0;
    jump = 9;
    pending = null;
    plan = null;
    walk = null;
    slide = null;
    constructor(e) {
      ((this.id = e.id),
        (this.name = e.name),
        (this.outfit = e.outfit),
        (this.team = e.team),
        (this.bot = e.bot));
    }
  };
function ds(e, t, n, r) {
  let i = t - e.x,
    a = n - e.z,
    o = Math.hypot(i, a);
  if (o < 0.06) return [0, 0];
  let s = Math.min(r, o * 9);
  return [(i / o) * s, (a / o) * s];
}
  // Para field half-widths: shot placement uses the boundary rope
  // (x +-4.45); 1v1 shots stay a touch narrower than 2v2.
var H = { half: 7.95, singles: 3.1, doubles: 3.45 },
  fs = (e) => (e === 1 ? H.singles : H.doubles),
  ps = (e) => (e % 2 == 0 ? `R` : `L`),
  ms = (e) => (e === `R` ? 1 : -1);
function ec(e) {
  // Cricket spots: bowler at his crease, striker at the far crease,
  // non-striker beside the bowler's stumps, spare bowler-side player
  // fields at mid-off/mid-on.
  let t=B(e.bowling),r={};
  for(let i of e.ids[e.bowling]) r[i]=i===e.bowler?[0,t*5.15]:[-2.05,t*2.6];
  for(let i of e.ids[cs(e.bowling)]) r[i]=i===e.striker?[0,-t*5.15]:[1.55,t*4.85];
  return r;
}

// PARA_RULES_START
// Pure para (tape-tennis) cricket rules: no DOM/three.js, node-testable.
// Fielder homes are off the pitch (|x|>=0.95 keeper behind stumps, rest
// |x|>=2.05); the two nearest chase the landing spot after a reaction
// delay, which is exactly what the 3D fielders animate, so catch/run-out
// calls match what the player sees.
var paraFieldHomes = (bowling) => {
    let s = bowling === 0 ? 1 : -1;
    return [
      [0.95, -s * 6.3], // keeper, behind the stumps
      [-3.3, -s * 2.6], // square leg / point
      [3.3, -s * 0.9], // cover / point
      [2.05, s * 2.6], // mid-off
      [-2.05, s * 2.6], // mid-on
      [2.75, s * 5.45], // long-off
      [-2.75, s * 5.45], // long-on
    ];
  },
  paraFielderSpots = (bowling, end, flightTime) => {
    let homes = paraFieldHomes(bowling);
    if (!end) return homes;
    let order = homes
      .map((h, i) => [Math.hypot(h[0] - end[0], h[1] - end[2]), i])
      .sort((a, b) => a[0] - b[0]),
      reach = Math.min(0.65, Math.max(0, (flightTime ?? 1.2) - 0.5) * 1.6);
    return homes.map((h, i) => {
      let rank = order.findIndex((o) => o[1] === i);
      if (rank > 1) return h;
      let d = Math.hypot(end[0] - h[0], end[2] - h[1]);
      if (d < 1e-6) return h;
      let step = Math.min(d, reach * (rank ? 0.65 : 1));
      return [h[0] + ((end[0] - h[0]) / d) * step, h[1] + ((end[2] - h[1]) / d) * step];
    });
  },
  // One delivery -> runs/extra/legal/wicket/why/freeHit(next ball).
  // Bowl: end is first bounce. Wide is judged by the line at the
  // stumps (o.stumpX when supplied, else bounce line); bowled only
  // when a missed straight ball is full enough to hit the stumps.
  // Shot: kind drop=defence, clear/drive=drive, slog=big shot.
  // Boundary always beats catch. Defence never boundaries/run-outs.
  paraOutcome = (o) => {
    let runs = 0, extra = 0, legal = !0, wicket = !1, why = `dot`,
      freeHit = !!o.freeHit, near = 1 / 0, attempted = 0;
    if (o.bowl) {
      let lineX = Math.abs(o.stumpX ?? o.end[0]),
        depth = Math.abs(o.end[2]);
      if (o.delivery?.noball) {
        extra = 1; legal = !1; why = `noball`; freeHit = !0;
      } else if (lineX > 0.95) {
        extra = 1; legal = !1; why = `wide`; // free hit carries over a wide
      } else if (lineX <= 0.32 && depth >= 3.9) {
        wicket = !freeHit; why = freeHit ? `dot` : `bowled`; freeHit = !1;
      } else {
        why = `dot`; freeHit = !1;
      }
      return { runs, extra, legal, wicket, why, freeHit, near, attempted };
    }
    let depth = Math.abs(o.end[2]), wideShot = Math.abs(o.end[0]),
      q = Math.max(0, Math.min(1, o.quality ?? 0.75)),
      rope = (p) => Math.hypot(p[0] / 4.45, p[2] / 7.95),
      over = rope(o.end) >= 1,
      rolled = !over && o.rollEnd && rope(o.rollEnd) >= 1,
      gap = depth > 4.2 || wideShot > 2.4;
    if (o.kind === `drop`) {
      // Defence: kill the ball. Middled = safe single into a gap or
      // dot straight to a fielder; mistimed = dot. No boundary.
      runs = q >= 0.45 && gap ? 1 : 0;
    } else if (over) {
      runs = o.kind === `slog` && q > 0.55 ? 6 : 4;
    } else if (rolled) {
      runs = 4;
    } else if (q < 0.3) {
      runs = q < 0.16 ? 0 : 1; // edge / nurdle
    } else if (q < 0.55) {
      runs = gap ? 2 : 1;
    } else {
      runs = gap ? 2 : 1;
    }
    attempted = runs;
    why = runs === 6 ? `six` : runs === 4 ? `four` : runs === 2 ? `runs2` : runs === 1 ? `runs1` : `dot`;
    let spots = [...paraFielderSpots(o.bowling, o.end, o.flightTime), ...(o.players || [])],
      homes = [...paraFieldHomes(o.bowling), ...(o.players || [])];
    near = Math.min(...spots.map((p) => Math.hypot(p[0] - o.end[0], p[1] - o.end[2])));
    let nearHome = Math.min(...homes.map((p) => Math.hypot(p[0] - o.end[0], p[1] - o.end[2]))),
      // Only an airborne mistimed/big shot can be caught. A middled
      // drive along the ground and a defence cannot.
      lofted = o.kind === `slog` ? !0 : o.kind === `clear` || o.kind === `drive` ? q < 0.62 : !1,
      caughtBall = runs < 4 && lofted && nearHome < 0.58;
    if (caughtBall && !freeHit && !o.delivery?.noball) {
      wicket = !0; why = `caught`; runs = 0; attempted = 0;
    } else if (caughtBall) {
      runs = 0; attempted = 0; why = o.delivery?.noball ? `noball` : `dot`;
    } else if (
      o.kind !== `drop` &&
      ((attempted === 2 && near < 0.48) ||
        (attempted === 1 && q < 0.55 && near < 0.34))
    ) {
      // Run-out only on a risky run: second run into a close fielder,
      // or a mistimed quick single straight at one.
      wicket = !0; why = `runout`; runs = Math.max(0, attempted - 1);
    }
    if (o.delivery?.noball) {
      extra = 1; legal = !1; freeHit = !0;
      if (runs >= 4) why = runs === 6 ? `noball-six` : `noball-four`;
      else if (why !== `runout`) why = `noball`;
    } else {
      freeHit = !1;
    }
    return { runs, extra, legal, wicket, why, freeHit, near, attempted };
  },
  paraBn = (n) => String(n).replace(/\d/g, (d) => `০১২৩৪৫৬৭৮৯`[Number(d)]),
  paraMatchStep = (st, out) => {
    let bat = 1 - st.bowling,
      score = [...st.score], wickets = [...st.wickets], balls = [...st.balls],
      boundaries = [...(st.boundaries || [0, 0])];
    score[bat] += out.runs + out.extra;
    if ([`four`, `six`, `noball-four`, `noball-six`].includes(out.why)) boundaries[bat]++;
    if (out.wicket) wickets[bat]++;
    if (out.legal) balls[bat]++;
    let overDone = out.legal && balls[bat] > 0 && balls[bat] % 6 === 0,
      inningsDone = wickets[bat] >= st.wicketLimit || balls[bat] >= st.oversLimit * 6,
      chaseWin = st.innings === 1 && !!st.targetRuns && score[bat] >= st.targetRuns,
      next = {
        score, wickets, balls, boundaries, freeHit: out.freeHit,
        innings: st.innings, oversLimit: st.oversLimit,
        wicketLimit: st.wicketLimit, targetRuns: st.targetRuns,
        bowling: st.bowling, superOver: !!st.superOver, reset: !1,
        event: `bowl`, win: null, overDone, inningsDone, chaseWin,
        // Strike changes on completed odd runs and at over end.
        // Extras alone do not cross the batters in this game.
        strikeDelta: inningsDone || chaseWin ? 0 : (out.runs % 2) + (overDone ? 1 : 0) + (out.wicket ? 1 : 0),
        turnDelta: overDone && !inningsDone && !chaseWin ? 1 : 0,
        note: overDone && !inningsDone && !chaseWin ? `ওভার শেষ! বোলার বদল` : ``,
        bowlNote: ``,
      };
    if (chaseWin) {
      next.event = `over`; next.win = bat; next.freeHit = !1;
    } else if (!inningsDone) {
    } else if (st.innings === 0) {
      next.innings = 1;
      next.targetRuns = score[bat] + 1;
      next.bowling = bat;
      next.freeHit = !1;
      next.bowlNote = `ইনিংস শেষ! লক্ষ্য ${paraBn(next.targetRuns)} রান`;
    } else if (score[0] === score[1]) {
      next.score = [0, 0]; next.wickets = [0, 0]; next.balls = [0, 0];
      next.boundaries = [0, 0]; next.reset = !0;
      next.innings = 0; next.oversLimit = 1; next.wicketLimit = 2;
      next.targetRuns = null; next.freeHit = !1;
      next.bowling = st.bowling;
      next.bowlNote = st.superOver ? `আবার টাই! আরেক সুপার ওভার` : `টাই! সুপার ওভার`;
      next.superOver = !0;
    } else {
      next.event = `over`;
      next.win = score[0] > score[1] ? 0 : 1;
      next.freeHit = !1;
    }
    return next;
  };
// PARA_RULES_END

var tc = [0, 0, 0],
  nc = 1.45;
function rc(e, t, n) {
  let r = mn[e.difficulty],
    i = B(t.team),
    a = e.flight;
  if (e.phase === `bowl`)
    return (
      e.bowler === t.id &&
        e.waited > 1.9 &&
        e.bowlBall(t, D([`clear`, `clear`, `drop`, `slog`, `leg`, `off`]), {
          pw: E(0.6, 1),
          ax: E(-0.58, 0.58),
          ad: 0,
          off: 0,
        }),
      [0, 0]
    );
  let o = e.players.filter((e) => e.team === t.team);
  if (e.phase === `rally` && a && a.bowl && a.team !== t.team && !a.roof) {
    let s = (t.plan ??= ic(e, t, o, r.speed, r.miss));
    if (((s.wait -= n), s.wait > 0)) return [0, 0];
    if (s.mine && s.at && !s.leave) {
      if (!t.pending && !s.done && a.t >= s.at.t - 0.16) {
        V(a, s.at.t, tc);
        let n = Math.hypot(tc[0] - t.x, tc[2] - t.z);
        if (s.miss)
          ((s.done = !0),
            e.emit(`swing`, { player: t, kind: `clear` }),
            e.tell({ t: `swing`, id: t.id, kind: `clear` }));
        else if (n > nc) {
          let n = ls(a, t, r.speed, e.pace, 1.6);
          n && n.t > a.t && n.t > s.at.t ? (s.at = n) : (s.done = !0);
        } else ((s.done = !0), ac(e, t, n, r.skill, r.slog, s.at.t));
      }
      return ds(t, s.at.x - i * 0.3, s.at.z + i * 0.25, r.speed);
    }
  }
  if (e.phase === `rally` && a && !a.bowl && a.team !== t.team) {
    // Fielding bot: nearest one chases the landing spot (matches the
    // catch/run-out logic, which reads real player positions).
    let end = a.path.end,
      nearest = o.reduce((m, q) =>
        Math.hypot(q.x - end[0], q.z - end[2]) <
        Math.hypot(m.x - end[0], m.z - end[2])
          ? q
          : m,
      );
    if (nearest === t)
      return ds(t, C(end[0], -4.2, 4.2), i * C(end[2] * i, 0.5, 7.6), r.speed * 0.92);
  }
  if (e.phase === `point`) return [0, 0];
  let battingSide = e.player(e.bowler) && e.player(e.bowler).team !== t.team;
  return battingSide
    ? ds(t, 1.55, -i * 4.85, r.speed * 0.7)
    : ds(t, -2.05, i * 2.6, r.speed * 0.7);
}
function ic(e, t, n, r, i) {
  let a = e.flight,
    o = n
      .map((t) => ({ q: t, at: ls(a, t, r, e.pace, 2.6) }))
      .filter((e) => e.at),
    s = (e) => Math.hypot(e.at.x - e.q.x, e.at.z - e.q.z),
    c = o.sort((e, t) => s(e) - s(t))[0],
    l = a.kind === `slog`,
    u = c?.q === t,
    [d, , f] = a.path.end,
    p = fs(e.size),
    m = Math.abs(d) > p + 0.25 || Math.abs(f) > H.half + 0.3,
    h = u && !a.bowl && m && Math.random() < 0.8;
  return (
    h &&
      Math.random() < 0.5 &&
      e.emit(`say`, { who: t.id, line: D(k.bot.leave) }),
    {
      mine: u,
      at: u ? c.at : null,
      wait: E(0.12, 0.3) * (l ? 1.5 : 1),
      miss:
        Math.random() < i + (l ? 0.16 : 0) + Math.max(0, e.shots - 4) * 0.011,
      leave: h,
      done: !1,
    }
  );
}
function ac(e, t, n, r, i, a) {
  let o = e.players.filter((e) => e.team !== t.team),
    s = o.reduce((e, t) => e + t.x, 0) / o.length,
    c = o.reduce((e, t) => e + Math.abs(t.z), 0) / o.length,
    l =
      tc[1] > 2 && Math.random() < i + (Math.abs(tc[2]) < 4 ? 0.35 : 0)
        ? `slog`
        : Math.random() < (c > 4.4 ? 0.5 : 0.2) * r
          ? `drop`
          : `clear`;
  t.pending = {
    flight: e.flight.id,
    at: a,
    kind: l,
    timing: 1,
    quality: C(r * 0.92 + tn() * 0.16 - Math.max(0, n - 0.7) * 0.35, 0.08, 1),
    word: ``,
    swung: !1,
    lunge: 0,
    aim: {
      pw: C(E(0.55, 1.05) * (0.6 + r * 0.45), 0.4, 1),
      ax:
        Math.random() < r
          ? C(-Math.sign(s || 1) * E(0.35, 0.95), -1, 1)
          : E(-0.8, 0.8),
      ad: E(-0.6, 0.6),
      off: 0,
    },
  };
}
var U = [0, 0, 0],
  oc = class {
    m;
    x = 0;
    y = 0;
    charge = null;
    recheck = 0;
    constructor(e) {
      this.m = e;
    }
    get stick() {
      return Math.hypot(this.x, this.y);
    }
    cancel() {
      this.charge = null;
    }
    press(e) {
      let { m: t } = this;
      return !t.me || !t.running || t.phase === `over` || this.charge ||
        ((e === `leg` || e === `off`) && t.phase !== `bowl`)
        ? !1
        : ((this.charge = { kind: e, t: 0, x: 0, y: 0 }), !0);
    }
    get gauge() {
      return this.charge ? C(this.charge.t / A.chargeTime, 0, 1) : 0;
    }
    aim() {
      let e = this.charge;
      return {
        pw: 0.32 + 0.68 * this.gauge,
        ax: C(e?.x ?? 0, -1, 1) * this.m.view,
        ad: C(e?.y ?? 0, -1, 1),
        off: 0,
      };
    }
    tick(e) {
      this.charge && (this.charge.t += e);
    }
    release(e = !1) {
      let { m: t } = this,
        n = this.charge,
        r = t.me;
      if (!n || !r || !t.running) {
        this.charge = null;
        return;
      }
      let i = this.aim(),
        a = t.help,
        o = n.kind;
      if (((this.charge = null), t.phase === `bowl`)) {
        t.bowler === r.id && t.waited > 0.5 && t.bowlBall(r, o, i);
        return;
      }
      if (r.cooldown > 0) return;
      let s = (e, n) => {
        ((r.cooldown = e),
          t.emit(`swing`, { player: r, kind: o }),
          t.transport.toHost({ t: `swing`, kind: o }),
          t.emit(`whiff`, { player: r }),
          n && t.emit(`tell`, { word: n }));
      };
      if (!t.incoming(r)) return s(0.2);
      let c = t.flight,
        l = this.ideal(r, o, a.hold ? 1.1 : 0.5);
      if (!l)
        return (
          V(c, c.t, U),
          s(0.25, U[2] * B(r.team) > 0 && U[1] < 1 ? `late` : void 0)
        );
      let win = a.window * (o === `drop` ? 1.45 : o === `slog` ? 0.78 : 1);
      if (l.off > win && !a.hold) return s(0.34, `early`);
      if (-l.off > win) return s(0.3, `late`);
      let u = w(
        a.floor * 0.55,
        1,
        e
          ? 0.78
          : C(
              1 - (Math.abs(l.off) - 0.05 - a.floor * 0.04) / (a.window * 0.72 - 0.05),
              0,
              1,
            ),
      );
      ((i.off = e ? 0 : C(l.off, -0.2, 0.2) * (1 - a.floor)),
        (r.pending = {
          flight: c.id,
          at: l.t,
          kind: o,
          aim: i,
          timing: u,
          quality: 0,
          word:
            u > w(a.floor, 1, 0.8) && !e
              ? `perfect`
              : a.hold
                ? ``
                : l.off > 0.09
                  ? `early`
                  : l.off < -0.09
                    ? `late`
                    : ``,
          swung: !1,
          lunge: 0,
        }));
    }
    ideal(e, t, n) {
      let r = this.m.flight;
      if (!r) return null;
      let i = B(e.team),
        a = this.m.pace,
        o = t === `slog` ? 3.2 : 2.8,
        s = t === `slog` ? 2.5 : 2.05,
        c = r.t + A.contactLag * a,
        l = null,
        u = 1 / 0;
      for (let t = -0.5; t <= n; t += 0.01) {
        let n = c + t * a;
        if (
          n < 0 ||
          n >= r.path.duration ||
          (V(r, n, U), U[2] * i < 0.02 || U[1] > o || U[1] < 0.15)
        )
          continue;
        let d = Math.max(0, sc(e, U, 0) - 0.5) + Math.abs(U[1] - s) * 0.4;
        d < u && ((u = d), (l = t));
      }
      if (l === null) return null;
      let d = l >= 0 ? c + l * a : c;
      return d >= r.path.duration
        ? null
        : (V(r, d, U), { off: l, t: d, d: sc(e, U, l < 0 ? A.contactLag : 0) });
    }
    tickPending(e) {
      let { m: t } = this,
        n = e.pending,
        r = t.flight;
      if (!n) return;
      if (!r || r.id !== n.flight || t.phase !== `rally`) {
        e.pending = null;
        return;
      }
      let i = (n.at - r.t) / t.pace,
        a = e === t.me;
      if (
        (!n.swung &&
          i < A.contactLag + 0.01 &&
          ((n.swung = !0), V(r, n.at, U), this.swing(e, n, U, i, a)),
        r.t < n.at)
      )
        return;
      e.pending = null;
      let o = [...V(r, n.at, U)];
      if (a) {
        let r = t.help,
          i = n.lunge || sc(e, o, 0);
        if (i > r.lunge + 0.15) {
          ((e.cooldown = 0.3),
            t.emit(`tell`, { word: `far` }),
            t.emit(`whiff`, { player: e }),
            t.transport.toHost({ t: `swing`, kind: n.kind }));
          return;
        }
        let a = n.lunge
          ? w(0.55, 0.25, C((i - r.reach) / (r.lunge - r.reach), 0, 1)) +
            r.floor * 0.25
          : w(1, 0.72, C((i - 0.6) / (r.reach - 0.6), 0, 1));
        ((n.quality = C(n.timing * a, 0.15, 1)),
          (e.cooldown = n.lunge ? 0.6 : 0.22),
          n.lunge
            ? t.emit(`tell`, { word: `lunge` })
            : n.word && a > 0.8 && t.emit(`tell`, { word: n.word }));
      }
      t.launch(e, n.kind, o, n.quality, n.aim, !1);
    }
    swing(e, t, n, r, i) {
      let { m: a } = this,
        o = B(e.team);
      a.emit(`swing`, { player: e, kind: n[1] < 1.15 ? `under` : t.kind });
      let s = sc(e, n, r);
      i && s > a.help.reach && s <= a.help.lunge
        ? ((t.lunge = s),
          (e.lunge = 0.6),
          (e.slide = {
            x: n[0] - o * 0.22,
            z: n[2] + o * 0.5,
            left: Math.max(0.05, r),
          }))
        : t.kind === `slog` && n[1] > 2.1 && (e.jump = 0);
    }
    velocity(e, t) {
      let n = this.stick;
      if (n <= 0.12) return [0, 0];
      let r =
        (A.playerSpeed *
          (this.charge ? 0.84 : 1) *
          (t ? 0.4 : 1) *
          Math.min(1, (n - 0.12) / 0.7)) /
        n;
      return [this.x * r * this.m.view, -this.y * r * this.m.view];
    }
    assist(e, t, n, r) {
      let { m: i } = this,
        a = i.help,
        o = i.flight,
        s = B(e.team);
      if (((this.recheck -= r), this.recheck <= 0 && !e.pending)) {
        this.recheck = 0.1;
        let t = i.mark;
        (!t ||
          ((t.t - o.t) / i.pace) * A.playerSpeed * 0.9 + 1 <
            Math.hypot(t.x - e.x, t.z - e.z)) &&
          (i.mark = i.findMark() ?? t);
      }
      let c = i.mark;
      if (c && a.range && o.t < c.t + 0.05 && this.mineToTake(e)) {
        let r = c.x - s * 0.22 - e.x,
          i = c.z + s * 0.3 - e.z,
          o = Math.hypot(r, i),
          l = Math.hypot(t, n),
          u = l > 0.1 ? (t * r + n * i) / (l * o + 1e-6) : 1,
          [d, f] = ds(e, e.x + r, e.z + i, A.playerSpeed),
          p = 0;
        (o < a.range && (u > -0.35 || o < 0.7)
          ? (p = a.pull * (o < 0.7 ? 1 : u > 0.3 || l < 0.1 ? 0.85 : 0.55))
          : l > 0.1 && u > 0.45 && (p = a.pull * 0.5),
          (t = w(t, d, p)),
          (n = w(n, f, p)));
      }
      if (this.charge && a.hold && !e.pending && e.cooldown <= 0) {
        let t = this.ideal(e, this.charge.kind, 0.1);
        t && t.off <= -0.02 && t.d <= a.lunge && this.release(!0);
      }
      return [t, n];
    }
    mineToTake(e) {
      let t = this.m.mark;
      return !this.m.players.some(
        (n) =>
          n !== e &&
          n.team === e.team &&
          Math.hypot(n.x - t.x, n.z - t.z) <
            Math.hypot(e.x - t.x, e.z - t.z) - 0.6,
      );
    }
  };
function sc(e, t, n) {
  let r = B(e.team);
  return Math.hypot(
    t[0] - e.x - e.vx * n - r * 0.22,
    t[2] - e.z - e.vz * n + r * 0.3,
  );
}
function cc(e, t, n, r, i) {
  let a = fs(e.size),
    o = B(e.team);
  if (i) {
    // Bowling menu (bounce depth = |z| of first landing; striker
    // stands at 5.15, stumps at 5.8):
    //   clear = yorker (full, at the toes), drop = slow ball
    //   (loopier, shorter), slog = fast ball (flat, full),
    //   leg/off = spin (turns off the pitch, see oo()).
    let menu = {
      clear: { launch: `bowlYorker`, xf: 1.1, depth: w(5.0, 5.62, r.pw) },
      drop: { launch: `bowlSlow`, xf: 1.55, depth: w(3.15, 4.15, r.pw) },
      slog: { launch: `bowlFast`, xf: 1.35, depth: w(4.35, 5.35, r.pw) },
      leg: { launch: `bowlSpin`, xf: 1.2, depth: w(3.7, 4.65, r.pw) },
      off: { launch: `bowlSpin`, xf: 1.2, depth: w(3.7, 4.65, r.pw) },
    }[t] || { launch: `bowlLong`, xf: 1.55, depth: w(3.9, 5.45, r.pw) };
    return { launch: menu.launch, x: C(r.ax, -1, 1) * menu.xf, depth: menu.depth };
  }
  let s = t === `slog` && n.y < 1.75 ? `drive` : t;
  return {
    launch: s,
    // Full-power aimed shots reach/cross the rope (x +-4.45,
    // z 7.95); quality scaling in lc() pulls mistimed ones inside.
    x:
      Math.abs(r.ax) > 0.12
        ? r.ax * 4.75
        : C(n.x * 0.55, 0.6 - a, a - 0.6),
    depth: {
      clear: w(4.2, 8.7, r.pw) + r.ad * 0.45,
      drop: 1.8 + r.ad * 0.55,
      slog: w(6.8, 9.4, r.pw) + r.ad * 0.8,
      drive: w(4.4, 8.4, r.pw) + r.ad * 0.6,
    }[s],
  };
}
function lc(e, t, n, r, i, a, o = Math.random) {
  let s = B(e.team),
    c = -s,
    l = 1 - r,
    u = cc(e, t, { x: n[0], y: n[1] }, i, a),
    { x: d, depth: f } = u;
  a
    ? ((d += tn() * 0.12), (f += tn() * 0.15))
    : ((f *= w(0.34, 1, C((r - 0.12) / 0.62, 0, 1))),
      (d += tn() * (0.08 + l * 0.8) + c * C(i.off / 0.2, -1, 1) * 1.1),
      (d *= w(0.45, 1, C((r - 0.12) / 0.62, 0, 1))),
      (f += tn() * (0.12 + l * 0.95)));
  let p = [n[0], C(n[1], 0.25, 3.3), n[2] * s < 0.12 ? s * 0.12 : n[2]],
    m =
      A.slogSpeed *
      w(0.62, 1, i.pw) *
      (0.82 + 0.18 * r) *
      (u.launch === `drive` ? 0.68 : 1),
    h = po(p, C(d, -5.1, 5.1), c * C(f, 0.7, 9.8), u.launch, m, a ? 0 : l * 0.12);
  !a && o() < l * 0.1 && (h = [h[0] * 0.76, h[1] * 0.76, h[2] * 0.76]);
  let g = (e) => Math.round(e * 1e4) / 1e4;
  return {
    from: p.map(g),
    velocity: h.map(g),
    kind: a ? `clear` : u.launch,
    roof: !a && o() < A.roofChance * (1 + l * 2),
  };
}
var uc = { selfId: `me`, isHost: !0, online: !1, broadcast() {}, toHost() {} },
  dc = class extends ss {
    running = !1;
    demo = !1;
    phase = `idle`;
    size = 1;
    target = 2;
    place = ti;
    score = [0, 0]; wickets=[0,0]; balls=[0,0]; innings=0; oversLimit=2; wicketLimit=3; freeHit=!1; delivery=null; lastBall=``; targetRuns=null; superOver=!1; boundaries=[0,0];
    endSide = `R`;
    bowler = ``;
    players = [];
    me = null;
    flight = null;
    shots = 0;
    dark = !1;
    pace = A.onlinePace;
    waited = 0;
    mark = null;
    difficulty = A.defaultDifficulty;
    assist = A.defaultAssist;
    control = new oc(this);
    transport = uc;
    roofPoint = () => [4, 3.2, -11];
    basePace = A.onlinePace;
    tmp = [0, 0, 0];
    get isHost() {
      return this.transport.isHost;
    }
    get view() {
      return this.me ? B(this.me.team) : 1;
    }
    get rules() {
      return this.transport.online ? { guide: 2 } : mn[this.difficulty];
    }
    get help() {
      return hn[this.transport.online ? A.onlineAssist : this.assist];
    }
    player(e) {
      return this.players.find((t) => t.id === e);
    }
    incoming(e) {
      return (
        this.phase === `rally` &&
        !!this.flight && this.flight.bowl &&
        this.flight.team !== e.team &&
        !this.flight.roof
      );
    }
    tell(e, t) {
      (e.t === `start` ? e.demo : this.demo) || this.transport.broadcast(e, t);
    }
    emitAll(e, t) {
      (this.tell(e, t), this.apply(e));
    }
    stop() {
      ((this.running = !1),
        (this.demo = !1),
        (this.players = []),
        (this.me = null),
        (this.flight = null),
        (this.mark = null),
        (this.phase = `idle`),
        (this.dark = !1),
        this.control.cancel());
    }
    apply(e) {
      switch (e.t) {
        case `start`:
          (Object.assign(this, {
            running: !0,
            demo: e.demo,
            phase: `idle`,
            size: e.size,
            target: e.target,
            place: e.place,
            score: [0, 0], wickets:[0,0], balls:[0,0], innings:0, oversLimit:e.target||2, wicketLimit:3, freeHit:!1, delivery:null, lastBall:``, targetRuns:null, superOver:!1, boundaries:[0,0],
            flight: null,
            shots: 0,
            dark: !1,
            mark: null,
            bowler: ``,
          }),
            (this.basePace = this.pace = C(e.pace || A.onlinePace, 0.4, 1.2)),
            (this.players = e.players.map((e) => {
              let t = new us(e);
              return (
                (t.x = t.netX = B(t.team) * 0.5),
                (t.z = t.netZ = B(t.team) * 3.5),
                t
              );
            })),
            (this.me = e.demo
              ? null
              : (this.player(this.transport.selfId) ?? null)),
            this.control.cancel(),
            this.emit(`start`, { demo: e.demo }));
          break;
        case `bowl`: {
          ((this.phase = `bowl`),
            (this.bowler = e.bowler),
            (this.endSide = e.endSide),
            (this.score = e.score), e.cricket && Object.assign(this,e.cricket),
            (this.flight = null),
            (this.mark = null),
            (this.waited = 0),
            (this.shots = 0),
            (this.pace = this.basePace));
          for (let t of this.players) {
            let n = e.pos[t.id];
            n &&
              ((t.walk = { x: n[0], z: n[1], left: 1.6 }), (t.pending = null));
          }
          let t = this.player(e.bowler);
          (this.emit(`score`, void 0), t && this.emit(`bowl`, { bowler: t, note: e.cricket?.note || `` }));
          break;
        }
        case `hit`:
          this.applyHit(e);
          break;
        case `swing`: {
          let t = this.player(e.id);
          t && t !== this.me && this.emit(`swing`, { player: t, kind: e.kind });
          break;
        }
        case `pos`:
          for (let [t, n, r] of e.p) {
            let e = this.player(t);
            e &&
              e !== this.me &&
              !(this.isHost && e.bot) &&
              ((e.netX = n), (e.netZ = r));
          }
          break;
        case `point`:
          ((this.phase = `point`),
            (this.score = e.score), e.cricket && Object.assign(this,e.cricket),
            (this.mark = null),
            this.emit(`score`, void 0),
            this.emit(`point`, { win: e.win, why: e.why, note: e.note || `` }));
          break;
        case `over`:
          ((this.phase = `over`),
            (this.score = e.score), e.cricket && Object.assign(this,e.cricket),
            this.control.cancel(),
            this.emit(`over`, { win: e.win }));
          break;
        case `power`:
          ((this.dark = !e.on), this.emit(`power`, { on: e.on }));
          break;
        case `left`: {
          let t = this.player(e.id);
          t &&
            ((t.bot = !0),
            (t.name = e.name),
            (t.walk = null),
            (t.plan = null),
            this.emit(`left`, { player: t, old: e.old }));
          break;
        }
        case `meme`: {
          let t = this.player(e.id);
          t && this.emit(`meme`, { player: t, i: e.i });
          break;
        }
        case `ammu`: {
          let t = this.player(e.id);
          t && this.emit(`ammu`, { player: t, i: e.i });
          break;
        }
        case `ammuOk`: {
          let t = this.player(e.id);
          t && this.emit(`ammuOk`, { player: t });
          break;
        }
        case `uncle`:
          this.emit(`uncle`, { i: e.i });
          break;
        case `sandal`: {
          let t = this.player(e.id);
          t && this.emit(`sandal`, { player: t });
        }
      }
    }
    applyHit(e) {
      let t = this.flight,
        n = this.player(e.by);
      if (
        !n ||
        (t
          ? e.id < t.id || (e.id === t.id && e.by === t.by)
          : this.phase !== `bowl`)
      )
        return;
      let r = {
        id: e.id,
        by: e.by,
        team: n.team,
        kind: e.kind,
        bowl: e.bowl, delivery: e.delivery || (e.bowl ? null : t?.delivery || null),
        quality: typeof e.quality === `number` ? e.quality : 0.75,
        roof: e.roof,
        t: 0,
        from: e.from,
        path: e.roof ? this.roofPath(e.from) : oo(e.from, e.v, e.spin || 0),
      };
      ((this.flight = r),
        (this.phase = `rally`),
        this.shots++,
        (this.pace =
          this.basePace *
          (1 +
            Math.min(this.shots, A.rallySpeedup.shots) * A.rallySpeedup.each)));
      for (let e of this.players)
        ((e.plan = null), e.team !== n.team && (e.pending = null));
      ((this.mark =
        this.me && this.me.team !== n.team && !r.roof ? this.findMark() : null),
        this.emit(`hit`, { flight: r, by: n, word: e.word }));
    }
    findMark() {
      return this.flight && this.me
        ? ls(this.flight, this.me, A.playerSpeed * 0.85, this.pace, 2.1)
        : null;
    }
    roofPath(e) {
      let t = this.roofPoint(),
        n = [];
      for (let r = 0; r < 190; r++) {
        let i = r / 189;
        n.push(
          w(e[0], t[0], i),
          w(e[1], t[1], i) + Math.sin(i * Math.PI) * 4.2,
          w(e[2], t[2], i),
        );
      }
      return so(n);
    }
    launch(e, t, n, r, i, a) {
      let o = lc(
          { team: e.team, size: this.size, endSide: this.endSide },
          t,
          n,
          r,
          i,
          a,
        ),
        s = {
          t: `hit`,
          id: (this.flight?.id ?? 0) + 1,
          by: e.id,
          kind: o.kind,
          from: o.from,
          v: o.velocity,
          bowl: a, spin: a ? (t === `leg` ? -B(e.team) : t === `off` ? B(e.team) : 0) : 0,
          delivery:a?{wide:Math.abs(i.ax)*({clear:1.1,drop:1.55,slog:1.35,leg:1.2,off:1.2}[t]||1.55)>0.95,noball:i.pw>=0.98}:null,
          quality: a ? 1 : Math.round(r * 100) / 100,
          roof: o.roof && !this.demo,
          word: (Math.random() * 99) | 0,
        };
      this.isHost ? this.emitAll(s) : (this.transport.toHost(s), this.apply(s));
    }
    bowlBall(e, t, n) {
      if (this.bowlPending || this.phase !== `bowl`) return;
      // Deliver from INSIDE the crease: behind the popping crease
      // (4.55), in front of the stumps (5.8), inside return creases.
      let s = B(e.team);
      ((e.x = C(e.x, -1.05, 1.05)), (e.z = s * C(e.z * s, 4.72, 5.62)));
      (t === `slog` &&
        this.emit(`say`, {
          who: `watcher`,
          line: D(sn[this.place].watcher.bowlSlog),
        }),
        (e.walk = null),
        this.emit(`swing`, { player: e, kind: `bowl` }));
      // Release at the top of the windmill (~0.38s in) so the full
      // bowling action is seen before the ball leaves the hand.
      this.bowlPending = !0;
      setTimeout(() => {
        this.bowlPending = !1;
        if (this.running && this.phase === `bowl` && this.bowler === e.id)
          this.launch(e, t, this.inHand(e, !0), 0.95, n, !0);
      }, 380);
    }
    inHand(e, release = !1) {
      // Ball sits IN the bowling hand: low beside the hip while
      // gathering (matches the wind pose hand), overhead at release.
      let t = B(e.team);
      return release
        ? [e.x + t * 0.16, 2.0, e.z - t * 0.1]
        : [e.x + t * 0.36, 0.98, e.z + t * 0.28];
    }
    update(e) {
      if (this.running) {
        ((this.waited += e), this.tickFlight(e));
        for (let t of this.players) this.tickPlayer(t, e);
      }
    }
    tickFlight(e) {
      let t = this.flight;
      if (!t) return;
      let n = t.t,
        r = t.path;
      ((t.t += e * this.pace),
        r.bounce > 0 &&
          n < r.bounce &&
          t.t >= r.bounce &&
          !t.roof &&
          this.emit(`bounce`, { at: V(t, r.bounce, [0, 0, 0]) }),
        n < r.duration &&
          t.t >= r.duration &&
          this.emit(`landed`, { at: [...r.end], roof: t.roof }));
    }
    tickPlayer(e, t) {
      ((e.cooldown -= t), (e.jump += t), (e.lunge = Math.max(0, e.lunge - t)));
      let n = B(e.team),
        r = e === this.me;
      if (!r && !(this.isHost && e.bot)) {
        let n = e.x,
          r = e.z,
          i = T(13, t);
        ((e.x = w(n, e.netX, i)),
          (e.z = w(r, e.netZ, i)),
          t > 0 &&
            ((e.vx = w(e.vx, (e.x - n) / t, 0.3)),
            (e.vz = w(e.vz, (e.z - r) / t, 0.3))));
        return;
      }
      let i = 0,
        a = 0,
        o = this.phase === `bowl` && this.bowler === e.id,
        s = r ? this.control.stick : 0;
      if ((e.walk && r && s > 0.2 && !o && (e.walk = null), e.slide)) {
        let n = Math.min(1, t / Math.max(t, e.slide.left));
        ((e.vx = i = ((e.slide.x - e.x) * n) / t),
          (e.vz = a = ((e.slide.z - e.z) * n) / t),
          (e.slide.left -= t),
          e.slide.left <= 0 && (e.slide = null));
      } else
        e.walk
          ? (([i, a] = ds(e, e.walk.x, e.walk.z, 7)),
            (e.walk.left -= t),
            (e.walk.left < 0 || (!i && !a)) &&
              (o &&
                Math.hypot(e.walk.x - e.x, e.walk.z - e.z) > 0.3 &&
                ((e.x = e.walk.x), (e.z = e.walk.z)),
              (e.walk = null)),
            e.bot && this.phase === `bowl` && rc(this, e, t))
          : e.bot
            ? ([i, a] = rc(this, e, t))
            : e.lunge <= 0.15 && ([i, a] = this.control.velocity(e, o));
      r &&
        !e.slide &&
        e.lunge <= 0.15 &&
        this.incoming(e) &&
        ([i, a] = this.control.assist(e, i, a, t));
      let c = i - e.vx,
        l = a - e.vz,
        u = Math.hypot(c, l),
        d = (e.bot ? A.botAccel : A.playerAccel) * t,
        f = u > d ? d / u : 1;
      if (
        ((e.vx += c * f),
        (e.vz += l * f),
        (e.x = C(e.x + e.vx * t, -4.4, 4.4)),
        (e.z = n * C((e.z + e.vz * t) * n, 0.45, 7.9)),
        o && !e.bot && !e.walk)
      ) {
        // Bowler stays inside the crease box: behind the popping
        // crease (4.55), in front of the stumps (5.8), between the
        // return creases (+-1.32) — never bowls from outside the line.
        ((e.x = C(e.x, -1.05, 1.05)), (e.z = n * C(e.z * n, 4.72, 5.62)));
      }
      this.control.tickPending(e);
    }
  },
  fc = (e) =>
    e
      .map((e) => [Math.random(), e])
      .sort((e, t) => e[0] - t[0])
      .map((e) => e[1]),
  pc = class {
    m;
    setup = null;
    bowling = 0;
    turn = [0, 0];
    strikeTurn = [0, 0];
    t = 0;
    clock = 0;
    nextDark = 0;
    darkLeft = 0;
    ammuIn = E(...A.ammuCalls.firstAfter);
    ammuCount = 0;
    uncleIn = E(...A.uncleCalls.firstAfter);
    uncleCount = Math.trunc(E(0, 5));
    call = null;
    constructor(e) {
      this.m = e;
    }
    start(e) {
      let t = fc(k.botNames),
        n = new Set(e.humans.map((e) => e.outfit)),
        r = fc([0, 1, 2, 3, 4]).sort(
          (e, t) => Number(n.has(e)) - Number(n.has(t)),
        ),
        i = [],
        a = 0;
      for (let n of [0, 1]) {
        let o = e.humans.filter((e) => e.team === n);
        for (let s = 0; s < e.size; s++) {
          let e = o[s];
          i.push(
            e
              ? { ...e, bot: !1 }
              : {
                  id: `bot${++a}`,
                  name: t[a % t.length],
                  outfit: r[(a - 1) % 5],
                  team: n,
                  bot: !0,
                },
          );
        }
      }
      (Object.assign(this, {
        setup: e,
        bowling:
          (!e.demo && e.humans.length === 1) || Math.random() < 0.5 ? 0 : 1,
        turn: [0, 0],
        strikeTurn: [0, 0],
        t: 1.2,
        clock: 0,
        darkLeft: 0,
        nextDark: A.loadShedding.firstAfter,
        ammuIn: Math.max(this.ammuIn, A.ammuCalls.notBefore),
        call: null,
      }),
        (this.m.difficulty = e.difficulty));
      let o = e.humans.length <= 1 && !this.m.transport.online;
      this.m.emitAll({
        t: `start`,
        players: i,
        size: e.size,
        target: e.target,
        pace: o ? mn[e.difficulty].pace : A.onlinePace,
        place: e.place ?? `city`,
        demo: !!e.demo,
      });
    }
    update(e) {
      let { m: t } = this;
      t.running &&
        t.isHost &&
        this.setup &&
        ((this.t += e),
        (this.clock += e),
        t.phase === `idle` && this.t > 2
          ? this.bowl()
          : t.phase === `bowl`
            ? this.hurryBowler()
            : t.phase === `rally`
              ? this.watchLanding()
              : t.phase === `point` && this.t > 2.3 && this.afterPoint(),
        t.phase !== `over` && this.life(e));
    }
    cricketState(note = ``) {
      let e = this.m;
      return {
        wickets: [...e.wickets], balls: [...e.balls], innings: e.innings,
        oversLimit: e.oversLimit, wicketLimit: e.wicketLimit,
        freeHit: e.freeHit, targetRuns: e.targetRuns, lastBall: e.lastBall,
        superOver: e.superOver, boundaries: [...e.boundaries], note,
      };
    }
    bowl() {
      let { m: e } = this,
        t = [
          e.players.filter((e) => e.team === 0).map((e) => e.id),
          e.players.filter((e) => e.team === 1).map((e) => e.id),
        ],
        n = t[this.bowling],
        r = t[cs(this.bowling)],
        i = n[this.turn[this.bowling] % n.length],
        a = r[this.strikeTurn[cs(this.bowling)] % r.length];
      ((this.t = 0),
        e.emitAll({
          t: `bowl`,
          bowler: i,
          endSide: ps(e.balls[cs(this.bowling)]),
          score: e.score, cricket: this.cricketState(this.pendingNote || ``),
          pos: ec({
            bowling: this.bowling,
            score: e.score,
            bowler: i,
            striker: a,
            ids: t,
          }),
        }),
        (this.pendingNote = ``));
    }
    hurryBowler() {
      let { m: e } = this,
        t = e.player(e.bowler);
      t &&
        !t.bot &&
        this.t > (t === e.me ? 11 : 14) &&
        e.bowlBall(t, `clear`, { pw: 0.8, ax: 0, ad: 0, off: 0 });
    }
    watchLanding() {
      let { m: e } = this, t = e.flight;
      if (!t) return;
      let n = e.players.some((n) => !n.bot && n !== e.me && n.team !== t.team);
      if (t.t <= t.path.duration + (n ? A.remoteGrace : 0.05)) return;
      let stumpX = (() => { let p = t.path.points; for (let i = 3; i < p.length; i += 3) { if (Math.abs(p[i-1]) < 5.8 && Math.abs(p[i+2]) >= 5.8) { let f = (5.8 - Math.abs(p[i-1])) / Math.max(1e-6, Math.abs(p[i+2]) - Math.abs(p[i-1])); return p[i-3] + (p[i] - p[i-3]) * f; } } return t.path.end[0]; })();
      let out = paraOutcome({ stumpX,
          bowl: t.bowl,
          kind: t.kind,
          end: t.path.end,
          delivery: t.delivery,
          freeHit: e.freeHit,
          bowling: this.bowling,
          players: e.players
            .filter((q) => q.team === this.bowling)
            .map((q) => [q.x, q.z]),
          quality: t.quality,
          rollEnd: (() => { let p = t.path.points; return [p[p.length - 3], 0, p[p.length - 1]]; })(),
          flightTime:
            (t.path.bounce > 0 ? t.path.bounce : t.path.duration) / e.pace,
        }),
        bat = cs(this.bowling),
        step = paraMatchStep(
          {
            score: e.score, wickets: e.wickets, balls: e.balls,
            innings: e.innings, oversLimit: e.oversLimit,
            wicketLimit: e.wicketLimit, targetRuns: e.targetRuns,
            bowling: this.bowling, superOver: e.superOver,
            boundaries: e.boundaries,
          },
          out,
        );
      ((e.score = step.score),
        (e.wickets = step.wickets),
        (e.balls = step.balls),
        (e.boundaries = step.boundaries),
        (e.freeHit = step.freeHit),
        (e.lastBall = out.why),
        (this.strikeTurn[bat] += step.strikeDelta),
        (this.turn[this.bowling] += step.turnDelta),
        (this.pendingStep = step),
        (this.t = 0));
      e.emitAll({
        t: `point`,
        win: out.wicket ? this.bowling : bat,
        why: out.why,
        note: step.note,
        score: e.score,
        cricket: this.cricketState(),
      });
    }
    afterPoint() {
      let { m: e } = this,
        step = this.pendingStep;
      this.pendingStep = null;
      if (!step) return this.bowl();
      if (e.demo && (step.inningsDone || step.chaseWin)) {
        ((e.score = [0, 0]), (e.wickets = [0, 0]), (e.balls = [0, 0]),
          (e.boundaries = [0, 0]), (e.innings = 0), (e.oversLimit = e.target || 2),
          (e.wicketLimit = 3), (e.targetRuns = null), (e.superOver = !1),
          (e.freeHit = !1), (this.bowling = cs(this.bowling)));
        return this.bowl();
      }
      ((e.innings = step.innings),
        (e.oversLimit = step.oversLimit),
        (e.wicketLimit = step.wicketLimit),
        (e.targetRuns = step.targetRuns),
        (e.superOver = step.superOver),
        (this.bowling = step.bowling));
      if (step.reset)
        ((e.score = step.score), (e.wickets = step.wickets),
          (e.balls = step.balls), (e.boundaries = step.boundaries),
          (e.freeHit = !1), (this.turn = [0, 0]), (this.strikeTurn = [0, 0]));
      if (step.event === `over`)
        return e.emitAll({
          t: `over`, win: step.win, score: e.score,
          cricket: this.cricketState(),
        });
      this.pendingNote = step.bowlNote;
      return this.bowl();
    }
    life(e) {
      let { m: t } = this,
        n = A.loadShedding,
        r = A.ammuCalls;
      if (
        (this.darkLeft > 0
          ? ((this.darkLeft -= e),
            this.darkLeft <= 0 && t.emitAll({ t: `power`, on: !0 }))
          : this.clock > this.nextDark &&
            t.phase === `rally` &&
            ((this.nextDark = this.clock + n.every * E(0.7, 1.4)),
            (this.darkLeft = n.lasts),
            t.emitAll({ t: `power`, on: !1 })),
        t.demo)
      )
        return;
      if (((this.ammuIn -= e), (this.uncleIn -= e), this.call)) {
        ((this.call.left -= e),
          this.call.left <= 0 &&
            (t.emitAll({ t: `sandal`, id: this.call.id }), (this.call = null)));
        return;
      }
      if (t.phase !== `point`) return;
      let i = t.players.filter((e) => !e.bot);
      if (this.ammuIn <= 0 && i.length) {
        let e = D(i);
        ((this.ammuIn = E(...r.every)),
          (this.uncleIn = Math.max(this.uncleIn, 15)),
          (this.call = { id: e.id, left: r.answerIn }),
          t.emitAll({ t: `ammu`, id: e.id, i: this.ammuCount++ }));
      } else
        this.uncleIn <= 0 &&
          t.place === `city` &&
          ((this.uncleIn = E(...A.uncleCalls.every)),
          (this.ammuIn = Math.max(this.ammuIn, 15)),
          t.emitAll({ t: `uncle`, i: this.uncleCount++ }));
    }
    answerAmmu(e) {
      this.call?.id === e &&
        ((this.call = null), this.m.emitAll({ t: `ammuOk`, id: e }));
    }
    fromGuest(e, t) {
      let { m: n } = this,
        r = n.running && !n.demo ? n.player(e) : void 0;
      switch (t.t) {
        case `at`:
          r && ((r.netX = t.x), (r.netZ = t.z));
          break;
        case `swing`:
          r && n.emitAll({ t: `swing`, id: e, kind: t.kind }, e);
          break;
        case `meme`:
          r && n.emitAll({ t: `meme`, id: e, i: t.i });
          break;
        case `ammuOk`:
          this.answerAmmu(e);
          break;
        case `hit`: {
          if (!r) return;
          let i = n.flight;
          (t.bowl
            ? n.phase === `bowl` && n.bowler === e
            : n.phase === `rally` &&
              i &&
              i.team !== r.team &&
              t.id === i.id + 1) &&
            n.emitAll({ ...t, id: t.bowl ? 1 : t.id, by: e }, e);
        }
      }
    }
    dropPlayer(e, t) {
      let { m: n } = this;
      (n.running &&
        !n.demo &&
        n.player(e) &&
        n.emitAll({ t: `left`, id: e, old: t, name: D(k.botNames) }),
        this.call?.id === e && (this.call = null));
    }
  },
  mc = [
    { urls: [`stun:stun.l.google.com:19302`, `stun:stun.cloudflare.com:3478`] },
  ],
  hc = null;
async function gc() {
  if (hc && hc.until > Date.now()) return hc.servers;
  if (/\.github\.io$/.test(location.hostname)) return mc;
  try {
    let e = await fetch(`api/ice`, { signal: AbortSignal.timeout(2500) });
    if (!e.ok || !e.headers.get(`content-type`)?.includes(`json`)) return mc;
    let { iceServers: t } = await e.json();
    return !Array.isArray(t) || !t.length
      ? mc
      : (hc = { until: Date.now() + 18e5, servers: [...mc, ...t] }).servers;
  } catch {
    return mc;
  }
}
function _c(e, t) {
  let {
      VITE_PEER_HOST: n,
      VITE_PEER_PORT: r,
      VITE_PEER_PATH: i,
      VITE_PEER_KEY: a,
    } = {},
    o = { config: { iceServers: e }, debug: 0 };
  if ((t && (o.token = t), n)) {
    let e = !/^(localhost|127\.)/.test(n);
    (Object.assign(o, {
      host: n,
      port: Number(r ?? (e ? 443 : 9e3)),
      path: i ?? `/`,
      secure: e,
    }),
      a && (o.key = a));
  }
  return o;
}
var el = 8e3,
  tl = class {
    peer;
    onChange = () => void 0;
    up = !0;
    tries = 0;
    timer = 0;
    hiddenAt = 0;
    off = new AbortController();
    constructor(t, n, r) {
      let i = _c(t, r);
      this.peer = n ? new e(n, i) : new e(i);
    }
    open() {
      let e = this.peer;
      return new Promise((t) => {
        let n = (n) => {
            (clearTimeout(i),
              e.off(`error`, r),
              n ? this.close() : this.keep(),
              t(n));
          },
          r = (e) =>
            [
              `network`,
              `bowler-error`,
              `socket-error`,
              `socket-closed`,
              `ssl-unavailable`,
              `browser-incompatible`,
              `invalid-id`,
              `unavailable-id`,
              `invalid-key`,
            ].includes(e.type) && n(e.type),
          i = setTimeout(() => n(`timeout`), 2e4);
        (e.once(`open`, () => n(null)), e.on(`error`, r));
      });
    }
    close() {
      (clearTimeout(this.timer),
        this.off.abort(),
        (this.onChange = () => void 0),
        this.peer.destroy());
    }
    keep() {
      let e = this.peer,
        { signal: t } = this.off;
      (e.on(`open`, () => this.set(!0)),
        e.on(`disconnected`, () => {
          (this.set(!1), this.pickUp());
        }),
        document.addEventListener(
          `visibilitychange`,
          () => {
            document.hidden
              ? (this.hiddenAt = Date.now())
              : this.wake(Date.now() - this.hiddenAt > el);
          },
          { signal: t },
        ),
        addEventListener(`online`, () => this.wake(!0), { signal: t }));
    }
    wake(e) {
      ((this.tries = 0), this.peer.disconnected && this.pickUp());
    }
    pickUp() {
      let e = this.peer;
      (clearTimeout(this.timer),
        (this.timer = window.setTimeout(
          () => {
            !e.destroyed &&
              e.disconnected &&
              (e.reconnect(),
              (this.timer = window.setTimeout(
                () => !e.disconnected && this.set(!0),
                3e3,
              )));
          },
          this.tries ? Math.min(5e3, 400 * 2 ** this.tries) : 50,
        )),
        this.tries++);
    }
    set(e) {
      (e && (this.tries = 0),
        e !== this.up && ((this.up = e), this.onChange(e)));
    }
  },
  nl = class extends ss {
    state = `off`;
    peer = null;
    self = ``;
    stream = null;
    ids = [];
    calls = new Map();
    heard = new Map();
    meters = new Map();
    context = () => null;
    attach(e) {
      ((this.peer = e),
        e.on(`call`, (e) => {
          (e.answer(), e.on(`stream`, (t) => this.play(e.peer, t)));
        }));
    }
    async toggle() {
      if (this.stream) {
        let e = this.state !== `on`;
        return (
          this.stream.getAudioTracks().forEach((t) => (t.enabled = e)),
          this.set(e ? `on` : `muted`),
          !0
        );
      }
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: !0,
            noiseSuppression: !0,
            autoGainControl: !0,
          },
        });
      } catch {
        return !1;
      }
      return (
        this.meter(this.self, this.stream),
        this.set(`on`),
        this.callAll(),
        !0
      );
    }
    connect(e, t) {
      ((this.self = t), (this.ids = e.filter((e) => e !== t)));
      for (let [e, t] of this.calls)
        this.ids.includes(e) || (t.close(), this.calls.delete(e));
      for (let [e, t] of this.heard)
        this.ids.includes(e) ||
          ((t.srcObject = null), this.heard.delete(e), this.meters.delete(e));
      this.callAll();
    }
    retry() {
      this.callAll();
    }
    speaking(e) {
      let t = this.meters.get(e);
      if (!t || (e === this.self && this.state !== `on`)) return !1;
      t.node.getByteFrequencyData(t.data);
      let n = 0;
      for (let e = 2; e < 40; e++) n += t.data[e];
      return n / 38 > 42;
    }
    stop() {
      (this.calls.forEach((e) => e.close()),
        this.heard.forEach((e) => (e.srcObject = null)),
        this.stream?.getTracks().forEach((e) => e.stop()),
        this.calls.clear(),
        this.heard.clear(),
        this.meters.clear(),
        (this.stream = null),
        (this.peer = null),
        (this.ids = []),
        this.set(`off`));
    }
    callAll() {
      if (this.stream && this.peer && !this.peer.disconnected)
        for (let e of this.ids) {
          if (this.calls.has(e)) continue;
          let t = this.peer.call(e, this.stream);
          (this.calls.set(e, t),
            t.on(`close`, () => {
              this.calls.get(e) === t && this.calls.delete(e);
            }));
        }
    }
    play(e, t) {
      if (this.heard.get(e)?.srcObject === t) return;
      let n = new Audio();
      ((n.autoplay = !0),
        (n.srcObject = t),
        n
          .play()
          .catch(() =>
            addEventListener(
              `pointerdown`,
              () => void n.play().catch(() => void 0),
              { once: !0 },
            ),
          ),
        this.heard.set(e, n),
        this.meter(e, t));
    }
    meter(e, t) {
      let n = this.context();
      if (!n) return;
      let r = n.createAnalyser();
      ((r.fftSize = 256),
        n.createMediaStreamSource(t).connect(r),
        this.meters.set(e, { node: r, data: new Uint8Array(128) }));
    }
    set(e) {
      ((this.state = e), this.emit(`mic`, e));
    }
  },
  rl = `para-cricket-v1-`,
  il = `ABCDEFGHJKMNPQRSTUVWXYZ23456789`,
  al = 9e5,
  ol = (e) =>
    Array.from(
      crypto.getRandomValues(new Uint8Array(e)),
      (e) => il[e % 31],
    ).join(``),
  sl = (e) => new Promise((t) => setTimeout(t, e)),
  cl = class extends ss {
    match;
    referee;
    selfId = uc.selfId;
    isHost = !0;
    online = !1;
    lobby = null;
    waiting = !1;
    voice = new nl();
    clips = () => [];
    line = null;
    up = null;
    hello = { t: `hi`, name: ``, outfit: 0 };
    guests = new Map();
    people = [];
    size = 1;
    target = A.defaultPoints;
    place = ti;
    code = ``;
    token = ``;
    release = () => void 0;
    sync = 0;
    session = 0;
    constructor(e, t) {
      (super(), (this.match = e), (this.referee = t));
    }
    broadcast(e, t) {
      for (let [n, r] of this.guests) n !== t && r.open && r.send(e);
    }
    toHost(e) {
      this.online && !this.isHost && this.up?.open && this.up.send(e);
    }
    meme(e) {
      this.isHost
        ? this.match.emitAll({ t: `meme`, id: this.selfId, i: e })
        : this.toHost({ t: `meme`, i: e });
    }
    answerAmmu() {
      this.isHost
        ? this.referee.answerAmmu(this.selfId)
        : this.toHost({ t: `ammuOk` });
    }
    swap() {
      this.isHost ? this.swapTeam(this.selfId) : this.toHost({ t: `swap` });
    }
    wear(e) {
      this.isHost
        ? this.dress(this.selfId, e)
        : this.toHost({ t: `wear`, outfit: e });
    }
    async open(e, t, n, r) {
      this.close();
      for (let i = 0; i < 4; i++) {
        let i = await this.host({
          code: ol(5),
          token: ol(16),
          name: pi(e),
          outfit: t,
          size: 1,
          target: n,
          place: r,
        });
        if (i !== `taken`) return i;
      }
      return `network`;
    }
    async resume(e) {
      this.close();
      for (let t = 1; ; t++) {
        let n = await this.host(e);
        if (n !== `network` && n !== `taken`) return n;
        if (t === 4) return `network`;
        let { session: r } = this;
        if ((await sl(1500), r !== this.session)) return `busy`;
      }
    }
    async host(e) {
      let t = await this.dialIn(rl + e.code, e.token);
      return typeof t == `string`
        ? t
        : ((this.release = aa(e.code)),
          (this.code = e.code),
          (this.token = e.token),
          (this.size = e.size),
          (this.target = e.target),
          (this.place = e.place),
          (this.isHost = !0),
          (this.online = !0),
          (this.selfId = t.peer.id),
          (this.people = [
            { id: this.selfId, name: pi(e.name), outfit: e.outfit, team: 0 },
          ]),
          t.peer.on(`connection`, (e) => this.accept(e)),
          (this.match.transport = this),
          this.publish(),
          null);
    }
    async dialIn(e, t) {
      if (!(`RTCPeerConnection` in window)) return `unsupported`;
      let n = ++this.session,
        r = await gc();
      if (n !== this.session) return `busy`;
      for (let o = 0; ; o++) {
        let i = new tl(r, e, t);
        this.line = i;
        let a = await i.open();
        if (n !== this.session) return (i.close(), `busy`);
        if (!a)
          return (
            (i.onChange = (e) => {
              (e && this.voice.retry(), this.emit(`line`, { up: e }));
            }),
            this.voice.attach(i.peer),
            i
          );
        if (a === `unavailable-id`) return ((this.line = null), `taken`);
        if (o >= 2) return ((this.line = null), `network`);
        await sl(1e3 * (o + 1));
        if (n !== this.session) return `busy`;
      }
    }
    async join(e, t, n, r = () => void 0) {
      this.close();
      let i = ci(e);
      if (i.length !== 5) return `code`;
      let a = await this.dialIn();
      if (typeof a == `string`) return a === `taken` ? `network` : a;
      ((this.code = i), (this.hello = { t: `hi`, name: pi(t), outfit: n }));
      let o = await this.find(r);
      return (o && o !== `busy` && this.close(), o);
    }
    async find(e) {
      let { session: t } = this,
        n = Date.now() + al;
      for (let r = 0; ;) {
        let i = await this.call();
        if (t !== this.session) return `busy`;
        if (
          !i ||
          i === `full` ||
          (i === `network` && ++r === 2) ||
          Date.now() > n
        )
          return i;
        if ((e(), await sl(1200), t !== this.session)) return `busy`;
      }
    }
    call() {
      let { peer: e } = this.line;
      return new Promise((t) => {
        if (e.disconnected) return t(`notFound`);
        let n = e.connect(rl + this.code, { reliable: !0 });
        this.up = n;
        let r = !1,
          i = !1,
          a = (a) => {
            i ||
              ((i = !0),
              (r = !a),
              clearTimeout(c),
              e.off(`error`, o),
              a && (this.up === n && (this.up = null), n.close()),
              t(a));
          },
          o = (e) => {
            e.type === `peer-unavailable` && a(`notFound`);
          },
          s = () => {
            r ? this.up === n && this.lost() : a(`network`);
          },
          c = setTimeout(
            () =>
              a(n.peerConnection?.remoteDescription ? `network` : `notFound`),
            12e3,
          );
        (e.on(`error`, o),
          n.on(`open`, () => void n.send(this.hello)),
          n.on(`close`, s),
          n.on(`iceStateChanged`, (e) => {
            e === `failed` && s();
          }),
          n.on(`data`, (t) => {
            let i = gi(t);
            if (i && this.up === n) {
              if (i.t === `full`) return a(`full`);
              (i.t === `lobby` &&
                !r &&
                ((this.isHost = !1),
                (this.online = !0),
                (this.selfId = e.id),
                (this.match.transport = this),
                a(null)),
                r && this.fromHost(i));
            }
          }));
      });
    }
    fromHost(e) {
      e.t === `bye`
        ? (this.close(), this.emit(`closed`, { reason: `host` }))
        : e.t === `voice`
          ? this.emit(`clip`, { key: String(e.key).slice(0, 90), data: e.data })
          : e.t === `lobby`
            ? ((this.lobby = e),
              this.voice.connect(
                e.players.map((e) => e.id),
                this.selfId,
              ),
              this.emit(`lobby`, e))
            : e.t === `wait`
              ? ((this.waiting = !0), this.emit(`waiting`, void 0))
              : (e.t === `start` && (this.waiting = !1),
                this.waiting
                  ? e.t === `over` &&
                    ((this.waiting = !1), this.emit(`waiting`, void 0))
                  : this.match.apply(e));
    }
    async lost() {
      let { session: e, up: t } = this;
      (this.sitOut(),
        t?.close(),
        this.voice.connect([], ``),
        this.emit(`away`, void 0));
      let n = await this.find(() => void 0);
      e === this.session &&
        (n
          ? (this.close(), this.emit(`closed`, { reason: `network` }))
          : this.emit(`back`, void 0));
    }
    sitOut() {
      ((this.up = null),
        (this.online = !1),
        (this.isHost = !0),
        (this.selfId = uc.selfId),
        (this.lobby = null),
        (this.waiting = !1),
        (this.match.transport = uc));
    }
    accept(e) {
      let t = !1,
        n = () => {
          t && this.guests.get(e.peer) === e && this.remove(e.peer);
        };
      (e.on(`data`, (n) => {
        let r = mi(n);
        if (r) {
          if (r.t === `hi`) {
            if (t) return;
            let n = this.guests.get(e.peer);
            if (
              (n && (this.remove(e.peer), n.close()),
              this.people.length >= A.maxPlayers)
            ) {
              (e.send({ t: `full` }), setTimeout(() => e.close(), 500));
              return;
            }
            ((t = !0), this.guests.set(e.peer, e));
            let i = this.people.filter((e) => e.team === 0).length,
              a = this.people.map((e) => e.outfit);
            (this.people.push({
              id: e.peer,
              name: r.name,
              outfit: a.includes(r.outfit)
                ? ([0, 1, 2, 3, 4].find((e) => !a.includes(e)) ?? r.outfit)
                : r.outfit,
              team: +(i * 2 > this.people.length || i === this.people.length),
            }),
              this.people.length > 2 && (this.size = 2),
              this.publish(),
              this.shareClips(e),
              this.match.running && !this.match.demo && e.send({ t: `wait` }));
          } else
            t &&
              (r.t === `leave`
                ? (this.remove(e.peer), setTimeout(() => e.close(), 100))
                : r.t === `swap`
                  ? this.swapTeam(e.peer)
                  : r.t === `wear`
                    ? this.dress(e.peer, r.outfit)
                    : this.referee.fromGuest(e.peer, r));
        }
      }),
        e.on(`close`, n),
        e.on(`iceStateChanged`, (t) => {
          t === `failed`
            ? n()
            : t === `disconnected` &&
              setTimeout(() => {
                [`failed`, `disconnected`, `closed`].includes(
                  e.peerConnection?.iceConnectionState ?? `closed`,
                ) && n();
              }, 6e3);
        }));
    }
    remove(e) {
      let t = this.people.find((t) => t.id === e);
      (this.guests.delete(e),
        (this.people = this.people.filter((t) => t.id !== e)),
        this.people.length <= 2 && (this.size = 1),
        this.referee.dropPlayer(e, t?.name ?? ``),
        this.publish());
    }
    swapTeam(e) {
      let t = this.people.find((t) => t.id === e);
      t &&
        (!this.match.running ||
          this.match.demo ||
          this.match.phase === `over`) &&
        ((t.team = 1 - t.team), this.publish());
    }
    dress(e, t) {
      let n = this.people.find((t) => t.id === e);
      n && ((n.outfit = t), this.publish());
    }
    async shareClips(e) {
      for (let [t, n] of this.clips()) {
        if (!e.open) return;
        (e.send({ t: `voice`, key: t, data: n }),
          await new Promise((e) => setTimeout(e, 120)));
      }
    }
    publish() {
      let e = {
        code: this.code,
        players: this.people.map((e) => ({ ...e })),
        size: this.size,
        target: this.target,
        place: this.place,
      };
      ((this.lobby = e),
        this.remember(),
        this.broadcast({ t: `lobby`, ...e }),
        this.voice.connect(
          e.players.map((e) => e.id),
          this.selfId,
        ),
        this.emit(`lobby`, e));
    }
    remember() {
      let e = this.people[0];
      if (!this.online || !this.isHost || !e) return;
      let { code: t, token: n, size: r, target: i, place: a } = this;
      na({
        code: t,
        token: n,
        name: e.name,
        outfit: e.outfit,
        size: r,
        target: i,
        place: a,
      });
    }
    configure(e) {
      (e.size && (this.size = this.people.length > 2 ? 2 : e.size),
        e.target && (this.target = e.target),
        e.place && (this.place = e.place),
        this.publish());
    }
    begin() {
      if (!this.isHost) return;
      let e = (e) => this.people.filter((t) => t.team === e).length;
      (this.people.length > 2 && (this.size = 2),
        Math.max(e(0), e(1)) > this.size &&
          this.people.forEach((e, t) => (e.team = t % 2)),
        this.publish(),
        this.referee.start({
          humans: this.people,
          size: this.size,
          target: this.target,
          difficulty: this.match.difficulty,
          place: this.place,
        }));
    }
    update(e) {
      if (
        !this.online ||
        !this.match.running ||
        this.match.demo ||
        ((this.sync += e), this.sync < 0.06)
      )
        return;
      this.sync = 0;
      let t = (e) => Math.round(e * 100) / 100;
      this.isHost
        ? this.broadcast({
            t: `pos`,
            p: this.match.players.map((e) => [e.id, t(e.x), t(e.z)]),
          })
        : this.match.me &&
          this.toHost({
            t: `at`,
            x: t(this.match.me.x),
            z: t(this.match.me.z),
          });
    }
    close() {
      this.session++;
      let { line: e } = this;
      (this.online &&
        (this.isHost
          ? (this.broadcast({ t: `bye` }), ra())
          : this.toHost({ t: `leave` })),
        this.voice.stop(),
        this.release(),
        this.guests.clear(),
        (this.people = []),
        (this.line = null),
        this.sitOut(),
        e && setTimeout(() => e.close(), 250));
    }
  },
  ll = 50,
  ul = { KeyJ: `clear`, Space: `clear`, KeyK: `slog`, KeyL: `drop`, KeyU: `leg`, KeyI: `off` },
  dl = class {
    m;
    active;
    shout;
    down = new Set();
    chargeKey = ``;
    constructor(e, t, n) {
      ((this.m = e),
        (this.active = t),
        (this.shout = n),
        this.fitControls(),
        addEventListener(`resize`, () => this.fitControls()),
        this.stick(),
        this.button(`b-clear`, `clear`),
        this.button(`b-slog`, `slog`),
        this.button(`b-drop`, `drop`),
        this.button(`b-leg`, `leg`),
        this.button(`b-off`, `off`),
        this.keyboard(),
        document.addEventListener(`contextmenu`, (e) => {
          e.target.closest?.(`#card`) || e.preventDefault();
        }));
    }
    fitControls() {
      this.touchUI =
        N || navigator.maxTouchPoints > 0 || innerWidth < 760;
      j(`pads`).hidden = !this.touchUI;
      j(`keys`).hidden = this.touchUI;
    }
    draw() {
      let e = this.m.control,
        t = Math.round(e.gauge * 100);
      let warn = document.getElementById(`power-warn`);
      if (warn) {
        let bowling = this.m.phase === `bowl` && this.m.bowler === this.m.me?.id;
        warn.hidden = !(bowling && e.charge && t >= 86);
        warn.textContent =
          t >= 97 ? `নো-বল হইবো! ছাড়!` : `সাবধান! আর জোরে মারলে নো-বল`;
        warn.classList.toggle(`danger`, t >= 97);
      }
      if (!this.touchUI)
        ((j(`power`).hidden = !e.charge),
          (j(`power`).firstElementChild.style.width = `${t}%`));
      else
        for (let e of j(`buttons`).children)
          e.classList.contains(`on`) &&
            (e.style.setProperty(`--fill`, String(t)),
            e.classList.toggle(`full`, t >= 100));
    }
    stick() {
      let e = j(`stick`),
        t = j(`stick-base`),
        n = j(`stick-knob`),
        r = null,
        i = 0,
        a = 0,
        o = this.m.control,
        s = (r) => {
          let s = r.clientX - i,
            c = r.clientY - a,
            l = Math.hypot(s, c);
          l > ll &&
            ((i += s * (1 - ll / l)),
            (a += c * (1 - ll / l)),
            (s *= ll / l),
            (c *= ll / l));
          let u = e.getBoundingClientRect();
          ((t.style.cssText = `left:${i - u.left - 59}px;top:${a - u.top - 59}px;bottom:auto`),
            (n.style.transform = `translate(${s}px,${c}px)`),
            (o.x = s / ll),
            (o.y = -c / ll));
        },
        c = (e) => {
          e.pointerId === r &&
            ((r = null),
            (o.x = o.y = 0),
            (n.style.transform = ``),
            (t.style.cssText = ``));
        };
      (e.addEventListener(`pointerdown`, (t) => {
        r === null &&
          ((r = t.pointerId), fl(e, r), (i = t.clientX), (a = t.clientY), s(t));
      }),
        e.addEventListener(`pointermove`, (e) => {
          e.pointerId === r && s(e);
        }),
        e.addEventListener(`pointerup`, c),
        e.addEventListener(`pointercancel`, c));
    }
    button(e, t) {
      let n = j(e),
        r = this.m.control,
        i = null,
        a = 0,
        o = 0,
        s = (e) => {
          e.pointerId === i &&
            ((i = null), n.classList.remove(`on`, `full`), r.release());
        };
      (n.addEventListener(`pointerdown`, (e) => {
        (e.preventDefault(),
          i === null &&
            r.press(t) &&
            ((i = e.pointerId),
            (a = e.clientX),
            (o = e.clientY),
            n.classList.add(`on`),
            fl(n, i)));
      }),
        n.addEventListener(`pointerup`, s),
        n.addEventListener(`pointercancel`, () => { if (r.charge) r.cancel(); n.classList.remove(`on`, `full`); i = null; }),
        n.addEventListener(`pointermove`, (e) => {
          if (e.pointerId !== i || !r.charge) return;
          let t = (e.clientX - a) / 62;
          ((r.charge.x = Math.abs(t) < 0.15 ? 0 : t),
            (r.charge.y = -(e.clientY - o) / 62));
        }));
    }
    keyboard() {
      let e = (e) => +!!this.down.has(e),
        t = this.m.control,
        n = () => {
          let n = e(`KeyD`) - e(`KeyA`),
            r = e(`KeyW`) - e(`KeyS`),
            i = Math.hypot(n, r);
          (i > 1 && ((n /= i), (r /= i)),
            (!N || i) && ((t.x = n), (t.y = r)),
            t.charge &&
              this.chargeKey &&
              ((t.charge.x = e(`ArrowRight`) - e(`ArrowLeft`)),
              (t.charge.y = e(`ArrowUp`) - e(`ArrowDown`))));
        };
      (addEventListener(`keydown`, (e) => {
        if (!this.active() || e.target instanceof HTMLInputElement) return;
        let r = ul[e.code];
        if (((r || e.code.startsWith(`Arrow`)) && e.preventDefault(), e.repeat))
          return;
        (this.down.add(e.code),
          r && t.press(r) && (this.chargeKey = e.code),
          n());
        let i = /^Digit([1-9])$/.exec(e.code);
        i && this.shout(Number(i[1]) - 1);
      }),
        addEventListener(`keyup`, (e) => {
          (this.chargeKey === e.code && ((this.chargeKey = ``), t.release()),
            this.down.delete(e.code) && n());
        }),
        addEventListener(`blur`, () => {
          (this.down.clear(),
            (this.chargeKey = ``),
            t.cancel(),
            (t.x = t.y = 0));
        }));
    }
  },
  fl = (e, t) => {
    try {
      e.setPointerCapture(t);
    } catch {}
  },
  pl = { watcher: `chacha`, uncle: `chacha`, ammu: `ammu`, aunty: `ammu` },
  ml = class {
    m;
    headOf;
    camera;
    hintTimer = 0;
    notesEnd = 0;
    bubbles = new Map();
    v = new b();
    constructor(e, t, n) {
      ((this.m = e), (this.headOf = t), (this.camera = n));
      let r = j(`my-bowl`).lastElementChild;
      N
        ? (r.textContent = `মার চাইপা ধর, তারপর ছাড়`)
        : r.append(M(`kbd`, ``, `Space`), ` চাইপা ধর, তারপর ছাড়`);
    }
    show(e) {
      ((j(`hud`).hidden = !e),
        e || ((j(`tray`).hidden = !0), (j(`ammu`).hidden = !0), this.clear()));
    }
    clear() {
      (this.bubbles.forEach((e) => e.node.remove()),
        this.bubbles.clear(),
        j(`shout`).replaceChildren(),
        this.myBowl(!1));
    }
    score() {
      let m = this.m,
        me = m.me?.team ?? 0,
        bowling = m.player(m.bowler)?.team ?? null,
        batting = bowling === null ? null : cs(bowling),
        ov = (b) => `${O(Math.floor((b || 0) / 6))}.${O((b || 0) % 6)}`,
        r = (id, team) => {
          let i = j(id);
          ((i.children[0].textContent = team === me ? `আমরা` : `হেরা`),
            (i.children[1].textContent = O(m.score[team])),
            (i.children[2].textContent =
              `/${O(m.wickets?.[team] || 0)} · ${ov(m.balls?.[team])}`),
            (i.title =
              `${O(m.score[team])} রান · ${O(m.wickets?.[team] || 0)} উইকেট · ${ov(m.balls?.[team])} ওভার`),
            (i.className =
              team === batting ? `batting` : team === bowling ? `bowling` : ``),
            i.style.setProperty(`--team`, ag[team]));
        };
      (r(`score-us`, me), r(`score-them`, cs(me)));
      let bar = document.getElementById(`target-bar`);
      if (!bar) {
        bar = document.createElement(`p`);
        bar.id = `target-bar`;
        j(`hud`).append(bar);
      }
      let parts = [];
      m.superOver && parts.push(`সুপার ওভার`);
      parts.push(m.innings === 1 ? `২য় ইনিংস` : `১ম ইনিংস`);
      if (m.targetRuns && batting !== null) {
        let need = m.targetRuns - m.score[batting],
          left = Math.max(0, m.oversLimit * 6 - (m.balls?.[batting] || 0));
        parts.push(
          need > 0
            ? `লক্ষ্য ${O(m.targetRuns)} · আর ${O(need)} রান · ${O(left)} বল বাকি`
            : `লক্ষ্য পূরণ!`,
        );
      } else parts.push(`${O(m.oversLimit)} ওভার · ${O(m.wicketLimit || 3)} উইকেট`);
      m.freeHit && parts.push(`ফ্রি হিট!`);
      let last = {
        wide: `ওয়াইড`, noball: `নো-বল`, "noball-four": `নো-বল+চার`, "noball-six": `নো-বল+ছক্কা`, four: `চার`, six: `ছক্কা`,
        bowled: `বোল্ড`, caught: `ক্যাচ আউট`, runout: `রান আউট`,
        dot: `ডট`, runs1: `১ রান`, runs2: `২ রান`,
      }[m.lastBall];
      last && parts.push(`শেষ বল: ${last}`);
      ((bar.textContent = parts.join(` · `)),
        (bar.hidden = !m.running || m.demo));
    }
    myBowl(e) {
      ((j(`my-bowl`).hidden = !e),
        j(`hud`).classList.toggle(`bowl`, e),
        this.notesChanged());
      let labels = e
        ? { "b-clear": `ইয়র্কার`, "b-drop": `স্লো বল`, "b-slog": `জোরে বল`,
            "b-leg": `লেগ স্পিন`, "b-off": `অফ স্পিন` }
        : { "b-clear": `ড্রাইভ`, "b-drop": `ডিফেন্স`, "b-slog": `বড় শট`,
            "b-leg": `লেগ স্পিন`, "b-off": `অফ স্পিন` };
      for (let [id, label] of Object.entries(labels)) {
        let b = j(id);
        if (b) { b.textContent = label; b.setAttribute(`aria-label`, label); }
      }
      let note = j(`my-bowl`)?.lastElementChild;
      if (note && e) note.textContent = N ? `ইয়র্কার / স্লো / জোরে / লেগ স্পিন / অফ স্পিন — চাইপা ধর, ছাড়` : `Space ইয়র্কার · L স্লো · K জোরে · U লেগ স্পিন · I অফ স্পিন — চাইপা ধর, ছাড়`;
    }
    hint(e, t = 3) {
      ((j(`hint`).textContent = e),
        (j(`hint`).hidden = !1),
        this.notesChanged(),
        clearTimeout(this.hintTimer),
        (this.hintTimer = window.setTimeout(() => this.hideHint(), t * 1e3)));
    }
    hideHint() {
      ((j(`hint`).hidden = !0), this.notesChanged());
    }
    notesChanged() {
      let e = j(`notes`);
      this.notesEnd = e.offsetHeight ? e.offsetTop + e.offsetHeight + 8 : 0;
    }
    shout(e, t = !1) {
      let n = M(`b`, t ? `long` : ``, e);
      (j(`shout`).replaceChildren(n),
        setTimeout(() => n.remove(), t ? 2050 : 940));
    }
    flash() {
      j(`flash`).animate([{ opacity: 0.16 }, { opacity: 0 }], 160);
    }
    timing(e) {
      let t = this.m.me && this.headOf(this.m.me.id, this.v);
      if (!t) return;
      ((t.y -= 0.9), t.project(this.camera()));
      let n = M(`b`, `timing${e === `perfect` ? ` good` : ``}`, k.timing[e]);
      (j(`bubbles`).append(n),
        (n.style.transform = `translate(${C(((t.x + 1) / 2) * innerWidth + 34, 8, innerWidth - n.offsetWidth - 8) | 0}px,${(((1 - t.y) / 2) * innerHeight) | 0}px)`),
        setTimeout(() => n.remove(), 850));
    }
    say(e, t, n = 2.8) {
      let r = this.bubbles.get(e);
      (r ||
        ((r = { node: M(`div`), until: 0, w: 0, h: 0 }),
        (r.node.style.transform = `translate(-999px,0)`),
        this.bubbles.set(e, r),
        j(`bubbles`).append(r.node)),
        (r.node.className = `bubble ${pl[e] ?? ``}`),
        (r.node.textContent = t),
        (r.until = performance.now() + n * 1e3),
        (r.w = r.node.offsetWidth),
        (r.h = r.node.offsetHeight));
    }
    update() {
      let e = performance.now(),
        t = this.notesEnd || (innerWidth < 560 ? 114 : 78),
        n = [];
      for (let [r, i] of this.bubbles) {
        let a = e < i.until ? this.headOf(r, this.v) : null;
        if (!a) {
          (i.node.remove(), this.bubbles.delete(r));
          continue;
        }
        (a.project(this.camera()), (i.node.hidden = a.z > 1));
        let o = ((a.x + 1) / 2) * innerWidth,
          s = C(o - i.w / 2, 6, innerWidth - i.w - 6),
          c = C(
            ((1 - a.y) / 2) * innerHeight - i.h - 8,
            t,
            Math.max(t + 2, innerHeight - 260),
          );
        for (let e of n)
          Math.abs(e.x - s) < (e.w + i.w) / 2 + 20 &&
            Math.abs(e.y - c) < i.h + 8 &&
            (c = e.y + e.h + 12);
        (n.push({ x: s, y: c, w: i.w, h: i.h }),
          (i.node.style.transform = `translate(${s | 0}px,${c | 0}px)`),
          i.node.style.setProperty(
            `--tail`,
            `${C(o - s, 18, i.w - 18) | 0}px`,
          ));
      }
    }
  },
  hl = {
    rec: `<circle cx="12" cy="12" r="6" fill="currentColor"/>`,
    stop: `<rect x="7" y="7" width="10" height="10" fill="currentColor"/>`,
    up: `<path d="M12 16V5M7 9l5-5 5 5M5 19h14"/>`,
    play: `<path d="M8 5l11 7-11 7z" fill="currentColor"/>`,
    del: `<path d="M6 6l12 12M18 6L6 18"/>`,
  },
  gl = k.result,
  _l = {
    খেলা: [
      ...new Set([
        ...k.slog,
        k.ask,
        k.start,
        gl.win,
        gl.lose,
        gl.out,
        gl.net,
        gl.slogWin,
        gl.slogLose,
        gl.bowl,
        gl.roof,
        k.power.off,
        k.power.on,
        k.over.win,
        k.over.lose,
        k.sandalHit,
        ...k.whiff,
      ]),
    ],
    আম্মু: [
      ...new Set([...k.ammu.call, ...k.city.ammu]),
      ...k.ammu.ok,
      ...k.ammu.angry,
      k.ammu.answer,
    ],
    চিল্লানি: k.memes,
    চাচা: Object.values(k.chacha).flat(),
    দারোয়ান: [...new Set(Object.values(k.city.watcher).flat())],
    গলি: [
      k.city.roof,
      k.city.generator,
      ...k.city.fetch,
      ...k.city.aunty,
      ...k.city.uncle,
      ...k.city.sorry,
    ],
    Bot: [...k.bot.leave, ...k.bot.win, ...k.bot.lose],
  },
  eu = class {
    pack;
    audio;
    micBusy;
    tab = `খেলা`;
    live = null;
    stream = null;
    target = ``;
    constructor(e, t, n) {
      ((this.pack = e),
        (this.audio = t),
        (this.micBusy = n),
        I(
          j(`voice-tabs`),
          Object.keys(_l).map((e) => [e, e]),
          () => this.tab,
          (e) => {
            ((this.tab = e), this.draw());
          },
        ));
      let r = j(`voice-file`);
      ((r.onchange = async () => {
        let e = r.files?.[0];
        e &&
          (this.note(`একটু খাড়া...`),
          await this.save(this.target, await e.arrayBuffer()));
      }),
        (j(`voice-done`).onclick = () => this.close()),
        (e.onChange = () => this.draw()));
    }
    open() {
      (this.draw(), F(`s-voice`));
    }
    close() {
      (this.live?.rec.stop(),
        this.stream &&
          !this.micBusy() &&
          (this.stream.getTracks().forEach((e) => e.stop()),
          (this.stream = null),
          this.audio.session(`playback`)),
        F(`s-menu`));
    }
    note(e) {
      j(`voice-note`).textContent = e;
    }
    draw() {
      j(`voice-list`).replaceChildren(
        ..._l[this.tab].map((e) => {
          let t = this.pack.has(e),
            n = this.live?.line === e,
            r = M(`div`, `voice-row${t ? ` has` : ``}`),
            i = (t, n, i, a = ``) => {
              let o = M(`button`, a);
              ((o.type = `button`),
                o.setAttribute(`aria-label`, `${n}: ${e.replace(`{n}! `, ``)}`),
                (o.innerHTML = `<svg viewBox="0 0 24 24">${hl[t]}</svg>`),
                (o.onclick = i),
                r.append(o));
            };
          return (
            r.append(M(`span`, ``, e.replace(`{n}! `, ``))),
            t &&
              !n &&
              (i(`play`, `শোন`, () => this.pack.play(e, `studio`)),
              i(
                `del`,
                `মুইছা ফেল`,
                () => void this.pack.remove(e).then(() => this.draw()),
              )),
            i(
              n ? `stop` : `rec`,
              n ? `থাম` : `Record কর`,
              () => (n ? this.live?.rec.stop() : void this.record(e)),
              `rec${n ? ` live` : ``}`,
            ),
            i(`up`, `Upload কর`, () => {
              this.target = e;
              let t = j(`voice-file`);
              ((t.value = ``), t.click());
            }),
            r
          );
        }),
      );
    }
    async record(e) {
      if (this.live) return;
      try {
        (this.audio.session(`play-and-record`),
          this.stream?.active ||
            (this.stream = await navigator.mediaDevices.getUserMedia({
              audio: {
                echoCancellation: !1,
                noiseSuppression: !0,
                autoGainControl: !0,
              },
            })));
      } catch {
        this.note(
          P
            ? `এই app-এর ভেতরে mic বন্ধ। Phone-এর recorder দিয়া record কইরা পাশের upload button চাপ।`
            : window.isSecureContext
              ? `Mic-এর permission দে, না হইলে upload button দিয়া file দে।`
              : `Mic চালাইতে https link লাগবো। Upload কিন্তু চলবে।`,
        );
        return;
      }
      let t = new MediaRecorder(this.stream),
        n = [];
      ((this.live = {
        line: e,
        rec: t,
        timer: window.setTimeout(
          () => t.state === `recording` && t.stop(),
          6e3,
        ),
      }),
        (t.ondataavailable = (e) => {
          e.data.size && n.push(e.data);
        }),
        (t.onstop = async () => {
          (clearTimeout(this.live?.timer),
            (this.live = null),
            await this.save(
              e,
              await new Blob(n, { type: t.mimeType }).arrayBuffer(),
            ));
        }),
        t.start(),
        this.note(`চিল্লা এহন! শেষ হইলে আবার চাপ।`),
        this.draw());
    }
    async save(e, t) {
      try {
        let n = await this.pack.add(e, t);
        (this.note(
          n
            ? `বইসা গেছে! শুইনা দেখ।`
            : `বসছে, কিন্তু এই browser-এ জমা থাকলো না। Page বন্ধ করলে হারাইবো।`,
        ),
          this.pack.play(e, `studio`));
      } catch (e) {
        this.note(
          e.message === `quiet`
            ? `কিছু শোনা যায় নাই। আরেকটু জোরে চিল্লা!`
            : `এই file-টা পড়া গেল না। mp3, m4a বা wav দে।`,
        );
      }
      this.draw();
    }
  },
  tu = new URL(`ammu-D6_jT4qW.glb`, import.meta.url).href,
  nu = new URL(`chacha-XpTV6ZkG.glb`, import.meta.url).href,
  ru = new URL(`city-para-p1p2.glb`, import.meta.url).href,
  iu = new URL(`city_denim-BuIb64hU.glb`, import.meta.url).href,
  au = new URL(`city_guard-B4dSIS_2.glb`, import.meta.url).href,
  ou = new URL(`city_hoodie-BlpibioG.glb`, import.meta.url).href,
  cu = new URL(`city_track-DWRQximn.glb`, import.meta.url).href,
  lu = new URL(`court-B0pMHPFJ.glb`, import.meta.url).href,
  uu = new URL(`dog-D4Qism90.glb`, import.meta.url).href,
  du = new URL(`kid_a-05wpZ8fO.glb`, import.meta.url).href,
  fu = new URL(`kid_b-BAd-kWQ-.glb`, import.meta.url).href,
  pu = new URL(`kid_c-DLIplZIc.glb`, import.meta.url).href,
  mu = new URL(`nature-Y4UmLDby.glb`, import.meta.url).href,
  hu = new URL(`player_chador-FkjDBjLI.glb`, import.meta.url).href,
  gu = new URL(`player_jersey-D8U1nFCC.glb`, import.meta.url).href,
  _u = new URL(`player_lungi-CqPfM0jk.glb`, import.meta.url).href,
  ed = new URL(`player_monkey-BFyJbMCB.glb`, import.meta.url).href,
  basicGlb = new URL(`player_basic-court29.glb`, import.meta.url).href,
  td = new URL(`tea_glass-Ove82tOd.glb`, import.meta.url).href,
  nd = new URL(`yard-DbcaLpki.glb`, import.meta.url).href,
  rd = Object.assign({
    "../assets/models/ammu.glb": tu,
    "../assets/models/chacha.glb": nu,
    "../assets/models/city.glb": ru,
    "../assets/models/city_denim.glb": iu,
    "../assets/models/city_guard.glb": au,
    "../assets/models/city_hoodie.glb": ou,
    "../assets/models/city_track.glb": cu,
    "../assets/models/court.glb": lu,
    "../assets/models/dog.glb": uu,
    "../assets/models/kid_a.glb": du,
    "../assets/models/kid_b.glb": fu,
    "../assets/models/kid_c.glb": pu,
    "../assets/models/nature.glb": mu,
    "../assets/models/player_chador.glb": hu,
    "../assets/models/player_jersey.glb": gu,
    "../assets/models/player_lungi.glb": _u,
    "../assets/models/player_monkey.glb": ed,
    "../assets/models/player_basic.glb": basicGlb,
    "../assets/models/tea_glass.glb": td,
    "../assets/models/yard.glb": nd,
  }),
  id = (e) => rd[`../assets/models/${e}.glb`],
  ad = class {
    loader = new at().setMeshoptDecoder(dt);
    cache = new Map();
    active = 0;
    queue = [];
    acquire() {
      // At most 2 models download at once: slow mobile net must not
      // split bandwidth across ~6 MB of GLBs (court verdict P1).
      if (this.active < 2) return ((this.active += 1), Promise.resolve());
      return new Promise((r) => this.queue.push(r));
    }
    release() {
      let next = this.queue.shift();
      next ? next() : (this.active -= 1);
    }
    progress = new Map();
    onProgress = () => void 0;
    prepare = () => void 0;
    load(e) {
      let t = this.cache.get(e);
      if (t) return t;
      let n = id(e);
      return n
        ? (this.progress.set(e, 0),
          (t = (async () => {
            let lastErr;
            await this.acquire();
            try {
            for (let attempt = 0; attempt < 3; attempt++) {
              try {
                // Retry bypasses HTTP cache: a stale/partial cached GLB
                // must not be re-fetched identically (court verdict P0).
                let url =
                  attempt === 0
                    ? n
                    : `${n}${n.includes(`?`) ? `&` : `?`}retry=${attempt}&t=${Date.now()}`;
                return await Promise.race([
                  this.loader.loadAsync(url, (t) => {
              (this.progress.set(
                e,
                t.lengthComputable && t.total
                  ? Math.min(0.98, t.loaded / t.total)
                  : Math.min(0.95, t.loaded / 12e5),
              ),
                this.report());
                  }),
                  new Promise((_, reject) =>
                    setTimeout(
                      () =>
                        reject(
                          Error(
                            `timeout 30s loading ${e} (${n.split(`/`).pop()}) attempt ${attempt + 1}`,
                          ),
                        ),
                      30000,
                    ),
                  ),
                ]);
              } catch (err) {
                lastErr = Error(
                  `model ${e} (${n.split(`/`).pop()}) attempt ${attempt + 1}/3: ${err?.message ?? err}`,
                );
                this.progress.set(e, 0);
                await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
              }
            }
            throw lastErr;
            } finally {
              this.release();
            }
          })()
            .then(
              (t) => (
                this.progress.set(e, 1),
                this.report(),
                t.scene.traverse((t) => {
                  let n = t;
                  (n.isMesh && e !== `tea_glass` && od(n, e),
                    e === `city_hoodie` &&
                      n.name === `body` &&
                      Object.assign(n.material, { side: 2, shadowSide: 1 }));
                }),
                this.prepare(t.scene),
                t
              ),
            )).catch((err) => {
              throw (this.cache.delete(e), err);
            }),
          this.cache.set(e, t),
          t)
        : Promise.reject(Error(`missing model ${e}`));
    }
    async optional(e) {
      try {
        return await this.load(e);
      } catch (t) {
        return (console.warn(`model skipped:`, e, t), null);
      }
    }
    report() {
      let e = 0;
      for (let t of this.progress.values()) e += t;
      this.onProgress(e / Math.max(1, this.progress.size));
    }
  };
var bbSharpCache = new Map();
function bbSharpen(tex, strong) {
  // Player clarity (court14): upscale small character textures and
  // unsharp-mask + contrast the colour map once at load. Cached per
  // texture, so gameplay speed is untouched.
  try {
    let img = tex?.image;
    if (!img || !img.width || tex.userData?.bbSharp) return;
    let key = tex.uuid + (strong ? `:s` : ``);
    let canvas = bbSharpCache.get(key);
    if (!canvas) {
      let scale = img.width < 512 ? Math.min(4, 512 / img.width) : img.width <= 512 ? 2 : 1;
      canvas = document.createElement(`canvas`);
      canvas.width = Math.min(1024, Math.round(img.width * scale));
      canvas.height = Math.min(1024, Math.round(img.height * scale));
      let ctx = canvas.getContext(`2d`, { willReadFrequently: !0 });
      ctx.imageSmoothingEnabled = !0;
      ctx.imageSmoothingQuality = `high`;
      try { ctx.filter = strong ? `contrast(1.13) saturate(1.09) brightness(1.02)` : `contrast(1.09) saturate(1.07) brightness(1.02)`; } catch {}
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      try { ctx.filter = `none`; } catch {}
      let w = canvas.width, h = canvas.height,
        src = ctx.getImageData(0, 0, w, h), px = src.data,
        out = new Uint8ClampedArray(px), k = strong ? 0.34 : 0.22;
      for (let y = 1; y < h - 1; y++)
        for (let x = 1; x < w - 1; x++) {
          let i = (y * w + x) * 4;
          for (let c = 0; c < 3; c++)
            out[i + c] = px[i + c] * (1 + 4 * k) - k * (px[i - 4 + c] + px[i + 4 + c] + px[i - w * 4 + c] + px[i + w * 4 + c]);
        }
      src.data.set(out);
      ctx.putImageData(src, 0, 0);
      bbSharpCache.set(key, canvas);
    }
    tex.image = canvas;
    tex.needsUpdate = !0;
    (tex.userData ??= {}).bbSharp = !0;
  } catch {}
}
function od(e, model) {
  let t = e.material;
  e.name === `net` || e.parent?.name === `net`
    ? ((t.transparent = !0),
      (t.alphaTest = 0.02),
      (t.depthWrite = !1),
      (t.side = 2),
      (e.renderOrder = 3))
    : (t.transparent || t.alphaTest > 0) &&
      ((t.transparent = !1),
      (t.depthWrite = !0),
      (t.alphaTest = 0.42),
      (t.alphaToCoverage = !0));
  let bbChar = /^(player_|city_|kid_|chacha|ammu)/.test(model || ``);
  if (t.map && (bbChar || /^(court|yard|nature)/.test(model || ``))) bbSharpen(t.map, bbChar);
  for (let e of [t.map, t.normalMap, t.roughnessMap, t.emissiveMap]) e && ((e.anisotropy = 16), (e.magFilter = 1006), (e.minFilter = 1008), (e.generateMipmaps = !0));
  // PBR pass (court24), once per shared material: metals/gloss pick up
  // the scene environment, cloth stays matte, emissive maps glow a
  // little stronger so bulbs/windows read at night.
  if (t.isMeshStandardMaterial && !t.userData?.bbGfx) {
    (t.userData ??= {}).bbGfx = !0;
    let metal = t.metalness ?? 0;
    t.envMapIntensity = 0.35 + metal * 1.1 + (t.roughness < 0.4 ? 0.35 : 0);
    if (metal > 0.2) t.roughness = Math.max(0.24, t.roughness * 0.85);
    if (t.normalMap && t.normalScale) t.normalScale.setScalar(1.15);
    if (t.emissiveMap) t.emissiveIntensity = Math.max(t.emissiveIntensity || 1, 1.45);
    // Player + clothes (court25): the GLB mesh itself cannot change,
    // so cloth weave/folds come from texture relief — the sharpened
    // colour map doubles as a bump map (pattern/fold shading gains
    // depth under the lamps, flat skin stays flat), cloth roughness
    // stays matte while env/rim light separates player from ground.
    // One shared texture, no new download or draw call.
    if (bbChar && t.map && !t.normalMap && !t.bumpMap) {
      t.bumpMap = t.map;
      t.bumpScale = 0.35;
    }
    if (bbChar && metal < 0.2) {
      t.roughness = Math.max(t.roughness, 0.74);
      t.envMapIntensity = Math.max(t.envMapIntensity, 0.55);
    }
  }
  e.castShadow = e.receiveShadow = !0;
}
var sd = {
    low: {
      lampPacks: 1,
      fogTaps: 1,
      detail: 1,
      mist: 16,
      moths: 0,
      flames: 3,
      smoke: 6,
      embers: 10,
      dust: 70,
      impactSparks: 0,
      cloudSteps: 4,
    },
    medium: {
      lampPacks: 2,
      fogTaps: 1,
      detail: 2,
      mist: 28,
      moths: 4,
      flames: 4,
      smoke: 10,
      embers: 18,
      dust: 150,
      impactSparks: 10,
      cloudSteps: 8,
    },
    high: {
      lampPacks: 2,
      fogTaps: 2,
      detail: 2,
      mist: 42,
      moths: 6,
      flames: 5,
      smoke: 8,
      embers: 28,
      dust: 260,
      impactSparks: 18,
      cloudSteps: 14,
    },
  },
  cd = {
    air: 0.0085,
    ground: 0.017,
    falloff: 0.42,
    lampRadius: 1.6,
    fireRadius: 1.5,
    court: 0.72,
    fields: 1.28,
  },
  W = {
    lit: {
      horizon: new y(`#2b4557`),
      high: new y(`#162939`),
      zenith: new y(`#09121c`),
      moon: 0.85,
      stars: 0.6,
    },
    dark: {
      horizon: new y(`#2b4054`),
      high: new y(`#1a2c40`),
      zenith: new y(`#0b1624`),
      moon: 1.25,
      stars: 1.1,
    },
  },
  ld = new y(1, 0.6, 0.29),
  ud = new y(1, 0.36, 0.09),
  dd = new b(-0.2213, 0.1538, -1).normalize(),
  fd = (e) => (Number.isInteger(e) ? `${e}.0` : `${e}`),
  pd = (e) => `
uniform sampler3D bbNoise;
uniform vec4 bbLampX[${e.lampPacks}];
uniform vec4 bbLampY[${e.lampPacks}];
uniform vec4 bbLampZ[${e.lampPacks}];
uniform vec4 bbLampI[${e.lampPacks}];
uniform vec4 bbFire;    // xyz world, w strength
uniform vec3 bbHorizon; // fog colour level with the eye
uniform vec3 bbHigh;    // fog colour higher up
uniform vec3 bbLamp;    // light the fog scatters around a bulb
uniform vec3 bbEmber;   // the same around the fire
uniform vec4 bbMoon;    // xyz direction, w strength
uniform vec3 bbWind;    // noise offset, wrapped to 0..1

/** Light that lamps scatter toward the eye along a ray: a soft peak at the ray's closest point to each bulb. */
float bbLamps(vec3 C, vec3 D, float L) {
  float sum = 0.0;
  for (int i = 0; i < ${e.lampPacks}; i++) {
    vec4 x = bbLampX[i] - C.x, y = bbLampY[i] - C.y, z = bbLampZ[i] - C.z;
    vec4 t = clamp(x * D.x + y * D.y + z * D.z, 0.0, L);
    x -= D.x * t; y -= D.y * t; z -= D.z * t;
    vec4 q = 1.0 / (1.0 + (x * x + y * y + z * z) * ${fd(1 / cd.lampRadius ** 2)});
    sum += dot(q * (q + 0.012), bbLampI[i]);
  }
  return sum;
}
float bbFireGlow(vec3 C, vec3 D, float L) {
  vec3 v = bbFire.xyz - C;
  v -= D * clamp(dot(v, D), 0.0, L);
  float q = 1.0 / (1.0 + dot(v, v) * ${fd(1 / cd.fireRadius ** 2)});
  return q * (q + 0.08) * bbFire.w;
}
/** Colour of endless fog in a direction. The sky ends in exactly this at the horizon, so there is no seam. */
vec3 bbAir(vec3 D) {
  float m = max(dot(D, bbMoon.xyz), 0.0);
  m *= m; m *= m; m *= m;
  return mix(bbHorizon, bbHigh, smoothstep(0.0, 0.55, D.y)) * (1.0 + m * m * bbMoon.w * 0.55);
}
/** Fog between the eye and a point: an exponential ground layer integrated along the ray, plus thin air. */
float bbDepth(vec3 C, vec3 D, float L) {
  float a = ${fd(cd.falloff)} * D.y * L;
  a = abs(a) < 1e-3 ? 1e-3 : a;
  return L * (${fd(cd.air)} + ${fd(cd.ground)} * exp(-${fd(cd.falloff)} * max(C.y, 0.0)) * (1.0 - exp(-a)) / a);
}
float bbOutside(vec3 P) { return smoothstep(0.0, 7.0, length(max(abs(P.xz) - vec2(4.4, 7.6), 0.0))); }

/** rgb = light added by the fog, a = share of the surface that still shows. */
vec4 bbFog(vec3 P, vec3 C) {
  vec3 D = P - C;
  float L = length(D);
  D /= max(L, 1e-4);
  float out_ = bbOutside(P), depth = bbDepth(C, D, L) * mix(${fd(cd.court)}, ${fd(cd.fields)}, out_);
  ${e.fogTaps > 0 ? `float n = texture(bbNoise, P * vec3(0.041, 0.1, 0.041) + bbWind).r;` : `const float n = 0.5;`}
  ${e.fogTaps > 1 ? `n = mix(n, texture(bbNoise, (C + D * L * 0.66) * vec3(0.06, 0.12, 0.06) + bbWind.zyx).g, 0.4);` : ``}
  depth *= 1.0 + (n - 0.5) * mix(0.35, 1.9, out_) * smoothstep(75.0, 25.0, L); // far banks melt together instead of striping
  float clear = exp(-depth * depth);
  // Wisps that lie on the ground away from the court.
  clear *= 1.0 - smoothstep(0.5, 0.85, n) * exp(-max(P.y, 0.0) * 2.0) * smoothstep(9.0, 20.0, L) * mix(0.04, 0.55, out_);
  vec3 lit = bbLamp * bbLamps(C, D, L) * (0.55 + 0.9 * n) + bbEmber * bbFireGlow(C, D, L);
  return vec4(bbAir(D) * (1.0 - clear) + lit, clear);
}
/** Light arriving at a small thing floating in the air (mist, dust, breath, smoke). */
vec3 bbLitAt(vec3 P) {
  return bbLamp * bbLamps(P, vec3(0.0, 1.0, 0.0), 0.0) + bbEmber * bbFireGlow(P, vec3(0.0, 1.0, 0.0), 0.0);
}
/** One grey level of noise hides the banding that dark gradients show on phone screens. */
#define bbDither() vec3((fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0)
`,
  md = (e) => `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(${e});
`,
  G = 32;
function hd(e) {
  let t = e >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let e = Math.imul(t ^ (t >>> 15), t | 1);
    return (
      (((e ^= e + Math.imul(e ^ (e >>> 7), e | 61)) ^ (e >>> 14)) >>> 0) /
      4294967296
    );
  };
}
function gd(e, t, n, r) {
  let i = new Float32Array(n * G * r);
  for (let a = 0; a < G; a++) {
    let o = (a / G) * t,
      s = Math.floor(o),
      c = o - s,
      l = 1 - c,
      u = [
        (l * l * l) / 6,
        (3 * c * c * c - 6 * c * c + 4) / 6,
        (3 * l * l * l - 6 * l * l + 4) / 6,
        (c * c * c) / 6,
      ];
    for (let o = 0; o < 4; o++) {
      let c = (s + o - 1 + t) % t,
        l = u[o];
      for (let o = 0; o < n; o++)
        for (let n = 0; n < r; n++)
          i[(o * G + a) * r + n] += l * e[(o * t + c) * r + n];
    }
  }
  return i;
}
function _d(e, t) {
  let n = new Float32Array(1024 * G),
    r = 1;
  for (let i of e) {
    let e = Float32Array.from({ length: i * i * i }, () => t() * 2 - 1);
    ((e = gd(e, i, i * i, 1)), (e = gd(e, i, i, G)), (e = gd(e, i, 1, 1024)));
    for (let t = 0; t < n.length; t++) n[t] += e[t] * r;
    r *= 0.62;
  }
  let i = 0,
    a = 0;
  for (let e of n) ((i += e), (a += e * e));
  i /= n.length;
  let o = Math.sqrt(a / n.length - i * i);
  for (let e = 0; e < n.length; e++) n[e] = 0.5 + ((n[e] - i) / o) * 0.18;
  return n;
}
function ef() {
  let e = hd(20261224),
    n = _d([4, 8, 16], e),
    i = _d([8, 16], e),
    s = new Uint8Array(1024 * G * 2);
  for (let e = 0; e < 1024 * G; e++)
    ((s[e * 2] = Math.max(0, Math.min(255, n[e] * 255))),
      (s[e * 2 + 1] = Math.max(0, Math.min(255, i[e] * 255))));
  let c = new _e(s, G, G, G);
  return (
    (c.format = gt),
    (c.type = t),
    (c.wrapS = c.wrapT = c.wrapR = r),
    (c.magFilter = o),
    (c.minFilter = a),
    (c.generateMipmaps = !0),
    (c.unpackAlignment = 1),
    (c.needsUpdate = !0),
    c
  );
}
function tf(e, t, n = !1) {
  let r = new mt();
  (r.setAttribute(
    `position`,
    new fe(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3),
  ),
    r.setIndex([0, 1, 2, 0, 2, 3]));
  for (let [a, o] of Object.entries(t)) {
    let t = new i(o, o.length / e);
    (n && t.setUsage(le), r.setAttribute(a, t));
  }
  return ((r.instanceCount = e), r);
}
function nf(e, t, n, r) {
  return new ae({
    uniforms: { ...e.uniforms, ...t },
    vertexShader: e.library + n,
    fragmentShader: e.library + r,
    transparent: !0,
    depthWrite: !1,
    depthTest: !0,
    premultipliedAlpha: !0,
    side: 2,
  });
}
function rf(e, t, r, i) {
  let a = new n(e, t);
  return (
    (a.name = i),
    (a.frustumCulled = !1),
    (a.renderOrder = r),
    (a.matrixAutoUpdate = !1),
    (a.raycast = () => void 0),
    a
  );
}
function af(e) {
  (e.removeFromParent(), e.geometry.dispose(), e.material.dispose());
}
var of = 0,
  sf = 1,
  cf = 2,
  lf = 3,
  uf = `
attribute vec4 aPlace; // offset xyz, kind
attribute vec4 aShape; // half width, height, seed, speed
uniform float uTime;
uniform float uHeat;
varying vec2 vUv;
varying vec4 vInfo; // kind, seed, age 0..1, strength
varying vec3 vAir;
void main() {
  float kind = aPlace.w, seed = aShape.z, clock = uTime * aShape.w + seed, age = 0.0, strength = uHeat;
  vec3 at = (modelMatrix * vec4(aPlace.xyz, 1.0)).xyz, P;
  vec3 eye = cameraPosition - at;
  vec3 right = normalize(vec3(eye.z, 0.0, -eye.x));
  if (kind < 0.5) {
    P = at + vec3(position.x, 0.0, position.y) * aShape.x;
  } else if (kind < 1.5) {
    // Smoke: climbs, bends with the wind, opens up and dissolves.
    age = fract(clock);
    float turn = fract(sin(floor(clock) * 12.9898 + seed * 78.233) * 43758.5453);
    vec3 c = at + vec3((turn - 0.5) * 0.25 + age * age * 1.5, 0.75 + age * aShape.y, (turn - 0.5) * 0.4 - age * 0.35);
    float size = aShape.x * (0.35 + 1.5 * age), spin = (turn - 0.5) * 3.0 + age * (turn - 0.5) * 2.0;
    vec2 q = mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * position.xy * size;
    P = c + right * q.x + vec3(0.0, q.y, 0.0);
    strength = smoothstep(0.0, 0.18, age) * (1.0 - age) * (1.0 - age);
  } else if (kind < 2.5) {
    P = at + right * position.x * aShape.x + vec3(0.0, (position.y * 0.5 + 0.5) * aShape.y, 0.0);
  } else {
    // Ember: rides the hot air in a loose spiral and burns out.
    age = fract(clock);
    float turn = fract(sin(floor(clock) * 12.9898 + seed * 78.233) * 43758.5453), a = turn * 6.2832 + age * 5.0;
    vec3 c = at + vec3(cos(a) * (0.1 + age * 0.4) + age * age * 0.9, 0.35 + age * (0.4 + aShape.y * (0.5 + turn)), sin(a) * (0.1 + age * 0.35));
    vec3 view = normalize(cameraPosition - c);
    P = c + (right * position.x + cross(view, right) * position.y) * aShape.x * (1.0 - 0.5 * age);
    strength = uHeat * smoothstep(0.0, 0.06, age) * smoothstep(1.0, 0.45, age) * (0.6 + 0.4 * sin(uTime * 17.0 + seed * 60.0));
  }
  vec4 fog = bbFog(P, cameraPosition);
  vAir = kind > 0.5 && kind < 1.5 ? (bbHorizon * 1.5 + bbLitAt(P) * 0.9) * fog.a + fog.rgb : vec3(fog.a);
  vUv = position.xy;
  vInfo = vec4(kind, seed, age, strength);
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
}`,
  df = (e) => `
uniform float uTime;
varying vec2 vUv;
varying vec4 vInfo;
varying vec3 vAir;
void main() {
  float kind = vInfo.x, seed = vInfo.y, cover = 0.0;
  vec3 col = vec3(0.0);
  float r2 = dot(vUv, vUv);
  if (kind < 0.5) {
    float e = max(1.0 - r2, 0.0);
    col = bbEmber * e * e * e * 0.1 * vInfo.w;
  } else if (kind < 1.5) {
    float n = texture(bbNoise, vec3(vUv * 0.16 + seed * 5.0, vInfo.z * 0.25 + seed)).r;
    float e = max(1.0 - r2, 0.0);
    cover = e * e * smoothstep(0.3, 0.78, n) * vInfo.w * 0.42;
    col = vAir;
  } else if (kind < 2.5) {
    // Flame: a tapering body pushed sideways by rising noise and eaten from the top by the same noise.
    float h = vUv.y * 0.5 + 0.5, x = vUv.x * 1.45; // wider card than flame, so licks never meet its edge
    vec2 a = texture(bbNoise, vec3(x * 0.2 + seed * 3.0, h * 0.24 - uTime * 0.46, uTime * 0.07 + seed)).rg;
    ${e > 1 ? `vec2 b = texture(bbNoise, vec3(x * 0.5 - seed, h * 0.44 - uTime * 0.83, uTime * 0.13 + seed * 2.0)).rg;` : `vec2 b = a.gr;`}
    x += (a.r - 0.5) * 2.2 * h + (b.g - 0.5) * 1.1 * sqrt(h);
    float width = 0.72 * pow(max(1.0 - h, 0.0), 0.62) * smoothstep(-0.12, 0.22, h) + 0.03;
    float body = 1.0 - pow(abs(x) / width, 1.6);
    float heat = body * 1.08 - (h * 1.2 + 0.06) * (0.4 + 1.05 * smoothstep(0.25, 0.75, b.r));
    heat = smoothstep(0.0, 1.15, heat) * smoothstep(1.0, 0.62, abs(vUv.x)) * smoothstep(1.0, 0.5, h) * smoothstep(0.0, 0.07, h);
    col = vec3(1.0, 0.13, 0.015) * smoothstep(0.0, 0.22, heat) * 0.5 + vec3(1.0, 0.36, 0.05) * smoothstep(0.12, 0.6, heat) * 1.05 + vec3(1.0, 0.68, 0.28) * smoothstep(0.5, 1.0, heat) * 1.5;
    col *= vInfo.w;
    cover = smoothstep(0.0, 0.5, heat) * 0.75;
  } else {
    col = mix(vec3(1.0, 0.5, 0.13), vec3(1.0, 0.16, 0.02), vInfo.z) * exp(-r2 * 2.0) * max(1.0 - r2, 0.0) * 3.2 * vInfo.w;
    cover = 0.0;
  }
  if (kind < 0.5 || kind > 1.5) col *= vAir;
  gl_FragColor = vec4(col, 1.0);
  ${md(`kind > 0.5 && kind < 1.5 ? gl_FragColor.rgb * cover : gl_FragColor.rgb, cover`)}
}`,
  ff = class {
    fog;
    mesh;
    light = new s(`#ff8a3a`, 0, 11, 2);
    time = { value: 0 };
    heat = { value: 1 };
    world = new b();
    at = new b();
    clock = 0;
    constructor(e, t) {
      this.fog = e;
      let n = sd[t],
        r = hd(41),
        i = (e, t) => e + r() * (t - e),
        a = [],
        o = [],
        s = (e, t, n, i, s, c, l) => {
          (a.push(t, n, i, e), o.push(s, c, r(), l));
        };
      s(of, 0, 0.045, 0, 2.6, 0, 0);
      for (let e = 0; e < n.smoke; e++)
        s(sf, 0, 0, 0, i(0.5, 0.75), i(2.6, 3.6), i(0.16, 0.2));
      for (let [e, t, r, i] of [
        [0.02, -0.12, 0.72, 1.2],
        [-0.15, -0.04, 0.58, 0.86],
        [0.16, 0, 0.55, 0.78],
        [0, 0.09, 0.6, 0.92],
        [-0.05, 0.17, 0.48, 0.5],
      ].slice(0, n.flames))
        s(cf, e, 0.03, t, r, i, 0);
      for (let e = 0; e < n.embers; e++)
        s(lf, 0, 0, 0, i(0.011, 0.02), i(1, 2.2), i(0.22, 0.5));
      let c = tf(a.length / 4, {
        aPlace: Float32Array.from(a),
        aShape: Float32Array.from(o),
      });
      ((this.mesh = rf(
        c,
        nf(e, { uTime: this.time, uHeat: this.heat }, uf, df(n.detail)),
        2,
        `atmosphere-fire`,
      )),
        (this.mesh.visible = !1),
        (this.light.name = `atmosphere-fire-light`));
    }
    place(e) {
      (this.at.copy(e),
        this.mesh.position.copy(e),
        this.mesh.updateMatrix(),
        (this.mesh.visible = !0));
    }
    update(e, t) {
      if (!this.mesh.visible) return;
      ((this.time.value = (this.time.value + e) % 1e3),
        (this.clock += e * (0.5 + 0.5 * t)));
      let n = this.clock,
        r = Math.sin(n * 1.9) * 0.5 + Math.sin(n * 3.1 + 1.3) * 0.5,
        i =
          Math.sin(n * 11.3) * 0.5 +
          Math.sin(n * 17.9 + 2.1) * 0.3 +
          Math.sin(n * 27.1) * 0.2,
        a = 1 + (r * 0.12 + i * 0.13) * (0.35 + 0.65 * t);
      ((this.heat.value = 0.92 + (a - 1) * 0.6),
        (this.light.intensity = 7.5 * a),
        this.light.position.set(
          this.at.x + i * 0.05 * t,
          this.at.y + 0.85 + r * 0.05 * t,
          this.at.z + 0.12 + r * 0.04 * t,
        ),
        this.world.set(0, 0.5, 0).applyMatrix4(this.mesh.matrixWorld),
        this.fog.uniforms.bbFire.value.set(
          this.world.x,
          this.world.y,
          this.world.z,
          0.42 * a,
        ));
    }
    dispose() {
      (af(this.mesh), this.light.removeFromParent(), this.light.dispose());
    }
  },
  pf = (e, t, n) => (e.includes(t) ? e.replace(t, () => n) : e),
  mf = class {
    scene;
    quality;
    library;
    uniforms;
    packs;
    weights = [];
    undo = new Map();
    fallback = new de(`#465a67`, 0.028);
    fallbackLit = new y(`#465a67`);
    fallbackDark = new y(`#33506b`);
    previousFog;
    constructor(e, t) {
      ((this.scene = e), (this.quality = t));
      let n = sd[t],
        r = () => Array.from({ length: n.lampPacks }, () => new ot());
      ((this.packs = n.lampPacks),
        (this.library = pd(n)),
        (this.uniforms = {
          bbNoise: { value: ef() },
          bbLampX: { value: r() },
          bbLampY: { value: r() },
          bbLampZ: { value: r() },
          bbLampI: { value: r() },
          bbFire: { value: new ot(0, -50, 0, 0) },
          bbHorizon: { value: W.lit.horizon.clone() },
          bbHigh: { value: W.lit.high.clone() },
          bbLamp: { value: ld.clone() },
          bbEmber: { value: ud.clone() },
          bbMoon: { value: new ot(dd.x, dd.y, dd.z, 1) },
          bbWind: { value: new b() },
        }),
        (this.previousFog = e.fog),
        (e.fog ??= this.fallback));
    }
    setLamps(e) {
      let t = Math.min(1, 5 / Math.max(e.length, 1)),
        n = e.map((e) => ({ x: e.x, y: e.y, z: e.z, w: t }));
      for (; n.length > this.packs * 4;) {
        let e = 0,
          t = 1,
          r = 1 / 0;
        for (let i = 0; i < n.length; i++)
          for (let a = i + 1; a < n.length; a++) {
            let o = n[i],
              s = n[a],
              c = (o.x - s.x) ** 2 + (o.y - s.y) ** 2 + (o.z - s.z) ** 2;
            c < r && ((r = c), (e = i), (t = a));
          }
        let i = n[e],
          a = n[t],
          o = i.w + a.w;
        ((n[e] = {
          x: (i.x * i.w + a.x * a.w) / o,
          y: (i.y * i.w + a.y * a.w) / o,
          z: (i.z * i.w + a.z * a.w) / o,
          w: o,
        }),
          n.splice(t, 1));
      }
      let { bbLampX: r, bbLampY: i, bbLampZ: a, bbLampI: o } = this.uniforms;
      for (let e = 0; e < this.packs * 4; e++) {
        let t = n[e],
          s = e >> 2,
          c = e & 3;
        (r.value[s].setComponent(c, t?.x ?? 0),
          i.value[s].setComponent(c, t?.y ?? 0),
          a.value[s].setComponent(c, t?.z ?? 0),
          o.value[s].setComponent(c, t?.w ?? 0));
      }
      this.weights = n.map((e) => e.w);
    }
    setEye(e) {
      let t = e.matrixWorld.elements,
        { bbLampX: n, bbLampY: r, bbLampZ: i, bbLampI: a } = this.uniforms;
      for (let e = 0; e < this.weights.length; e++) {
        let o = e >> 2,
          s = e & 3,
          c = Math.hypot(
            n.value[o].getComponent(s) - t[12],
            r.value[o].getComponent(s) - t[13],
            i.value[o].getComponent(s) - t[14],
          );
        a.value[o].setComponent(
          s,
          this.weights[e] * (0.3 + 0.7 * g.smoothstep(c, 5, 16)),
        );
      }
    }
    setLight(e, t) {
      let n = this.uniforms;
      (n.bbHorizon.value.lerpColors(W.dark.horizon, W.lit.horizon, e),
        n.bbHigh.value.lerpColors(W.dark.high, W.lit.high, e),
        (n.bbMoon.value.w = W.dark.moon + (W.lit.moon - W.dark.moon) * e),
        n.bbLamp.value.copy(ld).multiplyScalar(0.27 * t),
        this.fallback.color.lerpColors(this.fallbackDark, this.fallbackLit, e));
    }
    patch(e) {
      e.traverse((e) => {
        let t = e.material;
        if (Array.isArray(t)) for (let e of t) this.patchMaterial(e);
        else t && this.patchMaterial(t);
      });
    }
    patchMaterial(e) {
      let t = e;
      if (this.undo.has(e) || t.isShaderMaterial || t.fog === !1) return;
      let n = t.isShadowMaterial ? `shadow` : e.blending === 2 ? `add` : `mix`,
        r = e.onBeforeCompile,
        i = e.customProgramCacheKey,
        a = Object.hasOwn(e, `customProgramCacheKey`)
          ? i.call(e)
          : r.toString();
      ((e.onBeforeCompile = (t, i) => {
        (r.call(e, t, i), this.inject(t, n));
      }),
        (e.customProgramCacheKey = () => `bbfog:${this.quality}:${n}:${a}`),
        (e.needsUpdate = !0));
      let o = () => {
        this.undo.delete(e);
      };
      (e.addEventListener(`dispose`, o),
        this.undo.set(e, () => {
          (e.removeEventListener(`dispose`, o),
            (e.onBeforeCompile = r),
            (e.customProgramCacheKey = i),
            (e.needsUpdate = !0));
        }));
    }
    inject(e, t) {
      Object.assign(e.uniforms, this.uniforms);
      let n = e.vertexShader,
        r = e.fragmentShader;
      ((n = pf(n, `#include <fog_pars_vertex>`, `varying vec3 vBbWorld;`)),
        (n = pf(
          n,
          `#include <fog_vertex>`,
          `vBbWorld = (vec4(mvPosition.xyz, 0.0) * viewMatrix).xyz + cameraPosition;`,
        )),
        (r = pf(
          r,
          `#include <fog_pars_fragment>`,
          `varying vec3 vBbWorld;
${this.library}`,
        )));
      let i = {
        mix: `gl_FragColor.rgb = gl_FragColor.rgb * bbF.a + bbF.rgb;`,
        add: `gl_FragColor.rgb *= bbF.a;`,
        shadow: `gl_FragColor.a *= bbF.a;`,
      }[t];
      ((r = pf(
        r,
        `#include <tonemapping_fragment>`,
        `{ vec4 bbF = bbFog(vBbWorld, cameraPosition); ${i} }
#include <tonemapping_fragment>`,
      )),
        (r = pf(
          r,
          `#include <fog_fragment>`,
          t === `mix` ? `gl_FragColor.rgb += bbDither();` : ``,
        )),
        (e.vertexShader = n),
        (e.fragmentShader = r));
    }
    dispose() {
      for (let e of [...this.undo.values()]) e();
      (this.undo.clear(),
        this.uniforms.bbNoise.value.dispose(),
        this.scene.fog === this.fallback &&
          (this.scene.fog = this.previousFog));
    }
  },
  hf = `
attribute vec4 aBulb; // xyz world, seed
uniform float uGlow;
uniform float uShare; // smaller, calmer halos when many bulbs hang close together
varying vec2 vUv;
varying vec2 vInfo; // strength, seed
void main() {
  vec4 view = viewMatrix * vec4(aBulb.xyz, 1.0);
  float d = max(-view.z, 0.01);
  // Never more than about a third of the picture height, however close the lamp is.
  float size = min(mix(1.25, 2.1, uShare), 0.34 * d / projectionMatrix[1][1]);
  vUv = position.xy;
  vInfo = vec2(smoothstep(1.2, 5.0, d) * mix(1.0, 0.55, smoothstep(12.0, 34.0, d)), aBulb.w);
  view.xy += position.xy * size;
  view.xyz *= 1.0 - min(0.35, d * 0.2) / d; // slide toward the eye: same place on screen, but in front of the wire and the pole
  gl_Position = uGlow < 0.004 || view.z > -0.2 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * view;
}`,
  gf = `
uniform float uGlow;
uniform float uShare;
uniform float uCurl;
varying vec2 vUv;
varying vec2 vInfo;
void main() {
  float r = length(vUv);
  if (r > 1.0) discard;
  vec2 ray = vUv / max(r, 1e-3);
  float n = texture(bbNoise, vec3(vUv * 0.13 + vInfo.y, uCurl)).r;
  float comb = texture(bbNoise, vec3(ray * 0.42 + vInfo.y * 3.0, uCurl + r * 0.05)).g;
  float edge = 1.0 - r * r;
  edge *= edge;
  float core = exp(-r * r * 1500.0) * 5.0;
  float bloom = 0.0085 / (r * r + 0.0075) * edge;
  float haze = exp(-r * 3.4) * edge * (0.45 + 1.1 * n);
  float streaks = smoothstep(0.5, 0.86, comb) * exp(-r * 5.0) * edge * smoothstep(0.02, 0.1, r);
  vec3 col = vec3(1.0, 0.86, 0.6) * core + vec3(1.0, 0.7, 0.36) * bloom * 0.8 + bbLamp * (haze * 0.95 * uShare + streaks * 0.9);
  // A filament that is going out turns red before it is dark.
  col *= mix(vec3(1.0, 0.3, 0.08), vec3(1.0), smoothstep(0.1, 0.8, uGlow)) * uGlow * vInfo.x;
  gl_FragColor = vec4(col, 1.0);
  ${md(`gl_FragColor.rgb, max(gl_FragColor.r, gl_FragColor.g)`)}
}`,
  _f = `
attribute float aSeed; // position = the bulb, in world space
uniform float uGlow;
uniform float uTime;
uniform float uPixels; // drawing buffer height
varying float vLight;
varying float vWings;
void main() {
  float s = aSeed * 6.2832, t = uTime * (1.1 + fract(aSeed * 7.3) * 1.5) + s * 9.0;
  float orbit = 0.1 + 0.32 * fract(aSeed * 13.7) + 0.09 * sin(t * 1.7 + s);
  vec3 P = position + vec3(sin(t) * orbit, sin(t * 1.37 + s * 3.0) * orbit * 0.7 - 0.06, cos(t * 1.13 + s) * orbit);
  vec4 view = viewMatrix * vec4(P, 1.0);
  float px = 0.042 * uPixels * 0.5 * projectionMatrix[1][1] / max(-view.z, 0.1);
  vWings = 0.3 + 0.7 * abs(sin(uTime * 19.0 + s * 20.0));
  float off = distance(P, position) * 2.6;
  vLight = uGlow * min(px / 1.6, 1.0) * smoothstep(1.0, 4.0, -view.z) / (1.0 + off * off);
  gl_PointSize = clamp(px, 1.6, 9.0);
  gl_Position = projectionMatrix * view;
}`,
  ep = `
varying float vLight;
varying float vWings;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  p.x /= vWings;
  float a = smoothstep(1.0, 0.45, length(p)) * vLight;
  gl_FragColor = vec4(1.0, 0.66, 0.34, 1.0);
  ${md(`gl_FragColor.rgb * a, a`)}
}`,
  tp = class {
    fog;
    quality;
    root = new x();
    glow = { value: 1 };
    curl = { value: 0 };
    time = { value: 0 };
    pixels = { value: 900 };
    buffer = new me();
    meshes = [];
    moths = null;
    constructor(e, t) {
      ((this.fog = e),
        (this.quality = t),
        (this.root.name = `atmosphere-halos`));
    }
    set(e) {
      if ((this.clear(), !e.length)) return;
      let t = hd(5),
        n = sd[this.quality].moths,
        r = rf(
          tf(e.length, {
            aBulb: Float32Array.from(e.flatMap((e) => [e.x, e.y, e.z, t()])),
          }),
          nf(
            this.fog,
            {
              uGlow: this.glow,
              uCurl: this.curl,
              uShare: { value: Math.min(1, 6 / e.length) },
            },
            hf,
            gf,
          ),
          5,
          `halos`,
        );
      if ((this.meshes.push(r), this.root.add(r), !n)) return;
      let i = new rt(),
        a = e.length * n;
      (i.setAttribute(
        `position`,
        new fe(
          Float32Array.from(
            Array.from({ length: a }, (t, r) =>
              e[Math.floor(r / n)].toArray(),
            ).flat(),
          ),
          3,
        ),
      ),
        i.setAttribute(`aSeed`, new fe(Float32Array.from({ length: a }, t), 1)),
        (this.moths = new u(
          i,
          nf(
            this.fog,
            { uGlow: this.glow, uTime: this.time, uPixels: this.pixels },
            _f,
            ep,
          ),
        )),
        (this.moths.frustumCulled = !1),
        (this.moths.renderOrder = 6),
        (this.moths.raycast = () => void 0),
        this.root.add(this.moths));
    }
    update(e, t, n, r) {
      ((this.glow.value = n),
        (this.curl.value = (this.curl.value + t * 0.01) % 1),
        (this.time.value = (this.time.value + e) % 3600),
        (this.pixels.value = r.getDrawingBufferSize(this.buffer).y),
        (this.root.visible = n > 0.004));
    }
    clear() {
      for (let e of this.meshes) af(e);
      ((this.meshes.length = 0),
        (this.moths &&=
          (this.moths.removeFromParent(),
          this.moths.geometry.dispose(),
          this.moths.material.dispose(),
          null)));
    }
    dispose() {
      (this.clear(), this.root.removeFromParent());
    }
  },
  np = 34,
  rp = `
attribute vec4 aPlace; // x, y, z, drift speed
attribute vec4 aShape; // half width, height, seed, strength
uniform float uDrift;
varying vec2 vUv;
varying vec3 vMist;
varying vec4 vInfo; // alpha, seed, aspect, world height
void main() {
  vec3 c = aPlace.xyz;
  c.x = mod(c.x + uDrift * aPlace.w + ${np}.0, 68.0) - ${np}.0;
  vec3 base = (modelMatrix * vec4(c, 1.0)).xyz, eye = cameraPosition - base;
  float far = length(eye.xz);
  vec3 right = vec3(eye.z, 0.0, -eye.x) / max(far, 0.01);
  vec3 P = base + right * position.x * aShape.x + vec3(0.0, (position.y * 0.5 + 0.5) * aShape.y, 0.0);
  vec4 fog = bbFog(base + vec3(0.0, aShape.y * 0.4, 0.0), cameraPosition);
  // Moonlit vapour, warmed by whatever lamp is near this end of the billow.
  vec3 near = mix(base, P, 0.7);
  near.y = base.y + aShape.y * 0.5;
  vec3 own = mix(bbHorizon, vec3(dot(bbHorizon, vec3(0.333))), 0.3) * 3.3 + bbLitAt(near) * 3.0;
  vMist = own * fog.a + fog.rgb;
  float alpha = aShape.w * smoothstep(${np}.0, 25.0, abs(c.x)) * smoothstep(5.0, 13.0, far) * mix(0.45, 1.0, fog.a);
  vUv = position.xy;
  vInfo = vec4(alpha, aShape.z, aShape.x / aShape.y, P.y);
  gl_Position = alpha < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(P, 1.0);
}`,
  ip = (e) => `
uniform float uCurl;
varying vec2 vUv;
varying vec3 vMist;
varying vec4 vInfo;
void main() {
  vec2 p = vUv;
  vec3 at = vec3(p.x * vInfo.z * 0.16 + vInfo.y * 7.0, p.y * 0.17 + vInfo.y * 3.0, vInfo.y * 5.0 + uCurl);
  float n = texture(bbNoise, at).r;
  n = n * 0.68 + 0.32 * texture(bbNoise, vec3(at.xy * 2.3 + vec2(uCurl, 0.0), vInfo.y * 9.0 + uCurl * 2.0)).g;
  float side = 1.0 - p.x * p.x;
  float top = 1.0 - smoothstep(-0.55, 0.95, p.y + (0.5 - n) * 1.5);
  float mask = side * side * top * smoothstep(1.0, 0.55, p.y) * smoothstep(0.02, 0.55, vInfo.w);
  float a = vInfo.x * mask * smoothstep(0.27, 0.64, n);
  gl_FragColor = vec4(vMist, 1.0);
  ${md(`gl_FragColor.rgb * a + bbDither() * a, a`)}
}`,
  ap = class {
    mesh;
    drift = { value: 0 };
    curl = { value: 0 };
    constructor(e, t) {
      let n = sd[t].mist,
        r = hd(77),
        i = (e, t) => e + r() * (t - e),
        a = [];
      for (let e = 0; e < n; e++) {
        let t = e / n,
          o = i(-34, np),
          s = r() < 0.8 ? 1 : 0.55,
          c = e % 4 == 3,
          l = c ? i(-10.4, -8.6) : -11.4 - 21 * t ** 1.25 - i(0, 1.5);
        a.push(
          c
            ? {
                place: [o, -0.05, l, 0.3 * s],
                shape: [i(4, 6.5), i(0.9, 1.4), r(), 0.4],
              }
            : {
                place: [o, -0.05, l, i(0.25, 0.5) * s],
                shape: [
                  i(6, 11) + t * 5,
                  i(1.7, 3) + t * 2.2,
                  r(),
                  i(0.62, 0.9),
                ],
              },
        );
      }
      a.sort((e, t) => e.place[2] - t.place[2]);
      let o = tf(n, {
        aPlace: Float32Array.from(a.flatMap((e) => e.place)),
        aShape: Float32Array.from(a.flatMap((e) => e.shape)),
      });
      this.mesh = rf(
        o,
        nf(e, { uDrift: this.drift, uCurl: this.curl }, rp, ip(sd[t].detail)),
        -30,
        `atmosphere-mist`,
      );
    }
    update(e) {
      ((this.drift.value += e),
        (this.curl.value = (this.curl.value + e * 0.012) % 1));
    }
    dispose() {
      af(this.mesh);
    }
  },
  op = `
attribute vec4 aFrom;  // xyz, birth time
attribute vec4 aSpeed; // xyz, life in seconds
attribute vec4 aLook;  // size, seed, kind, strength
uniform float uTime;
varying vec2 vUv;
varying vec4 vInfo;    // seed, age 0..1, alpha, world height
varying vec3 vColor;
`,
  sp = class {
    count;
    clock;
    mesh;
    from;
    speed;
    look;
    next = 0;
    until = -1;
    constructor(e, t, n, r, i, a, o) {
      ((this.count = e), (this.clock = t));
      let s = tf(
        e,
        {
          aFrom: new Float32Array(e * 4).fill(-1e4),
          aSpeed: new Float32Array(e * 4),
          aLook: new Float32Array(e * 4),
        },
        !0,
      );
      ((this.from = s.getAttribute(`aFrom`)),
        (this.speed = s.getAttribute(`aSpeed`)),
        (this.look = s.getAttribute(`aLook`)),
        (this.mesh = rf(s, nf(n, { uTime: t }, op + r, i), a, o)),
        (this.mesh.visible = !1));
    }
    add(e, t, n, r, i, a, o, s, c, l, u) {
      let d = this.next,
        f = this.clock.value + o;
      ((this.next = (d + 1) % this.count),
        this.from.setXYZW(d, e, t, n, f),
        this.speed.setXYZW(d, r, i, a, s),
        this.look.setXYZW(d, c, Math.random(), l, u),
        (this.from.needsUpdate =
          this.speed.needsUpdate =
          this.look.needsUpdate =
            !0),
        (this.until = Math.max(this.until, f + s)),
        (this.mesh.visible = !0));
    }
    update() {
      this.mesh.visible &&
        this.clock.value > this.until &&
        (this.mesh.visible = !1);
    }
    reset() {
      ((this.until = -1),
        (this.mesh.visible = !1),
        this.from.array.fill(-1e4),
        (this.from.needsUpdate = !0));
    }
    dispose() {
      af(this.mesh);
    }
  },
  cp = (e) => `
void main() {
  float t = uTime - aFrom.w, life = aSpeed.w, age = t / max(life, 0.01), size = aLook.x, seed = aLook.y, alpha = aLook.w;
  if (t < 0.0 || age >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec3 P = aFrom.xyz;
  ${e}
  vec3 fwd = normalize(cameraPosition - P), right = normalize(vec3(fwd.z, 0.0, -fwd.x)), up = cross(fwd, right);
  float a = seed * 6.2832 + age * (seed - 0.5) * 1.6;
  vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * size;
  P += right * q.x + up * q.y;
  vUv = position.xy;
  vInfo = vec4(seed, age, alpha * smoothstep(0.35, 1.2, length(cameraPosition - P)), P.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
}`,
  lp = `
varying vec2 vUv;
varying vec4 vInfo;
varying vec3 vColor;
void main() {
  float e = max(1.0 - dot(vUv, vUv), 0.0);
  float n = texture(bbNoise, vec3(vUv * 0.15 + vInfo.x * 9.0, vInfo.y * 0.2 + vInfo.x)).r;
  float a = e * e * smoothstep(0.25, 0.7, n + e * 0.15) * vInfo.z * smoothstep(0.0, 0.07, vInfo.w);
  gl_FragColor = vec4(vColor, 1.0);
  ${md(`gl_FragColor.rgb * a, a`)}
}`,
  up = cp(`
  float grain = step(0.5, aLook.z), slow = (1.0 - exp(-3.2 * t)) / 3.2;
  if (grain > 0.5) { P += aSpeed.xyz * t; P.y += -4.9 * t * t; alpha *= step(0.004, P.y) * (1.0 - age * age); }
  else { P += aSpeed.xyz * slow; P.y += t * 0.06; size *= 0.4 + 1.25 * sqrt(age); alpha *= smoothstep(0.0, 0.07, age) * (1.0 - age) * (1.0 - age); }
  vColor = (bbHorizon * 0.9 + bbLitAt(P + vec3(0.0, 0.8, 0.0)) * 3.0 + bbLamp * 0.62) * vec3(1.0, 0.74, 0.5);`),
  dp = cp(`
  P += aSpeed.xyz * (1.0 - exp(-2.6 * t)) / 2.6;
  P += vec3(sin(seed * 40.0 + t * 1.7) * 0.03, 0.07, cos(seed * 30.0 + t * 1.4) * 0.03) * t;
  size *= 0.3 + 1.6 * sqrt(age);
  alpha *= smoothstep(0.0, 0.12, age) * (1.0 - age) * (1.0 - age);
  vColor = bbHorizon * 1.9 + bbLitAt(P) * 2.4 + bbLamp * 0.85;`),
  fp = `
varying float vKind;
vec3 path(float t) {
  vec3 p = aFrom.xyz + aSpeed.xyz * (1.0 - exp(-1.3 * t)) / 1.3;
  p.y -= 3.1 * t * t;
  return p;
}
void main() {
  float t = uTime - aFrom.w, age = t / max(aSpeed.w, 0.01), kind = aLook.z;
  if (t < 0.0 || age >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vUv = position.xy;
  vKind = kind;
  if (kind > 0.5) {
    // Flash: the fog lights up blue-white for a moment.
    vec4 v = modelViewMatrix * vec4(aFrom.xyz, 1.0);
    v.xy += position.xy * min(aLook.x, 0.5 * -v.z / projectionMatrix[1][1]);
    v.xyz *= 1.0 + 0.5 / min(v.z, -1.0); // in front of the transformer, same place on screen
    float f = (1.0 - age) * (1.0 - age) * (0.55 + 0.45 * sin(t * 90.0));
    vColor = vec3(0.45, 0.7, 1.0) * aLook.w * f;
    vInfo = vec4(aLook.y, age, 1.0, 1.0);
    gl_Position = projectionMatrix * v;
  } else {
    // Streak: a ribbon from where the spark was a moment ago to where it is now.
    vec3 now = path(t), was = path(max(t - 0.035, 0.0));
    vec4 a = projectionMatrix * modelViewMatrix * vec4(was, 1.0), b = projectionMatrix * modelViewMatrix * vec4(now, 1.0);
    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    vec2 way = (b.xy / b.w - a.xy / a.w) * vec2(aspect, 1.0);
    way = length(way) < 1e-5 ? vec2(0.0, 1.0) : normalize(way);
    vec4 p = position.y > 0.0 ? b : a;
    vec2 off = (vec2(-way.y, way.x) * position.x + way * position.y) * max(aLook.x * projectionMatrix[1][1] / p.w, 0.0022);
    p.xy += off / vec2(aspect, 1.0) * p.w;
    vec3 hot = mix(vec3(0.8, 0.92, 1.0), vec3(1.0, 0.62, 0.22), smoothstep(0.0, 0.3, age));
    vColor = mix(hot, vec3(1.0, 0.2, 0.04), smoothstep(0.35, 1.0, age)) * aLook.w * (1.0 - age * age) * step(0.0, now.y);
    vInfo = vec4(aLook.y, age, 1.0, now.y);
    gl_Position = p;
  }
}`,
  pp = `
varying vec2 vUv;
varying vec4 vInfo;
varying vec3 vColor;
varying float vKind;
void main() {
  float r2 = dot(vUv, vUv), e = max(1.0 - r2, 0.0), shape;
  if (vKind > 0.5) {
    float n = texture(bbNoise, vec3(vUv * 0.2 + vInfo.x, vInfo.x)).r;
    shape = e * e * (0.05 / (r2 + 0.05) + 0.5 * smoothstep(0.3, 0.8, n));
  } else {
    shape = (1.0 - vUv.x * vUv.x) * smoothstep(-1.0, 0.7, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
  }
  gl_FragColor = vec4(vColor * shape, 1.0);
  ${md(`gl_FragColor.rgb, max(gl_FragColor.r, gl_FragColor.b) * 0.8`)}
}`,
  mp = (e) => (Math.random() - 0.5) * 2 * e,
  // Impact (court27) vertex: billboarded flash (kind 1), expanding
  // ring (kind 2), gravity sparks (kind 0). Reuses the sp pool attrs.
  ip26 = `
varying float vKind;
void main() {
  float t = uTime - aFrom.w, age = t / max(aSpeed.w, 0.01), kind = aLook.z;
  if (t < 0.0 || age >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vUv = vec2(0.0); vInfo = vec4(0.0); vColor = vec3(0.0); vKind = kind; return; }
  vec3 P = aFrom.xyz;
  float size = aLook.x;
  if (kind < 0.5) {
    P += aSpeed.xyz * t;
    P.y -= 2.6 * t * t;
  } else if (kind > 1.5) {
    size *= 0.25 + age * 1.5;
  } else {
    size *= 0.55 + age * 0.9;
  }
  vec3 fwd = normalize(cameraPosition - P), right = normalize(vec3(fwd.z, 0.0, -fwd.x)), upv = cross(fwd, right);
  P += right * position.x * size + upv * position.y * size;
  vUv = position.xy;
  vKind = kind;
  float fade = kind < 0.5 ? (1.0 - age) : (1.0 - age) * (1.0 - age);
  vInfo = vec4(aLook.y, age, aLook.w * fade, P.y);
  vColor = vec3(1.0, 0.72, 0.3);
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
}`,
  fp26 = `
varying vec2 vUv;
varying vec4 vInfo;
varying vec3 vColor;
varying float vKind;
void main() {
  float r2 = dot(vUv, vUv), r = sqrt(r2), shape;
  if (vKind > 1.5) {
    shape = smoothstep(0.14, 0.0, abs(r - 0.82)) * 0.8;
  } else if (vKind > 0.5) {
    shape = max(1.0 - r2, 0.0);
    shape = shape * shape * (0.35 + 0.65 * exp(-r2 * 6.0));
  } else {
    shape = max(1.0 - r2, 0.0);
    shape *= shape;
  }
  gl_FragColor = vec4(vColor * shape * vInfo.z, 1.0);
  ${md(`gl_FragColor.rgb, max(gl_FragColor.r, gl_FragColor.g) * 0.8`)}
}`,
  hp = class {
    root = new x();
    sparks;
    clock = { value: 0 };
    dustPool;
    impactPool;
    quality;
    breathPool;
    sparkPool;
    constructor(e, quality) {
      ((this.quality = quality),
        (this.root.name = `atmosphere-particles`),
        (this.dustPool = new sp(72, this.clock, e, up, lp, 3, `dust`)),
        (this.breathPool = new sp(36, this.clock, e, dp, lp, 4, `breath`)),
        (this.sparkPool = new sp(96, this.clock, e, fp, pp, 7, `sparks`)),
        // Impact flash/sparks/ring (court27): one pooled instanced
        // draw call, reused for every hit, nothing allocated per hit.
        (this.impactPool = new sp(64, this.clock, e, ip26, fp26, 8, `impact`)),
        (this.sparks = this.sparkPool.mesh),
        this.root.add(
          this.dustPool.mesh,
          this.breathPool.mesh,
          this.impactPool.mesh,
        ));
    }
    impact(e, kind) {
      // Golden flash at bat-ball contact; slog bigger.
      // Low quality: flash only. Medium/high add sparks + ring.
      let slog = kind === `slog`,
        sparks = sd[this.quality]?.impactSparks ?? 0;
      this.impactPool.add(
        e.x, e.y, e.z, 0, 0, 0, 0,
        slog ? 0.22 : 0.14,
        slog ? 0.62 : 0.34,
        1,
        slog ? 1.5 : 0.85,
      );
      if (sparks > 0)
        this.impactPool.add(
          e.x, e.y, e.z, 0, 0, 0, 0,
          0.34,
          slog ? 0.55 : 0.36,
          2,
          slog ? 0.45 : 0.28,
        );
      for (let i = 0; i < sparks; i++) {
        let a = Math.random() * Math.PI * 2,
          v = (slog ? 1.6 : 0.9) * (0.35 + Math.random() * 0.85);
        this.impactPool.add(
          e.x, e.y, e.z,
          Math.cos(a) * v,
          (Math.random() - 0.25) * v,
          Math.sin(a) * v,
          0,
          0.28 + Math.random() * 0.22,
          0.035,
          0,
          1.6,
        );
      }
    }
    dust(e, t) {
      let n = Math.max(0, Math.min(1, t)),
        r = 3 + Math.round(n * 5),
        i = Math.round(n * 6);
      for (let t = 0; t < r; t++) {
        let i = ((t + Math.random()) / r) * Math.PI * 2,
          a = (0.5 + Math.random() * 0.7) * (0.5 + n);
        this.dustPool.add(
          e.x + Math.cos(i) * 0.05,
          e.y + 0.05,
          e.z + Math.sin(i) * 0.05,
          Math.cos(i) * a,
          0.15 + Math.random() * 0.35 * n,
          Math.sin(i) * a,
          0,
          0.55 + Math.random() * 0.5,
          0.16 + 0.17 * n,
          0,
          0.4 + 0.4 * n,
        );
      }
      for (let t = 0; t < i; t++)
        this.dustPool.add(
          e.x,
          e.y + 0.02,
          e.z,
          mp(1.1),
          0.7 + Math.random() * 1.1,
          mp(1.1),
          0,
          0.3 + Math.random() * 0.15,
          0.012,
          1,
          0.8,
        );
    }
    breath(e, t) {
      let n = Math.hypot(t.x, t.y, t.z) || 1,
        r = t.x / n,
        i = t.y / n,
        a = t.z / n;
      for (let t = 0; t < 5; t++) {
        let n = 0.7 + t * 0.12 + Math.random() * 0.4;
        this.breathPool.add(
          e.x,
          e.y,
          e.z,
          r * n + mp(0.08),
          i * n + 0.04 + mp(0.05),
          a * n + mp(0.08),
          t * 0.07,
          1 + Math.random() * 0.5,
          0.1 + t * 0.014,
          0,
          0.34,
        );
      }
    }
    spark(e, t) {
      this.sparkPool.add(
        e.x,
        e.y,
        e.z,
        0,
        0,
        0,
        0,
        0.34,
        3.4,
        1,
        0.9 * (0.4 + 0.6 * t),
      );
      for (let t = 0; t < 40; t++) {
        let t = Math.random() * Math.PI * 2,
          n = 0.6 + Math.random() * Math.random() * 4.2;
        this.sparkPool.add(
          e.x,
          e.y,
          e.z,
          Math.cos(t) * n,
          0.4 + Math.random() * 2.6,
          Math.sin(t) * n,
          Math.random() * 0.12,
          0.5 + Math.random() * 0.85,
          0.009,
          0,
          1.6 + Math.random() * 2.4,
        );
      }
    }
    update(e) {
      ((this.clock.value += e),
        this.clock.value > 7200 &&
          ((this.clock.value = 0),
          this.dustPool.reset(),
          this.breathPool.reset(),
          this.sparkPool.reset(),
          this.impactPool.reset()),
        this.dustPool.update(),
        this.breathPool.update(),
        this.sparkPool.update(),
        this.impactPool.update());
    }
    dispose() {
      (this.dustPool.dispose(),
        this.breathPool.dispose(),
        this.sparkPool.dispose(),
        this.impactPool.dispose(),
        this.root.removeFromParent());
    }
  },
  gp = `
varying vec3 vDir;
void main() {
  vDir = mat3(modelMatrix) * position;
  gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * vDir, 1.0);
  // Always behind everything.
  #ifdef USE_REVERSED_DEPTH_BUFFER
    gl_Position.z = gl_Position.w * 0.000001;
  #else
    gl_Position.z = gl_Position.w * 0.999999;
  #endif
}`,
  _p = (e, steps) => `
varying vec3 vDir;
uniform vec3 uZenith;
uniform vec4 uSky; // cloud drift xy, twinkle clock, star strength
const float MOON_R = 0.0215;

float stars(vec3 D) {
  // Stereographic map: cells stay square, so stars stay round everywhere on the dome.
  vec2 s = D.xz / (1.0 + D.y) * 44.0, id = floor(s);
  vec3 h = fract(sin(vec3(dot(id, vec2(127.1, 311.7)), dot(id, vec2(269.5, 183.3)), dot(id, vec2(419.2, 371.9)))) * 43758.5453);
  vec2 o = s - id - 0.2 - h.xy * 0.6;
  float size = mix(620.0, 190.0, smoothstep(0.8, 1.0, h.z));
  return step(0.7, h.z) * exp(-dot(o, o) * size) * (0.25 + 1.4 * pow(h.z, 14.0)) * (0.82 + 0.18 * sin(uSky.z * (1.0 + h.x * 2.0) + h.y * 40.0));
}

void main() {
  vec3 D = normalize(vDir);
  float up = max(D.y, 0.0);
  vec2 q = D.xz / (up + 0.4);
  // Raymarched clouds (court27): march the view ray through a thin
  // cloud slab above the roof, sampling the 3D noise volume.
  // Steps quality-scaled (4/8/14); horizon rays skip the march.
  float cloud = 0.0;
  if (up > 0.035) {
    float march = 0.0;
    for (int i = 0; i < ${steps}; i++) {
      float h = mix(16.0, 30.0, (float(i) + 0.5) / float(${steps}));
      vec3 P = D * (h / max(up, 0.06));
      float dens = texture(bbNoise, vec3(P.xz * 0.011 + uSky.xy * 3.0, P.y * 0.016 + 0.31)).r;
      ${e > 1 ? `dens = dens * 0.7 + 0.3 * texture(bbNoise, vec3(P.xz * 0.027 - uSky.xy * 5.0, P.y * 0.03 + 0.77)).g;` : ``}
      march += smoothstep(0.46, 0.78, dens);
    }
    cloud = clamp(march / float(${steps}) * 1.9, 0.0, 1.0) * smoothstep(0.035, 0.22, up);
  }
  float seen = 1.0 - exp(-pow(up * 4.4, 1.5)); // share of the open sky that gets through the fog
  float away = length(D - bbMoon.xyz);

  vec3 air = bbAir(D), lamps = bbLamp * bbLamps(cameraPosition, D, 90.0);
  vec3 sky = mix(bbHigh * 0.9, uZenith, smoothstep(0.05, 0.75, up));
  float veil = exp(-away * 5.5);
  sky += (vec3(0.018, 0.026, 0.034) + vec3(0.075, 0.088, 0.1) * veil * bbMoon.w) * cloud;
  sky += vec3(0.75, 0.85, 1.0) * stars(D) * uSky.w * (1.0 - cloud * 0.9) * smoothstep(0.02, 0.3, up) * (1.0 - veil) * exp(-lamps.r * 45.0); // no stars through the glare of a bulb
  vec3 col = mix(air, sky, seen);

  // The moon: a soft disc with faint seas, then three widening rings of lit haze.
  float dim = bbMoon.w * (0.5 + 0.5 * seen) * (1.0 - 0.45 * cloud);
  float disc = smoothstep(MOON_R * 1.22, MOON_R * 0.72, away);
  float seas = textureLod(bbNoise, (D - bbMoon.xyz) * 11.0 + 0.37, 0.0).r;
  col += vec3(0.95, 0.93, 0.84) * disc * mix(0.62, 1.08, smoothstep(0.34, 0.6, seas)) * dim * 0.5;
  float r = away / MOON_R;
  col += (vec3(0.8, 0.85, 0.86) * exp(-r * r * 0.16) * 0.2 + vec3(0.52, 0.62, 0.72) * exp(-r * 0.36) * 0.2 + vec3(0.36, 0.47, 0.6) * exp(-r * 0.11) * 0.06) * dim;

  // Lamps light the haze in front of the sky exactly as they do in front of the ground.
  col += lamps + bbEmber * bbFireGlow(cameraPosition, D, 90.0);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += bbDither();
}`,
  em = class {
    fog;
    mesh;
    zenith = new y();
    state = new ot(0.13, 0.4, 0, 1);
    moon = new b();
    constructor(e, t) {
      this.fog = e;
      let n = new ae({
        uniforms: {
          ...e.uniforms,
          uZenith: { value: this.zenith },
          uSky: { value: this.state },
        },
        vertexShader: gp,
        fragmentShader: e.library + _p(sd[t].detail, sd[t].cloudSteps),
        side: 1,
        depthWrite: !1,
      });
      this.mesh = rf(new ut(2, 2, 2), n, 1e3, `atmosphere-sky`);
    }
    update(e, t, n) {
      ((this.state.x = (this.state.x + e * 0.0022) % 1),
        (this.state.y = (this.state.y + e * 6e-4) % 1),
        (this.state.z = (this.state.z + t) % 6283.185),
        (this.state.w = W.dark.stars + (W.lit.stars - W.dark.stars) * n),
        this.zenith.lerpColors(W.dark.zenith, W.lit.zenith, n),
        this.moon.copy(dd).transformDirection(this.mesh.matrixWorld));
      let r = this.fog.uniforms.bbMoon.value;
      r.set(this.moon.x, this.moon.y, this.moon.z, r.w);
    }
    dispose() {
      af(this.mesh);
    }
  },
  tm = (e, t) => 1 - Math.exp(-e * t),
  nm = class {
    group = new x();
    fireLight;
    renderer;
    fog;
    sky;
    mist;
    halos;
    fire;
    particles;
    dustPts = null;
    dustTime = { value: 0 };
    dustGlow = { value: 1 };
    motion =
      typeof matchMedia == `function`
        ? matchMedia(`(prefers-reduced-motion: reduce)`)
        : null;
    power = 1;
    glow = 1;
    lit = 1;
    constructor({ scene: e, renderer: t, quality: n }) {
      ((this.renderer = t),
        (this.fog = new mf(e, n)),
        (this.sky = new em(this.fog, n)),
        (this.mist = new ap(this.fog, n)),
        (this.halos = new tp(this.fog, n)),
        (this.fire = new ff(this.fog, n)),
        (this.particles = new hp(this.fog, n)),
        (this.fireLight = this.fire.light),
        (this.group.name = `atmosphere`),
        this.group.add(
          this.sky.mesh,
          this.mist.mesh,
          this.fire.mesh,
          this.fire.light,
          this.particles.sparks,
        ),
        e.add(this.group, this.halos.root, this.particles.root),
        this.makeDust(n),
        this.fog.setLight(1, 1));
    }
    applyFog(e) {
      this.fog.patch(e);
    }
    makeDust(quality) {
      // GPU particles (court24): warm dust drifting in the lamplight,
      // one Points draw call, count quality-scaled (70/150/260).
      // Tiny and faint on purpose — pale floating dots were rejected.
      let count = sd[quality].dust,
        rnd = hd(99),
        pos = new Float32Array(count * 3),
        seed = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (rnd() * 2 - 1) * 5.2;
        pos[i * 3 + 1] = 0.25 + rnd() * 4.1;
        pos[i * 3 + 2] = (rnd() * 2 - 1) * 8.2;
        seed[i] = rnd();
      }
      let geo = new rt();
      geo.setAttribute(`position`, new fe(pos, 3));
      geo.setAttribute(`aSeed`, new fe(seed, 1));
      let vert = `
attribute float aSeed;
uniform float uTime;
uniform float uGlow;
varying float vA;
void main() {
  vec3 P = position;
  float s = aSeed * 6.2832;
  P.x += sin(uTime * 0.14 + s) * 0.35;
  P.y += sin(uTime * 0.1 + s * 2.7) * 0.22;
  P.z += cos(uTime * 0.11 + s * 1.3) * 0.35;
  vec4 view = viewMatrix * vec4(P, 1.0);
  float lit = length(bbLitAt(P));
  vA = uGlow * clamp(lit * 1.6, 0.04, 0.5) * smoothstep(1.2, 4.0, -view.z);
  gl_PointSize = clamp(90.0 / max(-view.z, 0.1) * (0.5 + aSeed * 0.7), 1.0, 3.2);
  gl_Position = projectionMatrix * view;
}`,
        frag = `
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float a = max(1.0 - dot(p, p), 0.0) * vA * 0.32;
  gl_FragColor = vec4(vec3(1.0, 0.72, 0.42) * a, 1.0);
  ${md(`gl_FragColor.rgb, a`)}
}`;
      this.dustPts = new u(geo, nf(this.fog,
        { uTime: this.dustTime, uGlow: this.dustGlow }, vert, frag));
      this.dustPts.frustumCulled = !1;
      this.dustPts.renderOrder = 5;
      this.dustPts.raycast = () => void 0;
      this.dustPts.name = `atmosphere-dust`;
      this.group.add(this.dustPts);
    }
    setBulbs(e) {
      (this.fog.setLamps(e), this.halos.set(e));
    }
    setFire(e) {
      this.fire.place(e);
    }
    setPower(e) {
      this.power = Math.max(0, Math.min(1, e));
    }
    spark(e) {
      this.particles.spark(e, this.calm);
    }
    impact(e, kind) {
      this.particles.impact(e, kind);
    }
    dust(e, t) {
      this.particles.dust(e, t);
    }
    breath(e, t) {
      this.particles.breath(e, t);
    }
    update(e, t) {
      let n = Math.min(Math.max(e, 0), 0.1),
        r = this.calm,
        i = n * r;
      ((this.glow +=
        (this.power - this.glow) * tm(this.power > this.glow ? 16 : 9, n)),
        (this.lit +=
          (this.power - this.lit) * tm(this.power > this.lit ? 5 : 1.1, n)),
        t.updateWorldMatrix(!0, !1),
        this.group.updateWorldMatrix(!0, !0),
        this.fog.setLight(this.lit, this.glow),
        this.fog.setEye(t));
      let a = this.fog.uniforms.bbWind.value;
      (a.set(
        (a.x + i * 0.011) % 1,
        (a.y + i * 0.0045) % 1,
        (a.z + i * 0.006) % 1,
      ),
        this.sky.update(i, n, this.lit),
        this.mist.update(i),
        this.halos.update(n * (0.4 + 0.6 * r), i, this.glow, this.renderer),
        this.fire.update(n, r),
        this.particles.update(n),
        (this.dustTime.value = (this.dustTime.value + i) % 3600),
        (this.dustGlow.value = this.glow),
        this.dustPts && (this.dustPts.visible = this.glow > 0.02));
    }
    dispose() {
      (this.sky.dispose(),
        this.mist.dispose(),
        this.halos.dispose(),
        this.fire.dispose(),
        this.particles.dispose(),
        this.dustPts && af(this.dustPts),
        this.fog.dispose(),
        this.group.removeFromParent());
    }
    get calm() {
      return this.motion?.matches ? 0.3 : 1;
    }
  },
  rm = class {
    m;
    camera = new h(50, 1, 0.1, 220);
    shake = 0;
    snap = !0;
    time = 0;
    pos = new b();
    look = new b(0, 1, 0);
    want = new b();
    kick = 0;
    calm = matchMedia(`(prefers-reduced-motion: reduce)`).matches;
    constructor(e) {
      this.m = e;
    }
    cut() {
      this.snap = !0;
    }
    bump(e) {
      this.calm || (this.shake = Math.max(this.shake, e));
    }
    punch() {
      this.calm || (this.kick = 1);
    }
    update(e, t) {
      let { camera: n, m: r } = this,
        i = C((1.25 - n.aspect) / 0.75, 0, 1),
        a = r.view,
        o = r.me,
        s;
      if (
        ((this.time += e),
        (this.kick = Math.max(0, this.kick - e * 4)),
        !r.running || r.demo || !o)
      ) {
        let e = this.time * 0.05;
        (this.pos.set(Math.sin(e) * 3.2, w(3, 4.6, i), w(12, 14.6, i)),
          this.want.set(
            0,
            w(1.9, -0.4, i) + (r.place === `city` ? 1.5 : 0),
            -3,
          ),
          (s = w(46, 58, i)));
      } else {
        let e = r.phase === `rally` ? r.mark : null,
          n = e ? w(o.x, e.x, 0.4) : o.x,
          c = C(t - 3.2, 0, 4);
        ((s = w(47, 64, i) - this.kick * 3),
          this.pos.set(
            n * w(0.55, 0.68, i),
            w(3.7, 5.1, i),
            a * (Math.abs(o.z) * 0.62 + w(7.6, 8.9, i)),
          ),
          this.want.set(
            n * w(0.32, 0.42, i),
            w(0.85, 0.4, i) + c * 0.2,
            a * w(-1.4, -0.9, i),
          ));
      }
      if (this.snap)
        (n.position.copy(this.pos),
          this.look.copy(this.want),
          (this.snap = !1));
      else {
        let t = T(5, e);
        (n.position.lerp(this.pos, t), this.look.lerp(this.want, t));
      }
      (Math.abs(n.fov - s) > 0.01 && ((n.fov = s), n.updateProjectionMatrix()),
        n.lookAt(this.look),
        this.shake > 0 &&
          ((this.shake = Math.max(0, this.shake - e * 1.4)),
          (n.position.x += E(-1, 1) * this.shake * 0.14),
          (n.position.y += E(-1, 1) * this.shake * 0.14)),
        n.updateMatrixWorld());
    }
  },
  im = (e, t, r, i) => {
    let a = new n(
      e,
      new tt({
        color: t,
        transparent: !0,
        opacity: r,
        depthWrite: !1,
        fog: !1,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
      }),
    );
    return (
      (a.rotation.x = -Math.PI / 2),
      (a.position.y = i),
      (a.renderOrder = 2),
      a
    );
  },
  am = class extends x {
    m;
    spot = im(new ie(0.3, 0.36, 40), `#ffd566`, 0.9, 0.012);
    timing = im(new ie(0.965, 1, 56), `#ffd566`, 0.9, 0.013);
    me = im(new ie(0.36, 0.41, 36), `#8fe3a8`, 0.5, 0.01);
    bowler = im(new ie(0.46, 0.56, 48), `#ffc650`, 0.95, 0.011);
    shadow = im(new he(1, 24), `#0a0502`, 0.5, 0.014);
    aim = new x();
    constructor(e) {
      (super(),
        (this.m = e),
        this.aim.add(
          im(new ie(0.34, 0.44, 36), `#7fe0ff`, 0.95, 0.013),
          im(new he(0.11, 20), `#7fe0ff`, 0.95, 0.013),
        ),
        this.add(
          this.spot,
          this.timing,
          this.me,
          this.bowler,
          this.shadow,
          this.aim,
        ));
    }
    update(e, t) {
      let { m: n } = this,
        r = n.flight,
        i = n.mark,
        a = n.me,
        o = !!(
          i &&
          r &&
          a &&
          n.phase === `rally` &&
          r.team !== a.team &&
          r.t < i.t + 0.12
        ),
        s = n.rules.guide;
      ((this.spot.visible = o && s > 0),
        (this.timing.visible = o && s > 1),
        (this.me.visible = !!a && n.running && n.phase !== `over`),
        a && this.me.position.set(a.x, 0.01, a.z));
      let c = n.phase === `bowl` && !n.demo ? n.player(n.bowler) : void 0;
      if (((this.bowler.visible = !!c), c)) {
        let e = c === a ? (n.waited * 1.4) % 1 : 0,
          t = 1 + e * 0.7;
        (this.bowler.position.set(c.x, 0.011, c.z),
          this.bowler.scale.set(t, t, 1),
          (this.bowler.material.opacity = c === a ? 0.95 - e * 0.8 : 0.6));
      }
      if (o) {
        let e = B(a.team),
          t = i.x - e * 0.22,
          o = i.z + e * 0.3,
          c = (i.t - r.t) / n.pace - A.contactLag,
          l = 0.36 + Math.max(0, c) * 1.35,
          u = Math.abs(c) < 0.07 && s > 1;
        (this.spot.position.set(t, 0.012, o),
          this.timing.position.set(t, 0.013, o),
          this.timing.scale.set(l, l, 1),
          this.spot.material.color.set(u ? `#7dff9c` : `#ffd566`),
          this.timing.material.color.copy(this.spot.material.color));
      }
      this.shadow.visible = t && n.phase !== `bowl`;
      let l = 0.12 + Math.min(e.y, 6) * 0.035;
      (this.shadow.position.set(e.x, 0.014, e.z),
        this.shadow.scale.set(l, l, 1),
        (this.shadow.material.opacity = C(0.72 - e.y * 0.07, 0.26, 0.7)));
      let u = n.control.charge,
        d = n.phase === `bowl`;
      if (
        ((this.aim.visible = !!(
          u &&
          a &&
          (n.phase === `rally` || (d && n.bowler === a.id))
        )),
        this.aim.visible)
      ) {
        let e = cc(
          { team: a.team, size: n.size, endSide: n.endSide },
          u.kind,
          { x: a.x, y: 2.4 },
          n.control.aim(),
          d,
        );
        this.aim.position.set(e.x, 0, -B(a.team) * e.depth);
      }
    }
  },
  om = {
    t: 0,
    hand: [0.04, 0.84, 0.3],
    dir: [-0.52, -0.8, 0.18],
    palm: [0.4, -0.3, 0.85],
    twist: 0.32,
    lean: 0.14,
  },
  sm = {
    // clear = straight/lofted drive: backlift behind, downswing in
    // front of the pads, follow-through over the left shoulder.
    clear: [
      { t: 0, hand: [-0.02, 1.12, 0.22], dir: [-0.82, 0.42, -0.12], palm: [0.3, 0.2, 0.9], twist: 0.55, lean: 0.1 },
      { t: 0.3, hand: [0.02, 1.24, 0.18], dir: [-0.92, 0.3, -0.2], palm: [0.2, 0.3, 0.9], twist: 0.62, lean: 0.08 },
      { t: 0.5, hand: [0.3, 0.78, 0.34], dir: [0.32, -0.82, 0.3], palm: [0.1, -0.4, 0.9], twist: 0.1, lean: 0.3 },
      { t: 0.72, hand: [0.22, 1.18, 0.05], dir: [-0.15, 0.72, -0.45], palm: [-0.2, 0.4, 0.8], twist: -0.35, lean: 0.16 },
      { t: 1, hand: [0.08, 1.34, -0.18], dir: [-0.42, 0.78, -0.4], palm: [-0.4, 0.3, 0.7], twist: -0.5, lean: 0.12 },
    ],
    // slog = big slog: higher backlift, full cross-body follow-through.
    slog: [
      { t: 0, hand: [-0.06, 1.18, 0.16], dir: [-0.85, 0.5, -0.2], palm: [0.3, 0.2, 0.9], twist: 0.7, lean: 0.06 },
      { t: 0.28, hand: [0, 1.36, 0.1], dir: [-0.9, 0.42, -0.3], palm: [0.2, 0.3, 0.9], twist: 0.78, lean: 0.04 },
      { t: 0.48, hand: [0.34, 0.86, 0.36], dir: [0.42, -0.68, 0.42], palm: [0.1, -0.3, 0.9], twist: 0.05, lean: 0.34 },
      { t: 0.68, hand: [0.16, 1.34, -0.08], dir: [-0.3, 0.82, -0.5], palm: [-0.3, 0.4, 0.8], twist: -0.55, lean: 0.18 },
      { t: 1, hand: [-0.02, 1.42, -0.3], dir: [-0.55, 0.72, -0.42], palm: [-0.5, 0.3, 0.7], twist: -0.68, lean: 0.14 },
    ],
    // drop = defensive block: bat straight down in front, soft hands.
    drop: [
      { t: 0, hand: [0.02, 0.96, 0.28], dir: [-0.6, -0.55, 0.2], palm: [0.3, -0.2, 0.9], twist: 0.4, lean: 0.16 },
      { t: 0.5, hand: [0.26, 0.72, 0.36], dir: [0.18, -0.95, 0.22], palm: [0.1, -0.4, 0.9], twist: 0.12, lean: 0.36 },
      { t: 0.75, hand: [0.28, 0.7, 0.38], dir: [0.22, -0.92, 0.24], palm: [0.1, -0.4, 0.9], twist: 0.1, lean: 0.38 },
      { t: 1, hand: [0.12, 0.8, 0.34], dir: [-0.3, -0.88, 0.2], palm: [0.2, -0.3, 0.9], twist: 0.28, lean: 0.2 },
    ],
    // under = low flick/scoop off the pads.
    under: [
      { t: 0, hand: [0, 1.02, 0.24], dir: [-0.78, 0.25, -0.1], palm: [0.3, 0.1, 0.9], twist: 0.5, lean: 0.12 },
      { t: 0.3, hand: [0.1, 0.66, 0.34], dir: [-0.1, -0.95, 0.28], palm: [0.1, -0.4, 0.9], twist: 0.2, lean: 0.4 },
      { t: 0.5, hand: [0.32, 0.8, 0.36], dir: [0.55, -0.45, 0.45], palm: [0, -0.2, 0.95], twist: -0.05, lean: 0.3 },
      { t: 0.75, hand: [0.2, 1.22, 0.02], dir: [0.05, 0.8, -0.4], palm: [-0.2, 0.4, 0.85], twist: -0.4, lean: 0.14 },
      { t: 1, hand: [0.06, 1.3, -0.2], dir: [-0.4, 0.8, -0.38], palm: [-0.4, 0.3, 0.75], twist: -0.52, lean: 0.1 },
    ],
    // bowl = bowling action: gather, arm windmills overhead, release
    // in front, follow-through across the body. (No bat in hand.)
    bowl: [
      { t: 0, hand: [-0.34, 0.92, -0.3], dir: [-0.3, -0.8, -0.5], palm: [0.6, 0, 0.7], twist: -0.5, lean: 0.1 },
      { t: 0.28, hand: [-0.4, 1.55, -0.38], dir: [-0.2, 0.7, -0.65], palm: [0.5, 0.2, 0.8], twist: -0.42, lean: -0.14 },
      { t: 0.5, hand: [-0.16, 2.06, 0.06], dir: [0.05, 0.95, 0.25], palm: [0, 0.1, 1], twist: 0.05, lean: -0.06 },
      { t: 0.72, hand: [0.02, 1.6, 0.52], dir: [0.15, -0.2, 0.95], palm: [0, 0.7, 0.4], twist: 0.42, lean: 0.3 },
      { t: 1, hand: [0.3, 0.92, 0.3], dir: [0.45, -0.75, 0.4], palm: [-0.4, -0.5, -0.6], twist: 0.55, lean: 0.4 },
    ],
  },
  cm = { clear: 0.5, slog: 0.48, drop: 0.5, under: 0.5, bowl: 0.5 },
  lm = () => new b(),
  K = lm(),
  um = lm(),
  dm = lm(),
  fm = lm(),
  pm = lm(),
  mm = new v(),
  hm = new v(),
  gm = class {
    rig;
    seat;
    idle = `play`;
    talk = 0;
    mood = 0;
    phase = Math.random();
    time = Math.random() * 20;
    speed = 0;
    lx = 0;
    lz = 0;
    swing = null;
    swingT = 0;
    swingDur = 0.42;
    wind = 0;
    windKind = `clear`;
    blink = 2;
    happy = 0;
    celebKind = -1;
    celebLast = -1;
    celebDur = 1.5;
    celebBaseY = 0;
    hit = 0;
    lunge = 0;
    cur = { ...om, hand: [...om.hand], dir: [...om.dir], palm: [...om.palm] };
    k;
    constructor(e, t = 0.42) {
      ((this.rig = e), (this.seat = t), (this.k = e.height / 1.7));
    }
    play(e, t = 0.42, n = cm[e] * t) {
      (this.endCeleb(),
        (this.swingBowl = e === `bowl`),
        (this.swing = e),
        (this.swingDur = t),
        (this.swingT = Math.max(0, cm[e] - n / t)));
    }
    charge(e) {
      (e && (this.windKind = e), (this.windOn = e !== null));
    }
    windOn = !1;
    cheer(e) {
      this.happy = Math.max(this.happy, e);
    }
    // Wicket/run celebrations (court17): 0 jump, 1 fist pump,
    // 2 spin dance, 3 bat raise. Random, never same twice in a
    // row for one player; salt makes teammates differ.
    celebrate(e = 1.5, salt = 0) {
      let kind =
        this.celebLast < 0
          ? (Math.random() * 4) | 0
          : (this.celebLast + 1 + ((Math.random() * 3) | 0)) % 4;
      ((this.celebKind = (kind + salt) % 4),
        (this.celebLast = this.celebKind),
        (this.celebDur = e),
        (this.happy = e),
        (this.celebBaseY = this.rig.root.rotation.y));
    }
    celebP() {
      return this.celebKind < 0 || this.celebDur <= 0
        ? 0
        : C(1 - this.happy / this.celebDur, 0, 1);
    }
    celebBlend() {
      let p = this.celebP();
      return en(p / 0.15) * en((1 - p) / 0.18);
    }
    endCeleb() {
      if (this.celebKind === 2)
        this.rig.root.rotation.y = this.celebBaseY;
      ((this.celebKind = -1), (this.happy = 0));
    }
    stagger(e) {
      this.hit = e;
    }
    get swinging() {
      return this.swing !== null;
    }
    update(e, t) {
      let n = this.rig;
      (this.k,
        (this.time += e),
        (this.happy = Math.max(0, this.happy - e)),
        (this.hit = Math.max(0, this.hit - e)));
      let r = n.root.rotation.y,
        i = Math.cos(r),
        a = Math.sin(r),
        o = t.vx * i - t.vz * a,
        s = t.vx * a + t.vz * i;
      ((this.lx = w(this.lx, o, T(16, e))),
        (this.lz = w(this.lz, s, T(16, e))),
        (this.speed = Math.hypot(this.lx, this.lz)),
        (this.lunge = w(this.lunge, t.lunge ?? 0, T(14, e))),
        (this.wind = w(
          this.wind,
          this.windOn && !this.swing ? 1 : 0,
          T(16, e),
        )),
        this.swing &&
          ((this.swingT += e / this.swingDur),
          this.swingT >= 1.25 && ((this.swing = null), (this.swingBowl = !1))));
      let c =
        this.idle === `sit` || this.idle === `sip` || this.idle === `warm`;
      if (this.celebKind >= 0 && this.happy <= 0) this.endCeleb();
      let celebJump = 0;
      if (this.celebKind >= 0 && !this.swing && !c) {
        let cp = this.celebP(),
          cb = this.celebBlend();
        celebJump =
          this.celebKind === 0
            ? Math.abs(Math.sin(cp * Math.PI * 2)) * 0.24 * cb
            : this.celebKind === 2
              ? Math.abs(Math.sin(cp * Math.PI * 3)) * 0.07 * cb
              : Math.abs(Math.sin(cp * Math.PI * 3)) * 0.04 * cb;
        if (this.celebKind === 2)
          n.root.rotation.y = this.celebBaseY + en(cp) * Math.PI * 2;
      }
      ((n.root.position.y = (t.lift ?? 0) + celebJump),
        c ? this.sitBody() : this.standBody(e, t),
        this.faces(e, t, c),
        pm.set(
          Math.sin(this.time * 0.9) * 1.1 - t.vx * 1.4,
          0,
          Math.cos(this.time * 0.7) * 0.7 - t.vz * 1.4,
        ),
        n.simulate(e, pm));
    }
    standBody(e, t) {
      let n = this.rig,
        r = this.k,
        i = this.speed,
        a = en(i / 1.2),
        o = +(this.idle === `play`),
        s = this.lunge,
        c = en((t.lift ?? 0) / 0.12),
        l = n.leg[0] + n.leg[1],
        u = C(0.28 + i * 0.2, 0.28, 1.15) * r,
        d = i > 0.15 ? i / (u * 1.25) : 0;
      this.phase = (this.phase + d * e) % 1;
      let f = Math.sin(this.time * 1.7),
        p = o * (1 - a) * (0.5 + 0.5 * Math.sin(this.time * 7.5)) * 0.02,
        m =
          (o * 0.075 +
            a * (0.05 + i * 0.006) +
            s * 0.3 +
            (this.readyPose || 0) * (1 - a) * 0.19 +
            (this.hit > 0 ? 0.12 : 0)) *
          r,
        h = a * Math.abs(Math.sin(this.phase * Math.PI * 2)) * 0.045 * r;
      let ck = this.swing ? -1 : this.celebKind,
        cp = this.celebP(),
        cb = this.celebBlend();
      n.offsetPelvis(
        a * 0 + (ck === 2 ? Math.sin(cp * Math.PI * 4) * 0.06 * cb : 0),
        -m + h + p + c * 0.02,
        s * 0.26 * r + a * this.lz * 0.008,
      );
      let g = this.swingKey(),
        ee = C(this.lz * 0.035, -0.2, 0.28) * a + s * 0.5,
        _ = C(-this.lx * 0.03, -0.2, 0.2) * a,
        v = g.twist,
        te = Math.sin(this.phase * Math.PI * 2) * 0.12 * a;
      (n.rotate(
          `pelvis`,
          ee * 0.35 + o * 0.05,
          v * 0.3 +
            te +
            (ck === 2
              ? Math.sin(cp * Math.PI * 2) * 0.25 * cb
              : ck === 1
                ? Math.sin(cp * Math.PI * 6) * 0.12 * cb
                : 0),
          _ * 0.4,
        ),
        n.rotate(
          `spine_01`,
          g.lean * 0.3 + ee * 0.2,
          v * 0.18 - te * 0.5,
          _ * 0.2,
        ),
        n.rotate(
          `spine_02`,
          g.lean * 0.4 +
            ee * 0.2 +
            f * 0.008 +
            (ck === 3 ? -0.1 * cb : ck === 0 ? -0.06 * cb : 0),
          v * 0.22 - te * 0.5,
          _ * 0.2,
        ),
        n.rotate(`spine_03`, g.lean * 0.4 + f * 0.012, v * 0.25, _ * 0.2),
        n.updateWorld());
      let ne = (0.115 + o * 0.075 + s * 0.02) * r,
        re = n.restPos(`foot_l`);
      for (let e of [`l`, `r`]) {
        let t = e === `l` ? 1 : -1,
          d = (this.phase + (e === `l` ? 0 : 0.5)) % 1,
          f = t * ne,
          p = re.y,
          m = -0.02 * r + (e === `l` ? 0.05 : -0.07) * o * (1 - a) * r,
          h = 0;
        if (a > 0.01) {
          let e = this.lx / Math.max(i, 0.01),
            n = this.lz / Math.max(i, 0.01),
            o = 0.56,
            s,
            c = 0;
          if (d < o) s = 0.5 - d / o;
          else {
            let e = (d - o) / 0.43999999999999995;
            ((s = -0.5 + en(e)),
              (c = Math.sin(e * Math.PI)),
              (h =
                Math.sin(e * Math.PI * 1.1) *
                (0.5 + i * 0.08) *
                Math.max(0.25, Math.abs(n)) *
                (1 - e * 0.7)));
          }
          ((f = w(f, t * ne * (1 - Math.abs(n) * 0.35) + e * s * u, a)),
            (m = w(m, n * s * u, a)),
            (p += c * (0.07 + i * 0.028) * a * r));
        }
        if (s > 0.01) {
          let n = e === `r` ? 1 : -1;
          ((f = w(f, t * 0.13 * r, s)),
            (m = w(m, (n > 0 ? 0.62 : -0.46) * r, s)),
            (p = w(p, re.y + (n > 0 ? 0 : 0.06 * r), s)),
            (h = w(h, n > 0 ? 0 : 0.8, s)));
        }
        (c > 0.01 &&
          ((m = w(m, e === `l` ? 0.12 : -0.3 * r, c)),
          (p = w(p, re.y + (e === `l` ? 0.02 : 0.2) * r, c)),
          (h = w(h, 0.7, c))),
          this.happy > 0 &&
            (p +=
              Math.max(0, Math.sin(this.time * 13 + (e === `l` ? 0 : 2))) *
              0.06),
          K.set(f, Math.min(p, l + re.y), m),
          n.root.localToWorld(K),
          um.set(t * 0.16, 0, 1).applyQuaternion(n.root.getWorldQuaternion(mm)),
          n.ik(`thigh_${e}`, `calf_${e}`, `foot_${e}`, K, um),
          hm.setFromEuler(_m.set(h, t * 0.14, 0, `YXZ`)),
          n.orient(`foot_${e}`, mm.multiply(hm)),
          n.rotate(`ball_${e}`, -h * 0.5));
      }
      this.arms(g, a);
    }
    sitBody() {
      let e = this.rig,
        t = this.k,
        n = Math.sin(this.time * 1.4),
        r = this.idle === `warm` ? 0.34 : 0.16;
      (e.offsetPelvis(0, this.seat + 0.06 * t - e.hip, -0.04),
        e.rotate(`pelvis`, -0.05),
        e.rotate(`spine_01`, r * 0.7),
        e.rotate(`spine_02`, r + n * 0.01),
        e.rotate(
          `spine_03`,
          r * 0.6 + n * 0.014,
          Math.sin(this.time * 0.3) * 0.05,
        ),
        e.updateWorld());
      for (let n of [`l`, `r`]) {
        let r = n === `l` ? 1 : -1;
        (K.set(r * 0.17 * t, e.restPos(`foot_l`).y, 0.4 * t),
          e.root.localToWorld(K),
          um
            .set(r * 0.45, 0.7, 1)
            .applyQuaternion(e.root.getWorldQuaternion(mm)),
          e.ik(`thigh_${n}`, `calf_${n}`, `foot_${n}`, K, um),
          hm.setFromEuler(_m.set(0, r * 0.25, 0, `YXZ`)),
          e.orient(`foot_${n}`, mm.multiply(hm)),
          e.rotate(`ball_${n}`, 0));
      }
      this.arms(om, 0);
    }
    swingKey() {
      if (this.idle !== `play`)
        return {
          ...om,
          twist: this.idle === `flex` ? 0.22 : 0,
          lean:
            this.idle === `lost`
              ? 0.42
              : this.idle === `flex`
                ? -0.14
                : this.idle === `wrapped`
                  ? 0.1
                  : 0.02,
        };
      let e = om,
        t = 12,
        n = this.swing ? sm[this.swing] : null;
      if (n) {
        let r = Math.min(1, this.swingT),
          i = 0;
        for (; i < n.length - 2 && r > n[i + 1].t;) i++;
        ((e = eh(n[i], n[i + 1], en((r - n[i].t) / (n[i + 1].t - n[i].t)))),
          (t = 60));
      } else
        this.wind > 0.02 &&
          ((e = eh(om, sm[this.windKind][0], this.wind)), (t = 30));
      let r = T(t, 1 / 60),
        i = this.cur;
      for (let t = 0; t < 3; t++)
        ((i.hand[t] = w(i.hand[t], e.hand[t], r)),
          (i.dir[t] = w(i.dir[t], e.dir[t], r)),
          (i.palm[t] = w(i.palm[t], e.palm[t], r)));
      return (
        (i.twist = w(i.twist, e.twist, r)),
        (i.lean = w(i.lean, e.lean, r)),
        i
      );
    }
    arms(e, t) {
      let n = this.rig,
        r = this.k,
        i = n.root.getWorldQuaternion(new v()),
        a =
          n.bone(`pelvis`).getWorldPosition(lm()).y -
          n.root.getWorldPosition(fm).y -
          n.hip,
        o = this.time,
        s = (e, t, o, s, c) => {
          let l = n.bone(`spine_03`).getWorldPosition(dm);
          (n.root.worldToLocal(l),
            K.set(t[0] * r + l.x, t[1] * r + a, t[2] * r + l.z),
            n.root.localToWorld(K),
            um
              .set(...o)
              .applyQuaternion(i)
              .normalize());
          let u = C((t[1] - 1.45) * 0.9, -0.05, 0.55);
          (n.rotate(`clavicle_${e}`, 0, 0, e === `l` ? u : -u),
            n.bone(`clavicle_${e}`).updateWorldMatrix(!1, !0),
            n.ik(`upperarm_${e}`, `lowerarm_${e}`, `hand_${e}`, K, um),
            s &&
              c &&
              n.aimGrip(
                e,
                K.set(...s).applyQuaternion(i),
                um.set(...c).applyQuaternion(i),
              ));
        },
        c = Math.sin(this.phase * Math.PI * 2) * t;
      if (this.happy > 0 && !this.swing && this.celebKind >= 0) {
        let cp = this.celebP(),
          b = this.celebBlend(),
          wave = Math.sin(cp * Math.PI * 4) * 0.07,
          pump = Math.abs(Math.sin(cp * Math.PI * 3)),
          pose = [
            // 0 jump: both hands up, waving
            {
              r: [-0.34, 1.92 + wave, 0.14],
              l: [0.34, 1.9 - wave, 0.14],
              dir: [0.1, 1, 0.1],
              palm: [0, 0, 1],
              ldir: [1, -0.2, 0],
            },
            // 1 fist pump: bat fist pumps, other arm down
            {
              r: [-0.34, 1.6 + pump * 0.36, 0.3],
              l: [0.34, 0.92, 0.1],
              dir: [0.1, 1, 0.1],
              palm: [0, 0, 1],
              ldir: [1, -0.3, -0.2],
            },
            // 2 spin dance: arms out sideways
            {
              r: [-0.55, 1.5 + wave, 0.05],
              l: [0.55, 1.5 - wave, 0.05],
              dir: [-0.2, 1, 0.2],
              palm: [0, 0, 1],
              ldir: [1, -0.2, 0],
            },
            // 3 bat raise: bat straight up, fist at chest
            {
              r: [-0.2, 2.02 + Math.sin(cp * Math.PI * 2) * 0.03, 0.18],
              l: [0.36, 1.25, 0.3],
              dir: [0, 1, 0.05],
              palm: [0, 0, 1],
              ldir: [1, -0.4, 0.2],
            },
          ][this.celebKind],
          bl = (base, target) => base.map((v, i) => w(v, target[i], b));
        (s(
          `r`,
          bl([e.hand[0], e.hand[1], e.hand[2]], pose.r),
          [-1, -0.2, 0],
          bl(e.dir, pose.dir),
          bl(e.palm, pose.palm),
        ),
          s(`l`, bl([0.3, 1.1, 0.28], pose.l), pose.ldir));
      } else if (this.happy > 0 && !this.swing) {
        let e = Math.sin(o * 13) * 0.05;
        (s(
          `r`,
          [-0.3, 1.86 + e, 0.12],
          [-1, -0.2, 0],
          [0.1, 1, 0.1],
          [0, 0, 1],
        ),
          s(`l`, [0.3, 1.84 - e, 0.12], [1, -0.2, 0]));
      } else
        switch (this.idle) {
          case `play`: {
            if ((this.readyPose || 0) > 0.04 && !this.swing) {
              // Cricket ready position: knees bent, weight forward,
              // both hands together low in front, eyes on the ball.
              let rp = this.readyPose,
                mix = (from, to) => from.map((v, i2) => w(v, to[i2], rp));
              (s(`r`, mix(e.hand, [-0.03, 0.82, 0.44]), [-0.8, -0.7, -0.2], [0, -0.65, 0.7], [0.2, -0.3, 0.9]),
                s(`l`, mix([0.3, 1.1, 0.28], [-0.03, 0.75, 0.52]), [0.8, -0.7, -0.2], [0, -0.65, 0.7], [-0.2, -0.3, 0.9]));
              break;
            }
            let t = this.swing || this.wind > 0.3 ? 1 : 0,
              n = this.windKind !== `under` && this.windKind !== `bowl`;
            s(
              `r`,
              [e.hand[0], e.hand[1] + c * 0.03, e.hand[2] + c * 0.05 * (1 - t)],
              e.hand[1] > 1.4 ? [-1, 0.1, 0.1] : [-0.8, -0.8, -0.4],
              e.dir,
              e.palm,
            );
            // Two-hand grip: left hand sits on the handle just above
            // the right hand and follows the bat through the swing.
            // Bowling (bowl) keeps the left arm as the front arm.
            let grip = !this.swingBowl && !(this.windOn && this.windKind === `bowl`);
            if (grip) {
              let dl = Math.hypot(e.dir[0], e.dir[1], e.dir[2]) || 1,
                up = 0.11 / dl; // top (left) hand on the handle, toward blade
              s(
                `l`,
                [
                  e.hand[0] + e.dir[0] * up,
                  e.hand[1] + e.dir[1] * up + c * 0.03,
                  e.hand[2] + e.dir[2] * up,
                ],
                [1, -0.5, -0.2],
                e.dir,
                [-e.palm[0], e.palm[1], e.palm[2]], // mirrored left palm wraps handle
              );
            } else {
              let r = this.swing ? 1 - en(this.swingT * 1.6) : this.wind,
                i = n ? r : 0;
              s(
                `l`,
                [
                  w(0.3, 0.26, i),
                  w(1.1 - c * 0.05, 1.72, i),
                  w(0.28 - c * 0.12, 0.34, i),
                ],
                [1, -0.7, -0.3],
              );
            }
            break;
          }
          case `wrapped`:
            (s(
              `r`,
              [0.06, 1.16, 0.25],
              [-0.8, -0.8, 0.1],
              [0.9, 0.3, 0.1],
              [0, -0.1, -1],
            ),
              s(
                `l`,
                [-0.06, 1.1, 0.27],
                [0.8, -0.8, 0.1],
                [-0.9, 0.3, 0.1],
                [0, -0.1, -1],
              ));
            break;
          case `hips`:
            (s(
              `r`,
              [-0.24, 0.99, 0.06],
              [-1, 0, -0.5],
              [0.5, -0.5, 0.6],
              [0.8, 0, -0.4],
            ),
              s(
                `l`,
                [0.24, 0.99, 0.06],
                [1, 0, -0.5],
                [-0.5, -0.5, 0.6],
                [-0.8, 0, -0.4],
              ));
            break;
          case `flex`:
            (s(
              `r`,
              [-0.3, 1.24, 0.4],
              [-1, -0.7, 0],
              [-0.24, 0.95, 0.2],
              [0.2, 0, 1],
            ),
              s(
                `l`,
                [0.37, 1.64, 0.08],
                [1, -0.55, 0.1],
                [-0.75, 0.6, 0.2],
                [-0.5, -0.8, 0.2],
              ));
            break;
          case `lost`:
            (s(
              `r`,
              [-0.3, 0.84, 0.1],
              [-0.6, 0, -1],
              [-0.1, -0.8, 0.5],
              [0.8, -0.2, 0.2],
            ),
              s(
                `l`,
                [0.03, 1.53, 0.27],
                [0.9, -0.8, 0.2],
                [-0.5, 0.85, 0],
                [-0.1, 0, -1],
              ));
            break;
          case `call`: {
            let e = Math.sin(o * 9) * 0.07;
            (s(
              `r`,
              [-0.34 + e, 1.72, 0.22],
              [-1, -0.4, 0],
              [e * 4, 1, 0.1],
              [0, 0, 1],
            ),
              s(
                `l`,
                [0.2, 1, 0.1],
                [1, 0, -0.5],
                [-0.5, -0.5, 0.6],
                [-0.8, 0, -0.4],
              ));
            break;
          }
          case `sit`:
            (s(
              `r`,
              [-0.19, 0.93, 0.36],
              [-1, -0.3, 0],
              [0.2, -0.1, 1],
              [0, -1, 0],
            ),
              s(
                `l`,
                [0.19, 0.93, 0.36],
                [1, -0.3, 0],
                [-0.2, -0.1, 1],
                [0, -1, 0],
              ));
            break;
          case `warm`: {
            let e = Math.sin(o * 1.3) * 0.02;
            (s(
              `r`,
              [-0.14, 1 + e, 0.5],
              [-1, -0.6, 0],
              [0.1, 0.55, 0.8],
              [0, -0.85, 0.5],
            ),
              s(
                `l`,
                [0.14, 1 - e, 0.5],
                [1, -0.6, 0],
                [-0.1, 0.55, 0.8],
                [0, -0.85, 0.5],
              ));
            break;
          }
          case `sip`: {
            let e = en(C(Math.sin(o * 0.55) * 2.4 - 0.9, 0, 1));
            (s(
              `r`,
              [w(-0.14, -0.05, e), w(1.02, 1.36, e), w(0.4, 0.27, e)],
              [-1, -0.6, 0],
              [0, 1, w(0, -0.5, e)],
              [0.7, 0, -0.6],
            ),
              s(
                `l`,
                [0.17, 0.93, 0.36],
                [1, -0.3, 0],
                [-0.2, -0.1, 1],
                [0, -1, 0],
              ));
            break;
          }
          default:
            (s(
              `r`,
              [-0.28, 0.82 - Math.abs(c) * 0.02, 0.06 - c * 0.16],
              [-0.4, 0, -1],
            ),
              s(`l`, [0.28, 0.82, 0.06 + c * 0.16], [0.4, 0, -1]));
        }
    }
    faces(e, t, n) {
      let r = this.rig,
        i = Math.sin(this.time * 0.37) * 0.12,
        a = n ? -0.1 : 0;
      if (t.look) {
        (K.copy(t.look), r.root.worldToLocal(K));
        let e = r.restPos(`head`);
        (K.sub(um.set(e.x, e.y, e.z)),
          (i = C(Math.atan2(K.x, Math.max(0.2, K.z)), -1, 1)),
          (a = C(-Math.atan2(K.y, Math.hypot(K.x, K.z)), -0.7, 0.45)));
      }
      let o = this.cur.lean * +(this.idle === `play`);
      ((this.hy = w(
        this.hy,
        i - this.cur.twist * 0.7 * (this.idle === `play`),
        T(9, e),
      )),
        (this.hp = w(this.hp, a - o, T(9, e))),
        r.rotate(`neck_01`, this.hp * 0.45, this.hy * 0.45),
        r.rotate(
          `head`,
          this.hp * 0.55,
          this.hy * 0.55,
          this.hit > 0 ? Math.sin(this.time * 30) * 0.12 : 0,
        ),
        r.updateWorld(),
        (this.blink -= e),
        this.blink < -0.13 && (this.blink = 1.5 + Math.random() * 3.5),
        r.setMorph(
          `blink`,
          this.blink < 0 ? Math.sin((-this.blink / 0.13) * Math.PI) : 0,
        ),
        r.setMorph(
          `mouthOpen`,
          this.talk > 0
            ? this.talk *
                (0.35 +
                  0.65 *
                    Math.abs(
                      Math.sin(this.time * 17) * Math.sin(this.time * 7.3),
                    ))
            : this.happy > 0
              ? 0.7
              : 0,
        ),
        r.setMorph(`smile`, this.happy > 0 ? 1 : this.mood));
    }
    hy = 0;
    hp = 0;
  },
  _m = new pt();
function eh(e, t, n) {
  let r = (e, t) => [w(e[0], t[0], n), w(e[1], t[1], n), w(e[2], t[2], n)];
  return {
    t: 0,
    hand: r(e.hand, t.hand),
    dir: r(e.dir, t.dir),
    palm: r(e.palm, t.palm),
    twist: w(e.twist, t.twist, n),
    lean: w(e.lean, t.lean, n),
  };
}
var th = [
    `Root`,
    `pelvis`,
    `spine_01`,
    `spine_02`,
    `spine_03`,
    `neck_01`,
    `head`,
    `clavicle_l`,
    `upperarm_l`,
    `lowerarm_l`,
    `hand_l`,
    `thigh_l`,
    `calf_l`,
    `foot_l`,
    `ball_l`,
    `clavicle_r`,
    `upperarm_r`,
    `lowerarm_r`,
    `hand_r`,
    `thigh_r`,
    `calf_r`,
    `foot_r`,
    `ball_r`,
  ],
  q = new v(),
  J = new v(),
  nh = new v(),
  rh = new b(),
  ih = new b(),
  ah = new b(),
  oh = new b(),
  sh = new b(),
  ch = class {
    root;
    bones = new Map();
    height;
    leg;
    arm;
    hip;
    meshes = [];
    rest = new Map();
    springs = [];
    constructor(e) {
      ((this.root = e), e.updateWorldMatrix(!0, !1), e.updateMatrixWorld(!0));
      let t = e.matrixWorld.clone().invert(),
        n = e.getWorldQuaternion(new v()).invert();
      e.traverse((e) => {
        if (e.isSkinnedMesh) {
          let t = e;
          ((t.frustumCulled = !1),
            (t.castShadow = !0),
            (t.receiveShadow = !0),
            this.meshes.push(t));
        }
        if (e.isBone) {
          let r = e,
            i = r.getWorldQuaternion(new v()).premultiply(n),
            a = r.parent.getWorldQuaternion(new v()).premultiply(n).invert();
          (this.bones.set(r.name, r),
            this.rest.set(r.name, {
              world: i,
              parentInv: a,
              pos: r.position.clone(),
            }),
            (r.userData.model = r.getWorldPosition(new b()).applyMatrix4(t)));
        }
      });
      for (let e of th)
        if (!this.bones.has(e)) throw Error(`Rig: missing bone ${e}`);
      let r = (e) => this.bones.get(e).userData.model;
      ((this.leg = [
        r(`thigh_l`).distanceTo(r(`calf_l`)),
        r(`calf_l`).distanceTo(r(`foot_l`)),
      ]),
        (this.arm = [
          r(`upperarm_l`).distanceTo(r(`lowerarm_l`)),
          r(`lowerarm_l`).distanceTo(r(`hand_l`)),
        ]),
        (this.hip = r(`pelvis`).y),
        (this.height =
          new st().setFromObject(e).max.y - e.getWorldPosition(rh).y),
        this.findSprings());
    }
    restPos(e) {
      return this.bones.get(e).userData.model;
    }
    bone(e) {
      return this.bones.get(e);
    }
    rotate(e, t, n = 0, r = 0) {
      let i = this.rest.get(e);
      (q.setFromEuler(lh.set(t, n, r, `YXZ`)),
        this.bones
          .get(e)
          .quaternion.copy(i.parentInv)
          .multiply(q)
          .multiply(i.world));
    }
    offsetPelvis(e, t, n) {
      let r = this.rest.get(`pelvis`);
      this.bones
        .get(`pelvis`)
        .position.copy(rh.set(e, t, n).applyQuaternion(r.parentInv))
        .add(r.pos);
    }
    resetPose() {
      for (let [e, t] of this.bones) {
        let n = this.rest.get(e);
        (t.quaternion.copy(n.parentInv).multiply(n.world),
          t.position.copy(n.pos));
      }
    }
    ik(e, t, n, r, i) {
      let a = this.bones.get(e),
        o = this.bones.get(t),
        s = this.bones.get(n);
      (this.toRest(e),
        this.toRest(t),
        a.updateWorldMatrix(!0, !1),
        o.updateWorldMatrix(!1, !1),
        s.updateWorldMatrix(!1, !1));
      let c = rh.setFromMatrixPosition(a.matrixWorld),
        l = ih.setFromMatrixPosition(o.matrixWorld),
        u = ah.setFromMatrixPosition(s.matrixWorld),
        d = c.distanceTo(l),
        f = l.distanceTo(u),
        p = hh(oh.copy(r).sub(c), Math.abs(d - f) * 1.02, (d + f) * 0.998),
        m = p.length(),
        h = (d * d + m * m - f * f) / (2 * d * m),
        g = p.divideScalar(m),
        ee = sh.copy(i).addScaledVector(g, -i.dot(g)).normalize(),
        _ = new b()
          .copy(c)
          .addScaledVector(g, d * h)
          .addScaledVector(ee, d * Math.sqrt(Math.max(0, 1 - h * h))),
        v = new b().copy(c).addScaledVector(g, m);
      (this.swingTo(a, l.sub(c).normalize(), _.clone().sub(c).normalize()),
        a.updateWorldMatrix(!1, !1),
        o.updateWorldMatrix(!1, !1),
        s.updateWorldMatrix(!1, !1),
        this.swingTo(
          o,
          ah
            .setFromMatrixPosition(s.matrixWorld)
            .sub(ih.setFromMatrixPosition(o.matrixWorld))
            .normalize(),
          v.sub(ih).normalize(),
        ),
        o.updateWorldMatrix(!1, !1),
        this.toRest(n),
        s.updateWorldMatrix(!1, !0));
    }
    orient(e, t) {
      let n = this.bones.get(e);
      (n.parent.getWorldQuaternion(J).invert(),
        n.quaternion.copy(J).multiply(t).multiply(this.rest.get(e).world),
        n.updateWorldMatrix(!1, !0));
    }
    aimGrip(e, t, n) {
      let r = this.bones.get(`hand_${e}`),
        i = this.bones.get(`grip_${e}`);
      (i.updateWorldMatrix(!0, !1),
        mh(
          rh.set(0, 1, 0).applyQuaternion(i.getWorldQuaternion(q)),
          ih.set(0, 0, 1).applyQuaternion(q),
          J,
        ),
        mh(t, n, nh));
      let a = nh.multiply(J.invert());
      (r.getWorldQuaternion(q).premultiply(a),
        r.parent.getWorldQuaternion(J).invert(),
        r.quaternion.copy(J).multiply(q),
        r.updateWorldMatrix(!1, !0));
    }
    simulate(e, t) {
      if (!this.springs.length || e <= 0) return;
      let n = Math.min(e, 1 / 30);
      for (let e of this.springs)
        for (let r of e) {
          (r.bone.quaternion.copy(r.rest), r.bone.updateWorldMatrix(!0, !1));
          let e = rh.setFromMatrixPosition(r.bone.matrixWorld),
            i = r.bone.getWorldQuaternion(q),
            a = ih.copy(r.axis).applyQuaternion(i).multiplyScalar(r.len).add(e);
          (!r.ready || r.tip.distanceToSquared(a) > 0.6) &&
            (r.tip.copy(a), r.prev.copy(a), (r.ready = !0));
          let o = ah.copy(r.tip).sub(r.prev).multiplyScalar(0.9);
          (r.prev.copy(r.tip),
            r.tip
              .add(o)
              .addScaledVector(oh.copy(a).sub(r.tip), Math.min(1, 34 * n))
              .addScaledVector(t, n * n * 14),
            (r.tip.y -= 2.4 * n * n),
            r.tip.sub(e).setLength(r.len).add(e),
            J.setFromUnitVectors(
              a.sub(e).normalize(),
              oh.copy(r.tip).sub(e).normalize(),
            ),
            i.premultiply(J),
            r.bone.parent.getWorldQuaternion(nh).invert(),
            r.bone.quaternion.copy(nh).multiply(i),
            r.bone.updateWorldMatrix(!1, !0));
        }
    }
    setMorph(e, t) {
      for (let n of this.meshes) {
        let r = n.morphTargetDictionary?.[e];
        r !== void 0 && (n.morphTargetInfluences[r] = t);
      }
    }
    updateWorld() {
      this.root.updateMatrixWorld(!0);
    }
    toRest(e) {
      let t = this.rest.get(e);
      this.bones.get(e).quaternion.copy(t.parentInv).multiply(t.world);
    }
    swingTo(e, t, n) {
      (e.getWorldQuaternion(q).premultiply(J.setFromUnitVectors(t, n)),
        e.parent.getWorldQuaternion(nh).invert(),
        e.quaternion.copy(nh).multiply(q));
    }
    findSprings() {
      let e = new Set();
      for (let [t, n] of this.bones) {
        if (
          !t.startsWith(`sway_`) ||
          n.parent.name.startsWith(`sway_`) ||
          e.has(n)
        )
          continue;
        let r = [],
          i = n;
        for (; i;) {
          e.add(i);
          let t = i.children.find((e) => e.name.startsWith(`sway_`)),
            n = t ? t.position.length() : 0.12;
          (r.push({
            bone: i,
            rest: i.quaternion.clone(),
            axis: new b(0, 1, 0),
            len: n,
            tip: new b(),
            prev: new b(),
            ready: !1,
          }),
            (i = t));
        }
        this.springs.push(r);
      }
    }
  },
  lh = new pt(),
  uh = new nt(),
  dh = new b(),
  fh = new b(),
  ph = new b();
function mh(e, t, n) {
  return (
    fh.copy(e).normalize(),
    dh.crossVectors(fh, t).normalize(),
    ph.crossVectors(dh, fh),
    n.setFromRotationMatrix(uh.makeBasis(dh, fh, ph))
  );
}
function hh(e, t, n) {
  let r = e.length();
  return r < 1e-6
    ? e.set(0, -t, 0)
    : e.multiplyScalar(Math.max(t, Math.min(n, r)) / r);
}
function gh(e, t, n) {
  let r = document.createElement(`canvas`);
  ((r.width = e), (r.height = t), n(r.getContext(`2d`)));
  let i = new ft(r);
  return ((i.colorSpace = l), (i.anisotropy = 16), (i.magFilter = 1006), (i.minFilter = 1008), i);
}
var _h = new Map();
function eg(e) {
  let t = _h.get(e);
  return (t || _h.set(e, (t = tg(e))), t.clone());
}
function tg(e) {
  // Para cricket bat: black rubber grip in hand, wooden blade, team sticker.
  let t=new x(),
   wood=gh(256,512,(g)=>{let gr=g.createLinearGradient(0,0,256,0);gr.addColorStop(0,'#c99a5b');gr.addColorStop(.5,'#e8c184');gr.addColorStop(1,'#bd8a4e');g.fillStyle=gr;g.fillRect(0,0,256,512);g.strokeStyle='rgba(120,78,35,.35)';for(let x=18;x<256;x+=24){g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+8,170,x-8,340,x+4,512);g.stroke();}g.fillStyle=e;g.fillRect(28,70,200,92);g.fillStyle='#fff';g.font='bold 44px sans-serif';g.textAlign='center';g.fillText('PARA',128,128);}),
   shape=new c();
  shape.moveTo(-.052,.16);shape.lineTo(-.058,.58);shape.quadraticCurveTo(-.058,.68,0,.68);shape.quadraticCurveTo(.058,.68,.058,.58);shape.lineTo(.052,.16);shape.quadraticCurveTo(0,.11,-.052,.16);
  let geo=new ht(shape,{depth:.034,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2,curveSegments:6});
  geo.translate(0,0,-.017);
  // Extrude UVs are shape coords; map blade box to wood texture
  wood.repeat.set(8.6,1.75);wood.offset.set(.5,-.2);
  let blade=new n(geo,new m({map:wood,roughness:.72,envMapIntensity:.45})),
   handle=new n(new it(.016,.019,.30,12),new m({color:'#15181c',roughness:.95})),
   collar=new n(new it(.021,.021,.035,12),new m({color:e,roughness:.6}));
  handle.position.y=.05;collar.position.y=.19;blade.castShadow=handle.castShadow=!0;t.add(blade,handle,collar);return t;
}
// মুরব্বির বিড়ি (court23): low-poly tendu-leaf bidi in the elder
// watcher's right hand (tea glass moves to the left hand). Ember glow
// flares when the existing `sip` idle raises the hand to his mouth,
// so it reads as taking a puff. 3 meshes + glow sprite + 5 smoke
// sprites, no new downloads — speed-safe.
let bidiTex = null;
function bidiProp() {
  bidiTex ??= gh(64, 64, (c) => {
    let grad = c.createRadialGradient(32, 32, 2, 32, 32, 31);
    grad.addColorStop(0, `rgba(255,255,255,1)`);
    grad.addColorStop(0.4, `rgba(255,255,255,0.45)`);
    grad.addColorStop(1, `rgba(255,255,255,0)`);
    c.fillStyle = grad;
    c.fillRect(0, 0, 64, 64);
  });
  let g = new x(),
    leaf = new n(
      new it(0.0032, 0.0062, 0.085, 7),
      new m({ color: `#6b5a33`, roughness: 0.95 }),
    ),
    ash = new n(
      new it(0.0034, 0.0032, 0.012, 7),
      new m({ color: `#9a958c`, roughness: 1 }),
    ),
    emberMat = new m({
      color: `#3a1408`,
      emissive: `#ff5a1a`,
      emissiveIntensity: 2.2,
      roughness: 1,
    }),
    ember = new n(new ct(0.0046, 8, 6), emberMat),
    glowMat = new oe({
      map: bidiTex,
      color: `#ff8a3a`,
      transparent: !0,
      opacity: 0.55,
      depthWrite: !1,
      fog: !1,
    }),
    glow = new se(glowMat),
    smoke = [];
  leaf.position.y = 0.042;
  ash.position.y = 0.088;
  ember.position.y = 0.095;
  glow.position.y = 0.095;
  glow.scale.setScalar(0.075);
  g.add(leaf, ash, ember, glow);
  for (let i = 0; i < 5; i++) {
    let mat = new oe({
      map: bidiTex,
      color: `#cfd4d8`,
      transparent: !0,
      opacity: 0,
      depthWrite: !1,
      fog: !1,
    }),
      s = new se(mat);
    s.position.y = 0.1;
    smoke.push(s);
    g.add(s);
  }
  // held between two fingers, slight tilt out of the fist (grip +y)
  g.rotation.z = 0.16;
  g.userData = { emberMat, glowMat, glow, smoke };
  return g;
}
function ng() {
  // Tape-tennis ball: yellow tennis ball wrapped in white tape strips.
  let tex=gh(256,128,(g)=>{g.fillStyle='#eef21a';g.fillRect(0,0,256,128);g.fillStyle='rgba(255,255,255,.92)';for(let x=-40;x<300;x+=42){g.save();g.translate(x,64);g.rotate(.55);g.fillRect(-11,-90,22,180);g.restore();}g.strokeStyle='rgba(90,90,40,.45)';g.lineWidth=2;for(let x=-40;x<300;x+=42){g.beginPath();g.moveTo(x-28,128);g.lineTo(x+38,0);g.stroke();}}),
   ball=new n(new ct(.0145,28,20),new m({map:tex,bumpMap:tex,bumpScale:.15,roughness:.8,envMapIntensity:.4,emissive:'#6a6e00',emissiveIntensity:.75})),
   g=new x();ball.castShadow=!0;g.add(ball);return g;
}
function rg() {
  let e = new x(),
    t = new c();
  (t.moveTo(-0.038, -0.13),
    t.bezierCurveTo(-0.045, -0.05, -0.034, 0, -0.05, 0.07),
    t.bezierCurveTo(-0.052, 0.15, 0.03, 0.16, 0.048, 0.09),
    t.bezierCurveTo(0.052, 0.02, 0.036, -0.04, 0.038, -0.12),
    t.bezierCurveTo(0.03, -0.16, -0.03, -0.16, -0.038, -0.13));
  let r = new ht(t, {
    depth: 0.02,
    bevelEnabled: !0,
    bevelSize: 0.004,
    bevelThickness: 0.004,
    bevelSegments: 2,
    curveSegments: 8,
  });
  r.rotateX(-Math.PI / 2);
  let i = new n(r, new m({ color: `#2f6bb3`, roughness: 0.8 })),
    a = new m({ color: `#f2ede0`, roughness: 0.6 });
  e.add(i);
  for (let t of [-0.045, 0.043])
    e.add(
      new n(
        new _(
          new p(
            new b(0, 0.024, -0.09),
            new b(t * 0.8, 0.075, -0.04),
            new b(t, 0.02, 0.035),
          ),
          12,
          0.006,
          6,
        ),
        a,
      ),
    );
  return (
    e.traverse((e) => {
      e.castShadow = !0;
    }),
    e.scale.setScalar(1.35),
    e
  );
}
var ig = class extends se {
    c = document.createElement(`canvas`);
    tex;
    constructor(e) {
      (super(),
        (this.c.width = 512),
        (this.c.height = 128),
        (this.tex = new ft(this.c)),
        (this.tex.colorSpace = l),
        (this.material = new oe({
          map: this.tex,
          transparent: !0,
          depthWrite: !1,
          depthTest: !1,
          fog: !1,
        })),
        this.scale.set(1.3, 0.325, 1),
        (this.renderOrder = 6),
        (this.text = e));
    }
    set text(e) {
      let t = this.c.getContext(`2d`);
      (t.clearRect(0, 0, 512, 128),
        (t.font = `700 68px "Baloo Da 2","Hind Siliguri",sans-serif`),
        (t.textAlign = `center`),
        (t.textBaseline = `middle`),
        (t.lineWidth = 16),
        (t.lineJoin = `round`),
        (t.strokeStyle = `#0b151dd8`),
        t.strokeText(e, 256, 68),
        (t.fillStyle = `#fff2d6`),
        t.fillText(e, 256, 68),
        (this.tex.needsUpdate = !0));
    }
  },
  ag = [`#d4402e`, `#2f8fd0`],
  og = [0.02, 0.52],
  contactTex = null,
  contactTexture = () =>
    (contactTex ??= gh(128, 128, (c) => {
      let grad = c.createRadialGradient(64, 64, 4, 64, 64, 62);
      grad.addColorStop(0, `rgba(4,7,5,0.88)`);
      grad.addColorStop(0.55, `rgba(4,7,5,0.55)`);
      grad.addColorStop(1, `rgba(4,7,5,0)`);
      c.fillStyle = grad;
      c.fillRect(0, 0, 128, 128);
    })),
  contactShadow = (w, l, opacity) => {
    let mesh = new n(
      new ee(1, 1),
      new tt({
        map: contactTexture(),
        transparent: !0,
        opacity,
        depthWrite: !1,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
      }),
    );
    return (
      (mesh.rotation.x = -Math.PI / 2),
      mesh.scale.set(w, l, 1),
      (mesh.renderOrder = 3),
      (mesh.castShadow = mesh.receiveShadow = !1),
      mesh
    );
  },
  sg = class extends x {
    player;
    match;
    rig;
    anim;
    tag;
    talk;
    contact;
    bat;
    swingTrail = null;
    swingHist = [];
    swingFilled = 0;
    swingTmp = new b();
    head = new b();
    stride = 0;
    speaking = 0;
    onStep = () => void 0;
    constructor(e, t, n, r) {
      (super(), (this.player = e), (this.match = r));
      let i = lt(t);
      (this.add(i),
        (this.rig = new ch(i)),
        (this.anim = new gm(this.rig)),
        this.rig.bone(`grip_r`).add((this.bat = eg(ag[e.team]))),
        this.makeSwingTrail(),
        (this.tag = new ig(e.name)),
        (this.tag.position.y = this.rig.height + 0.42),
        (this.tag.visible = !n),
        this.add(this.tag),
        (this.talk = new se(
          new oe({
            color: `#58e08a`,
            transparent: !0,
            opacity: 0,
            depthTest: !1,
            depthWrite: !1,
            fog: !1,
          }),
        )),
        this.talk.scale.setScalar(0.09),
        (this.talk.position.y = this.rig.height + 0.68),
        this.add(this.talk),
        (this.rig.root.rotation.y = this.facing));
      // soft contact shadow: offset away from the key light, above the
      // earth/chalk/shade planes so it always reads on the ground
      ((this.contact = contactShadow(1.05, 0.72, 0.5)),
        this.contact.position.set(0.24, 0.055, -0.1),
        this.add(this.contact));
    }
    get facing() {
      return this.player.team === 0 ? Math.PI : 0;
    }
    swing(e, t) {
      this.anim.play(e, e === `slog` ? 0.4 : e === `bowl` ? 0.75 : 0.44, t);
    }
    makeSwingTrail() {
      // Trail renderer (court24): a short additive ribbon behind the
      // bat blade while swinging. Off on low quality, 8/12 points
      // on medium/high, one draw call per player.
      let len = pg().swingTrail;
      if (!len) return;
      this.swingLen = len;
      this.swingHist = Array.from({ length: 12 }, () => new b());
      let geo = new rt(),
        pos = new Float32Array(12 * 6),
        col = new Float32Array(12 * 6),
        idx = [];
      for (let e = 0; e < 12; e++) {
        let t = (1 - e / 11) ** 1.8;
        col.fill(t, e * 6, e * 6 + 6);
        e < 11 && idx.push(e * 2, e * 2 + 1, e * 2 + 2, e * 2 + 1, e * 2 + 3, e * 2 + 2);
      }
      geo.setAttribute(`position`, new fe(pos, 3).setUsage(le));
      geo.setAttribute(`color`, new fe(col, 3));
      geo.setIndex(idx);
      this.swingTrail = new n(geo, new tt({
        color: `#e8b96a`, vertexColors: !0, transparent: !0, opacity: 0.16,
        blending: 2, depthWrite: !1, side: 2, fog: !1,
      }));
      this.swingTrail.frustumCulled = !1;
      this.swingTrail.visible = !1;
      this.swingTrail.renderOrder = 4;
      this.add(this.swingTrail);
    }
    updateSwingTrail() {
      if (!this.swingTrail) return;
      if (this.anim.swinging) {
        this.bat.updateWorldMatrix(!0, !1);
        let tip = this.swingTmp.set(0, 0.58, 0);
        this.bat.localToWorld(tip);
        this.worldToLocal(tip);
        if (!this.wasSwinging) {
          // seed history at the bat blade so the ribbon never
          // streaks in from the player's feet / last swing
          for (let h of this.swingHist) h.copy(tip);
          this.swingFilled = 1;
        }
        let head = this.swingHist.pop();
        head.copy(tip);
        this.swingHist.unshift(head);
        this.swingFilled = Math.min(this.swingLen, this.swingFilled + 1);
      } else this.swingFilled = Math.max(0, this.swingFilled - 1);
      this.wasSwinging = this.anim.swinging;
      this.swingTrail.visible = this.swingFilled > 2;
      if (!this.swingTrail.visible) return;
      let pos = this.swingTrail.geometry.attributes.position;
      for (let e = 0; e < 12; e++) {
        let t = this.swingHist[Math.min(e, this.swingFilled - 1)],
          w = e < this.swingLen ? 0.018 * (1 - e / this.swingLen) : 0;
        pos.setXYZ(e * 2, t.x - w, t.y, t.z);
        pos.setXYZ(e * 2 + 1, t.x + w, t.y + w * 0.6, t.z);
      }
      pos.needsUpdate = !0;
    }
    headAt(e) {
      return this.rig.bone(`head`).getWorldPosition(e);
    }
    update(e, t, n) {
      let r = this.player,
        i = B(r.team),
        a = this.match,
        o = Math.hypot(r.vx, r.vz);
      this.position.set(r.x, 0, r.z);
      let bowlingTeam = a.player(a.bowler)?.team ?? null,
        isStriker =
          bowlingTeam !== null &&
          r.team !== bowlingTeam &&
          (a.phase === `bowl` || a.phase === `rally`) &&
          Math.abs(r.z) > 3.4;
      this.bat.visible = bowlingTeam === null || r.team !== bowlingTeam;
      let s =
        this.yawOverride ??
        this.facing +
          (isStriker && o <= 0.5 ? -1.22 : 0) +
          C(r.vx * i * 0.11, -0.7, 0.7) * +(o > 0.5);
      this.rig.root.rotation.y = w(this.rig.root.rotation.y, s, T(10, e));
      if (a.phase === `bowl` && a.bowler === r.id && !this.anim.swinging)
        this.anim.charge(`bowl`);
      else if (r === a.me) {
        let e = a.control.charge;
        this.anim.charge(
          e && a.phase !== `bowl`
            ? e.kind === `drop`
              ? `drop`
              : lg(t, a)
                ? `under`
                : e.kind
            : r.pending
              ? `clear`
              : null,
        );
      } else
        this.anim.charge(
          r.pending ? (r.pending.kind === `slog` ? `slog` : `clear`) : null,
        );
      let c = r.jump < 0.55 ? Math.sin((r.jump / 0.55) * Math.PI) * 0.5 : 0;
      (this.contact.scale.set(1.05 * (1 + c * 0.5), 0.72 * (1 + c * 0.5), 1),
        (this.contact.material.opacity = 0.5 - c * 0.42));
      if (
        ((this.speaking = w(this.speaking, +!!n, T(12, e))),
        (this.anim.talk = this.speaking),
        this.anim.update(e, {
          vx: r.vx,
          vz: r.vz,
          lift: c,
          lunge: C(r.lunge / 0.25, 0, 1),
          look: t,
        }),
        (this.talk.material.opacity = this.speaking * 0.95),
        this.updateSwingTrail(),
        o > 1 && !c)
      ) {
        let t = this.stride;
        this.stride =
          (this.stride + (o / (C(0.28 + o * 0.2, 0.28, 1.15) * 1.25)) * e) % 1;
        for (let e of og)
          ((t < e && this.stride >= e) || (this.stride < t && e < 0.1)) &&
            this.onStep(this, o);
      }
    }
    breathFrom(e, t) {
      (this.headAt(this.head),
        t
          .set(0, 0, 1)
          .applyQuaternion(this.rig.bone(`head`).getWorldQuaternion(cg))
          .setY(-0.1),
        t.set(
          Math.sin(this.rig.root.rotation.y),
          -0.08,
          Math.cos(this.rig.root.rotation.y),
        ),
        e
          .copy(this.head)
          .addScaledVector(t, 0.14)
          .setY(this.head.y - 0.02));
    }
    dispose() {
      (this.removeFromParent(),
        this.tag.material.map?.dispose(),
        this.tag.material.dispose(),
        this.talk.material.dispose(),
        this.contact.material.dispose());
      this.swingTrail?.geometry.dispose();
      this.swingTrail?.material.dispose();
      for (let e of this.rig.meshes) e.skeleton.dispose();
    }
  },
  cg = new v(),
  lg = (e, t) => !!e && e.y < 1.2 && (t.flight?.t ?? 0) > 0.4,
  ug = 0.12,
  dg = class {
    x;
    z;
    depth;
    points;
    shake = 0;
    at = 0;
    constructor(e) {
      let t = e.geometry.attributes.position,
        n = t.count,
        r = e.getWorldScale(new b()),
        i = e.getWorldPosition(new b());
      ((this.points = new fe(new Float32Array(n * 3), 3).setUsage(le)),
        (this.x = new Float32Array(n)),
        (this.z = new Float32Array(n)),
        (this.depth = ug / (r.z || 1)));
      for (let e = 0; e < n; e++) {
        let n = t.getX(e),
          a = t.getZ(e);
        (this.points.setXYZ(e, n, t.getY(e), a),
          (this.x[e] = n * r.x + i.x),
          (this.z[e] = a));
      }
      ((e.geometry = e.geometry.clone().setAttribute(`position`, this.points)),
        (e.castShadow = !1));
    }
    hit(e) {
      ((this.shake = 1), (this.at = e));
    }
    update(e, t) {
      if (!(this.shake <= 0)) {
        this.shake = Math.max(0, this.shake - e * 1.6);
        for (let e = 0; e < this.x.length; e++) {
          let n = this.x[e];
          this.points.setZ(
            e,
            this.z[e] +
              Math.sin(t * 30 + n) *
                this.shake *
                this.depth *
                Math.exp(-((n - this.at) ** 2)),
          );
        }
        this.points.needsUpdate = !0;
      }
    }
  },
  // Graphics upgrade (court24): every added effect is quality-scaled
  // so weak phones keep their frame rate. No raymarched clouds, no
  // court27 adds raymarched clouds + ball motion-blur ghosts +
  // impact flash, all quality-scaled; NO volumetric cones.
  fg = {
    low: { pixelRatio: 1.75, shadowMap: 1024, lamps: 1, trees: !0, kids: 3, env: 0.16, shadowType: 1, trail: 12, swingTrail: 0, motionGhosts: 0 },
    medium: { pixelRatio: 2.25, shadowMap: 2048, lamps: 2, trees: !0, kids: 5, env: 0.26, shadowType: 1, trail: 18, swingTrail: 8, motionGhosts: 2 },
    high: { pixelRatio: 2.5, shadowMap: 2048, lamps: 4, trees: !0, kids: 7, env: 0.36, shadowType: 1, trail: 24, swingTrail: 12, motionGhosts: 3 },
  };
function pg() {
  let e =
      new URLSearchParams(location.search).get(`quality`) ?? S.get(`quality`),
    t = matchMedia(`(pointer: coarse)`).matches,
    n = navigator.deviceMemory ?? 8,
    r = navigator.hardwareConcurrency || 4,
    i =
      e === `low` || e === `medium` || e === `high`
        ? e
        : t
          ? n <= 3 || r <= 4
            ? `low`
            : `medium`
          : n <= 4 || r <= 4
            ? `medium`
            : `high`;
  return { id: i, ...fg[i] };
}
function mg(e) {
  e.updateMatrixWorld(!0);
  let t = new Map(),
    n = e.matrixWorld.clone().invert(),
    r = new nt();
  e.traverse((e) => {
    let n = e;
    if (!n.isMesh || n.isSkinnedMesh || Array.isArray(n.material)) return;
    let r = `${n.geometry.uuid}|${n.material.uuid}`,
      i = t.get(r);
    i ? i.push(n) : t.set(r, [n]);
  });
  for (let i of t.values()) {
    if (i.length < 2) continue;
    let t = i[0],
      a = new ne(t.geometry, t.material, i.length);
    ((a.name = t.name),
      (a.castShadow = t.castShadow),
      (a.receiveShadow = t.receiveShadow),
      i.forEach((e, t) => {
        (a.setMatrixAt(t, r.multiplyMatrices(n, e.matrixWorld)),
          e.removeFromParent());
      }),
      (a.instanceMatrix.needsUpdate = !0),
      a.computeBoundingSphere(),
      e.add(a));
  }
}

// GPU instancing (court24): ground detail (grass tufts / roof stones)
// as ONE InstancedMesh draw call, count quality-scaled 60/120/200,
// always outside the court lines and player movement area.
function instancedDetail(place, qualityId) {
  let count = qualityId === `low` ? 60 : qualityId === `medium` ? 120 : 200,
    rnd = hd(1234),
    stone = place === `chhad` || place === `city`,
    geo = stone
      ? new it(0.7071, 0.7071, 1, 4).rotateY(Math.PI / 4).scale(0.11, 0.05, 0.09)
      : new it(0.008, 0.055, 0.3, 5).translate(0, 0.15, 0),
    mat = new m({ color: `#ffffff`, roughness: stone ? 0.85 : 1 }),
    mesh = new ne(geo, mat, count),
    mtx = new nt(), pos = new b(), quat = new v(), scl = new b(), col = new y();
  for (let i = 0; i < count; i++) {
    let back = rnd() < 0.3,
      x = back ? (rnd() * 2 - 1) * 6.4 : (rnd() < 0.5 ? -1 : 1) * (3.6 + rnd() * 3.4),
      z = back ? -8.2 - rnd() * 3.2 : (rnd() * 2 - 1) * 10.8,
      sc = 0.7 + rnd() * 0.9;
    pos.set(x, stone ? 0.055 : 0.02, z);
    quat.setFromEuler(new pt(0, rnd() * 6.28, stone ? 0 : (rnd() - 0.5) * 0.35));
    scl.set(sc, sc * (0.8 + rnd() * 0.7), sc);
    mesh.setMatrixAt(i, mtx.compose(pos, quat, scl));
    col.set(stone
      ? [`#8a8378`, `#6f6a60`, `#9a9184`, `#7d7466`][i % 4]
      : [`#3d5a34`, `#4a6b3a`, `#2e4d2c`, `#5a7a42`][i % 4]);
    mesh.setColorAt(i, col);
  }
  mesh.instanceMatrix.needsUpdate = !0;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = !0;
  mesh.receiveShadow = !0;
  mesh.castShadow = !1;
  mesh.name = `instanced-detail`;
  return mesh;
}

// Spectators differ per place (model/tint/scale/pose/props): no clones.
// Props are 2 merged draw calls in every place, outside x=+-3.05.
function fanProps(place) {
  let g = new x(),
    add = (geo, mat) => {
      let mesh = new n(geo, mat);
      mesh.receiveShadow = !0;
      mesh.castShadow = !0;
      g.add(mesh);
      return mesh;
    },
    matTex = gh(256, 256, (c) => {
      let cols = place === `pukur`
        ? [`#2e5d5a`, `#7a9a8a`, `#3a4a6a`, `#7a9a8a`]
        : [`#8a4a3a`, `#c8a86a`, `#5d6e4a`, `#c8a86a`];
      for (let i = 0; i < 16; i++) {
        c.fillStyle = cols[i % 4];
        c.fillRect(0, i * 16, 256, 16);
      }
      c.fillStyle = `rgba(0,0,0,0.18)`;
      for (let i = 0; i < 900; i++) c.fillRect(Math.random() * 256, Math.random() * 256, 3, 1);
    });
  if (place === `bali`) {
    // flattened sand-pile seats + upturned buckets, no bench/mat
    add(et([
      new it(0.55, 0.95, 0.42, 10).scale(1, 1, 1.5).translate(-4.25, 0.2, -0.85),
      new it(0.45, 0.8, 0.34, 10).scale(1, 1, 1.3).translate(-4.4, 0.16, 1.05),
      new it(0.5, 0.9, 0.38, 10).scale(1, 1, 1.4).translate(4.35, 0.18, 0.9),
    ]), new m({ color: `#c8ab7a`, roughness: 1 }));
    add(et([
      new it(0.2, 0.24, 0.38, 12).translate(4.15, 0.19, -1.05),
      new it(0.55, 0.85, 0.36, 10).scale(1, 1, 1.4).translate(-1.35, 0.17, -9.15),
      new it(0.18, 0.22, 0.34, 12).translate(-4.35, 0.17, 2.75),
      new ce(0.2, 0.018, 5, 14).rotateX(Math.PI / 2).translate(4.15, 0.39, -1.05),
    ]), new m({ color: `#7a4a3a`, roughness: 0.6, metalness: 0.25 }));
  } else if (place === `pukur`) {
    // wet stone seats on the bank + cool-toned mat; ghat/boat already in scene
    add(et([
      new it(0.42, 0.55, 0.4, 8).scale(1, 1, 1.5).translate(4.15, 0.18, -0.65),
      new it(0.34, 0.46, 0.32, 8).scale(1, 1, 1.25).translate(4.35, 0.14, 0.35),
      new it(0.3, 0.42, 0.28, 8).translate(-4.15, 0.12, -2.55),
    ]), new m({ color: `#55625a`, roughness: 0.85 }));
    let mat = add(new ee(1.05, 2.3).rotateX(-Math.PI / 2).translate(4.1, 0.05, 1.35),
      new m({ map: matTex, roughness: 1 }));
    mat.castShadow = !1;
  } else if (place === `city`) {
    // wooden tea crates (slatted) + low brick ledge to sit/lean on,
    // pushed outside the boundary rope
    let crateTex = gh(128, 128, (c) => {
      c.fillStyle = `#8a6238`; c.fillRect(0, 0, 128, 128);
      for (let y = 0; y < 128; y += 22) {
        c.fillStyle = y % 44 ? `#7a542c` : `#966e40`;
        c.fillRect(0, y, 128, 18);
        c.fillStyle = `rgba(40,24,10,0.85)`; c.fillRect(0, y + 18, 128, 4);
      }
      c.fillStyle = `rgba(52,34,16,0.9)`;
      c.fillRect(0, 0, 10, 128); c.fillRect(118, 0, 10, 128);
    });
    add(et([
      new it(0.62, 0.62, 0.62, 4).rotateY(0.78).translate(-4.95, 0.31, -0.75),
      new it(0.55, 0.55, 0.55, 4).rotateY(0.78).translate(-4.9, 0.9, -0.7),
      new it(0.62, 0.62, 0.62, 4).rotateY(0.78).translate(4.95, 0.31, 0.65),
    ]), new m({ map: crateTex, roughness: 0.95 }));
    add(et([
      new it(0.7071, 0.7071, 1, 4).rotateY(Math.PI / 4).scale(0.55, 0.48, 3.1).translate(5.15, 0.24, -1.5),
      new it(0.6, 0.6, 0.45, 4).rotateY(0.78).translate(1.7, 0.22, -9.2),
      new it(0.7071, 0.7071, 1, 4).rotateY(Math.PI / 4).scale(0.55, 0.48, 2.4).translate(-5.15, 0.24, 1.6),
    ]), new m({ color: `#8a4a3a`, roughness: 0.95 }));
  } else if (place === `chhad`) {
    // Blue plastic chairs on both sides + back, like the sample. Chair
    // local forward is +z (same as a seated person: feet at +z), so the
    // backrest sits at -z, BEHIND the sitter, away from the court.
    // (court21 had the backrest at +z, in front of the sitter.)
    // Each chair yaw matches its occupant's facing target exactly, so
    // sitter and chair point the same way at the court. Seat top ~0.45
    // matches the fans'/watcher's seat height; all chairs |x|>=4.05 /
    // back z~-9.2, outside player movement.
    let box = (w, h, d, x, y, z) =>
        new it(0.7071, 0.7071, 1, 4).rotateY(Math.PI / 4).scale(w, h, d).translate(x, y, z),
      chair = (cx, cz, tx, tz) => {
        let ry = Math.atan2(tx - cx, tz - cz),
          parts = [
            box(0.52, 0.05, 0.48, 0, 0.45, 0), // seat
            box(0.05, 0.45, 0.05, -0.22, 0.22, 0.2), // front legs
            box(0.05, 0.45, 0.05, 0.22, 0.22, 0.2),
            box(0.05, 0.85, 0.05, -0.22, 0.42, -0.22), // back legs into posts
            box(0.05, 0.85, 0.05, 0.22, 0.42, -0.22),
            box(0.5, 0.16, 0.04, 0, 0.8, -0.24), // backrest slats
            box(0.5, 0.13, 0.04, 0, 0.62, -0.235),
          ];
        return parts.map((p) => p.rotateY(ry).translate(cx, 0, cz));
      };
    add(et([
      // right side fans, facing target [0, z*0.35] as in fansChhad
      ...chair(4.35, -2.2, 0, -0.77), ...chair(4.35, -0.9, 0, -0.315),
      ...chair(4.35, 0.4, 0, 0.14),
      // left side fans + watcher (facing [0, -2])
      ...chair(-4.35, -1.5, 0, -0.525), ...chair(-4.35, 0.2, 0, 0.07),
      ...chair(-4.35, -4.8, 0, -2),
      // back row fan
      ...chair(-1.5, -9.2, 0, -3.22),
    ]), new m({ color: `#2a5d9e`, roughness: 0.38, envMapIntensity: 0.8 }));
    let mat = add(new ee(1.15, 1.15).rotateX(-Math.PI / 2).translate(1.5, 0.05, -9.35),
      new m({ map: matTex, roughness: 1 }));
    mat.castShadow = !1;
  } else {
    // village uthan: wooden bench + woven mat near the houses
    add(et([
      new it(0.3, 0.3, 2.5, 10).rotateX(Math.PI / 2).scale(1, 0.22, 1).translate(-4.05, 0.42, -0.4),
      new it(0.05, 0.06, 0.42, 7).translate(-4.2, 0.21, -1.45),
      new it(0.05, 0.06, 0.42, 7).translate(-3.9, 0.21, -1.45),
      new it(0.05, 0.06, 0.42, 7).translate(-4.2, 0.21, 0.65),
      new it(0.05, 0.06, 0.42, 7).translate(-3.9, 0.21, 0.65),
    ]), new m({ color: `#6b4a2e`, roughness: 0.9 }));
    let mat = add(et([new ee(1.15, 2.7).rotateX(-Math.PI / 2).translate(4.05, 0.045, 0.15), new ee(2.6, 1.1).rotateX(-Math.PI / 2).translate(-0.1, 0.045, -9.2)]),
      new m({ map: matTex, roughness: 1 }));
    mat.castShadow = !1;
  }
  return g;
}

// বালির মাঠ: procedural sandy-field layer over the reused yard+nature GLB
// (tin houses / trees). ~10 merged draw calls, <2k triangles, one 512px
// canvas texture — speed-safe. Gameplay/court/net untouched.
function baliPlace() {
  let g = new x(),
    seed = 7,
    rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647),
    sandTex = gh(512, 512, (c) => {
      c.fillStyle = `#b39468`;
      c.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 90; i++) {
        c.fillStyle = `rgba(${140 + rnd() * 60},${110 + rnd() * 45},${70 + rnd() * 30},0.25)`;
        c.beginPath();
        c.ellipse(rnd() * 512, rnd() * 512, 20 + rnd() * 70, 12 + rnd() * 40, rnd() * 3, 0, 7);
        c.fill();
      }
      for (let i = 0; i < 9000; i++) {
        c.fillStyle = rnd() < 0.5 ? `rgba(230,205,160,0.5)` : `rgba(105,82,52,0.45)`;
        c.fillRect(rnd() * 512, rnd() * 512, 1.6, 1.6);
      }
      // footprints: paired darker ellipses with toe marks
      for (let i = 0; i < 46; i++) {
        let fx = rnd() * 512, fy = rnd() * 512, a = rnd() * 6.28;
        c.save();
        c.translate(fx, fy);
        c.rotate(a);
        c.fillStyle = `rgba(96,74,46,0.4)`;
        c.beginPath();
        c.ellipse(0, 0, 5, 11, 0, 0, 7);
        c.fill();
        c.beginPath();
        c.ellipse(0, 13, 4.4, 5, 0, 0, 7);
        c.fill();
        c.restore();
      }
    });
  sandTex.wrapS = sandTex.wrapT = 1000;
  sandTex.repeat.set(6, 8);
  let sandMat = new m({ map: sandTex, roughness: 1 }),
    pileMat = new m({ color: `#c2a273`, roughness: 1 }),
    chalkMat = new m({ color: `#e8e2d2`, roughness: 0.95 }),
    bambooMat = new m({ color: `#343a40`, roughness: 0.45, metalness: 0.65 }),
    stoneMat = new m({ color: `#7d7668`, roughness: 1 }),
    grassMat = new m({ color: `#44583a`, roughness: 1 }),
    add = (geo, mat, shadow = !0) => {
      let mesh = new n(geo, mat);
      mesh.receiveShadow = !0;
      mesh.castShadow = shadow;
      g.add(mesh);
      return mesh;
    };
  // sandy ground over the yard earth, court clay hidden via floor:!0
  add(new ee(19, 27).rotateX(-Math.PI / 2).translate(0, 0.02, 0), sandMat, !1);
  // chalk court lines, merged
  let lines = [],
    lineZ = (lx, lz, len) =>
      lines.push(new ee(0.07, len).rotateX(-Math.PI / 2).translate(lx, 0.035, lz)),
    lineX = (lx, lz, len) =>
      lines.push(new ee(len, 0.07).rotateX(-Math.PI / 2).translate(lx, 0.035, lz));
  lineZ(-3.05, 0, 13.4); lineZ(3.05, 0, 13.4);
  lineZ(-2.59, 0, 13.4); lineZ(2.59, 0, 13.4);
  lineX(0, -6.7, 6.17); lineX(0, 6.7, 6.17);
  lineX(0, -5.94, 6.1); lineX(0, 5.94, 6.1);
  lineX(0, -1.98, 5.18); lineX(0, 1.98, 5.18);
  lineZ(0, -4.34, 4.72); lineZ(0, 4.34, 4.72);
  // Para Cricket: court lines removed
  // sand piles around the edges
  let piles = [];
  for (let i = 0; i < 16; i++) {
    let side = i % 2 ? 1 : -1,
      px = side * (5.6 + rnd() * 2.8),
      pz = -11 + rnd() * 22,
      r = 0.9 + rnd() * 1.5,
      h = 0.35 + rnd() * 0.65;
    piles.push(new it(0.03, r, h, 10).scale(1, 1, 0.75 + rnd() * 0.4).translate(px, h / 2, pz));
  }
  for (let i = 0; i < 5; i++) {
    let px = -7 + i * 3.4 + rnd(), r = 1.2 + rnd() * 1.4, h = 0.4 + rnd() * 0.5;
    piles.push(new it(0.03, r, h, 10).translate(px, h / 2, 10.6 + rnd() * 1.6));
  }
  add(et(piles), pileMat);
  // stones + grass tufts at the edges
  let stones = [], grass = [];
  for (let i = 0; i < 26; i++) {
    let side = i % 2 ? 1 : -1, r = 0.09 + rnd() * 0.16;
    stones.push(new it(r, r * 1.25, r * 0.7, 7).translate(side * (4.1 + rnd() * 4.4), r * 0.3, -11 + rnd() * 22));
  }
  for (let i = 0; i < 44; i++) {
    let side = i % 2 ? 1 : -1, h = 0.22 + rnd() * 0.3;
    grass.push(new it(0.01, 0.09 + rnd() * 0.07, h, 5).translate(side * (4.3 + rnd() * 4.2), h / 2, -11.5 + rnd() * 23));
  }
  add(et(stones), stoneMat);
  add(et(grass), grassMat, !1);
  // metal light pole, merged
  let bamboo = [];
  // Para Cricket: metal light pole only, no bamboo/net poles
  bamboo.push(new it(0.05, 0.07, 4.9, 8).rotateZ(0.035).translate(-4.9, 2.45, -3.4));
  bamboo.push(new it(0.03, 0.03, 1.1, 6).rotateZ(Math.PI / 2.3).translate(-4.55, 4.72, -3.4));
  add(et(bamboo), bambooMat);
  let poleShade = add(
    et([
      new ee(1, 0.7).rotateX(-Math.PI / 2).translate(-4.68, 0.055, -3.5),
    ]),
    new tt({
      map: contactTexture(),
      transparent: !0,
      opacity: 0.45,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
    }),
    !1,
  );
  poleShade.receiveShadow = !1;
  poleShade.renderOrder = 3;
  // 100W bulb on the pole (glow handled by the place light system)
  let bulb = add(
    new it(0.085, 0.125, 0.24, 10).translate(-4.28, 4.52, -3.4),
    new m({ color: `#ffe2b0`, emissive: `#ffc478`, emissiveIntensity: 2.4, roughness: 0.4 }),
    !1,
  );
  bulb.name = `glow_bulb`;
  // hariken on the sand + a bucket prop
  let iron = new m({ color: `#3c4148`, roughness: 0.6, metalness: 0.5 }),
    frame = [
      new it(0.13, 0.15, 0.05, 10).translate(4.45, 0.05, 2.6),
      new it(0.03, 0.13, 0.12, 10).translate(4.45, 0.42, 2.6),
      new ce(0.11, 0.014, 5, 12).translate(4.45, 0.52, 2.6),
    ];
  add(et(frame), iron);
  let core = add(
    new it(0.075, 0.095, 0.24, 10).translate(4.45, 0.24, 2.6),
    new m({ color: `#ffd9a0`, emissive: `#ff9a3c`, emissiveIntensity: 2.2, roughness: 0.4 }),
    !1,
  );
  core.name = `glow_ips`;
  add(
    et([
      new it(0.23, 0.18, 0.36, 12).translate(4.05, 0.18, 3.35),
      new ce(0.21, 0.016, 5, 14).rotateZ(0.5).translate(4.05, 0.42, 3.35),
    ]),
    new m({ color: `#5d7285`, roughness: 0.55, metalness: 0.35 }),
  );
  return g;
}

// পুকুর পাড় (differentiated): court on a narrow dry bank surrounded by a
// big pond on three sides, prominent ghat in front, huge tree canopy shadow,
// boat, dense reeds, moon, mist wall hiding the reused yard
// houses. Cool blue-green night vs বালির মাঠ's warm sand. ~15 merged draw
// calls, ~7k triangles, three small canvas textures — speed-safe.
// Gameplay/court/net untouched.
function pukurPlace() {
  let g = new x(),
    seed = 23,
    rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647),
    earthTex = gh(512, 512, (c) => {
      // DRY packed earth court (approved sample): light brown-grey matte,
      // dust grain, fine cracks, dry leaves, dusty footprints. No wet mud,
      // no puddles — nobody plays cricket in wet clay.
      c.fillStyle = `#7d6f58`;
      c.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 120; i++) {
        c.fillStyle =
          rnd() < 0.5
            ? `rgba(${122 + rnd() * 26},${106 + rnd() * 22},${82 + rnd() * 18},0.22)`
            : `rgba(${92 + rnd() * 24},${80 + rnd() * 20},${62 + rnd() * 16},0.22)`;
        c.beginPath();
        c.ellipse(rnd() * 512, rnd() * 512, 16 + rnd() * 62, 9 + rnd() * 34, rnd() * 3, 0, 7);
        c.fill();
      }
      // fine dry cracks
      for (let i = 0; i < 46; i++) {
        let x = rnd() * 512, y = rnd() * 512, a = rnd() * 6.28;
        c.strokeStyle = `rgba(58,48,36,${0.35 + rnd() * 0.3})`;
        c.lineWidth = 0.8 + rnd() * 0.8;
        c.beginPath();
        c.moveTo(x, y);
        for (let s = 0; s < 5; s++) {
          a += (rnd() - 0.5) * 1.1;
          x += Math.cos(a) * (8 + rnd() * 16);
          y += Math.sin(a) * (8 + rnd() * 16);
          c.lineTo(x, y);
        }
        c.stroke();
      }
      // dust grain + small pebbles — kept dark/earthy and sparse: pale
      // high-contrast speckles read as white marks under the bulb light
      for (let i = 0; i < 3200; i++) {
        c.fillStyle = rnd() < 0.5 ? `rgba(146,128,100,0.26)` : `rgba(74,62,46,0.3)`;
        c.fillRect(rnd() * 512, rnd() * 512, 1.2, 1.2);
      }
      for (let i = 0; i < 42; i++) {
        c.fillStyle = `rgba(${118 + rnd() * 26},${104 + rnd() * 22},${84 + rnd() * 18},0.45)`;
        c.beginPath();
        c.ellipse(rnd() * 512, rnd() * 512, 1.1 + rnd() * 1.7, 0.9 + rnd() * 1.3, rnd() * 3, 0, 7);
        c.fill();
      }
      // dry fallen leaves
      for (let i = 0; i < 42; i++) {
        c.save();
        c.translate(rnd() * 512, rnd() * 512);
        c.rotate(rnd() * 6.28);
        c.fillStyle = `rgba(${128 + rnd() * 36},${90 + rnd() * 28},${44 + rnd() * 20},0.55)`;
        c.beginPath();
        c.ellipse(0, 0, 3 + rnd() * 4, 1.6 + rnd() * 2, 0, 0, 7);
        c.fill();
        c.restore();
      }
      // dusty footprints pressed into dry earth
      for (let i = 0; i < 40; i++) {
        let fx = rnd() * 512, fy = rnd() * 512, a = rnd() * 6.28;
        c.save();
        c.translate(fx, fy);
        c.rotate(a);
        c.fillStyle = `rgba(84,70,52,0.55)`;
        c.beginPath();
        c.ellipse(0, 0, 5, 11, 0, 0, 7);
        c.fill();
        c.beginPath();
        c.ellipse(0, 13, 4.4, 5, 0, 0, 7);
        c.fill();
        c.restore();
      }
    }),
    waterTex = gh(256, 256, (c) => {
      c.fillStyle = `#0c2830`;
      c.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 170; i++) {
        let y = rnd() * 256, len = 12 + rnd() * 76;
        c.strokeStyle =
          rnd() < 0.72
            ? `rgba(130,190,196,${0.1 + rnd() * 0.16})`
            : `rgba(214,232,214,${0.08 + rnd() * 0.12})`;
        c.lineWidth = 1 + rnd() * 1.7;
        c.beginPath();
        c.moveTo(rnd() * 256, y);
        c.lineTo(rnd() * 256 + len, y + (rnd() - 0.5) * 3);
        c.stroke();
      }
      // lily pads
      for (let i = 0; i < 22; i++) {
        c.fillStyle = `rgba(38,84,58,${0.5 + rnd() * 0.35})`;
        c.beginPath();
        c.ellipse(rnd() * 256, rnd() * 256, 5 + rnd() * 9, 4 + rnd() * 6, rnd() * 3, 0.5, 6.4);
        c.fill();
      }
    }),
    mistTex = gh(256, 128, (c) => {
      let grad = c.createLinearGradient(0, 0, 0, 128);
      grad.addColorStop(0, `rgba(148,178,190,0)`);
      grad.addColorStop(0.45, `rgba(148,178,190,0.55)`);
      grad.addColorStop(1, `rgba(128,162,176,0.92)`);
      c.fillStyle = grad;
      c.fillRect(0, 0, 256, 128);
      for (let i = 0; i < 46; i++) {
        c.fillStyle = `rgba(190,214,220,${0.05 + rnd() * 0.12})`;
        c.beginPath();
        c.ellipse(rnd() * 256, 34 + rnd() * 90, 26 + rnd() * 62, 7 + rnd() * 15, 0, 0, 7);
        c.fill();
      }
    });
  earthTex.wrapS = earthTex.wrapT = 1000;
  earthTex.repeat.set(4, 8);
  waterTex.wrapS = waterTex.wrapT = 1000;
  waterTex.repeat.set(4, 10);
  let earthMat = new m({ map: earthTex, roughness: 1 }),
    waterMat = new m({ map: waterTex, color: `#a8c8c4`, roughness: 0.08, metalness: 0.15, envMapIntensity: 1.3 }),
    chalkMat = new m({ color: `#dfe8dd`, roughness: 0.95 }),
    bambooMat = new m({ color: `#343a40`, roughness: 0.45, metalness: 0.65 }),
    stoneMat = new m({ color: `#4d554e`, roughness: 0.9 }),
    reedMat = new m({ color: `#2e4d38`, roughness: 1 }),
    trunkMat = new m({ color: `#33291d`, roughness: 1 }),
    canopyMat = new m({ color: `#16281f`, roughness: 1 }),
    add = (geo, mat, shadow = !0) => {
      let mesh = new n(geo, mat);
      mesh.receiveShadow = !0;
      mesh.castShadow = shadow;
      g.add(mesh);
      return mesh;
    };
  // BIG pond wrapping the bank: left, right, behind and in front —
  // the court sits on a narrow dry strip, water dominates every view
  add(
    et([
      new ee(19, 52).rotateX(-Math.PI / 2).translate(-14.6, 0.014, 0),
      new ee(13, 52).rotateX(-Math.PI / 2).translate(14.2, 0.014, 0),
      new ee(52, 17).rotateX(-Math.PI / 2).translate(0, 0.013, -21.5),
      new ee(52, 13).rotateX(-Math.PI / 2).translate(0, 0.013, 20.5),
    ]),
    waterMat,
    !1,
  );
  // narrow DRY packed-earth bank carrying the court
  add(new ee(13.2, 31).rotateX(-Math.PI / 2).translate(1.2, 0.02, 0), earthMat, !1);
  // dry packed earth runs right to the water edge — no damp/wet strip
  // moon disc + its reflection column, one emissive merged mesh.
  // No fireflies: pale floating spheres read as round white marks over
  // the court (Mehedi, 30 Dec) — removed entirely, moonlight stays.
  // (glow_ips = battery feed, stays lit when mains power dies)
  let moonBits = [
    new it(1.7, 1.7, 0.12, 24).rotateX(Math.PI / 2).translate(-12.5, 10.5, -27),
  ];
  for (let i = 0; i < 22; i++) {
    let wdt = 0.5 + rnd() * 2.4;
    moonBits.push(
      new ee(wdt, 0.08 + rnd() * 0.1)
        .rotateX(-Math.PI / 2)
        .translate(-10.6 + (rnd() - 0.5) * 2.6, 0.032, -15 + i * 1.25 + rnd() * 0.5),
    );
  }
  let moonMesh = add(
    et(moonBits),
    new m({
      color: `#e6f0d8`,
      emissive: `#cfe4b8`,
      emissiveIntensity: 1.35,
      transparent: !0,
      opacity: 0.88,
      roughness: 0.4,
      depthWrite: !1,
    }),
    !1,
  );
  moonMesh.name = `glow_ips`;
  // warm bulb streak on the right-hand water
  let streaks = [];
  for (let i = 0; i < 12; i++) {
    let wdt = 0.5 + rnd() * 1.7;
    streaks.push(
      new ee(wdt, 0.07 + rnd() * 0.08)
        .rotateX(-Math.PI / 2)
        .translate(9.2 + rnd() * 2.8, 0.03, 3.4 + (rnd() - 0.5) * 1.9),
    );
  }
  let streak = add(
    et(streaks),
    new m({
      color: `#ffcf96`,
      emissive: `#ffab54`,
      emissiveIntensity: 1.5,
      transparent: !0,
      opacity: 0.5,
      roughness: 0.3,
      depthWrite: !1,
    }),
    !1,
  );
  streak.name = `glow_bulb`;
  // chalk court lines, merged
  let lines = [],
    lineZ = (lx, lz, len) =>
      lines.push(new ee(0.07, len).rotateX(-Math.PI / 2).translate(lx, 0.035, lz)),
    lineX = (lx, lz, len) =>
      lines.push(new ee(len, 0.07).rotateX(-Math.PI / 2).translate(lx, 0.035, lz));
  lineZ(-3.05, 0, 13.4); lineZ(3.05, 0, 13.4);
  lineZ(-2.59, 0, 13.4); lineZ(2.59, 0, 13.4);
  lineX(0, -6.7, 6.17); lineX(0, 6.7, 6.17);
  lineX(0, -5.94, 6.1); lineX(0, 5.94, 6.1);
  lineX(0, -1.98, 5.18); lineX(0, 1.98, 5.18);
  lineZ(0, -4.34, 4.72); lineZ(0, 4.34, 4.72);
  // Para Cricket: court lines removed
  // canopy shadow pooling over the left half of the court
  let shade = [];
  for (let [sx, sz, sw, sl] of [
    [-3.4, -2.6, 5.6, 8.5],
    [-2.6, 3.4, 4.6, 6.5],
    [-4.4, 6.8, 4.2, 4.6],
  ])
    shade.push(new ee(sw, sl).rotateX(-Math.PI / 2).translate(sx, 0.046, sz));
  let shadeMesh = add(
    et(shade),
    new m({
      color: `#060d0a`,
      transparent: !0,
      opacity: 0.34,
      roughness: 1,
      depthWrite: !1,
    }),
    !1,
  );
  shadeMesh.receiveShadow = !1;
  // PROMINENT ghat in front-left: wide stone steps down into the pond,
  // side cheeks and mooring posts; bank stones merged in
  let stone = [];
  for (let i = 0; i < 6; i++)
    stone.push(
      new it(1.5, 1.7, 0.17, 12)
        .scale(0.62, 1, 2.1)
        .translate(-5.5 - i * 0.55, 0.16 - i * 0.055, 6.4),
    );
  for (let side of [-1, 1])
    stone.push(
      new it(0.34, 0.5, 0.75, 9)
        .scale(1.5, 1, 0.8)
        .translate(-6.6, 0.3, 6.4 + side * 2.15),
    );
  for (let i = 0; i < 30; i++) {
    let r = 0.1 + rnd() * 0.2,
      left = i % 3 !== 0;
    stone.push(
      new it(r, r * 1.3, r * 0.7, 7).translate(
        left ? -5.15 + (rnd() - 0.5) * 0.6 : 7.55 + (rnd() - 0.5) * 0.6,
        r * 0.3,
        -13 + rnd() * 26,
      ),
    );
  }
  add(et(stone), stoneMat);
  // DENSE reeds + cattails lining both shorelines
  let reeds = [];
  for (let i = 0; i < 170; i++) {
    let left = i % 4 !== 0,
      h = 0.7 + rnd() * 0.85;
    reeds.push(
      new it(0.008, 0.04, h, 4)
        .rotateZ((rnd() - 0.5) * 0.3)
        .translate(
          left ? -5.45 + (rnd() - 0.5) * 1.1 : 7.85 + (rnd() - 0.5) * 0.9,
          h / 2,
          -14.5 + rnd() * 29,
        ),
    );
  }
  for (let i = 0; i < 30; i++) {
    let h = 0.5 + rnd() * 0.6;
    reeds.push(
      new it(0.01, 0.1 + rnd() * 0.08, h, 4).translate(
        -4.6 + rnd() * 12,
        h / 2,
        (rnd() < 0.5 ? -1 : 1) * (8.6 + rnd() * 4.5),
      ),
    );
  }
  add(et(reeds), reedMat, !1);
  // metal light pole on the RIGHT bank
  let bamboo = [];
  // Para Cricket: metal light pole only, no bamboo/net poles
  bamboo.push(new it(0.05, 0.07, 4.9, 8).rotateZ(-0.035).translate(5.1, 2.45, 3.4));
  bamboo.push(new it(0.03, 0.03, 1.1, 6).rotateZ(-Math.PI / 2.3).translate(4.75, 4.72, 3.4));
  // ghat mooring posts
  for (let pz of [4.5, 8.3])
    bamboo.push(new it(0.06, 0.075, 1.5, 7).rotateZ(0.08).translate(-8.3, 0.55, pz));
  add(et(bamboo), bambooMat);
  let poleShade = add(
    et([
      new ee(1, 0.7).rotateX(-Math.PI / 2).translate(5.32, 0.055, 3.3),
    ]),
    new tt({
      map: contactTexture(),
      transparent: !0,
      opacity: 0.45,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
    }),
    !1,
  );
  poleShade.receiveShadow = !1;
  poleShade.renderOrder = 3;
  let bulb = add(
    new it(0.085, 0.125, 0.24, 10).translate(4.48, 4.52, 3.4),
    new m({ color: `#ffe2b0`, emissive: `#ffc478`, emissiveIntensity: 2.4, roughness: 0.4 }),
    !1,
  );
  bulb.name = `glow_bulb`;
  // huge leaning tree over the court + big boat + cattail heads, merged wood
  let wood = [
    new it(0.3, 0.58, 5.6, 10).rotateZ(0.22).translate(-6.1, 2.8, -2.2),
    new it(0.09, 0.2, 3.4, 7).rotateZ(1.0).translate(-4.7, 5.4, -2.2),
    new it(0.08, 0.17, 3.0, 7).rotateZ(0.75).rotateX(0.55).translate(-5.0, 5.6, -0.9),
    new it(0.07, 0.15, 2.7, 7).rotateZ(-0.65).rotateX(-0.4).translate(-6.9, 5.7, -3.4),
    new it(0.16, 0.34, 4.2, 9).rotateZ(-0.1).translate(7.6, 2.1, -8.6),
    // big boat moored off the ghat: hull, rim, bench planks, oar
    new it(0.85, 0.45, 0.55, 12).scale(1, 1, 3.6).rotateY(0.22).translate(-10.4, 0.14, 5.6),
    new ce(0.82, 0.07, 5, 16).scale(1, 1, 3.4).rotateX(Math.PI / 2).rotateY(0.22).translate(-10.4, 0.42, 5.6),
    new it(0.7, 0.7, 0.09, 8).scale(1, 1, 0.5).rotateY(0.22).translate(-10.4, 0.34, 4.4),
    new it(0.7, 0.7, 0.09, 8).scale(1, 1, 0.5).rotateY(0.22).translate(-10.4, 0.34, 6.8),
    new it(0.035, 0.045, 3.2, 6).rotateZ(0.9).rotateY(0.4).translate(-9.6, 0.7, 7.6),
  ];
  for (let i = 0; i < 34; i++) {
    let left = i % 4 !== 0;
    wood.push(
      new it(0.035, 0.045, 0.34, 6).translate(
        left ? -5.45 + (rnd() - 0.5) * 1.1 : 7.85 + (rnd() - 0.5) * 0.9,
        1.05 + rnd() * 0.5,
        -14 + rnd() * 28,
      ),
    );
  }
  add(et(wood), trunkMat);
  // canopy over the court + dark treeline swallowing the yard houses
  let canopy = [];
  for (let [cx, cy, cz, r, h] of [
    [-4.6, 6.9, -2.2, 3.4, 2.2],
    [-2.7, 6.2, -1.4, 2.4, 1.7],
    [-6.4, 6.4, -3.6, 2.6, 1.9],
    [-4.4, 7.9, -2.4, 2.2, 1.7],
    [-3.2, 6.0, 1.6, 1.9, 1.4],
    [7.6, 5.0, -8.6, 2.2, 1.8],
  ])
    canopy.push(new it(0.3, r, h, 10).translate(cx, cy, cz));
  for (let i = 0; i < 15; i++) {
    let tx = -15 + i * 2.15 + (rnd() - 0.5),
      th = 3.6 + rnd() * 3.4;
    canopy.push(
      new it(0.25, 1.7 + rnd() * 1.3, th, 8).translate(tx, th / 2 + 1.6, -14.6 - rnd() * 2.4),
    );
  }
  for (let i = 0; i < 7; i++) {
    let th = 3.2 + rnd() * 2.8;
    canopy.push(
      new it(0.25, 1.5 + rnd() * 1.1, th, 8).translate(
        -13.5 - rnd() * 3,
        th / 2 + 1.4,
        -12 + i * 4.2,
      ),
    );
  }
  add(et(canopy), canopyMat);
  // mist wall in front of the houses + low mist over the pond
  let mist = add(
    et([
      new ee(34, 5.2).translate(0, 2.1, -12.4),
      new ee(26, 3.6).rotateY(Math.PI / 2.6).translate(-11.5, 1.5, -2),
      new ee(22, 3.2).rotateY(-Math.PI / 2.8).translate(12.5, 1.4, 1),
    ]),
    new m({
      map: mistTex,
      transparent: !0,
      opacity: 0.82,
      roughness: 1,
      depthWrite: !1,
      side: 2,
    }),
    !1,
  );
  mist.receiveShadow = !1;
  mist.renderOrder = 4;
  // hariken on the ghat cheek
  let iron = new m({ color: `#2e3438`, roughness: 0.6, metalness: 0.5 }),
    frame = [
      new it(0.13, 0.15, 0.05, 10).translate(-6.6, 0.72, 8.55),
      new it(0.03, 0.13, 0.12, 10).translate(-6.6, 1.09, 8.55),
      new ce(0.11, 0.014, 5, 12).translate(-6.6, 1.19, 8.55),
    ];
  add(et(frame), iron);
  let core = add(
    new it(0.075, 0.095, 0.24, 10).translate(-6.6, 0.91, 8.55),
    new m({ color: `#ffd9a0`, emissive: `#ff9a3c`, emissiveIntensity: 2.2, roughness: 0.4 }),
    !1,
  );
  core.name = `glow_ips`;
  return g;
}

// ছাদ: rooftop court per approved sample — concrete slab + parapet, stair
// house, black water tank, clothesline, dish, potted plants, string bulbs,
// Dhaka skyline + mosque dome/minaret + crescent moon beyond the parapet.
// Fully procedural low-poly, ~16 merged draw calls, <6k triangles, two
// small canvas textures, no base GLB to download — speed-safe.
// Gameplay/court/net untouched; spectators outside x=+-3.05 movement.
function chhadPlace(qualityId) {
  let g = new x(),
    seed = 41,
    rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647),
    concTex = gh(512, 512, (c) => {
      c.fillStyle = `#8a8378`;
      c.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 110; i++) {
        c.fillStyle =
          rnd() < 0.5
            ? `rgba(${150 + rnd() * 30},${142 + rnd() * 26},${126 + rnd() * 22},0.2)`
            : `rgba(${96 + rnd() * 26},${90 + rnd() * 22},${78 + rnd() * 18},0.22)`;
        c.beginPath();
        c.ellipse(rnd() * 512, rnd() * 512, 18 + rnd() * 66, 10 + rnd() * 36, rnd() * 3, 0, 7);
        c.fill();
      }
      for (let i = 0; i < 7000; i++) {
        c.fillStyle = rnd() < 0.5 ? `rgba(205,196,178,0.35)` : `rgba(70,64,54,0.35)`;
        c.fillRect(rnd() * 512, rnd() * 512, 1.5, 1.5);
      }
      // expansion joints + fine cracks + damp-free dark patches
      c.strokeStyle = `rgba(52,48,42,0.55)`;
      c.lineWidth = 3;
      for (let i = 0; i <= 2; i++) {
        c.beginPath(); c.moveTo(i * 256, 0); c.lineTo(i * 256, 512); c.stroke();
        c.beginPath(); c.moveTo(0, i * 256); c.lineTo(512, i * 256); c.stroke();
      }
      for (let i = 0; i < 34; i++) {
        let x = rnd() * 512, y = rnd() * 512, a = rnd() * 6.28;
        c.strokeStyle = `rgba(58,52,44,${0.3 + rnd() * 0.3})`;
        c.lineWidth = 0.8 + rnd() * 0.8;
        c.beginPath(); c.moveTo(x, y);
        for (let s = 0; s < 5; s++) {
          a += (rnd() - 0.5) * 1.1;
          x += Math.cos(a) * (8 + rnd() * 16);
          y += Math.sin(a) * (8 + rnd() * 16);
          c.lineTo(x, y);
        }
        c.stroke();
      }
    }),
    moonTex = gh(128, 128, (c) => {
      c.clearRect(0, 0, 128, 128);
      c.fillStyle = `#f2ead2`;
      c.beginPath(); c.arc(58, 64, 40, 0, 7); c.fill();
      c.globalCompositeOperation = `destination-out`;
      c.beginPath(); c.arc(82, 52, 36, 0, 7); c.fill();
    });
  concTex.wrapS = concTex.wrapT = 1000;
  concTex.repeat.set(4, 6);
  concTex.anisotropy = 8;
  // Texture mapping (court27): brick-course plaster for parapet/stair
  // walls, cloth check for the clothesline — canvas only, no download.
  let wallTex = gh(256, 256, (c) => {
      c.fillStyle = `#968b7a`; c.fillRect(0, 0, 256, 256);
      for (let row = 0; row < 8; row++)
        for (let col = 0; col < 4; col++) {
          c.fillStyle = `rgba(${120 + rnd() * 40},${86 + rnd() * 26},${64 + rnd() * 20},${0.24 + rnd() * 0.2})`;
          c.fillRect(col * 64 + (row % 2) * 32 - 32, row * 32, 60, 28);
        }
      c.fillStyle = `rgba(60,54,44,0.35)`;
      for (let i = 0; i < 40; i++) c.fillRect(rnd() * 256, rnd() * 256, 2 + rnd() * 8, 1.5);
      for (let i = 0; i < 2600; i++) {
        c.fillStyle = rnd() < 0.5 ? `rgba(220,210,192,0.3)` : `rgba(64,58,48,0.3)`;
        c.fillRect(rnd() * 256, rnd() * 256, 1.4, 1.4);
      }
    }),
    clothTex = gh(128, 128, (c) => {
      c.fillStyle = `#ffffff`; c.fillRect(0, 0, 128, 128);
      c.fillStyle = `rgba(70,70,80,0.20)`;
      for (let i = 0; i < 8; i++) { c.fillRect(i * 16, 0, 5, 128); c.fillRect(0, i * 16, 128, 5); }
      c.fillStyle = `rgba(150,60,50,0.35)`;
      c.fillRect(0, 112, 128, 8);
    });
  wallTex.wrapS = wallTex.wrapT = 1000;
  wallTex.repeat.set(6, 1);
  wallTex.anisotropy = 8;
  let concMat = new m({ map: concTex, bumpMap: concTex, bumpScale: 0.55, roughness: 0.78, envMapIntensity: 0.9 }),
    wallMat = new m({ map: wallTex, bumpMap: wallTex, bumpScale: 0.4, roughness: 0.92 }),
    copingMat = new m({ color: `#b3aa9a`, roughness: 0.52, envMapIntensity: 1.05 }),
    chalkMat = new m({ color: `#ece7da`, roughness: 0.95 }),
    bambooMat = new m({ color: `#343a40`, roughness: 0.45, metalness: 0.65 }),
    darkMat = new m({ color: `#23272c`, roughness: 0.3, metalness: 0.65, envMapIntensity: 1.45 }),
    brickMat = new m({ color: `#7d5142`, roughness: 1 }),
    potMat = new m({ color: `#96543c`, roughness: 0.95 }),
    leafMat = new m({ color: `#2e4d30`, roughness: 1 }),
    skyMat = new m({ color: `#1d2531`, roughness: 1 }),
    skyMat2 = new m({ color: `#27313e`, roughness: 1 }),
    add = (geo, mat, shadow = !0) => {
      let mesh = new n(geo, mat);
      mesh.receiveShadow = !0;
      mesh.castShadow = shadow;
      g.add(mesh);
      return mesh;
    },
    // axis-aligned box from a 4-sided cylinder (no BoxGeometry alias here)
    box = (w, h, d, x, y, z, ry = 0) =>
      new it(0.7071, 0.7071, 1, 4)
        .rotateY(Math.PI / 4)
        .scale(w, h, d)
        .rotateY(ry)
        .translate(x, y, z);
  // concrete roof slab + white court lines (same marks as other places)
  add(new ee(15.6, 23.6).rotateX(-Math.PI / 2).translate(0, 0.02, 0), concMat, !1);
  let lines = [],
    lineZ = (lx, lz, len) =>
      lines.push(new ee(0.07, len).rotateX(-Math.PI / 2).translate(lx, 0.035, lz)),
    lineX = (lx, lz, len) =>
      lines.push(new ee(len, 0.07).rotateX(-Math.PI / 2).translate(lx, 0.035, lz));
  lineZ(-3.05, 0, 13.4); lineZ(3.05, 0, 13.4);
  lineZ(-2.59, 0, 13.4); lineZ(2.59, 0, 13.4);
  lineX(0, -6.7, 6.17); lineX(0, 6.7, 6.17);
  lineX(0, -5.94, 6.1); lineX(0, 5.94, 6.1);
  lineX(0, -1.98, 5.18); lineX(0, 1.98, 5.18);
  lineZ(0, -4.34, 4.72); lineZ(0, 4.34, 4.72);
  // Para Cricket: court lines removed
  // parapet all round + lighter coping; stair house back-right with slab roof
  add(et([
    box(0.3, 1.0, 23.6, -7.65, 0.5, 0), box(0.3, 1.0, 23.6, 7.65, 0.5, 0),
    box(15.6, 1.0, 0.3, 0, 0.5, -11.65), box(15.6, 0.62, 0.3, 0, 0.31, 11.65),
    box(3.8, 2.6, 3.0, 5.0, 1.3, -9.7),
  ]), wallMat);
  add(et([
    box(0.44, 0.09, 23.6, -7.65, 1.04, 0), box(0.44, 0.09, 23.6, 7.65, 1.04, 0),
    box(15.6, 0.09, 0.44, 0, 1.04, -11.65), box(15.6, 0.09, 0.44, 0, 0.66, 11.65),
    box(4.25, 0.16, 3.45, 5.0, 2.68, -9.7),
    box(2.3, 0.35, 2.3, -5.6, 0.17, -9.6),
  ]), copingMat);
  // stair door (dark, ajar look) + lit window + brick tank base detail
  add(et([
    new ee(0.95, 2.05).translate(4.25, 1.03, -8.18),
    box(0.5, 0.5, 0.5, 3.35, 0.25, -7.95),
  ]), darkMat);
  let win = add(new ee(0.85, 0.95).translate(5.95, 1.65, -8.18),
    new m({ color: `#ffd9a0`, emissive: `#ffab54`, emissiveIntensity: 2.0, roughness: 0.4 }), !1);
  win.name = `glow_ips`;
  // black water tank back-left on its base, lid + side pipe
  add(et([
    new it(1.02, 1.08, 1.85, 18).translate(-5.6, 1.28, -9.6),
    new it(0.55, 1.02, 0.32, 18).translate(-5.6, 2.36, -9.6),
    new it(0.045, 0.045, 2.1, 7).translate(-4.45, 1.05, -9.6),
    new it(0.045, 0.045, 1.15, 7).rotateZ(Math.PI / 2).translate(-5.0, 2.08, -9.6),
    // tank ribs + tap (mesh detail, merged into the same draw call)
    new ce(1.05, 0.028, 6, 22).rotateX(Math.PI / 2).translate(-5.6, 0.85, -9.6),
    new ce(1.04, 0.028, 6, 22).rotateX(Math.PI / 2).translate(-5.6, 1.35, -9.6),
    new ce(1.02, 0.028, 6, 22).rotateX(Math.PI / 2).translate(-5.6, 1.85, -9.6),
    new it(0.03, 0.03, 0.34, 6).rotateX(Math.PI / 2).translate(-5.6, 0.62, -8.42),
    new it(0.055, 0.055, 0.07, 8).translate(-5.6, 0.74, -8.3),
  ]), darkMat);
  add(box(2.45, 0.16, 2.45, -5.6, 0.42, -9.6), brickMat);
  // metal light/string poles, merged
  let bamboo = [];
  // Para Cricket: metal light pole only, no bamboo/net poles
  bamboo.push(new it(0.05, 0.07, 4.9, 8).rotateZ(0.035).translate(-4.9, 2.45, -3.4));
  bamboo.push(new it(0.03, 0.03, 1.1, 6).rotateZ(Math.PI / 2.3).translate(-4.55, 4.72, -3.4));
  bamboo.push(new it(0.045, 0.06, 3.7, 8).translate(-6.9, 1.85, -7.2));
  bamboo.push(new it(0.045, 0.06, 3.5, 8).translate(6.9, 1.75, 4.6));
  bamboo.push(new it(0.04, 0.05, 2.5, 8).translate(6.85, 1.25, -3.4));
  add(et(bamboo), bambooMat);
  let bulb = add(new it(0.085, 0.125, 0.24, 10).translate(-4.28, 4.52, -3.4),
    new m({ color: `#ffe2b0`, emissive: `#ffc478`, emissiveIntensity: 2.9, roughness: 0.4 }), !1);
  bulb.name = `glow_bulb`;
  // string bulbs: back span (pole -> stair roof) + right span, sagging rows
  let stringBits = [], wireBits = [];
  let span = (ax, ay, az, bx, by, bz, count) => {
    let prev = null;
    for (let i = 0; i <= count; i++) {
      let t = i / count,
        x = ax + (bx - ax) * t,
        y = ay + (by - ay) * t - Math.sin(t * Math.PI) * 0.42,
        z = az + (bz - az) * t;
      if (i > 0 && i < count)
        stringBits.push(new it(0.045, 0.06, 0.13, 8).translate(x, y - 0.09, z));
      if (prev) {
        let dx = x - prev[0], dy = y - prev[1], dz = z - prev[2],
          len = Math.hypot(dx, dy, dz),
          seg = new it(0.008, 0.008, len, 4);
        seg.rotateX(Math.PI / 2);
        seg.rotateY(-Math.atan2(dx, dz));
        seg.rotateX(-Math.atan2(dy, Math.hypot(dx, dz)));
        wireBits.push(seg.translate((x + prev[0]) / 2, (y + prev[1]) / 2, (z + prev[2]) / 2));
      }
      prev = [x, y, z];
    }
  };
  span(-6.9, 3.65, -7.2, 3.3, 3.15, -8.5, 9);
  span(6.9, 3.45, 4.6, 6.7, 3.0, -8.3, 11);
  add(et(wireBits), darkMat, !1);
  let stringBulbs = add(et(stringBits),
    new m({ color: `#ffe2b0`, emissive: `#ffc478`, emissiveIntensity: 2.8, roughness: 0.4 }), !1);
  stringBulbs.name = `glow_bulb`;
  // clothesline on the right: shirts/sari pieces facing the court
  let clothCols = [`#e8e4da`, `#4a6d9e`, `#8a7d8f`];
  clothCols.forEach((col, i) => {
    let cloth = add(new ee(0.95, 1.15, 6, 4).rotateY(-Math.PI / 2)
      .translate(6.82, 1.82, -7.3 + i * 1.35),
      new m({ color: col, map: clothTex, roughness: 1, side: 2 }), !1);
    cloth.castShadow = !1;
  });
  // potted plants along the parapets
  let pots = [], leaves = [];
  for (let [px, pz, s] of [[-7.0, -6.0, 1], [-7.0, -3.6, 0.8], [-7.0, 2.2, 1.1],
      [-7.0, 5.2, 0.85], [7.0, 6.4, 1], [7.0, -6.2, 0.75], [-6.9, 8.6, 0.9]]) {
    pots.push(new it(0.3 * s, 0.22 * s, 0.45 * s, 10).translate(px, 0.22 * s, pz));
    leaves.push(new it(0.04, 0.42 * s, 0.85 * s, 8).translate(px, 0.45 * s + 0.4 * s, pz));
    leaves.push(new it(0.03, 0.3 * s, 0.6 * s, 7).translate(px + 0.18 * s, 0.45 * s + 0.3 * s, pz + 0.12));
  }
  add(et(pots), potMat);
  add(et(leaves), leafMat, !1);
  // dish antenna on the stair roof
  let dish = add(et([
    new it(0.035, 0.045, 1.15, 7).translate(6.25, 3.3, -10.45),
    new ct(0.62, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2.6)
      .rotateX(-2.25).rotateY(0.5).translate(6.25, 3.95, -10.45),
    new it(0.018, 0.018, 0.62, 5).rotateX(1.05).translate(6.18, 3.95, -10.15),
  ]), new m({ color: `#c9cdd2`, roughness: 0.35, metalness: 0.6, envMapIntensity: 1.1, side: 2 }));
  dish.castShadow = !1;
  // Dhaka skyline beyond the parapet: back row + both sides, bases below
  // roof level so only rooftops/tops show; lit windows merged, battery-fed
  let sky1 = [], sky2 = [], wins = [];
  let building = (bx, bz, bw, bh, bd, face) => {
    (rnd() < 0.5 ? sky1 : sky2).push(box(bw, bh, bd, bx, bh / 2 - 3.4, bz));
    let rows = Math.max(1, Math.floor(bh / 1.5)),
      cols = Math.max(1, Math.floor(bw / 1.1));
    for (let r2 = 0; r2 < rows; r2++)
      for (let c2 = 0; c2 < cols; c2++) {
        if (rnd() < 0.45) continue;
        let wy = 0.4 + r2 * 1.45, off = -bw / 2 + (c2 + 0.5) * (bw / cols);
        if (wy > bh - 3.7) continue;
        if (face === `back`)
          wins.push(new ee(0.42, 0.55).translate(bx + off, wy, bz + bd / 2 + 0.03));
        else if (face === `left`)
          wins.push(new ee(0.42, 0.55).rotateY(Math.PI / 2).translate(bx + bw / 2 + 0.03, wy, bz + off));
        else
          wins.push(new ee(0.42, 0.55).rotateY(-Math.PI / 2).translate(bx - bw / 2 - 0.03, wy, bz + off));
      }
  };
  for (let i = 0; i < 13; i++)
    building(-19 + i * 3.15 + (rnd() - 0.5), -17.5 - rnd() * 6,
      2.4 + rnd() * 1.6, 8.0 + rnd() * 6.0, 2.6, `back`);
  for (let i = 0; i < 6; i++) {
    building(-14.5 - rnd() * 3, -11 + i * 4.4, 2.6, 6 + rnd() * 4.5, 3.2, `left`);
    building(14.5 + rnd() * 3, -12 + i * 4.4, 2.6, 6 + rnd() * 4.5, 3.2, `right`);
  }
  // mosque dome + minaret, back-right in the skyline
  sky2.push(box(3.4, 5.2, 3.0, 7.8, -0.8, -24));
  let skyMesh1 = add(et(sky1), skyMat, !1),
    skyMesh2 = add(et(sky2), skyMat2, !1);
  skyMesh1.receiveShadow = skyMesh2.receiveShadow = !1;
  let mosque = add(et([
    new ct(1.35, 14, 9).scale(1, 0.82, 1).translate(7.8, 2.15, -24),
    new it(0.16, 0.24, 8.6, 10).translate(10.3, 1.6, -24.4),
    new it(0.42, 0.42, 0.22, 10).translate(10.3, 4.6, -24.4),
    new it(0.02, 0.3, 1.5, 10).translate(10.3, 6.6, -24.4),
    new it(0.02, 0.16, 0.8, 8).translate(7.8, 3.55, -24),
  ]), new m({ color: `#7fae9d`, emissive: `#2e5d4c`, emissiveIntensity: 0.8, roughness: 0.8 }), !1);
  mosque.receiveShadow = !1;
  let winMesh = add(et(wins),
    new m({ color: `#ffd9a0`, emissive: `#ffab54`, emissiveIntensity: 1.85, roughness: 0.5 }), !1);
  winMesh.name = `glow_ips`;
  winMesh.receiveShadow = !1;
  // crescent moon, battery-fed so it survives a power cut
  let moon = add(new ee(2.3, 2.3).translate(9.5, 11.5, -30),
    new tt({ map: moonTex, transparent: !0, depthWrite: !1, fog: !1 }), !1);
  moon.name = `glow_ips`;
  moon.receiveShadow = !1;
  // hariken by the stair door + contact shadows under the heavy pieces
  let iron = new m({ color: `#2e3438`, roughness: 0.6, metalness: 0.5 }),
    frame = [
      new it(0.13, 0.15, 0.05, 10).translate(3.35, 0.53, -7.95),
      new it(0.03, 0.13, 0.12, 10).translate(3.35, 0.9, -7.95),
      new ce(0.11, 0.014, 5, 12).translate(3.35, 1.0, -7.95),
    ];
  add(et(frame), iron);
  let core = add(new it(0.075, 0.095, 0.24, 10).translate(3.35, 0.72, -7.95),
    new m({ color: `#ffd9a0`, emissive: `#ff9a3c`, emissiveIntensity: 2.2, roughness: 0.4 }), !1);
  core.name = `glow_ips`;
  let shade = add(et([
    new ee(4.4, 3.7).rotateX(-Math.PI / 2).translate(5.0, 0.045, -9.6),
    new ee(2.9, 2.9).rotateX(-Math.PI / 2).translate(-5.6, 0.045, -9.6),
    new ee(0.85, 0.6).rotateX(-Math.PI / 2).translate(3.68, 0.045, -0.08),
    new ee(0.85, 0.6).rotateX(-Math.PI / 2).translate(-3.32, 0.045, -0.08),
    new ee(1, 0.7).rotateX(-Math.PI / 2).translate(-4.68, 0.045, -3.5),
  ]), new tt({
    map: contactTexture(), transparent: !0, opacity: 0.45, depthWrite: !1,
    polygonOffset: !0, polygonOffsetFactor: -2,
  }), !1);
  shade.receiveShadow = !1;
  shade.renderOrder = 3;
  // ---- court27 ছাদ graphics detail ----
  // GPU instancing: parapet coping bricks + skyline AC units/tanks in
  // 2 InstancedMesh draw calls, counts quality-scaled, all outside
  // the court lines and player movement area.
  let brickCount = qualityId === `low` ? 48 : qualityId === `medium` ? 84 : 120,
    bricks = new ne(
      new it(0.7071, 0.7071, 1, 4).rotateY(Math.PI / 4).scale(0.34, 0.09, 0.2),
      new m({ color: `#ffffff`, roughness: 0.85 }),
      brickCount,
    ),
    mtx = new nt(), pos = new b(), quat = new v(), scl = new b(1, 1, 1), col = new y();
  for (let i = 0; i < brickCount; i++) {
    let side = i % 3, t = Math.floor(i / 3) / Math.ceil(brickCount / 3);
    if (side === 0) pos.set(-7.65, 1.13, -11 + t * 22);
    else if (side === 1) pos.set(7.65, 1.13, -11 + t * 22);
    else pos.set(-7 + t * 14, 1.13, -11.65);
    quat.setFromEuler(new pt(0, side === 2 ? Math.PI / 2 : 0, 0));
    bricks.setMatrixAt(i, mtx.compose(pos, quat, scl));
    col.set([`#8a5a44`, `#7d5142`, `#96644c`, `#6f4a3a`][i % 4]);
    bricks.setColorAt(i, col);
  }
  bricks.instanceMatrix.needsUpdate = !0;
  if (bricks.instanceColor) bricks.instanceColor.needsUpdate = !0;
  bricks.castShadow = !1;
  bricks.receiveShadow = !0;
  bricks.name = `chhad-instanced-bricks`;
  g.add(bricks);
  let acCount = qualityId === `low` ? 14 : qualityId === `medium` ? 26 : 40,
    acs = new ne(
      new it(0.7071, 0.7071, 1, 4).rotateY(Math.PI / 4).scale(0.8, 0.55, 0.35),
      new m({ color: `#cfd4d8`, roughness: 0.45, metalness: 0.35, envMapIntensity: 1.0 }),
      acCount,
    );
  for (let i = 0; i < acCount; i++) {
    let back = i % 3 !== 2;
    pos.set(
      back ? -17 + rnd() * 34 : (rnd() < 0.5 ? -1 : 1) * (13.5 + rnd() * 3),
      1.2 + rnd() * 4.2,
      back ? -16.2 - rnd() * 5 : -11 + rnd() * 20,
    );
    quat.setFromEuler(new pt(0, rnd() * 0.6 - 0.3, 0));
    let sc = 0.8 + rnd() * 0.7;
    acs.setMatrixAt(i, mtx.compose(pos, quat, scl.set(sc, sc, sc)));
  }
  scl.set(1, 1, 1);
  acs.instanceMatrix.needsUpdate = !0;
  acs.castShadow = acs.receiveShadow = !1;
  acs.name = `chhad-instanced-ac`;
  g.add(acs);
  // Planar-reflection sheen (fake, speed-safe): polished concrete
  // strips OUTSIDE the court lines reflect the bulb/string glow via
  // low roughness + env; elongated additive streaks under the lights.
  // Court itself stays dry matte — no wet look, no mirror pass.
  let sheenMat = new m({
      color: `#3a3f45`, roughness: 0.14, metalness: 0.55,
      envMapIntensity: 1.7, transparent: !0, opacity: 0.5,
    }),
    sheen = add(et([
      new ee(2.6, 20).rotateX(-Math.PI / 2).translate(-5.9, 0.032, 0),
      new ee(2.6, 20).rotateX(-Math.PI / 2).translate(5.9, 0.032, 0),
      new ee(11, 2.4).rotateX(-Math.PI / 2).translate(0, 0.032, -9.9),
    ]), sheenMat, !1);
  sheen.receiveShadow = !0;
  sheen.renderOrder = 1;
  sheen.name = `chhad-planar-sheen`;
  let streakTex = contactTexture(),
    streaks = add(et([
      new ee(0.85, 4.6).rotateX(-Math.PI / 2).translate(-4.35, 0.04, -3.4),
      new ee(0.7, 3.8).rotateX(-Math.PI / 2).translate(6.55, 0.04, -1.5),
      new ee(0.7, 3.4).rotateX(-Math.PI / 2).translate(-6.55, 0.04, -7.0),
      new ee(1.1, 2.6).rotateX(-Math.PI / 2).translate(5.6, 0.04, -8.6),
    ]), new tt({
      map: streakTex, color: `#ffb870`, transparent: !0, opacity: 0.16,
      blending: 2, depthWrite: !1, fog: !1,
      polygonOffset: !0, polygonOffsetFactor: -2,
    }), !1);
  streaks.receiveShadow = !1;
  streaks.renderOrder = 2;
  streaks.name = `glow_spill`;
  // Detailed models: antenna rods on skyline + stair-roof railing +
  // extra pots/crates by the parapet, merged into 2 draw calls.
  let rods = [];
  for (let i = 0; i < 12; i++) {
    let rx = -17 + rnd() * 34, rz = -17 - rnd() * 6, rh = 2.2 + rnd() * 2.4;
    rods.push(new it(0.016, 0.03, rh, 5).translate(rx, 4.6 + rh / 2, rz));
    rods.push(new it(0.012, 0.012, 1.1, 4).rotateZ(Math.PI / 2).translate(rx, 4.6 + rh - 0.35, rz));
    rods.push(new it(0.012, 0.012, 0.8, 4).rotateX(Math.PI / 2).translate(rx, 4.6 + rh - 0.7, rz));
  }
  for (let i = 0; i < 7; i++)
    rods.push(new it(0.025, 0.025, 0.85, 6).translate(3.35 + i * 0.55, 3.15, -8.15));
  rods.push(new it(0.025, 0.025, 3.6, 6).rotateZ(Math.PI / 2).translate(5.0, 3.58, -8.15));
  let rodMesh = add(et(rods), iron, !1);
  rodMesh.receiveShadow = !1;
  add(et([
    box(0.62, 0.62, 0.62, -6.95, 0.31, 7.6),
    box(0.52, 0.52, 0.52, -6.9, 0.88, 7.55),
    box(0.58, 0.58, 0.58, 6.95, 0.29, 8.3),
    new it(0.34, 0.26, 0.55, 10).translate(6.9, 0.27, -8.9),
    new it(0.3, 0.23, 0.48, 10).translate(-7.0, 0.24, -8.7),
  ]), new m({ color: `#7d6444`, roughness: 0.9 }));
  return g;
}
var hg = class {
  spec;
  assets;
  quality;
  group = new x();
  fire;
  lost;
  spark;
  glows = [];
  sway = [];
  people = [];
  base = null;
  rest = null;
  constructor(e, t, n) {
    ((this.spec = e),
      (this.assets = t),
      (this.quality = n),
      (this.fire = new b(...e.fire)),
      (this.lost = new b(...e.lost.at)),
      (this.spark = new b(...e.spark)));
  }
  load() {
    return (this.base ??= (this.spec.chhad
      ? Promise.resolve(null)
      : this.assets.optional(this.spec.model)
    ).then((e) => {
      let t = e?.scene;
      if (t) {
        // GPU instancing (court24): repeated trees/windows/bulbs in the
        // base scene collapse into InstancedMesh draw calls.
        mg(t);
        (this.group.add(t),
          t.updateMatrixWorld(!0),
          this.empty(`fire`, this.fire),
          this.empty(this.spec.lost.spot, this.lost),
          t.traverse((e) => {
            let t = e;
            if (!t.isMesh) return;
            (/^(city_(walls|alpha|prints)|ground)/.test(t.name) &&
              (t.castShadow = !1),
              _g(t, this.glows));
            let n = this.spec.tones?.[t.name];
            n && t.material.color.multiply(new y(n));
          }));
      }
      // Para Cricket: city lane — worn concrete overlay, no court lines
      // (the GLB ground_lane vertex colours carry the old white lines).
      if (this.spec === r_.city && !this.group.getObjectByName(`para_lane_ground`)) {
        let seed = 987654,
          rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
          tex = gh(768, 1280, (c) => {
            let W = 768, H = 1280;
            let base = c.createLinearGradient(0, 0, W, H);
            base.addColorStop(0, `#8d8578`);
            base.addColorStop(0.5, `#7e7668`);
            base.addColorStop(1, `#71685c`);
            c.fillStyle = base; c.fillRect(0, 0, W, H);
            for (let i = 0; i < 240; i++) {
              let x = rnd() * W, y = rnd() * H, r = 30 + rnd() * 170,
                g = c.createRadialGradient(x, y, 0, x, y, r),
                tone = [`62,58,50`, `104,96,84`, `84,78,66`, `96,88,72`][i % 4];
              g.addColorStop(0, `rgba(${tone},${0.22 + rnd() * 0.3})`);
              g.addColorStop(1, `rgba(${tone},0)`);
              c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
            }
            // dusty worn pitch strip down the middle, soft edges, no lines
            let px = W / 2, pw = 62, py0 = H * 0.16, py1 = H * 0.84;
            for (let i = 8; i >= 0; i--) {
              c.fillStyle = `rgba(178,150,104,0.08)`;
              c.fillRect(px - pw - i * 6, py0 - i * 5, (pw + i * 6) * 2, py1 - py0 + i * 10);
            }
            c.fillStyle = `rgba(186,158,110,0.4)`;
            c.fillRect(px - pw, py0, pw * 2, py1 - py0);
            // cracks + expansion joints worn faint
            c.strokeStyle = `rgba(40,36,30,0.4)`;
            for (let i = 0; i < 60; i++) {
              let x = rnd() * W, y = rnd() * H;
              c.lineWidth = 0.8 + rnd() * 1.4;
              c.beginPath(); c.moveTo(x, y);
              for (let k = 0; k < 5; k++) { x += (rnd() - 0.5) * 70; y += (rnd() - 0.5) * 70; c.lineTo(x, y); }
              c.stroke();
            }
            for (let i = 0; i < 13000; i++) {
              c.fillStyle = rnd() < 0.5 ? `rgba(210,200,182,${0.1 + rnd() * 0.28})` : `rgba(38,34,28,${0.1 + rnd() * 0.28})`;
              c.fillRect(rnd() * W, rnd() * H, 2, 2);
            }
            for (let i = 0; i < 130; i++) {
              let x = rnd() * W, y = rnd() * H, a = rnd() * 6.28;
              c.save(); c.translate(x, y); c.rotate(a);
              c.fillStyle = `rgba(48,42,34,${0.1 + rnd() * 0.15})`;
              c.beginPath(); c.ellipse(0, 0, 4.4, 9.6, 0, 0, 7); c.fill();
              c.restore();
            }
            c.globalCompositeOperation = `destination-out`;
            for (let i = 0; i < 300; i++) {
              let side = (rnd() * 4) | 0, t = rnd(), d = rnd() * 34, r = 18 + rnd() * 46,
                x = side === 0 ? d : side === 1 ? W - d : t * W,
                y = side === 2 ? d : side === 3 ? H - d : t * H,
                g = c.createRadialGradient(x, y, 0, x, y, r);
              g.addColorStop(0, `rgba(0,0,0,${0.55 + rnd() * 0.45})`);
              g.addColorStop(1, `rgba(0,0,0,0)`);
              c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
            }
            c.globalCompositeOperation = `source-over`;
          }),
          lane = new n(
            new ee(9.8, 17.6).rotateX(-Math.PI / 2).translate(0, 0.02, 0),
            new m({
              map: tex, bumpMap: tex, bumpScale: 0.45, roughness: 0.96,
              transparent: !0, depthWrite: !1,
              polygonOffset: !0, polygonOffsetFactor: -1,
            }),
          );
        lane.name = `para_lane_ground`;
        lane.receiveShadow = !0;
        lane.renderOrder = 1;
        this.group.add(lane);
      }
      this.group.add(fanProps(this.spec.fans));
      let detail = instancedDetail(this.spec.fans, this.quality.id);
      this.assets.prepare(detail);
      this.group.add(detail);
      if (this.spec.bali || this.spec.pukur || this.spec.chhad) {
        let p = this.spec.chhad
          ? chhadPlace(this.quality.id)
          : this.spec.pukur
            ? pukurPlace()
            : baliPlace();
        (this.group.add(p),
          this.assets.prepare(p),
          p.traverse((e) => {
            e.isMesh && _g(e, this.glows);
          }));
      }
    }));
  }
  loadRest() {
    return (this.rest ??= Promise.all([this.nature(), this.crowd()]).then(
      () => void 0,
    ));
  }
  async nature() {
    if (!this.spec.late) return;
    let e = await this.assets.optional(this.spec.late);
    e &&
      (mg(e.scene),
      this.group.add(e.scene),
      e.scene.traverse((e) => {
        let t = e;
        t.isMesh &&
          ((t.castShadow = !1),
          /leaf/.test(t.name) || /leaf/.test(t.parent?.name ?? ``)) &&
          t_(t, this.sway);
      }));
  }
  async crowd() {
    let { people: e, dog: t } = this.spec,
      n = Math.max(0, this.quality.kids - (this.spec.crowdTrim ?? 0)),
      r = e.filter((e) =>
        e.extra ? this.quality.id !== `low` : e.role !== `kid` || n-- > 0,
      );
    await Promise.all([
      ...r.map((e) => this.person(e)),
      this.assets.optional(`dog`).then((e) => {
        if (!e) return;
        let n = e.scene.clone();
        (n.position.set(...t.at), (n.rotation.y = t.yaw), this.group.add(n));
      }),
    ]);
  }
  async person(e) {
    let t = await this.assets.optional(e.model);
    if (!t) return;
    let n = lt(t.scene),
      r = new x(),
      i = this.empty(e.spot, new b(...e.at)),
      [a, o] = e.facing ?? [0, 0];
    (r.add(n), r.position.copy(i), r.scale.setScalar(e.scale ?? 1));
    let s = new ch(n);
    ((n.rotation.y = Math.atan2(a - i.x, o - i.z)), e.tint && e_(s, e.tint));
    let c = Math.abs(i.x) < 6 && i.z > -6 && this.quality.id !== `low`;
    let bidi = null;
    if ((s.meshes.forEach((e) => (e.castShadow = c)), e.holds)) {
      let t = await this.assets.optional(e.holds);
      // elder: tea glass in the left hand, bidi in the right
      t && s.bone(e.bidi ? `grip_l` : `grip_r`).add(t.scene.clone());
    }
    if (e.bidi) {
      bidi = bidiProp();
      s.bone(`grip_r`).add(bidi);
    }
    (this.group.add(r),
      this.people.push({
        spec: e,
        rig: s,
        anim: Object.assign(new gm(s, e.seat), { idle: e.idle }),
        group: r,
        busy: 0,
        cheer: 0,
        bidi,
      }));
  }
  empty(e, t) {
    let n = e ? this.group.getObjectByName(e) : void 0;
    return n ? this.group.worldToLocal(n.getWorldPosition(t)) : t;
  }
  find(e) {
    return this.people.find((t) => t.spec.role === e);
  }
  talk(e, t) {
    let n = this.find(e);
    n && (n.busy = Math.max(n.busy, t));
  }
  cheer() {
    for (let e of this.people)
      e.spec.role === `kid` && Math.random() < 0.9 && (e.cheer = E(1.2, 2.2));
  }
  headOf(e, t) {
    let n =
      e === `kids`
        ? this.people.filter((e) => e.spec.role === `kid`)[1]
        : this.find(e);
    return n
      ? n.rig
          .bone(`head`)
          .getWorldPosition(t)
          .setY(t.y + 0.34)
      : null;
  }
  handOf(e, t) {
    return this.find(e)?.rig.bone(`hand_r`).getWorldPosition(t) ?? null;
  }
  update(e, t, n) {
    this.time0 = t;
    for (let e of this.sway) e.value = t;
    let r = { vx: 0, vz: 0, look: n };
    for (let t of this.people) {
      let { spec: n, anim: i } = t;
      if (n.role === `kid`) {
        (t.cheer > 0 && ((t.cheer -= e), i.cheer(0.1)),
          (i.mood = t.cheer > 0 ? 1 : 0.25),
          i.update(e, {
            ...r,
            lift:
              t.cheer > 0
                ? Math.abs(Math.sin(t.cheer * 9)) * (n.seat ? 0.05 : 0.16)
                : 0,
          }));
        continue;
      }
      t.busy = Math.max(0, t.busy - e);
      let a = t.busy > 0;
      ((i.idle = a ? (n.talks ?? n.idle) : n.idle),
        (i.talk = +!!a),
        i.update(e, a && n.talks === `call` ? { ...r, look: null } : r));
      if (t.bidi) {
        // same phase as the `sip` hand-to-mouth raise: ember flares
        // on the puff, settles to a dull glow between puffs
        let puff = en(C(Math.sin(i.time * 0.55) * 2.4 - 0.9, 0, 1)),
          u = t.bidi.userData;
        u.emberMat.emissiveIntensity = 1.4 + puff * 3.2;
        u.glowMat.opacity = 0.45 + puff * 0.5;
        u.glow.scale.setScalar(0.075 + puff * 0.055);
        u.smoke.forEach((s, k) => {
          let p = (this.time0 * 0.13 + k / 5) % 1;
          s.position.set(
            Math.sin(p * 11 + k * 2.1) * 0.04 * p,
            0.1 + p * 0.32,
            Math.cos(p * 7 + k) * 0.012 * p,
          );
          s.scale.setScalar(0.028 + p * 0.11);
          s.material.opacity =
            0.3 * (1 - p) * Math.min(1, p * 6) * (0.55 + puff * 0.45);
        });
      }
    }
  }
  light(e) {
    for (let t of this.glows) gg(t, e[t.feed]);
  }
  release() {
    this.group.traverse((e) => {
      let t = e;
      if (t.isMesh) {
        (t.geometry.dispose(), t.skeleton?.dispose());
        for (let e of [t.material].flat())
          for (let t of [e.map, e.normalMap, e.roughnessMap, e.emissiveMap])
            t?.dispose();
      }
    });
  }
};
function gg(e, t) {
  (e.mat.color.copy(e.color).multiplyScalar(w(0.06, 1, t)),
    `emissiveIntensity` in e.mat && (e.mat.emissiveIntensity = e.emissive * t));
}
function _g(e, t) {
  let n = /^glow_/.test(e.name)
    ? e.name
    : /^glow_/.test(e.parent?.name ?? ``)
      ? e.parent.name
      : ``;
  if (!n) return;
  e.castShadow = e.receiveShadow = !1;
  let r = e.material,
    i;
  (n === `glow_spill`
    ? ((i = new tt({
        map: r.map,
        vertexColors: !0,
        transparent: !0,
        blending: 2,
        depthWrite: !1,
        fog: !1,
        side: 2,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      })).color
        .set(`#ffffff`)
        .multiplyScalar(0.55),
      (e.renderOrder = 2))
    : (i = r.clone()),
    (e.material = i),
    t.push({
      mat: i,
      color: i.color.clone(),
      emissive: `emissiveIntensity` in i ? i.emissiveIntensity * 1.25 : 0,
      feed:
        n === `glow_gen` ? `generator` : n === `glow_ips` ? `battery` : `mains`,
    }));
}
function e_(e, t) {
  for (let n of e.meshes) {
    let e = n.material.clone();
    (e.color.multiply(new y(t)), (n.material = e));
  }
}
function t_(e, t) {
  let n = e.material;
  if (n.userData.sway) return;
  n.userData.sway = !0;
  let r = { value: 0 };
  t.push(r);
  let i = n.onBeforeCompile,
    a = e.geometry.attributes._sway
      ? `_sway`
      : e.geometry.attributes.color_1
        ? `color_1`
        : null,
    o = n.customProgramCacheKey.bind(n);
  ((n.onBeforeCompile = (e, t) => {
    (i.call(n, e, t), (e.uniforms.uSway = r));
    let o =
      a === `_sway`
        ? `_sway`
        : a
          ? `color_1.r`
          : `clamp((position.y - 1.0) * 0.12, 0.0, 1.0)`;
    e.vertexShader = e.vertexShader
      .replace(
        `#include <common>`,
        `#include <common>
uniform float uSway;${
          a === `_sway`
            ? `
attribute float _sway;`
            : a
              ? `
attribute vec4 color_1;`
              : ``
        }`,
      )
      .replace(
        `#include <begin_vertex>`,
        `#include <begin_vertex>
{ float a = ${o}; transformed.x += sin(uSway * 1.1 + position.z * 0.7 + position.y * 0.3) * 0.12 * a; transformed.z += cos(uSway * 0.9 + position.x * 0.6) * 0.08 * a; }`,
      );
  }),
    (n.customProgramCacheKey = () => `${o()}|sway:${a}`),
    (n.needsUpdate = !0));
}
var Y = (e, t, n, r) => ({
    role: `kid`,
    model: e,
    at: [t, 0, n],
    idle: e === `kid_c` ? `stand` : `wrapped`,
    scale: r,
  }),
  fan_ = (model, x, z, scale, idle, seat, tint, y = 0) => ({
    role: `kid`,
    model,
    at: [x, y, z],
    facing: [0, z * 0.35],
    idle,
    seat,
    scale,
    tint,
  }),
  // each place: different models, outfit tints, heights, poses, spots
  // Sample v5: 9 spectators at high (7 fans + watcher + ammu; city 10 with
  // aunty/uncle), 7 medium, 5 low. Sides slightly close but |x|>=4.0, well
  // outside court x=+-3.05 and player movement; back row at chacha distance
  // (z~-9, pukur: ghat). Order is balanced so low quality still spreads out.
  fansVillage = [
    fan_(`kid_a`, -4.05, -1.15, 1.02, `sit`, 0.42, `#e8b0a0`),
    fan_(`kid_c`, 4.05, -0.55, 1.06, `sit`, 0.14, `#f0d090`),
    fan_(`kid_b`, -1.55, -9.05, 0.94, `sit`, 0.14, `#a8d8d0`),
    fan_(`kid_b`, -4.05, 0.35, 0.9, `sit`, 0.42, `#d0b8e8`),
    fan_(`kid_a`, 4.05, 0.85, 0.86, `sit`, 0.14, `#b8e0a8`),
    fan_(`kid_c`, 1.35, -9.35, 1.08, `wrapped`, null, `#a8c8f0`),
    fan_(`kid_a`, 4.55, -2.15, 0.97, `stand`, null, `#f0c8a8`),
  ],
  fansBali = [
    fan_(`kid_c`, -4.25, -1.05, 0.95, `sit`, 0.4, `#f0c8a8`),
    fan_(`kid_b`, 4.15, -1.05, 0.88, `sit`, 0.38, `#e8a8b8`),
    fan_(`kid_a`, -1.35, -9.15, 1.0, `sit`, 0.36, `#90d8e8`),
    fan_(`kid_a`, -4.4, 1.05, 1.1, `sit`, 0.34, `#f0e0a0`),
    fan_(`kid_c`, 4.35, 0.9, 1.04, `sit`, 0.38, `#c8e8a0`),
    fan_(`kid_b`, 1.55, -9.45, 1.12, `wrapped`, null, `#a8b8f0`),
    fan_(`kid_c`, -4.85, -2.8, 0.92, `stand`, null, `#e8d8b0`),
  ],
  fansPukur = [
    fan_(`kid_c`, 4.15, -0.65, 1.09, `sit`, 0.38, `#90c8e8`),
    fan_(`kid_a`, -4.15, -2.55, 1.05, `wrapped`, null, `#b8c8f0`),
    fan_(`kid_b`, -5.55, 5.15, 0.98, `sit`, 0.3, `#a8d8c8`, 0.16),
    fan_(`kid_b`, 4.1, 1.15, 0.93, `sit`, 0.14, `#d8e8b0`),
    fan_(`kid_c`, 4.7, -2.75, 0.9, `stand`, null, `#f0d8a8`),
    fan_(`kid_a`, -6.05, 7.55, 0.87, `sit`, 0.24, `#e8c8d8`, 0.08),
    fan_(`kid_b`, -5.3, 6.4, 1.03, `sit`, 0.26, `#c8d8f0`, 0.12),
  ],
  fansCity = [
    fan_(`kid_b`, -4.15, -0.75, 1.0, `sit`, 0.62, `#a8b8d8`),
    fan_(`kid_c`, 4.2, 0.65, 0.91, `sit`, 0.62, `#e8b8a8`),
    fan_(`kid_a`, -1.45, -8.9, 1.07, `stand`, null, `#98d8b8`),
    fan_(`kid_b`, -4.65, 1.55, 0.89, `wrapped`, null, `#d8a8e8`),
    fan_(`kid_a`, 4.7, -1.85, 0.96, `stand`, null, `#a8d0f0`),
    fan_(`kid_c`, 1.7, -9.2, 1.13, `sit`, 0.45, `#f0d098`),
    fan_(`kid_b`, 4.85, 2.45, 0.94, `wrapped`, null, `#c8e0c0`),
  ],
  fansChhad = [
    fan_(`kid_a`, 4.35, -0.9, 1.04, `sit`, 0.45, `#e8b0a0`),
    fan_(`kid_c`, -4.35, -1.5, 0.96, `sit`, 0.45, `#a8d8d0`),
    fan_(`kid_b`, -1.5, -9.2, 1.0, `sit`, 0.45, `#f0d090`),
    fan_(`kid_b`, 4.35, -2.2, 0.9, `sit`, 0.45, `#b8e0a8`),
    fan_(`kid_a`, -4.35, 0.2, 1.1, `sit`, 0.45, `#d0b8e8`),
    fan_(`kid_c`, 1.5, -9.35, 1.08, `wrapped`, null, `#a8c8f0`),
    fan_(`kid_b`, 4.35, 0.4, 0.94, `sit`, 0.45, `#f0c8a8`),
  ],
  r_ = {
    village: {
      fans: `village`,
      model: `yard`,
      late: `nature`,
      floor: !1,
      fire: [-2.7, 0, -9.3],
      lost: { spot: `roof_pt`, at: [4.6, 3.1, -11], spread: 1.2 },
      spark: [-5.3, 5.6, -11.4],
      generator: null,
      dog: { at: [-1.9, 0, -8.5], yaw: 0.7 },
      people: [
        {
          role: `watcher`,
          model: `chacha`,
          at: [-3.75, 0, -9.35],
          facing: [-2, -5],
          idle: `sip`,
          talks: `sit`,
          seat: 0.37,
          holds: `tea_glass`,
          bidi: !0,
        },
        {
          role: `ammu`,
          model: `ammu`,
          spot: `door_ammu`,
          at: [5.45, 0, -10.55],
          facing: [1.5, 0],
          idle: `hips`,
          talks: `call`,
        },
        ...fansVillage,
      ],
    },
    bali: {
      fans: `bali`,
      model: `yard`,
      late: `nature`,
      floor: !0,
      bali: !0,
      fire: [-2.7, 0, -9.3],
      lost: { spot: `roof_pt`, at: [4.6, 3.1, -11], spread: 1.2 },
      spark: [-5.3, 5.6, -11.4],
      generator: null,
      dog: { at: [-1.9, 0, -8.5], yaw: 0.7 },
      people: [
        {
          role: `watcher`,
          model: `chacha`,
          at: [-3.75, 0, -9.35],
          facing: [-2, -5],
          idle: `sip`,
          talks: `sit`,
          seat: 0.37,
          holds: `tea_glass`,
          bidi: !0,
          tint: `#e8d0a8`,
        },
        {
          role: `ammu`,
          model: `ammu`,
          spot: `door_ammu`,
          at: [5.45, 0, -10.55],
          facing: [1.5, 0],
          idle: `hips`,
          talks: `call`,
          tint: `#f0c8b8`,
        },
        ...fansBali,
      ],
    },
    pukur: {
      fans: `pukur`,
      model: `yard`,
      late: `nature`,
      floor: !0,
      pukur: !0,
      fire: [-4.6, 0, -8.8],
      lost: { spot: `roof_pt`, at: [4.6, 3.1, -11], spread: 1.2 },
      spark: [-8, 6, -14],
      generator: null,
      dog: { at: [4.8, 0, -8], yaw: -0.6 },
      people: [
        {
          role: `watcher`,
          model: `chacha`,
          at: [-5.9, 0.18, 4.6],
          facing: [0, 0],
          idle: `sip`,
          talks: `sit`,
          seat: 0.37,
          holds: `tea_glass`,
          bidi: !0,
        },
        {
          role: `ammu`,
          model: `ammu`,
          spot: `door_ammu`,
          at: [5.45, 0, -10.55],
          facing: [1.5, 0],
          idle: `hips`,
          talks: `call`,
        },
        ...fansPukur,
      ],
    },
    city: {
      fans: `city`,
      crowdTrim: 1,
      model: `city`,
      late: null,
      floor: !0,
      tones: {
        ground_city: `#aab0ba`,
        ground_lane: `#a4aab4`,
        city_walls: `#a39d9b`,
        city_props: `#cfc8c2`,
        city_alpha: `#b9b3b0`,
      },
      fire: [-2.7, 0.26, -9.3],
      lost: { spot: ``, at: [4.7, 3.3, -10.6], spread: 0.3 },
      spark: [0.1, 5.2, -10.5],
      generator: 2.4,
      dog: { at: [-1.7, 0, -8.7], yaw: 0.9 },
      people: [
        {
          role: `watcher`,
          model: `city_guard`,
          at: [-3.75, 0, -9.35],
          facing: [-1.8, -5],
          idle: `warm`,
          talks: `sit`,
          seat: 0.38,
        },
        {
          role: `ammu`,
          model: `ammu`,
          spot: `ammu`,
          at: [-1.4, 3.05, -10.8],
          facing: [0, 0],
          idle: `hips`,
          talks: `call`,
        },
        {
          role: `aunty`,
          model: `ammu`,
          at: [5.45, 3.05, -10.77],
          facing: [2, 0],
          idle: `stand`,
          talks: `call`,
          tint: `#b9d8c0`,
        },
        {
          role: `uncle`,
          model: `chacha`,
          at: [-4.85, 3.05, -10.77],
          facing: [-1, 0],
          idle: `hips`,
          talks: `call`,
          bidi: !0,
        },
        ...fansCity,
      ],
    },
    chhad: {
      fans: `chhad`,
      model: null,
      late: null,
      floor: !0,
      chhad: !0,
      fire: [3.35, 0.5, -7.95],
      lost: { spot: ``, at: [5.0, 2.85, -9.7], spread: 0.8 },
      spark: [6.25, 4.3, -10.45],
      generator: null,
      dog: { at: [-5.7, 0, 6.9], yaw: 0.6 },
      people: [
        {
          role: `watcher`,
          model: `chacha`,
          at: [-4.35, 0, -4.8],
          facing: [0, -2],
          idle: `sip`,
          talks: `sit`,
          seat: 0.45,
          holds: `tea_glass`,
          bidi: !0,
          tint: `#d8e8f0`,
        },
        {
          role: `ammu`,
          model: `ammu`,
          at: [4.25, 0, -7.55],
          facing: [0, 0],
          idle: `hips`,
          talks: `call`,
          tint: `#f0d8c8`,
        },
        ...fansChhad,
      ],
    },
  },
  i_ = 4.6,
  a_ = 24,
  o_ = new b(0, 1, 0),
  s_ = class extends x {
    m;
    at = new b();
    visibleNow = !1;
    body = ng();
    trail;
    pts = new Float32Array(a_ * 6);
    hist = Array.from({ length: a_ }, () => new b());
    filled = 0;
    flight = null;
    offset = new b();
    blend = 0;
    a = [0, 0, 0];
    b = [0, 0, 0];
    dir = new b();
    q = new v();
    trailLen = 18;
    ghosts = [];
    constructor(e, quality) {
      (super(), (this.m = e), this.body.scale.setScalar(i_));
      this.trailLen = quality?.trail ?? 18;
      let t = new rt(),
        r = new Float32Array(a_ * 6),
        i = [];
      for (let e = 0; e < a_; e++) {
        let t = (1 - e / (a_ - 1)) ** 1.6;
        (r.fill(t, e * 6, e * 6 + 6),
          e < a_ - 1 &&
            i.push(
              e * 2,
              e * 2 + 1,
              e * 2 + 2,
              e * 2 + 1,
              e * 2 + 3,
              e * 2 + 2,
            ));
      }
      (t.setAttribute(`position`, new fe(this.pts, 3)),
        t.setAttribute(`color`, new fe(r, 3)),
        t.setIndex(i),
        (this.trail = new n(
          t,
          new tt({
            vertexColors: !0,
            transparent: !0,
            blending: 2,
            depthWrite: !1,
            side: 2,
            fog: !1,
          }),
        )),
        (this.trail.frustumCulled = !1),
        this.add(this.body, this.trail));
      // Motion blur (court27): translucent ghost balls trailing a
      // fast shot only — no full-screen post pass, so no ghosting of
      // the whole scene and no phone-speed cost beyond 0/2/3 draws.
      for (let gi = 0; gi < (quality?.motionGhosts ?? 0); gi++) {
        let ghost = this.body.clone();
        ghost.traverse((o) => {
          if (o.isMesh)
            o.material = new tt({
              color: `#ffd9a8`,
              transparent: !0,
              opacity: 0.16 - gi * 0.045,
              blending: 2,
              depthWrite: !1,
              fog: !1,
            });
        });
        ghost.visible = !1;
        ghost.renderOrder = 4;
        this.ghosts.push(ghost);
        this.add(ghost);
      }
    }
    update(e_dt) {
      let { m: t } = this,
        n = t.flight,
        e = e_dt;
      if (
        (n !== this.flight &&
          (n && this.flight
            ? (this.offset
                .copy(this.body.position)
                .sub(this.dir.set(...n.from)),
              (this.blend = +(this.offset.length() < 6)))
            : (this.blend = 0),
          n || (this.filled = 0),
          (this.flight = n)),
        n)
      ) {
        (V(n, n.t, this.a),
          V(n, n.t - 0.02, this.b),
          (this.blend = Math.max(0, this.blend - e * 9)),
          this.body.position
            .set(...this.a)
            .addScaledVector(this.offset, this.blend ** 2),
          this.dir.set(
            this.b[0] - this.a[0],
            this.b[1] - this.a[1],
            this.b[2] - this.a[2],
          ),
          // Orientation: tape ball spin. Frame-rate independent
          // slerp — a visible flip just after the hit, then stiff tracking
          // with a slight lag over the apex, like a tape ball spinning.
          this.dir.lengthSq() > 1e-6 &&
            this.body.quaternion.slerp(
              this.q.setFromUnitVectors(o_, this.dir.normalize()),
              1 - Math.exp(-e * (n.t < 0.12 ? 16 : 34)),
            ),
          // Spin around its own axis, faster on fast shots (dir length
          // before normalising was speed * 0.02, recovered via position
          // delta history is overkill — use flight kind + height instead).
          this.body.rotateY(
            e * (n.kind === `slog` ? 24 : n.kind === `clear` ? 15 : 10),
          ),
          // Small decaying wobble right after the hit.
          n.t < 0.6 &&
            (this.body.rotateX(
              Math.sin(n.t * 46) * 0.05 * Math.exp(-n.t * 5),
            ),
            this.body.rotateZ(
              Math.cos(n.t * 39) * 0.035 * Math.exp(-n.t * 5),
            )));
        let t = this.hist.pop();
        (t.copy(this.body.position),
          this.hist.unshift(t),
          (this.filled =
            n.t > n.path.duration
              ? Math.max(0, this.filled - 2)
              : Math.min(this.trailLen, this.filled + 1)));
      } else if (t.phase === `bowl`) {
        let e = t.player(t.bowler);
        if (e) {
          // In the hand while gathering; rides the windmill up and
          // leaves from overhead at release (bowlPending ~0.38s).
          this.bowlT = t.bowlPending ? (this.bowlT || 0) + e_dt : 0;
          let p = Math.min(1, this.bowlT / 0.38),
            s = p * p * (3 - 2 * p),
            g = t.inHand(e),
            r = t.inHand(e, !0);
          this.body.position.set(
            g[0] + (r[0] - g[0]) * s,
            g[1] + (r[1] - g[1]) * s,
            g[2] + (r[2] - g[2]) * s + Math.sin(p * Math.PI) * 0.22 * B(e.team),
          );
          this.body.quaternion.identity();
        }
      }
      ((this.visibleNow = t.running && (!!n || t.phase === `bowl`)),
        (this.body.visible = this.visibleNow),
        this.at.copy(this.body.position));
      let r = n?.kind === `slog`,
        i = r ? 0.11 : 0.05;
      if (
        ((this.trail.visible = this.filled > 2),
        this.trail.material.color.set(r ? `#ff7a2a` : `#8fa6b0`),
        this.trail.visible)
      ) {
        for (let e = 0; e < a_; e++) {
          let t = this.hist[Math.min(e, this.filled - 1)],
            n = e < this.trailLen ? i * (1 - e / this.trailLen) : 0;
          this.pts.set([t.x - n, t.y, t.z, t.x + n, t.y + n * 0.6, t.z], e * 6);
        }
        this.trail.geometry.attributes.position.needsUpdate = !0;
      }
      // ghosts sit on recent history points, only while fast
      let fast = n && (n.kind === `slog` || n.kind === `clear` || n.kind === `drive`);
      this.ghosts.forEach((ghost, gi) => {
        let h = this.hist[Math.min(2 + gi * 2, Math.max(this.filled - 1, 0))];
        ghost.visible = !!(fast && this.visibleNow && this.filled > 3 + gi * 2);
        if (ghost.visible) {
          ghost.position.copy(h);
          ghost.quaternion.copy(this.body.quaternion);
          ghost.scale.copy(this.body.scale);
        }
      });
    }
    leave() {
      return this.body.clone();
    }
  },
  c_ = new b(),
  l_ = class {
    match;
    renderer;
    scene = new re();
    assets = new ad();
    quality = pg();
    rig;
    ball;
    players = new Map();
    atmosphere;
    yard = new x();
    onStep = () => void 0;
    onSandal = () => void 0;
    onGenerator = () => void 0;
    marks;
    lamps = [];
    glows = [];
    key = new d(`#ffcf94`, 170, 26, 1.1, 0.75, 2);
    hemi = new te(`#7d97ad`, `#33271a`, 0.72);
    moon = new ge(`#a5c4e2`, 0.55);
    fill = new ge(`#9db8d8`, 0.85);
    power = 1;
    dark = !1;
    flicker = 0;
    time = 0;
    ratio;
    slow = 0;
    frames = 0;
    net = null;
    scenes = new Map();
    scenery = null;
    wanted = null;
    placing = Promise.resolve();
    clay = [];
    generator = 0;
    darkFor = 0;
    sandal = rg();
    flying = null;
    fielders = [];
    fielderGroup = new x();
    fielderMats = null;
    cheerTimer = 0;
    stuck = [];
    breath = 1;
    tmp = new b();
    tmp2 = new b();
    constructor(e, t) {
      this.match = t;
      let n = (this.renderer = new ue({
        canvas: e,
        antialias: !0,
        powerPreference: `high-performance`,
      }));
      ((this.ratio = Math.min(devicePixelRatio || 1, this.quality.pixelRatio)),
        n.setPixelRatio(this.ratio),
        (n.toneMapping = 4),
        (n.toneMappingExposure = 1.18),
        (n.shadowMap.enabled = !0),
        (n.shadowMap.type = this.quality.shadowType),
        (this.rig = new rm(t)),
        (this.ball = new s_(t, this.quality)),
        (this.marks = new am(t)),
        (this.atmosphere = new nm({
          scene: this.scene,
          renderer: n,
          quality: this.quality.id,
        })),
        (this.assets.prepare = (e) => this.atmosphere.applyFog(e)),
        this.scene.add(this.yard, this.ball, this.marks, this.sandal, this.fielderGroup),
        this.makeEnvironment(),
        this.yard.add(this.atmosphere.group),
        (this.sandal.visible = !1),
        this.lights(),
        this.atmosphere.applyFog(this.ball),
        (t.roofPoint = () => this.lostAt()),
        this.resize(),
        addEventListener(`resize`, () => this.resize()));
    }
    makeEnvironment() {
      // PBR environment (court24): one tiny painted equirect night sky
      // with warm bulb blobs gives metals/gloss something to reflect.
      // One-time cost, intensity quality-scaled, no downloads.
      let tex = gh(256, 128, (c) => {
        let grad = c.createLinearGradient(0, 0, 0, 128);
        grad.addColorStop(0, `#0a1624`);
        grad.addColorStop(0.52, `#2b4557`);
        grad.addColorStop(0.62, `#5a4630`);
        grad.addColorStop(1, `#14100b`);
        c.fillStyle = grad;
        c.fillRect(0, 0, 256, 128);
        for (let [x, y, r] of [[40, 74, 26], [128, 70, 34], [216, 74, 26], [84, 78, 16], [172, 78, 16]]) {
          let g = c.createRadialGradient(x, y, 1, x, y, r);
          g.addColorStop(0, `rgba(255,196,120,0.95)`);
          g.addColorStop(0.25, `rgba(255,160,80,0.45)`);
          g.addColorStop(1, `rgba(255,140,60,0)`);
          c.fillStyle = g;
          c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
        }
        let moon = c.createRadialGradient(196, 26, 1, 196, 26, 14);
        moon.addColorStop(0, `rgba(200,220,240,0.8)`);
        moon.addColorStop(1, `rgba(200,220,240,0)`);
        c.fillStyle = moon;
        c.beginPath(); c.arc(196, 26, 14, 0, 7); c.fill();
      });
      tex.mapping = 303; // EquirectangularReflectionMapping
      this.scene.environment = tex;
      this.scene.environmentIntensity = this.quality.env;
    }
    lostAt() {
      let e = this.scenery,
        t = e?.spec.lost.spread ?? 1.2;
      return (
        e ? c_.copy(e.lost) : c_.set(4.6, 3.1, -11),
        this.yard.localToWorld(c_.add(this.tmp2.set(E(-t, t), 0, 0))).toArray()
      );
    }
    lights() {
      let e = this.key;
      (e.position.set(-3.4, 7.6, 1.4),
        e.target.position.set(0.3, 0, -0.2),
        (e.castShadow = !0),
        e.shadow.mapSize.setScalar(this.quality.shadowMap),
        (e.shadow.camera.near = 1.5),
        (e.shadow.camera.far = 18),
        (e.shadow.bias = -0.0012),
        (e.shadow.normalBias = 0.02),
        (e.shadow.radius = 2),
        this.scene.add(e, e.target),
        this.lamps.push({ light: e, full: 320 }));
      let t = [
          [4.2, 4.3, -4, 34],
          [-4.2, 4.3, -5, 26],
          [4.2, 4.3, 4, 30],
          [-4.2, 4.3, 5, 26],
        ],
        n = this.quality.lamps;
      for (let [e, r, i, a] of t.slice(0, n)) {
        let t = new s(`#ffb870`, 0, 18, 2);
        (t.position.set(e, r, i),
          this.scene.add(t),
          this.lamps.push({ light: t, full: a * 1.6 * (1 + (4 - n) * 0.3) }));
      }
      (this.moon.position.set(-8, 14, -10),
        this.yard.add(this.moon),
        this.fill.position.set(2.5, 5.5, 11),
        this.yard.add(this.fill, this.fill.target),
        this.lamps.push({ light: this.fill, full: 1.5 }),
        this.scene.add(this.hemi));
    }
    async loadEssential(e) {
      // Court first, alone: nothing else competes for bandwidth.
      // If it still fails, a procedural fallback court opens the menu
      // instead of the fatal "no internet" screen (court verdict P0).
      try {
        let t = await this.assets.load(`court`);
        t?.scene && this.placeCourt(t.scene);
      } catch (err) {
        console.warn(`court load failed, fallback court`, err);
        this.courtError = err;
        this.placeFallbackCourt();
      }
      // Place + outfits load after, in background; menu does not wait.
      this.setPlace(e).catch((err) =>
        console.warn(`place load deferred`, err),
      );
      L[e].outfits.forEach((o) =>
        this.assets
          .load(o.model)
          .catch((err) => console.warn(`outfit load deferred`, o.model, err)),
      );
    }
    placeFallbackCourt() {
      if (this.fallbackCourt) return;
      let g = new x(),
        ground = new n(
          new ee(16, 26).rotateX(-Math.PI / 2),
          new m({ color: `#4a4232`, roughness: 1 }),
        );
      ground.name = `ground_fallback`;
      ground.receiveShadow = !0;
      g.add(ground);
      this.fallbackCourt = g;
      this.placeCourt(g);
    }
    setPlace(e) {
      return (
        this.wanted === e ||
          ((this.wanted = e),
          (this.placing = (async () => {
            let t = this.scenes.get(e);
            if (
              (t ||
                this.scenes.set(
                  e,
                  (t = new hg(r_[e], this.assets, this.quality)),
                ),
              await Promise.all([
                t.load(),
                ...L[e].outfits.map((e) => this.assets.load(e.model)),
              ]),
              this.wanted !== e || this.scenery === t)
            )
              return;
            let n = this.scenery;
            (n?.group.removeFromParent(),
              n?.release(),
              this.stuck.splice(0).forEach((e) => e.removeFromParent()),
              (this.scenery = t),
              this.yard.add(t.group),
              this.yard.updateMatrixWorld(!0),
              this.atmosphere.setFire(t.fire),
              this.floor(),
              t.loadRest().then(() => {
                this.scenery === t &&
                  this.renderer.compile(this.scene, this.rig.camera);
              }));
          })()),
          this.placing.catch(() => {
            this.wanted === e && (this.wanted = null);
          })),
        this.placing
      );
    }
    floor() {
      for (let e of this.clay) e.visible = !this.scenery?.spec.floor;
    }
    placeCourt(e) {
      this.scene.add(e);
      let t = [];
      (e.updateMatrixWorld(!0),
        e.traverse((e) => {
          let n = e;
          // Para Cricket: no net mesh
          if (n.name === `net` || n.parent?.name === `net`) n.visible = !1;
          // Para Cricket: court lines are vertex colours on ground_court
          if (n.isMesh && n.name === `ground_court` && n.material) {
            n.material = n.material.clone();
            n.material.vertexColors = !1;
            n.material.map = null;
            n.material.color?.set?.(`#4e3f2c`);
            n.material.needsUpdate = !0;
          }
          // Para Cricket: cut net posts + net top cord out of the
          // merged posts mesh (bulb poles/wires stay)
          if (n.isMesh && n.name === `posts` && n.geometry?.index) {
            let pos = n.geometry.attributes.position,
              idx = n.geometry.index.array,
              wp = new b(),
              keep = [];
            for (let i = 0; i + 2 < idx.length; i += 3) {
              let drop = !0;
              for (let k = 0; k < 3; k++) {
                let vi = idx[i + k],
                  vx = pos.getX(vi), vy = pos.getY(vi), vz = pos.getZ(vi);
                if (Math.abs(vx) > 2 || Math.abs(vy) > 2 || Math.abs(vz) > 2) {
                  vx /= 32767; vy /= 32767; vz /= 32767;
                }
                wp.set(vx, vy, vz).applyMatrix4(n.matrixWorld);
                let netPost = Math.abs(wp.z) < 0.3 && Math.abs(wp.x) > 3.05 && Math.abs(wp.x) < 3.95 && wp.y < 2.15,
                  netCord = Math.abs(wp.z) < 0.18 && Math.abs(wp.x) < 3.7 && wp.y > 1.15 && wp.y < 1.85;
                if (!netPost && !netCord) { drop = !1; break; }
              }
              if (!drop) keep.push(idx[i], idx[i + 1], idx[i + 2]);
            }
            n.geometry = n.geometry.clone();
            n.geometry.setIndex(keep);
            if (n.material) { n.material = n.material.clone(); n.material.color?.set?.(`#343a40`); n.material.roughness = 0.45; n.material.metalness = 0.65; }
          }
          (/^bulb_\d/.test(e.name) && t.push(e.getWorldPosition(new b())),
            n.isMesh &&
              ((/^ground/.test(n.name) ||
                /^ground/.test(n.parent?.name ?? ``)) &&
                ((n.castShadow = !1), this.clay.push(n)),
              _g(n, this.glows)));
        }),
        this.atmosphere.setBulbs(t),
        this.floor());
      // Para Cricket: natural packed-earth ground (no court lines).
      // Canvas texture: worn pitch strip, blotches, pebbles, foot scuffs,
      // grass creeping in at the edges, alpha-faded rim blending into field.
      if (!e.getObjectByName(`para_ground`)) {
        let seed = 1234567,
          rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
          tex = gh(1024, 1536, (c) => {
            let W = 1024, H = 1536;
            let base = c.createLinearGradient(0, 0, W, H);
            base.addColorStop(0, `#93764e`);
            base.addColorStop(0.5, `#84683f`);
            base.addColorStop(1, `#755a36`);
            c.fillStyle = base;
            c.fillRect(0, 0, W, H);
            // large soft earth blotches
            for (let i = 0; i < 260; i++) {
              let x = rnd() * W, y = rnd() * H, r = 40 + rnd() * 190,
                g = c.createRadialGradient(x, y, 0, x, y, r),
                tone = [`107,86,54`, `133,108,70`, `92,76,48`, `96,96,58`, `122,96,60`][i % 5];
              g.addColorStop(0, `rgba(${tone},${0.3 + rnd() * 0.32})`);
              g.addColorStop(1, `rgba(${tone},0)`);
              c.fillStyle = g;
              c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
            }
            // worn lighter pitch strip between the stumps, soft edges, no lines
            let px = W / 2, pw = 74, py0 = H * 0.17, py1 = H * 0.83;
            for (let i = 9; i >= 0; i--) {
              c.fillStyle = `rgba(196,160,104,${0.09})`;
              c.fillRect(px - pw - i * 7, py0 - i * 5, (pw + i * 7) * 2, py1 - py0 + i * 10);
            }
            c.fillStyle = `rgba(205,170,112,0.52)`;
            c.fillRect(px - pw, py0, pw * 2, py1 - py0);
            // scuffed crease areas at both ends (worn dust, not painted lines)
            for (let ey of [py0 + 26, py1 - 26])
              for (let i = 0; i < 90; i++) {
                let x = px + (rnd() - 0.5) * pw * 2.5, y = ey + (rnd() - 0.5) * 92;
                c.fillStyle = rnd() < 0.5 ? `rgba(196,164,110,0.35)` : `rgba(88,68,42,0.3)`;
                c.beginPath(); c.ellipse(x, y, 3 + rnd() * 13, 1.6 + rnd() * 4, rnd() * 3, 0, 7); c.fill();
              }
            // footprints wandering over the outfield
            for (let i = 0; i < 150; i++) {
              let x = rnd() * W, y = rnd() * H, a = rnd() * 6.28;
              c.save(); c.translate(x, y); c.rotate(a);
              c.fillStyle = `rgba(74,58,36,${0.13 + rnd() * 0.16})`;
              c.beginPath(); c.ellipse(0, 0, 4.6, 10, 0, 0, 7); c.fill();
              c.beginPath(); c.ellipse(0, 13, 4, 4.6, 0, 0, 7); c.fill();
              c.restore();
            }
            // dry cracks
            c.strokeStyle = `rgba(58,44,28,0.28)`;
            for (let i = 0; i < 46; i++) {
              let x = rnd() * W, y = rnd() * H;
              c.lineWidth = 0.8 + rnd();
              c.beginPath(); c.moveTo(x, y);
              for (let k = 0; k < 5; k++) { x += (rnd() - 0.5) * 56; y += (rnd() - 0.5) * 56; c.lineTo(x, y); }
              c.stroke();
            }
            // pebbles + sand grain
            for (let i = 0; i < 520; i++) {
              let x = rnd() * W, y = rnd() * H, r = 1.4 + rnd() * 3.6;
              c.fillStyle = `rgba(52,42,30,0.4)`;
              c.beginPath(); c.ellipse(x, y + r * 0.45, r, r * 0.62, 0, 0, 7); c.fill();
              c.fillStyle = [`#9a8a72`, `#b3a284`, `#857257`, `#6f604c`][i % 4];
              c.beginPath(); c.ellipse(x, y, r, r * 0.72, 0, 0, 7); c.fill();
            }
            for (let i = 0; i < 16000; i++) {
              c.fillStyle = rnd() < 0.5 ? `rgba(214,182,130,${0.12 + rnd() * 0.3})` : `rgba(56,44,30,${0.12 + rnd() * 0.3})`;
              c.fillRect(rnd() * W, rnd() * H, 2.3, 2.3);
            }
            // grass tufts: dense at rim, sparse patches inside
            for (let i = 0; i < 900; i++) {
              let edge = rnd() < 0.72, x, y;
              if (edge) {
                let side = (rnd() * 4) | 0, t = rnd(), d = Math.pow(rnd(), 1.7) * 150;
                x = side === 0 ? d : side === 1 ? W - d : t * W;
                y = side === 2 ? d : side === 3 ? H - d : t * H;
              } else { x = rnd() * W; y = rnd() * H; }
              if (Math.abs(x - px) < pw + 16 && y > py0 - 20 && y < py1 + 20) continue;
              for (let k = 0; k < 6; k++) {
                let a = -Math.PI / 2 + (rnd() - 0.5) * 1.5, len = 9 + rnd() * 18;
                c.strokeStyle = [`rgba(74,104,52,0.75)`, `rgba(96,124,58,0.7)`, `rgba(58,86,44,0.75)`][k % 3];
                c.lineWidth = 2.4;
                c.beginPath(); c.moveTo(x, y);
                c.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len * 0.55);
                c.stroke();
              }
            }
            // irregular alpha-faded rim so the slab edge disappears
            c.globalCompositeOperation = `destination-out`;
            for (let i = 0; i < 420; i++) {
              let side = (rnd() * 4) | 0, t = rnd(), d = rnd() * 64, r = 22 + rnd() * 62,
                x = side === 0 ? d : side === 1 ? W - d : t * W,
                y = side === 2 ? d : side === 3 ? H - d : t * H,
                g = c.createRadialGradient(x, y, 0, x, y, r);
              g.addColorStop(0, `rgba(0,0,0,${0.5 + rnd() * 0.5})`);
              g.addColorStop(1, `rgba(0,0,0,0)`);
              c.fillStyle = g;
              c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
            }
            c.globalCompositeOperation = `source-over`;
          }),
          ground = new n(
            new ee(13.4, 20.4).rotateX(-Math.PI / 2).translate(0, 0.018, 0),
            new m({
              map: tex, bumpMap: tex, bumpScale: 0.6, roughness: 1,
              transparent: !0, depthWrite: !1,
              polygonOffset: !0, polygonOffsetFactor: -1,
            }),
          );
        ground.name = `para_ground`;
        ground.receiveShadow = !0;
        ground.renderOrder = 1;
        e.add(ground);
        this.clay.push(ground);
        this.floor();
      }
      // Para Cricket: pitch + creases in EVERY place/mode.
      if (!e.getObjectByName(`para_pitch`)) {
        let tex = gh(512, 1024, (c) => {
          let W = 512, H = 1024;
          c.fillStyle = `#9a7c50`; c.fillRect(0, 0, W, H);
          let seed = 24680, rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
          // fine packed-earth grain + faint lengthwise wear streaks
          for (let i = 0; i < 9000; i++) {
            c.fillStyle = rnd() < 0.5 ? `rgba(122,94,58,${0.1 + rnd() * 0.22})` : `rgba(214,182,130,${0.1 + rnd() * 0.22})`;
            c.fillRect(rnd() * W, rnd() * H, 1.6 + rnd() * 2.4, 1.6 + rnd() * 2.4);
          }
          for (let i = 0; i < 130; i++) {
            let x = rnd() * W, y = rnd() * H, len = 30 + rnd() * 110;
            c.strokeStyle = rnd() < 0.5 ? `rgba(110,84,50,${0.08 + rnd() * 0.1})` : `rgba(222,192,140,${0.08 + rnd() * 0.1})`;
            c.lineWidth = 1 + rnd() * 2.2;
            c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rnd() - 0.5) * 14, y + len); c.stroke();
          }
          for (let i = 0; i < 260; i++) { // small scuffs, not leaf blotches
            c.fillStyle = rnd() < 0.5 ? `rgba(140,108,66,${0.1 + rnd() * 0.14})` : `rgba(226,196,146,${0.1 + rnd() * 0.14})`;
            c.beginPath(); c.ellipse(rnd() * W, rnd() * H, 2 + rnd() * 8, 1 + rnd() * 3.4, rnd() * 3, 0, 7); c.fill();
          }
          // darker worn edges, lighter dry centre strip
          let edge = c.createLinearGradient(0, 0, W, 0);
          edge.addColorStop(0, `rgba(70,50,28,0.55)`);
          edge.addColorStop(0.22, `rgba(70,50,28,0)`);
          edge.addColorStop(0.78, `rgba(70,50,28,0)`);
          edge.addColorStop(1, `rgba(70,50,28,0.55)`);
          c.fillStyle = edge; c.fillRect(0, 0, W, H);
          c.fillStyle = `rgba(205,165,105,0.22)`;
          c.fillRect(W * 0.36, 0, W * 0.28, H);
          // soft alpha rim so the pitch melts into the outfield
          c.globalCompositeOperation = `destination-out`;
          for (let side of [0, 1]) {
            let g = c.createLinearGradient(side ? W : 0, 0, side ? W * 0.86 : W * 0.14, 0);
            g.addColorStop(0, `rgba(0,0,0,1)`); g.addColorStop(1, `rgba(0,0,0,0)`);
            c.fillStyle = g; c.fillRect(side ? W * 0.86 : 0, 0, W * 0.14, H);
          }
          c.globalCompositeOperation = `source-over`;
          let yFor = (z) => ((z + 6.2) / 12.4) * H, xFor = (x) => ((x + 1.3) / 2.6) * W;
          // stump-to-stump line (bowled line) faint down the middle
          c.strokeStyle = `rgba(255,240,210,0.28)`; c.lineWidth = 4;
          c.setLineDash([16, 14]);
          c.beginPath(); c.moveTo(xFor(0), yFor(-5.8)); c.lineTo(xFor(0), yFor(5.8)); c.stroke();
          c.setLineDash([]);
          for (let end of [-1, 1]) {
            // wide lines: dashed yellow inside the return creases
            c.strokeStyle = `rgba(255,214,64,0.95)`; c.lineWidth = 6;
            c.setLineDash([20, 12]);
            for (let x of [-0.95, 0.95]) {
              c.beginPath(); c.moveTo(xFor(x), yFor(end * 4.55)); c.lineTo(xFor(x), yFor(end * 6.0)); c.stroke();
            }
            c.setLineDash([]);
            // bowling crease through stumps + popping crease in front
            c.strokeStyle = `rgba(255,252,240,0.96)`; c.lineWidth = 8; c.lineCap = `round`;
            for (let z of [end * 5.8, end * 4.55]) {
              c.beginPath(); c.moveTo(xFor(-1.32), yFor(z)); c.lineTo(xFor(1.32), yFor(z)); c.stroke();
            }
            // return creases
            for (let x of [-1.32, 1.32]) {
              c.beginPath(); c.moveTo(xFor(x), yFor(end * 4.55)); c.lineTo(xFor(x), yFor(end * 6.15)); c.stroke();
            }
          }
        });
        let pitch = new n(
          new ee(2.6, 12.4).rotateX(-Math.PI / 2).translate(0, 0.055, 0),
          new m({ map: tex, bumpMap: tex, bumpScale: 0.12, roughness: 1, color: `#f4ead6`, transparent: !0, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -2 }),
        );
        pitch.name = `para_pitch`;
        pitch.receiveShadow = !0;
        pitch.renderOrder = 2;
        e.add(pitch);
      }
      // Para Cricket: visible boundary rope — red/white segments on an
      // ellipse with small flags, in every place.
      if (!e.getObjectByName(`para_boundary`)) {
        let white = [], red = [], flags = [],
          RX = 4.45, RZ = 7.95, SEG = 56;
        for (let i = 0; i < SEG; i++) {
          let a = (i / SEG) * Math.PI * 2,
            a2 = ((i + 1) / SEG) * Math.PI * 2,
            x = Math.cos(a) * RX, z = Math.sin(a) * RZ,
            x2 = Math.cos(a2) * RX, z2 = Math.sin(a2) * RZ,
            len = Math.hypot(x2 - x, z2 - z),
            yaw = Math.atan2(x2 - x, z2 - z);
          (i % 2 ? red : white).push(
            new it(0.034, 0.034, len * 1.02, 7)
              .rotateX(Math.PI / 2)
              .rotateY(yaw)
              .translate((x + x2) / 2, 0.05, (z + z2) / 2),
          );
          if (i % 7 === 0)
            flags.push(
              new it(0.012, 0.012, 0.5, 6).translate(x, 0.25, z),
              new ee(0.26, 0.16).rotateY(yaw).translate(x + Math.cos(yaw) * 0.13, 0.42, z - Math.sin(yaw) * 0.13),
            );
        }
        let ropeW = new n(et(white), new m({ color: `#f5f0e0`, roughness: 0.85, emissive: `#555044`, emissiveIntensity: 0.35 })),
          ropeR = new n(et(red), new m({ color: `#d4402e`, roughness: 0.85, emissive: `#5a1408`, emissiveIntensity: 0.4 })),
          flagMesh = new n(et(flags), new m({ color: `#f2c230`, roughness: 0.8, side: 2, emissive: `#6a4d00`, emissiveIntensity: 0.4 }));
        ropeW.name = `para_boundary`;
        for (let mesh of [ropeW, ropeR, flagMesh]) {
          mesh.castShadow = !0;
          mesh.receiveShadow = !0;
          e.add(mesh);
        }
        this.boundaryMats = [ropeW.material, ropeR.material, flagMesh.material];
      }
      // Para Cricket: stumps + bails at both ends
      if (!e.getObjectByName(`para_stumps`)) {
        let stumpMat = new m({ color: `#f2c230`, roughness: 0.5, emissive: `#8a6200`, emissiveIntensity: 0.45 }),
          bits = [], bands = [];
        for (let end of [-1, 1]) {
          for (let sx of [-0.13, 0, 0.13]) {
            bits.push(new it(0.026, 0.029, 0.62, 12).translate(sx, 0.31, end * 5.8));
            bands.push(new it(0.029, 0.029, 0.055, 12).translate(sx, 0.51, end * 5.8));
            bands.push(new it(0.029, 0.029, 0.04, 12).translate(sx, 0.16, end * 5.8));
          }
          for (let bx of [-0.065, 0.065]) // bails seated on stump tops (0.62)
            bits.push(new it(0.013, 0.013, 0.115, 8).rotateZ(Math.PI / 2).translate(bx, 0.628, end * 5.8));
        }
        let stumps = new n(et(bits), stumpMat),
          bandMesh = new n(et(bands), new m({ color: `#1c1c22`, roughness: 0.7 }));
        bandMesh.castShadow = !0;
        e.add(bandMesh);
        stumps.name = `para_stumps`;
        stumps.castShadow = !0;
        stumps.receiveShadow = !0;
        e.add(stumps);
      }
    }
    async setPlayers() {
      let { place: e } = this.match;
      (this.setPlace(e).catch((e) => console.warn(`place not loaded`, e)),
        this.players.forEach((e) => e.dispose()),
        this.players.clear());
      let { match: t } = this,
        n = [...t.players];
      for (let r of n) {
        let i = await this.assets.load(ri(e, r.outfit).model);
        if (t.players[0] !== n[0]) return;
        let a = new sg(r, i.scene, r === t.me, t);
        {
          let ci = r === t.me
              ? Math.min(5, Math.max(0, Math.trunc(Number(S.get(`outfitColor`))) || 0))
              : 5,
            jersey = ri(e, r.outfit).model === `player_jersey`;
          if (ci < 5 || jersey) a.rig.root.traverse((o) => {
            if (o.isMesh && o.material && /^body/.test(o.material.name || ``))
              o.material = recolorOutfit(o.material, ci < 5 ? OC[ci][1] : ag[r.team]);
          });
        }
        (this.atmosphere.applyFog(a),
          (a.onStep = (e, n) => {
            (n > 3.4 &&
              this.atmosphere.dust(
                this.tmp.set(e.player.x, 0.03, e.player.z),
                0.35,
              ),
              e.player === t.me && this.onStep(Math.min(1, n / 4)));
          }),
          this.players.set(r.id, a),
          this.scene.add(a));
      }
      await this.buildFielders().catch((err) =>
        console.warn(`fielders not loaded`, err),
      );
      ((this.yard.rotation.y = t.view > 0 ? 0 : Math.PI),
        this.yard.updateMatrixWorld(!0),
        this.stuck.splice(0).forEach((e) => e.removeFromParent()),
        this.rig.cut());
    }
    setDark(e) {
      ((this.dark = e),
        (this.darkFor = 0),
        e
          ? this.atmosphere.spark(
              this.tmp.copy(
                this.scenery?.spark ?? this.tmp.set(-5.3, 5.6, -11.4),
              ),
            )
          : this.generator > 0 && this.onGenerator(!1));
    }
    impact(kind) {
      if (kind && kind !== `bowl`)
        this.atmosphere.impact(this.ball.at, kind);
    }
    async buildFielders() {
      // Para cricket fielders: 7 real player models (keeper + 6) in the
      // bowling team's jersey colours, cricket ready position. Low
      // quality uses the lighter kid models; geometry/materials are
      // shared clones, no extra downloads beyond the jersey outfit.
      if (this.fieldersBuilt) {
        for (let f of this.fielders) f.placed = !1;
        if (this.nonStriker) this.nonStriker.placed = !1;
        return;
      }
      this.fieldersBuilt = !0;
      let low = this.quality.id === `low`,
        models = low
          ? [`kid_a`, `kid_b`, `kid_c`]
          : L[this.match.place].outfits.map((o) => o.model),
        loaded = {};
      for (let name of models)
        loaded[name] = (await this.assets.load(name)).scene;
      let scales = [1, 0.94, 1.05, 0.98, 1.02, 1.08, 0.96],
        mkFake = (id, team) => ({
          id, name: ``, outfit: 0, team, bot: !0,
          x: 0, z: 0, vx: 0, vz: 0, jump: 9, lunge: 0,
          pending: null, plan: null, walk: null, slide: null, cooldown: 0,
        }),
        dress = (view, team) => {
          view.tag.visible = !1;
          view.bat.visible = !1;
          let meshes = [];
          view.rig.root.traverse((o) => {
            if (o.isMesh && /^body/.test(o.material?.name || ``)) meshes.push(o);
          });
          let variants = [0, 1].map((t) =>
            meshes.map((mesh) => recolorOutfit(mesh.material, ag[t])),
          );
          return { meshes, variants, shown: -1 };
        };
      for (let i = 0; i < 7; i++) {
        let fake = mkFake(`fielder${i}`, 0),
          view = new sg(fake, loaded[models[i % models.length]], !1, this.match);
        view.scale.setScalar(scales[i]);
        this.atmosphere.applyFog(view);
        if (i === 0) {
          // wicket-keeper gloves on both hands
          let gloveMat = new m({ color: `#24303c`, roughness: 0.85 });
          for (let side of [`l`, `r`]) {
            let glove = new n(new ct(0.085, 10, 8), gloveMat);
            glove.scale.set(1, 1.25, 1.35);
            glove.castShadow = !0;
            view.rig.bone(`grip_${side}`).add(glove);
          }
        }
        this.fielderGroup.add(view);
        this.fielders.push({
          view, fake, dress: dress(view, 0),
          x: 0, z: 0, placed: !1, phase: i * 1.7,
        });
      }
      // Non-striker: a real batting-side player at the bowler's end who
      // runs between the wickets (hidden in 2v2, where a real partner
      // already stands there).
      let nsFake = mkFake(`nonstriker`, 1),
        nsView = new sg(nsFake, loaded[models[models.length - 1]], !1, this.match);
      nsView.tag.visible = !1;
      this.atmosphere.applyFog(nsView);
      this.scene.add(nsView);
      this.nonStriker = {
        view: nsView, fake: nsFake, dress: dress(nsView, 1),
        x: 1.55, z: 4.85, placed: !1, run: null, prevPhase: ``,
      };
      this.fielderGroup.visible = !1;
    }
    dressTeam(entry, team) {
      if (!entry || entry.dress.shown === team) return;
      entry.dress.shown = team;
      entry.dress.meshes.forEach((mesh, i) => {
        mesh.material = entry.dress.variants[team][i];
      });
    }
    updateFielders(e) {
      let m = this.match,
        bowling = m.player(m.bowler)?.team ?? null,
        show = m.running && bowling !== null && this.fielders.length > 0;
      this.fielderGroup.visible = !!show;
      this.updateNonStriker(e, bowling);
      if (!show) return;
      let homes = paraFieldHomes(bowling),
        flight = m.flight,
        shot = flight && !flight.bowl && !flight.roof ? flight : null,
        end = shot ? shot.path.end : null,
        spots = end
          ? paraFielderSpots(
              bowling, end,
              (shot.path.bounce > 0 ? shot.path.bounce : shot.path.duration) / m.pace,
            )
          : homes,
        order = end
          ? homes
              .map((h, i) => [Math.hypot(h[0] - end[0], h[1] - end[2]), i])
              .sort((a, b) => a[0] - b[0])
              .map((o) => o[1])
          : [];
      this.cheerTimer = Math.max(0, this.cheerTimer - e);
      if (this.boundaryMats)
        for (let mat of this.boundaryMats)
          mat.emissiveIntensity = this.cheerTimer > 0 ? 1.1 : 0.38;
      this.fielders.forEach((f, i) => {
        if (!f.placed) ((f.x = homes[i][0]), (f.z = homes[i][1]), (f.placed = !0));
        this.dressTeam(f, bowling);
        f.fake.team = bowling;
        let target = spots[i],
          speed = 2.7;
        if (shot) {
          if (order.indexOf(i) > 1)
            target = [
              homes[i][0] + Math.sign(end[0] - homes[i][0]) * 0.22,
              homes[i][1],
            ];
          else speed = 2.5;
        }
        let dx = target[0] - f.x,
          dz = target[1] - f.z,
          d = Math.hypot(dx, dz),
          step = Math.min(d, speed * e),
          vx = 0, vz = 0;
        if (d > 1e-4 && step > 0) {
          f.x += (dx / d) * step;
          f.z += (dz / d) * step;
          vx = (dx / d) * (step / Math.max(e, 1e-4));
          vz = (dz / d) * (step / Math.max(e, 1e-4));
        }
        let moving = d > 0.1;
        f.fake.x = f.x;
        f.fake.z = f.z;
        f.fake.vx = vx;
        f.fake.vz = vz;
        f.view.yawOverride = moving
          ? Math.atan2(dx, dz)
          : Math.atan2(this.ball.at.x - f.x, this.ball.at.z - f.z);
        // Ready position while the ball is live toward the batter;
        // keeper crouches deepest behind the stumps.
        let live = m.phase === `bowl` || (flight && flight.bowl);
        f.view.anim.readyPose = moving
          ? 0
          : live
            ? i === 0 ? 1 : 0.8
            : shot
              ? 0.35
              : 0.45;
        if (
          this.cheerTimer > 0 &&
          f.view.anim.celebKind < 0 &&
          !f.view.anim.swinging
        )
          f.view.anim.celebrate(1.4, i);
        f.view.update(e, this.ball.at, !1);
      });
    }
    updateNonStriker(e, bowling) {
      let ns = this.nonStriker,
        m = this.match;
      if (!ns) return;
      let batting = bowling === null ? null : cs(bowling),
        partner = batting !== null &&
          m.players.filter((q) => q.team === batting).length > 1,
        show = m.running && batting !== null && !partner;
      ns.view.visible = !!show;
      if (!show) return;
      this.dressTeam(ns, batting);
      ns.fake.team = batting;
      let t = B(bowling),
        home = [1.55, t * 4.85],
        far = [-1.55, -t * 4.85];
      if (!ns.placed) ((ns.x = home[0]), (ns.z = home[1]), (ns.placed = !0));
      // A run is scored: cross between the wickets (and back for two).
      if (
        m.phase === `point` &&
        ns.prevPhase !== `point` &&
        (m.lastBall === `runs1` || m.lastBall === `runs2`)
      ) {
        ns.run = {
          t: 0,
          runs: m.lastBall === `runs2` ? 2 : 1,
          from: [ns.x, ns.z],
          to: Math.abs(ns.z - home[1]) < Math.abs(ns.z - far[1]) ? far : home,
        };
        // Striker crosses too when he is a bot (a human runs himself).
        let striker = m.players.find(
          (q) => q.team === batting && Math.abs(q.z) > 3.4,
        );
        if (striker?.bot)
          striker.walk = {
            x: -0.5,
            z: Math.sign(striker.z) * -4.85,
            left: 1.9,
          };
      }
      ns.prevPhase = m.phase;
      let px = ns.x, pz = ns.z;
      if (ns.run) {
        ns.run.t += e;
        let p = Math.min(1, ns.run.t / (ns.run.runs === 2 ? 2.0 : 1.45)),
          k = ns.run.runs === 2 ? Math.sin(p * Math.PI) : en(p);
        ns.x = w(ns.run.from[0], ns.run.to[0], k);
        ns.z = w(ns.run.from[1], ns.run.to[1], k);
        if (p >= 1) ns.run = null;
      } else if (m.phase === `bowl`) {
        // Walk back to the non-striker's crease for the next ball.
        let dx = home[0] - ns.x, dz = home[1] - ns.z,
          d = Math.hypot(dx, dz), step = Math.min(d, 3.2 * e);
        if (d > 1e-4) ((ns.x += (dx / d) * step), (ns.z += (dz / d) * step));
      }
      ns.fake.x = ns.x;
      ns.fake.z = ns.z;
      ns.fake.vx = e > 0 ? (ns.x - px) / e : 0;
      ns.fake.vz = e > 0 ? (ns.z - pz) / e : 0;
      let speed = Math.hypot(ns.fake.vx, ns.fake.vz);
      ns.view.yawOverride =
        speed > 0.4
          ? Math.atan2(ns.fake.vx, ns.fake.vz)
          : Math.atan2(-ns.x, -t * 5.15 - ns.z);
      ns.view.anim.readyPose = 0; // bat-down grip, bat clearly visible
      ns.view.update(e, this.ball.at, !1);
      ns.view.bat.visible = !0;
    }
    bounced(e) {
      this.atmosphere.dust(this.tmp.set(...e), 0.45);
    }
    landed(e, t) {
      if (t) {
        let e = this.ball.leave();
        (this.yard.worldToLocal(e.position),
          this.stuck.push(e),
          this.yard.add(e));
      } else this.atmosphere.dust(this.tmp.set(...e), 0.8);
    }
    cheer(fieldersToo = !1) {
      this.scenery?.cheer();
      if (fieldersToo) this.cheerTimer = 1.6;
    }
    talks(e, t) {
      this.scenery?.talk(e, t);
    }
    throwSandal(e) {
      let t =
        this.scenery?.handOf(`ammu`, new b()) ??
        this.yard.localToWorld(new b(5, 1.6, -10.5));
      (this.talks(`ammu`, 0.9), (this.flying = { from: t, to: e, t: -0.6 }));
    }
    headOf(e, t) {
      let n = this.scenery?.headOf(e, t);
      if (n) return n;
      let r = this.players.get(e);
      return r ? r.headAt(t).setY(t.y + 0.42) : null;
    }
    update(e, t) {
      ((this.time += e), this.ball.update(e));
      let n = this.ball.visibleNow ? this.ball.at : null;
      for (let r of this.players.values()) r.update(e, n, t(r.player.id));
      this.updateFielders(e);
      (this.marks.update(this.ball.at, this.ball.visibleNow),
        this.scenery?.update(e, this.time, n),
        this.lamplight(e),
        
        this.sandalFlight(e),
        (this.breath -= e) < 0 &&
          this.players.size &&
          ((this.breath = E(0.7, 1.6)),
          D([...this.players.values()]).breathFrom(this.tmp, this.tmp2),
          this.atmosphere.breath(this.tmp, this.tmp2)),
        this.rig.update(e, this.ball.at.y),
        this.atmosphere.update(e, this.rig.camera));
    }
    render() {
      this.renderer.render(this.scene, this.rig.camera);
    }
    lamplight(e) {
      this.power = this.dark
        ? Math.max(0, this.power - e * 7)
        : Math.min(1, this.power + e * 3);
      let t = this.power;
      (t > 0 && t < 1 && Math.random() < 0.5 && (t *= 0.25),
        this.flicker > 0
          ? (this.flicker -= e)
          : Math.random() < e * 0.05 && (this.flicker = 0.12),
        this.flicker > 0 && (t *= 0.82));
      for (let e of this.lamps) e.light.intensity = e.full * t;
      for (let e of this.glows) gg(e, t);
      (this.scenery?.light({
        mains: t,
        generator: Math.max(t, this.motor(e)),
        battery: 1,
      }),
        (this.hemi.intensity = w(0.55, 0.78, t)),
        (this.moon.intensity = w(1.15, 0.4, t)),
        this.atmosphere.setPower(t));
    }
    motor(e) {
      let t = this.scenery?.spec.generator ?? null,
        n = this.generator;
      if (this.dark && t !== null) {
        this.darkFor += e;
        let r = this.darkFor - t;
        ((this.generator =
          r < 0
            ? 0
            : r < 0.7
              ? Math.random() < 0.5
                ? 0.25
                : 0.7
              : Math.min(1, 0.8 + r * 0.2)),
          n === 0 && this.generator > 0 && this.onGenerator(!0));
      } else this.generator = 0;
      return this.generator;
    }
    sandalFlight(e) {
      let t = this.flying;
      if (!t) return;
      let n = t.t;
      t.t += e;
      let r = t.t / 0.85;
      if (t.t > 0) {
        n <= 0 && this.onSandal(null);
        let e = this.players.get(t.to.id),
          i = e ? e.headAt(this.tmp) : this.tmp.set(t.to.x, 1.5, t.to.z);
        ((this.sandal.visible = !0),
          this.sandal.position.lerpVectors(t.from, i, Math.min(1, r)),
          (this.sandal.position.y += Math.sin(Math.min(1, r) * Math.PI) * 2.4),
          this.sandal.rotation.set(this.time * 13, this.time * 7, 0));
      }
      r >= 1 &&
        (this.players.get(t.to.id)?.anim.stagger(0.7),
        this.atmosphere.dust(this.tmp, 0.6),
        (this.sandal.visible = !1),
        (this.flying = null),
        this.onSandal(t.to));
    }
    resize() {
      let e = innerWidth,
        t = innerHeight;
      (this.renderer.setSize(e, t, !1),
        (this.rig.camera.aspect = e / t),
        this.rig.camera.updateProjectionMatrix(),
        this.rig.cut());
    }
    watchSpeed(e) {
      (this.frames++,
        e > 0.027 && this.slow++,
        this.frames < 100 ||
          (this.slow > 50 &&
            this.ratio > 1 &&
            ((this.ratio = Math.max(1, this.ratio * 0.85)),
            this.renderer.setPixelRatio(this.ratio),
            this.resize()),
          (this.frames = this.slow = 0)));
    }
  };
P && Reflect.deleteProperty(window, `createImageBitmap`);
var u_ = 1 / 60,
  X = new dc(),
  d_ = new pc(X),
  Z = new cl(X, d_),
  Q = new nn(),
  f_ = new fn(Q),
  $ = (function () {
    try {
      return new l_(j(`view`), X);
    } catch (e) {
      throw ((j(`ask-text`).textContent = k.no3d), e);
    }
  })(),
  p_ = new ml(
    X,
    (e, t) => $.headOf(e, t),
    () => $.rig.camera,
  );
(new ir(X, $, p_, Q, f_, () => Z.answerAmmu()),
  (function (e) {
    let t = null;
    (e.on(`start`, ({ demo: n }) => {
      ((t = null),
        !n &&
          e.isHost &&
          ((t = {
            place: e.place,
            mode:
              e.players.filter((e) => !e.bot).length > 1 ? `friends` : `bot`,
            players: e.size === 1 ? `1v1` : `2v2`,
          }),
          nr(`match_start`, t)));
    }),
      e.on(`over`, () => {
        (t && nr(`match_end`, t), (t = null));
      }));
  })(X));
var m_ = () => {
    g_ &&
      d_.start({
        humans: [],
        size: 1,
        target: 2,
        difficulty: `normal`,
        place: Z.lobby?.place ?? n1.choice.place,
        demo: !0,
      });
  },
  h_ = new eu(f_, Q, () => Z.voice.state !== `off`),
  g_ = !1,
  __ = !1,
  e1 = 0,
  t1 = () => void 0,
  n1 = new ha({
    match: X,
    referee: d_,
    room: Z,
    hud: p_,
    audio: Q,
    voice: f_,
    studio: h_,
    card: new os(X),
    demo: m_,
    scene: (e) => $.setPlace(e),
    entered: () => {
      ((__ = !0), g_ ? n1.open() : F(`s-load`));
    },
    loaded: new Promise((e) => (t1 = e)),
  }),
  r1 = n1.begin(),
  i1 = (e) => {
    let t = performance.now();
    !k.memes[e] || !X.me || t - e1 < 900 || ((e1 = t), Z.meme(e));
  },
  a1 = new dl(X, () => X.running && !X.demo && !j(`hud`).hidden, i1);
(j(`tray`).replaceChildren(
  ...k.memes.map((e, t) => {
    let n = document.createElement(`button`);
    return (
      (n.type = `button`),
      (n.textContent = e),
      (n.onclick = () => {
        (i1(t), (j(`tray`).hidden = !0));
      }),
      n
    );
  }),
),
  (j(`shouts`).onclick = () => {
    let e = j(`tray`);
    ((e.hidden = !e.hidden),
      j(`shouts`).setAttribute(`aria-expanded`, String(!e.hidden)));
  }));
var o1 = () => {
  j(`sound`).classList.toggle(`off`, !Q.on);
};
((j(`sound`).onclick = () => {
  (Q.unlock(), Q.toggle(), o1());
}),
  o1(),
  (Z.voice.context = () => Q.ctx),
  (Z.clips = () => f_.mine()),
  Z.on(`clip`, ({ key: e, data: t }) => f_.addFromHost(e, t)),
  Z.on(`closed`, () => f_.clearHost()));
for (let e of [`touchend`, `click`, `keydown`])
  addEventListener(e, () => Q.unlock(), { capture: !0 });
var s1 = 0,
  c1 = setInterval(() => {
    j(`load-text`).textContent = k.loading[++s1 % k.loading.length];
  }, 1700);
j(`build-stamp`) && (j(`build-stamp`).textContent = BUILD_STAMP);
$.assets.onProgress = (e) => {
  let t = Math.round(e * 100);
  ((j(`load-bar`).style.width = `${t}%`),
    j(`load-bar`).parentElement.setAttribute(`aria-valuenow`, String(t)));
};
async function l1(attempt = 0) {
  try {
    (await r1.catch(() => void 0),
      await $.loadEssential(n1.choice.place),
      (g_ = !0),
      t1(),
      clearInterval(c1),
      m_(),
      __ && n1.open(),
      rr());
  } catch (e) {
    if (attempt < 1) return l1(attempt + 1);
    (console.error(BUILD_STAMP, e),
      clearInterval(c1),
      (j(`load-text`).textContent =
        `মাঠ খোলা গেল না। ${BUILD_STAMP} | আসল error: ${e?.message ?? e}`));
    let t = j(`load-retry`);
    ((t.hidden = !1),
      (t.onclick = () => {
        ((t.hidden = !0), l1());
      }));
  }
}
Promise.all(
  [
    `800 30px "Baloo Da 2"`,
    `700 30px "Baloo Da 2"`,
    `600 16px "Hind Siliguri"`,
  ].map((e) => document.fonts.load(e, `পাড়ার ক্রিকেট A`)),
)
  .catch(() => void 0)
  .then(l1)
  .then(() => $.players.forEach((e) => (e.tag.text = e.player.name)));
var u1 = performance.now(),
  d1 = 0,
  f1 = { on: !1 };
function p1(e) {
  (X.control.tick(e), d_.update(e), X.update(e), Z.update(e));
}
function m1(e) {
  if ((requestAnimationFrame(m1), f1.on)) return;
  let t = Math.min(0.25, (e - u1) / 1e3);
  for (u1 = e, d1 += t; d1 >= u_;) (p1(u_), (d1 -= u_));
  ($.update(Math.min(t, 0.1), (e) => Z.voice.speaking(e)),
    p_.update(),
    a1.draw(),
    $.render(),
    $.watchSpeed(t));
}
(requestAnimationFrame(m1),
  addEventListener(`pagehide`, () => {
    Z.isHost ? Z.remember() : Z.close();
  }));
var h1 = null,
  g1 = async () => {
    try {
      document.visibilityState === `visible` &&
        `wakeLock` in navigator &&
        (h1 = await navigator.wakeLock.request(`screen`));
    } catch {}
  };
(addEventListener(`pointerdown`, () => void g1(), { once: !0 }),
  document.addEventListener(`visibilitychange`, () => {
    ((u1 = performance.now()), document.hidden && Z.remember(), h1 && g1());
  }),
  (P || location.search.includes(`debug`)) &&
    Object.assign(window, {
      paraCricket: {
        match: X,
        referee: d_,
        room: Z,
        world: $,
        audio: Q,
        voice: f_,
        hud: p_,
        menu: n1,
        controls: a1,
        tick: p1,
        paused: f1,
        load: l1,
      },
    }));
export { k as n, O as r, ri as t };
