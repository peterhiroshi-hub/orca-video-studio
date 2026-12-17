/* Bundled offline from IcestoneTech/video-studio-core@5ca5eb4efe173fb2ae0727c2acf8ad6dd751238e (@ovs/workbench-ui) */
import { ao as wt, ap as _t, aq as It, ar as Et, as as Tt, MATH_EXPLAINER_TEMPLATES as mt, at as Ot, D as Mt, getMathExplainerTemplate as ut, au as At, av as Pt, aw as Ft, ax as dt, ay as Rt, az as at, aA as yt, aB as zt, aC as $t, aD as Dt, ag as Lt, an as Bt, am as Ut, ac as Vt, aE as Ht, aF as Gt, aG as Kt, aH as Zt, aI as qe, a3 as qt } from "./core-schema.js";
import { g as Wt, u as Yt, b as Xt, a as Qt, S as Jt, N as ea } from "./workbench-components.js";
import { r as l, j as e } from "./react-vendor.js";
import { o as ft, s as ge, a as pt, d as ta, n as aa } from "./zod-vendor.js";
import { o as st, M as ht, P as bt, m as xt, g as sa, n as na } from "./ovs-engines.js";
const vt = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], ia = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, oa = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function la(n) {
  return wt(n) || ia.test(n);
}
const ra = ft({
  timecode: ge().trim().min(1).max(40).optional(),
  label: ge().trim().min(1).max(240)
}).strict(), da = ft({
  title: ge().trim().min(1).max(160),
  lutLabel: ge().trim().min(1).max(120).optional(),
  lutId: ge().trim().min(1).max(80).optional(),
  bpm: aa().finite().positive().max(300).optional(),
  pacing: ge().trim().min(1).max(120).optional(),
  budgetLabel: ge().trim().min(1).max(80).optional(),
  hook0to3s: ge().trim().min(1).max(400),
  midBeats: pt(ta([ge().trim().min(1).max(240), ra])).max(12).optional(),
  ctaEndcard: ge().trim().min(1).max(240).optional(),
  activeSimPreferences: pt(ge().trim().min(1).max(160)).max(5).optional(),
  scopeTag: ge().trim().min(1).max(80).optional()
}).strict();
function ca(n) {
  let t;
  try {
    t = JSON.parse(n);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const o = t, m = o.budgetLabel ?? (typeof o.budgetUsd == "number" && Number.isFinite(o.budgetUsd) ? `$${o.budgetUsd.toFixed(2)}` : typeof o.budget == "number" && Number.isFinite(o.budget) ? `$${o.budget.toFixed(2)}` : o.budget), u = {
    title: o.title,
    ...o.lutLabel !== void 0 || o.cinematicLut !== void 0 ? { lutLabel: o.lutLabel ?? o.cinematicLut } : {},
    ...o.lutId !== void 0 ? { lutId: o.lutId } : {},
    ...o.bpm !== void 0 ? { bpm: o.bpm } : {},
    ...o.pacing !== void 0 ? { pacing: o.pacing } : {},
    ...m !== void 0 ? { budgetLabel: m } : {},
    hook0to3s: o.hook0to3s ?? o.hook,
    ...o.midBeats !== void 0 || o.beats !== void 0 ? { midBeats: o.midBeats ?? o.beats } : {},
    ...o.ctaEndcard !== void 0 ? { ctaEndcard: o.ctaEndcard } : {},
    ...o.activeSimPreferences !== void 0 || o.rememberedPreferences !== void 0 ? {
      activeSimPreferences: o.activeSimPreferences ?? o.rememberedPreferences
    } : {},
    ...o.scopeTag !== void 0 ? { scopeTag: o.scopeTag } : {}
  }, i = da.safeParse(u);
  return i.success ? i.data : null;
}
function ma(n) {
  if (typeof n != "string") return;
  const t = n.trim();
  return oa.test(t) ? t : void 0;
}
function nt(n, t) {
  if (typeof n != "string") return;
  const o = n.trim();
  return o.length > 0 && o.length <= t ? o : void 0;
}
function ua(n) {
  let t;
  try {
    t = JSON.parse(n);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const o = t, m = nt(
    o.contactSheetPngPath,
    4096
  ), u = ma(
    o.contactSheetPreviewDataUrl ?? o.previewDataUrl
  ), i = nt(o.videoPath, 4096), g = nt(o.scopeTag, 80);
  let f = o;
  if (o.report && typeof o.report == "object" && !Array.isArray(o.report))
    f = o.report;
  else {
    const {
      contactSheetPngPath: h,
      contactSheetPreviewDataUrl: N,
      previewDataUrl: y,
      videoPath: p,
      scopeTag: E,
      ...A
    } = o;
    f = A;
  }
  const C = It.safeParse(f);
  return C.success ? {
    report: C.data,
    ...m ? { contactSheetPngPath: m } : {},
    ...u ? { contactSheetPreviewDataUrl: u } : {},
    ...i ? { videoPath: i } : {},
    ...g ? { scopeTag: g } : {}
  } : null;
}
const pa = /^\s*```ovs-treatment\s*$/, ha = /^\s*```ovs-aesthetic-report\s*$/, ba = /^\s*```\s*$/;
function za(n) {
  const t = n.split(/\r\n?|\n/), o = [];
  let m = [];
  const u = () => {
    const g = m.join(`
`);
    m = [], g.trim().length > 0 && o.push({ kind: "markdown", text: g });
  };
  let i = 0;
  for (; i < t.length; ) {
    const g = t[i], f = pa.test(g), C = !f && ha.test(g);
    if (!f && !C) {
      m.push(g), i += 1;
      continue;
    }
    const h = i, N = [];
    i += 1;
    let y = !1;
    for (; i < t.length; ) {
      if (ba.test(t[i])) {
        y = !0, i += 1;
        break;
      }
      N.push(t[i]), i += 1;
    }
    if (!y) {
      m.push(...t.slice(h, i));
      continue;
    }
    const p = N.join(`
`);
    if (f) {
      const E = ca(p);
      if (E) {
        u(), o.push({
          kind: "treatment",
          rawBlock: p,
          data: E
        });
        continue;
      }
    } else {
      const E = ua(p);
      if (E) {
        u(), o.push({
          kind: "aesthetic-report",
          rawBlock: p,
          data: E
        });
        continue;
      }
    }
    m.push(...t.slice(h, i));
  }
  return u(), o;
}
function $a(n) {
  const t = n.filter((m) => m.status === "ADOPTED").slice(0, _t);
  return t.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${t.map(
    (m) => `- [${m.scopeTag}] ${m.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function Da(n) {
  return Et(n);
}
function La(n, t) {
  return Tt(n, t);
}
const gt = Object.freeze([
  {
    id: "ovs_tpl_kinetic_title",
    name: "Kinetic Title Reveal",
    format: "ovs_native_template",
    category: "typography",
    description: "Animated commercial headline + Straight-Alpha accent bar.",
    requiredPlugins: [],
    params: [
      { id: "headline", name: "Headline Text", kind: "text", defaultValue: "BUILT FOR SPEED", required: !0 },
      { id: "subheadline", name: "Subheadline Text", kind: "text", defaultValue: "ORCA VIDEO STUDIO" },
      { id: "primaryColor", name: "Headline Color", kind: "color", defaultValue: "#F8FAFC" },
      { id: "accentColor", name: "Accent Bar Color", kind: "color", defaultValue: "#38BDF8" },
      { id: "fontSize", name: "Headline Size (px)", kind: "number", defaultValue: 92, min: 24, max: 240 },
      { id: "transparentBg", name: "Transparent Background", kind: "boolean", defaultValue: !0 }
    ]
  },
  {
    id: "ovs_tpl_brand_lower_third",
    name: "Brand Lower Third",
    format: "ovs_native_template",
    category: "lower-third",
    description: "Broadcast speaker lower-third card with accent rail.",
    requiredPlugins: [],
    params: [
      { id: "speakerName", name: "Speaker Name", kind: "text", defaultValue: "ALEX CHEN", required: !0 },
      { id: "speakerRole", name: "Title / Role", kind: "text", defaultValue: "HEAD OF PRODUCT DESIGN" },
      { id: "brandColor", name: "Brand Accent Color", kind: "color", defaultValue: "#A78BFA" },
      { id: "textColor", name: "Text Color", kind: "color", defaultValue: "#EEF2FF" },
      { id: "offsetX", name: "Horizontal Inset (px)", kind: "number", defaultValue: 96, min: 0, max: 600 },
      { id: "showAccentRail", name: "Show Accent Rail", kind: "boolean", defaultValue: !0 }
    ]
  },
  {
    id: "ovs_tpl_product_callout",
    name: "Product Feature Callout",
    format: "ovs_native_template",
    category: "callout",
    description: "Spec callout badge with animated target pulse dot.",
    requiredPlugins: [],
    params: [
      { id: "featureTitle", name: "Feature Title", kind: "text", defaultValue: "ANODIZED TITANIUM SHELL", required: !0 },
      { id: "badgeLabel", name: "Badge Tag", kind: "text", defaultValue: "NEW" },
      { id: "accentColor", name: "Callout Accent Color", kind: "color", defaultValue: "#34D399" },
      { id: "anchorX", name: "Target X (0-1)", kind: "number", defaultValue: 0.62, min: 0.05, max: 0.95 },
      { id: "anchorY", name: "Target Y (0-1)", kind: "number", defaultValue: 0.42, min: 0.05, max: 0.95 },
      { id: "showPulse", name: "Animate Target Pulse", kind: "boolean", defaultValue: !0 }
    ]
  },
  {
    id: "ovs_tpl_kpi_badge",
    name: "Commercial KPI Badge",
    format: "ovs_native_template",
    category: "data-badge",
    description: "Animated count-up KPI metric pill for commercial decks.",
    requiredPlugins: [],
    params: [
      { id: "metricTarget", name: "Metric Value", kind: "number", defaultValue: 10, required: !0, min: 0, max: 1e6 },
      { id: "metricSuffix", name: "Metric Suffix", kind: "text", defaultValue: "x FASTER" },
      { id: "metricLabel", name: "Metric Subtitle", kind: "text", defaultValue: "REAL-TIME WEBGPU RENDER" },
      { id: "accentColor", name: "Badge Accent Color", kind: "color", defaultValue: "#FBBF24" },
      { id: "animateCountUp", name: "Animate Count-Up", kind: "boolean", defaultValue: !0 }
    ]
  },
  {
    id: "ovs_tpl_brand_wipe",
    name: "Branded Directional Wipe",
    format: "ovs_native_template",
    category: "transition",
    description: "Two-tone branded transition wipe with Straight-Alpha edges.",
    requiredPlugins: [],
    params: [
      { id: "primaryColor", name: "Primary Sweep Color", kind: "color", defaultValue: "#38BDF8", required: !0 },
      { id: "secondaryColor", name: "Secondary Sweep Color", kind: "color", defaultValue: "#0F172A" },
      { id: "brandMarkText", name: "Center Sweep Label", kind: "text", defaultValue: "ORCA" },
      { id: "stripeWidthRatio", name: "Lead Stripe Ratio", kind: "number", defaultValue: 0.18, min: 0.05, max: 0.5 },
      { id: "reverseDirection", name: "Reverse Sweep Direction", kind: "boolean", defaultValue: !1 }
    ]
  },
  {
    id: "ovs_tpl_logo_endcard",
    name: "Logo Lockup & CTA Endcard",
    format: "ovs_native_template",
    category: "endcard",
    description: "Closing brand slate with logo media slot and CTA button.",
    requiredPlugins: [],
    params: [
      { id: "brandName", name: "Brand Wordmark", kind: "text", defaultValue: "ORCA VIDEO STUDIO", required: !0 },
      { id: "ctaText", name: "Call To Action", kind: "text", defaultValue: "START CREATING TODAY" },
      { id: "primaryColor", name: "Primary Brand Color", kind: "color", defaultValue: "#38BDF8" },
      { id: "backgroundColor", name: "Slate Backdrop Color", kind: "color", defaultValue: "#0C0E13" },
      { id: "logoMediaUri", name: "Logo Asset URI", kind: "media", defaultValue: "ovs://media/brand-logo.png" },
      { id: "solidBackdrop", name: "Opaque Endcard Backdrop", kind: "boolean", defaultValue: !0 }
    ]
  }
]), Ba = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Ua = Object.freeze([
  {
    id: "pack_orca_hardware_launch",
    label: "Orca Titanium Launch Pack (SKU + Brand Palette)",
    summary: "Strict Product SKU + Brand Cyan/Slate Palette Lock",
    assets: [
      {
        id: "asset_orca_chassis_sku",
        kind: "product_sku",
        name: "Orca Studio Chassis SKU",
        description: "Anodized titanium studio hardware unit with cyan status ring",
        canonicalTraitTokens: [
          "anodized titanium shell",
          "chamfered bevels",
          "subtle cyan rim glow"
        ],
        referenceUris: ["ovs://assets/orca-chassis-hero.png"],
        framingAnchor: "product_hero",
        seedAnchor: 4201
      },
      {
        id: "asset_orca_brand_palette",
        kind: "brand_palette",
        name: "Orca Dark Studio Palette",
        description: "Primary dark obsidian and cyan studio lighting palette",
        canonicalTraitTokens: ["dark cyclorama", "clean specular highlights"],
        referenceUris: [],
        brandHexColors: ["#0C0E13", "#38BDF8", "#EEF2FF"]
      }
    ],
    locks: [
      {
        id: "lock_project_orca_sku",
        assetId: "asset_orca_chassis_sku",
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      },
      {
        id: "lock_project_orca_palette",
        assetId: "asset_orca_brand_palette",
        scope: "project",
        strength: "guided",
        weight: 0.85,
        enabled: !0
      }
    ]
  },
  {
    id: "pack_creator_host_portrait",
    label: "Brand Spokesperson Pack (Character + Warm Studio)",
    summary: "Strict Character Identity + Warm Editorial Look",
    assets: [
      {
        id: "asset_host_maya",
        kind: "character",
        name: "Maya — Brand Host",
        description: "Editorial host in tailored navy jacket, soft key light",
        canonicalTraitTokens: [
          "tailored navy blazer",
          "warm key light",
          "natural confident expression"
        ],
        referenceUris: ["ovs://assets/host-maya-front.png"],
        framingAnchor: "medium",
        seedAnchor: 7104
      },
      {
        id: "asset_warm_studio_palette",
        kind: "brand_palette",
        name: "Warm Editorial Palette",
        description: "Amber highlight and charcoal shadow brand palette",
        canonicalTraitTokens: ["warm tungsten accent", "matte film blacks"],
        referenceUris: [],
        brandHexColors: ["#181412", "#F59E0B", "#F8FAFC"]
      }
    ],
    locks: [
      {
        id: "lock_project_host_maya",
        assetId: "asset_host_maya",
        scope: "project",
        strength: "strict",
        weight: 0.95,
        enabled: !0
      },
      {
        id: "lock_project_warm_palette",
        assetId: "asset_warm_studio_palette",
        scope: "project",
        strength: "guided",
        weight: 0.8,
        enabled: !0
      }
    ]
  }
]);
function Va(n, t = 120, o = 48e3) {
  const m = Math.max(1, Math.min(30, n)), u = Math.max(60, Math.min(200, t)), i = Math.round(m * o), g = new Float32Array(i), f = Math.round(60 / u * o), C = Math.round(0.025 * o);
  for (let h = 0; h < i; h += f) {
    const N = Math.min(i, h + C);
    for (let y = h; y < N; y += 1) {
      const p = 1 - (y - h) / C, E = (y - h) / o;
      g[y] = 0.85 * p * Math.sin(2 * Math.PI * 120 * E);
    }
  }
  return g;
}
function Ha({
  open: n,
  report: t,
  defaultScopeTag: o = "current-style",
  onClose: m,
  onSubmitTasteCorrection: u
}) {
  const [i, g] = l.useState(""), [f, C] = l.useState(
    "current_style"
  ), [h, N] = l.useState(!1), [y, p] = l.useState(null), [E, A] = l.useState(null);
  if (!n) return null;
  const P = f === "global" ? "global" : o.trim() || "current-style", F = (I) => {
    const j = !!y;
    p(null), A(null), g((k) => {
      const S = k.trim();
      if (j || !S || vt.includes(S))
        return I;
      const w = `${S}；${I}`;
      return w.length <= 140 ? w : I;
    });
  }, $ = async (I) => {
    I.preventDefault(), p(null), A(null);
    const j = i.trim();
    if (!j) {
      p("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (j.length > 140) {
      p("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (la(j)) {
      p("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    N(!0);
    try {
      const k = await u({
        directive: j,
        scopeMode: f,
        scopeTag: P,
        report: t
      });
      if (k && !k.ok) {
        p("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      A("已沉淀到团队品味经验并派发局部返修"), g("");
    } catch (k) {
      p(
        k instanceof Error ? k.message : "提交品味纠偏失败，请检查输入。"
      );
    } finally {
      N(!1);
    }
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-taste-popover",
      "data-testid": "taste-correction-popover",
      role: "region",
      "aria-label": "品味纠偏并沉淀到团队经验",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-taste-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: "✨ 1-Click 品味纠偏并沉淀经验" }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "ovs-taste-popover-close",
              "aria-label": "关闭品味纠偏",
              onClick: m,
              children: "✕"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: vt.map((I) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${i.trim() === I ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${I}`,
            onClick: () => F(I),
            children: I
          },
          I
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (I) => void $(I), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: i,
              disabled: h,
              onChange: (I) => {
                g(I.target.value), y && p(null), E && A(null);
              },
              placeholder: "输入一句审美/节奏纠偏，如：字卡更克制靠边"
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-taste-scope-row", role: "radiogroup", "aria-label": "经验沉淀范围", children: [
            /* @__PURE__ */ e.jsxs("label", { className: "ovs-taste-scope-option", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "radio",
                  name: "ovs-taste-scope",
                  value: "current_style",
                  checked: f === "current_style",
                  onChange: () => C("current_style")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "仅当前风格题材" })
            ] }),
            /* @__PURE__ */ e.jsxs("label", { className: "ovs-taste-scope-option", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "radio",
                  name: "ovs-taste-scope",
                  value: "global",
                  checked: f === "global",
                  onChange: () => C("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          y && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: y }),
          E && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: E }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-submit-row", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "taste-correction-submit",
              disabled: h,
              children: h ? "正在沉淀并派发…" : "沉淀经验并立即返修"
            }
          ) })
        ] })
      ]
    }
  );
}
function Ga({
  generationCard: n,
  locale: t,
  open: o,
  connectedMemberCount: m = 0,
  project: u,
  activeClip: i,
  activeGraph: g,
  luts: f,
  onToggleOpen: C,
  onUpdateColorGrade: h,
  onUpdateLut3d: N,
  onUpdateAudioMix: y,
  onSnapCutsToBeats: p,
  onApplyMotionTemplate: E,
  onSetClipTransition: A,
  onApplyCommercialMotion: P,
  onClearCommercialMotion: F,
  onApplyMotion3D: $,
  onClearMotion3D: I,
  onApplyProgrammaticMotion: j,
  onClearProgrammaticMotion: k,
  manimProbe: S = null,
  onApplyMathExplainer: w,
  onClearMathExplainer: L,
  onUpdateSubtitleCue: U
}) {
  const [T, ee] = l.useState(
    gt[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [Y, _] = l.useState("in"), [X, q] = l.useState("circleopen"), [te, ne] = l.useState(0.6), [Q, H] = l.useState("kinetic_title"), [W, R] = l.useState(
    st[0].defaultParams.title
  ), [ie, G] = l.useState(
    st[0].defaultParams.subtitle
  ), [c, oe] = l.useState(320), [le, Ne] = l.useState("#38BDF8"), B = ht[0], [ae, re] = l.useState(B.id), [de, fe] = l.useState(
    B.defaultScene.headline
  ), [ue, pe] = l.useState(
    B.defaultScene.subtitle
  ), [he, be] = l.useState(
    B.defaultScene.accentColor
  ), [K, xe] = l.useState(
    B.defaultScene.cameraOrbitDeg
  ), [O, se] = l.useState(
    B.defaultPostprocessing
  ), x = bt[0], [z, J] = l.useState(x.id), [me, ye] = l.useState(
    x.defaultParams.title
  ), [we, Be] = l.useState(
    x.defaultParams.subtitle
  ), [Re, ze] = l.useState(x.defaultParams.bpm), [_e, Ce] = l.useState(
    x.defaultParams.accentColor
  ), ve = mt[0], [Ie, Ee] = l.useState(ve.id), [r, M] = l.useState(
    ve.defaultScene.title
  ), [D, V] = l.useState(
    ve.defaultScene.subtitle
  ), [Pe, Fe] = l.useState(
    ve.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Ue, ke] = l.useState(
    ve.defaultScene.accentColor
  ), Xe = (a) => {
    Ee(a);
    const b = ut(a);
    M(b.defaultScene.title), V(b.defaultScene.subtitle), Fe(
      b.defaultScene.equations[0] ?? b.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), ke(b.defaultScene.accentColor);
  }, Qe = (a) => {
    re(a);
    const b = xt(a);
    fe(b.defaultScene.headline), pe(b.defaultScene.subtitle), be(b.defaultScene.accentColor), xe(b.defaultScene.cameraOrbitDeg), se(b.defaultPostprocessing);
  }, Je = (a) => {
    J(a);
    const b = na(a);
    ye(b.defaultParams.title), Be(b.defaultParams.subtitle), ze(b.defaultParams.bpm), Ce(b.defaultParams.accentColor);
  }, et = (a) => {
    H(a);
    const b = sa(a);
    R(b.defaultParams.title), G(b.defaultParams.subtitle), oe(b.defaultParams.kpiValue), Ne(b.defaultParams.accentColor);
  }, Te = g?.nodes.find((a) => a.kind === "color_grade"), je = g?.nodes.find((a) => a.kind === "lut_3d"), ce = Te && Te.kind === "color_grade" ? Te.params : Ot, tt = Wt(f), $e = u.audioMixSpec, De = $e && $e.targetLufs <= -15 ? -16 : -14, Ve = $e?.ducking.enabled ?? !0, Le = $e?.ducking.attenuationDb ?? -8, Oe = u.tracks.find((a) => a.kind === "subtitle"), He = Oe?.clips[0] ?? null, Me = He?.subtitleCues[0] ?? null, Ae = (a) => {
    !g || !Te || Te.kind !== "color_grade" || h(g.id, Te.id, {
      ...ce,
      ...a
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${o ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": o,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: C,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: o ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: t === "zh-CN" ? "Pro 检查器" : "Pro Inspector" })
            ]
          }
        ),
        o && /* @__PURE__ */ e.jsxs(
          "div",
          {
            id: "ovs-pro-inspector-body",
            className: "aio-pro-body",
            "data-testid": "pro-inspector-body",
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? m > 0 ? `已绑定 ${m} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : m > 0 ? `${m} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              n,
              i?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((a) => typeof i.metadata?.[a] == "string" ? /* @__PURE__ */ e.jsx("p", { children: i.metadata[a] }, a) : null)
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    ce.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: ce.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (a) => Ae({ exposure: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    ce.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: ce.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (a) => Ae({ contrast: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    ce.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: ce.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (a) => Ae({ saturation: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    ce.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: ce.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (a) => Ae({ temperature: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    ce.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: ce.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (a) => {
                        const b = Number(a.target.value);
                        Ae({ lift: [b, b, b] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    ce.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: ce.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (a) => {
                        const b = Number(a.target.value);
                        Ae({ gamma: [b, b, b] });
                      }
                    }
                  )
                ] }),
                je && je.kind === "lut_3d" && g && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: je.params.lutId ?? "__none__",
                        onChange: (a) => N(
                          g.id,
                          je.id,
                          a.target.value === "__none__" ? null : a.target.value,
                          je.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          tt.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.id, children: a.title }, a.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(je.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: je.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (a) => N(
                          g.id,
                          je.id,
                          je.params.lutId,
                          Number(a.target.value)
                        )
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "音频响度与节拍" : "Audio & Beats" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${De === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => y(-14, Ve, Le),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${De === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => y(-16, Ve, Le),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Ve,
                      onChange: (a) => y(
                        De,
                        a.target.checked,
                        Le
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Le,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: p,
                    children: "重新对齐音频节拍点"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs(
                "section",
                {
                  className: "aio-pro-group",
                  "data-testid": "pro-drawer-motion-transitions",
                  children: [
                    /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "动效与转场" : "Motion & Transitions" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-subblock", children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${Y === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => _("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${Y === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => _("out"),
                            children: t === "zh-CN" ? "出场转场" : "Transition Out"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "转场预设（14 种）" : "Transition Preset (14)" }),
                        /* @__PURE__ */ e.jsx(
                          "select",
                          {
                            className: "aio-text-input",
                            "data-testid": "pro-transition-preset-select",
                            value: X,
                            onChange: (a) => q(
                              a.target.value
                            ),
                            children: Mt.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.presetId, children: t === "zh-CN" ? `${a.displayNameZh} (${a.presetId})` : a.displayNameEn }, a.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          te.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: te,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (a) => ne(Number(a.target.value))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": "pro-transition-apply-btn",
                            disabled: !i,
                            onClick: () => {
                              i && A?.(i.id, Y, {
                                id: `tr_${i.id}_${Y}`,
                                presetId: X,
                                durationSec: te,
                                easing: "easeInOut"
                              });
                            },
                            children: t === "zh-CN" ? "应用转场" : "Apply"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            "data-testid": "pro-transition-clear-btn",
                            disabled: !i || !(Y === "in" ? i.transitionIn : i.transitionOut),
                            onClick: () => {
                              i && A?.(i.id, Y, null);
                            },
                            children: t === "zh-CN" ? "清除转场" : "Clear"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-subblock", children: [
                      /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: t === "zh-CN" ? "商业动效模板库（8 套）" : "Commercial Motion Templates (8)" }),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-pro-motion-gallery",
                          "data-testid": "pro-motion-template-gallery",
                          children: st.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Q === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${a.id}`,
                              onClick: () => et(a.id),
                              children: t === "zh-CN" ? a.nameZh : a.nameEn
                            },
                            a.id
                          ))
                        }
                      ),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "主标题 / 文案" : "Headline" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "pro-motion-param-title",
                            value: W,
                            onChange: (a) => R(a.target.value)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "副标题 / 说明" : "Subtitle" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "pro-motion-param-subtitle",
                            value: ie,
                            onChange: (a) => G(a.target.value)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                        /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                          /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "KPI 数值" : "KPI Value" }),
                          /* @__PURE__ */ e.jsx(
                            "input",
                            {
                              type: "number",
                              className: "aio-text-input",
                              "data-testid": "pro-motion-param-kpi",
                              min: 0,
                              max: 1e6,
                              value: c,
                              onChange: (a) => oe(Math.max(0, Number(a.target.value) || 0))
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "78px" }, children: [
                          /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "强调色" : "Accent" }),
                          /* @__PURE__ */ e.jsx(
                            "input",
                            {
                              type: "color",
                              className: "aio-color-input",
                              "data-testid": "pro-motion-param-accent",
                              value: le,
                              onChange: (a) => Ne(a.target.value)
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": "pro-motion-apply-btn",
                            disabled: !i,
                            onClick: () => {
                              i && P?.(i.id, Q, {
                                title: W.trim() || "ORCA VIDEO STUDIO",
                                subtitle: ie,
                                kpiValue: c,
                                accentColor: le
                              });
                            },
                            children: t === "zh-CN" ? "应用商业动效" : "Apply Motion"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            "data-testid": "pro-motion-clear-btn",
                            disabled: !i || !i.metadata?.commercialMotion,
                            onClick: () => {
                              i && F?.(i.id);
                            },
                            children: t === "zh-CN" ? "移除动效" : "Clear"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-pro-subblock",
                        "data-testid": "pro-drawer-3d-motion",
                        children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: t === "zh-CN" ? "3D 动效与后处理（4 套）" : "3D Motion & Postprocessing (4)" }),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ht.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${ae === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${a.id}`,
                              onClick: () => Qe(a.id),
                              children: t === "zh-CN" ? a.title : a.titleEn
                            },
                            a.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: de,
                                onChange: (a) => fe(a.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "3D 副标题" : "3D Subtitle" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "text",
                                  className: "aio-text-input",
                                  "data-testid": "pro-3d-subtitle",
                                  value: ue,
                                  onChange: (a) => pe(a.target.value)
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "光色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-3d-accent",
                                  value: he,
                                  onChange: (a) => be(a.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              K,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: K,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (a) => xe(Number(a.target.value))
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-pp-grid", "data-testid": "pro-3d-postprocessing-controls", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-bloom-toggle",
                                  checked: O.bloom.enabled,
                                  onChange: (a) => se((b) => ({
                                    ...b,
                                    bloom: { ...b.bloom, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                O.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            O.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: O.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (a) => se((b) => ({
                                  ...b,
                                  bloom: { ...b.bloom, intensity: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: O.glitch.enabled,
                                  onChange: (a) => se((b) => ({
                                    ...b,
                                    glitch: { ...b.glitch, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(O.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            O.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: O.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (a) => se((b) => ({
                                  ...b,
                                  glitch: { ...b.glitch, intensity: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: O.noise.enabled,
                                  onChange: (a) => se((b) => ({
                                    ...b,
                                    noise: { ...b.noise, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(O.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            O.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: O.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (a) => se((b) => ({
                                  ...b,
                                  noise: { ...b.noise, opacity: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: O.depthOfField.enabled,
                                  onChange: (a) => se((b) => ({
                                    ...b,
                                    depthOfField: {
                                      ...b.depthOfField,
                                      enabled: a.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                O.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            O.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: O.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (a) => se((b) => ({
                                  ...b,
                                  depthOfField: {
                                    ...b.depthOfField,
                                    bokehScale: Number(a.target.value)
                                  }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-vignette-toggle",
                                  checked: O.vignette.enabled,
                                  onChange: (a) => se((b) => ({
                                    ...b,
                                    vignette: { ...b.vignette, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(O.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            O.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: O.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (a) => se((b) => ({
                                  ...b,
                                  vignette: { ...b.vignette, darkness: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: O.godRays.enabled,
                                  onChange: (a) => se((b) => ({
                                    ...b,
                                    godRays: { ...b.godRays, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                O.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            O.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: O.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (a) => se((b) => ({
                                  ...b,
                                  godRays: { ...b.godRays, exposure: Number(a.target.value) }
                                }))
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": "pro-3d-apply-btn",
                                disabled: !i,
                                onClick: () => {
                                  if (!i) return;
                                  const a = xt(ae);
                                  $?.(i.id, {
                                    ...a.defaultScene,
                                    presetId: ae,
                                    headline: de.trim() || "ORCA STUDIO 3D",
                                    subtitle: ue,
                                    accentColor: he,
                                    cameraOrbitDeg: K,
                                    postprocessing: O
                                  });
                                },
                                children: t === "zh-CN" ? "应用 3D 动效" : "Apply 3D Motion"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": "pro-3d-clear-btn",
                                disabled: !i || !i.motion3D,
                                onClick: () => {
                                  i && I?.(i.id);
                                },
                                children: t === "zh-CN" ? "移除 3D" : "Clear 3D"
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-pro-subblock",
                        "data-testid": "pro-drawer-programmatic-motion",
                        children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: t === "zh-CN" ? "编程动效 (Motion Canvas · 4 套)" : "Programmatic Motion (Motion Canvas · 4)" }),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: bt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${z === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${a.id}`,
                              onClick: () => Je(a.id),
                              children: t === "zh-CN" ? a.title : a.titleEn
                            },
                            a.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: me,
                                onChange: (a) => ye(a.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "节拍 BPM" : "Beat BPM" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "number",
                                  className: "aio-text-input",
                                  "data-testid": "pro-programmatic-bpm",
                                  min: 40,
                                  max: 240,
                                  value: Re,
                                  onChange: (a) => ze(Math.max(40, Math.min(240, Number(a.target.value) || 120)))
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "主色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-programmatic-accent",
                                  value: _e,
                                  onChange: (a) => Ce(a.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": "pro-programmatic-apply-btn",
                                disabled: !i,
                                onClick: () => {
                                  i && j?.(i.id, z, {
                                    title: me.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: we,
                                    bpm: Re,
                                    accentColor: _e
                                  });
                                },
                                children: t === "zh-CN" ? "应用编程动效" : "Apply Programmatic"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": "pro-programmatic-clear-btn",
                                disabled: !i || !i.metadata?.programmaticMotion,
                                onClick: () => {
                                  i && k?.(i.id);
                                },
                                children: t === "zh-CN" ? "移除" : "Clear"
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-pro-subblock",
                        "data-testid": "pro-drawer-math-explainer",
                        children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: t === "zh-CN" ? "公式与架构动效（4 套）" : "Formula & Architecture Motion (4)" }),
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: `aio-manim-readiness-badge ${S?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": S?.healthy ? "true" : "false",
                              title: S?.healthy ? `Manim ${S.version ?? ""} (${S.binaryPath ?? "manim"})` : S?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: S?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: mt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ie === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${a.id}`,
                              onClick: () => Xe(a.id),
                              children: t === "zh-CN" ? a.title : a.titleEn
                            },
                            a.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "主标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-math-explainer-title",
                                value: r,
                                onChange: (a) => M(a.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "核心公式 / 节点说明" : "Equation / Note" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "text",
                                  className: "aio-text-input",
                                  "data-testid": "pro-math-explainer-equation",
                                  value: Pe,
                                  onChange: (a) => Fe(a.target.value)
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "主色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-math-explainer-accent",
                                  value: Ue,
                                  onChange: (a) => ke(a.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": "pro-math-explainer-apply-btn",
                                disabled: !i,
                                onClick: () => {
                                  if (!i) return;
                                  const a = ut(Ie), b = Pe.trim(), Ze = b ? [b, ...a.defaultScene.equations.slice(1)] : [...a.defaultScene.equations];
                                  w?.(i.id, {
                                    ...a.defaultScene,
                                    templateId: Ie,
                                    title: r.trim() || a.defaultScene.title,
                                    subtitle: D,
                                    equations: Ze,
                                    accentColor: Ue,
                                    preferManim: !0
                                  });
                                },
                                children: t === "zh-CN" ? "应用公式/架构动效" : "Apply Formula Motion"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": "pro-math-explainer-clear-btn",
                                disabled: !i || !i.mathExplainer,
                                onClick: () => {
                                  i && L?.(i.id);
                                },
                                children: t === "zh-CN" ? "移除" : "Clear"
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          className: "aio-text-input",
                          "data-testid": "pro-ae-template-select",
                          value: T,
                          onChange: (a) => ee(a.target.value),
                          children: gt.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.id, children: a.name }, a.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !i,
                          onClick: () => {
                            i && E(i.id, T);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    Oe && He && Me && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Me.text,
                          onChange: (a) => U(Oe.id, He.id, {
                            ...Me,
                            text: a.target.value
                          })
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const xa = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Ka({
  open: n,
  locale: t,
  projectName: o,
  orcaHostProbe: m,
  orcaConnection: u,
  orcaGroupTitle: i,
  discoveredBots: g,
  boundProjectPath: f,
  probing: C,
  onClose: h,
  onRecheckHost: N,
  onOpenOrcaApp: y,
  onImportTeam: p,
  onBindAndWatchProject: E,
  onCopyText: A
}) {
  const [P, F] = l.useState(null), [$, I] = l.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!n) return null;
  const j = m?.status ?? "not_installed", k = m?.installPluginCommand ?? At, S = f ?? u?.boundProjectPath ?? null, w = u?.liveSyncPhase ?? (S ? "watching" : "unbound"), L = g.filter((_) => _.origin === "orca_real_bot"), U = L.filter((_) => _.signals.explicitProjectBinding || _.linkState === "linked_ready"), T = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void y().then(F),
      children: "在 Orca 中打开"
    }
  ), ee = async () => {
    const _ = await A(k);
    F(
      _ ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${k}`
    );
  }, Y = async () => {
    let _ = S;
    if (_ || (_ = await E()), !_) return;
    const X = _, q = Pt({
      projectFilePath: X,
      projectName: o,
      userIntentZh: $.trim() || "请四位 Bot 协同优化当前视频工程"
    }), te = await A(q);
    F(
      te ? `已复制多 Bot 协作指令（已嵌入工程路径：${X}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": j,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: m?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: h,
              children: "×"
            }
          )
        ] }),
        j === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "安装 Orca 桌面端，解锁真实多 Bots 协同" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "当前未检测到本机 Orca 桌面端。",
            /* @__PURE__ */ e.jsx("strong", { children: "本地剪辑、调色、导出与 4 Bot 本地演示仍可 100% 离线使用" }),
            "，无需安装即可开始创作。"
          ] }),
          /* @__PURE__ */ e.jsxs("ol", { className: "aio-step-list", children: [
            /* @__PURE__ */ e.jsxs("li", { children: [
              "前往官方渠道安装并启动 Orca 桌面端（",
              /* @__PURE__ */ e.jsx("code", { children: "/Applications/Orca.app" }),
              "）"
            ] }),
            /* @__PURE__ */ e.jsxs("li", { children: [
              "安装视频工作台协同插件（保留 Orca 原生 ",
              /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
              " 权限确认）："
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: k }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void ee(),
                children: "复制命令"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-popover-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "orca-recheck-btn",
              disabled: C,
              onClick: N,
              children: C ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        j === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            T,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: C,
                onClick: N,
                children: C ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        j === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: k }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void ee(),
                children: "复制安装命令"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-popover-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "orca-recheck-btn",
              disabled: C,
              onClick: N,
              children: C ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        j === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: U.length > 0 ? xa[w] ?? w : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${L.length} 位本机/远端真实 Bot` }),
          i?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: t === "zh-CN" ? `已绑定 Orca 协作群「${i}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${i}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          U.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: U.map((_) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: _.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: _.isRemoteHost ? `远端 · ${_.hostLabel ?? _.server?.name ?? _.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: _.paused ? "暂停" : _.linkState === "linked_ready" && m?.runtimeReachable ? "在线" : "待命" })
          ] }, _.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: S ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: $,
                onChange: (_) => I(_.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            T,
            U.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: p, children: "导入 Orca 团队" }),
            !S && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  E().then((_) => {
                    _ && F(`已绑定并开启 Live Sync：${_}`);
                  });
                },
                children: "保存并监听工程文件"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void Y(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        P && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: P })
      ]
    }
  );
}
const va = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Ct = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function ga(n, t) {
  const o = n instanceof Error ? n.message : typeof n == "string" ? n : n != null ? String(n) : "", m = `${t ?? ""} ${o}`.replace(/`/g, "").trim(), u = m.toUpperCase(), i = m.toLowerCase();
  if (u.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (u.includes("UNTRUSTED_REPO_PATH") || u.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (u.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (u.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (u.includes("AUTH_REQUIRED") || i.includes("not logged into any github hosts") || i.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (u.includes("REMOTE_CONFLICT") || i.includes("non-fast-forward") || i.includes("fetch first") || i.includes("updates were rejected") || i.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (u.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (u.includes("INVALID_BRANCH_NAME"))
    return i.includes("directly from") || i.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (u.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (u.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (u.includes("ETIMEDOUT") || u.includes("ECONNREFUSED") || i.includes("timed out") || i.includes("timeout") || i.includes("could not resolve host") || i.includes("failed to connect") || i.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (u.includes("GH_COMMAND_FAILED") || u.includes("GIT_COMMAND_FAILED"))
    return i.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const g = o.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !g || Ct.test(g) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : g;
}
function Ke(n, t) {
  const o = t.repoSlug.trim(), m = t.commitMessage.trim(), u = t.branchName.trim();
  switch (n) {
    case "init_backup":
      return {
        ...m ? { commitMessage: m } : {},
        ...o ? { repoFullName: o } : {}
      };
    case "connect_repo":
      return {
        ...o ? { repoFullName: o } : {},
        ...m ? { commitMessage: m } : {}
      };
    case "commit_version":
      return {
        ...m ? { commitMessage: m } : {}
      };
    case "create_variant_branch":
      return {
        branchName: u || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: m || "剪辑方案评审 PR"
      };
  }
}
function Za({
  open: n,
  locale: t,
  githubBinding: o,
  boundProjectPath: m,
  busy: u,
  statusMessage: i,
  onClose: g,
  onBindProject: f,
  onRunAction: C
}) {
  const [h, N] = l.useState(o?.repoFullName ?? ""), [y, p] = l.useState("variant/warm-cut"), [E, A] = l.useState("保存当前剪辑版本"), P = l.useRef(o?.repoFullName);
  if (l.useEffect(() => {
    const S = o?.repoFullName;
    S && S !== P.current && (P.current = S, N((w) => w.trim().length === 0 ? S : w));
  }, [o?.repoFullName]), !n) return null;
  const F = o?.status ?? "not_connected", $ = o?.pendingChangeSummary ?? [], I = {
    repoSlug: h,
    commitMessage: E,
    branchName: y
  }, j = o?.repoFullName ? `ovs-offline://github.com/${o.repoFullName}` : null, k = i ? Ct.test(i) ? ga(i) : i.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": F,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: va[F] ?? F })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: g,
              children: "×"
            }
          )
        ] }),
        F === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "需要本机 GitHub CLI 认证" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: o?.authGuidanceText ? o.authGuidanceText.replace(/`/g, "") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                "请在终端运行 ",
                /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }),
                " ",
                "完成官方登录。工作台绝不采集、输入或保存任何明文 Token。"
              ] }) }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-cmd-box", children: /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }) })
            ]
          }
        ),
        !m && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-onboarding-card aio-github-guide",
            "data-testid": "github-two-step-guide",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第一步：保存独立工程目录" }),
                /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
                  "将工程保存到专属文件夹（默认位于",
                  " ",
                  /* @__PURE__ */ e.jsx("code", { children: "~/Documents/OrcaVideoStudio/项目名/" }),
                  "），自动配置",
                  " ",
                  /* @__PURE__ */ e.jsx("code", { children: ".gitignore" }),
                  " 排除大型媒体文件并开启实时同步。"
                ] }),
                f && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: u,
                    onClick: () => void f(),
                    children: u ? "正在打开保存框…" : "保存独立工程目录"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第二步：连接或创建 GitHub 仓库" }),
                /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
                  "保存完成后，填写下方 ",
                  /* @__PURE__ */ e.jsx("code", { children: "owner/repo" }),
                  " ",
                  "即可绑定已有仓库或自动创建私有仓库并推送版本。"
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          m && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: m,
                children: m
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: o?.repoFullName ?? "未关联" })
          ] }),
          j && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: j })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: o?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              $.length,
              " 项"
            ] })
          ] }),
          o?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: o.lastCommitSha.slice(0, 10) })
          ] }),
          o?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-pr-url", children: o.openPrUrl })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "仓库标识（owner/repo，不存在将自动创建私有仓库）" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-repo-input",
                placeholder: "例如 IcestoneTech/brand-promo-project",
                value: h,
                onChange: (S) => N(S.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "提交说明" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                value: E,
                onChange: (S) => A(S.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "变体分支名" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-branch-input",
                value: y,
                onChange: (S) => p(S.target.value)
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-action-grid", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-init-backup",
              disabled: u,
              onClick: () => C(
                "init_backup",
                Ke("init_backup", I)
              ),
              children: "初始化安全备份"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-connect-repo",
              disabled: u,
              onClick: () => C(
                "connect_repo",
                Ke("connect_repo", I)
              ),
              children: "绑定/创建远程仓库"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "github-action-commit-version",
              disabled: u,
              onClick: () => C(
                "commit_version",
                Ke("commit_version", I)
              ),
              children: "提交当前版本"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-create-branch",
              disabled: u,
              onClick: () => C(
                "create_variant_branch",
                Ke("create_variant_branch", I)
              ),
              children: "新建剪辑变体分支"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-open-pr",
              disabled: u,
              onClick: () => C(
                "open_review_pr",
                Ke("open_review_pr", I)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        k && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: k
          }
        )
      ]
    }
  );
}
function qa({
  open: n,
  locale: t,
  revision: o,
  invariantsValid: m,
  boundProjectPath: u,
  diagnostics: i,
  statusNote: g,
  onClose: f,
  onOpenProjectFile: C,
  onNewProject: h,
  onSaveProjectFile: N,
  onSaveProjectFileAs: y,
  onOpenModelSettings: p
}) {
  return n ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-system-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "工程文件与运行状态" : "Project & Diagnostics",
      "data-testid": "system-status-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "工程文件与本地运行状态" : "Project & Diagnostics" }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: f,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          h && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: h,
              children: "新建工程"
            }
          ),
          C && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: C,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          N && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: N,
              children: "保存工程"
            }
          ),
          y && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: y,
              children: "另存为"
            }
          ),
          p && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                f(), p();
              },
              children: "模型与密钥设置"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: u ?? "未保存到磁盘" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修订版本" }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "Rev ",
              o
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: m ? "正常" : "需要修复" })
          ] }),
          i && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: i.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: i.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                i.platform,
                " / ",
                i.arch
              ] })
            ] })
          ] })
        ] }),
        g && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: g })
      ]
    }
  ) : null;
}
const ja = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], it = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Wa({
  project: n,
  open: t,
  initialFormat: o = "otio",
  manifests: m = n.exportManifests,
  outputDir: u = ".work/renders",
  overlayAssets: i,
  captureOverlayAssets: g,
  provider: f,
  onClose: C,
  onPlanExport: h,
  hostAdapter: N
}) {
  const [y, p] = l.useState(o), [E, A] = l.useState(!0), [P, F] = l.useState(!0), [$, I] = l.useState(
    "relative"
  ), [j, k] = l.useState("h264_videotoolbox"), [S, w] = l.useState(!1), [L, U] = l.useState("mp4"), [T, ee] = l.useState(null), [Y, _] = l.useState(!1), [X, q] = l.useState(!1), [te, ne] = l.useState(""), [Q, H] = l.useState(), W = l.useRef(), R = y === "local-render", ie = !!N?.runLocalFfmpegExport, G = R ? N?.runLocalFfmpegExport : void 0, c = Yt(n, t && G ? N?.resolveMediaPlaybackUrl : void 0), [oe, le] = l.useState(), Ne = oe === n.revision;
  l.useEffect(() => {
    le(void 0), H(void 0);
  }, [t, n.id, R]);
  const B = c.pending || c.empty || !!c.missing.length && !Ne, ae = j === "prores_ks" ? "mov" : L, re = l.useMemo(() => ({
    videoCodec: j,
    container: ae,
    audioCodec: j === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${n.revision}.${ae}`
  }), [ae, n.revision, j]), de = j === "prores_ks" && S, fe = l.useMemo(
    () => Xt(n, y, {
      otio: { includeTakeCandidates: E },
      fcpxml: { includeSubtitles: P, mediaPathMode: $ },
      localRender: re,
      alphaMode: de ? "straight" : "none",
      outputDir: u,
      overlayAssets: i,
      // Only the main process can supply authorized media and temporary stills.
      provider: G ? null : f
    }),
    [
      n,
      y,
      G,
      E,
      P,
      $,
      re,
      de,
      u,
      i,
      f
    ]
  ), [ue, pe] = l.useState(
    null
  ), [he, be] = l.useState(!1);
  l.useEffect(() => {
    if (!t || G || y !== "local-render" || !g || i) {
      pe(null), be(!1);
      return;
    }
    let x = !1;
    const z = typeof AbortController < "u" ? new AbortController() : null;
    return pe(null), be(!0), Qt(n, y, {
      otio: { includeTakeCandidates: E },
      fcpxml: { includeSubtitles: P, mediaPathMode: $ },
      localRender: re,
      alphaMode: de ? "straight" : "none",
      outputDir: u,
      captureOverlayAssets: g,
      ...z ? { signal: z.signal } : {},
      provider: f
    }).then((J) => {
      x || z?.signal.aborted || pe(J);
    }).catch(() => {
      x || z?.signal.aborted || pe(null);
    }).finally(() => {
      x || z?.signal.aborted || be(!1);
    }), () => {
      x = !0, z?.abort();
    };
  }, [
    t,
    n,
    y,
    E,
    P,
    $,
    re,
    G,
    de,
    u,
    i,
    g,
    f
  ]);
  const K = ue ?? fe;
  l.useEffect(() => N?.onLocalFfmpegExportProgress?.(({ jobId: x, percent: z }) => {
    W.current?.id === x && Number.isFinite(z) && ee((J) => J === null ? null : Math.max(J, Math.min(z, 100)));
  }), [N]);
  const xe = async () => {
    if (!(!h || X)) {
      q(!0), ne("");
      try {
        R ? (await h(y, {
          localRender: re,
          alphaMode: de ? "straight" : "none",
          outputDir: u,
          overlayAssets: i
        }), ne("已生成离线导出方案。")) : await h(y);
      } catch {
        ne("无法保存导出方案，请重试。");
      } finally {
        q(!1);
      }
    }
  }, O = () => {
    W.current && (_(!0), W.current.abort.abort(), N?.cancelLocalFfmpegExport?.(W.current.id).catch(() => {
    }));
  }, se = async () => {
    if (!G || W.current || B) return;
    const x = crypto.randomUUID(), z = new AbortController();
    W.current = { id: x, abort: z }, ee(0), H(void 0);
    try {
      const J = {
        ...re,
        container: ae,
        videoCodec: j,
        outputFileName: re.outputFileName,
        audioCodec: re.audioCodec,
        width: n.settings.width,
        height: n.settings.height,
        fps: n.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, me = i ?? await g?.(n, J, { outputDir: u, signal: z.signal });
      z.signal.throwIfAborted(), H(await G({
        jobId: x,
        project: n,
        spec: J,
        overlayAssets: me,
        includeSubtitles: P,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: Ne && !!c.missing.length,
        alphaMode: de ? "straight" : "none"
      }));
    } catch (J) {
      H(z.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: J instanceof Error ? J.message : "导出失败。" });
    } finally {
      W.current = void 0, ee(null), _(!1);
    }
  };
  return t ? /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "export-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "导出",
      "data-testid": "export-modal",
      style: {
        position: "fixed",
        inset: 0,
        background: "rgba(6, 9, 15, 0.72)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        zIndex: 50
      },
      children: /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "export-modal-card",
          style: {
            width: "min(860px, 100%)",
            maxHeight: "88vh",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            background: "var(--bg-panel, #141821)",
            border: "1px solid var(--border-subtle, #283044)",
            borderRadius: 12,
            padding: 18,
            color: "var(--text-primary, #eef2ff)",
            overflow: "hidden"
          },
          children: [
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsxs("h2", { style: { margin: 0, fontSize: 16 }, children: [
                      "导出 — ",
                      n.name
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: [
                      n.settings.width,
                      " × ",
                      n.settings.height,
                      " ·",
                      " ",
                      n.settings.fps,
                      " 帧/秒 · 版本 ",
                      n.revision,
                      " ·",
                      " ",
                      m.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    he && /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "badge badge-tech",
                        "data-testid": "export-preview-loading",
                        "aria-live": "polite",
                        children: "正在准备叠加素材…"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `badge ${G && B ? "" : K.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: G && B ? c.pending ? "检查素材" : "待绑定素材" : K.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    C && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: C,
                        disabled: T !== null,
                        "aria-label": "关闭导出窗口",
                        children: "关闭"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsx(
              "div",
              {
                role: "tablist",
                "aria-label": "导出格式",
                style: { display: "flex", gap: 8, flexWrap: "wrap" },
                children: Jt.map((x) => {
                  const z = x.format === y;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": z,
                      className: `btn ${z ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        p(x.format), ne("");
                      },
                      disabled: T !== null || X,
                      children: x.format === "local-render" ? "MP4 / MOV" : x.label
                    },
                    x.format
                  );
                })
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 14,
                  alignItems: "center",
                  padding: "8px 10px",
                  background: "var(--bg-elevated, #1b2130)",
                  borderRadius: 8,
                  fontSize: 12
                },
                children: [
                  y === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: E,
                        onChange: (x) => A(x.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  G && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: P,
                          disabled: T !== null,
                          onChange: (x) => F(x.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    c.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !c.pending && !!c.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        c.missing.map((x) => x.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: Ne,
                            disabled: T !== null,
                            onChange: (x) => le(x.target.checked ? n.revision : void 0)
                          }
                        ),
                        " ",
                        c.draftLabel
                      ] })
                    ] })
                  ] }),
                  y === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: P,
                          onChange: (x) => F(x.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: it,
                          value: $,
                          onChange: (x) => I(
                            x.target.value === "absolute" ? "absolute" : "relative"
                          ),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "relative", children: "Relative (./media/...)" }),
                            /* @__PURE__ */ e.jsx("option", { value: "absolute", children: "Absolute (file:///...)" })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "Zero Take-Candidate Spine Leakage Guard Active" })
                  ] }),
                  R && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: it,
                          value: ae,
                          disabled: j === "prores_ks" || T !== null,
                          onChange: (x) => U(x.target.value === "mov" ? "mov" : "mp4"),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "mp4", children: "MP4" }),
                            /* @__PURE__ */ e.jsx("option", { value: "mov", children: "MOV" })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "视频编码：",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          style: it,
                          value: j,
                          disabled: T !== null,
                          onChange: (x) => k(
                            x.target.value
                          ),
                          children: ja.map((x) => /* @__PURE__ */ e.jsx("option", { value: x.value, children: x.label }, x.value))
                        }
                      )
                    ] }),
                    j === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: S,
                          disabled: T !== null,
                          onChange: (x) => w(x.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !R && K.metrics.map((x) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                x.label,
                ": ",
                x.value
              ] }, x.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                K.fileName
              ] })
            ] }),
            (R ? !ie : K.warnings.length > 0) && /* @__PURE__ */ e.jsx(
              "div",
              {
                role: "note",
                style: {
                  fontSize: 12,
                  padding: "6px 10px",
                  borderRadius: 6,
                  background: "rgba(251, 191, 36, 0.12)",
                  color: "var(--accent-amber, #fbbf24)"
                },
                children: R ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : K.warnings.map((x, z) => /* @__PURE__ */ e.jsx("div", { children: x }, z))
              }
            ),
            K.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
              "div",
              {
                role: "alert",
                style: {
                  fontSize: 12,
                  padding: "6px 10px",
                  borderRadius: 6,
                  background: "rgba(248, 113, 113, 0.15)",
                  color: "var(--accent-danger, #f87171)"
                },
                children: R ? "导出参数无效，请检查项目和所选格式。" : K.validationIssues.map((x, z) => /* @__PURE__ */ e.jsx("div", { children: x }, z))
              }
            ),
            !R && /* @__PURE__ */ e.jsx(
              "pre",
              {
                "data-testid": "export-preview-code",
                style: {
                  margin: 0,
                  flex: 1,
                  minHeight: 220,
                  maxHeight: 360,
                  overflow: "auto",
                  padding: 12,
                  borderRadius: 8,
                  background: "#0a0c10",
                  border: "1px solid var(--border-subtle, #283044)",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: 11,
                  lineHeight: 1.45
                },
                children: K.content
              }
            ),
            G && T !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: T, max: 100 }),
              " ",
              T,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: Y, onClick: O, children: Y ? "正在取消…" : "取消导出" })
            ] }),
            G && Q && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: Q.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: Q.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (Q.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                Q.durationSeconds.toFixed(2),
                " 秒 · ",
                Q.width,
                " × ",
                Q.height
              ] }),
              N?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                N?.revealExportedFile?.(Q.outputPath).catch((x) => {
                  H({ ok: !1, code: "REVEAL_FAILED", message: x instanceof Error ? x.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : Q.message }),
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: te ? /* @__PURE__ */ e.jsx("span", { role: "status", children: te }) : R ? ie ? "桌面端视频导出" : "离线导出方案" : `${K.title} (${K.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: G ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: B || !K.validationValid || T !== null,
                      onClick: () => void se(),
                      children: [
                        "导出 ",
                        ae.toUpperCase()
                      ]
                    }
                  ) : h && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !K.validationValid || X || he,
                      onClick: () => void xe(),
                      children: R ? "生成离线导出方案" : `生成 ${y.toUpperCase()} 导出方案`
                    }
                  ) })
                ]
              }
            )
          ]
        }
      )
    }
  ) : null;
}
const rt = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, jt = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function kt(n, t) {
  const o = t && Object.hasOwn(jt, t) ? jt[t] : void 0;
  return n === void 0 || n > 100 || !o ? "报价未知" : `$${n}/${o}`;
}
const Na = [void 0, "video", "image", "audio", "3d"], We = { limit: 5, includePricing: !0 }, ya = Object.entries(Ft).map(([n, t]) => `$${t.toFixed(2)}/s ${n}`).join(" · ");
function St({ endpointId: n }) {
  const t = dt(n);
  return t ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: ya }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      t !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Rt,
        "s 长镜头"
      ] }),
      (t === "reference-to-video" || t === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function fa(n, t) {
  const o = t.endpointId;
  if (n.enabledModelIds.includes(o))
    return {
      enabledModelIds: n.enabledModelIds.filter((i) => i !== o),
      customFalEndpoints: n.customFalEndpoints.filter((i) => i.modelId !== o)
    };
  const m = yt.some((i) => i.modelId === o) || n.customFalEndpoints.some((i) => i.modelId === o), u = {
    modelId: o,
    displayName: t.displayName,
    modality: t.modality,
    category: t.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: t.category === "image-to-video",
    ...t.unitPriceUsd !== void 0 ? { unitPriceUsd: t.unitPriceUsd } : {},
    pricingUnit: t.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: zt(t.unitPriceUsd, t.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: t.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...n.enabledModelIds, o],
    customFalEndpoints: m ? n.customFalEndpoints : [...n.customFalEndpoints, u]
  };
}
function Ca({ search: n, modelPool: t, updateModelPool: o }) {
  const [m, u] = l.useState(""), [i, g] = l.useState(We), [f, C] = l.useState(() => ({
    result: at(We),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: h } = f, [N, y] = l.useState(!1);
  return l.useEffect(() => {
    let p = !0;
    const E = n ?? at;
    return y(!0), Promise.resolve().then(() => E(i)).catch(() => at(i)).then((A) => {
      p && (C((P) => {
        const F = !!i.cursor && P.result.source === A.source, $ = new Set(F ? P.visitedCursors : []);
        i.cursor && $.add(i.cursor);
        const I = new Map(F ? P.result.models.map((k) => [k.endpointId, k]) : []);
        for (const k of A.models.slice(0, i.limit ?? 10)) I.set(k.endpointId, k);
        const j = A.hasMore && A.nextCursor && !$.has(A.nextCursor) ? A.nextCursor : null;
        return {
          result: { ...A, models: [...I.values()], nextCursor: j, hasMore: j !== null },
          visitedCursors: $
        };
      }), y(!1));
    }), () => {
      p = !1;
    };
  }, [i, n]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (p) => {
      p.preventDefault(), g({ ...We, q: m.trim(), modality: i.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Na.map((p) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${i.modality === p ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": i.modality === p,
          onClick: () => g({ ...We, q: m.trim(), modality: p }),
          children: p ? rt[p] : "全部"
        },
        p ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: m,
          onChange: (p) => u(p.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: N ? "正在搜索…" : h.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      h.models.map((p) => {
        const E = t.enabledModelIds.includes(p.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${p.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: p.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: p.endpointId, children: p.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: rt[p.modality] }),
            p.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: p.licenseType }),
            !dt(p.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: kt(p.unitPriceUsd, p.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(St, { endpointId: p.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => o(fa(t, p)),
              children: E ? "移出" : "加入并启用"
            }
          )
        ] }) }, p.endpointId);
      }),
      !N && h.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    h.hasMore && h.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: N,
        onClick: () => g({ ...i, cursor: h.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function ka(n) {
  return n.ready ? "已就绪" : n.skillInstalled ? "仅 Skill 已装" : n.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Sa({ probe: n, copyText: t }) {
  const [o, m] = l.useState(0), [u, i] = l.useState(), [g, f] = l.useState();
  l.useEffect(() => {
    if (!n) return;
    let h = !0;
    return i(void 0), Promise.resolve().then(() => n()).then(
      (N) => {
        h && i(N.engines);
      },
      () => {
        h && i(null);
      }
    ), () => {
      h = !1;
    };
  }, [n, o]), l.useEffect(() => {
    if (!g) return;
    const h = setTimeout(() => f(void 0), 2e3);
    return () => clearTimeout(h);
  }, [g]);
  const C = async (h) => {
    let N = !1;
    try {
      t ? N = await t(h) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(h), N = !0);
    } catch {
    }
    f({ copied: N });
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section ovs-external-engines", "data-testid": "settings-section-external-engines", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
      /* @__PURE__ */ e.jsx("h4", { children: "4. 外部代码视频引擎（全局共享 Skill · 可选外挂）" }),
      n && /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "btn btn-secondary btn-compact",
          "data-testid": "external-engines-reprobe-btn",
          disabled: u === void 0,
          onClick: () => m((h) => h + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !n && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    n && u === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    $t.map((h) => {
      const N = n ? u?.find(({ engineId: y }) => y === h.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: h.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: h.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          n && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${N?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: N ? ka(N) : u === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: h.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: h.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${h.engineId}`,
              "aria-label": `复制 ${h.displayName} 安装命令`,
              onClick: () => void C(h.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, h.engineId);
    }),
    !u?.some(({ ready: h }) => h) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Dt }),
    g && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${g.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: g.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const wa = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], ot = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, lt = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function _a(n) {
  switch (n) {
    case "ok":
      return { text: "连通正常", tone: "ok" };
    case "invalid_key":
      return { text: "密钥无效", tone: "error" };
    case "network_error":
      return { text: "网络异常", tone: "warn" };
    case "unverified":
    default:
      return { text: "未检测", tone: "muted" };
  }
}
function Ya({
  open: n,
  locale: t,
  modelPoolConfig: o = Ut,
  budgetGuard: m = Lt,
  costLedger: u = [],
  cycleSpentUsd: i,
  currentRunSpentUsd: g = 0,
  initialVaultRecords: f,
  initialEncryptionAvailable: C = !1,
  onClose: h,
  onUpdateModelPool: N,
  onUpdateBudgetGuard: y,
  onListVaultSecrets: p,
  onSearchFalModels: E,
  onProbeExternalCodeVideoEngines: A,
  onCopyText: P,
  onUpsertVaultSecret: F,
  onDeleteVaultSecret: $,
  onVerifyVaultSecret: I
}) {
  const [j, k] = l.useState("fal"), [S, w] = l.useState(f ?? []), [L, U] = l.useState(
    C
  ), [T, ee] = l.useState(""), [Y, _] = l.useState(!1), [X, q] = l.useState(null), te = !!(p && F), ne = te && L, [Q, H] = l.useState(!1), [W, R] = l.useState(""), [ie, G] = l.useState(""), [c, oe] = l.useState(
    "video"
  ), [le, Ne] = l.useState("0.28"), [B, ae] = l.useState(
    null
  ), [re, de] = l.useState(
    m.runCostCapUsd.toFixed(2)
  ), [fe, ue] = l.useState(
    m.projectCostCapUsd.toFixed(2)
  ), [pe, he] = l.useState(
    m.cycleCostCapUsd.toFixed(2)
  ), [be, K] = l.useState(
    m.cyclePeriod
  ), [xe, O] = l.useState(null);
  l.useEffect(() => {
    de(m.runCostCapUsd.toFixed(2)), ue(m.projectCostCapUsd.toFixed(2)), he(m.cycleCostCapUsd.toFixed(2)), K(m.cyclePeriod);
  }, [
    m.runCostCapUsd,
    m.projectCostCapUsd,
    m.cycleCostCapUsd,
    m.cyclePeriod
  ]), l.useEffect(() => {
    if (!n || !p) return;
    let r = !0;
    return p().then((M) => {
      r && (U(M.encryptionAvailable), w(M.records));
    }).catch(() => {
    }), () => {
      r = !1;
    };
  }, [n, p]);
  const se = l.useMemo(
    () => Bt(
      o.customFalEndpoints,
      yt
    ),
    [o.customFalEndpoints]
  ), x = l.useMemo(
    () => Vt(u),
    [u]
  ), z = Math.max(i ?? 0, x), J = l.useMemo(
    () => Ht({
      budgetGuard: m,
      runSpentUsd: g,
      projectSpentUsd: x,
      cycleSpentUsd: z
    }),
    [m, g, x, z]
  );
  if (!n) return null;
  const me = S.find((r) => r.providerId === j) ?? null, ye = async () => {
    if (!p) return;
    const r = await p();
    U(r.encryptionAvailable), w(r.records);
  }, we = async () => {
    if (!ne || !F) return;
    const r = T.trim();
    if (!r) {
      q("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    _(!0), q(null);
    try {
      const M = await F({
        providerId: j,
        rawApiKey: r
      });
      ee(""), q(M.messageZh), M.ok && M.record ? w((D) => [
        ...D.filter((V) => V.providerId !== M.record.providerId),
        M.record
      ]) : await ye();
    } finally {
      _(!1);
    }
  }, Be = async () => {
    if (!I) {
      q("当前预览环境未连接连通性测试通道。");
      return;
    }
    _(!0), q(null);
    try {
      const r = await I(j);
      q(r.messageZh), r.record ? w((M) => [
        ...M.filter((D) => D.providerId !== r.record.providerId),
        r.record
      ]) : await ye();
    } finally {
      _(!1);
    }
  }, Re = async () => {
    if ($) {
      _(!0), q(null);
      try {
        await $(j), w(
          (r) => r.filter((M) => M.providerId !== j)
        ), ee(""), q(`已清除 ${j} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        _(!1);
      }
    }
  }, ze = (r) => {
    const D = o.enabledModelIds.includes(r) ? o.enabledModelIds.filter((V) => V !== r) : [...o.enabledModelIds, r];
    N({ enabledModelIds: D });
  }, _e = () => {
    ae(null);
    const r = W.trim().toLowerCase();
    if (!Gt(r)) {
      ae(
        `端点 ID 格式需为 ${lt}。`
      );
      return;
    }
    const M = Number(le);
    if (!Number.isFinite(M) || M < 0 || M > 100) {
      ae("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const D = Kt.parse({
      modelId: r,
      displayName: ie.trim() || `自定义 · ${r}`,
      modality: c,
      isCustomEndpoint: !0,
      supportsImageToVideo: c === "video",
      estimatedUnitCostUsd: M,
      typicalLatencySec: c === "video" ? 30 : 6,
      strengthTags: c === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), V = [
      ...o.customFalEndpoints.filter(
        (Fe) => Fe.modelId !== D.modelId
      ),
      D
    ], Pe = o.enabledModelIds.includes(D.modelId) ? o.enabledModelIds : [...o.enabledModelIds, D.modelId];
    N({
      customFalEndpoints: V,
      enabledModelIds: Pe
    }), R(""), G(""), H(!1);
  }, Ce = (r) => {
    N(r === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : r === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, ve = () => {
    const r = Number(re), M = Number(fe), D = Number(pe), V = Zt.safeParse({
      ...m,
      runCostCapUsd: r,
      projectCostCapUsd: M,
      cycleCostCapUsd: D,
      cyclePeriod: be,
      autoFallbackToAskOnCap: !0
    });
    if (!V.success) {
      O({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    y(V.data), O({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${V.data.runCostCapUsd.toFixed(2)} / 工程 $${V.data.projectCostCapUsd.toFixed(2)} / ${ot[V.data.cyclePeriod]} $${V.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ie = o.defaultDispatchMode === "single" ? "single" : o.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Ee = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: J.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: J.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${ot[J.cyclePeriod]}）`,
      usage: J.cycle
    }
  ];
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings",
      "data-testid": "model-gateway-settings-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings" }),
            /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "按镜头语义 $0.00 本地动效优先 · 三档消费额度实时熔断" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-model-settings-btn",
              "aria-label": "关闭模型与密钥设置",
              onClick: h,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-body", children: [
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-settings-section",
              "data-testid": "settings-section-vault",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
                  /* @__PURE__ */ e.jsx("h4", { children: "1. 加密 API 密钥" }),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `ovs-vault-hw-badge ${ne ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: te ? L ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                te && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: wa.map((r) => {
                    const M = S.find((D) => D.providerId === r.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": j === r.id,
                        "data-testid": `vault-provider-tab-${r.id}`,
                        className: `ovs-provider-tab ${j === r.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          k(r.id), ee(""), q(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: r.labelZh }),
                          M && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      r.id
                    );
                  }) }),
                  me ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${me.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: me.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: me.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const r = _a(
                            me.verifyStatus
                          );
                          return /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `ovs-verify-pill ovs-verify-${r.tone}`,
                              "data-testid": "vault-verify-status",
                              children: r.text
                            }
                          );
                        })()
                      ]
                    }
                  ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                    "当前未配置 ",
                    j,
                    " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-input-row", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "password",
                        className: "ovs-settings-input",
                        "data-testid": "vault-key-password-input",
                        autoComplete: "off",
                        spellCheck: !1,
                        placeholder: j === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${j} API Key（硬件加密，永不写入工程文件）`,
                        value: T,
                        disabled: !ne || Y,
                        onChange: (r) => ee(r.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !ne || Y,
                        onClick: () => void we(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !I || Y,
                        onClick: () => void Be(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !$ || Y || !me,
                        onClick: () => void Re(),
                        children: "清除"
                      }
                    )
                  ] }),
                  X && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: X
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-settings-section",
              "data-testid": "settings-section-model-pool",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
                  /* @__PURE__ */ e.jsx("h4", { children: "2. 多选模型池（Agent 按镜头语义按需选模）" }),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "ovs-locked-ae-badge",
                      "data-testid": "locked-local-ae-badge",
                      children: "🔒 本地动效 / AE 引擎（$0.00 优先 · 锁定常开）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-pool-controls-row", children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-checkbox-inline", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: o.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (r) => N({
                          preferMotionGraphicForGraphics: r.target.checked
                        })
                      }
                    ),
                    /* @__PURE__ */ e.jsx("span", { children: "标题字卡 / 数据图表 / 品牌落版强制优先本地动效（$0.00）" })
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-compare-mode-group",
                      role: "group",
                      "aria-label": "并发对比模式",
                      "data-testid": "compare-mode-selector",
                      children: [
                        { id: "single", label: "单模型" },
                        { id: "compare_2", label: "2 路对比" },
                        { id: "compare_3", label: "3 路对比" }
                      ].map((r) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${r.id}`,
                          className: `ovs-mode-pill ${Ie === r.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ce(r.id),
                          children: r.label
                        },
                        r.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: se.map((r) => {
                  const M = dt(r.modelId), D = o.enabledModelIds.includes(
                    r.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${D ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${r.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: D,
                            onChange: () => ze(r.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: r.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              rt[r.modality],
                              r.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: r.modelId,
                                children: r.modelId
                              }
                            ),
                            !M && /* @__PURE__ */ e.jsxs("span", { children: [
                              kt(
                                r.unitPriceUsd ?? r.estimatedUnitCostUsd ?? void 0,
                                r.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              r.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(St, { endpointId: r.modelId })
                        ] })
                      ]
                    },
                    r.modelId
                  );
                }) }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-custom-endpoint-bar", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "toggle-custom-endpoint-btn",
                      "aria-label": `添加自定义模型：${lt}`,
                      onClick: () => {
                        H((r) => !r), ae(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "已勾选 ",
                    o.enabledModelIds.length,
                    " 个云端模型（Agent 严禁越权调用未勾选模型）"
                  ] })
                ] }),
                Q && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-custom-endpoint-form",
                    "data-testid": "custom-endpoint-form",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-id-input",
                          "aria-label": "自定义模型端点",
                          placeholder: lt,
                          value: W,
                          onChange: (r) => R(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: ie,
                          onChange: (r) => G(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: c,
                          onChange: (r) => oe(r.target.value),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "video", children: "视频模型" }),
                            /* @__PURE__ */ e.jsx("option", { value: "image", children: "图像模型" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "number",
                          step: "0.01",
                          min: "0",
                          max: "100",
                          className: "ovs-settings-input ovs-input-narrow",
                          "data-testid": "custom-endpoint-cost-input",
                          value: le,
                          onChange: (r) => Ne(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: _e,
                          children: "确认添加"
                        }
                      ),
                      B && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: B })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Ca,
            {
              search: E,
              modelPool: o,
              updateModelPool: N
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-settings-section",
              "data-testid": "settings-section-budget-caps",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
                  /* @__PURE__ */ e.jsx("h4", { children: "3. 自定义三档消费额度上限（超限自动熔断 · 0 超支）" }),
                  /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-cycle-period-group",
                      role: "group",
                      "aria-label": "统计周期",
                      "data-testid": "cycle-period-selector",
                      children: ["daily", "weekly", "monthly"].map((r) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${r}`,
                          className: `ovs-mode-pill ${be === r ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => K(r),
                          children: ot[r]
                        },
                        r
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-cap-inputs-grid", children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-cap-field", children: [
                    /* @__PURE__ */ e.jsx("span", { children: "单次任务上限 ($)" }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "number",
                        step: "0.10",
                        min: "0.10",
                        max: "100.00",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-run-cap",
                        value: re,
                        onChange: (r) => de(r.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-cap-field", children: [
                    /* @__PURE__ */ e.jsx("span", { children: "当前工程上限 ($)" }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "number",
                        step: "0.50",
                        min: "0.10",
                        max: "100000",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-project-cap",
                        value: fe,
                        onChange: (r) => ue(r.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-cap-field", children: [
                    /* @__PURE__ */ e.jsx("span", { children: "周期累计上限 ($)" }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "number",
                        step: "1.00",
                        min: "0.10",
                        max: "100000",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-cycle-cap",
                        value: pe,
                        onChange: (r) => he(r.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: ve,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                xe && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: xe.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: xe.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Ee.map(({ key: r, labelZh: M, usage: D }) => {
                  const V = Math.min(100, Math.round(D.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${r}`,
                      "data-tone": D.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: M }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            D.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            D.capUsd.toFixed(2),
                            " · 剩余 $",
                            D.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${D.tone}`,
                            style: { width: `${V}%` }
                          }
                        ) })
                      ]
                    },
                    r
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(Sa, { probe: A, copyText: P })
        ] })
      ] })
    }
  );
}
function Xa({
  open: n,
  locale: t,
  discoveredBots: o,
  defaultResponderBotId: m,
  probeDurationMs: u,
  refreshing: i = !1,
  statusMessage: g = null,
  statusTone: f = "info",
  handoffPromptText: C = null,
  autoExpandPrompt: h = !1,
  onClose: N,
  onRefresh: y,
  onAuthorizeBot: p,
  onSetDefaultLead: E,
  onProposeNewBot: A,
  onCopyPrompt: P
}) {
  const [F, $] = l.useState(!1), [I, j] = l.useState(!1), [k, S] = l.useState(h), [w, L] = l.useState(h);
  h && !w ? (L(!0), S(!0)) : !h && w && L(!1);
  const [U, T] = l.useState("idle"), [ee, Y] = l.useState("VideoDirectorBot"), [_, X] = l.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (l.useEffect(() => {
    T("idle");
  }, [C]), !n) return null;
  const q = Array.isArray(o) ? o : [], te = q.filter((c) => c.origin === "orca_real_bot"), ne = te.filter(
    (c) => c.linkState === "linked_ready" || c.linkState === "needs_mcp_setup"
  ), Q = te.filter(
    (c) => c.linkState === "capable_unbound"
  ), H = te.filter(
    (c) => c.linkState === "unrelated_hidden"
  ), W = q.filter(
    (c) => c.origin === "builtin_local_perspective"
  ), R = (c) => {
    c.preventDefault();
    const oe = ee.trim(), le = _.trim();
    !oe || !le || (T("idle"), A(oe, le));
  }, ie = async () => {
    if (!C || !P) return;
    let c = !1;
    try {
      c = !!await P(C);
    } catch {
      c = !1;
    }
    c ? T("copied") : (T("failed"), S(!0));
  }, G = (c) => {
    const oe = c.hostLabel ?? (c.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${c.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${c.botId}`,
        children: oe
      }
    );
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "自动发现本机及已配对主机上的视频协作 Bot，其他项目 Bot 默认折叠隔离" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-drawer-head-actions", children: [
            u !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(u),
                  "ms"
                ]
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "manage-bots-refresh-btn",
                disabled: i,
                onClick: y,
                children: i ? "刷新中…" : "刷新发现"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "data-testid": "close-manage-bots-drawer-btn",
                "aria-label": "关闭",
                onClick: N,
                children: "×"
              }
            )
          ] })
        ] }),
        g && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${f}`,
            role: f === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": f,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: g }),
              C && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": k,
                    onClick: () => S((c) => !c),
                    children: k ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                k && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: C
                    }
                  ),
                  P && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: U === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": U,
                      onClick: () => {
                        ie();
                      },
                      children: U === "copied" ? "已重新复制 ✓" : U === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-body", children: [
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-bots-section",
              "data-testid": "manage-bots-section-linked",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
                  /* @__PURE__ */ e.jsx("strong", { children: "已绑定本工程" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: ne.length })
                ] }),
                ne.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: W.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ne.map((c) => {
                  const oe = c.botId === m, le = c.linkState === "linked_ready" && !c.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${c.botId}`,
                      "data-link-state": c.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${le ? "dot-ok" : c.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: c.displayName }),
                              G(c),
                              oe && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              c.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              c.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: c.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          c.linkState === "linked_ready" && !oe && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${c.botId}`,
                              onClick: () => E(c.botId),
                              children: "设为默认"
                            }
                          ),
                          c.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${c.botId}`,
                              onClick: () => p(c.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${c.botId}`,
                              onClick: () => p(c.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    c.botId
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-bots-section",
              "data-testid": "manage-bots-section-capable",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
                  /* @__PURE__ */ e.jsx("strong", { children: "具备 VideoStudio 能力 · 可一键加入" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: Q.length })
                ] }),
                Q.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Q.map((c) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${c.botId}`,
                    "data-link-state": c.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: c.displayName }),
                            G(c),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: c.signals.hasVideoStudioMcp ? "视频工具已就绪" : c.signals.installedOvsSkills.length > 0 ? `含 ${c.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: c.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${c.botId}`,
                          onClick: () => p(
                            c.botId,
                            "bind",
                            !c.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  c.botId
                )) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-bots-section ovs-bots-section-muted",
              "data-testid": "manage-bots-section-unrelated",
              children: [
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-unrelated-collapse-btn",
                    "data-testid": "toggle-unrelated-bots-btn",
                    "aria-expanded": F,
                    onClick: () => $((c) => !c),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        H.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: F ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                F && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: H.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : H.map((c) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${c.botId}`,
                        "data-link-state": c.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: c.displayName }),
                                G(c),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: c.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${c.botId}`,
                              onClick: () => p(c.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      c.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: I ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: R,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: ee,
                    onChange: (c) => Y(c.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: _,
                    onChange: (c) => X(c.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-actions", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "submit",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "confirm-propose-new-bot-btn",
                    children: "复制创建指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: () => j(!1),
                    children: "取消"
                  }
                )
              ] })
            ]
          }
        ) : /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "btn btn-primary btn-compact",
            "data-testid": "propose-new-studio-bot-btn",
            onClick: () => j(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const Ia = Object.freeze([]), Nt = Object.freeze({
  queued: { label: "待创建", cls: "ovs-prov-state-queued" },
  awaiting_bot_chat_handoff: {
    label: "待在 Orca 中确认创建",
    cls: "ovs-prov-state-handoff"
  },
  offered_pending_approval: {
    label: "待在 Orca 中确认创建",
    cls: "ovs-prov-state-handoff"
  },
  created_missing_mcp: {
    label: "已绑定 · 视频工具可选",
    cls: "ovs-prov-state-missing-mcp"
  },
  ready_linked: { label: "已创建并绑定", cls: "ovs-prov-state-ready" },
  declined_or_failed: {
    label: "未完成创建",
    cls: "ovs-prov-state-declined"
  }
});
function Ea(n) {
  return n.hasVideoStudioMcp || n.installedOvsSkills.length > 0 || !!n.soulCapabilityTag || n.linkState === "linked_ready" || n.linkState === "capable_unbound" || n.linkState === "needs_mcp_setup";
}
function Ta(n) {
  return {
    botId: n.botId,
    displayName: n.displayName,
    agent: n.agent,
    specialtySummary: n.specialtySummary,
    hasVideoStudioMcp: n.signals.hasVideoStudioMcp,
    installedOvsSkills: [...n.signals.installedOvsSkills],
    soulCapabilityTag: n.signals.soulCapabilityTag,
    paused: n.paused,
    linkState: n.linkState,
    ...n.hostLabel !== void 0 ? { hostLabel: n.hostLabel } : {},
    ...n.isRemoteHost !== void 0 ? { isRemoteHost: n.isRemoteHost } : {},
    ...n.server !== void 0 ? { server: n.server } : {},
    ...n.chatsCount !== void 0 ? { chatsCount: n.chatsCount } : {},
    ...n.hasHomeChat !== void 0 ? { hasHomeChat: n.hasHomeChat } : {}
  };
}
function Se(n, t, o) {
  if (t.length === 0) return "";
  if (o && t.includes(o))
    return o;
  const m = new Set(t), u = n.filter((i) => m.has(i.botId));
  return u.find((i) => i.hasVideoStudioMcp)?.botId ?? u[0]?.botId ?? t[0] ?? "";
}
function Ye(n) {
  return n.filter((t) => !t.isRemoteHost && Ea(t)).map((t) => t.botId);
}
function Qa({
  open: n,
  initialTab: t = "import-group",
  locale: o,
  provisioningMode: m,
  existingGroups: u,
  discoveredBots: i = Ia,
  loadingGroups: g = !1,
  busy: f = !1,
  provisioningResult: C = null,
  statusMessage: h = null,
  statusTone: N = "info",
  errorMessage: y = null,
  autoExpandPrompt: p = !1,
  onClose: E,
  onRefreshGroups: A,
  onImportGroup: P,
  onProvisionTemplate: F,
  onRefreshTemplateStatus: $,
  onCopyGuidedSetup: I
}) {
  const j = l.useMemo(
    () => u.filter((s) => s.groupKind !== "custom_bots"),
    [u]
  ), k = l.useMemo(() => {
    const s = /* @__PURE__ */ new Map();
    for (const d of i)
      d.origin === "orca_real_bot" && !s.has(d.botId) && s.set(d.botId, Ta(d));
    for (const d of u)
      for (const v of d.members)
        s.has(v.botId) || s.set(v.botId, v);
    return Array.from(s.values());
  }, [i, u]), S = j.length > 0, w = j.find((s) => s.isVideoStudioCapable !== !1) ?? j[0] ?? null, [L, U] = l.useState(t), [T, ee] = l.useState(
    () => S ? "orca-group" : "custom-bots"
  ), [Y, _] = l.useState(!1), [X, q] = l.useState("all"), [te, ne] = l.useState(
    () => w?.groupId ?? ""
  ), [Q, H] = l.useState(
    () => S && w ? w.members.map((s) => s.botId) : Ye(k)
  ), [W, R] = l.useState(() => {
    const s = S && w ? w.members.map((v) => v.botId) : Ye(k), d = S && w ? w.members : k;
    return Se(d, s, "");
  }), [ie, G] = l.useState(!1), [c, oe] = l.useState(""), [le, Ne] = l.useState("ai-ad-4bot-crew"), B = l.useMemo(
    () => qe.find(
      (s) => s.templateId === le
    ) ?? qe[0],
    [le]
  ), [ae, re] = l.useState(
    B.defaultGroupName
  ), [de, fe] = l.useState(""), [ue, pe] = l.useState(
    () => B.members.map((s) => s.roleKey)
  ), [he, be] = l.useState(
    () => Object.fromEntries(
      B.members.map((s) => [s.roleKey, s.defaultName])
    )
  ), [K, xe] = l.useState(
    () => B.members.find((s) => s.isDefaultLead)?.roleKey ?? B.members[0].roleKey
  ), [O, se] = l.useState(!1), [x, z] = l.useState(p), [J, me] = l.useState(p);
  p && !J ? (me(!0), z(!0)) : !p && J && me(!1);
  const [ye, we] = l.useState(
    "idle"
  );
  l.useEffect(() => {
    n && (U(t), _(!1));
  }, [n, t]);
  const Be = l.useMemo(() => {
    const s = j.map((v) => `${v.groupId}:${v.members.map((Z) => Z.botId).join(",")}`).join("|"), d = k.map((v) => v.botId).join(",");
    return `${s}::${d}`;
  }, [j, k]);
  l.useEffect(() => {
    if (!Y) {
      const s = j.length > 0 ? "orca-group" : "custom-bots";
      if (ee(s), s === "orca-group") {
        const d = j.find((v) => v.groupId === te) ?? j.find((v) => v.isVideoStudioCapable !== !1) ?? j[0];
        if (d) {
          ne(d.groupId);
          const v = d.members.map((Z) => Z.botId);
          H(v), R(
            (Z) => Se(d.members, v, Z)
          );
        }
      } else {
        const d = Ye(k);
        H(d), R(
          (v) => Se(k, d, v)
        );
      }
    }
  }, [Be, Y]);
  const Re = (s) => {
    const d = qe.find(
      (v) => v.templateId === s
    );
    d && (Ne(d.templateId), re(d.defaultGroupName), pe(d.members.map((v) => v.roleKey)), be(
      Object.fromEntries(d.members.map((v) => [v.roleKey, v.defaultName]))
    ), xe(
      d.members.find((v) => v.isDefaultLead)?.roleKey ?? d.members[0].roleKey
    ), we("idle"));
  }, ze = (s) => {
    pe((d) => {
      if (d.includes(s)) {
        if (d.length <= 1) return d;
        const v = d.filter((Z) => Z !== s);
        return K === s && v[0] && xe(v[0]), v;
      }
      return [...d, s];
    });
  };
  if (!n) return null;
  const _e = j.filter(
    (s) => s.isVideoStudioCapable !== !1
  ), Ce = j.filter(
    (s) => s.isVideoStudioCapable === !1
  ), ve = c.trim().toLowerCase(), Ie = ve ? Ce.map((s) => ({
    ...s,
    members: s.members.filter(
      (d) => d.displayName.toLowerCase().includes(ve) || d.specialtySummary.toLowerCase().includes(ve)
    )
  })).filter(
    (s) => s.name.toLowerCase().includes(ve) || s.members.length > 0
  ) : Ce, Ee = _e.length > 0 ? ie ? [..._e, ...Ie] : _e : ie ? Ie : [], r = Ee.find((s) => s.groupId === te) ?? Ee[0] ?? null, M = (s) => {
    if (_(!0), ee(s), s === "custom-bots") {
      const d = Ye(k);
      H(d), R(Se(k, d, ""));
    } else if (r) {
      const d = r.members.map((v) => v.botId);
      H(d), R(Se(r.members, d, ""));
    }
  }, D = (s) => {
    ne(s.groupId);
    const d = s.members.map((v) => v.botId);
    H(d), R(Se(s.members, d, ""));
  }, V = T === "orca-group" ? r?.members ?? [] : k, Pe = T === "custom-bots" && X === "local" ? k.filter((s) => !s.isRemoteHost) : V, Fe = new Set(Q), Ue = V.filter(
    (s) => Fe.has(s.botId)
  ), ke = Ue.length, Xe = V.length, Qe = V.some((s) => !s.isRemoteHost), Je = V.some((s) => s.isRemoteHost === !0), et = Qe && Je, Te = (s) => {
    H((d) => {
      const v = d.includes(s), Z = v ? d.filter((Ge) => Ge !== s) : [...d, s];
      return v && W === s ? R(Se(V, Z, "")) : !v && !W && R(s), Z;
    });
  }, je = (s) => {
    H((d) => d.includes(s) ? d : [...d, s]), R(s);
  }, ce = () => {
    const s = Pe.map((d) => d.botId);
    H((d) => {
      const v = Array.from(/* @__PURE__ */ new Set([...d, ...s]));
      return R(
        (Z) => Se(V, v, Z)
      ), v;
    });
  }, tt = () => {
    H([]), R("");
  }, $e = () => {
    const s = V.filter((d) => !d.isRemoteHost).map((d) => d.botId);
    H(s), R(
      (d) => Se(V, s, d)
    );
  }, De = () => {
    if (ke === 0) return;
    const s = Ue.map((v) => v.botId), d = W && s.includes(W) ? W : s[0] ?? null;
    if (T === "orca-group" && r) {
      P({
        groupId: r.groupId,
        groupName: r.name,
        memberBotIds: s,
        defaultResponderBotId: d
      });
      return;
    }
    P({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: s,
      defaultResponderBotId: d
    });
  }, Ve = () => {
    const s = {};
    for (const v of ue) {
      const Z = (he[v] ?? "").trim();
      Z && (s[v] = Z);
    }
    const d = de.trim();
    we("idle"), F({
      templateId: B.templateId,
      groupName: ae.trim() || B.defaultGroupName,
      selectedRoleKeys: [...ue],
      memberNameOverrides: s,
      defaultLeadRoleKey: K,
      ...d ? { worktreeSelector: d } : {}
    });
  }, Le = () => {
    const s = B.members.filter((d) => ue.includes(d.roleKey)).map((d) => ({
      roleKey: d.roleKey,
      requestedName: (he[d.roleKey] ?? d.defaultName).trim(),
      isDefaultLead: d.roleKey === K
    }));
    $({
      templateId: B.templateId,
      groupName: ae.trim() || B.defaultGroupName,
      memberRequests: s
    });
  }, Oe = C?.botPromptText ?? C?.guidedGroupSetupPayload?.starterPromptZh ?? null, He = async () => {
    if (!Oe || !I) return;
    let s = !1;
    try {
      s = !!await I(Oe);
    } catch {
      s = !1;
    }
    s ? we("copied") : (we("failed"), z(!0));
  }, Me = C?.memberStatuses ?? [], Ae = Me.filter(
    (s) => s.state === "ready_linked" || s.state === "created_missing_mcp"
  ).length, a = Me.length, b = j.length === 0 && k.length === 0, Ze = f ? "正在接入本工程…" : T === "orca-group" && r ? `导入「${r.name}」（${ke} 位成员）` : `接入已选 ${ke} 位 Bot`, ct = (s) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: s }),
          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: "勾选需要接入的成员，点击星标设为默认负责人" })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-select-bar", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-select-helpers", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-all-btn",
                onClick: ce,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: tt,
                children: "清空"
              }
            ),
            et && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: $e,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            ke,
            " / ",
            Xe,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Pe.map((d) => {
          const v = Fe.has(d.botId), Z = v && d.botId === W, Ge = d.hostLabel ?? (d.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${v ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${d.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${d.botId}`,
                      "aria-label": `选择 ${d.displayName}`,
                      checked: v,
                      onChange: () => Te(d.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${d.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: d.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${d.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${d.botId}`,
                          children: Ge
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${d.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: d.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: d.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${Z ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${d.botId}`,
                    "aria-pressed": Z,
                    onClick: () => je(d.botId),
                    children: Z ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            d.botId
          );
        }) }),
        /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "缺少视频工具仍可对话。" })
      ]
    }
  );
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": o === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": m,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "ovs-team-wizard-title-row", children: /* @__PURE__ */ e.jsx("h3", { children: o === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup" }) }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接导入真实 Orca 协作群，或按 Bot 自由勾选专属成员" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-drawer-head-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-team-wizard-btn",
              "aria-label": "关闭",
              onClick: E,
              children: "×"
            }
          ) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-tabs", role: "tablist", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": L === "import-group",
              className: `ovs-wizard-tab-btn ${L === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => U("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": L === "create-template",
              className: `ovs-wizard-tab-btn ${L === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => U("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        h && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${N}`,
            role: N === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": N,
            children: h
          }
        ),
        y && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: y
          }
        ),
        L === "import-group" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-team-wizard-body",
            "data-testid": "team-wizard-import-panel",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar", children: [
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-import-mode-switch",
                    role: "group",
                    "aria-label": "团队选择方式",
                    "data-testid": "team-wizard-import-mode-switch",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${T === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": T === "orca-group",
                          onClick: () => M("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${T === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": T === "custom-bots",
                          onClick: () => M("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  T === "orca-group" && Ce.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    ie && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: c,
                        onChange: (s) => oe(s.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": ie,
                        onClick: () => G((s) => !s),
                        children: ie ? "收起其他项目群组" : `展开其他项目群组 (${Ce.length})`
                      }
                    )
                  ] }),
                  T === "custom-bots" && /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-import-mode-switch",
                      role: "group",
                      "aria-label": "主机筛选",
                      "data-testid": "team-wizard-host-filter",
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${X === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": X === "local",
                            onClick: () => q("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${X === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": X === "all",
                            onClick: () => q("all"),
                            children: "全部"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "team-wizard-refresh-groups-btn",
                      disabled: g,
                      onClick: A,
                      children: g ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              b ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-import-empty",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现可导入的视频协作团队" }),
                    /* @__PURE__ */ e.jsx("p", { className: "ovs-bots-empty-note", children: "你可以刷新发现本机与已配对主机上的 Orca 群组或 Bot，或切换到「从模板创建团队」快速组建专属编队。" }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-template-btn",
                        onClick: () => U("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : T === "orca-group" ? Ee.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      k.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => M("custom-bots"),
                        children: "切换到「按 Bot 自选」→"
                      }
                    )
                  ]
                }
              ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-group-selector-list",
                    "data-testid": "team-wizard-group-list",
                    children: Ee.map((s) => {
                      const d = r?.groupId === s.groupId, v = s.hostLabel ?? (s.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${d ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${s.groupId}`,
                          "aria-pressed": d,
                          onClick: () => D(s),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: s.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${s.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${s.groupId}`,
                                    children: v
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  s.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: s.members.map((Z) => Z.displayName).join(" · ") })
                          ]
                        },
                        s.groupId
                      );
                    })
                  }
                ),
                r && ct(`成员勾选：${r.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || !r || ke === 0,
                    onClick: De,
                    children: Ze
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                ct("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || ke === 0,
                    onClick: De,
                    children: Ze
                  }
                ) })
              ] })
            ]
          }
        ),
        L === "create-template" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-team-wizard-body",
            "data-testid": "team-wizard-template-panel",
            children: [
              /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-template-grid",
                  "data-testid": "team-wizard-template-grid",
                  children: qe.map((s) => {
                    const d = s.templateId === B.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${d ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${s.templateId}`,
                        "aria-pressed": d,
                        onClick: () => Re(s.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: s.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              s.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: s.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: s.members.map((v) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: v.isDefaultLead ? `★ ${v.defaultName}` : v.defaultName }, v.roleKey)) })
                        ]
                      },
                      s.templateId
                    );
                  })
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "ovs-wizard-disclosure-btn",
                  "data-testid": "team-wizard-advanced-toggle",
                  "aria-expanded": O,
                  onClick: () => se((s) => !s),
                  children: O ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              O && /* @__PURE__ */ e.jsxs(
                "section",
                {
                  className: "ovs-bots-section",
                  "data-testid": "team-wizard-advanced-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-form-row", children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "team-wizard-group-name-input",
                            value: ae,
                            onChange: (s) => re(s.target.value),
                            placeholder: "输入团队名称"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: "绑定工作区（可选）" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "team-wizard-worktree-input",
                            value: de,
                            onChange: (s) => fe(s.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: B.members.map((s) => {
                      const d = ue.includes(s.roleKey), v = s.roleKey === K;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${d ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${s.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${s.roleKey}`,
                                checked: d,
                                onChange: () => ze(s.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${s.roleKey}`,
                                    disabled: !d,
                                    value: he[s.roleKey] ?? s.defaultName,
                                    onChange: (Z) => be((Ge) => ({
                                      ...Ge,
                                      [s.roleKey]: Z.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !d,
                                    className: `ovs-crown-btn ${v ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${s.roleKey}`,
                                    onClick: () => xe(s.roleKey),
                                    children: v ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: s.purposeOneLine })
                            ] })
                          ] })
                        },
                        s.roleKey
                      );
                    }) })
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-footer-actions", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-provision-btn",
                    disabled: f || ue.length === 0,
                    onClick: Ve,
                    children: f ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: f,
                    onClick: Le,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              Me.length > 0 && /* @__PURE__ */ e.jsxs(
                "section",
                {
                  className: "ovs-bots-section",
                  "data-testid": "team-wizard-handoff-status",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-readiness-summary-bar", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成员创建与绑定进度" }),
                      /* @__PURE__ */ e.jsxs(
                        "span",
                        {
                          className: "aio-soft-pill",
                          "data-testid": "team-wizard-readiness-progress",
                          children: [
                            "已就绪 ",
                            Ae,
                            " / ",
                            a
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Me.map((s) => {
                      const d = Nt[s.state] ?? Nt.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${s.roleKey}`,
                          "data-approval-state": s.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: s.isDefaultLead ? `★ ${s.displayName}` : s.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${d.cls}`, children: d.label })
                          ]
                        },
                        s.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Oe && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": x,
                    onClick: () => z((s) => !s),
                    children: x ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                x && /* @__PURE__ */ e.jsxs(
                  "section",
                  {
                    className: "ovs-bots-section ovs-guided-setup-card",
                    style: { marginTop: 8 },
                    "data-testid": "team-wizard-guided-setup-card",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "pre",
                        {
                          className: "ovs-guided-prompt-pre",
                          "data-testid": "team-wizard-prompt-preview",
                          children: Oe
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: ye === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": ye,
                          onClick: () => {
                            He();
                          },
                          children: ye === "copied" ? "已重新复制 ✓" : ye === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
                        }
                      ) })
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ] })
    }
  );
}
function Oa(n) {
  return qt[n === "director-bot" || n === "visual-grade-bot" || n === "audio-beat-bot" || n === "edit-export-bot" ? n : "director-bot"];
}
function Ja({
  open: n,
  locale: t,
  pendingPatches: o,
  pendingNeedsMeCards: m,
  activeExecutionPlan: u,
  conflictSessions: i,
  autoApprovePolicy: g,
  conflictAuditLog: f,
  rolledBackAuditIds: C,
  activeComparePatchId: h,
  activeCompareCandidateId: N,
  onClose: y,
  onAcceptPatch: p,
  onRejectPatch: E,
  onToggleComparePatch: A,
  onSelectNeedsMeOption: P,
  onFreeformNeedsMeReply: F,
  onToggleSplitCompareCandidate: $,
  onToggleAutoApprovePolicy: I,
  onRollbackConflictAudit: j
}) {
  if (!n) return null;
  const k = new Set(C), S = [...f].reverse().find((w) => !k.has(w.auditId));
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover ovs-plugin-proposals-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "待采纳提案与待确认事项" : "Proposals & Needs Me",
      "data-testid": "plugin-proposals-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "待采纳提案 / Needs Me" : "Proposals / Needs Me" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: "来自 Orca 协作群聊的提案与待决策项，可一键分屏对比、采纳或回滚" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              "data-testid": "close-plugin-proposals-btn",
              onClick: y,
              children: "×"
            }
          )
        ] }),
        m.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: m.map((w) => {
              const L = w.conflictId ? i.find((U) => U.conflictId === w.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                ea,
                {
                  locale: t,
                  card: w,
                  activePlan: u,
                  conflictSession: L,
                  autoApprovePolicy: g,
                  conflictAuditLog: f,
                  rolledBackAuditIds: C,
                  activeCompareCandidateId: N,
                  onSelectOption: P,
                  onFreeformReply: F,
                  onToggleSplitComparePatch: $,
                  onToggleAutoApprovePolicy: I,
                  onRollbackConflictAudit: j
                },
                w.decisionId
              );
            })
          }
        ),
        S && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                S.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => j(S.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        o.length === 0 && m.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: o.map((w) => {
          const L = Oa(w.authorBotId), U = h === w.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${w.patchId}`,
              style: { borderLeftColor: L.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${L.colorHex}26`,
                        color: L.colorHex,
                        borderColor: `${L.colorHex}66`
                      },
                      children: L.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: w.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${w.patchId}`,
                      onClick: () => p(w.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${U ? "aio-btn-active" : ""}`,
                      onClick: () => A(w.patchId),
                      children: U ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => E(w.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            w.patchId
          );
        }) })
      ]
    }
  );
}
export {
  Ha as A,
  Ua as D,
  Wa as E,
  Za as G,
  Ba as I,
  Ya as M,
  Ka as O,
  Ja as P,
  qa as S,
  Qa as T,
  gt as W,
  Va as a,
  Da as b,
  Ga as c,
  Xa as d,
  La as e,
  ga as f,
  $a as g,
  za as s
};
