/* Bundled offline from IcestoneTech/video-studio-core@3560cb859a26153008ef17add40cd503b8b97f7b (@ovs/workbench-ui) */
import { aj as Dt, ak as Rt, al as Pt, am as Ft, an as Lt, ao as zt, a1 as ht, ap as it, ab as Et, MATH_EXPLAINER_TEMPLATES as bt, aq as Bt, x as Ut, getMathExplainerTemplate as xt, ar as Vt, as as Ht, y as Zt, at as Kt, au as pt, av as Gt, aw as ot, ax as Mt, ay as qt, az as Wt, aA as Yt, ah as Xt, ai as Qt, a7 as Jt, aB as ea, aC as ta, aD as aa, aE as sa, aF as et, containsPlaintextApiCredential as tt, DEFAULT_BUILTIN_OVS_SKILLS as vt, hasRedLinesHeading as at, hasUnclosedCodeFence as gt, _ as na } from "./core-schema.js";
import { g as ia, u as oa, b as la, a as ra, S as da, N as ca } from "./workbench-components.js";
import { r as i, j as e } from "./react-vendor.js";
import { o as Tt, s as Ie, a as jt, d as ua, n as ma } from "./zod-vendor.js";
import { o as lt, M as Nt, P as ft, m as yt, g as pa, n as ha } from "./ovs-engines.js";
const Ct = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], ba = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, xa = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function va(n) {
  return Dt(n) || ba.test(n);
}
const ga = Tt({
  timecode: Ie().trim().min(1).max(40).optional(),
  label: Ie().trim().min(1).max(240)
}).strict(), ja = Tt({
  title: Ie().trim().min(1).max(160),
  lutLabel: Ie().trim().min(1).max(120).optional(),
  lutId: Ie().trim().min(1).max(80).optional(),
  bpm: ma().finite().positive().max(300).optional(),
  pacing: Ie().trim().min(1).max(120).optional(),
  budgetLabel: Ie().trim().min(1).max(80).optional(),
  hook0to3s: Ie().trim().min(1).max(400),
  midBeats: jt(ua([Ie().trim().min(1).max(240), ga])).max(12).optional(),
  ctaEndcard: Ie().trim().min(1).max(240).optional(),
  activeSimPreferences: jt(Ie().trim().min(1).max(160)).max(5).optional(),
  scopeTag: Ie().trim().min(1).max(80).optional()
}).strict();
function Na(n) {
  let t;
  try {
    t = JSON.parse(n);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const s = t, c = s.budgetLabel ?? (typeof s.budgetUsd == "number" && Number.isFinite(s.budgetUsd) ? `$${s.budgetUsd.toFixed(2)}` : typeof s.budget == "number" && Number.isFinite(s.budget) ? `$${s.budget.toFixed(2)}` : s.budget), m = {
    title: s.title,
    ...s.lutLabel !== void 0 || s.cinematicLut !== void 0 ? { lutLabel: s.lutLabel ?? s.cinematicLut } : {},
    ...s.lutId !== void 0 ? { lutId: s.lutId } : {},
    ...s.bpm !== void 0 ? { bpm: s.bpm } : {},
    ...s.pacing !== void 0 ? { pacing: s.pacing } : {},
    ...c !== void 0 ? { budgetLabel: c } : {},
    hook0to3s: s.hook0to3s ?? s.hook,
    ...s.midBeats !== void 0 || s.beats !== void 0 ? { midBeats: s.midBeats ?? s.beats } : {},
    ...s.ctaEndcard !== void 0 ? { ctaEndcard: s.ctaEndcard } : {},
    ...s.activeSimPreferences !== void 0 || s.rememberedPreferences !== void 0 ? {
      activeSimPreferences: s.activeSimPreferences ?? s.rememberedPreferences
    } : {},
    ...s.scopeTag !== void 0 ? { scopeTag: s.scopeTag } : {}
  }, o = ja.safeParse(m);
  return o.success ? o.data : null;
}
function fa(n) {
  if (typeof n != "string") return;
  const t = n.trim();
  return xa.test(t) ? t : void 0;
}
function rt(n, t) {
  if (typeof n != "string") return;
  const s = n.trim();
  return s.length > 0 && s.length <= t ? s : void 0;
}
function ya(n) {
  let t;
  try {
    t = JSON.parse(n);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const s = t, c = rt(
    s.contactSheetPngPath,
    4096
  ), m = fa(
    s.contactSheetPreviewDataUrl ?? s.previewDataUrl
  ), o = rt(s.videoPath, 4096), h = rt(s.scopeTag, 80);
  let f = s;
  if (s.report && typeof s.report == "object" && !Array.isArray(s.report))
    f = s.report;
  else {
    const {
      contactSheetPngPath: g,
      contactSheetPreviewDataUrl: N,
      previewDataUrl: w,
      videoPath: b,
      scopeTag: D,
      ...A
    } = s;
    f = A;
  }
  const S = Pt.safeParse(f);
  return S.success ? {
    report: S.data,
    ...c ? { contactSheetPngPath: c } : {},
    ...m ? { contactSheetPreviewDataUrl: m } : {},
    ...o ? { videoPath: o } : {},
    ...h ? { scopeTag: h } : {}
  } : null;
}
const Ca = /^\s*```ovs-treatment\s*$/, ka = /^\s*```ovs-aesthetic-report\s*$/, Sa = /^\s*```\s*$/;
function Ja(n) {
  const t = n.split(/\r\n?|\n/), s = [];
  let c = [];
  const m = () => {
    const h = c.join(`
`);
    c = [], h.trim().length > 0 && s.push({ kind: "markdown", text: h });
  };
  let o = 0;
  for (; o < t.length; ) {
    const h = t[o], f = Ca.test(h), S = !f && ka.test(h);
    if (!f && !S) {
      c.push(h), o += 1;
      continue;
    }
    const g = o, N = [];
    o += 1;
    let w = !1;
    for (; o < t.length; ) {
      if (Sa.test(t[o])) {
        w = !0, o += 1;
        break;
      }
      N.push(t[o]), o += 1;
    }
    if (!w) {
      c.push(...t.slice(g, o));
      continue;
    }
    const b = N.join(`
`);
    if (f) {
      const D = Na(b);
      if (D) {
        m(), s.push({
          kind: "treatment",
          rawBlock: b,
          data: D
        });
        continue;
      }
    } else {
      const D = ya(b);
      if (D) {
        m(), s.push({
          kind: "aesthetic-report",
          rawBlock: b,
          data: D
        });
        continue;
      }
    }
    c.push(...t.slice(g, o));
  }
  return m(), s;
}
function es(n) {
  const t = n.filter((c) => c.status === "ADOPTED").slice(0, Rt);
  return t.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${t.map(
    (c) => `- [${c.scopeTag}] ${c.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function ts(n) {
  return Ft(n);
}
function as(n, t) {
  return Lt(n, t);
}
const kt = Object.freeze([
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
]), ss = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), ns = Object.freeze([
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
function is(n, t = 120, s = 48e3) {
  const c = Math.max(1, Math.min(30, n)), m = Math.max(60, Math.min(200, t)), o = Math.round(c * s), h = new Float32Array(o), f = Math.round(60 / m * s), S = Math.round(0.025 * s);
  for (let g = 0; g < o; g += f) {
    const N = Math.min(o, g + S);
    for (let w = g; w < N; w += 1) {
      const b = 1 - (w - g) / S, D = (w - g) / s;
      h[w] = 0.85 * b * Math.sin(2 * Math.PI * 120 * D);
    }
  }
  return h;
}
function os({
  open: n,
  report: t,
  defaultScopeTag: s = "current-style",
  onClose: c,
  onSubmitTasteCorrection: m
}) {
  const [o, h] = i.useState(""), [f, S] = i.useState(
    "current_style"
  ), [g, N] = i.useState(!1), [w, b] = i.useState(null), [D, A] = i.useState(null);
  if (!n) return null;
  const O = f === "global" ? "global" : s.trim() || "current-style", $ = (k) => {
    const j = !!w;
    b(null), A(null), h((y) => {
      const T = y.trim();
      if (j || !T || Ct.includes(T))
        return k;
      const _ = `${T}；${k}`;
      return _.length <= 140 ? _ : k;
    });
  }, p = async (k) => {
    k.preventDefault(), b(null), A(null);
    const j = o.trim();
    if (!j) {
      b("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (j.length > 140) {
      b("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (va(j)) {
      b("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    N(!0);
    try {
      const y = await m({
        directive: j,
        scopeMode: f,
        scopeTag: O,
        report: t
      });
      if (y && !y.ok) {
        b("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      A("已沉淀到团队品味经验并派发局部返修"), h("");
    } catch (y) {
      b(
        y instanceof Error ? y.message : "提交品味纠偏失败，请检查输入。"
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
              onClick: c,
              children: "✕"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: Ct.map((k) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${o.trim() === k ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${k}`,
            onClick: () => $(k),
            children: k
          },
          k
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (k) => void p(k), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: o,
              disabled: g,
              onChange: (k) => {
                h(k.target.value), w && b(null), D && A(null);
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
                  onChange: () => S("current_style")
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
                  onChange: () => S("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          w && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: w }),
          D && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: D }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-submit-row", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "taste-correction-submit",
              disabled: g,
              children: g ? "正在沉淀并派发…" : "沉淀经验并立即返修"
            }
          ) })
        ] })
      ]
    }
  );
}
const wa = [
  {
    mode: "plan_only",
    labelZh: "仅计划",
    labelEn: "Plan only",
    descZh: "只出分镜和预估费用，不修改工程或发起付费调用"
  },
  {
    mode: "ask_before_generating",
    labelZh: "先确认",
    labelEn: "Ask first",
    descZh: "生成或外调前先请求确认（推荐默认）"
  },
  {
    mode: "generate_without_asking",
    labelZh: "全自动",
    labelEn: "Auto",
    descZh: "在预算上限内自动执行提案与本地流程"
  }
], Ia = [
  "fal",
  "runway",
  "flux",
  "kling",
  "veo",
  "comfyui"
];
function _a(n) {
  for (const t of Ia) {
    const s = n.find((c) => c.providerId === t);
    if (s?.lastBalance && (s.lastBalance.status === "available" || s.lastBalance.status === "permission_required"))
      return s;
  }
  return null;
}
function Ea(n, t) {
  if (t.status === "available" && t.unit === "usd" && t.amount !== void 0) {
    const s = t.amount < 0 ? "-" : "";
    return `${n} 账户余额：${s}$${Math.abs(t.amount).toFixed(2)}`;
  }
  return `${n} 账户余额：${t.formattedLabel}`;
}
function ls({
  open: n,
  locale: t,
  permissionMode: s,
  budgetGuard: c,
  projectSpentUsd: m,
  costLedger: o,
  vaultRecords: h = [],
  onRefreshProviderBalance: f,
  onChangePermissionMode: S,
  onUpdateBudgetCap: g,
  onOpenModelSettings: N
}) {
  const [w, b] = i.useState(
    () => c.projectCostCapUsd.toFixed(2)
  ), [D, A] = i.useState(
    () => c.runCostCapUsd.toFixed(2)
  ), [O, $] = i.useState(null), [p, k] = i.useState(!1), j = i.useRef(!1), y = i.useRef(0), T = i.useRef(!0);
  if (i.useEffect(() => (T.current = !0, () => {
    T.current = !1, j.current = !1, y.current += 1;
  }), []), i.useEffect(() => {
    b(c.projectCostCapUsd.toFixed(2)), A(c.runCostCapUsd.toFixed(2)), $(null), n || (j.current = !1, y.current += 1, k(!1));
  }, [n, c.projectCostCapUsd, c.runCostCapUsd]), !n) return null;
  const _ = zt(c), F = Math.max(0.01, c.projectCostCapUsd), B = _ ? 0 : Math.min(100, Math.round(m / F * 100)), M = `$${m.toFixed(2)}/$${Number.isInteger(c.projectCostCapUsd) ? c.projectCostCapUsd.toFixed(0) : c.projectCostCapUsd.toFixed(2)}`, te = () => {
    if (!g) return;
    const v = w.trim(), R = D.trim(), Y = v === "" ? Number.NaN : Number(v), X = R === "" ? Number.NaN : Number(R);
    if (!Number.isFinite(Y) || !Number.isFinite(X) || Y < 0 || Y > 1e5 || X < 0 || X > 100) {
      $(
        t === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let ee = it(X, "runCostCapUsd"), P = it(Y, "projectCostCapUsd");
    const q = c.projectCostCapUsd <= 0 || c.runCostCapUsd <= 0, W = P < c.projectCostCapUsd - 1e-12, L = Math.abs(ee - c.runCostCapUsd) <= 1e-12;
    q && P > c.projectCostCapUsd + 1e-12 && P > 0 && L && ee <= 0 ? ee = it(
      Math.min(Et.runCostCapUsd, P),
      "runCostCapUsd"
    ) : ee > P + 1e-12 && (W && L ? ee = P : P = ee), $(null), b(P.toFixed(2)), A(ee.toFixed(2)), g(ee, P);
  }, Z = _a(h);
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-cost-ledger-panel ovs-composer-upward-popover ovs-guardrail-popover",
      "data-testid": "cost-ledger-panel",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "执行护栏与费用预算" : "Guardrail & Budget",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
          /* @__PURE__ */ e.jsxs("strong", { children: [
            "🛡 ",
            t === "zh-CN" ? "执行护栏与费用预算" : "Execution Guardrail & Budget"
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: _ ? t === "zh-CN" ? `单次上限 $0.00 · 工程 ${M}（$0 纯本地）` : `Run $0.00 · Project ${M} ($0 Local)` : `单次上限 $${c.runCostCapUsd.toFixed(2)} · 工程 ${M}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: wa.map((v) => {
          const R = s === v.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": R,
              className: `aio-chip-btn ${R ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${v.mode}`,
              title: v.descZh,
              onMouseDown: (Y) => Y.preventDefault(),
              onClick: () => S?.(v.mode),
              children: t === "zh-CN" ? v.labelZh : v.labelEn
            },
            v.mode
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-progress", "aria-label": "预算进度", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-progress-bar", children: /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-guardrail-progress-fill",
              style: { width: `${B}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            B,
            "%"
          ] })
        ] }),
        Z && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: Z.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Ea(
                Z.providerId,
                Z.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: p || !f,
                  onMouseDown: (v) => v.preventDefault(),
                  onClick: () => {
                    if (!f || j.current) return;
                    j.current = !0;
                    const v = ++y.current;
                    k(!0), (async () => {
                      try {
                        await f(Z.providerId);
                      } catch {
                      } finally {
                        y.current === v && (j.current = !1, T.current && k(!1));
                      }
                    })();
                  },
                  children: p ? "刷新中" : "刷新"
                }
              )
            ]
          }
        ),
        g && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${_ ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (v) => v.preventDefault(),
                onClick: () => {
                  $(null), g(0, 0);
                },
                children: t === "zh-CN" ? "$0 纯本地" : "$0 Local"
              }
            ),
            [
              { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
              { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
              { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
            ].map((v) => /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${!_ && Math.abs(c.runCostCapUsd - v.run) <= 1e-6 && Math.abs(c.projectCostCapUsd - v.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (R) => R.preventDefault(),
                onClick: () => {
                  $(null), g(v.run, v.proj);
                },
                children: v.label
              },
              v.label
            )),
            N && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (v) => v.preventDefault(),
                onClick: N,
                children: "模型与密钥设置"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-custom-row", "data-testid": "guardrail-custom-cap-form", children: [
            /* @__PURE__ */ e.jsxs("label", { className: "ovs-guardrail-custom-field", children: [
              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "工程总预算 ($)" : "Project ($)" }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "number",
                  min: 0,
                  max: 1e5,
                  step: "0.5",
                  inputMode: "decimal",
                  "data-testid": "guardrail-custom-project-cap-input",
                  value: w,
                  onChange: (v) => {
                    b(v.target.value), O && $(null);
                  },
                  onKeyDown: (v) => {
                    v.key === "Enter" && (v.preventDefault(), v.stopPropagation(), te());
                  }
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("label", { className: "ovs-guardrail-custom-field", children: [
              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "单次上限 ($)" : "Run ($)" }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "number",
                  min: 0,
                  max: 100,
                  step: "0.1",
                  inputMode: "decimal",
                  "data-testid": "guardrail-custom-run-cap-input",
                  value: D,
                  onChange: (v) => {
                    A(v.target.value), O && $(null);
                  },
                  onKeyDown: (v) => {
                    v.key === "Enter" && (v.preventDefault(), v.stopPropagation(), te());
                  }
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent ovs-guardrail-apply-btn",
                "data-testid": "guardrail-custom-cap-apply-btn",
                onMouseDown: (v) => v.preventDefault(),
                onClick: te,
                children: t === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          O && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: O })
        ] }),
        o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: o.slice(-6).map((v) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            ht(v.stepId),
            " ·",
            " ",
            ht(v.providerId)
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
            "$",
            (v.actualCostUsd ?? v.estimatedCostUsd).toFixed(2)
          ] })
        ] }, v.entryId)) })
      ]
    }
  );
}
const Ma = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function rs({
  open: n,
  locale: t,
  orcaConnected: s,
  loadingEngines: c = !1,
  loadingModels: m = !1,
  engines: o,
  models: h,
  selectedAgentId: f,
  selectedModelId: S,
  selectedEffort: g,
  hasActiveSession: N,
  onSelectEngine: w,
  onSelectModel: b,
  onSelectEffort: D
}) {
  if (!n) return null;
  const A = !s || o.length === 0, O = h.find((p) => p.modelId === S) ?? h.find((p) => p.isDefault) ?? h[0] ?? null, $ = !!(O && O.effortsKnown !== !1 && O.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: A ? /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "ovs-model-offline-box",
          "data-testid": "composer-model-offline-notice",
          children: [
            /* @__PURE__ */ e.jsx("strong", { children: c ? "正在检测本机 Agent 引擎…" : "离线内置引擎（未连接 Orca）" }),
            /* @__PURE__ */ e.jsx("small", { children: "连接 Orca 后将自动加载本机真实已安装引擎（Codex / Antigravity / Claude 等）与对应模型列表。" })
          ]
        }
      ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "已安装引擎" : "ENGINES" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: o.map((p) => {
          const k = p.agentId === f;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": k,
              className: `aio-chip-btn ${k ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${p.agentId}`,
              onMouseDown: (j) => j.preventDefault(),
              onClick: () => w(p.agentId),
              children: p.displayName
            },
            p.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "可用模型" : "MODELS" }),
        m ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : h.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: h.map((p) => {
          const k = p.modelId === O?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": k,
              className: `ovs-harness-menu-item ${k ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${p.modelId}`,
              onMouseDown: (j) => j.preventDefault(),
              onClick: () => b(
                p.modelId,
                p.defaultEffort ?? p.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  k ? "✓ " : "",
                  p.label
                ] }),
                p.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            p.modelId
          );
        }) }),
        $ && O && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: O.efforts.map((p) => {
            const k = (g ?? O.defaultEffort) === p;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${k ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${p}`,
                onMouseDown: (j) => j.preventDefault(),
                onClick: () => D(p),
                children: Ma[p]
              },
              p
            );
          }) })
        ] }),
        N && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function ds({
  open: n,
  locale: t,
  onPickAttachment: s,
  onTriggerMention: c,
  onTriggerSlash: m,
  onTriggerSkills: o
}) {
  return n ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-plus-menu-popover",
      "data-testid": "composer-plus-menu-popover",
      role: "menu",
      "aria-label": t === "zh-CN" ? "创作工具菜单" : "Composer Actions",
      children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "menuitem",
            className: "ovs-harness-menu-item",
            "data-testid": "harness-attach-file-btn",
            onMouseDown: (h) => h.preventDefault(),
            onClick: s,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "📎 ",
                t === "zh-CN" ? "添加附件" : "Attachment"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "视频 / 音频 / 图片" : "Media & files" })
            ] })
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "menuitem",
            className: "ovs-harness-menu-item",
            "data-testid": "harness-mention-btn",
            onMouseDown: (h) => h.preventDefault(),
            onClick: c,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "@ ",
                t === "zh-CN" ? "点名成员" : "Mention Member"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "指定成员或 @everyone" : "Target member" })
            ] })
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "menuitem",
            className: "ovs-harness-menu-item",
            "data-testid": "harness-slash-btn",
            onMouseDown: (h) => h.preventDefault(),
            onClick: m,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "/ ",
                t === "zh-CN" ? "快捷指令" : "Slash Command"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "规划 / 调色 / 卡点" : "Workflows" })
            ] })
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "menuitem",
            className: "ovs-harness-menu-item",
            "data-testid": "harness-skills-btn",
            onMouseDown: (h) => h.preventDefault(),
            onClick: o,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "✦ ",
                t === "zh-CN" ? "创作技能" : "Creative Skill"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "预设视频编排技能" : "Installed skills" })
            ] })
          }
        )
      ]
    }
  ) : null;
}
function cs({
  open: n,
  locale: t,
  members: s,
  defaultResponderBotId: c,
  mentionOnly: m,
  onSelectResponder: o,
  onSelectMentionOnly: h
}) {
  return n ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-replies-popover",
      "data-testid": "composer-replies-popover",
      role: "listbox",
      "aria-label": t === "zh-CN" ? "选择默认回复成员" : "Default Responder",
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "默认接单成员" : "DEFAULT RESPONDER" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: s.map((f) => {
          const S = !m && f.botId === c;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": S,
              className: `ovs-harness-menu-item ${S ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${f.botId}`,
              onMouseDown: (g) => g.preventDefault(),
              onClick: () => o(f.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  S ? "✓ " : "",
                  f.displayName
                ] }),
                /* @__PURE__ */ e.jsx("span", { children: f.paused ? "已暂停" : f.isRemoteHost ? f.hostLabel ?? "远端" : "本机" })
              ] })
            },
            f.botId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-header-menu-divider" }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "option",
            "aria-selected": m,
            className: `ovs-harness-menu-item ${m ? "ovs-menu-item-selected" : ""}`,
            "data-testid": "replies-mention-only-btn",
            onMouseDown: (f) => f.preventDefault(),
            onClick: h,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                m ? "✓ " : "",
                t === "zh-CN" ? "仅 @ 点名触发" : "Mentions only"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "未 @ 时不自动派单" : "No auto-lead" })
            ] })
          }
        )
      ]
    }
  ) : null;
}
function us({
  open: n,
  locale: t,
  memberName: s,
  environments: c,
  activeEnvironmentId: m,
  sessions: o,
  activeSessionId: h,
  loading: f = !1,
  onClose: S,
  onSelectEnvironment: g,
  onSelectSession: N,
  onCreateNewSession: w,
  onRenameSession: b
}) {
  const [D, A] = i.useState(null), [O, $] = i.useState("");
  return n ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-session-popover",
      "data-testid": "member-session-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "对话会话切换与主机环境" : "Sessions & Host",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-popover-head", children: [
          /* @__PURE__ */ e.jsxs("strong", { children: [
            s,
            " · 对话与运行环境"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-popover-head-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "session-new-chat-btn",
                onMouseDown: (p) => p.preventDefault(),
                onClick: w,
                children: "+ 新建对话"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "aria-label": "关闭",
                onMouseDown: (p) => p.preventDefault(),
                onClick: S,
                children: "×"
              }
            )
          ] })
        ] }),
        c.length > 0 && g && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: c.map((p) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${p.id === m ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${p.id}`,
              disabled: !p.reachable,
              onMouseDown: (k) => k.preventDefault(),
              onClick: () => g(p.id),
              children: [
                "🖥 ",
                p.label
              ]
            },
            p.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        f ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: o.map((p) => {
          const k = p.sessionId === h, j = p.isGroupReadonlyProxy || p.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${k ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${p.sessionId}`,
              children: D === p.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${p.sessionId}`,
                    value: O,
                    onChange: (y) => $(y.target.value),
                    onKeyDown: (y) => {
                      if (y.key === "Enter") {
                        y.preventDefault();
                        const T = O.trim();
                        T && b(p.sessionId, T), A(null);
                      } else y.key === "Escape" && (y.preventDefault(), A(null));
                    },
                    autoFocus: !0
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": `session-rename-save-${p.sessionId}`,
                    onClick: () => {
                      const y = O.trim();
                      y && b(p.sessionId, y), A(null);
                    },
                    children: "保存"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: () => A(null),
                    children: "取消"
                  }
                )
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": k,
                    disabled: j,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${p.sessionId}`,
                    onMouseDown: (y) => y.preventDefault(),
                    onClick: () => N(p.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        k ? "✓ " : "",
                        p.title
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-badges", children: [
                        p.isHome && /* @__PURE__ */ e.jsx("small", { children: "Home" }),
                        p.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "群只读" }),
                        p.modelId && /* @__PURE__ */ e.jsx("small", { children: p.modelId })
                      ] })
                    ]
                  }
                ),
                !j && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${p.sessionId}`,
                    "aria-label": `重命名 ${p.title}`,
                    onMouseDown: (y) => y.preventDefault(),
                    onClick: () => {
                      A(p.sessionId), $(p.title);
                    },
                    children: "重命名"
                  }
                )
              ] })
            },
            p.sessionId
          );
        }) })
      ]
    }
  ) : null;
}
function ms({
  generationCard: n,
  locale: t,
  open: s,
  connectedMemberCount: c = 0,
  project: m,
  activeClip: o,
  activeGraph: h,
  luts: f,
  onToggleOpen: S,
  onUpdateColorGrade: g,
  onUpdateLut3d: N,
  onUpdateAudioMix: w,
  onSnapCutsToBeats: b,
  onApplyMotionTemplate: D,
  onSetClipTransition: A,
  onApplyCommercialMotion: O,
  onClearCommercialMotion: $,
  onApplyMotion3D: p,
  onClearMotion3D: k,
  onApplyProgrammaticMotion: j,
  onClearProgrammaticMotion: y,
  manimProbe: T = null,
  onApplyMathExplainer: _,
  onClearMathExplainer: F,
  onUpdateSubtitleCue: B
}) {
  const [M, te] = i.useState(
    kt[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [Z, v] = i.useState("in"), [R, Y] = i.useState("circleopen"), [X, ee] = i.useState(0.6), [P, q] = i.useState("kinetic_title"), [W, L] = i.useState(
    lt[0].defaultParams.title
  ), [Q, K] = i.useState(
    lt[0].defaultParams.subtitle
  ), [ae, x] = i.useState(320), [ne, oe] = i.useState("#38BDF8"), G = Nt[0], [C, z] = i.useState(G.id), [le, he] = i.useState(
    G.defaultScene.headline
  ), [be, ge] = i.useState(
    G.defaultScene.subtitle
  ), [fe, ye] = i.useState(
    G.defaultScene.accentColor
  ), [J, Ce] = i.useState(
    G.defaultScene.cameraOrbitDeg
  ), [U, re] = i.useState(
    G.defaultPostprocessing
  ), xe = ft[0], [Me, E] = i.useState(xe.id), [H, ie] = i.useState(
    xe.defaultParams.title
  ), [je, $e] = i.useState(
    xe.defaultParams.subtitle
  ), [De, Le] = i.useState(xe.defaultParams.bpm), [_e, ce] = i.useState(
    xe.defaultParams.accentColor
  ), Ne = bt[0], [Te, Re] = i.useState(Ne.id), [de, Pe] = i.useState(
    Ne.defaultScene.title
  ), [ke, ue] = i.useState(
    Ne.defaultScene.subtitle
  ), [ze, Ze] = i.useState(
    Ne.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Ke, Se] = i.useState(
    Ne.defaultScene.accentColor
  ), Ge = (a) => {
    Re(a);
    const u = xt(a);
    Pe(u.defaultScene.title), ue(u.defaultScene.subtitle), Ze(
      u.defaultScene.equations[0] ?? u.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Se(u.defaultScene.accentColor);
  }, Ye = (a) => {
    z(a);
    const u = yt(a);
    he(u.defaultScene.headline), ge(u.defaultScene.subtitle), ye(u.defaultScene.accentColor), Ce(u.defaultScene.cameraOrbitDeg), re(u.defaultPostprocessing);
  }, Be = (a) => {
    E(a);
    const u = ha(a);
    ie(u.defaultParams.title), $e(u.defaultParams.subtitle), Le(u.defaultParams.bpm), ce(u.defaultParams.accentColor);
  }, we = (a) => {
    q(a);
    const u = pa(a);
    L(u.defaultParams.title), K(u.defaultParams.subtitle), x(u.defaultParams.kpiValue), oe(u.defaultParams.accentColor);
  }, Ee = h?.nodes.find((a) => a.kind === "color_grade"), ve = h?.nodes.find((a) => a.kind === "lut_3d"), me = Ee && Ee.kind === "color_grade" ? Ee.params : Bt, Xe = ia(f), Ue = m.audioMixSpec, Ve = Ue && Ue.targetLufs <= -15 ? -16 : -14, qe = Ue?.ducking.enabled ?? !0, He = Ue?.ducking.attenuationDb ?? -8, Ae = m.tracks.find((a) => a.kind === "subtitle"), We = Ae?.clips[0] ?? null, Oe = We?.subtitleCues[0] ?? null, r = (a) => {
    !h || !Ee || Ee.kind !== "color_grade" || g(h.id, Ee.id, {
      ...me,
      ...a
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${s ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": s,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: S,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: s ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: t === "zh-CN" ? "Pro 检查器" : "Pro Inspector" })
            ]
          }
        ),
        s && /* @__PURE__ */ e.jsxs(
          "div",
          {
            id: "ovs-pro-inspector-body",
            className: "aio-pro-body",
            "data-testid": "pro-inspector-body",
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? c > 0 ? `已绑定 ${c} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : c > 0 ? `${c} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              n,
              o?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((a) => typeof o.metadata?.[a] == "string" ? /* @__PURE__ */ e.jsx("p", { children: o.metadata[a] }, a) : null)
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    me.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: me.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (a) => r({ exposure: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    me.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: me.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (a) => r({ contrast: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    me.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: me.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (a) => r({ saturation: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    me.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: me.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (a) => r({ temperature: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    me.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: me.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (a) => {
                        const u = Number(a.target.value);
                        r({ lift: [u, u, u] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    me.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: me.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (a) => {
                        const u = Number(a.target.value);
                        r({ gamma: [u, u, u] });
                      }
                    }
                  )
                ] }),
                ve && ve.kind === "lut_3d" && h && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: ve.params.lutId ?? "__none__",
                        onChange: (a) => N(
                          h.id,
                          ve.id,
                          a.target.value === "__none__" ? null : a.target.value,
                          ve.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Xe.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.id, children: a.title }, a.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(ve.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: ve.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (a) => N(
                          h.id,
                          ve.id,
                          ve.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${Ve === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => w(-14, qe, He),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ve === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => w(-16, qe, He),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: qe,
                      onChange: (a) => w(
                        Ve,
                        a.target.checked,
                        He
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    He,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: b,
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
                            className: `btn btn-secondary btn-compact ${Z === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => v("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${Z === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => v("out"),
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
                            value: R,
                            onChange: (a) => Y(
                              a.target.value
                            ),
                            children: Ut.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.presetId, children: t === "zh-CN" ? `${a.displayNameZh} (${a.presetId})` : a.displayNameEn }, a.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          X.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: X,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (a) => ee(Number(a.target.value))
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
                            disabled: !o,
                            onClick: () => {
                              o && A?.(o.id, Z, {
                                id: `tr_${o.id}_${Z}`,
                                presetId: R,
                                durationSec: X,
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
                            disabled: !o || !(Z === "in" ? o.transitionIn : o.transitionOut),
                            onClick: () => {
                              o && A?.(o.id, Z, null);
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
                          children: lt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${P === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${a.id}`,
                              onClick: () => we(a.id),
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
                            onChange: (a) => L(a.target.value)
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
                            value: Q,
                            onChange: (a) => K(a.target.value)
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
                              value: ae,
                              onChange: (a) => x(Math.max(0, Number(a.target.value) || 0))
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
                              value: ne,
                              onChange: (a) => oe(a.target.value)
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
                            disabled: !o,
                            onClick: () => {
                              o && O?.(o.id, P, {
                                title: W.trim() || "ORCA VIDEO STUDIO",
                                subtitle: Q,
                                kpiValue: ae,
                                accentColor: ne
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
                            disabled: !o || !o.metadata?.commercialMotion,
                            onClick: () => {
                              o && $?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Nt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${C === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${a.id}`,
                              onClick: () => Ye(a.id),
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
                                value: le,
                                onChange: (a) => he(a.target.value)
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
                                  value: be,
                                  onChange: (a) => ge(a.target.value)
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
                                  value: fe,
                                  onChange: (a) => ye(a.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              J,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: J,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (a) => Ce(Number(a.target.value))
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
                                  checked: U.bloom.enabled,
                                  onChange: (a) => re((u) => ({
                                    ...u,
                                    bloom: { ...u.bloom, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                U.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            U.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: U.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (a) => re((u) => ({
                                  ...u,
                                  bloom: { ...u.bloom, intensity: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: U.glitch.enabled,
                                  onChange: (a) => re((u) => ({
                                    ...u,
                                    glitch: { ...u.glitch, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(U.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            U.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: U.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (a) => re((u) => ({
                                  ...u,
                                  glitch: { ...u.glitch, intensity: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: U.noise.enabled,
                                  onChange: (a) => re((u) => ({
                                    ...u,
                                    noise: { ...u.noise, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(U.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            U.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: U.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (a) => re((u) => ({
                                  ...u,
                                  noise: { ...u.noise, opacity: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: U.depthOfField.enabled,
                                  onChange: (a) => re((u) => ({
                                    ...u,
                                    depthOfField: {
                                      ...u.depthOfField,
                                      enabled: a.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                U.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            U.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: U.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (a) => re((u) => ({
                                  ...u,
                                  depthOfField: {
                                    ...u.depthOfField,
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
                                  checked: U.vignette.enabled,
                                  onChange: (a) => re((u) => ({
                                    ...u,
                                    vignette: { ...u.vignette, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(U.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            U.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: U.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (a) => re((u) => ({
                                  ...u,
                                  vignette: { ...u.vignette, darkness: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: U.godRays.enabled,
                                  onChange: (a) => re((u) => ({
                                    ...u,
                                    godRays: { ...u.godRays, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                U.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            U.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: U.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (a) => re((u) => ({
                                  ...u,
                                  godRays: { ...u.godRays, exposure: Number(a.target.value) }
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
                                disabled: !o,
                                onClick: () => {
                                  if (!o) return;
                                  const a = yt(C);
                                  p?.(o.id, {
                                    ...a.defaultScene,
                                    presetId: C,
                                    headline: le.trim() || "ORCA STUDIO 3D",
                                    subtitle: be,
                                    accentColor: fe,
                                    cameraOrbitDeg: J,
                                    postprocessing: U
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
                                disabled: !o || !o.motion3D,
                                onClick: () => {
                                  o && k?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ft.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Me === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${a.id}`,
                              onClick: () => Be(a.id),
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
                                value: H,
                                onChange: (a) => ie(a.target.value)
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
                                  value: De,
                                  onChange: (a) => Le(Math.max(40, Math.min(240, Number(a.target.value) || 120)))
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
                                  onChange: (a) => ce(a.target.value)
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
                                disabled: !o,
                                onClick: () => {
                                  o && j?.(o.id, Me, {
                                    title: H.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: je,
                                    bpm: De,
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
                                disabled: !o || !o.metadata?.programmaticMotion,
                                onClick: () => {
                                  o && y?.(o.id);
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
                              className: `aio-manim-readiness-badge ${T?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": T?.healthy ? "true" : "false",
                              title: T?.healthy ? `Manim ${T.version ?? ""} (${T.binaryPath ?? "manim"})` : T?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: T?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: bt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Te === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${a.id}`,
                              onClick: () => Ge(a.id),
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
                                value: de,
                                onChange: (a) => Pe(a.target.value)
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
                                  value: ze,
                                  onChange: (a) => Ze(a.target.value)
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
                                  value: Ke,
                                  onChange: (a) => Se(a.target.value)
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
                                disabled: !o,
                                onClick: () => {
                                  if (!o) return;
                                  const a = xt(Te), u = ze.trim(), V = u ? [u, ...a.defaultScene.equations.slice(1)] : [...a.defaultScene.equations];
                                  _?.(o.id, {
                                    ...a.defaultScene,
                                    templateId: Te,
                                    title: de.trim() || a.defaultScene.title,
                                    subtitle: ke,
                                    equations: V,
                                    accentColor: Ke,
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
                                disabled: !o || !o.mathExplainer,
                                onClick: () => {
                                  o && F?.(o.id);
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
                          value: M,
                          onChange: (a) => te(a.target.value),
                          children: kt.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.id, children: a.name }, a.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !o,
                          onClick: () => {
                            o && D(o.id, M);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    Ae && We && Oe && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Oe.text,
                          onChange: (a) => B(Ae.id, We.id, {
                            ...Oe,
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
const Ta = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function ps({
  open: n,
  locale: t,
  projectName: s,
  orcaHostProbe: c,
  orcaConnection: m,
  orcaGroupTitle: o,
  discoveredBots: h,
  boundProjectPath: f,
  probing: S,
  onClose: g,
  onRecheckHost: N,
  onOpenOrcaApp: w,
  onImportTeam: b,
  onBindAndWatchProject: D,
  onCopyText: A
}) {
  const [O, $] = i.useState(null), [p, k] = i.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!n) return null;
  const j = c?.status ?? "not_installed", y = c?.installPluginCommand ?? Vt, T = f ?? m?.boundProjectPath ?? null, _ = m?.liveSyncPhase ?? (T ? "watching" : "unbound"), F = h.filter((v) => v.origin === "orca_real_bot"), B = F.filter((v) => v.signals.explicitProjectBinding || v.linkState === "linked_ready"), M = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void w().then($),
      children: "在 Orca 中打开"
    }
  ), te = async () => {
    const v = await A(y);
    $(
      v ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${y}`
    );
  }, Z = async () => {
    let v = T;
    if (v || (v = await D()), !v) return;
    const R = v, Y = Ht({
      projectFilePath: R,
      projectName: s,
      userIntentZh: p.trim() || "请四位 Bot 协同优化当前视频工程"
    }), X = await A(Y);
    $(
      X ? `已复制多 Bot 协作指令（已嵌入工程路径：${R}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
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
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: c?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: y }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void te(),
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
              disabled: S,
              onClick: N,
              children: S ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        j === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            M,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: S,
                onClick: N,
                children: S ? "检测中…" : "重新检测"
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: y }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void te(),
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
              disabled: S,
              onClick: N,
              children: S ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        j === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: B.length > 0 ? Ta[_] ?? _ : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${F.length} 位本机/远端真实 Bot` }),
          o?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: t === "zh-CN" ? `已绑定 Orca 协作群「${o}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${o}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          B.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: B.map((v) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: v.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: v.isRemoteHost ? `远端 · ${v.hostLabel ?? v.server?.name ?? v.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: v.paused ? "暂停" : v.linkState === "linked_ready" && c?.runtimeReachable ? "在线" : "待命" })
          ] }, v.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: T ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: p,
                onChange: (v) => k(v.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            M,
            B.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: b, children: "导入 Orca 团队" }),
            !T && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  D().then((v) => {
                    v && $(`已绑定并开启 Live Sync：${v}`);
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
                onClick: () => void Z(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        O && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: O })
      ]
    }
  );
}
const Aa = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, At = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Oa(n, t) {
  const s = n instanceof Error ? n.message : typeof n == "string" ? n : n != null ? String(n) : "", c = `${t ?? ""} ${s}`.replace(/`/g, "").trim(), m = c.toUpperCase(), o = c.toLowerCase();
  if (m.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (m.includes("UNTRUSTED_REPO_PATH") || m.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (m.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (m.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (m.includes("AUTH_REQUIRED") || o.includes("not logged into any github hosts") || o.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (m.includes("REMOTE_CONFLICT") || o.includes("non-fast-forward") || o.includes("fetch first") || o.includes("updates were rejected") || o.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (m.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (m.includes("INVALID_BRANCH_NAME"))
    return o.includes("directly from") || o.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (m.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (m.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (m.includes("ETIMEDOUT") || m.includes("ECONNREFUSED") || o.includes("timed out") || o.includes("timeout") || o.includes("could not resolve host") || o.includes("failed to connect") || o.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (m.includes("GH_COMMAND_FAILED") || m.includes("GIT_COMMAND_FAILED"))
    return o.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const h = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !h || At.test(h) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : h;
}
function Je(n, t) {
  const s = t.repoSlug.trim(), c = t.commitMessage.trim(), m = t.branchName.trim();
  switch (n) {
    case "init_backup":
      return {
        ...c ? { commitMessage: c } : {},
        ...s ? { repoFullName: s } : {}
      };
    case "connect_repo":
      return {
        ...s ? { repoFullName: s } : {},
        ...c ? { commitMessage: c } : {}
      };
    case "commit_version":
      return {
        ...c ? { commitMessage: c } : {}
      };
    case "create_variant_branch":
      return {
        branchName: m || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: c || "剪辑方案评审 PR"
      };
  }
}
function hs({
  open: n,
  locale: t,
  githubBinding: s,
  boundProjectPath: c,
  busy: m,
  statusMessage: o,
  onClose: h,
  onBindProject: f,
  onRunAction: S
}) {
  const [g, N] = i.useState(s?.repoFullName ?? ""), [w, b] = i.useState("variant/warm-cut"), [D, A] = i.useState("保存当前剪辑版本"), O = i.useRef(s?.repoFullName);
  if (i.useEffect(() => {
    const T = s?.repoFullName;
    T && T !== O.current && (O.current = T, N((_) => _.trim().length === 0 ? T : _));
  }, [s?.repoFullName]), !n) return null;
  const $ = s?.status ?? "not_connected", p = s?.pendingChangeSummary ?? [], k = {
    repoSlug: g,
    commitMessage: D,
    branchName: w
  }, j = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, y = o ? At.test(o) ? Oa(o) : o.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": $,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Aa[$] ?? $ })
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
        $ === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "需要本机 GitHub CLI 认证" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: s?.authGuidanceText ? s.authGuidanceText.replace(/`/g, "") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                "请在终端运行 ",
                /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }),
                " ",
                "完成官方登录。工作台绝不采集、输入或保存任何明文 Token。"
              ] }) }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-cmd-box", children: /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }) })
            ]
          }
        ),
        !c && /* @__PURE__ */ e.jsxs(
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
                    disabled: m,
                    onClick: () => void f(),
                    children: m ? "正在打开保存框…" : "保存独立工程目录"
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
          c && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: c,
                children: c
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: s?.repoFullName ?? "未关联" })
          ] }),
          j && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: j })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: s?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              p.length,
              " 项"
            ] })
          ] }),
          s?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: s.lastCommitSha.slice(0, 10) })
          ] }),
          s?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-pr-url", children: s.openPrUrl })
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
                value: g,
                onChange: (T) => N(T.target.value)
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
                value: D,
                onChange: (T) => A(T.target.value)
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
                value: w,
                onChange: (T) => b(T.target.value)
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
              disabled: m,
              onClick: () => S(
                "init_backup",
                Je("init_backup", k)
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
              disabled: m,
              onClick: () => S(
                "connect_repo",
                Je("connect_repo", k)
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
              disabled: m,
              onClick: () => S(
                "commit_version",
                Je("commit_version", k)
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
              disabled: m,
              onClick: () => S(
                "create_variant_branch",
                Je("create_variant_branch", k)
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
              disabled: m,
              onClick: () => S(
                "open_review_pr",
                Je("open_review_pr", k)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        y && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: y
          }
        )
      ]
    }
  );
}
function bs({
  open: n,
  locale: t,
  revision: s,
  invariantsValid: c,
  boundProjectPath: m,
  diagnostics: o,
  statusNote: h,
  onClose: f,
  onOpenProjectFile: S,
  onNewProject: g,
  onSaveProjectFile: N,
  onSaveProjectFileAs: w,
  onOpenModelSettings: b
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
          g && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: g,
              children: "新建工程"
            }
          ),
          S && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: S,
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
          w && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: w,
              children: "另存为"
            }
          ),
          b && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                f(), b();
              },
              children: "模型与密钥设置"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: m ?? "未保存到磁盘" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修订版本" }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "Rev ",
              s
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: c ? "正常" : "需要修复" })
          ] }),
          o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: o.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: o.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                o.platform,
                " / ",
                o.arch
              ] })
            ] })
          ] })
        ] }),
        h && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: h })
      ]
    }
  ) : null;
}
const $a = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], dt = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function xs({
  project: n,
  open: t,
  initialFormat: s = "otio",
  manifests: c = n.exportManifests,
  outputDir: m = ".work/renders",
  overlayAssets: o,
  captureOverlayAssets: h,
  provider: f,
  onClose: S,
  onPlanExport: g,
  hostAdapter: N
}) {
  const [w, b] = i.useState(s), [D, A] = i.useState(!0), [O, $] = i.useState(!0), [p, k] = i.useState(
    "relative"
  ), [j, y] = i.useState("h264_videotoolbox"), [T, _] = i.useState(!1), [F, B] = i.useState("mp4"), [M, te] = i.useState(null), [Z, v] = i.useState(!1), [R, Y] = i.useState(!1), [X, ee] = i.useState(""), [P, q] = i.useState(), W = i.useRef(), L = w === "local-render", Q = !!N?.runLocalFfmpegExport, K = L ? N?.runLocalFfmpegExport : void 0, ae = oa(n, t && K ? N?.resolveMediaPlaybackUrl : void 0), [x, ne] = i.useState(), oe = x === n.revision;
  i.useEffect(() => {
    ne(void 0), q(void 0);
  }, [t, n.id, L]);
  const G = ae.pending || ae.empty || !!ae.missing.length && !oe, C = j === "prores_ks" ? "mov" : F, z = i.useMemo(() => ({
    videoCodec: j,
    container: C,
    audioCodec: j === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${n.revision}.${C}`
  }), [C, n.revision, j]), le = j === "prores_ks" && T, he = i.useMemo(
    () => la(n, w, {
      otio: { includeTakeCandidates: D },
      fcpxml: { includeSubtitles: O, mediaPathMode: p },
      localRender: z,
      alphaMode: le ? "straight" : "none",
      outputDir: m,
      overlayAssets: o,
      // Only the main process can supply authorized media and temporary stills.
      provider: K ? null : f
    }),
    [
      n,
      w,
      K,
      D,
      O,
      p,
      z,
      le,
      m,
      o,
      f
    ]
  ), [be, ge] = i.useState(
    null
  ), [fe, ye] = i.useState(!1);
  i.useEffect(() => {
    if (!t || K || w !== "local-render" || !h || o) {
      ge(null), ye(!1);
      return;
    }
    let E = !1;
    const H = typeof AbortController < "u" ? new AbortController() : null;
    return ge(null), ye(!0), ra(n, w, {
      otio: { includeTakeCandidates: D },
      fcpxml: { includeSubtitles: O, mediaPathMode: p },
      localRender: z,
      alphaMode: le ? "straight" : "none",
      outputDir: m,
      captureOverlayAssets: h,
      ...H ? { signal: H.signal } : {},
      provider: f
    }).then((ie) => {
      E || H?.signal.aborted || ge(ie);
    }).catch(() => {
      E || H?.signal.aborted || ge(null);
    }).finally(() => {
      E || H?.signal.aborted || ye(!1);
    }), () => {
      E = !0, H?.abort();
    };
  }, [
    t,
    n,
    w,
    D,
    O,
    p,
    z,
    K,
    le,
    m,
    o,
    h,
    f
  ]);
  const J = be ?? he, Ce = i.useMemo(() => L ? Q && J.mode === "stage-a-preview" ? [] : J.warnings.filter(
    (E) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(E)
  ) : J.warnings, [Q, L, J.mode, J.warnings]), U = i.useMemo(() => {
    const { videoTracks: E, video: H, audio: ie, anyAudioSolo: je, clipVolumeDb: $e } = Zt(n.tracks), De = ie.some((ce) => ce.mediaRef.kind !== "missing" && ($e[ce.id] ?? 0) > -120), _e = !(je && !E[0]?.solo) && H.some(
      (ce) => ce.mediaRef.kind !== "missing" && ce.mediaRef.metadata?.hasAudio === !0 && ($e[ce.id] ?? 0) > -120
    );
    return De || _e;
  }, [n.tracks]);
  i.useEffect(() => N?.onLocalFfmpegExportProgress?.(({ jobId: E, percent: H }) => {
    W.current?.id === E && Number.isFinite(H) && te((ie) => ie === null ? null : Math.max(ie, Math.min(H, 100)));
  }), [N]);
  const re = async () => {
    if (!(!g || R)) {
      Y(!0), ee("");
      try {
        L ? (await g(w, {
          localRender: z,
          alphaMode: le ? "straight" : "none",
          outputDir: m,
          overlayAssets: o
        }), ee("已生成离线导出方案。")) : await g(w);
      } catch {
        ee("无法保存导出方案，请重试。");
      } finally {
        Y(!1);
      }
    }
  }, xe = () => {
    W.current && (v(!0), W.current.abort.abort(), N?.cancelLocalFfmpegExport?.(W.current.id).catch(() => {
    }));
  }, Me = async () => {
    if (!K || W.current || G) return;
    const E = crypto.randomUUID(), H = new AbortController();
    W.current = { id: E, abort: H }, te(0), q(void 0);
    try {
      const ie = {
        ...z,
        container: C,
        videoCodec: j,
        outputFileName: z.outputFileName,
        audioCodec: z.audioCodec,
        width: n.settings.width,
        height: n.settings.height,
        fps: n.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, je = o ?? await h?.(n, ie, { outputDir: m, signal: H.signal });
      H.signal.throwIfAborted(), q(await K({
        jobId: E,
        project: n,
        spec: ie,
        overlayAssets: je,
        includeSubtitles: O,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: oe && !!ae.missing.length,
        alphaMode: le ? "straight" : "none"
      }));
    } catch (ie) {
      q(H.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: ie instanceof Error ? ie.message : "导出失败。" });
    } finally {
      W.current = void 0, te(null), v(!1);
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
                      c.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    fe && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${K && G ? "" : J.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: K && G ? ae.pending ? "检查素材" : "待绑定素材" : J.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    S && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: S,
                        disabled: M !== null,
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
                children: da.map((E) => {
                  const H = E.format === w;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": H,
                      className: `btn ${H ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        b(E.format), ee("");
                      },
                      disabled: M !== null || R,
                      children: E.format === "local-render" ? "MP4 / MOV" : E.label
                    },
                    E.format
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
                  w === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: D,
                        onChange: (E) => A(E.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  K && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: O,
                          disabled: M !== null,
                          onChange: (E) => $(E.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    ae.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !ae.pending && !!ae.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        ae.missing.map((E) => E.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: oe,
                            disabled: M !== null,
                            onChange: (E) => ne(E.target.checked ? n.revision : void 0)
                          }
                        ),
                        " ",
                        ae.draftLabel
                      ] })
                    ] })
                  ] }),
                  w === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: O,
                          onChange: (E) => $(E.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: dt,
                          value: p,
                          onChange: (E) => k(
                            E.target.value === "absolute" ? "absolute" : "relative"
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
                  L && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: dt,
                          value: C,
                          disabled: j === "prores_ks" || M !== null,
                          onChange: (E) => B(E.target.value === "mov" ? "mov" : "mp4"),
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
                          style: dt,
                          value: j,
                          disabled: M !== null,
                          onChange: (E) => y(
                            E.target.value
                          ),
                          children: $a.map((E) => /* @__PURE__ */ e.jsx("option", { value: E.value, children: E.label }, E.value))
                        }
                      )
                    ] }),
                    j === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: T,
                          disabled: M !== null,
                          onChange: (E) => _(E.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !L && J.metrics.map((E) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                E.label,
                ": ",
                E.value
              ] }, E.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                J.fileName
              ] })
            ] }),
            (L && !Q || Ce.length > 0) && /* @__PURE__ */ e.jsxs(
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
                children: [
                  L && !Q && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  Ce.map((E, H) => /* @__PURE__ */ e.jsx("div", { children: E }, H))
                ]
              }
            ),
            L && !U && /* @__PURE__ */ e.jsx(
              "div",
              {
                role: "note",
                "data-testid": "export-silent-precheck-warning",
                style: {
                  fontSize: 12,
                  padding: "6px 10px",
                  borderRadius: 6,
                  background: "rgba(251, 191, 36, 0.12)",
                  color: "var(--accent-amber, #fbbf24)"
                },
                children: "当前时间轴未检测到有效音频源（A1/A2 为空且主画面无内嵌音轨），本次导出视频将为静音。"
              }
            ),
            J.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: L ? "导出参数无效，请检查项目和所选格式。" : J.validationIssues.map((E, H) => /* @__PURE__ */ e.jsx("div", { children: E }, H))
              }
            ),
            !L && /* @__PURE__ */ e.jsx(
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
                children: J.content
              }
            ),
            K && M !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: M, max: 100 }),
              " ",
              M,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: Z, onClick: xe, children: Z ? "正在取消…" : "取消导出" })
            ] }),
            K && P && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: P.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: `badge ${P.audioSilent || !P.hasAudio ? "" : "badge-ok"}`,
                  "data-testid": "export-audio-status-badge",
                  style: P.audioSilent || !P.hasAudio ? { background: "rgba(251, 191, 36, 0.16)", color: "var(--accent-amber, #fbbf24)" } : void 0,
                  children: P.audioSilent || !P.hasAudio ? "静音导出" : typeof P.audioMeanVolumeDb == "number" && Number.isFinite(P.audioMeanVolumeDb) ? `有声 · ${P.audioMeanVolumeDb.toFixed(1)} dB` : "有声"
                }
              ) }),
              P.audioWarning && /* @__PURE__ */ e.jsx("p", { style: { margin: "6px 0 0", fontSize: 12, color: "var(--accent-amber, #fbbf24)" }, children: P.audioWarning }),
              /* @__PURE__ */ e.jsx("p", { children: P.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (P.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                P.durationSeconds.toFixed(2),
                " 秒 · ",
                P.width,
                " × ",
                P.height
              ] }),
              N?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                N?.revealExportedFile?.(P.outputPath).catch((E) => {
                  q({ ok: !1, code: "REVEAL_FAILED", message: E instanceof Error ? E.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              P.audioSilent && /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "badge",
                  "data-testid": "export-audio-status-badge",
                  style: { background: "rgba(248, 113, 113, 0.16)", color: "var(--accent-danger, #f87171)", marginRight: 8 },
                  children: "导出拦截 · 音轨静音"
                }
              ),
              P.message
            ] }) }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: X ? /* @__PURE__ */ e.jsx("span", { role: "status", children: X }) : L ? Q ? "桌面端视频导出" : "离线导出方案" : `${J.title} (${J.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: K ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: G || !J.validationValid || M !== null,
                      onClick: () => void Me(),
                      children: [
                        "导出 ",
                        C.toUpperCase()
                      ]
                    }
                  ) : g && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !J.validationValid || R || fe,
                      onClick: () => void re(),
                      children: L ? "生成离线导出方案" : `生成 ${w.toUpperCase()} 导出方案`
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
const mt = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, St = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Ot(n, t) {
  const s = t && Object.hasOwn(St, t) ? St[t] : void 0;
  return n === void 0 || n > 100 || !s ? "报价未知" : `$${n}/${s}`;
}
const Da = [void 0, "video", "image", "audio", "3d"], st = { limit: 5, includePricing: !0 }, Ra = Object.entries(Kt).map(([n, t]) => `$${t.toFixed(2)}/s ${n}`).join(" · ");
function $t({ endpointId: n }) {
  const t = pt(n);
  return t ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Ra }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      t !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Gt,
        "s 长镜头"
      ] }),
      (t === "reference-to-video" || t === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Pa(n, t) {
  const s = t.endpointId;
  if (n.enabledModelIds.includes(s))
    return {
      enabledModelIds: n.enabledModelIds.filter((o) => o !== s),
      customFalEndpoints: n.customFalEndpoints.filter((o) => o.modelId !== s)
    };
  const c = Mt.some((o) => o.modelId === s) || n.customFalEndpoints.some((o) => o.modelId === s), m = {
    modelId: s,
    displayName: t.displayName,
    modality: t.modality,
    category: t.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: t.category === "image-to-video",
    ...t.unitPriceUsd !== void 0 ? { unitPriceUsd: t.unitPriceUsd } : {},
    pricingUnit: t.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: qt(t.unitPriceUsd, t.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: t.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...n.enabledModelIds, s],
    customFalEndpoints: c ? n.customFalEndpoints : [...n.customFalEndpoints, m]
  };
}
function Fa({ search: n, modelPool: t, updateModelPool: s }) {
  const [c, m] = i.useState(""), [o, h] = i.useState(st), [f, S] = i.useState(() => ({
    result: ot(st),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: g } = f, [N, w] = i.useState(!1);
  return i.useEffect(() => {
    let b = !0;
    const D = n ?? ot;
    return w(!0), Promise.resolve().then(() => D(o)).catch(() => ot(o)).then((A) => {
      b && (S((O) => {
        const $ = !!o.cursor && O.result.source === A.source, p = new Set($ ? O.visitedCursors : []);
        o.cursor && p.add(o.cursor);
        const k = new Map($ ? O.result.models.map((y) => [y.endpointId, y]) : []);
        for (const y of A.models.slice(0, o.limit ?? 10)) k.set(y.endpointId, y);
        const j = A.hasMore && A.nextCursor && !p.has(A.nextCursor) ? A.nextCursor : null;
        return {
          result: { ...A, models: [...k.values()], nextCursor: j, hasMore: j !== null },
          visitedCursors: p
        };
      }), w(!1));
    }), () => {
      b = !1;
    };
  }, [o, n]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (b) => {
      b.preventDefault(), h({ ...st, q: c.trim(), modality: o.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Da.map((b) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${o.modality === b ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": o.modality === b,
          onClick: () => h({ ...st, q: c.trim(), modality: b }),
          children: b ? mt[b] : "全部"
        },
        b ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: c,
          onChange: (b) => m(b.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: N ? "正在搜索…" : g.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      g.models.map((b) => {
        const D = t.enabledModelIds.includes(b.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${b.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: b.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: b.endpointId, children: b.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: mt[b.modality] }),
            b.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: b.licenseType }),
            !pt(b.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Ot(b.unitPriceUsd, b.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx($t, { endpointId: b.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(Pa(t, b)),
              children: D ? "移出" : "加入并启用"
            }
          )
        ] }) }, b.endpointId);
      }),
      !N && g.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    g.hasMore && g.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: N,
        onClick: () => h({ ...o, cursor: g.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function La(n) {
  return n.ready ? "已就绪" : n.skillInstalled ? "仅 Skill 已装" : n.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function za({ probe: n, copyText: t }) {
  const [s, c] = i.useState(0), [m, o] = i.useState(), [h, f] = i.useState();
  i.useEffect(() => {
    if (!n) return;
    let g = !0;
    return o(void 0), Promise.resolve().then(() => n()).then(
      (N) => {
        g && o(N.engines);
      },
      () => {
        g && o(null);
      }
    ), () => {
      g = !1;
    };
  }, [n, s]), i.useEffect(() => {
    if (!h) return;
    const g = setTimeout(() => f(void 0), 2e3);
    return () => clearTimeout(g);
  }, [h]);
  const S = async (g) => {
    let N = !1;
    try {
      t ? N = await t(g) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(g), N = !0);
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
          disabled: m === void 0,
          onClick: () => c((g) => g + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !n && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    n && m === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    Wt.map((g) => {
      const N = n ? m?.find(({ engineId: w }) => w === g.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: g.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: g.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          n && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${N?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: N ? La(N) : m === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: g.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: g.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${g.engineId}`,
              "aria-label": `复制 ${g.displayName} 安装命令`,
              onClick: () => void S(g.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, g.engineId);
    }),
    !m?.some(({ ready: g }) => g) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Yt }),
    h && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${h.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: h.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const wt = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], ct = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, ut = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", Ba = 6e4, It = /* @__PURE__ */ new Set([
  "fal",
  "runway",
  "flux",
  "kling"
]);
function Ua(n, t) {
  if (n === "veo")
    return {
      text: "暂不支持 API 查余额",
      tone: "muted",
      hintZh: t?.lastBalance?.hintZh
    };
  if (n === "comfyui")
    return {
      text: "本地免费 ($0.00)",
      tone: "ok",
      hintZh: t?.lastBalance?.hintZh
    };
  const s = t?.lastBalance;
  if (!s)
    return { text: "暂未获取到余额", tone: "muted" };
  switch (s.status) {
    case "available":
      return { text: s.formattedLabel, tone: "ok", hintZh: s.hintZh };
    case "permission_required":
      return {
        text: s.formattedLabel || "余额查询需 billing 权限",
        tone: "warn",
        hintZh: s.hintZh
      };
    case "invalid_key":
      return {
        text: s.formattedLabel || "密钥无效或已失效",
        tone: "error",
        hintZh: s.hintZh
      };
    case "unsupported":
      return { text: s.formattedLabel, tone: "muted", hintZh: s.hintZh };
    case "network_error":
    case "unavailable":
    default:
      return { text: "暂未获取到余额", tone: "muted", hintZh: s.hintZh };
  }
}
function Va(n) {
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
function vs({
  open: n,
  locale: t,
  modelPoolConfig: s = Xt,
  budgetGuard: c = Et,
  costLedger: m = [],
  cycleSpentUsd: o,
  currentRunSpentUsd: h = 0,
  initialVaultRecords: f,
  initialEncryptionAvailable: S = !1,
  onClose: g,
  onUpdateModelPool: N,
  onUpdateBudgetGuard: w,
  onListVaultSecrets: b,
  onSearchFalModels: D,
  onProbeExternalCodeVideoEngines: A,
  onCopyText: O,
  onUpsertVaultSecret: $,
  onDeleteVaultSecret: p,
  onVerifyVaultSecret: k,
  onFetchVaultProviderBalance: j,
  onVaultRecordsChange: y,
  onOpenOrcaDiagnostics: T
}) {
  const [_, F] = i.useState("fal"), [B, M] = i.useState(f ?? []), [te, Z] = i.useState(
    S
  ), [v, R] = i.useState(""), [Y, X] = i.useState(!1), [ee, P] = i.useState({}), [q, W] = i.useState(!1), [L, Q] = i.useState(null), K = i.useRef(/* @__PURE__ */ new Set()), ae = i.useRef(B);
  ae.current = B;
  const x = i.useRef({}), ne = i.useRef(
    /* @__PURE__ */ new Set()
  ), oe = i.useRef(!0), G = i.useRef(y);
  G.current = y;
  const C = !!(b && $), z = C && te;
  i.useEffect(() => (oe.current = !0, () => {
    oe.current = !1, ne.current.clear();
  }), []);
  const le = (r) => {
    const a = (x.current[r] ?? 0) + 1;
    return x.current[r] = a, a;
  }, he = (r, a) => {
    P((u) => {
      if (!!u[r] === a) return u;
      if (!a) {
        const V = { ...u };
        return delete V[r], V;
      }
      return { ...u, [r]: !0 };
    });
  }, [be, ge] = i.useState(!1), [fe, ye] = i.useState(""), [J, Ce] = i.useState(""), [U, re] = i.useState(
    "video"
  ), [xe, Me] = i.useState("0.28"), [E, H] = i.useState(
    null
  ), [ie, je] = i.useState(
    c.runCostCapUsd.toFixed(2)
  ), [$e, De] = i.useState(
    c.projectCostCapUsd.toFixed(2)
  ), [Le, _e] = i.useState(
    c.cycleCostCapUsd.toFixed(2)
  ), [ce, Ne] = i.useState(
    c.cyclePeriod
  ), [Te, Re] = i.useState(null), [de, Pe] = i.useState(
    s.allowAllProviderModels === !1
  ), ke = s.allowAllProviderModels !== !1;
  i.useEffect(() => {
    Pe(!ke);
  }, [ke]), i.useEffect(() => {
    je(c.runCostCapUsd.toFixed(2)), De(c.projectCostCapUsd.toFixed(2)), _e(c.cycleCostCapUsd.toFixed(2)), Ne(c.cyclePeriod);
  }, [
    c.runCostCapUsd,
    c.projectCostCapUsd,
    c.cycleCostCapUsd,
    c.cyclePeriod
  ]), i.useEffect(() => {
    if (!n) {
      W(!1), K.current.clear(), ne.current.clear();
      for (const a of wt)
        le(a.id);
      P({});
      return;
    }
    if (!b) {
      W(!0);
      return;
    }
    let r = !0;
    return W(!1), b().then((a) => {
      r && (Z(a.encryptionAvailable), M(a.records), G.current?.(a.records));
    }).catch(() => {
    }).finally(() => {
      r && W(!0);
    }), () => {
      r = !1;
    };
  }, [n, b]);
  const ue = (r, a) => {
    M((u) => {
      const V = u.find((d) => d.providerId === r), pe = a(V), l = pe ? [...u.filter((d) => d.providerId !== r), pe] : u.filter((d) => d.providerId !== r);
      return queueMicrotask(() => {
        G.current?.(l);
      }), l;
    });
  }, ze = B.find(
    (r) => r.providerId === _
  ), Ze = ze?.verifyStatus ?? "", Ke = ze?.lastVerifiedAtIso ?? "";
  i.useEffect(() => {
    if (!n || !q || !j || !It.has(_) || ne.current.has(_)) return;
    const r = ae.current.find(
      (d) => d.providerId === _
    );
    if (!r || r.verifyStatus !== "ok") return;
    const a = r.lastBalance?.checkedAtIso ? Date.parse(r.lastBalance.checkedAtIso) : Number.NaN;
    if (!!r.lastBalance && Number.isFinite(a) && Date.now() - a <= Ba) return;
    const V = `${_}:${r.lastVerifiedAtIso ?? ""}`;
    if (K.current.has(V)) return;
    K.current.add(V);
    const pe = _, l = le(pe);
    he(pe, !0), Promise.resolve().then(() => j(pe)).then((d) => {
      if (!oe.current || x.current[pe] !== l)
        return;
      const I = d.lastBalance ?? d.balance;
      ue(pe, (se) => d.record ? d.record : se ? { ...se, lastBalance: I } : null);
    }).catch(() => {
    }).finally(() => {
      oe.current && x.current[pe] === l && he(pe, !1);
    });
  }, [
    n,
    q,
    _,
    Ze,
    Ke,
    j
  ]);
  const Se = i.useMemo(
    () => Qt(
      s.customFalEndpoints,
      Mt
    ),
    [s.customFalEndpoints]
  ), Ge = i.useMemo(
    () => Jt(m),
    [m]
  ), Ye = Math.max(o ?? 0, Ge), Be = i.useMemo(
    () => ea({
      budgetGuard: c,
      runSpentUsd: h,
      projectSpentUsd: Ge,
      cycleSpentUsd: Ye
    }),
    [c, h, Ge, Ye]
  );
  if (!n) return null;
  const we = B.find((r) => r.providerId === _) ?? null, Ee = async () => {
    if (!b) return;
    const r = await b();
    Z(r.encryptionAvailable), M(r.records), G.current?.(r.records);
  }, ve = async (r = _) => {
    if (!j || ne.current.has(r)) return;
    ne.current.add(r);
    const a = ae.current.find(
      (V) => V.providerId === r
    );
    a && K.current.add(
      `${r}:${a.lastVerifiedAtIso ?? ""}`
    );
    const u = le(r);
    he(r, !0);
    try {
      const V = await j(r);
      if (!oe.current || x.current[r] !== u)
        return;
      const pe = V.lastBalance ?? V.balance;
      ue(r, (l) => V.record ? V.record : l ? { ...l, lastBalance: pe } : null);
    } catch {
    } finally {
      ne.current.delete(r), oe.current && x.current[r] === u && he(r, !1);
    }
  }, me = async () => {
    if (!z || !$) return;
    const r = v.trim();
    if (!r) {
      Q("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    X(!0), Q(null);
    try {
      const a = await $({
        providerId: _,
        rawApiKey: r
      });
      R(""), Q(a.messageZh), a.ok && a.record ? ue(a.record.providerId, () => a.record) : await Ee();
    } finally {
      X(!1);
    }
  }, Xe = async () => {
    if (!k) {
      Q("当前预览环境未连接连通性测试通道。");
      return;
    }
    X(!0), Q(null);
    try {
      const r = await k(_);
      Q(r.messageZh);
      const a = r.record?.lastBalance ?? r.lastBalance;
      if (r.record) {
        const u = a ? { ...r.record, lastBalance: a } : r.record;
        ue(u.providerId, () => u);
      } else
        await Ee();
      r.ok && !a && j && It.has(_) && await ve(_);
    } finally {
      X(!1);
    }
  }, Ue = async () => {
    if (p) {
      X(!0), Q(null);
      try {
        await p(_), ue(_, () => null), R(""), Q(`已清除 ${_} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        X(!1);
      }
    }
  }, Ve = (r) => {
    const u = s.enabledModelIds.includes(r) ? s.enabledModelIds.filter((V) => V !== r) : [...s.enabledModelIds, r];
    N({ enabledModelIds: u });
  }, qe = () => {
    H(null);
    const r = fe.trim().toLowerCase();
    if (!ta(r)) {
      H(
        `端点 ID 格式需为 ${ut}。`
      );
      return;
    }
    const a = Number(xe);
    if (!Number.isFinite(a) || a < 0 || a > 100) {
      H("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const u = aa.parse({
      modelId: r,
      displayName: J.trim() || `自定义 · ${r}`,
      modality: U,
      isCustomEndpoint: !0,
      supportsImageToVideo: U === "video",
      estimatedUnitCostUsd: a,
      typicalLatencySec: U === "video" ? 30 : 6,
      strengthTags: U === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), V = [
      ...s.customFalEndpoints.filter(
        (l) => l.modelId !== u.modelId
      ),
      u
    ], pe = s.enabledModelIds.includes(u.modelId) ? s.enabledModelIds : [...s.enabledModelIds, u.modelId];
    N({
      customFalEndpoints: V,
      enabledModelIds: pe
    }), ye(""), Ce(""), ge(!1);
  }, He = (r) => {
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
  }, Ae = () => {
    const r = Number(ie), a = Number($e), u = Number(Le), V = sa.safeParse({
      ...c,
      runCostCapUsd: r,
      projectCostCapUsd: a,
      cycleCostCapUsd: u,
      cyclePeriod: ce,
      autoFallbackToAskOnCap: !0
    });
    if (!V.success) {
      Re({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    w(V.data), Re({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${V.data.runCostCapUsd.toFixed(2)} / 工程 $${V.data.projectCostCapUsd.toFixed(2)} / ${ct[V.data.cyclePeriod]} $${V.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, We = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Oe = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Be.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Be.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${ct[Be.cyclePeriod]}）`,
      usage: Be.cycle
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
              onClick: g,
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
                      className: `ovs-vault-hw-badge ${z ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: C ? te ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                C && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: wt.map((r) => {
                    const a = B.find((u) => u.providerId === r.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": _ === r.id,
                        "data-testid": `vault-provider-tab-${r.id}`,
                        className: `ovs-provider-tab ${_ === r.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          F(r.id), R(""), Q(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: r.labelZh }),
                          a && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      r.id
                    );
                  }) }),
                  (() => {
                    const r = Ua(
                      _,
                      we
                    ), a = !!ee[_], u = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${r.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: r.hintZh,
                          children: a ? "查询余额中…" : r.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !j || Y || a,
                          onClick: () => void ve(),
                          children: "刷新余额"
                        }
                      )
                    ] });
                    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      we ? /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-vault-stored-row",
                          "data-testid": `vault-stored-record-${we.providerId}`,
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                              /* @__PURE__ */ e.jsx(
                                "code",
                                {
                                  className: "ovs-masked-key-preview",
                                  "data-testid": "vault-masked-preview",
                                  children: we.maskedPreview
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: we.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-status-cluster", children: [
                              (() => {
                                const V = Va(
                                  we.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${V.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: V.text
                                  }
                                );
                              })(),
                              u
                            ] })
                          ]
                        }
                      ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-row ovs-vault-empty-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "ovs-vault-empty-hint", children: [
                          "当前未配置 ",
                          _,
                          " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                        ] }),
                        u
                      ] }),
                      we?.lastBalance?.status === "permission_required" && r.hintZh && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-vault-balance-hint",
                          "data-testid": "vault-balance-hint",
                          children: r.hintZh
                        }
                      )
                    ] });
                  })(),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-input-row", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "password",
                        className: "ovs-settings-input",
                        "data-testid": "vault-key-password-input",
                        autoComplete: "off",
                        spellCheck: !1,
                        placeholder: _ === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${_} API Key（硬件加密，永不写入工程文件）`,
                        value: v,
                        disabled: !z || Y,
                        onChange: (r) => R(r.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !z || Y,
                        onClick: () => void me(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !k || Y,
                        onClick: () => void Xe(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !p || Y || !we,
                        onClick: () => void Ue(),
                        children: "清除"
                      }
                    )
                  ] }),
                  L && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: L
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
                  /* @__PURE__ */ e.jsx("h4", { children: "2. 模型选型模式（Agent 自主全量选型 / 手动白名单）" }),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "ovs-locked-ae-badge",
                      "data-testid": "locked-local-ae-badge",
                      children: "🔒 本地动效 / AE 引擎（$0.00 优先 · 锁定常开）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-pool-controls-row", children: /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-compare-mode-group",
                    role: "group",
                    "aria-label": "模型选型模式",
                    "data-testid": "model-selection-mode-selector",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-autonomous",
                          "aria-pressed": ke,
                          className: `ovs-mode-pill ${ke ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => N({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !ke,
                          className: `ovs-mode-pill ${ke ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => N({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                ke && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-settings-feedback",
                    "data-testid": "autonomous-mode-banner",
                    children: "已放开已配置供应商全部模型：Agent 将按镜头语义与外层预算动态检索、读取 Schema 并自主选型，无需逐个勾选。"
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-pool-controls-row", children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-checkbox-inline", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: s.preferMotionGraphicForGraphics,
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
                          className: `ovs-mode-pill ${We === r.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => He(r.id),
                          children: r.label
                        },
                        r.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "details",
                  {
                    className: "ovs-model-catalog-details",
                    "data-testid": "model-pool-catalog-details",
                    open: de,
                    onToggle: (r) => Pe(r.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        Se.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Se.map((r) => {
                        const a = pt(r.modelId), u = s.enabledModelIds.includes(
                          r.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${u ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${r.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: u,
                                  onChange: () => Ve(r.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: r.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    mt[r.modality],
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
                                  !a && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Ot(
                                      r.unitPriceUsd ?? r.estimatedUnitCostUsd ?? void 0,
                                      r.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    r.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx($t, { endpointId: r.modelId })
                              ] })
                            ]
                          },
                          r.modelId
                        );
                      }) })
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-custom-endpoint-bar", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "toggle-custom-endpoint-btn",
                      "aria-label": `添加自定义模型：${ut}`,
                      onClick: () => {
                        ge((r) => !r), H(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ke ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${s.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${s.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
                ] }),
                be && /* @__PURE__ */ e.jsxs(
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
                          placeholder: ut,
                          value: fe,
                          onChange: (r) => ye(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: J,
                          onChange: (r) => Ce(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: U,
                          onChange: (r) => re(r.target.value),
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
                          value: xe,
                          onChange: (r) => Me(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: qe,
                          children: "确认添加"
                        }
                      ),
                      E && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: E })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Fa,
            {
              search: D,
              modelPool: s,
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
                          className: `ovs-mode-pill ${ce === r ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ne(r),
                          children: ct[r]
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
                        min: "0",
                        max: "100.00",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-run-cap",
                        value: ie,
                        onChange: (r) => je(r.target.value)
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
                        min: "0",
                        max: "100000",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-project-cap",
                        value: $e,
                        onChange: (r) => De(r.target.value)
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
                        min: "0",
                        max: "100000",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-cycle-cap",
                        value: Le,
                        onChange: (r) => _e(r.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Ae,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Te && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Te.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Te.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Oe.map(({ key: r, labelZh: a, usage: u }) => {
                  const V = Math.min(100, Math.round(u.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${r}`,
                      "data-tone": u.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: a }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            u.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            u.capUsd.toFixed(2),
                            " · 剩余 $",
                            u.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${u.tone}`,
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
          /* @__PURE__ */ e.jsx(za, { probe: A, copyText: O }),
          T && /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-settings-section",
              "data-testid": "settings-section-advanced-diagnostics",
              children: [
                /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "5. 高级诊断（Orca 运行时连接）" }) }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "日常协作与会话切换已直接在工作台内完成；仅在排查底层插件或调试原始终端时才需跳转至 Orca 桌面端。" }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "diagnostics-open-orca-btn",
                    onClick: T,
                    children: "在 Orca 中打开（诊断定位）"
                  }
                ) })
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function gs({
  open: n,
  locale: t,
  discoveredBots: s,
  defaultResponderBotId: c,
  probeDurationMs: m,
  refreshing: o = !1,
  statusMessage: h = null,
  statusTone: f = "info",
  handoffPromptText: S = null,
  autoExpandPrompt: g = !1,
  onClose: N,
  onRefresh: w,
  onAuthorizeBot: b,
  onSetDefaultLead: D,
  onProposeNewBot: A,
  onCopyPrompt: O,
  onOpenRoleSoulEditor: $
}) {
  const [p, k] = i.useState(!1), [j, y] = i.useState(!1), [T, _] = i.useState(g), [F, B] = i.useState(g);
  g && !F ? (B(!0), _(!0)) : !g && F && B(!1);
  const [M, te] = i.useState("idle"), [Z, v] = i.useState("VideoDirectorBot"), [R, Y] = i.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (i.useEffect(() => {
    te("idle");
  }, [S]), !n) return null;
  const X = Array.isArray(s) ? s : [], ee = X.filter((x) => x.origin === "orca_real_bot"), P = ee.filter(
    (x) => x.linkState === "linked_ready" || x.linkState === "needs_mcp_setup"
  ), q = ee.filter(
    (x) => x.linkState === "capable_unbound"
  ), W = ee.filter(
    (x) => x.linkState === "unrelated_hidden"
  ), L = X.filter(
    (x) => x.origin === "builtin_local_perspective"
  ), Q = (x) => {
    x.preventDefault();
    const ne = Z.trim(), oe = R.trim();
    !ne || !oe || (te("idle"), A(ne, oe));
  }, K = async () => {
    if (!S || !O) return;
    let x = !1;
    try {
      x = !!await O(S);
    } catch {
      x = !1;
    }
    x ? te("copied") : (te("failed"), _(!0));
  }, ae = (x) => {
    const ne = x.hostLabel ?? (x.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${x.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${x.botId}`,
        children: ne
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
            m !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(m),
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
                disabled: o,
                onClick: w,
                children: o ? "刷新中…" : "刷新发现"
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
        h && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${f}`,
            role: f === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": f,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: h }),
              S && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": T,
                    onClick: () => _((x) => !x),
                    children: T ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                T && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: S
                    }
                  ),
                  O && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: M === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": M,
                      onClick: () => {
                        K();
                      },
                      children: M === "copied" ? "已重新复制 ✓" : M === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: P.length })
                ] }),
                P.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: L.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: P.map((x) => {
                  const ne = x.botId === c, oe = x.linkState === "linked_ready" && !x.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${x.botId}`,
                      "data-link-state": x.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${oe ? "dot-ok" : x.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
                              ae(x),
                              ne && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              x.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              x.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: x.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          x.linkState === "linked_ready" && !ne && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${x.botId}`,
                              onClick: () => D(x.botId),
                              children: "设为默认"
                            }
                          ),
                          x.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${x.botId}`,
                              onClick: () => b(x.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          $ && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${x.botId}`,
                              onClick: () => $(x.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${x.botId}`,
                              onClick: () => b(x.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    x.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: q.length })
                ] }),
                q.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: q.map((x) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${x.botId}`,
                    "data-link-state": x.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
                            ae(x),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: x.signals.hasVideoStudioMcp ? "视频工具已就绪" : x.signals.installedOvsSkills.length > 0 ? `含 ${x.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: x.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${x.botId}`,
                          onClick: () => b(
                            x.botId,
                            "bind",
                            !x.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  x.botId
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
                    "aria-expanded": p,
                    onClick: () => k((x) => !x),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        W.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: p ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                p && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: W.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : W.map((x) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${x.botId}`,
                        "data-link-state": x.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
                                ae(x),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: x.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${x.botId}`,
                              onClick: () => b(x.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      x.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: j ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: Q,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: Z,
                    onChange: (x) => v(x.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: R,
                    onChange: (x) => Y(x.target.value)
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
                    onClick: () => y(!1),
                    children: "取消"
                  }
                )
              ] })
            ]
          }
        ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-drawer-footer-row", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "propose-new-studio-bot-btn",
              onClick: () => y(!0),
              children: "新建专属 Bot（复制指令并打开 Orca）"
            }
          ),
          $ && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-headless-client-team-btn",
              onClick: () => $(void 0, "create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }) })
      ] })
    }
  );
}
const Ha = Object.freeze([]), _t = Object.freeze({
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
function Za(n) {
  return n.hasVideoStudioMcp || n.installedOvsSkills.length > 0 || !!n.soulCapabilityTag || n.linkState === "linked_ready" || n.linkState === "capable_unbound" || n.linkState === "needs_mcp_setup";
}
function Ka(n) {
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
function Fe(n, t, s) {
  if (t.length === 0) return "";
  if (s && t.includes(s))
    return s;
  const c = new Set(t), m = n.filter((o) => c.has(o.botId));
  return m.find((o) => o.hasVideoStudioMcp)?.botId ?? m[0]?.botId ?? t[0] ?? "";
}
function nt(n) {
  return n.filter((t) => !t.isRemoteHost && Za(t)).map((t) => t.botId);
}
function js({
  open: n,
  initialTab: t = "import-group",
  locale: s,
  provisioningMode: c,
  existingGroups: m,
  discoveredBots: o = Ha,
  loadingGroups: h = !1,
  busy: f = !1,
  provisioningResult: S = null,
  statusMessage: g = null,
  statusTone: N = "info",
  errorMessage: w = null,
  autoExpandPrompt: b = !1,
  onClose: D,
  onRefreshGroups: A,
  onImportGroup: O,
  onProvisionTemplate: $,
  onRefreshTemplateStatus: p,
  onCopyGuidedSetup: k
}) {
  const j = i.useMemo(
    () => m.filter((l) => l.groupKind !== "custom_bots"),
    [m]
  ), y = i.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const d of o)
      d.origin === "orca_real_bot" && !l.has(d.botId) && l.set(d.botId, Ka(d));
    for (const d of m)
      for (const I of d.members)
        l.has(I.botId) || l.set(I.botId, I);
    return Array.from(l.values());
  }, [o, m]), T = j.length > 0, _ = j.find((l) => l.isVideoStudioCapable !== !1) ?? j[0] ?? null, [F, B] = i.useState(t), [M, te] = i.useState(
    () => T ? "orca-group" : "custom-bots"
  ), [Z, v] = i.useState(!1), [R, Y] = i.useState("all"), [X, ee] = i.useState(
    () => _?.groupId ?? ""
  ), [P, q] = i.useState(
    () => T && _ ? _.members.map((l) => l.botId) : nt(y)
  ), [W, L] = i.useState(() => {
    const l = T && _ ? _.members.map((I) => I.botId) : nt(y), d = T && _ ? _.members : y;
    return Fe(d, l, "");
  }), [Q, K] = i.useState(!1), [ae, x] = i.useState(""), [ne, oe] = i.useState("ai-ad-4bot-crew"), G = i.useMemo(
    () => et.find(
      (l) => l.templateId === ne
    ) ?? et[0],
    [ne]
  ), [C, z] = i.useState(
    G.defaultGroupName
  ), [le, he] = i.useState(""), [be, ge] = i.useState(
    () => G.members.map((l) => l.roleKey)
  ), [fe, ye] = i.useState(
    () => Object.fromEntries(
      G.members.map((l) => [l.roleKey, l.defaultName])
    )
  ), [J, Ce] = i.useState(
    () => G.members.find((l) => l.isDefaultLead)?.roleKey ?? G.members[0].roleKey
  ), [U, re] = i.useState(!1), [xe, Me] = i.useState(b), [E, H] = i.useState(b);
  b && !E ? (H(!0), Me(!0)) : !b && E && H(!1);
  const [ie, je] = i.useState(
    "idle"
  );
  i.useEffect(() => {
    n && (B(t), v(!1));
  }, [n, t]);
  const $e = i.useMemo(() => {
    const l = j.map((I) => `${I.groupId}:${I.members.map((se) => se.botId).join(",")}`).join("|"), d = y.map((I) => I.botId).join(",");
    return `${l}::${d}`;
  }, [j, y]);
  i.useEffect(() => {
    if (!Z) {
      const l = j.length > 0 ? "orca-group" : "custom-bots";
      if (te(l), l === "orca-group") {
        const d = j.find((I) => I.groupId === X) ?? j.find((I) => I.isVideoStudioCapable !== !1) ?? j[0];
        if (d) {
          ee(d.groupId);
          const I = d.members.map((se) => se.botId);
          q(I), L(
            (se) => Fe(d.members, I, se)
          );
        }
      } else {
        const d = nt(y);
        q(d), L(
          (I) => Fe(y, d, I)
        );
      }
    }
  }, [$e, Z]);
  const De = (l) => {
    const d = et.find(
      (I) => I.templateId === l
    );
    d && (oe(d.templateId), z(d.defaultGroupName), ge(d.members.map((I) => I.roleKey)), ye(
      Object.fromEntries(d.members.map((I) => [I.roleKey, I.defaultName]))
    ), Ce(
      d.members.find((I) => I.isDefaultLead)?.roleKey ?? d.members[0].roleKey
    ), je("idle"));
  }, Le = (l) => {
    ge((d) => {
      if (d.includes(l)) {
        if (d.length <= 1) return d;
        const I = d.filter((se) => se !== l);
        return J === l && I[0] && Ce(I[0]), I;
      }
      return [...d, l];
    });
  };
  if (!n) return null;
  const _e = j.filter(
    (l) => l.isVideoStudioCapable !== !1
  ), ce = j.filter(
    (l) => l.isVideoStudioCapable === !1
  ), Ne = ae.trim().toLowerCase(), Te = Ne ? ce.map((l) => ({
    ...l,
    members: l.members.filter(
      (d) => d.displayName.toLowerCase().includes(Ne) || d.specialtySummary.toLowerCase().includes(Ne)
    )
  })).filter(
    (l) => l.name.toLowerCase().includes(Ne) || l.members.length > 0
  ) : ce, Re = _e.length > 0 ? Q ? [..._e, ...Te] : _e : Q ? Te : [], de = Re.find((l) => l.groupId === X) ?? Re[0] ?? null, Pe = (l) => {
    if (v(!0), te(l), l === "custom-bots") {
      const d = nt(y);
      q(d), L(Fe(y, d, ""));
    } else if (de) {
      const d = de.members.map((I) => I.botId);
      q(d), L(Fe(de.members, d, ""));
    }
  }, ke = (l) => {
    ee(l.groupId);
    const d = l.members.map((I) => I.botId);
    q(d), L(Fe(l.members, d, ""));
  }, ue = M === "orca-group" ? de?.members ?? [] : y, ze = M === "custom-bots" && R === "local" ? y.filter((l) => !l.isRemoteHost) : ue, Ze = new Set(P), Ke = ue.filter(
    (l) => Ze.has(l.botId)
  ), Se = Ke.length, Ge = ue.length, Ye = ue.some((l) => !l.isRemoteHost), Be = ue.some((l) => l.isRemoteHost === !0), we = Ye && Be, Ee = (l) => {
    q((d) => {
      const I = d.includes(l), se = I ? d.filter((Qe) => Qe !== l) : [...d, l];
      return I && W === l ? L(Fe(ue, se, "")) : !I && !W && L(l), se;
    });
  }, ve = (l) => {
    q((d) => d.includes(l) ? d : [...d, l]), L(l);
  }, me = () => {
    const l = ze.map((d) => d.botId);
    q((d) => {
      const I = Array.from(/* @__PURE__ */ new Set([...d, ...l]));
      return L(
        (se) => Fe(ue, I, se)
      ), I;
    });
  }, Xe = () => {
    q([]), L("");
  }, Ue = () => {
    const l = ue.filter((d) => !d.isRemoteHost).map((d) => d.botId);
    q(l), L(
      (d) => Fe(ue, l, d)
    );
  }, Ve = () => {
    if (Se === 0) return;
    const l = Ke.map((I) => I.botId), d = W && l.includes(W) ? W : l[0] ?? null;
    if (M === "orca-group" && de) {
      O({
        groupId: de.groupId,
        groupName: de.name,
        memberBotIds: l,
        defaultResponderBotId: d
      });
      return;
    }
    O({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: l,
      defaultResponderBotId: d
    });
  }, qe = () => {
    const l = {};
    for (const I of be) {
      const se = (fe[I] ?? "").trim();
      se && (l[I] = se);
    }
    const d = le.trim();
    je("idle"), $({
      templateId: G.templateId,
      groupName: C.trim() || G.defaultGroupName,
      selectedRoleKeys: [...be],
      memberNameOverrides: l,
      defaultLeadRoleKey: J,
      ...d ? { worktreeSelector: d } : {}
    });
  }, He = () => {
    const l = G.members.filter((d) => be.includes(d.roleKey)).map((d) => ({
      roleKey: d.roleKey,
      requestedName: (fe[d.roleKey] ?? d.defaultName).trim(),
      isDefaultLead: d.roleKey === J
    }));
    p({
      templateId: G.templateId,
      groupName: C.trim() || G.defaultGroupName,
      memberRequests: l
    });
  }, Ae = S?.botPromptText ?? S?.guidedGroupSetupPayload?.starterPromptZh ?? null, We = async () => {
    if (!Ae || !k) return;
    let l = !1;
    try {
      l = !!await k(Ae);
    } catch {
      l = !1;
    }
    l ? je("copied") : (je("failed"), Me(!0));
  }, Oe = S?.memberStatuses ?? [], r = Oe.filter(
    (l) => l.state === "ready_linked" || l.state === "created_missing_mcp"
  ).length, a = Oe.length, u = j.length === 0 && y.length === 0, V = f ? "正在接入本工程…" : M === "orca-group" && de ? `导入「${de.name}」（${Se} 位成员）` : `接入已选 ${Se} 位 Bot`, pe = (l) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: l }),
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
                onClick: me,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: Xe,
                children: "清空"
              }
            ),
            we && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: Ue,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Se,
            " / ",
            Ge,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ze.map((d) => {
          const I = Ze.has(d.botId), se = I && d.botId === W, Qe = d.hostLabel ?? (d.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${I ? "" : "ovs-bot-row-muted"}`,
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
                      checked: I,
                      onChange: () => Ee(d.botId)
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
                          children: Qe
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
                    className: `ovs-crown-btn ${se ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${d.botId}`,
                    "aria-pressed": se,
                    onClick: () => ve(d.botId),
                    children: se ? "★ 默认负责人" : "☆ 设为默认"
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
      "aria-label": s === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": c,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "ovs-team-wizard-title-row", children: /* @__PURE__ */ e.jsx("h3", { children: s === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup" }) }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接导入真实 Orca 协作群，或按 Bot 自由勾选专属成员" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-drawer-head-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-team-wizard-btn",
              "aria-label": "关闭",
              onClick: D,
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
              "aria-selected": F === "import-group",
              className: `ovs-wizard-tab-btn ${F === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => B("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": F === "create-template",
              className: `ovs-wizard-tab-btn ${F === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => B("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        g && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${N}`,
            role: N === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": N,
            children: g
          }
        ),
        w && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: w
          }
        ),
        F === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${M === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": M === "orca-group",
                          onClick: () => Pe("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${M === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": M === "custom-bots",
                          onClick: () => Pe("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  M === "orca-group" && ce.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    Q && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: ae,
                        onChange: (l) => x(l.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": Q,
                        onClick: () => K((l) => !l),
                        children: Q ? "收起其他项目群组" : `展开其他项目群组 (${ce.length})`
                      }
                    )
                  ] }),
                  M === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${R === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": R === "local",
                            onClick: () => Y("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${R === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": R === "all",
                            onClick: () => Y("all"),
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
                      disabled: h,
                      onClick: A,
                      children: h ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              u ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => B("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : M === "orca-group" ? Re.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      y.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => Pe("custom-bots"),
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
                    children: Re.map((l) => {
                      const d = de?.groupId === l.groupId, I = l.hostLabel ?? (l.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${d ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${l.groupId}`,
                          "aria-pressed": d,
                          onClick: () => ke(l),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: l.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${l.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${l.groupId}`,
                                    children: I
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  l.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: l.members.map((se) => se.displayName).join(" · ") })
                          ]
                        },
                        l.groupId
                      );
                    })
                  }
                ),
                de && pe(`成员勾选：${de.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || !de || Se === 0,
                    onClick: Ve,
                    children: V
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                pe("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || Se === 0,
                    onClick: Ve,
                    children: V
                  }
                ) })
              ] })
            ]
          }
        ),
        F === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: et.map((l) => {
                    const d = l.templateId === G.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${d ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${l.templateId}`,
                        "aria-pressed": d,
                        onClick: () => De(l.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: l.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              l.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: l.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: l.members.map((I) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: I.isDefaultLead ? `★ ${I.defaultName}` : I.defaultName }, I.roleKey)) })
                        ]
                      },
                      l.templateId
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
                  "aria-expanded": U,
                  onClick: () => re((l) => !l),
                  children: U ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              U && /* @__PURE__ */ e.jsxs(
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
                            value: C,
                            onChange: (l) => z(l.target.value),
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
                            value: le,
                            onChange: (l) => he(l.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: G.members.map((l) => {
                      const d = be.includes(l.roleKey), I = l.roleKey === J;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${d ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${l.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${l.roleKey}`,
                                checked: d,
                                onChange: () => Le(l.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${l.roleKey}`,
                                    disabled: !d,
                                    value: fe[l.roleKey] ?? l.defaultName,
                                    onChange: (se) => ye((Qe) => ({
                                      ...Qe,
                                      [l.roleKey]: se.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !d,
                                    className: `ovs-crown-btn ${I ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${l.roleKey}`,
                                    onClick: () => Ce(l.roleKey),
                                    children: I ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: l.purposeOneLine })
                            ] })
                          ] })
                        },
                        l.roleKey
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
                    disabled: f || be.length === 0,
                    onClick: qe,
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
                    onClick: He,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              Oe.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            r,
                            " / ",
                            a
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Oe.map((l) => {
                      const d = _t[l.state] ?? _t.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${l.roleKey}`,
                          "data-approval-state": l.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: l.isDefaultLead ? `★ ${l.displayName}` : l.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${d.cls}`, children: d.label })
                          ]
                        },
                        l.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Ae && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": xe,
                    onClick: () => Me((l) => !l),
                    children: xe ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                xe && /* @__PURE__ */ e.jsxs(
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
                          children: Ae
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: ie === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": ie,
                          onClick: () => {
                            We();
                          },
                          children: ie === "copied" ? "已重新复制 ✓" : ie === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Ns({
  open: n,
  locale: t,
  initialTab: s = "soul",
  bots: c,
  activeBotId: m = null,
  environmentId: o = "local",
  initialSoulState: h = null,
  onClose: f,
  onReadLocalBotSoul: S,
  onSaveLocalBotSoul: g,
  onMutateBotTools: N,
  onCreateClientHostedTeam: w
}) {
  const [b, D] = i.useState(s), [A, O] = i.useState(
    m ?? c[0]?.botId ?? ""
  ), [$, p] = i.useState(
    h
  ), [k, j] = i.useState(
    h?.editableBody ?? ""
  ), [y, T] = i.useState(
    h?.installedSkills ?? []
  ), [_, F] = i.useState(
    h?.hasVideoStudioMcp ?? !1
  ), [B, M] = i.useState(!1), [te, Z] = i.useState(null), [v, R] = i.useState(null), [Y, X] = i.useState("OVS 创作团队"), [ee, P] = i.useState("ovs-creative-team"), [q, W] = i.useState("video-director"), [L, Q] = i.useState("分镜导演"), [K, ae] = i.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (i.useEffect(() => {
    D(s);
  }, [s]), i.useEffect(() => {
    m && O(m);
  }, [m]), i.useEffect(() => {
    if (!(!n || b !== "soul" || !A || !S)) {
      if (h && h.botId === A) {
        p(h), j(h.editableBody), T(h.installedSkills), F(h.hasVideoStudioMcp);
        return;
      }
      M(!0), R(null), S({ botId: A, environmentId: o }).then((C) => {
        p(C), j(C.editableBody), T(C.installedSkills), F(C.hasVideoStudioMcp), !C.ok && C.error && R(C.error);
      }).catch((C) => {
        R(C instanceof Error ? C.message : String(C));
      }).finally(() => M(!1));
    }
  }, [n, b, A, o, S, h]), !n) return null;
  const x = tt(k), ne = async (C) => {
    if (C.preventDefault(), R(null), Z(null), x) {
      R(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (at(k) || gt(k)) {
      R(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!$ || !g)) {
      M(!0);
      try {
        const z = await g({
          botId: $.botId,
          editableBody: k,
          expectedRedLinesSha256: $.redLinesSha256,
          enabledSkills: y
        });
        z.ok ? Z(z.messageZh) : R(z.messageZh);
      } catch (z) {
        R(z instanceof Error ? z.message : String(z));
      } finally {
        M(!1);
      }
    }
  }, oe = async () => {
    if (!(!A || !N)) {
      M(!0), R(null), Z(null);
      try {
        const z = await N({
          environmentId: o,
          botId: A,
          action: _ ? "rm" : "add",
          toolName: "video-studio"
        });
        z.ok ? (F(z.hasVideoStudioMcp), Z(z.messageZh)) : R(z.messageZh);
      } catch (C) {
        R(C instanceof Error ? C.message : String(C));
      } finally {
        M(!1);
      }
    }
  }, G = async (C) => {
    if (C.preventDefault(), R(null), Z(null), tt(Y) || tt(L) || tt(K)) {
      R("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (at(Y) || at(L) || at(K) || gt(K)) {
      R("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (w) {
      M(!0);
      try {
        const z = await w({
          teamId: ee.trim(),
          teamName: Y.trim(),
          environmentId: o,
          roles: [
            {
              roleSlug: q.trim(),
              displayName: L.trim(),
              purpose: K.trim(),
              skills: vt.map((le) => le.skillId)
            }
          ]
        });
        z.ok ? Z(z.messageZh) : R(z.error ?? z.messageZh);
      } catch (z) {
        R(z instanceof Error ? z.message : String(z));
      } finally {
        M(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t === "zh-CN" ? "成员角色 SOUL 与技能管理" : "Role SOUL & Team Hosting",
      "data-testid": "team-role-soul-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "成员角色 SOUL、技能与托管团队" : "Role SOUL, Skills & Team Hosting" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接管理本地成员 SOUL.md、视频技能挂载与客户端托管团队目录（无需切回 Orca 窗口）" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-role-soul-modal-btn",
              "aria-label": "关闭",
              onClick: f,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-import-mode-switch", role: "tablist", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": b === "soul",
              className: `ovs-import-mode-btn ${b === "soul" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-soul",
              onClick: () => D("soul"),
              children: "编辑成员 SOUL 与工具"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": b === "create_team",
              className: `ovs-import-mode-btn ${b === "create_team" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-create-team",
              onClick: () => D("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        te && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: te }),
        v && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: v }),
        b === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (C) => void ne(C), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: A,
                onChange: (C) => O(C.target.value),
                children: c.map((C) => /* @__PURE__ */ e.jsxs("option", { value: C.botId, children: [
                  C.displayName,
                  " (",
                  C.botId,
                  ")"
                ] }, C.botId))
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-mcp-row", children: [
            /* @__PURE__ */ e.jsxs("span", { children: [
              "视频工具（video-studio MCP）：",
              _ ? "已挂载" : "未挂载"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "soul-toggle-mcp-btn",
                disabled: B || !N,
                onClick: () => void oe(),
                children: _ ? "移除 video-studio 工具" : "一键挂载 video-studio 工具"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "角色定义（SOUL.md 正文，不含密钥）" }),
            /* @__PURE__ */ e.jsx(
              "textarea",
              {
                rows: 7,
                className: "aio-text-input",
                "data-testid": "soul-editable-body-input",
                value: k,
                onChange: (C) => j(C.target.value)
              }
            )
          ] }),
          x && /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "aio-guardrail-alert",
              role: "alert",
              "data-testid": "soul-credential-blocked-alert",
              children: "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已锁定保存；请使用「模型与密钥设置」中的加密保管库。"
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-redlines-box", "data-testid": "soul-locked-red-lines", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
              /* @__PURE__ */ e.jsx("strong", { children: "🔒 锁定红线区（只读 · SHA-256 校验不可篡改）" }),
              /* @__PURE__ */ e.jsx("code", { children: $?.redLinesSha256.slice(0, 12) || "—" })
            ] }),
            /* @__PURE__ */ e.jsx("pre", { className: "ovs-guided-prompt-pre", children: $?.lockedRedLines || "（当前 SOUL.md 未声明 ## Red Lines 区块）" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-skills-grid", "data-testid": "soul-skills-toggles", children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Video Studio 技能开关" }),
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: vt.map((C) => {
              const z = y.includes(C.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: z,
                    onChange: (le) => {
                      T(
                        (he) => le.target.checked ? [.../* @__PURE__ */ new Set([...he, C.skillId])] : he.filter((be) => be !== C.skillId)
                      );
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: C.name })
              ] }, C.skillId);
            }) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "soul-save-btn",
              disabled: B || x || !$?.ok,
              children: B ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (C) => void G(C), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: Y,
                onChange: (C) => X(C.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队 ID" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-id-input",
                value: ee,
                onChange: (C) => P(C.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "初始角色 Slug" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-role-slug-input",
                value: q,
                onChange: (C) => W(C.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "角色名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-role-display-input",
                value: L,
                onChange: (C) => Q(C.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "角色职责" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-role-purpose-input",
                value: K,
                onChange: (C) => ae(C.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: B || !w,
              children: B ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function Ga(n) {
  return na[n === "director-bot" || n === "visual-grade-bot" || n === "audio-beat-bot" || n === "edit-export-bot" ? n : "director-bot"];
}
function fs({
  open: n,
  locale: t,
  pendingPatches: s,
  pendingNeedsMeCards: c,
  activeExecutionPlan: m,
  conflictSessions: o,
  autoApprovePolicy: h,
  conflictAuditLog: f,
  rolledBackAuditIds: S,
  activeComparePatchId: g,
  activeCompareCandidateId: N,
  pendingNeedsMeDecisionIds: w,
  onClose: b,
  onAcceptPatch: D,
  onRejectPatch: A,
  onToggleComparePatch: O,
  onSelectNeedsMeOption: $,
  onFreeformNeedsMeReply: p,
  onToggleSplitCompareCandidate: k,
  onToggleAutoApprovePolicy: j,
  onRollbackConflictAudit: y
}) {
  if (!n) return null;
  const T = new Set(S), _ = [...f].reverse().find((F) => !T.has(F.auditId));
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
              onClick: b,
              children: "×"
            }
          )
        ] }),
        c.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: c.map((F) => {
              const B = F.conflictId ? o.find((M) => M.conflictId === F.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                ca,
                {
                  locale: t,
                  card: F,
                  activePlan: m,
                  conflictSession: B,
                  autoApprovePolicy: h,
                  conflictAuditLog: f,
                  rolledBackAuditIds: S,
                  activeCompareCandidateId: N,
                  actionPending: !!w?.has(F.decisionId),
                  onSelectOption: $,
                  onFreeformReply: p,
                  onToggleSplitComparePatch: k,
                  onToggleAutoApprovePolicy: j,
                  onRollbackConflictAudit: y
                },
                F.decisionId
              );
            })
          }
        ),
        _ && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                _.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => y(_.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((F) => {
          const B = Ga(F.authorBotId), M = g === F.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${F.patchId}`,
              style: { borderLeftColor: B.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${B.colorHex}26`,
                        color: B.colorHex,
                        borderColor: `${B.colorHex}66`
                      },
                      children: B.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: F.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${F.patchId}`,
                      onClick: () => D(F.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${M ? "aio-btn-active" : ""}`,
                      onClick: () => O(F.patchId),
                      children: M ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => A(F.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            F.patchId
          );
        }) })
      ]
    }
  );
}
export {
  os as A,
  ls as C,
  ns as D,
  xs as E,
  hs as G,
  ss as I,
  us as M,
  ps as O,
  fs as P,
  bs as S,
  Ns as T,
  kt as W,
  ds as a,
  cs as b,
  rs as c,
  is as d,
  ts as e,
  as as f,
  ms as g,
  vs as h,
  gs as i,
  js as j,
  Oa as k,
  es as l,
  Ja as s
};
