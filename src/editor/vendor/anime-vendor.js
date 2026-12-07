/* Bundled offline from IcestoneTech/video-studio-core@8a637f23408fb2835ff134ffcc2b028fd93ed80c (@ovs/workbench-ui) */
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const Ie = typeof window < "u", Lt = Ie ? (
  /** @type {AnimeJSWindow} */
  /** @type {unknown} */
  window
) : null, ut = Ie ? document : null, D = {
  OBJECT: 0,
  ATTRIBUTE: 1,
  CSS: 2,
  TRANSFORM: 3,
  CSS_VAR: 4
}, g = {
  NUMBER: 0,
  UNIT: 1,
  COLOR: 2,
  COMPLEX: 3
}, G = {
  NONE: 0,
  AUTO: 1,
  FORCE: 2
}, B = {
  replace: 0,
  none: 1,
  blend: 2
}, ss = Symbol(), Qe = Symbol(), vs = Symbol(), At = Symbol(), Js = Symbol(), b = 1e-11, $t = 1e12, je = 1e3, kt = 240, et = "", Ys = "var(", ht = [], bs = /* @__PURE__ */ (() => {
  const e = /* @__PURE__ */ new Map();
  return e.set("x", "translateX"), e.set("y", "translateY"), e.set("z", "translateZ"), e;
})(), Nt = [
  "perspective",
  "translateX",
  "translateY",
  "translateZ",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "scale",
  "scaleX",
  "scaleY",
  "scaleZ",
  "skew",
  "skewX",
  "skewY"
], Zs = /* @__PURE__ */ Nt.reduce((e, t) => ({ ...e, [t]: t + "(" }), {}), ie = () => {
}, Hs = (e) => e, zs = /\)\s*[-.\d]/, Ws = /(^#([\da-f]{3}){1,2}$)|(^#([\da-f]{4}){1,2}$)/i, Ks = /rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i, Gs = /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i, Qs = /hsl\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*\)/i, js = /hsla\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i, ns = /[-+]?\d*\.?\d+(?:e[-+]?\d)?/gi, en = /^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)([a-z]+|%)$/i, tn = /([a-z])([A-Z])/g, sn = /(\*=|\+=|-=)/, nn = /var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\s*\)/;
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const Dt = {
  id: null,
  keyframes: null,
  playbackEase: null,
  playbackRate: 1,
  frameRate: kt,
  loop: 0,
  reversed: !1,
  alternate: !1,
  autoplay: !0,
  persist: !1,
  duration: je,
  delay: 0,
  loopDelay: 0,
  ease: "out(2)",
  composition: B.replace,
  modifier: Hs,
  onBegin: ie,
  onBeforeUpdate: ie,
  onUpdate: ie,
  onLoop: ie,
  onPause: ie,
  onComplete: ie,
  onRender: ie
}, rn = {
  /** @type {Document|DOMTarget} */
  root: ut
}, x = {
  /** @type {DefaultsParams} */
  defaults: Dt,
  /** @type {Number} */
  precision: 4,
  /** @type {Number} equals 1 in ms mode, 0.001 in s mode */
  timeScale: 1,
  /** @type {Number} */
  tickThreshold: 200,
  /** @type {EditorGlobals|null} */
  editor: null
}, Cs = { version: "4.5.0", engine: null };
Ie && (Lt.AnimeJS || (Lt.AnimeJS = []), Lt.AnimeJS.push(Cs));
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const Ss = (e) => e.replace(tn, "$1-$2").toLowerCase(), Re = (e, t) => e.indexOf(t) === 0, tt = Date.now, st = Array.isArray, lt = (e) => e && e.constructor === Object, Zt = (e) => typeof e == "number" && !isNaN(e), nt = (e) => typeof e == "string", we = (e) => typeof e == "function", y = (e) => typeof e > "u", We = (e) => y(e) || e === null, Rs = (e) => Ie && e instanceof SVGElement, Ns = (e) => Ws.test(e), Ds = (e) => Re(e, "rgb"), Es = (e) => Re(e, "hsl"), on = (e) => Ns(e) || (Ds(e) || Es(e)) && (e[e.length - 1] === ")" || !zs.test(e)), vt = (e) => !x.defaults.hasOwnProperty(e), an = ["opacity", "rotate", "overflow", "color"], ln = (e, t) => {
  if (an.includes(t)) return !1;
  if (e.getAttribute(t) || t in e) {
    if (t === "scale") {
      const s = (
        /** @type {SVGGeometryElement} */
        /** @type {DOMTarget} */
        e.parentNode
      );
      return s && s.tagName === "filter";
    }
    return !0;
  }
}, ze = Math.pow, un = Math.sqrt, cn = Math.sin, fn = Math.cos, dn = Math.floor, hn = Math.asin, Ht = Math.PI, is = Math.round, ce = (e, t, s) => e < t ? t : e > s ? s : e, N = (e, t) => {
  if (t < 0) return e;
  if (!t) return is(e);
  const s = 10 ** t;
  return is(e * s) / s;
}, bt = (e, t, s) => s === 1 ? t : s === 0 ? e : e + (t - e) * s, Ot = (e) => e === 1 / 0 ? $t : e === -1 / 0 ? -$t : e, Ke = (e) => e <= b ? b : Ot(N(e, 11)), w = (e) => st(e) ? [...e] : e, As = (e, t) => {
  const s = (
    /** @type {T & U} */
    { ...e }
  );
  for (let n in t) {
    const i = (
      /** @type {T & U} */
      e[n]
    );
    s[n] = y(i) ? (
      /** @type {T & U} */
      t[n]
    ) : i;
  }
  return s;
}, E = (e, t, s, n = "_prev", i = "_next") => {
  let r = e._head, o = i;
  for (s && (r = e._tail, o = n); r; ) {
    const l = r[o];
    t(r), r = l;
  }
}, Fe = (e, t, s = "_prev", n = "_next") => {
  const i = t[s], r = t[n];
  i ? i[n] = r : e._head = r, r ? r[s] = i : e._tail = i, t[s] = null, t[n] = null;
}, Ve = (e, t, s, n = "_prev", i = "_next") => {
  let r = e._tail;
  for (; r && s && s(r, t); ) r = r[n];
  const o = r ? r[i] : e._head;
  r ? r[i] = t : e._head = t, o ? o[n] = t : e._tail = t, t[n] = r, t[i] = o;
};
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const _n = (e, t, s) => {
  const n = e.style.transform;
  if (n) {
    const i = e[At];
    let r = 0;
    const o = n.length;
    let l;
    for (; r < o; ) {
      for (; r < o && n.charCodeAt(r) === 32; ) r++;
      if (r >= o) break;
      const a = r;
      for (; r < o && n.charCodeAt(r) !== 40; ) r++;
      if (r >= o) break;
      const c = n.substring(a, r);
      let f = 1;
      const _ = r + 1;
      let h = -1, C = -1;
      for (r++; r < o && f > 0; ) {
        const U = n.charCodeAt(r);
        U === 40 ? f++ : U === 41 ? f-- : U === 44 && f === 1 && (h === -1 ? h = r : C === -1 && (C = r)), r++;
      }
      const T = r - 1;
      c === "translate" || c === "translate3d" ? (h === -1 ? i.translateX = n.substring(_, T).trim() : (i.translateX = n.substring(_, h).trim(), C === -1 ? i.translateY = n.substring(h + 1, T).trim() : (i.translateY = n.substring(h + 1, C).trim(), i.translateZ = n.substring(C + 1, T).trim())), l = n.substring(_, T)) : c === "scale" || c === "scale3d" ? h === -1 ? i.scale = n.substring(_, T).trim() : (i.scaleX = n.substring(_, h).trim(), C === -1 ? i.scaleY = n.substring(h + 1, T).trim() : (i.scaleY = n.substring(h + 1, C).trim(), i.scaleZ = n.substring(C + 1, T).trim())) : i[c] = n.substring(_, T);
    }
    if (t === "translate3d" && l)
      return s && (s[t] = l), l;
    const u = i[t];
    if (!y(u))
      return s && (s[t] = u), u;
  }
  return t === "translate3d" ? "0px, 0px, 0px" : t === "rotate3d" ? "0, 0, 0, 0deg" : Re(t, "scale") ? "1" : Re(t, "rotate") || Re(t, "skew") ? "0deg" : "0px";
}, Os = (e) => {
  let t = et;
  for (let s = 0, n = Nt.length; s < n; s++) {
    const i = Nt[s], r = e[i];
    if (r !== void 0) {
      if (i === "translateX") {
        const o = e.translateY;
        if (o !== void 0) {
          const l = e.translateZ;
          l !== void 0 ? (t += `translate3d(${r},${o},${l}) `, s += 2) : (t += `translate(${r},${o}) `, s += 1);
          continue;
        }
      }
      if (i === "scaleX" && e.scale === void 0) {
        const o = e.scaleY;
        if (o !== void 0) {
          const l = e.scaleZ;
          l !== void 0 ? (t += `scale3d(${r},${o},${l}) `, s += 2) : (t += `scale(${r},${o}) `, s += 1);
          continue;
        }
      }
      t += `${Zs[i]}${r}) `;
    }
    i === "rotateZ" && e.rotate3d !== void 0 && (t += `rotate3d(${e.rotate3d}) `);
  }
  return e.matrix !== void 0 && (t += `matrix(${e.matrix}) `), e.matrix3d !== void 0 && (t += `matrix3d(${e.matrix3d}) `), t;
};
/**
 * Anime.js - adapters - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const Mt = (
  /** @type {Adapter[]} */
  []
);
function xs(e, t) {
  if (!e) return null;
  const s = Mt.length;
  e: for (let n = 0; n < s; n++) {
    const i = Mt[n];
    if (i.detect && !i.detect(e)) continue;
    const r = i.targetAdapters;
    for (let o = 0, l = r.length; o < l; o++) {
      const u = r[o];
      if (u.detect(e)) {
        const a = u.props[t];
        if (a && (!a.gate || a.gate(e))) return a;
        break e;
      }
    }
  }
  for (let n = 0; n < s; n++) {
    const i = Mt[n];
    if (i.detect && !i.detect(e)) continue;
    const r = i.propertyResolvers;
    for (let o = 0, l = r.length; o < l; o++) {
      const u = r[o](e, t);
      if (u) return u;
    }
  }
  return null;
}
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const mn = (e) => {
  const t = Ks.exec(e) || Gs.exec(e), s = y(t[4]) ? 1 : +t[4];
  return [
    +t[1],
    +t[2],
    +t[3],
    s
  ];
}, pn = (e) => {
  const t = e.length, s = t === 4 || t === 5;
  return [
    +("0x" + e[1] + e[s ? 1 : 2]),
    +("0x" + e[s ? 2 : 3] + e[s ? 2 : 4]),
    +("0x" + e[s ? 3 : 5] + e[s ? 3 : 6]),
    t === 5 || t === 9 ? +(+("0x" + e[s ? 4 : 7] + e[s ? 4 : 8]) / 255).toFixed(3) : 1
  ];
}, Ft = (e, t, s) => (s < 0 && (s += 1), s > 1 && (s -= 1), s < 1 / 6 ? e + (t - e) * 6 * s : s < 1 / 2 ? t : s < 2 / 3 ? e + (t - e) * (2 / 3 - s) * 6 : e), Tn = (e) => {
  const t = Qs.exec(e) || js.exec(e), s = +t[1] / 360, n = +t[2] / 100, i = +t[3] / 100, r = y(t[4]) ? 1 : +t[4];
  let o, l, u;
  if (n === 0)
    o = l = u = i;
  else {
    const a = i < 0.5 ? i * (1 + n) : i + n - i * n, c = 2 * i - a;
    o = N(Ft(c, a, s + 1 / 3) * 255, 0), l = N(Ft(c, a, s) * 255, 0), u = N(Ft(c, a, s - 1 / 3) * 255, 0);
  }
  return [o, l, u, r];
}, gn = (e) => Ds(e) ? mn(e) : Ns(e) ? pn(e) : Es(e) ? Tn(e) : [0, 0, 0, 1];
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const P = (e, t) => y(e) ? t : e, rs = (e, t) => {
  const s = e.match(nn), n = t[Qe] ? t : document.documentElement;
  let i = getComputedStyle(
    /** @type {HTMLElement} */
    n
  )?.getPropertyValue(s[1]);
  return (!i || i.trim() === et) && s[2] && (i = s[2].trim()), i || 0;
}, Se = (e, t, s, n, i, r) => {
  if (we(e)) {
    if (!i) {
      const l = (
        /** @type {Function} */
        e(t, s, n, r)
      );
      return isNaN(+l) ? l || 0 : +l;
    }
    const o = () => {
      const l = (
        /** @type {Function} */
        e(t, s, n, r)
      );
      return isNaN(+l) ? l || 0 : +l;
    };
    return i.func = o, o();
  }
  if (nt(e) && Re(e, Ys)) {
    if (!i) return rs(
      /** @type {String} */
      e,
      t
    );
    const o = () => rs(
      /** @type {String} */
      e,
      t
    );
    return i.func = o, o();
  }
  return e;
}, Is = (e, t) => e[Qe] ? (
  // Handle SVG attributes
  e[vs] && ln(e, t) ? D.ATTRIBUTE : (
    // Handle CSS Transform properties differently than CSS to allow individual animations
    Nt.includes(t) || bs.get(t) ? D.TRANSFORM : (
      // CSS variables
      Re(t, "--") ? D.CSS_VAR : (
        // All other CSS properties
        t in /** @type {DOMTarget} */
        e.style ? D.CSS : (
          // Handle other DOM Attributes
          t in e ? D.OBJECT : D.ATTRIBUTE
        )
      )
    )
  )
) : D.OBJECT, os = (e, t, s) => {
  const n = e.style[t];
  n && s && (s[t] = n);
  const i = n || getComputedStyle(e[Js] || e).getPropertyValue(t);
  return i === "auto" ? "0" : i;
}, ot = (e, t, s, n) => {
  const i = y(s) ? Is(e, t) : s, r = xs(e, t);
  if (r) {
    const o = r.get(e);
    return o && n && (n[t] = o), o ?? 0;
  }
  if (i === D.OBJECT) {
    const o = e[t];
    return o && n && (n[t] = o), o || 0;
  }
  if (i === D.ATTRIBUTE) {
    const o = (
      /** @type {DOMTarget} */
      e.getAttribute(t)
    );
    return o && n && (n[t] = o), o;
  }
  return i === D.TRANSFORM ? _n(
    /** @type {DOMTarget} */
    e,
    t,
    n
  ) : i === D.CSS_VAR ? os(
    /** @type {DOMTarget} */
    e,
    t,
    n
  ).trimStart() : os(
    /** @type {DOMTarget} */
    e,
    t,
    n
  );
}, Ct = (e, t, s) => s === "-" ? e - t : s === "+" ? e + t : e * t, zt = () => ({
  /** @type {valueTypes} */
  t: g.NUMBER,
  n: 0,
  u: null,
  o: null,
  d: null,
  s: null
}), ne = (e, t) => {
  if (t.t = g.NUMBER, t.n = 0, t.u = null, t.o = null, t.d = null, t.s = null, !e) return t;
  const s = +e;
  if (!isNaN(s))
    return t.n = s, t;
  let n = (
    /** @type {String} */
    e
  );
  n[1] === "=" && (t.o = n[0], n = n.slice(2));
  const i = n.includes(" ") ? !1 : en.exec(n);
  if (i)
    return t.t = g.UNIT, t.n = +i[1], t.u = i[2], t;
  if (t.o)
    return t.n = +n, t;
  if (on(n))
    return t.t = g.COLOR, t.d = gn(n), t;
  {
    const r = n.match(ns);
    return t.t = g.COMPLEX, t.d = r ? r.map(Number) : [], t.s = n.split(ns) || [], t;
  }
}, as = (e, t) => (t.t = e._valueType, t.n = e._toNumber, t.u = e._unit, t.o = null, t.d = w(e._toNumbers), t.s = w(e._strings), t), ue = zt(), Ps = (e, t, s) => {
  const n = e._modifier, i = e._fromNumbers, r = e._toNumbers, o = e._strings;
  let l = o[0];
  for (let u = 0, a = r.length; u < a; u++) {
    const c = (
      /** @type {Number} */
      n(N(bt(i[u], r[u], t), s))
    ), f = o[u + 1];
    l += `${f ? c + f : c}`, e._numbers[u] = c;
  }
  return l;
};
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const St = (e, t, s, n, i) => {
  const r = e.parent, o = e.duration, l = e.completed, u = e.iterationDuration, a = e.iterationCount, c = e._currentIteration, f = e._loopDelay, _ = e._reversed, h = e._alternate, C = e._hasChildren, T = e._delay, U = e._currentTime, _e = T + u, J = t - T, re = ce(U, -T, o), $ = ce(J, -T, o), oe = J - U, A = $ > 0, ae = $ >= o, me = o <= b, pe = i === G.FORCE;
  let Te = 0, Ne = J, ge = 0;
  if (a > 1) {
    const De = u + (ae ? 0 : f), k = ~~($ / De);
    e._currentIteration = ce(k, 0, a), ae && e._currentIteration--, Te = e._currentIteration % 2, Ne = $ - k * De || 0;
  }
  const Be = _ ^ (h && Te), $e = (
    /** @type {Renderable} */
    e._ease
  );
  let O = ae ? Be ? 0 : o : Be ? u - Ne : Ne;
  $e && (O = u * $e(O / u) || 0);
  const L = (r ? r.backwards : J < U) ? !Be : !!Be;
  if (e._currentTime = J, e._iterationTime = O, e.backwards = L, A && !e.began ? (e.began = !0, !s && !(r && (L || !r.began)) && e.onBegin(
    /** @type {CallbackArgument} */
    e
  )) : J <= 0 && (e.began = !1), !s && !C && A && e._currentIteration !== c && e.onLoop(
    /** @type {CallbackArgument} */
    e
  ), pe || i === G.AUTO && // Timeline children render from their offset instead of their delay so the gap left by a truncated sibling is covered on seek.
  (t >= (r && T > 0 ? 0 : T) && t <= _e || // Normal render
  t <= T && re > T || // Playhead is before the animation start time so make sure the animation is at its initial state
  t >= _e && re !== o) || O >= _e && re !== o || // iterationTime is per-iteration, compared to the delay to catch a backward seek into a looped iteration's delay region. Exclude the final settled end, where iterationTime clamps to duration and would falsely match the delay region when the delay exceeds the duration.
  O <= T && re > 0 && !ae || t <= re && re === o && l || // Force a render if a seek occurs on an completed animation
  ae && !l && me) {
    if (A && (e.computeDeltaTime(re), s || e.onBeforeUpdate(
      /** @type {CallbackArgument} */
      e
    )), !C) {
      const De = pe || (L ? oe * -1 : oe) >= x.tickThreshold, k = N(e._offset + (r ? r._offset : 0) + T + O, 12);
      let d = (
        /** @type {Tween} */
        /** @type {JSAnimation} */
        e._head
      ), S, Y, Q, Pe, ke = 0;
      for (; d; ) {
        const j = d._composition, q = d._currentTime, Ee = d._changeDuration, ee = d._absoluteStartTime + d._changeDuration, R = d._nextRep, Z = d._prevRep, ye = j !== B.none, H = Z ? Z._absoluteStartTime + Z._changeDuration : 0, fe = Z && Z.parent !== d.parent, ve = !R || R._isOverridden ? ee : R.parent === d.parent ? ee + R._delay : R._absoluteStartTime < R._absoluteUpdateStartTime ? R._absoluteStartTime : R._absoluteUpdateStartTime;
        if ((De || // Tail keyframes always re-evaluate the gate so an earlier keyframe cannot leave the target stale by writing past its own range after a backward seek.
        (q !== Ee || k <= ve || Z && !fe && (!R || R.parent !== d.parent)) && // A cross parent tween re-renders its from value from the previous sibling truncated end so the handoff gap holds.
        // A keyframe re-renders its from revert while the next keyframe time is stale so a backward jump over its range cannot leave the next value in place.
        (q !== 0 || k >= d._absoluteStartTime || fe && !d._hasFromValue && !Z._isOverridden && k >= H || R && !R._isOverridden && R.parent === d.parent && R._currentTime !== 0 && O < R._startTime)) && // Non-first keyframes wait until the iteration reaches their own start before rendering, so the previous keyframe can handle the from-revert when scrubbed backward past this tween's range.
        (!Z || fe || O >= d._startTime) && (!ye || !d._isOverridden && (!d._isOverlapped || k <= ee) && // The next sibling owns the value past its takeover point, so yielding there keeps writes single owner in both directions.
        (!R || R._isOverridden || k <= ve) && // The previous sibling owns the value up to its truncated end.
        // Cross parent tweens take over the hold from that point, explicit from values wait for their own start.
        (!Z || Z._isOverridden || (fe ? k >= d._absoluteStartTime || !d._hasFromValue && k >= H : k >= H + d._delay)))) {
          const Ue = d._currentTime = ce(O - d._startTime, 0, Ee), M = d._ease(Ue / d._updateDuration), z = d._modifier, te = d._valueType, W = d._tweenType, qe = W === D.OBJECT, le = te === g.NUMBER, be = le && qe || M === 0 || M === 1 ? -1 : x.precision;
          let I, Ce;
          if (le)
            I = Ce = /** @type {Number} */
            z(N(bt(d._fromNumber, d._toNumber, M), be));
          else if (te === g.UNIT)
            Ce = /** @type {Number} */
            z(N(bt(d._fromNumber, d._toNumber, M), be)), I = `${Ce}${d._unit}`;
          else if (te === g.COLOR) {
            const F = d._numbers, Ae = d._fromNumbers, de = d._toNumbers, Xe = 1 - M, ct = Ae[0], ft = Ae[1], Je = Ae[2], Ye = de[0], Le = de[1], it = de[2];
            F[0] = /** @type {Number} */
            z(Math.sqrt(ct * ct * Xe + Ye * Ye * M)), F[1] = /** @type {Number} */
            z(Math.sqrt(ft * ft * Xe + Le * Le * M)), F[2] = /** @type {Number} */
            z(Math.sqrt(Je * Je * Xe + it * it * M)), F[3] = /** @type {Number} */
            z(bt(Ae[3], de[3], M)), (!d._setter || n) && (I = `rgba(${N(F[0], 0)},${N(F[1], 0)},${N(F[2], 0)},${F[3]})`);
          } else te === g.COMPLEX && (I = Ps(d, M, be));
          if (ye && (d._number = Ce), !n && j !== B.blend) {
            const F = d.property;
            S = d.target, d._setter ? d._setter(S, Ce, d) : qe ? S[F] = I : W === D.ATTRIBUTE ? S.setAttribute(
              F,
              /** @type {String} */
              I
            ) : (Y = /** @type {DOMTarget} */
            S.style, W === D.TRANSFORM ? (S !== Q && (Q = S, Pe = S[At]), Pe[F] = I, ke = 1) : W === D.CSS ? Y[F] = I : W === D.CSS_VAR && Y.setProperty(
              F,
              /** @type {String} */
              I
            )), A && (ge = 1);
          } else
            d._value = I;
        } else q && Z && !fe && O < d._startTime && (d._currentTime = 0);
        ke && d._renderTransforms && (Y.transform = Os(Pe), ke = 0), d = d._next;
      }
      !s && ge && e.onRender(
        /** @type {JSAnimation} */
        e
      );
    }
    !s && A && e.onUpdate(
      /** @type {CallbackArgument} */
      e
    );
  }
  return r && me ? !s && // (tickableAbsoluteTime > 0 instead) of (tickableAbsoluteTime >= duration) to prevent floating point precision issues
  // see: ovs-offline://github.com/juliangarnier/anime/issues/1088
  (r.began && !L && J > 0 && !l || L && J <= b && l) && (e.onComplete(
    /** @type {CallbackArgument} */
    e
  ), e.completed = !L) : A && ae ? a === 1 / 0 ? e._startTime += e.duration : e._currentIteration >= a - 1 && (e.paused = !0, !l && !C && (e.completed = !0, !s && !(r && (L || !r.began)) && (e.onComplete(
    /** @type {CallbackArgument} */
    e
  ), e._resolve(
    /** @type {CallbackArgument} */
    e
  )))) : e.completed = !1, ge;
}, Me = (e, t, s, n, i) => {
  const r = e._currentIteration;
  if (St(e, t, s, n, i), e._hasChildren) {
    const o = (
      /** @type {Timeline} */
      e
    ), l = o.backwards, u = n ? t : o._iterationTime, a = tt();
    let c = 0, f = !0;
    if (!n && o._currentIteration !== r) {
      const _ = o.iterationDuration;
      E(o, (h) => {
        if (!l)
          !h.completed && !h.backwards && h._currentTime < h.iterationDuration && St(h, _, s, 1, G.FORCE), h.began = !1, h.completed = !1;
        else {
          const C = h.duration, T = h._offset + h._delay, U = T + C;
          !s && C <= b && (!T || U === _) && h.onComplete(h);
        }
      }), s || o.onLoop(
        /** @type {CallbackArgument} */
        o
      );
    }
    E(o, (_) => {
      const h = N((u - _._offset) * _._speed, 12);
      if (l && h > _._delay + _.duration) return;
      const C = _._fps < o._fps ? _.requestTick(a) : i;
      c += St(_, h, s, n, C), !_.completed && f && (f = !1);
    }, l), !s && c && o.onRender(
      /** @type {CallbackArgument} */
      o
    ), (f || l) && o._currentTime >= o.duration && (o.paused = !0, o.completed || (o.completed = !0, s || (o.onComplete(
      /** @type {CallbackArgument} */
      o
    ), o._resolve(
      /** @type {CallbackArgument} */
      o
    ))));
  }
};
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const ls = {}, Us = (e, t, s) => {
  if (s === D.TRANSFORM) {
    const n = bs.get(e);
    return n || e;
  } else if (s === D.CSS || // Handle special cases where properties like "strokeDashoffset" needs to be set as "stroke-dashoffset"
  // but properties like "baseFrequency" should stay in lowerCamelCase
  s === D.ATTRIBUTE && Rs(t) && e in /** @type {DOMTarget} */
  t.style) {
    const n = ls[e];
    if (n)
      return n;
    {
      const i = e && Ss(e);
      return ls[e] = i, i;
    }
  } else
    return e;
}, Wt = (e, t = !1) => {
  if (e._hasChildren)
    E(e, (s) => Wt(s, t), !0);
  else {
    const s = (
      /** @type {JSAnimation} */
      e
    );
    s.pause(), E(s, (n) => {
      const i = n.property, r = n.target, o = n._tweenType, l = n._inlineValue, u = We(l) || l === et;
      if (n._setter) {
        if (!t && !u) {
          if (ne(l, ue), ue.d) {
            const a = ue.d, c = n._numbers;
            for (let f = 0, _ = a.length; f < _; f++) c[f] = a[f];
          } else
            n._number = ue.n;
          n._setter(n.target, n._number, n);
        }
      } else if (o === D.OBJECT)
        !t && !u && (r[i] = l);
      else if (r[Qe])
        if (o === D.ATTRIBUTE)
          t || (u ? r.removeAttribute(i) : r.setAttribute(
            i,
            /** @type {String} */
            l
          ));
        else {
          const a = (
            /** @type {DOMTarget} */
            r.style
          );
          if (o === D.TRANSFORM) {
            const c = r[At];
            u ? delete c[i] : c[i] = l, n._renderTransforms && (Object.keys(c).length ? a.transform = Os(c) : a.removeProperty("transform"));
          } else
            u ? a.removeProperty(Ss(i)) : a[i] = l;
        }
      r[Qe] && s._tail === n && s.targets.forEach((a) => {
        a.getAttribute && a.getAttribute("style") === et && a.removeAttribute("style");
      });
    });
  }
  return e;
};
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
class Ls {
  /** @param {Number} [initTime] */
  constructor(t = 0) {
    this.deltaTime = 0, this._currentTime = t, this._lastTickTime = t, this._startTime = t, this._lastTime = t, this._frameDuration = je / kt, this._fps = kt, this._speed = 1, this._hasChildren = !1, this._head = null, this._tail = null;
  }
  get fps() {
    return this._fps;
  }
  set fps(t) {
    const s = +t, n = s < b ? b : s, i = je / n;
    n > Dt.frameRate && (Dt.frameRate = n), this._fps = n, this._frameDuration = i;
  }
  get speed() {
    return this._speed;
  }
  set speed(t) {
    const s = +t;
    this._speed = s < b ? b : s;
  }
  /**
   * @param  {Number} time
   * @return {tickModes}
   */
  requestTick(t) {
    const s = this._frameDuration, n = t - this._lastTickTime, i = s * 0.25, r = i < 4 ? i : 4;
    return n + r < s ? G.NONE : (this._lastTickTime = n >= s ? t - n % s : t, G.AUTO);
  }
  /**
   * @param  {Number} time
   * @return {Number}
   */
  computeDeltaTime(t) {
    const s = t - this._lastTime;
    return this.deltaTime = s, this._lastTime = t, s;
  }
}
/**
 * Anime.js - animation - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const Ge = {
  animation: null,
  update: ie
}, yn = (e) => {
  let t = Ge.animation;
  return t || (t = {
    duration: b,
    computeDeltaTime: ie,
    _offset: 0,
    _delay: 0,
    _head: null,
    _tail: null
  }, Ge.animation = t, Ge.update = () => {
    e.forEach((s) => {
      for (let n in s) {
        const i = s[n], r = i._head;
        if (r) {
          const o = r._valueType, l = o === g.COMPLEX || o === g.COLOR ? w(r._fromNumbers) : null;
          let u = r._fromNumber, a = i._tail;
          for (; a && a !== r; ) {
            if (l)
              for (let c = 0, f = a._numbers.length; c < f; c++) l[c] += a._numbers[c];
            else
              u += a._number;
            a = a._prevAdd;
          }
          r._toNumber = u, r._toNumbers = l;
        }
      }
    }), St(t, 1, 1, 0, G.FORCE);
  }), t;
};
/**
 * Anime.js - engine - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const Ms = Ie ? requestAnimationFrame : setImmediate, vn = Ie ? cancelAnimationFrame : clearImmediate;
class bn extends Ls {
  /** @param {Number} [initTime] */
  constructor(t) {
    super(t), this.useDefaultMainLoop = !0, this.pauseOnDocumentHidden = !0, this.defaults = Dt, this.paused = !0, this.reqId = 0;
  }
  update() {
    const t = this._currentTime = tt();
    if (this.requestTick(t)) {
      this.computeDeltaTime(t);
      const s = this._speed, n = this._fps;
      let i = (
        /** @type {Tickable} */
        this._head
      );
      for (; i; ) {
        const r = i._next;
        i.paused ? (Fe(this, i), this._hasChildren = !!this._tail, i._running = !1, i.completed && !i._cancelled && i.cancel()) : Me(
          i,
          (t - i._startTime) * i._speed * s,
          0,
          // !muteCallbacks
          0,
          // !internalRender
          i._fps < n ? i.requestTick(t) : G.AUTO
        ), i = r;
      }
      Ge.update();
    }
  }
  wake() {
    return this.useDefaultMainLoop && !this.reqId && (this.requestTick(tt()), this.reqId = Ms(Fs)), this;
  }
  pause() {
    if (this.reqId)
      return this.paused = !0, Cn();
  }
  resume() {
    if (this.paused)
      return this.paused = !1, E(this, (t) => t.resetTime()), this.wake();
  }
  // Getter and setter for speed
  get speed() {
    return this._speed * (x.timeScale === 1 ? 1 : je);
  }
  set speed(t) {
    const s = t * x.timeScale;
    this._speed !== s && (this._speed = s, E(this, (n) => n.speed = n._speed));
  }
  // Getter and setter for timeUnit
  get timeUnit() {
    return x.timeScale === 1 ? "ms" : "s";
  }
  set timeUnit(t) {
    const n = t === "s", i = n ? 1e-3 : 1;
    if (x.timeScale !== i) {
      x.timeScale = i, x.tickThreshold = 200 * i;
      const r = n ? 1e-3 : je;
      this.defaults.duration *= r, this._speed *= r;
    }
  }
  // Getter and setter for precision
  get precision() {
    return x.precision;
  }
  set precision(t) {
    x.precision = t;
  }
}
const V = /* @__PURE__ */ (() => {
  const e = new bn(tt());
  return Ie && (Cs.engine = e, ut.addEventListener("visibilitychange", () => {
    e.pauseOnDocumentHidden && (ut.hidden ? e.pause() : e.resume());
  })), e;
})(), Fs = () => {
  V._head ? (V.reqId = Ms(Fs), V.update()) : V.reqId = 0;
}, Cn = () => (vn(
  /** @type {NodeJS.Immediate & Number} */
  V.reqId
), V.reqId = 0, V);
/**
 * Anime.js - animation - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const Et = {
  /** @type {TweenReplaceLookups} */
  _rep: /* @__PURE__ */ new WeakMap(),
  /** @type {TweenAdditiveLookups} */
  _add: /* @__PURE__ */ new Map()
}, Kt = (e, t, s = "_rep") => {
  const n = Et[s];
  let i = n.get(e);
  return i || (i = {}, n.set(e, i)), i[t] ? i[t] : i[t] = {
    _head: null,
    _tail: null
  };
}, Sn = (e, t) => e._isOverridden || e._absoluteStartTime > t._absoluteStartTime, Rt = (e) => {
  e._isOverlapped = 1, e._isOverridden = 1, e._changeDuration = b, e._currentTime = b;
}, Vs = (e, t) => {
  const s = e._composition;
  if (s === B.replace) {
    const n = e._absoluteStartTime;
    Ve(t, e, Sn, "_prevRep", "_nextRep");
    const i = e._prevRep;
    if (i) {
      const r = i.parent, o = i._absoluteEndTime;
      if (
        // Check if the previous tween is from a different animation
        e.parent.id !== r.id && // Check if the animation has loops
        r.iterationCount > 1 && // Check if _absoluteChangeEndTime of last loop overlaps the current tween
        o + (r.duration - r.iterationDuration) > n
      ) {
        Rt(i);
        let a = i._prevRep;
        for (; a && a.parent.id === r.id; )
          Rt(a), a = a._prevRep;
      }
      const l = e._absoluteUpdateStartTime;
      if (o > l) {
        const a = i._startTime, c = o - (a + i._updateDuration), f = N(l - c - a, 12);
        i._changeDuration = f, i._currentTime = f, i._isOverlapped = 1, f < b && Rt(i);
      }
      const u = e.parent.parent;
      if (!u || u !== r.parent) {
        let a = !0;
        if (E(r, (c) => {
          c._isOverlapped || (a = !1);
        }), a) {
          const c = r.parent;
          if (c) {
            let f = !0;
            E(c, (_) => {
              _ !== r && E(_, (h) => {
                h._isOverlapped || (f = !1);
              });
            }), f && c.cancel();
          } else
            r.cancel();
        }
      }
    }
  } else if (s === B.blend) {
    const n = Kt(e.target, e.property, "_add"), i = yn(Et._add);
    let r = n._head;
    r || (r = { ...e }, r._composition = B.replace, r._updateDuration = b, r._startTime = 0, r._numbers = w(e._fromNumbers), r._number = 0, r._next = null, r._prev = null, Ve(n, r), Ve(i, r));
    const o = e._toNumber;
    if (e._fromNumber = r._fromNumber - o, e._toNumber = 0, e._numbers = w(e._fromNumbers), e._number = 0, r._fromNumber = o, e._toNumbers.length) {
      const l = w(e._toNumbers);
      l.forEach((u, a) => {
        e._fromNumbers[a] = r._fromNumbers[a] - u, e._toNumbers[a] = 0;
      }), r._fromNumbers = l;
    }
    Ve(n, e, null, "_prevAdd", "_nextAdd");
  }
  return e;
}, ws = (e) => {
  const t = e._composition;
  if (t !== B.none) {
    const s = e.target, n = e.property, o = Et._rep.get(s)[n];
    if (Fe(o, e, "_prevRep", "_nextRep"), t === B.blend) {
      const l = Et._add, u = l.get(s);
      if (!u) return;
      const a = u[n], c = Ge.animation;
      Fe(a, e, "_prevAdd", "_nextAdd");
      const f = a._head;
      if (f && f === a._tail) {
        Fe(a, f, "_prevAdd", "_nextAdd"), Fe(c, f);
        let _ = !0;
        for (let h in u)
          if (u[h]._head) {
            _ = !1;
            break;
          }
        _ && l.delete(s);
      }
    }
  }
  return e;
}, us = (e, t, s) => {
  let n = !1;
  return E(t, (i) => {
    const r = i.target;
    if (e.includes(r)) {
      const o = i.property, l = i._tweenType, u = Us(s, r, l);
      (!u || u && u === o) && (i.parent._tail === i && i._tweenType === D.TRANSFORM && i._prev && i._prev._tweenType === D.TRANSFORM && (i._prev._renderTransforms = 1), Fe(t, i), ws(i), n = !0);
    }
  }, !0), n;
}, Bs = (e, t, s) => {
  const n = (
    /** @type {Renderable|typeof engine} **/
    t || V
  );
  let i;
  if (n._hasChildren) {
    let r = 0;
    E(n, (o) => {
      if (!o._hasChildren)
        if (i = us(
          e,
          /** @type {JSAnimation} */
          o,
          s
        ), i && !o._head)
          o.cancel(), Fe(n, o);
        else {
          const u = o._offset + o._delay + o.duration;
          u > r && (r = u);
        }
      o._head ? Bs(e, o, s) : o._hasChildren = !1;
    }, !0), y(
      /** @type {Renderable} */
      n.iterationDuration
    ) || (n.iterationDuration = r);
  } else
    i = us(
      e,
      /** @type {JSAnimation} */
      n,
      s
    );
  i && !n._head && (n._hasChildren = !1, /** @type {Renderable} */
  n.cancel && n.cancel());
};
/**
 * Anime.js - timer - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const cs = (e) => (e.paused = !0, e.began = !1, e.completed = !1, e), qt = (e) => (e._cancelled && (e._hasChildren ? E(e, qt) : E(e, (t) => {
  t._composition !== B.none && Vs(t, Kt(t.target, t.property));
}), e._cancelled = 0), e);
let fs = 0;
const Rn = (e, t) => e._priority > t._priority;
class Gt extends Ls {
  /**
   * @param {TimerParams} [parameters]
   * @param {Timeline} [parent]
   * @param {Number} [parentPosition]
   */
  constructor(t = {}, s = null, n = 0) {
    super(0), ++fs;
    const {
      id: i,
      delay: r,
      duration: o,
      reversed: l,
      alternate: u,
      loop: a,
      loopDelay: c,
      autoplay: f,
      frameRate: _,
      playbackRate: h,
      priority: C,
      onComplete: T,
      onLoop: U,
      onPause: _e,
      onBegin: J,
      onBeforeUpdate: re,
      onUpdate: $
    } = t, oe = s ? 0 : V._lastTickTime, A = s ? s.defaults : x.defaults, ae = (
      /** @type {Number} */
      we(r) || y(r) ? A.delay : +r
    ), me = we(o) || y(o) ? 1 / 0 : +o, pe = P(a, A.loop), Te = P(c, A.loopDelay);
    let Ne = pe === !0 || pe === 1 / 0 || /** @type {Number} */
    pe < 0 ? 1 / 0 : (
      /** @type {Number} */
      pe + 1
    ), ge = 0;
    s ? ge = n : (V.reqId || V.requestTick(tt()), ge = (V._lastTickTime - V._startTime) * x.timeScale), this.id = y(i) ? fs : i, this.parent = s, this.duration = Ot((me + Te) * Ne - Te) || b, this.backwards = !1, this.paused = !0, this.began = !1, this.completed = !1, this.onBegin = J || A.onBegin, this.onBeforeUpdate = re || A.onBeforeUpdate, this.onUpdate = $ || A.onUpdate, this.onLoop = U || A.onLoop, this.onPause = _e || A.onPause, this.onComplete = T || A.onComplete, this.iterationDuration = me, this.iterationCount = Ne, this._autoplay = s ? !1 : P(f, A.autoplay), this._offset = ge, this._delay = ae, this._loopDelay = Te, this._iterationTime = 0, this._currentIteration = 0, this._resolve = ie, this._running = !1, this._reversed = +P(l, A.reversed), this._reverse = this._reversed, this._cancelled = 0, this._alternate = P(u, A.alternate), this._prev = null, this._next = null, this._lastTickTime = oe, this._startTime = oe, this._lastTime = oe, this._fps = P(_, A.frameRate), this._speed = P(h, A.playbackRate), this._priority = +P(C, 1);
  }
  get cancelled() {
    return !!this._cancelled;
  }
  set cancelled(t) {
    t ? this.cancel() : this.reset(!0).play();
  }
  get currentTime() {
    return ce(N(this._currentTime, x.precision), -this._delay, this.duration);
  }
  set currentTime(t) {
    const s = this.paused;
    this.pause().seek(+t), s || this.resume();
  }
  get iterationCurrentTime() {
    return ce(N(this._iterationTime, x.precision), 0, this.iterationDuration);
  }
  set iterationCurrentTime(t) {
    this.currentTime = this.iterationDuration * this._currentIteration + t;
  }
  get progress() {
    return ce(N(this._currentTime / this.duration, 10), 0, 1);
  }
  set progress(t) {
    this.currentTime = this.duration * t;
  }
  get iterationProgress() {
    return ce(N(this._iterationTime / this.iterationDuration, 10), 0, 1);
  }
  set iterationProgress(t) {
    const s = this.iterationDuration;
    this.currentTime = s * this._currentIteration + s * t;
  }
  get currentIteration() {
    return this._currentIteration;
  }
  set currentIteration(t) {
    this.currentTime = this.iterationDuration * ce(+t, 0, this.iterationCount - 1);
  }
  get reversed() {
    return !!this._reversed;
  }
  set reversed(t) {
    t ? this.reverse() : this.play();
  }
  get speed() {
    return super.speed;
  }
  set speed(t) {
    super.speed = t, this.resetTime();
  }
  /**
   * @param  {Boolean} [softReset]
   * @return {this}
   */
  reset(t = !1) {
    return qt(this), this._reversed && !this._reverse && (this.reversed = !1), this._iterationTime = this.iterationDuration, Me(this, 0, 1, ~~t, G.FORCE), cs(this), this._hasChildren && E(this, cs), this;
  }
  /**
   * @param  {Boolean} internalRender
   * @return {this}
   */
  init(t = !1) {
    this.fps = this._fps, this.speed = this._speed, !t && this._hasChildren && Me(this, this.duration, 1, ~~t, G.FORCE), this.reset(t);
    const s = this._autoplay;
    return s === !0 ? this.resume() : s && !y(
      /** @type {ScrollObserver} */
      s.linked
    ) && s.link(this), this;
  }
  /** @return {this} */
  resetTime() {
    const t = 1 / (this._speed * V._speed);
    return this._startTime = tt() - (this._currentTime + this._delay) * t, this;
  }
  /** @return {this} */
  pause() {
    return this.paused ? this : (this.paused = !0, this.onPause(this), this);
  }
  /** @return {this} */
  resume() {
    return this.paused ? (this.paused = !1, this.duration <= b && !this._hasChildren ? Me(this, b, 0, 0, G.FORCE) : (this._running || (Ve(V, this, Rn), V._hasChildren = !0, this._running = !0), this.resetTime(), this._startTime -= 12, V.wake()), this) : this;
  }
  /** @return {this} */
  restart() {
    return this.reset().resume();
  }
  /**
   * @param  {Number} time
   * @param  {Boolean|Number} [muteCallbacks]
   * @param  {Boolean|Number} [internalRender]
   * @return {this}
   */
  seek(t, s = 0, n = 0) {
    qt(this), this.completed = !1;
    const i = this.paused;
    return this.paused = !0, Me(this, t + this._delay, ~~s, ~~n, G.AUTO), i ? this : this.resume();
  }
  /** @return {this} */
  alternate() {
    const t = this._reversed, s = this.iterationCount, n = this.iterationDuration, i = s === 1 / 0 ? dn($t / n) : s;
    return this._reversed = +(this._alternate && !(i % 2) ? t : !t), s === 1 / 0 ? this.iterationProgress = this._reversed ? 1 - this.iterationProgress : this.iterationProgress : this.seek(n * i - this._currentTime), this.resetTime(), this;
  }
  /** @return {this} */
  play() {
    return this._reversed && this.alternate(), this.resume();
  }
  /** @return {this} */
  reverse() {
    return this._reversed || this.alternate(), this.resume();
  }
  // TODO: Move all the animation / tweens / children related code to Animation / Timeline
  /** @return {this} */
  cancel() {
    return this._hasChildren ? E(this, (t) => t.cancel(), !0) : E(this, ws), this._cancelled = 1, this.pause();
  }
  /**
   * @param  {Number} newDuration
   * @return {this}
   */
  stretch(t) {
    const s = this.duration, n = Ke(t);
    if (s === n) return this;
    const i = t / s, r = t <= b;
    return this.duration = r ? b : n, this.iterationDuration = r ? b : Ke(this.iterationDuration * i), this._offset *= i, this._delay *= i, this._loopDelay *= i, this;
  }
  /**
    * Cancels the timer by seeking it back to 0 and reverting the attached scroller if necessary
    * @return {this}
    */
  revert() {
    Me(this, 0, 1, 0, G.AUTO);
    const t = (
      /** @type {ScrollObserver} */
      this._autoplay
    );
    return t && t.linked && t.linked === this && t.revert(), this.cancel();
  }
  /**
    * Imediatly completes the timer, cancels it and triggers the onComplete callback
    * @param  {Boolean|Number} [muteCallbacks]
    * @return {this}
    */
  complete(t = 0) {
    return this.seek(this.duration, t).cancel();
  }
  /**
   * @typedef {this & {then: null}} ResolvedTimer
   */
  /**
   * @param  {Callback<ResolvedTimer>} [callback]
   * @return Promise<this>
   */
  then(t = ie) {
    const s = this.then, n = () => {
      this.then = null, t(
        /** @type {ResolvedTimer} */
        this
      ), this.then = s, this._resolve = ie;
    };
    return new Promise((i) => (this._resolve = () => i(n()), this.completed && this._resolve(), this));
  }
}
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
function ds(e) {
  const t = nt(e) ? rn.root.querySelectorAll(e) : e;
  if (t instanceof NodeList || t instanceof HTMLCollection) return t;
}
function Xt(e) {
  if (We(e)) return (
    /** @type {TargetsArray} */
    []
  );
  if (!Ie) return (
    /** @type {JSTargetsArray} */
    st(e) && e.flat(1 / 0) || [e]
  );
  if (st(e)) {
    const s = e.flat(1 / 0), n = [];
    for (let i = 0, r = s.length; i < r; i++) {
      const o = s[i];
      if (!We(o)) {
        const l = ds(o);
        if (l)
          for (let u = 0, a = l.length; u < a; u++) {
            const c = l[u];
            if (!We(c)) {
              let f = !1;
              for (let _ = 0, h = n.length; _ < h; _++)
                if (n[_] === c) {
                  f = !0;
                  break;
                }
              f || n.push(c);
            }
          }
        else {
          let u = !1;
          for (let a = 0, c = n.length; a < c; a++)
            if (n[a] === o) {
              u = !0;
              break;
            }
          u || n.push(o);
        }
      }
    }
    return n;
  }
  const t = ds(e);
  return t ? (
    /** @type {DOMTargetsArray} */
    Array.from(t)
  ) : (
    /** @type {TargetsArray} */
    [e]
  );
}
function Nn(e) {
  const t = Xt(e), s = t.length;
  for (let n = 0; n < s; n++) {
    const i = t[n];
    if (!i[ss]) {
      i[ss] = !0;
      const r = Rs(i);
      /** @type {DOMTarget} */
      (i.nodeType || r) && (i[Qe] = !0, i[vs] = r, i[At] = {});
    }
  }
  return t;
}
/**
 * Anime.js - core - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const Vt = { deg: 1, rad: 180 / Ht, turn: 360 }, hs = {}, _s = (e, t, s, n = !1) => {
  const i = t.u, r = t.n;
  if (t.t === g.UNIT && i === s)
    return t;
  const o = r + i + s, l = hs[o];
  if (!y(l) && !n)
    t.n = l;
  else {
    let u;
    if (i in Vt)
      u = r * Vt[i] / Vt[s];
    else {
      const c = (
        /** @type {DOMTarget} */
        e.cloneNode()
      ), f = e.parentNode, _ = f && f !== ut ? f : ut.body;
      _.appendChild(c);
      const h = c.style;
      h.width = 100 + i;
      const C = (
        /** @type {HTMLElement} */
        c.offsetWidth || 100
      );
      h.width = 100 + s;
      const T = (
        /** @type {HTMLElement} */
        c.offsetWidth || 100
      ), U = C / T;
      _.removeChild(c), u = U * r;
    }
    t.n = u, hs[o] = u;
  }
  return t.t, g.UNIT, t.u = s, t;
};
/**
 * Anime.js - easings - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const xe = (e) => e;
/**
 * Anime.js - easings - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const at = (e = 1.68) => (t) => ze(t, +e), Jt = {
  in: (e) => (t) => e(t),
  out: (e) => (t) => 1 - e(1 - t),
  inOut: (e) => (t) => t < 0.5 ? e(t * 2) / 2 : 1 - e(t * -2 + 2) / 2,
  outIn: (e) => (t) => t < 0.5 ? (1 - e(1 - t * 2)) / 2 : (e(t * 2 - 1) + 1) / 2
}, Dn = Ht / 2, ms = Ht * 2, ps = {
  [et]: at,
  Quad: at(2),
  Cubic: at(3),
  Quart: at(4),
  Quint: at(5),
  /** @type {EasingFunction} */
  Sine: (e) => 1 - fn(e * Dn),
  /** @type {EasingFunction} */
  Circ: (e) => 1 - un(1 - e * e),
  /** @type {EasingFunction} */
  Expo: (e) => e ? ze(2, 10 * e - 10) : 0,
  /** @type {EasingFunction} */
  Bounce: (e) => {
    let t, s = 4;
    for (; e < ((t = ze(2, --s)) - 1) / 11; ) ;
    return 1 / ze(4, 3 - s) - 7.5625 * ze((t * 3 - 2) / 22 - e, 2);
  },
  /** @type {BackEasing} */
  Back: (e = 1.7) => (t) => (+e + 1) * t * t * t - +e * t * t,
  /** @type {ElasticEasing} */
  Elastic: (e = 1, t = 0.3) => {
    const s = ce(+e, 1, 10), n = ce(+t, b, 2), i = n / ms * hn(1 / s), r = ms / n;
    return (o) => o === 0 || o === 1 ? o : -s * ze(2, -10 * (1 - o)) * cn((1 - o - i) * r);
  }
}, wt = /* @__PURE__ */ (() => {
  const e = { linear: xe, none: xe };
  for (let t in Jt)
    for (let s in ps) {
      const n = ps[s], i = Jt[t];
      e[t + s] = /** @type {EasingFunctionWithParams|EasingFunction} */
      s === et || s === "Back" || s === "Elastic" ? (r, o) => i(
        /** @type {EasingFunctionWithParams} */
        n(r, o)
      ) : i(
        /** @type {EasingFunction} */
        n
      );
    }
  return (
    /** @type {EasesFunctions} */
    e
  );
})(), _t = { linear: xe, none: xe }, En = (e) => {
  if (_t[e]) return _t[e];
  if (e.indexOf("(") <= -1) {
    const s = (
      /** @type {EasingFunction} */
      Jt[e] || e.includes("Back") || e.includes("Elastic") ? (
        /** @type {EasingFunctionWithParams} */
        wt[e]()
      ) : wt[e]
    );
    return s ? _t[e] = s : xe;
  } else {
    const t = e.slice(0, -1).split("("), s = (
      /** @type {EasingFunctionWithParams} */
      wt[t[0]]
    );
    return s ? _t[e] = s(...t[1].split(",")) : xe;
  }
}, Ts = ["steps(", "irregular(", "linear(", "cubicBezier("], Yt = (e) => {
  if (nt(e)) {
    for (let s = 0, n = Ts.length; s < n; s++)
      if (Re(e, Ts[s]))
        return console.warn(`String syntax for \`ease: "${e}"\` has been removed from the core and replaced by importing and passing the easing function directly: \`ease: ${e}\``), xe;
  }
  return we(e) ? e : nt(e) ? En(
    /** @type {String} */
    e
  ) : xe;
};
/**
 * Anime.js - animation - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const m = zt(), p = zt(), Ze = {}, mt = { func: null }, pt = { func: null }, Tt = [null], He = [null, null], gt = { to: null };
let An = 0, gs = 0, Oe, he;
const On = (e, t) => {
  const s = {};
  if (st(e)) {
    const n = [].concat(.../** @type {DurationKeyframes} */
    e.map((i) => Object.keys(i))).filter(vt);
    for (let i = 0, r = n.length; i < r; i++) {
      const o = n[i], l = (
        /** @type {DurationKeyframes} */
        e.map((u) => {
          const a = {};
          for (let c in u) {
            const f = (
              /** @type {TweenPropValue} */
              u[c]
            );
            vt(c) ? c === o && (a.to = f) : a[c] = f;
          }
          return a;
        })
      );
      s[o] = /** @type {ArraySyntaxValue} */
      l;
    }
  } else {
    const n = (
      /** @type {Number} */
      P(t.duration, x.defaults.duration)
    );
    Object.keys(e).map((r) => ({ o: parseFloat(r) / 100, p: e[r] })).sort((r, o) => r.o - o.o).forEach((r) => {
      const o = r.o, l = r.p;
      for (let u in l)
        if (vt(u)) {
          let a = (
            /** @type {Array} */
            s[u]
          );
          a || (a = s[u] = []);
          const c = o * n;
          let f = a.length, _ = a[f - 1];
          const h = { to: l[u] };
          let C = 0;
          for (let T = 0; T < f; T++)
            C += a[T].duration;
          f === 1 && (h.from = _.to), l.ease && (h.ease = l.ease), h.duration = c - (f ? C : 0), a.push(h);
        }
      return r;
    });
    for (let r in s) {
      const o = (
        /** @type {Array} */
        s[r]
      );
      let l;
      for (let u = 0, a = o.length; u < a; u++) {
        const c = o[u], f = c.ease;
        c.ease = l || void 0, l = f;
      }
      o[0].duration || o.shift();
    }
  }
  return s;
};
class xn extends Gt {
  /**
   * @param {TargetsParam} targets
   * @param {AnimationParams} parameters
   * @param {Timeline} [parent]
   * @param {Number} [parentPosition]
   * @param {Boolean} [fastSet=false]
   * @param {Number} [index=0]
   * @param {TargetsArray} [allTargets]
   */
  constructor(t, s, n, i, r = !1, o = 0, l) {
    super(
      /** @type {TimerParams & AnimationParams} */
      s,
      n,
      i
    ), this._head, this._tail, ++gs;
    const u = Nn(t), a = u.length, c = (
      /** @type {AnimationParams} */
      s.keyframes
    ), f = (
      /** @type {AnimationParams} */
      c ? As(On(
        /** @type {DurationKeyframes} */
        c,
        s
      ), s) : s
    ), {
      id: _,
      delay: h,
      duration: C,
      ease: T,
      playbackEase: U,
      modifier: _e,
      composition: J,
      onRender: re
    } = f, $ = n ? n.defaults : x.defaults, oe = P(T, $.ease), A = P(U, $.playbackEase), ae = A ? Yt(A) : null, me = !y(
      /** @type {Spring} */
      oe.ease
    ), pe = me ? (
      /** @type {Spring} */
      oe.ease
    ) : P(T, ae ? "linear" : $.ease), Te = me ? (
      /** @type {Spring} */
      oe.settlingDuration
    ) : P(C, $.duration), Ne = P(h, $.delay), ge = _e || $.modifier, Be = y(J) && a >= je ? B.none : y(J) ? $.composition : J, $e = this._offset + (n ? n._offset : 0);
    me && (oe.parent = this);
    let O = NaN, L = NaN, De = 0, k = 0;
    for (let d = 0; d < a; d++) {
      const S = u[d], Y = o || d, Q = l || u;
      let Pe = NaN, ke = NaN;
      for (let j in f)
        if (vt(j)) {
          const q = Is(S, j), Ee = xs(S, j), ee = Us(j, S, q);
          let R = f[j];
          const Z = st(R);
          if (r && !Z && (He[0] = R, He[1] = R, R = He), Z) {
            const M = (
              /** @type {Array} */
              R.length
            ), z = !lt(R[0]);
            M === 2 && z ? (gt.to = /** @type {TweenParamValue} */
            /** @type {unknown} */
            R, Tt[0] = gt, Oe = Tt) : M > 2 && z ? (Oe = [], R.forEach((te, W) => {
              W ? W === 1 ? (He[1] = te, Oe.push(He)) : Oe.push(te) : He[0] = te;
            })) : Oe = /** @type {Array.<TweenKeyValue>} */
            R;
          } else
            Tt[0] = R, Oe = Tt;
          let ye = null, H = null, fe = NaN, ve = 0, Ue = 0;
          for (let M = Oe.length; Ue < M; Ue++) {
            const z = Oe[Ue];
            lt(z) ? he = z : (gt.to = /** @type {TweenParamValue} */
            z, he = gt), mt.func = null, pt.func = null;
            const te = Se(P(he.composition, Be), S, Y, Q, null, null), W = Zt(te) ? te : B[te];
            !ye && W !== B.none && (ye = Kt(S, ee));
            const qe = ye ? ye._tail : null, le = n && qe && qe.parent.parent === n ? qe : H, be = Se(he.to, S, Y, Q, mt, le);
            let I;
            lt(be) && !y(be.to) ? (he = be, I = be.to) : I = be;
            const Ce = Se(he.from, S, Y, Q, pt, le), F = he.ease || pe, Ae = Se(F, S, Y, Q, null, le), de = we(Ae) || nt(Ae) ? Ae : F, Xe = !y(de) && !y(
              /** @type {Spring} */
              de.ease
            ), ct = Xe ? (
              /** @type {Spring} */
              de.ease
            ) : de, ft = Xe ? (
              /** @type {Spring} */
              de.settlingDuration
            ) : Se(P(he.duration, M > 1 ? Se(Te, S, Y, Q, null, le) / M : Te), S, Y, Q, null, le), Je = Se(P(he.delay, Ue ? 0 : Ne), S, Y, Q, null, le), Ye = he.modifier || ge, Le = !y(Ce), it = !y(I), rt = st(I), $s = rt || Le && it, ks = H ? ve : 0, xt = H ? ve + Je : Je, It = N($e + xt, 12), qs = N($e + ks, 12);
            !k && (Le || rt) && (k = 1);
            let se = H;
            if (W !== B.none) {
              let v = ye._head;
              for (; v && v._absoluteStartTime <= It; )
                if (v._isOverridden || (se = v), v = v._nextRep, v && v._absoluteStartTime >= It)
                  for (; v; )
                    Rt(v), v = v._nextRep;
            }
            if ($s) {
              ne(rt ? Se(I[0], S, Y, Q, pt, le) : Ce, m), ne(rt ? Se(I[1], S, Y, Q, mt, le) : I, p);
              const v = ot(S, ee, q, Ze);
              m.t === g.NUMBER && (se ? se._valueType === g.UNIT && (m.t = g.UNIT, m.u = se._unit) : (ne(
                v,
                ue
              ), ue.t === g.UNIT && (m.t = g.UNIT, m.u = ue.u)));
            } else
              it ? ne(I, p) : H ? as(H, p) : ne(n && se && se.parent.parent === n ? se._value : ot(S, ee, q, Ze), p), Le ? ne(Ce, m) : H ? as(H, m) : ne(n && se && se.parent.parent === n ? se._value : ot(S, ee, q, Ze), m);
            if (m.o && (m.n = Ct(
              se ? se._toNumber : ne(
                ot(S, ee, q, Ze),
                ue
              ).n,
              m.n,
              m.o
            )), p.o && (p.n = Ct(m.n, p.n, p.o)), m.t !== p.t) {
              if (m.t === g.COMPLEX || p.t === g.COMPLEX) {
                const v = m.t === g.COMPLEX ? m : p, X = m.t === g.COMPLEX ? p : m;
                X.t = g.COMPLEX, X.s = w(v.s), X.d = v.d.map(() => X.n);
              } else if (m.t === g.UNIT || p.t === g.UNIT) {
                const v = m.t === g.UNIT ? m : p, X = m.t === g.UNIT ? p : m;
                X.t = g.UNIT, X.u = v.u;
              } else if (m.t === g.COLOR || p.t === g.COLOR) {
                const v = m.t === g.COLOR ? m : p, X = m.t === g.COLOR ? p : m;
                X.t = g.COLOR, X.d = v.d.map(() => 0);
              }
            }
            if (m.u !== p.u) {
              let v = p.u ? m : p;
              v = _s(
                /** @type {DOMTarget} */
                S,
                v,
                p.u ? p.u : m.u,
                !1
              );
            }
            if (p.d && m.d && p.d.length !== m.d.length) {
              const v = m.d.length > p.d.length ? m : p, X = v === m ? p : m;
              X.d = v.d.map((Ln, ts) => y(X.d[ts]) ? 0 : X.d[ts]), X.s = w(v.s);
            }
            const Pt = N(+ft || b, 12);
            let Qt = Ze[ee];
            We(Qt) || (Ze[ee] = null);
            const Xs = Ee ? Ee.set : null;
            ve = N(xt + Pt, 12);
            const dt = m.d, jt = p.d, es = p.s, K = {
              parent: this,
              id: An++,
              property: ee,
              target: S,
              _value: null,
              _toFunc: mt.func,
              _fromFunc: pt.func,
              _ease: Yt(ct),
              _fromNumbers: dt ? w(dt) : ht,
              _toNumbers: jt ? w(jt) : ht,
              _strings: es ? w(es) : ht,
              _fromNumber: m.n,
              _toNumber: p.n,
              _numbers: dt ? w(dt) : ht,
              // For additive tween and animatables
              _number: m.n,
              // For additive tween and animatables
              _unit: p.u,
              _modifier: Ye,
              _currentTime: 0,
              _startTime: xt,
              _delay: +Je,
              _updateDuration: Pt,
              _changeDuration: Pt,
              _absoluteStartTime: It,
              _absoluteUpdateStartTime: qs,
              _absoluteEndTime: N($e + ve, 12),
              _hasFromValue: Le || rt ? 1 : 0,
              // NOTE: Investigate bit packing to stores ENUM / BOOL
              _tweenType: q,
              _setter: Xs,
              _valueType: p.t,
              _composition: W,
              _isOverlapped: 0,
              _isOverridden: 0,
              _renderTransforms: 0,
              _inlineValue: Qt,
              _prevRep: null,
              // For replaced tween
              _nextRep: null,
              // For replaced tween
              _prevAdd: null,
              // For additive tween
              _nextAdd: null,
              // For additive tween
              _prev: null,
              _next: null
            };
            W !== B.none && Vs(K, ye);
            const Ut = K._valueType;
            if (Ut === g.COMPLEX)
              K._value = Ps(K, 1, -1);
            else if (Ut === g.UNIT)
              K._value = `${Ye(K._toNumber)}${K._unit}`;
            else if (Ut === g.COLOR) {
              const v = p.d;
              K._value = `rgba(${N(v[0], 0)},${N(v[1], 0)},${N(v[2], 0)},${v[3]})`;
            } else
              K._value = Ye(K._toNumber);
            isNaN(fe) && (fe = K._startTime), H = K, De++, Ve(this, K);
          }
          (isNaN(L) || fe < L) && (L = fe), (isNaN(O) || ve > O) && (O = ve), q === D.TRANSFORM && (Pe = De - Ue, ke = De);
        }
      if (!isNaN(Pe)) {
        let j = 0;
        E(this, (q) => {
          j >= Pe && j < ke && (q._renderTransforms = 1, q._composition === B.blend && E(Ge.animation, (Ee) => {
            Ee.id === q.id && (Ee._renderTransforms = 1);
          })), j++;
        });
      }
    }
    a || console.warn("No target found. Make sure the element you're trying to animate is accessible before creating your animation."), L ? (E(this, (d) => {
      d._startTime - d._delay || (d._delay -= L), d._startTime -= L;
    }), O -= L) : L = 0, O || (O = b, this.iterationCount = 0), this.targets = u, this.id = y(_) ? gs : _, this.duration = O === b ? b : Ot((O + this._loopDelay) * this.iterationCount - this._loopDelay) || b, this.onRender = re || $.onRender, this._ease = ae, this._delay = L, this.iterationDuration = O, !this._autoplay && k && this.onRender(this);
  }
  /**
   * @param  {Number} newDuration
   * @return {this}
   */
  stretch(t) {
    const s = this.duration;
    if (s === Ke(t)) return this;
    const n = t / s;
    return E(this, (i) => {
      i._updateDuration = Ke(i._updateDuration * n), i._changeDuration = Ke(i._changeDuration * n), i._currentTime *= n, i._delay *= n, i._startTime *= n, i._absoluteStartTime *= n, i._absoluteUpdateStartTime *= n, i._absoluteEndTime *= n;
    }), super.stretch(t);
  }
  /**
   * @return {this}
   */
  refresh() {
    return E(this, (t) => {
      const s = t._toFunc, n = t._fromFunc;
      (s || n) && (n ? (ne(n(), m), m.u !== t._unit && t.target[Qe] && _s(
        /** @type {DOMTarget} */
        t.target,
        m,
        t._unit,
        !0
      ), t._fromNumbers = w(m.d), t._fromNumber = m.n) : s && (ne(ot(t.target, t.property, t._tweenType), ue), t._fromNumbers = w(ue.d), t._fromNumber = ue.n), s && (ne(s(), p), t._toNumbers = w(p.d), t._strings = w(p.s), t._toNumber = p.o ? Ct(t._fromNumber, p.n, p.o) : p.n));
    }), this.duration === b && this.restart(), this;
  }
  /**
   * Cancel the animation and revert all the values affected by this animation to their original state
   * @return {this}
   */
  revert() {
    return super.revert(), Wt(this);
  }
  /**
   * @typedef {this & {then: null}} ResolvedJSAnimation
   */
  /**
   * @param  {Callback<ResolvedJSAnimation>} [callback]
   * @return Promise<this>
   */
  then(t) {
    return super.then(t);
  }
}
/**
 * Anime.js - timeline - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
const In = (e, t) => {
  if (Re(t, "<")) {
    const s = t[1] === "<", n = (
      /** @type {Tickable} */
      e._tail
    ), i = n ? n._offset + n._delay : 0;
    return s ? i : i + n.duration;
  }
}, yt = (e, t) => {
  let s = e.iterationDuration;
  if (s === b && (s = 0), y(t)) return s;
  if (Zt(+t)) return +t;
  const n = (
    /** @type {String} */
    t
  ), i = e ? e.labels : null, r = !We(i), o = In(e, n), l = !y(o), u = sn.exec(n);
  if (u) {
    const a = u[0], c = n.split(a), f = r && c[0] ? i[c[0]] : s, _ = l ? o : r ? f : s, h = +c[1];
    return Ct(_, h, a[0]);
  } else
    return l ? o : r ? y(i[n]) ? s : i[n] : s;
};
/**
 * Anime.js - timeline - ESM
 * @version v4.5.0
 * @license MIT
 * @copyright 2026 - Julian Garnier
 */
function Pn(e) {
  return Ot((e.iterationDuration + e._loopDelay) * e.iterationCount - e._loopDelay) || b;
}
function Bt(e, t, s, n, i, r) {
  const l = Zt(e.duration) && /** @type {Number} */
  e.duration <= b ? s - b : s;
  t.composition && Me(t, l, 1, 1, G.AUTO);
  const u = n ? new xn(
    n,
    /** @type {AnimationParams} */
    e,
    t,
    l,
    !1,
    i,
    r
  ) : new Gt(
    /** @type {TimerParams} */
    e,
    t,
    l
  );
  return t.composition && u.init(!0), Ve(t, u), E(t, (a) => {
    const f = a._offset + a._delay + a.duration;
    f > t.iterationDuration && (t.iterationDuration = f);
  }), t.duration = Pn(t), t;
}
let ys = 0;
class Un extends Gt {
  /**
   * @param {TimelineParams} [parameters]
   */
  constructor(t = {}) {
    super(
      /** @type {TimerParams&TimelineParams} */
      t,
      null,
      0
    ), ++ys, this.id = y(t.id) ? ys : t.id, this.duration = 0, this.labels = {};
    const s = t.defaults, n = x.defaults;
    this.defaults = s ? As(s, n) : n, this.composition = P(t.composition, !0), this.onRender = t.onRender || n.onRender;
    const i = P(t.playbackEase, n.playbackEase);
    this._ease = i ? Yt(i) : null, this.iterationDuration = 0;
  }
  /**
   * @overload
   * @param {TargetsParam} a1
   * @param {AnimationParams} a2
   * @param {TimelinePosition|StaggerFunction<Number|String>|TweakRegister} [a3]
   * @return {this}
   *
   * @overload
   * @param {TimerParams} a1
   * @param {TimelinePosition} [a2]
   * @return {this}
   *
   * @param {TargetsParam|TimerParams} a1
   * @param {TimelinePosition|AnimationParams} a2
   * @param {TimelinePosition|StaggerFunction<Number|String>|TweakRegister} [a3]
   */
  add(t, s, n) {
    const i = lt(s), r = lt(t);
    if (i || r) {
      if (this._hasChildren = !0, i) {
        const o = (
          /** @type {AnimationParams} */
          s
        ), l = n && /** @type {TweakRegister} */
        n.type === "Stagger" && x.editor, u = we(n) ? n : null;
        if (u || l) {
          const a = Xt(
            /** @type {TargetsParam} */
            t
          ), c = this.duration, f = this.iterationDuration, _ = o.id;
          let h = 0;
          a.length;
          const C = u || x.editor.resolveStagger(
            /** @type {TweakRegister} */
            n.defaultValue
          );
          a.forEach((T) => {
            const U = { ...o };
            this.duration = c, this.iterationDuration = f, y(_) || (U.id = _ + "-" + h);
            const _e = yt(this, C(T, h, a, null, this));
            Bt(
              U,
              this,
              _e,
              T,
              h,
              a
            ), h++;
          });
        } else {
          const a = o, c = n && /** @type {*} */
          n.type ? (
            /** @type {*} */
            n.defaultValue
          ) : n;
          Bt(
            a,
            this,
            yt(this, c),
            /** @type {TargetsParam} */
            t
          );
        }
      } else
        Bt(
          /** @type TimerParams */
          t,
          this,
          yt(this, s)
        );
      return this.composition && this.init(!0), this;
    }
  }
  /**
   * @overload
   * @param {Tickable} [synced]
   * @param {TimelinePosition} [position]
   * @return {this}
   *
   * @overload
   * @param {globalThis.Animation} [synced]
   * @param {TimelinePosition} [position]
   * @return {this}
   *
   * @overload
   * @param {WAAPIAnimation} [synced]
   * @param {TimelinePosition} [position]
   * @return {this}
   *
   * @param {Tickable|WAAPIAnimation|globalThis.Animation} [synced]
   * @param {TimelinePosition} [position]
   */
  sync(t, s) {
    if (y(t) || t && y(t.pause)) return this;
    t.pause();
    const n = +/** @type {globalThis.Animation} */
    (t.effect ? (
      /** @type {globalThis.Animation} */
      t.effect.getTiming().duration
    ) : (
      /** @type {Tickable} */
      t.duration
    ));
    return !y(t) && !y(
      /** @type {WAAPIAnimation} */
      t.persist
    ) && (t.persist = !0), this.add(t, { currentTime: [0, n], duration: n, delay: 0, ease: "linear", playbackEase: "linear" }, s);
  }
  /**
   * @param  {TargetsParam} targets
   * @param  {AnimationParams} parameters
   * @param  {TimelinePosition|StaggerFunction<Number|String>|TweakRegister} [position]
   * @return {this}
   */
  set(t, s, n) {
    return y(s) ? this : (s.duration = b, s.composition = B.replace, this.add(t, s, n));
  }
  /**
   * @param {Callback<Timer>} callback
   * @param {TimelinePosition} [position]
   * @return {this}
   */
  call(t, s) {
    return y(t) || t && !we(t) ? this : this.add({ duration: 0, delay: 0, onComplete: () => t(this) }, s);
  }
  /**
   * @param {String} labelName
   * @param {TimelinePosition} [position]
   * @return {this}
   *
   */
  label(t, s) {
    return y(t) || t && !nt(t) ? this : (this.labels[t] = yt(this, s), this);
  }
  /**
   * @param  {TargetsParam} targets
   * @param  {String} [propertyName]
   * @return {this}
   */
  remove(t, s) {
    return Bs(Xt(t), this, s), this;
  }
  /**
   * @param  {Number} newDuration
   * @return {this}
   */
  stretch(t) {
    const s = this.duration;
    if (s === Ke(t)) return this;
    const n = t / s, i = this.labels;
    E(this, (r) => r.stretch(r.duration * n));
    for (let r in i) i[r] *= n;
    return super.stretch(t);
  }
  /**
   * @return {this}
   */
  refresh() {
    return E(this, (t) => {
      /** @type {JSAnimation} */
      t.refresh && t.refresh();
    }), this;
  }
  /**
   * @return {this}
   */
  revert() {
    return super.revert(), E(this, (t) => t.revert, !0), Wt(this);
  }
  /**
   * @typedef {this & {then: null}} ResolvedTimeline
   */
  /**
   * @param  {Callback<ResolvedTimeline>} [callback]
   * @return Promise<this>
   */
  then(t) {
    return super.then(t);
  }
}
const Mn = (e) => new Un(e).init();
export {
  Mn as c
};
