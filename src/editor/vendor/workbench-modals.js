/* Bundled offline from IcestoneTech/video-studio-core@51f5f744daffb51db9cc77c76e68ecd30421c63c (@ovs/workbench-ui) */
import { aj as Dt, ak as Rt, al as Pt, am as Ft, an as Lt, ao as zt, a1 as ht, ap as it, ab as Et, MATH_EXPLAINER_TEMPLATES as bt, aq as Bt, x as Ut, getMathExplainerTemplate as xt, ar as Vt, as as Ht, y as Zt, at as Kt, au as pt, av as Gt, aw as ot, ax as Mt, ay as qt, az as Wt, aA as Yt, ah as Xt, ai as Qt, a7 as Jt, aB as ea, aC as ta, aD as aa, aE as sa, aF as et, containsPlaintextApiCredential as tt, DEFAULT_BUILTIN_OVS_SKILLS as vt, hasRedLinesHeading as at, hasUnclosedCodeFence as gt, _ as na } from "./core-schema.js";
import { g as ia, u as oa, b as la, a as ra, S as da, N as ca } from "./workbench-components.js";
import { r as n, j as e } from "./react-vendor.js";
import { o as Tt, s as _e, a as jt, d as ua, n as ma } from "./zod-vendor.js";
import { o as lt, M as Nt, P as ft, j as yt, l as pa, n as ha } from "./ovs-engines.js";
const Ct = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], ba = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, xa = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function va(s) {
  return Rt(s) || ba.test(s);
}
const ga = Tt({
  timecode: _e().trim().min(1).max(40).optional(),
  label: _e().trim().min(1).max(240)
}).strict(), ja = Tt({
  title: _e().trim().min(1).max(160),
  lutLabel: _e().trim().min(1).max(120).optional(),
  lutId: _e().trim().min(1).max(80).optional(),
  bpm: ma().finite().positive().max(300).optional(),
  pacing: _e().trim().min(1).max(120).optional(),
  budgetLabel: _e().trim().min(1).max(80).optional(),
  hook0to3s: _e().trim().min(1).max(400),
  midBeats: jt(ua([_e().trim().min(1).max(240), ga])).max(12).optional(),
  ctaEndcard: _e().trim().min(1).max(240).optional(),
  activeSimPreferences: jt(_e().trim().min(1).max(160)).max(5).optional(),
  scopeTag: _e().trim().min(1).max(80).optional()
}).strict();
function Na(s) {
  let o;
  try {
    o = JSON.parse(s);
  } catch {
    return null;
  }
  if (!o || typeof o != "object" || Array.isArray(o))
    return null;
  const t = o, u = t.budgetLabel ?? (typeof t.budgetUsd == "number" && Number.isFinite(t.budgetUsd) ? `$${t.budgetUsd.toFixed(2)}` : typeof t.budget == "number" && Number.isFinite(t.budget) ? `$${t.budget.toFixed(2)}` : t.budget), p = {
    title: t.title,
    ...t.lutLabel !== void 0 || t.cinematicLut !== void 0 ? { lutLabel: t.lutLabel ?? t.cinematicLut } : {},
    ...t.lutId !== void 0 ? { lutId: t.lutId } : {},
    ...t.bpm !== void 0 ? { bpm: t.bpm } : {},
    ...t.pacing !== void 0 ? { pacing: t.pacing } : {},
    ...u !== void 0 ? { budgetLabel: u } : {},
    hook0to3s: t.hook0to3s ?? t.hook,
    ...t.midBeats !== void 0 || t.beats !== void 0 ? { midBeats: t.midBeats ?? t.beats } : {},
    ...t.ctaEndcard !== void 0 ? { ctaEndcard: t.ctaEndcard } : {},
    ...t.activeSimPreferences !== void 0 || t.rememberedPreferences !== void 0 ? {
      activeSimPreferences: t.activeSimPreferences ?? t.rememberedPreferences
    } : {},
    ...t.scopeTag !== void 0 ? { scopeTag: t.scopeTag } : {}
  }, d = ja.safeParse(p);
  return d.success ? d.data : null;
}
function fa(s) {
  if (typeof s != "string") return;
  const o = s.trim();
  return xa.test(o) ? o : void 0;
}
function rt(s, o) {
  if (typeof s != "string") return;
  const t = s.trim();
  return t.length > 0 && t.length <= o ? t : void 0;
}
function ya(s) {
  let o;
  try {
    o = JSON.parse(s);
  } catch {
    return null;
  }
  if (!o || typeof o != "object" || Array.isArray(o))
    return null;
  const t = o, u = rt(
    t.contactSheetPngPath,
    4096
  ), p = fa(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), d = rt(t.videoPath, 4096), r = rt(t.scopeTag, 80);
  let j = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    j = t.report;
  else {
    const {
      contactSheetPngPath: g,
      contactSheetPreviewDataUrl: f,
      previewDataUrl: _,
      videoPath: h,
      scopeTag: D,
      ...$
    } = t;
    j = $;
  }
  const w = Dt.safeParse(j);
  return w.success ? {
    report: w.data,
    ...u ? { contactSheetPngPath: u } : {},
    ...p ? { contactSheetPreviewDataUrl: p } : {},
    ...d ? { videoPath: d } : {},
    ...r ? { scopeTag: r } : {}
  } : null;
}
const Ca = /^\s*```ovs-treatment\s*$/, ka = /^\s*```ovs-aesthetic-report\s*$/, Sa = /^\s*```\s*$/;
function Ja(s) {
  const o = s.split(/\r\n?|\n/), t = [];
  let u = [];
  const p = () => {
    const r = u.join(`
`);
    u = [], r.trim().length > 0 && t.push({ kind: "markdown", text: r });
  };
  let d = 0;
  for (; d < o.length; ) {
    const r = o[d], j = Ca.test(r), w = !j && ka.test(r);
    if (!j && !w) {
      u.push(r), d += 1;
      continue;
    }
    const g = d, f = [];
    d += 1;
    let _ = !1;
    for (; d < o.length; ) {
      if (Sa.test(o[d])) {
        _ = !0, d += 1;
        break;
      }
      f.push(o[d]), d += 1;
    }
    if (!_) {
      u.push(...o.slice(g, d));
      continue;
    }
    const h = f.join(`
`);
    if (j) {
      const D = Na(h);
      if (D) {
        p(), t.push({
          kind: "treatment",
          rawBlock: h,
          data: D
        });
        continue;
      }
    } else {
      const D = ya(h);
      if (D) {
        p(), t.push({
          kind: "aesthetic-report",
          rawBlock: h,
          data: D
        });
        continue;
      }
    }
    u.push(...o.slice(g, d));
  }
  return p(), t;
}
function es(s) {
  const o = s.filter((u) => u.status === "ADOPTED").slice(0, Pt);
  return o.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${o.map(
    (u) => `- [${u.scopeTag}] ${u.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function ts(s) {
  return Ft(s);
}
function as(s, o) {
  return Lt(s, o);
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
function is(s, o = 120, t = 48e3) {
  const u = Math.max(1, Math.min(30, s)), p = Math.max(60, Math.min(200, o)), d = Math.round(u * t), r = new Float32Array(d), j = Math.round(60 / p * t), w = Math.round(0.025 * t);
  for (let g = 0; g < d; g += j) {
    const f = Math.min(d, g + w);
    for (let _ = g; _ < f; _ += 1) {
      const h = 1 - (_ - g) / w, D = (_ - g) / t;
      r[_] = 0.85 * h * Math.sin(2 * Math.PI * 120 * D);
    }
  }
  return r;
}
function os({
  open: s,
  report: o,
  defaultScopeTag: t = "current-style",
  onClose: u,
  onSubmitTasteCorrection: p
}) {
  const [d, r] = n.useState(""), [j, w] = n.useState(
    "current_style"
  ), [g, f] = n.useState(!1), [_, h] = n.useState(null), [D, $] = n.useState(null);
  if (!s) return null;
  const A = j === "global" ? "global" : t.trim() || "current-style", O = (S) => {
    const N = !!_;
    h(null), $(null), r((C) => {
      const R = C.trim();
      if (N || !R || Ct.includes(R))
        return S;
      const k = `${R}；${S}`;
      return k.length <= 140 ? k : S;
    });
  }, b = async (S) => {
    S.preventDefault(), h(null), $(null);
    const N = d.trim();
    if (!N) {
      h("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (N.length > 140) {
      h("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (va(N)) {
      h("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    f(!0);
    try {
      const C = await p({
        directive: N,
        scopeMode: j,
        scopeTag: A,
        report: o
      });
      if (C && !C.ok) {
        h("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      $("已沉淀到团队品味经验并派发局部返修"), r("");
    } catch (C) {
      h(
        C instanceof Error ? C.message : "提交品味纠偏失败，请检查输入。"
      );
    } finally {
      f(!1);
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
              onClick: u,
              children: "✕"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: Ct.map((S) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${d.trim() === S ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${S}`,
            onClick: () => O(S),
            children: S
          },
          S
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (S) => void b(S), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: d,
              disabled: g,
              onChange: (S) => {
                r(S.target.value), _ && h(null), D && $(null);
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
                  checked: j === "current_style",
                  onChange: () => w("current_style")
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
                  checked: j === "global",
                  onChange: () => w("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          _ && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: _ }),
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
function _a(s) {
  for (const o of Ia) {
    const t = s.find((u) => u.providerId === o);
    if (t?.lastBalance && (t.lastBalance.status === "available" || t.lastBalance.status === "permission_required"))
      return t;
  }
  return null;
}
function Ea(s, o) {
  if (o.status === "available" && o.unit === "usd" && o.amount !== void 0) {
    const t = o.amount < 0 ? "-" : "";
    return `${s} 账户余额：${t}$${Math.abs(o.amount).toFixed(2)}`;
  }
  return `${s} 账户余额：${o.formattedLabel}`;
}
function ls({
  open: s,
  locale: o,
  permissionMode: t,
  budgetGuard: u,
  projectSpentUsd: p,
  costLedger: d,
  vaultRecords: r = [],
  onRefreshProviderBalance: j,
  onChangePermissionMode: w,
  onUpdateBudgetCap: g,
  onOpenModelSettings: f
}) {
  const [_, h] = n.useState(
    () => u.projectCostCapUsd.toFixed(2)
  ), [D, $] = n.useState(
    () => u.runCostCapUsd.toFixed(2)
  ), [A, O] = n.useState(null), [b, S] = n.useState(!1), N = n.useRef(!1), C = n.useRef(0), R = n.useRef(!0);
  if (n.useEffect(() => (R.current = !0, () => {
    R.current = !1, N.current = !1, C.current += 1;
  }), []), n.useEffect(() => {
    h(u.projectCostCapUsd.toFixed(2)), $(u.runCostCapUsd.toFixed(2)), O(null), s || (N.current = !1, C.current += 1, S(!1));
  }, [s, u.projectCostCapUsd, u.runCostCapUsd]), !s) return null;
  const k = zt(u), z = Math.max(0.01, u.projectCostCapUsd), U = k ? 0 : Math.min(100, Math.round(p / z * 100)), M = `$${p.toFixed(2)}/$${Number.isInteger(u.projectCostCapUsd) ? u.projectCostCapUsd.toFixed(0) : u.projectCostCapUsd.toFixed(2)}`, Q = () => {
    if (!g) return;
    const x = _.trim(), P = D.trim(), G = x === "" ? Number.NaN : Number(x), te = P === "" ? Number.NaN : Number(P);
    if (!Number.isFinite(G) || !Number.isFinite(te) || G < 0 || G > 1e5 || te < 0 || te > 100) {
      O(
        o === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let q = it(te, "runCostCapUsd"), F = it(G, "projectCostCapUsd");
    const H = u.projectCostCapUsd <= 0 || u.runCostCapUsd <= 0, W = F < u.projectCostCapUsd - 1e-12, B = Math.abs(q - u.runCostCapUsd) <= 1e-12;
    H && F > u.projectCostCapUsd + 1e-12 && F > 0 && B && q <= 0 ? q = it(
      Math.min(Et.runCostCapUsd, F),
      "runCostCapUsd"
    ) : q > F + 1e-12 && (W && B ? q = F : F = q), O(null), h(F.toFixed(2)), $(q.toFixed(2)), g(q, F);
  }, Y = _a(r);
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-cost-ledger-panel ovs-composer-upward-popover ovs-guardrail-popover",
      "data-testid": "cost-ledger-panel",
      role: "dialog",
      "aria-label": o === "zh-CN" ? "执行护栏与费用预算" : "Guardrail & Budget",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
          /* @__PURE__ */ e.jsxs("strong", { children: [
            "🛡 ",
            o === "zh-CN" ? "执行护栏与费用预算" : "Execution Guardrail & Budget"
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: k ? o === "zh-CN" ? `单次上限 $0.00 · 工程 ${M}（$0 纯本地）` : `Run $0.00 · Project ${M} ($0 Local)` : `单次上限 $${u.runCostCapUsd.toFixed(2)} · 工程 ${M}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: wa.map((x) => {
          const P = t === x.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": P,
              className: `aio-chip-btn ${P ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${x.mode}`,
              title: x.descZh,
              onMouseDown: (G) => G.preventDefault(),
              onClick: () => w?.(x.mode),
              children: o === "zh-CN" ? x.labelZh : x.labelEn
            },
            x.mode
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-progress", "aria-label": "预算进度", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-progress-bar", children: /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-guardrail-progress-fill",
              style: { width: `${U}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            U,
            "%"
          ] })
        ] }),
        Y && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: Y.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Ea(
                Y.providerId,
                Y.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: b || !j,
                  onMouseDown: (x) => x.preventDefault(),
                  onClick: () => {
                    if (!j || N.current) return;
                    N.current = !0;
                    const x = ++C.current;
                    S(!0), (async () => {
                      try {
                        await j(Y.providerId);
                      } catch {
                      } finally {
                        C.current === x && (N.current = !1, R.current && S(!1));
                      }
                    })();
                  },
                  children: b ? "刷新中" : "刷新"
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
                className: `aio-chip-btn ${k ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (x) => x.preventDefault(),
                onClick: () => {
                  O(null), g(0, 0);
                },
                children: o === "zh-CN" ? "$0 纯本地" : "$0 Local"
              }
            ),
            [
              { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
              { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
              { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
            ].map((x) => /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${!k && Math.abs(u.runCostCapUsd - x.run) <= 1e-6 && Math.abs(u.projectCostCapUsd - x.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (P) => P.preventDefault(),
                onClick: () => {
                  O(null), g(x.run, x.proj);
                },
                children: x.label
              },
              x.label
            )),
            f && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (x) => x.preventDefault(),
                onClick: f,
                children: "模型与密钥设置"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-custom-row", "data-testid": "guardrail-custom-cap-form", children: [
            /* @__PURE__ */ e.jsxs("label", { className: "ovs-guardrail-custom-field", children: [
              /* @__PURE__ */ e.jsx("span", { children: o === "zh-CN" ? "工程总预算 ($)" : "Project ($)" }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "number",
                  min: 0,
                  max: 1e5,
                  step: "0.5",
                  inputMode: "decimal",
                  "data-testid": "guardrail-custom-project-cap-input",
                  value: _,
                  onChange: (x) => {
                    h(x.target.value), A && O(null);
                  },
                  onKeyDown: (x) => {
                    x.key === "Enter" && (x.preventDefault(), x.stopPropagation(), Q());
                  }
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("label", { className: "ovs-guardrail-custom-field", children: [
              /* @__PURE__ */ e.jsx("span", { children: o === "zh-CN" ? "单次上限 ($)" : "Run ($)" }),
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
                  onChange: (x) => {
                    $(x.target.value), A && O(null);
                  },
                  onKeyDown: (x) => {
                    x.key === "Enter" && (x.preventDefault(), x.stopPropagation(), Q());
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
                onMouseDown: (x) => x.preventDefault(),
                onClick: Q,
                children: o === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          A && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: A })
        ] }),
        d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: d.slice(-6).map((x) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            ht(x.stepId),
            " ·",
            " ",
            ht(x.providerId)
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
            "$",
            (x.actualCostUsd ?? x.estimatedCostUsd).toFixed(2)
          ] })
        ] }, x.entryId)) })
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
  open: s,
  locale: o,
  orcaConnected: t,
  loadingEngines: u = !1,
  loadingModels: p = !1,
  engines: d,
  models: r,
  selectedAgentId: j,
  selectedModelId: w,
  selectedEffort: g,
  hasActiveSession: f,
  onSelectEngine: _,
  onSelectModel: h,
  onSelectEffort: D
}) {
  if (!s) return null;
  const $ = !t || d.length === 0, A = r.find((b) => b.modelId === w) ?? r.find((b) => b.isDefault) ?? r[0] ?? null, O = !!(A && A.effortsKnown !== !1 && A.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": o === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: $ ? /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "ovs-model-offline-box",
          "data-testid": "composer-model-offline-notice",
          children: [
            /* @__PURE__ */ e.jsx("strong", { children: u ? "正在检测本机 Agent 引擎…" : "离线内置引擎（未连接 Orca）" }),
            /* @__PURE__ */ e.jsx("small", { children: "连接 Orca 后将自动加载本机真实已安装引擎（Codex / Antigravity / Claude 等）与对应模型列表。" })
          ]
        }
      ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: o === "zh-CN" ? "已安装引擎" : "ENGINES" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: d.map((b) => {
          const S = b.agentId === j;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": S,
              className: `aio-chip-btn ${S ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${b.agentId}`,
              onMouseDown: (N) => N.preventDefault(),
              onClick: () => _(b.agentId),
              children: b.displayName
            },
            b.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: o === "zh-CN" ? "可用模型" : "MODELS" }),
        p ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : r.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: r.map((b) => {
          const S = b.modelId === A?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": S,
              className: `ovs-harness-menu-item ${S ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${b.modelId}`,
              onMouseDown: (N) => N.preventDefault(),
              onClick: () => h(
                b.modelId,
                b.defaultEffort ?? b.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  S ? "✓ " : "",
                  b.label
                ] }),
                b.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            b.modelId
          );
        }) }),
        O && A && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: o === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: A.efforts.map((b) => {
            const S = (g ?? A.defaultEffort) === b;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${S ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${b}`,
                onMouseDown: (N) => N.preventDefault(),
                onClick: () => D(b),
                children: Ma[b]
              },
              b
            );
          }) })
        ] }),
        f && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function ds({
  open: s,
  locale: o,
  onPickAttachment: t,
  onTriggerMention: u,
  onTriggerSlash: p,
  onTriggerSkills: d
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-plus-menu-popover",
      "data-testid": "composer-plus-menu-popover",
      role: "menu",
      "aria-label": o === "zh-CN" ? "创作工具菜单" : "Composer Actions",
      children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "menuitem",
            className: "ovs-harness-menu-item",
            "data-testid": "harness-attach-file-btn",
            onMouseDown: (r) => r.preventDefault(),
            onClick: t,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "📎 ",
                o === "zh-CN" ? "添加附件" : "Attachment"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: o === "zh-CN" ? "视频 / 音频 / 图片" : "Media & files" })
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
            onMouseDown: (r) => r.preventDefault(),
            onClick: u,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "@ ",
                o === "zh-CN" ? "点名成员" : "Mention Member"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: o === "zh-CN" ? "指定成员或 @everyone" : "Target member" })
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
            onMouseDown: (r) => r.preventDefault(),
            onClick: p,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "/ ",
                o === "zh-CN" ? "快捷指令" : "Slash Command"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: o === "zh-CN" ? "规划 / 调色 / 卡点" : "Workflows" })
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
            onMouseDown: (r) => r.preventDefault(),
            onClick: d,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "✦ ",
                o === "zh-CN" ? "创作技能" : "Creative Skill"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: o === "zh-CN" ? "预设视频编排技能" : "Installed skills" })
            ] })
          }
        )
      ]
    }
  ) : null;
}
function cs({
  open: s,
  locale: o,
  members: t,
  defaultResponderBotId: u,
  mentionOnly: p,
  onSelectResponder: d,
  onSelectMentionOnly: r
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-replies-popover",
      "data-testid": "composer-replies-popover",
      role: "listbox",
      "aria-label": o === "zh-CN" ? "选择默认回复成员" : "Default Responder",
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: o === "zh-CN" ? "默认接单成员" : "DEFAULT RESPONDER" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((j) => {
          const w = !p && j.botId === u;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": w,
              className: `ovs-harness-menu-item ${w ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${j.botId}`,
              onMouseDown: (g) => g.preventDefault(),
              onClick: () => d(j.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  w ? "✓ " : "",
                  j.displayName
                ] }),
                /* @__PURE__ */ e.jsx("span", { children: j.paused ? "已暂停" : j.isRemoteHost ? j.hostLabel ?? "远端" : "本机" })
              ] })
            },
            j.botId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-header-menu-divider" }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "option",
            "aria-selected": p,
            className: `ovs-harness-menu-item ${p ? "ovs-menu-item-selected" : ""}`,
            "data-testid": "replies-mention-only-btn",
            onMouseDown: (j) => j.preventDefault(),
            onClick: r,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                p ? "✓ " : "",
                o === "zh-CN" ? "仅 @ 点名触发" : "Mentions only"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: o === "zh-CN" ? "未 @ 时不自动派单" : "No auto-lead" })
            ] })
          }
        )
      ]
    }
  ) : null;
}
function us({
  open: s,
  locale: o,
  memberName: t,
  environments: u,
  activeEnvironmentId: p,
  sessions: d,
  activeSessionId: r,
  loading: j = !1,
  onClose: w,
  onSelectEnvironment: g,
  onSelectSession: f,
  onCreateNewSession: _,
  onRenameSession: h
}) {
  const [D, $] = n.useState(null), [A, O] = n.useState("");
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-session-popover",
      "data-testid": "member-session-popover",
      role: "dialog",
      "aria-label": o === "zh-CN" ? "对话会话切换与主机环境" : "Sessions & Host",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-popover-head", children: [
          /* @__PURE__ */ e.jsxs("strong", { children: [
            t,
            " · 对话与运行环境"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-popover-head-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "session-new-chat-btn",
                onMouseDown: (b) => b.preventDefault(),
                onClick: _,
                children: "+ 新建对话"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "aria-label": "关闭",
                onMouseDown: (b) => b.preventDefault(),
                onClick: w,
                children: "×"
              }
            )
          ] })
        ] }),
        u.length > 0 && g && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: u.map((b) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${b.id === p ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${b.id}`,
              disabled: !b.reachable,
              onMouseDown: (S) => S.preventDefault(),
              onClick: () => g(b.id),
              children: [
                "🖥 ",
                b.label
              ]
            },
            b.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        j ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: d.map((b) => {
          const S = b.sessionId === r, N = b.isGroupReadonlyProxy || b.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${S ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${b.sessionId}`,
              children: D === b.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${b.sessionId}`,
                    value: A,
                    onChange: (C) => O(C.target.value),
                    onKeyDown: (C) => {
                      if (C.key === "Enter") {
                        C.preventDefault();
                        const R = A.trim();
                        R && h(b.sessionId, R), $(null);
                      } else C.key === "Escape" && (C.preventDefault(), $(null));
                    },
                    autoFocus: !0
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": `session-rename-save-${b.sessionId}`,
                    onClick: () => {
                      const C = A.trim();
                      C && h(b.sessionId, C), $(null);
                    },
                    children: "保存"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: () => $(null),
                    children: "取消"
                  }
                )
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": S,
                    disabled: N,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${b.sessionId}`,
                    onMouseDown: (C) => C.preventDefault(),
                    onClick: () => f(b.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        S ? "✓ " : "",
                        b.title
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-badges", children: [
                        b.isHome && /* @__PURE__ */ e.jsx("small", { children: "Home" }),
                        b.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "群只读" }),
                        b.modelId && /* @__PURE__ */ e.jsx("small", { children: b.modelId })
                      ] })
                    ]
                  }
                ),
                !N && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${b.sessionId}`,
                    "aria-label": `重命名 ${b.title}`,
                    onMouseDown: (C) => C.preventDefault(),
                    onClick: () => {
                      $(b.sessionId), O(b.title);
                    },
                    children: "重命名"
                  }
                )
              ] })
            },
            b.sessionId
          );
        }) })
      ]
    }
  ) : null;
}
const ms = n.memo(function({
  generationCard: o,
  locale: t,
  open: u,
  connectedMemberCount: p = 0,
  project: d,
  activeClip: r,
  activeGraph: j,
  luts: w,
  onToggleOpen: g,
  onUpdateColorGrade: f,
  onUpdateLut3d: _,
  onUpdateAudioMix: h,
  onSnapCutsToBeats: D,
  onApplyMotionTemplate: $,
  onSetClipTransition: A,
  onApplyCommercialMotion: O,
  onClearCommercialMotion: b,
  onApplyMotion3D: S,
  onClearMotion3D: N,
  onApplyProgrammaticMotion: C,
  onClearProgrammaticMotion: R,
  manimProbe: k = null,
  onApplyMathExplainer: z,
  onClearMathExplainer: U,
  onUpdateSubtitleCue: M
}) {
  const [Q, Y] = n.useState(
    kt[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [x, P] = n.useState("in"), [G, te] = n.useState("circleopen"), [q, F] = n.useState(0.6), [H, W] = n.useState("kinetic_title"), [B, X] = n.useState(
    lt[0].defaultParams.title
  ), [Z, ae] = n.useState(
    lt[0].defaultParams.subtitle
  ), [v, ne] = n.useState(320), [oe, J] = n.useState("#38BDF8"), y = Nt[0], [L, re] = n.useState(y.id), [he, be] = n.useState(
    y.defaultScene.headline
  ), [ge, Ce] = n.useState(
    y.defaultScene.subtitle
  ), [ke, ee] = n.useState(
    y.defaultScene.accentColor
  ), [je, xe] = n.useState(
    y.defaultScene.cameraOrbitDeg
  ), [K, le] = n.useState(
    y.defaultPostprocessing
  ), Ne = ft[0], [E, V] = n.useState(Ne.id), [ie, ve] = n.useState(
    Ne.defaultParams.title
  ), [De, Le] = n.useState(
    Ne.defaultParams.subtitle
  ), [ze, Ee] = n.useState(Ne.defaultParams.bpm), [ce, Oe] = n.useState(
    Ne.defaultParams.accentColor
  ), Se = bt[0], [Me, ue] = n.useState(Se.id), [Re, fe] = n.useState(
    Se.defaultScene.title
  ), [me, Ve] = n.useState(
    Se.defaultScene.subtitle
  ), [He, Ze] = n.useState(
    Se.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [we, Be] = n.useState(
    Se.defaultScene.accentColor
  ), We = (a) => {
    ue(a);
    const m = xt(a);
    fe(m.defaultScene.title), Ve(m.defaultScene.subtitle), Ze(
      m.defaultScene.equations[0] ?? m.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Be(m.defaultScene.accentColor);
  }, Ue = (a) => {
    re(a);
    const m = yt(a);
    be(m.defaultScene.headline), Ce(m.defaultScene.subtitle), ee(m.defaultScene.accentColor), xe(m.defaultScene.cameraOrbitDeg), le(m.defaultPostprocessing);
  }, Ie = (a) => {
    V(a);
    const m = ha(a);
    ve(m.defaultParams.title), Le(m.defaultParams.subtitle), Ee(m.defaultParams.bpm), Oe(m.defaultParams.accentColor);
  }, Ye = (a) => {
    W(a);
    const m = pa(a);
    X(m.defaultParams.title), ae(m.defaultParams.subtitle), ne(m.defaultParams.kpiValue), J(m.defaultParams.accentColor);
  }, Te = j?.nodes.find((a) => a.kind === "color_grade"), ye = j?.nodes.find((a) => a.kind === "lut_3d"), pe = Te && Te.kind === "color_grade" ? Te.params : Bt, Xe = ia(w), Pe = d.audioMixSpec, Ke = Pe && Pe.targetLufs <= -15 ? -16 : -14, Ge = Pe?.ducking.enabled ?? !0, Ae = Pe?.ducking.attenuationDb ?? -8, qe = d.tracks.find((a) => a.kind === "subtitle"), $e = qe?.clips[0] ?? null, l = $e?.subtitleCues[0] ?? null, T = (a) => {
    !j || !Te || Te.kind !== "color_grade" || f(j.id, Te.id, {
      ...pe,
      ...a
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${u ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": u,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: g,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: u ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: t === "zh-CN" ? "Pro 检查器" : "Pro Inspector" })
            ]
          }
        ),
        u && /* @__PURE__ */ e.jsxs(
          "div",
          {
            id: "ovs-pro-inspector-body",
            className: "aio-pro-body",
            "data-testid": "pro-inspector-body",
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? p > 0 ? `已绑定 ${p} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : p > 0 ? `${p} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              o,
              r?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((a) => typeof r.metadata?.[a] == "string" ? /* @__PURE__ */ e.jsx("p", { children: r.metadata[a] }, a) : null)
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    pe.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: pe.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (a) => T({ exposure: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    pe.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: pe.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (a) => T({ contrast: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    pe.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: pe.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (a) => T({ saturation: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    pe.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: pe.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (a) => T({ temperature: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    pe.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: pe.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (a) => {
                        const m = Number(a.target.value);
                        T({ lift: [m, m, m] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    pe.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: pe.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (a) => {
                        const m = Number(a.target.value);
                        T({ gamma: [m, m, m] });
                      }
                    }
                  )
                ] }),
                ye && ye.kind === "lut_3d" && j && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: ye.params.lutId ?? "__none__",
                        onChange: (a) => _(
                          j.id,
                          ye.id,
                          a.target.value === "__none__" ? null : a.target.value,
                          ye.params.intensity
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
                      Math.round(ye.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: ye.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (a) => _(
                          j.id,
                          ye.id,
                          ye.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${Ke === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => h(-14, Ge, Ae),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ke === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => h(-16, Ge, Ae),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Ge,
                      onChange: (a) => h(
                        Ke,
                        a.target.checked,
                        Ae
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Ae,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: D,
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
                            className: `btn btn-secondary btn-compact ${x === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => P("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${x === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => P("out"),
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
                            value: G,
                            onChange: (a) => te(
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
                          q.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: q,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (a) => F(Number(a.target.value))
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
                            disabled: !r,
                            onClick: () => {
                              r && A?.(r.id, x, {
                                id: `tr_${r.id}_${x}`,
                                presetId: G,
                                durationSec: q,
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
                            disabled: !r || !(x === "in" ? r.transitionIn : r.transitionOut),
                            onClick: () => {
                              r && A?.(r.id, x, null);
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
                              className: `aio-pro-motion-chip ${H === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${a.id}`,
                              onClick: () => Ye(a.id),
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
                            value: B,
                            onChange: (a) => X(a.target.value)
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
                            value: Z,
                            onChange: (a) => ae(a.target.value)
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
                              value: v,
                              onChange: (a) => ne(Math.max(0, Number(a.target.value) || 0))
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
                              value: oe,
                              onChange: (a) => J(a.target.value)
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
                            disabled: !r,
                            onClick: () => {
                              r && O?.(r.id, H, {
                                title: B.trim() || "ORCA VIDEO STUDIO",
                                subtitle: Z,
                                kpiValue: v,
                                accentColor: oe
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
                            disabled: !r || !r.metadata?.commercialMotion,
                            onClick: () => {
                              r && b?.(r.id);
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
                              className: `aio-pro-motion-chip ${L === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${a.id}`,
                              onClick: () => Ue(a.id),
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
                                value: he,
                                onChange: (a) => be(a.target.value)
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
                                  value: ge,
                                  onChange: (a) => Ce(a.target.value)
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
                                  value: ke,
                                  onChange: (a) => ee(a.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              je,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: je,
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
                                  checked: K.bloom.enabled,
                                  onChange: (a) => le((m) => ({
                                    ...m,
                                    bloom: { ...m.bloom, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                K.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            K.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: K.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (a) => le((m) => ({
                                  ...m,
                                  bloom: { ...m.bloom, intensity: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: K.glitch.enabled,
                                  onChange: (a) => le((m) => ({
                                    ...m,
                                    glitch: { ...m.glitch, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(K.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            K.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: K.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (a) => le((m) => ({
                                  ...m,
                                  glitch: { ...m.glitch, intensity: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: K.noise.enabled,
                                  onChange: (a) => le((m) => ({
                                    ...m,
                                    noise: { ...m.noise, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(K.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            K.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: K.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (a) => le((m) => ({
                                  ...m,
                                  noise: { ...m.noise, opacity: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: K.depthOfField.enabled,
                                  onChange: (a) => le((m) => ({
                                    ...m,
                                    depthOfField: {
                                      ...m.depthOfField,
                                      enabled: a.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                K.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            K.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: K.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (a) => le((m) => ({
                                  ...m,
                                  depthOfField: {
                                    ...m.depthOfField,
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
                                  checked: K.vignette.enabled,
                                  onChange: (a) => le((m) => ({
                                    ...m,
                                    vignette: { ...m.vignette, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(K.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            K.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: K.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (a) => le((m) => ({
                                  ...m,
                                  vignette: { ...m.vignette, darkness: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: K.godRays.enabled,
                                  onChange: (a) => le((m) => ({
                                    ...m,
                                    godRays: { ...m.godRays, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                K.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            K.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: K.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (a) => le((m) => ({
                                  ...m,
                                  godRays: { ...m.godRays, exposure: Number(a.target.value) }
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
                                disabled: !r,
                                onClick: () => {
                                  if (!r) return;
                                  const a = yt(L);
                                  S?.(r.id, {
                                    ...a.defaultScene,
                                    presetId: L,
                                    headline: he.trim() || "ORCA STUDIO 3D",
                                    subtitle: ge,
                                    accentColor: ke,
                                    cameraOrbitDeg: je,
                                    postprocessing: K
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
                                disabled: !r || !r.motion3D,
                                onClick: () => {
                                  r && N?.(r.id);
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
                              className: `aio-pro-motion-chip ${E === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${a.id}`,
                              onClick: () => Ie(a.id),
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
                                value: ie,
                                onChange: (a) => ve(a.target.value)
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
                                  value: ze,
                                  onChange: (a) => Ee(Math.max(40, Math.min(240, Number(a.target.value) || 120)))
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
                                  value: ce,
                                  onChange: (a) => Oe(a.target.value)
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
                                disabled: !r,
                                onClick: () => {
                                  r && C?.(r.id, E, {
                                    title: ie.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: De,
                                    bpm: ze,
                                    accentColor: ce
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
                                disabled: !r || !r.metadata?.programmaticMotion,
                                onClick: () => {
                                  r && R?.(r.id);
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
                              className: `aio-manim-readiness-badge ${k?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": k?.healthy ? "true" : "false",
                              title: k?.healthy ? `Manim ${k.version ?? ""} (${k.binaryPath ?? "manim"})` : k?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: k?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: bt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Me === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${a.id}`,
                              onClick: () => We(a.id),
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
                                value: Re,
                                onChange: (a) => fe(a.target.value)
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
                                  value: He,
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
                                  value: we,
                                  onChange: (a) => Be(a.target.value)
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
                                disabled: !r,
                                onClick: () => {
                                  if (!r) return;
                                  const a = xt(Me), m = He.trim(), de = m ? [m, ...a.defaultScene.equations.slice(1)] : [...a.defaultScene.equations];
                                  z?.(r.id, {
                                    ...a.defaultScene,
                                    templateId: Me,
                                    title: Re.trim() || a.defaultScene.title,
                                    subtitle: me,
                                    equations: de,
                                    accentColor: we,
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
                                disabled: !r || !r.mathExplainer,
                                onClick: () => {
                                  r && U?.(r.id);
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
                          value: Q,
                          onChange: (a) => Y(a.target.value),
                          children: kt.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.id, children: a.name }, a.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !r,
                          onClick: () => {
                            r && $(r.id, Q);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    qe && $e && l && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: l.text,
                          onChange: (a) => M(qe.id, $e.id, {
                            ...l,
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
}), Ta = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function ps({
  open: s,
  locale: o,
  projectName: t,
  orcaHostProbe: u,
  orcaConnection: p,
  orcaGroupTitle: d,
  discoveredBots: r,
  boundProjectPath: j,
  probing: w,
  onClose: g,
  onRecheckHost: f,
  onOpenOrcaApp: _,
  onImportTeam: h,
  onBindAndWatchProject: D,
  onCopyText: $
}) {
  const [A, O] = n.useState(null), [b, S] = n.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!s) return null;
  const N = u?.status ?? "not_installed", C = u?.installPluginCommand ?? Vt, R = j ?? p?.boundProjectPath ?? null, k = p?.liveSyncPhase ?? (R ? "watching" : "unbound"), z = r.filter((x) => x.origin === "orca_real_bot"), U = z.filter((x) => x.signals.explicitProjectBinding || x.linkState === "linked_ready"), M = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void _().then(O),
      children: "在 Orca 中打开"
    }
  ), Q = async () => {
    const x = await $(C);
    O(
      x ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${C}`
    );
  }, Y = async () => {
    let x = R;
    if (x || (x = await D()), !x) return;
    const P = x, G = Ht({
      projectFilePath: P,
      projectName: t,
      userIntentZh: b.trim() || "请四位 Bot 协同优化当前视频工程"
    }), te = await $(G);
    O(
      te ? `已复制多 Bot 协作指令（已嵌入工程路径：${P}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": o === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": N,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: o === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: u?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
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
        N === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: C }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void Q(),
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
              disabled: w,
              onClick: f,
              children: w ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        N === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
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
                disabled: w,
                onClick: f,
                children: w ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        N === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: C }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void Q(),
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
              disabled: w,
              onClick: f,
              children: w ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        N === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: U.length > 0 ? Ta[k] ?? k : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${z.length} 位本机/远端真实 Bot` }),
          d?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: o === "zh-CN" ? `已绑定 Orca 协作群「${d}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${d}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          U.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: U.map((x) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: x.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: x.isRemoteHost ? `远端 · ${x.hostLabel ?? x.server?.name ?? x.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: x.paused ? "暂停" : x.linkState === "linked_ready" && u?.runtimeReachable ? "在线" : "待命" })
          ] }, x.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: R ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: b,
                onChange: (x) => S(x.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            M,
            U.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: h, children: "导入 Orca 团队" }),
            !R && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  D().then((x) => {
                    x && O(`已绑定并开启 Live Sync：${x}`);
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
        A && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: A })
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
function Oa(s, o) {
  const t = s instanceof Error ? s.message : typeof s == "string" ? s : s != null ? String(s) : "", u = `${o ?? ""} ${t}`.replace(/`/g, "").trim(), p = u.toUpperCase(), d = u.toLowerCase();
  if (p.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (p.includes("UNTRUSTED_REPO_PATH") || p.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (p.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (p.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (p.includes("AUTH_REQUIRED") || d.includes("not logged into any github hosts") || d.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (p.includes("REMOTE_CONFLICT") || d.includes("non-fast-forward") || d.includes("fetch first") || d.includes("updates were rejected") || d.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (p.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (p.includes("INVALID_BRANCH_NAME"))
    return d.includes("directly from") || d.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (p.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (p.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (p.includes("ETIMEDOUT") || p.includes("ECONNREFUSED") || d.includes("timed out") || d.includes("timeout") || d.includes("could not resolve host") || d.includes("failed to connect") || d.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (p.includes("GH_COMMAND_FAILED") || p.includes("GIT_COMMAND_FAILED"))
    return d.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const r = t.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !r || At.test(r) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : r;
}
function Je(s, o) {
  const t = o.repoSlug.trim(), u = o.commitMessage.trim(), p = o.branchName.trim();
  switch (s) {
    case "init_backup":
      return {
        ...u ? { commitMessage: u } : {},
        ...t ? { repoFullName: t } : {}
      };
    case "connect_repo":
      return {
        ...t ? { repoFullName: t } : {},
        ...u ? { commitMessage: u } : {}
      };
    case "commit_version":
      return {
        ...u ? { commitMessage: u } : {}
      };
    case "create_variant_branch":
      return {
        branchName: p || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: u || "剪辑方案评审 PR"
      };
  }
}
function hs({
  open: s,
  locale: o,
  githubBinding: t,
  boundProjectPath: u,
  busy: p,
  statusMessage: d,
  onClose: r,
  onBindProject: j,
  onRunAction: w
}) {
  const [g, f] = n.useState(t?.repoFullName ?? ""), [_, h] = n.useState("variant/warm-cut"), [D, $] = n.useState("保存当前剪辑版本"), A = n.useRef(t?.repoFullName);
  if (n.useEffect(() => {
    const R = t?.repoFullName;
    R && R !== A.current && (A.current = R, f((k) => k.trim().length === 0 ? R : k));
  }, [t?.repoFullName]), !s) return null;
  const O = t?.status ?? "not_connected", b = t?.pendingChangeSummary ?? [], S = {
    repoSlug: g,
    commitMessage: D,
    branchName: _
  }, N = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, C = d ? At.test(d) ? Oa(d) : d.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": o === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": O,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: o === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Aa[O] ?? O })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: r,
              children: "×"
            }
          )
        ] }),
        O === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "需要本机 GitHub CLI 认证" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: t?.authGuidanceText ? t.authGuidanceText.replace(/`/g, "") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                "请在终端运行 ",
                /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }),
                " ",
                "完成官方登录。工作台绝不采集、输入或保存任何明文 Token。"
              ] }) }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-cmd-box", children: /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }) })
            ]
          }
        ),
        !u && /* @__PURE__ */ e.jsxs(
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
                j && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: p,
                    onClick: () => void j(),
                    children: p ? "正在打开保存框…" : "保存独立工程目录"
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
          u && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: u,
                children: u
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: t?.repoFullName ?? "未关联" })
          ] }),
          N && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: N })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: t?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              b.length,
              " 项"
            ] })
          ] }),
          t?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: t.lastCommitSha.slice(0, 10) })
          ] }),
          t?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-pr-url", children: t.openPrUrl })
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
                onChange: (R) => f(R.target.value)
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
                onChange: (R) => $(R.target.value)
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
                value: _,
                onChange: (R) => h(R.target.value)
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
              disabled: p,
              onClick: () => w(
                "init_backup",
                Je("init_backup", S)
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
              disabled: p,
              onClick: () => w(
                "connect_repo",
                Je("connect_repo", S)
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
              disabled: p,
              onClick: () => w(
                "commit_version",
                Je("commit_version", S)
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
              disabled: p,
              onClick: () => w(
                "create_variant_branch",
                Je("create_variant_branch", S)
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
              disabled: p,
              onClick: () => w(
                "open_review_pr",
                Je("open_review_pr", S)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        C && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: C
          }
        )
      ]
    }
  );
}
function bs({
  open: s,
  locale: o,
  revision: t,
  invariantsValid: u,
  boundProjectPath: p,
  diagnostics: d,
  statusNote: r,
  onClose: j,
  onOpenProjectFile: w,
  onNewProject: g,
  onSaveProjectFile: f,
  onSaveProjectFileAs: _,
  onOpenModelSettings: h
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-system-popover",
      role: "dialog",
      "aria-label": o === "zh-CN" ? "工程文件与运行状态" : "Project & Diagnostics",
      "data-testid": "system-status-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: o === "zh-CN" ? "工程文件与本地运行状态" : "Project & Diagnostics" }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: j,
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
          w && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: w,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          f && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: f,
              children: "保存工程"
            }
          ),
          _ && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: _,
              children: "另存为"
            }
          ),
          h && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                j(), h();
              },
              children: "模型与密钥设置"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: p ?? "未保存到磁盘" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修订版本" }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "Rev ",
              t
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: u ? "正常" : "需要修复" })
          ] }),
          d && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: d.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: d.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                d.platform,
                " / ",
                d.arch
              ] })
            ] })
          ] })
        ] }),
        r && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: r })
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
  project: s,
  open: o,
  initialFormat: t = "otio",
  manifests: u = s.exportManifests,
  outputDir: p = ".work/renders",
  overlayAssets: d,
  captureOverlayAssets: r,
  provider: j,
  onClose: w,
  onPlanExport: g,
  hostAdapter: f
}) {
  const [_, h] = n.useState(t), [D, $] = n.useState(!0), [A, O] = n.useState(!0), [b, S] = n.useState(
    "relative"
  ), [N, C] = n.useState("h264_videotoolbox"), [R, k] = n.useState(!1), [z, U] = n.useState("mp4"), [M, Q] = n.useState(null), [Y, x] = n.useState(!1), [P, G] = n.useState(!1), [te, q] = n.useState(""), [F, H] = n.useState(), W = n.useRef(), B = _ === "local-render", X = !!f?.runLocalFfmpegExport, Z = B ? f?.runLocalFfmpegExport : void 0, ae = oa(s, o && Z ? f?.resolveMediaPlaybackUrl : void 0), [v, ne] = n.useState(), oe = v === s.revision;
  n.useEffect(() => {
    ne(void 0), H(void 0);
  }, [o, s.id, B]);
  const J = ae.pending || ae.empty || !!ae.missing.length && !oe, y = N === "prores_ks" ? "mov" : z, L = n.useMemo(() => ({
    videoCodec: N,
    container: y,
    audioCodec: N === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${s.revision}.${y}`
  }), [y, s.revision, N]), re = N === "prores_ks" && R, he = n.useMemo(
    () => la(s, _, {
      otio: { includeTakeCandidates: D },
      fcpxml: { includeSubtitles: A, mediaPathMode: b },
      localRender: L,
      alphaMode: re ? "straight" : "none",
      outputDir: p,
      overlayAssets: d,
      // Only the main process can supply authorized media and temporary stills.
      provider: Z ? null : j
    }),
    [
      s,
      _,
      Z,
      D,
      A,
      b,
      L,
      re,
      p,
      d,
      j
    ]
  ), [be, ge] = n.useState(
    null
  ), [Ce, ke] = n.useState(!1);
  n.useEffect(() => {
    if (!o || Z || _ !== "local-render" || !r || d) {
      ge(null), ke(!1);
      return;
    }
    let E = !1;
    const V = typeof AbortController < "u" ? new AbortController() : null;
    return ge(null), ke(!0), ra(s, _, {
      otio: { includeTakeCandidates: D },
      fcpxml: { includeSubtitles: A, mediaPathMode: b },
      localRender: L,
      alphaMode: re ? "straight" : "none",
      outputDir: p,
      captureOverlayAssets: r,
      ...V ? { signal: V.signal } : {},
      provider: j
    }).then((ie) => {
      E || V?.signal.aborted || ge(ie);
    }).catch(() => {
      E || V?.signal.aborted || ge(null);
    }).finally(() => {
      E || V?.signal.aborted || ke(!1);
    }), () => {
      E = !0, V?.abort();
    };
  }, [
    o,
    s,
    _,
    D,
    A,
    b,
    L,
    Z,
    re,
    p,
    d,
    r,
    j
  ]);
  const ee = be ?? he, je = n.useMemo(() => B ? X && ee.mode === "stage-a-preview" ? [] : ee.warnings.filter(
    (E) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(E)
  ) : ee.warnings, [X, B, ee.mode, ee.warnings]), xe = n.useMemo(() => {
    const { videoTracks: E, video: V, audio: ie, anyAudioSolo: ve, clipVolumeDb: De } = Zt(s.tracks), Le = ie.some((ce) => ce.mediaRef.kind !== "missing" && (De[ce.id] ?? 0) > -120), Ee = !(ve && !E[0]?.solo) && V.some(
      (ce) => ce.mediaRef.kind !== "missing" && ce.mediaRef.metadata?.hasAudio === !0 && (De[ce.id] ?? 0) > -120
    );
    return Le || Ee;
  }, [s.tracks]);
  n.useEffect(() => f?.onLocalFfmpegExportProgress?.(({ jobId: E, percent: V }) => {
    W.current?.id === E && Number.isFinite(V) && Q((ie) => ie === null ? null : Math.max(ie, Math.min(V, 100)));
  }), [f]);
  const K = async () => {
    if (!(!g || P)) {
      G(!0), q("");
      try {
        B ? (await g(_, {
          localRender: L,
          alphaMode: re ? "straight" : "none",
          outputDir: p,
          overlayAssets: d
        }), q("已生成离线导出方案。")) : await g(_);
      } catch {
        q("无法保存导出方案，请重试。");
      } finally {
        G(!1);
      }
    }
  }, le = () => {
    W.current && (x(!0), W.current.abort.abort(), f?.cancelLocalFfmpegExport?.(W.current.id).catch(() => {
    }));
  }, Ne = async () => {
    if (!Z || W.current || J) return;
    const E = crypto.randomUUID(), V = new AbortController();
    W.current = { id: E, abort: V }, Q(0), H(void 0);
    try {
      const ie = {
        ...L,
        container: y,
        videoCodec: N,
        outputFileName: L.outputFileName,
        audioCodec: L.audioCodec,
        width: s.settings.width,
        height: s.settings.height,
        fps: s.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, ve = d ?? await r?.(s, ie, { outputDir: p, signal: V.signal });
      V.signal.throwIfAborted(), H(await Z({
        jobId: E,
        project: s,
        spec: ie,
        overlayAssets: ve,
        includeSubtitles: A,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: oe && !!ae.missing.length,
        alphaMode: re ? "straight" : "none"
      }));
    } catch (ie) {
      H(V.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: ie instanceof Error ? ie.message : "导出失败。" });
    } finally {
      W.current = void 0, Q(null), x(!1);
    }
  };
  return o ? /* @__PURE__ */ e.jsx(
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
                      s.name
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: [
                      s.settings.width,
                      " × ",
                      s.settings.height,
                      " ·",
                      " ",
                      s.settings.fps,
                      " 帧/秒 · 版本 ",
                      s.revision,
                      " ·",
                      " ",
                      u.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    Ce && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${Z && J ? "" : ee.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: Z && J ? ae.pending ? "检查素材" : "待绑定素材" : ee.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    w && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: w,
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
                  const V = E.format === _;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": V,
                      className: `btn ${V ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        h(E.format), q("");
                      },
                      disabled: M !== null || P,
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
                  _ === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: D,
                        onChange: (E) => $(E.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  Z && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: A,
                          disabled: M !== null,
                          onChange: (E) => O(E.target.checked)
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
                            onChange: (E) => ne(E.target.checked ? s.revision : void 0)
                          }
                        ),
                        " ",
                        ae.draftLabel
                      ] })
                    ] })
                  ] }),
                  _ === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: A,
                          onChange: (E) => O(E.target.checked)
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
                          value: b,
                          onChange: (E) => S(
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
                  B && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: dt,
                          value: y,
                          disabled: N === "prores_ks" || M !== null,
                          onChange: (E) => U(E.target.value === "mov" ? "mov" : "mp4"),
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
                          value: N,
                          disabled: M !== null,
                          onChange: (E) => C(
                            E.target.value
                          ),
                          children: $a.map((E) => /* @__PURE__ */ e.jsx("option", { value: E.value, children: E.label }, E.value))
                        }
                      )
                    ] }),
                    N === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: R,
                          disabled: M !== null,
                          onChange: (E) => k(E.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !B && ee.metrics.map((E) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                E.label,
                ": ",
                E.value
              ] }, E.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                ee.fileName
              ] })
            ] }),
            (B && !X || je.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  B && !X && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  je.map((E, V) => /* @__PURE__ */ e.jsx("div", { children: E }, V))
                ]
              }
            ),
            B && !xe && /* @__PURE__ */ e.jsx(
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
            ee.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: B ? "导出参数无效，请检查项目和所选格式。" : ee.validationIssues.map((E, V) => /* @__PURE__ */ e.jsx("div", { children: E }, V))
              }
            ),
            !B && /* @__PURE__ */ e.jsx(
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
                children: ee.content
              }
            ),
            Z && M !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: M, max: 100 }),
              " ",
              M,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: Y, onClick: le, children: Y ? "正在取消…" : "取消导出" })
            ] }),
            Z && F && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: F.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: `badge ${F.audioSilent || !F.hasAudio ? "" : "badge-ok"}`,
                  "data-testid": "export-audio-status-badge",
                  style: F.audioSilent || !F.hasAudio ? { background: "rgba(251, 191, 36, 0.16)", color: "var(--accent-amber, #fbbf24)" } : void 0,
                  children: F.audioSilent || !F.hasAudio ? "静音导出" : typeof F.audioMeanVolumeDb == "number" && Number.isFinite(F.audioMeanVolumeDb) ? `有声 · ${F.audioMeanVolumeDb.toFixed(1)} dB` : "有声"
                }
              ) }),
              F.audioWarning && /* @__PURE__ */ e.jsx("p", { style: { margin: "6px 0 0", fontSize: 12, color: "var(--accent-amber, #fbbf24)" }, children: F.audioWarning }),
              /* @__PURE__ */ e.jsx("p", { children: F.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (F.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                F.durationSeconds.toFixed(2),
                " 秒 · ",
                F.width,
                " × ",
                F.height
              ] }),
              f?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                f?.revealExportedFile?.(F.outputPath).catch((E) => {
                  H({ ok: !1, code: "REVEAL_FAILED", message: E instanceof Error ? E.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              F.audioSilent && /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "badge",
                  "data-testid": "export-audio-status-badge",
                  style: { background: "rgba(248, 113, 113, 0.16)", color: "var(--accent-danger, #f87171)", marginRight: 8 },
                  children: "导出拦截 · 音轨静音"
                }
              ),
              F.message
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: te ? /* @__PURE__ */ e.jsx("span", { role: "status", children: te }) : B ? X ? "桌面端视频导出" : "离线导出方案" : `${ee.title} (${ee.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: Z ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: J || !ee.validationValid || M !== null,
                      onClick: () => void Ne(),
                      children: [
                        "导出 ",
                        y.toUpperCase()
                      ]
                    }
                  ) : g && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ee.validationValid || P || Ce,
                      onClick: () => void K(),
                      children: B ? "生成离线导出方案" : `生成 ${_.toUpperCase()} 导出方案`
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
function Ot(s, o) {
  const t = o && Object.hasOwn(St, o) ? St[o] : void 0;
  return s === void 0 || s > 100 || !t ? "报价未知" : `$${s}/${t}`;
}
const Da = [void 0, "video", "image", "audio", "3d"], st = { limit: 5, includePricing: !0 }, Ra = Object.entries(Kt).map(([s, o]) => `$${o.toFixed(2)}/s ${s}`).join(" · ");
function $t({ endpointId: s }) {
  const o = pt(s);
  return o ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Ra }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      o !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Gt,
        "s 长镜头"
      ] }),
      (o === "reference-to-video" || o === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Pa(s, o) {
  const t = o.endpointId;
  if (s.enabledModelIds.includes(t))
    return {
      enabledModelIds: s.enabledModelIds.filter((d) => d !== t),
      customFalEndpoints: s.customFalEndpoints.filter((d) => d.modelId !== t)
    };
  const u = Mt.some((d) => d.modelId === t) || s.customFalEndpoints.some((d) => d.modelId === t), p = {
    modelId: t,
    displayName: o.displayName,
    modality: o.modality,
    category: o.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: o.category === "image-to-video",
    ...o.unitPriceUsd !== void 0 ? { unitPriceUsd: o.unitPriceUsd } : {},
    pricingUnit: o.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: qt(o.unitPriceUsd, o.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: o.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...s.enabledModelIds, t],
    customFalEndpoints: u ? s.customFalEndpoints : [...s.customFalEndpoints, p]
  };
}
function Fa({ search: s, modelPool: o, updateModelPool: t }) {
  const [u, p] = n.useState(""), [d, r] = n.useState(st), [j, w] = n.useState(() => ({
    result: ot(st),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: g } = j, [f, _] = n.useState(!1);
  return n.useEffect(() => {
    let h = !0;
    const D = s ?? ot;
    return _(!0), Promise.resolve().then(() => D(d)).catch(() => ot(d)).then(($) => {
      h && (w((A) => {
        const O = !!d.cursor && A.result.source === $.source, b = new Set(O ? A.visitedCursors : []);
        d.cursor && b.add(d.cursor);
        const S = new Map(O ? A.result.models.map((C) => [C.endpointId, C]) : []);
        for (const C of $.models.slice(0, d.limit ?? 10)) S.set(C.endpointId, C);
        const N = $.hasMore && $.nextCursor && !b.has($.nextCursor) ? $.nextCursor : null;
        return {
          result: { ...$, models: [...S.values()], nextCursor: N, hasMore: N !== null },
          visitedCursors: b
        };
      }), _(!1));
    }), () => {
      h = !1;
    };
  }, [d, s]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (h) => {
      h.preventDefault(), r({ ...st, q: u.trim(), modality: d.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Da.map((h) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${d.modality === h ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": d.modality === h,
          onClick: () => r({ ...st, q: u.trim(), modality: h }),
          children: h ? mt[h] : "全部"
        },
        h ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: u,
          onChange: (h) => p(h.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: f ? "正在搜索…" : g.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      g.models.map((h) => {
        const D = o.enabledModelIds.includes(h.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${h.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: h.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: h.endpointId, children: h.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: mt[h.modality] }),
            h.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: h.licenseType }),
            !pt(h.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Ot(h.unitPriceUsd, h.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx($t, { endpointId: h.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(Pa(o, h)),
              children: D ? "移出" : "加入并启用"
            }
          )
        ] }) }, h.endpointId);
      }),
      !f && g.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    g.hasMore && g.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: f,
        onClick: () => r({ ...d, cursor: g.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function La(s) {
  return s.ready ? "已就绪" : s.skillInstalled ? "仅 Skill 已装" : s.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function za({ probe: s, copyText: o }) {
  const [t, u] = n.useState(0), [p, d] = n.useState(), [r, j] = n.useState();
  n.useEffect(() => {
    if (!s) return;
    let g = !0;
    return d(void 0), Promise.resolve().then(() => s()).then(
      (f) => {
        g && d(f.engines);
      },
      () => {
        g && d(null);
      }
    ), () => {
      g = !1;
    };
  }, [s, t]), n.useEffect(() => {
    if (!r) return;
    const g = setTimeout(() => j(void 0), 2e3);
    return () => clearTimeout(g);
  }, [r]);
  const w = async (g) => {
    let f = !1;
    try {
      o ? f = await o(g) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(g), f = !0);
    } catch {
    }
    j({ copied: f });
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section ovs-external-engines", "data-testid": "settings-section-external-engines", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
      /* @__PURE__ */ e.jsx("h4", { children: "4. 外部代码视频引擎（全局共享 Skill · 可选外挂）" }),
      s && /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "btn btn-secondary btn-compact",
          "data-testid": "external-engines-reprobe-btn",
          disabled: p === void 0,
          onClick: () => u((g) => g + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !s && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    s && p === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    Wt.map((g) => {
      const f = s ? p?.find(({ engineId: _ }) => _ === g.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: g.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: g.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          s && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${f?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: f ? La(f) : p === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void w(g.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, g.engineId);
    }),
    !p?.some(({ ready: g }) => g) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Yt }),
    r && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${r.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: r.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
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
function Ua(s, o) {
  if (s === "veo")
    return {
      text: "暂不支持 API 查余额",
      tone: "muted",
      hintZh: o?.lastBalance?.hintZh
    };
  if (s === "comfyui")
    return {
      text: "本地免费 ($0.00)",
      tone: "ok",
      hintZh: o?.lastBalance?.hintZh
    };
  const t = o?.lastBalance;
  if (!t)
    return { text: "暂未获取到余额", tone: "muted" };
  switch (t.status) {
    case "available":
      return { text: t.formattedLabel, tone: "ok", hintZh: t.hintZh };
    case "permission_required":
      return {
        text: t.formattedLabel || "余额查询需 billing 权限",
        tone: "warn",
        hintZh: t.hintZh
      };
    case "invalid_key":
      return {
        text: t.formattedLabel || "密钥无效或已失效",
        tone: "error",
        hintZh: t.hintZh
      };
    case "unsupported":
      return { text: t.formattedLabel, tone: "muted", hintZh: t.hintZh };
    case "network_error":
    case "unavailable":
    default:
      return { text: "暂未获取到余额", tone: "muted", hintZh: t.hintZh };
  }
}
function Va(s) {
  switch (s) {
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
  open: s,
  locale: o,
  modelPoolConfig: t = Xt,
  budgetGuard: u = Et,
  costLedger: p = [],
  cycleSpentUsd: d,
  currentRunSpentUsd: r = 0,
  initialVaultRecords: j,
  initialEncryptionAvailable: w = !1,
  onClose: g,
  onUpdateModelPool: f,
  onUpdateBudgetGuard: _,
  onListVaultSecrets: h,
  onSearchFalModels: D,
  onProbeExternalCodeVideoEngines: $,
  onCopyText: A,
  onUpsertVaultSecret: O,
  onDeleteVaultSecret: b,
  onVerifyVaultSecret: S,
  onFetchVaultProviderBalance: N,
  onVaultRecordsChange: C,
  onOpenOrcaDiagnostics: R
}) {
  const [k, z] = n.useState("fal"), [U, M] = n.useState(j ?? []), [Q, Y] = n.useState(
    w
  ), [x, P] = n.useState(""), [G, te] = n.useState(!1), [q, F] = n.useState({}), [H, W] = n.useState(!1), [B, X] = n.useState(null), Z = n.useRef(/* @__PURE__ */ new Set()), ae = n.useRef(U);
  ae.current = U;
  const v = n.useRef({}), ne = n.useRef(
    /* @__PURE__ */ new Set()
  ), oe = n.useRef(!0), J = n.useRef(C);
  J.current = C;
  const y = !!(h && O), L = y && Q;
  n.useEffect(() => (oe.current = !0, () => {
    oe.current = !1, ne.current.clear();
  }), []);
  const re = (l) => {
    const T = (v.current[l] ?? 0) + 1;
    return v.current[l] = T, T;
  }, he = (l, T) => {
    F((a) => {
      if (!!a[l] === T) return a;
      if (!T) {
        const m = { ...a };
        return delete m[l], m;
      }
      return { ...a, [l]: !0 };
    });
  }, [be, ge] = n.useState(!1), [Ce, ke] = n.useState(""), [ee, je] = n.useState(""), [xe, K] = n.useState(
    "video"
  ), [le, Ne] = n.useState("0.28"), [E, V] = n.useState(
    null
  ), [ie, ve] = n.useState(
    u.runCostCapUsd.toFixed(2)
  ), [De, Le] = n.useState(
    u.projectCostCapUsd.toFixed(2)
  ), [ze, Ee] = n.useState(
    u.cycleCostCapUsd.toFixed(2)
  ), [ce, Oe] = n.useState(
    u.cyclePeriod
  ), [Se, Me] = n.useState(null), [ue, Re] = n.useState(
    t.allowAllProviderModels === !1
  ), fe = t.allowAllProviderModels !== !1;
  n.useEffect(() => {
    Re(!fe);
  }, [fe]), n.useEffect(() => {
    ve(u.runCostCapUsd.toFixed(2)), Le(u.projectCostCapUsd.toFixed(2)), Ee(u.cycleCostCapUsd.toFixed(2)), Oe(u.cyclePeriod);
  }, [
    u.runCostCapUsd,
    u.projectCostCapUsd,
    u.cycleCostCapUsd,
    u.cyclePeriod
  ]), n.useEffect(() => {
    if (!s) {
      W(!1), Z.current.clear(), ne.current.clear();
      for (const T of wt)
        re(T.id);
      F({});
      return;
    }
    if (!h) {
      W(!0);
      return;
    }
    let l = !0;
    return W(!1), h().then((T) => {
      l && (Y(T.encryptionAvailable), M(T.records), J.current?.(T.records));
    }).catch(() => {
    }).finally(() => {
      l && W(!0);
    }), () => {
      l = !1;
    };
  }, [s, h]);
  const me = (l, T) => {
    M((a) => {
      const m = a.find((c) => c.providerId === l), de = T(m), i = de ? [...a.filter((c) => c.providerId !== l), de] : a.filter((c) => c.providerId !== l);
      return queueMicrotask(() => {
        J.current?.(i);
      }), i;
    });
  }, Ve = U.find(
    (l) => l.providerId === k
  ), He = Ve?.verifyStatus ?? "", Ze = Ve?.lastVerifiedAtIso ?? "";
  n.useEffect(() => {
    if (!s || !H || !N || !It.has(k) || ne.current.has(k)) return;
    const l = ae.current.find(
      (c) => c.providerId === k
    );
    if (!l || l.verifyStatus !== "ok") return;
    const T = l.lastBalance?.checkedAtIso ? Date.parse(l.lastBalance.checkedAtIso) : Number.NaN;
    if (!!l.lastBalance && Number.isFinite(T) && Date.now() - T <= Ba) return;
    const m = `${k}:${l.lastVerifiedAtIso ?? ""}`;
    if (Z.current.has(m)) return;
    Z.current.add(m);
    const de = k, i = re(de);
    he(de, !0), Promise.resolve().then(() => N(de)).then((c) => {
      if (!oe.current || v.current[de] !== i)
        return;
      const I = c.lastBalance ?? c.balance;
      me(de, (se) => c.record ? c.record : se ? { ...se, lastBalance: I } : null);
    }).catch(() => {
    }).finally(() => {
      oe.current && v.current[de] === i && he(de, !1);
    });
  }, [
    s,
    H,
    k,
    He,
    Ze,
    N
  ]);
  const we = n.useMemo(
    () => Qt(
      t.customFalEndpoints,
      Mt
    ),
    [t.customFalEndpoints]
  ), Be = n.useMemo(
    () => Jt(p),
    [p]
  ), We = Math.max(d ?? 0, Be), Ue = n.useMemo(
    () => ea({
      budgetGuard: u,
      runSpentUsd: r,
      projectSpentUsd: Be,
      cycleSpentUsd: We
    }),
    [u, r, Be, We]
  );
  if (!s) return null;
  const Ie = U.find((l) => l.providerId === k) ?? null, Ye = async () => {
    if (!h) return;
    const l = await h();
    Y(l.encryptionAvailable), M(l.records), J.current?.(l.records);
  }, Te = async (l = k) => {
    if (!N || ne.current.has(l)) return;
    ne.current.add(l);
    const T = ae.current.find(
      (m) => m.providerId === l
    );
    T && Z.current.add(
      `${l}:${T.lastVerifiedAtIso ?? ""}`
    );
    const a = re(l);
    he(l, !0);
    try {
      const m = await N(l);
      if (!oe.current || v.current[l] !== a)
        return;
      const de = m.lastBalance ?? m.balance;
      me(l, (i) => m.record ? m.record : i ? { ...i, lastBalance: de } : null);
    } catch {
    } finally {
      ne.current.delete(l), oe.current && v.current[l] === a && he(l, !1);
    }
  }, ye = async () => {
    if (!L || !O) return;
    const l = x.trim();
    if (!l) {
      X("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    te(!0), X(null);
    try {
      const T = await O({
        providerId: k,
        rawApiKey: l
      });
      P(""), X(T.messageZh), T.ok && T.record ? me(T.record.providerId, () => T.record) : await Ye();
    } finally {
      te(!1);
    }
  }, pe = async () => {
    if (!S) {
      X("当前预览环境未连接连通性测试通道。");
      return;
    }
    te(!0), X(null);
    try {
      const l = await S(k);
      X(l.messageZh);
      const T = l.record?.lastBalance ?? l.lastBalance;
      if (l.record) {
        const a = T ? { ...l.record, lastBalance: T } : l.record;
        me(a.providerId, () => a);
      } else
        await Ye();
      l.ok && !T && N && It.has(k) && await Te(k);
    } finally {
      te(!1);
    }
  }, Xe = async () => {
    if (b) {
      te(!0), X(null);
      try {
        await b(k), me(k, () => null), P(""), X(`已清除 ${k} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        te(!1);
      }
    }
  }, Pe = (l) => {
    const a = t.enabledModelIds.includes(l) ? t.enabledModelIds.filter((m) => m !== l) : [...t.enabledModelIds, l];
    f({ enabledModelIds: a });
  }, Ke = () => {
    V(null);
    const l = Ce.trim().toLowerCase();
    if (!ta(l)) {
      V(
        `端点 ID 格式需为 ${ut}。`
      );
      return;
    }
    const T = Number(le);
    if (!Number.isFinite(T) || T < 0 || T > 100) {
      V("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const a = aa.parse({
      modelId: l,
      displayName: ee.trim() || `自定义 · ${l}`,
      modality: xe,
      isCustomEndpoint: !0,
      supportsImageToVideo: xe === "video",
      estimatedUnitCostUsd: T,
      typicalLatencySec: xe === "video" ? 30 : 6,
      strengthTags: xe === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), m = [
      ...t.customFalEndpoints.filter(
        (i) => i.modelId !== a.modelId
      ),
      a
    ], de = t.enabledModelIds.includes(a.modelId) ? t.enabledModelIds : [...t.enabledModelIds, a.modelId];
    f({
      customFalEndpoints: m,
      enabledModelIds: de
    }), ke(""), je(""), ge(!1);
  }, Ge = (l) => {
    f(l === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : l === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ae = () => {
    const l = Number(ie), T = Number(De), a = Number(ze), m = sa.safeParse({
      ...u,
      runCostCapUsd: l,
      projectCostCapUsd: T,
      cycleCostCapUsd: a,
      cyclePeriod: ce,
      autoFallbackToAskOnCap: !0
    });
    if (!m.success) {
      Me({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    _(m.data), Me({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${m.data.runCostCapUsd.toFixed(2)} / 工程 $${m.data.projectCostCapUsd.toFixed(2)} / ${ct[m.data.cyclePeriod]} $${m.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, qe = t.defaultDispatchMode === "single" ? "single" : t.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", $e = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Ue.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Ue.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${ct[Ue.cyclePeriod]}）`,
      usage: Ue.cycle
    }
  ];
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": o === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings",
      "data-testid": "model-gateway-settings-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: o === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings" }),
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
                      className: `ovs-vault-hw-badge ${L ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: y ? Q ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                y && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: wt.map((l) => {
                    const T = U.find((a) => a.providerId === l.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": k === l.id,
                        "data-testid": `vault-provider-tab-${l.id}`,
                        className: `ovs-provider-tab ${k === l.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          z(l.id), P(""), X(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: l.labelZh }),
                          T && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      l.id
                    );
                  }) }),
                  (() => {
                    const l = Ua(
                      k,
                      Ie
                    ), T = !!q[k], a = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${l.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: l.hintZh,
                          children: T ? "查询余额中…" : l.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !N || G || T,
                          onClick: () => void Te(),
                          children: "刷新余额"
                        }
                      )
                    ] });
                    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      Ie ? /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-vault-stored-row",
                          "data-testid": `vault-stored-record-${Ie.providerId}`,
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                              /* @__PURE__ */ e.jsx(
                                "code",
                                {
                                  className: "ovs-masked-key-preview",
                                  "data-testid": "vault-masked-preview",
                                  children: Ie.maskedPreview
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: Ie.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-status-cluster", children: [
                              (() => {
                                const m = Va(
                                  Ie.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${m.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: m.text
                                  }
                                );
                              })(),
                              a
                            ] })
                          ]
                        }
                      ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-row ovs-vault-empty-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "ovs-vault-empty-hint", children: [
                          "当前未配置 ",
                          k,
                          " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                        ] }),
                        a
                      ] }),
                      Ie?.lastBalance?.status === "permission_required" && l.hintZh && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-vault-balance-hint",
                          "data-testid": "vault-balance-hint",
                          children: l.hintZh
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
                        placeholder: k === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${k} API Key（硬件加密，永不写入工程文件）`,
                        value: x,
                        disabled: !L || G,
                        onChange: (l) => P(l.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !L || G,
                        onClick: () => void ye(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !S || G,
                        onClick: () => void pe(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !b || G || !Ie,
                        onClick: () => void Xe(),
                        children: "清除"
                      }
                    )
                  ] }),
                  B && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: B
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
                          "aria-pressed": fe,
                          className: `ovs-mode-pill ${fe ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => f({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !fe,
                          className: `ovs-mode-pill ${fe ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => f({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                fe && /* @__PURE__ */ e.jsx(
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
                        checked: t.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (l) => f({
                          preferMotionGraphicForGraphics: l.target.checked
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
                      ].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${l.id}`,
                          className: `ovs-mode-pill ${qe === l.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ge(l.id),
                          children: l.label
                        },
                        l.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "details",
                  {
                    className: "ovs-model-catalog-details",
                    "data-testid": "model-pool-catalog-details",
                    open: ue,
                    onToggle: (l) => Re(l.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        we.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: we.map((l) => {
                        const T = pt(l.modelId), a = t.enabledModelIds.includes(
                          l.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${a ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${l.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: a,
                                  onChange: () => Pe(l.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: l.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    mt[l.modality],
                                    l.isCustomEndpoint ? " · 自定义" : ""
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                                  /* @__PURE__ */ e.jsx(
                                    "code",
                                    {
                                      className: "ovs-model-endpoint-id",
                                      title: l.modelId,
                                      children: l.modelId
                                    }
                                  ),
                                  !T && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Ot(
                                      l.unitPriceUsd ?? l.estimatedUnitCostUsd ?? void 0,
                                      l.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    l.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx($t, { endpointId: l.modelId })
                              ] })
                            ]
                          },
                          l.modelId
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
                        ge((l) => !l), V(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: fe ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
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
                          value: Ce,
                          onChange: (l) => ke(l.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: ee,
                          onChange: (l) => je(l.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: xe,
                          onChange: (l) => K(l.target.value),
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
                          onChange: (l) => Ne(l.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Ke,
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
              modelPool: t,
              updateModelPool: f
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
                      children: ["daily", "weekly", "monthly"].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${l}`,
                          className: `ovs-mode-pill ${ce === l ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Oe(l),
                          children: ct[l]
                        },
                        l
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
                        onChange: (l) => ve(l.target.value)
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
                        value: De,
                        onChange: (l) => Le(l.target.value)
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
                        value: ze,
                        onChange: (l) => Ee(l.target.value)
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
                Se && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Se.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Se.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: $e.map(({ key: l, labelZh: T, usage: a }) => {
                  const m = Math.min(100, Math.round(a.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${l}`,
                      "data-tone": a.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: T }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            a.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            a.capUsd.toFixed(2),
                            " · 剩余 $",
                            a.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${a.tone}`,
                            style: { width: `${m}%` }
                          }
                        ) })
                      ]
                    },
                    l
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(za, { probe: $, copyText: A }),
          R && /* @__PURE__ */ e.jsxs(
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
                    onClick: R,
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
  open: s,
  locale: o,
  discoveredBots: t,
  defaultResponderBotId: u,
  probeDurationMs: p,
  refreshing: d = !1,
  statusMessage: r = null,
  statusTone: j = "info",
  handoffPromptText: w = null,
  autoExpandPrompt: g = !1,
  onClose: f,
  onRefresh: _,
  onAuthorizeBot: h,
  onSetDefaultLead: D,
  onProposeNewBot: $,
  onCopyPrompt: A,
  onOpenRoleSoulEditor: O
}) {
  const [b, S] = n.useState(!1), [N, C] = n.useState(!1), [R, k] = n.useState(g), [z, U] = n.useState(g);
  g && !z ? (U(!0), k(!0)) : !g && z && U(!1);
  const [M, Q] = n.useState("idle"), [Y, x] = n.useState("VideoDirectorBot"), [P, G] = n.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (n.useEffect(() => {
    Q("idle");
  }, [w]), !s) return null;
  const te = Array.isArray(t) ? t : [], q = te.filter((v) => v.origin === "orca_real_bot"), F = q.filter(
    (v) => v.linkState === "linked_ready" || v.linkState === "needs_mcp_setup"
  ), H = q.filter(
    (v) => v.linkState === "capable_unbound"
  ), W = q.filter(
    (v) => v.linkState === "unrelated_hidden"
  ), B = te.filter(
    (v) => v.origin === "builtin_local_perspective"
  ), X = (v) => {
    v.preventDefault();
    const ne = Y.trim(), oe = P.trim();
    !ne || !oe || (Q("idle"), $(ne, oe));
  }, Z = async () => {
    if (!w || !A) return;
    let v = !1;
    try {
      v = !!await A(w);
    } catch {
      v = !1;
    }
    v ? Q("copied") : (Q("failed"), k(!0));
  }, ae = (v) => {
    const ne = v.hostLabel ?? (v.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${v.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${v.botId}`,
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
      "aria-label": o === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: o === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "自动发现本机及已配对主机上的视频协作 Bot，其他项目 Bot 默认折叠隔离" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-drawer-head-actions", children: [
            p !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(p),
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
                disabled: d,
                onClick: _,
                children: d ? "刷新中…" : "刷新发现"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "data-testid": "close-manage-bots-drawer-btn",
                "aria-label": "关闭",
                onClick: f,
                children: "×"
              }
            )
          ] })
        ] }),
        r && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${j}`,
            role: j === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": j,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: r }),
              w && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": R,
                    onClick: () => k((v) => !v),
                    children: R ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                R && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: w
                    }
                  ),
                  A && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: M === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": M,
                      onClick: () => {
                        Z();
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: F.length })
                ] }),
                F.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: B.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: F.map((v) => {
                  const ne = v.botId === u, oe = v.linkState === "linked_ready" && !v.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${v.botId}`,
                      "data-link-state": v.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${oe ? "dot-ok" : v.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: v.displayName }),
                              ae(v),
                              ne && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              v.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              v.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: v.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          v.linkState === "linked_ready" && !ne && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${v.botId}`,
                              onClick: () => D(v.botId),
                              children: "设为默认"
                            }
                          ),
                          v.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${v.botId}`,
                              onClick: () => h(v.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          O && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${v.botId}`,
                              onClick: () => O(v.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${v.botId}`,
                              onClick: () => h(v.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    v.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: H.length })
                ] }),
                H.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: H.map((v) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${v.botId}`,
                    "data-link-state": v.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: v.displayName }),
                            ae(v),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: v.signals.hasVideoStudioMcp ? "视频工具已就绪" : v.signals.installedOvsSkills.length > 0 ? `含 ${v.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: v.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${v.botId}`,
                          onClick: () => h(
                            v.botId,
                            "bind",
                            !v.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  v.botId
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
                    "aria-expanded": b,
                    onClick: () => S((v) => !v),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        W.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: b ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                b && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: W.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : W.map((v) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${v.botId}`,
                        "data-link-state": v.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: v.displayName }),
                                ae(v),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: v.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${v.botId}`,
                              onClick: () => h(v.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      v.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: N ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: X,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: Y,
                    onChange: (v) => x(v.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: P,
                    onChange: (v) => G(v.target.value)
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
                    onClick: () => C(!1),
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
              onClick: () => C(!0),
              children: "新建专属 Bot（复制指令并打开 Orca）"
            }
          ),
          O && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-headless-client-team-btn",
              onClick: () => O(void 0, "create_team"),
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
function Za(s) {
  return s.hasVideoStudioMcp || s.installedOvsSkills.length > 0 || !!s.soulCapabilityTag || s.linkState === "linked_ready" || s.linkState === "capable_unbound" || s.linkState === "needs_mcp_setup";
}
function Ka(s) {
  return {
    botId: s.botId,
    displayName: s.displayName,
    agent: s.agent,
    specialtySummary: s.specialtySummary,
    hasVideoStudioMcp: s.signals.hasVideoStudioMcp,
    installedOvsSkills: [...s.signals.installedOvsSkills],
    soulCapabilityTag: s.signals.soulCapabilityTag,
    paused: s.paused,
    linkState: s.linkState,
    ...s.hostLabel !== void 0 ? { hostLabel: s.hostLabel } : {},
    ...s.isRemoteHost !== void 0 ? { isRemoteHost: s.isRemoteHost } : {},
    ...s.server !== void 0 ? { server: s.server } : {},
    ...s.chatsCount !== void 0 ? { chatsCount: s.chatsCount } : {},
    ...s.hasHomeChat !== void 0 ? { hasHomeChat: s.hasHomeChat } : {}
  };
}
function Fe(s, o, t) {
  if (o.length === 0) return "";
  if (t && o.includes(t))
    return t;
  const u = new Set(o), p = s.filter((d) => u.has(d.botId));
  return p.find((d) => d.hasVideoStudioMcp)?.botId ?? p[0]?.botId ?? o[0] ?? "";
}
function nt(s) {
  return s.filter((o) => !o.isRemoteHost && Za(o)).map((o) => o.botId);
}
function js({
  open: s,
  initialTab: o = "import-group",
  locale: t,
  provisioningMode: u,
  existingGroups: p,
  discoveredBots: d = Ha,
  loadingGroups: r = !1,
  busy: j = !1,
  provisioningResult: w = null,
  statusMessage: g = null,
  statusTone: f = "info",
  errorMessage: _ = null,
  autoExpandPrompt: h = !1,
  onClose: D,
  onRefreshGroups: $,
  onImportGroup: A,
  onProvisionTemplate: O,
  onRefreshTemplateStatus: b,
  onCopyGuidedSetup: S
}) {
  const N = n.useMemo(
    () => p.filter((i) => i.groupKind !== "custom_bots"),
    [p]
  ), C = n.useMemo(() => {
    const i = /* @__PURE__ */ new Map();
    for (const c of d)
      c.origin === "orca_real_bot" && !i.has(c.botId) && i.set(c.botId, Ka(c));
    for (const c of p)
      for (const I of c.members)
        i.has(I.botId) || i.set(I.botId, I);
    return Array.from(i.values());
  }, [d, p]), R = N.length > 0, k = N.find((i) => i.isVideoStudioCapable !== !1) ?? N[0] ?? null, [z, U] = n.useState(o), [M, Q] = n.useState(
    () => R ? "orca-group" : "custom-bots"
  ), [Y, x] = n.useState(!1), [P, G] = n.useState("all"), [te, q] = n.useState(
    () => k?.groupId ?? ""
  ), [F, H] = n.useState(
    () => R && k ? k.members.map((i) => i.botId) : nt(C)
  ), [W, B] = n.useState(() => {
    const i = R && k ? k.members.map((I) => I.botId) : nt(C), c = R && k ? k.members : C;
    return Fe(c, i, "");
  }), [X, Z] = n.useState(!1), [ae, v] = n.useState(""), [ne, oe] = n.useState("ai-ad-4bot-crew"), J = n.useMemo(
    () => et.find(
      (i) => i.templateId === ne
    ) ?? et[0],
    [ne]
  ), [y, L] = n.useState(
    J.defaultGroupName
  ), [re, he] = n.useState(""), [be, ge] = n.useState(
    () => J.members.map((i) => i.roleKey)
  ), [Ce, ke] = n.useState(
    () => Object.fromEntries(
      J.members.map((i) => [i.roleKey, i.defaultName])
    )
  ), [ee, je] = n.useState(
    () => J.members.find((i) => i.isDefaultLead)?.roleKey ?? J.members[0].roleKey
  ), [xe, K] = n.useState(!1), [le, Ne] = n.useState(h), [E, V] = n.useState(h);
  h && !E ? (V(!0), Ne(!0)) : !h && E && V(!1);
  const [ie, ve] = n.useState(
    "idle"
  );
  n.useEffect(() => {
    s && (U(o), x(!1));
  }, [s, o]);
  const De = n.useMemo(() => {
    const i = N.map((I) => `${I.groupId}:${I.members.map((se) => se.botId).join(",")}`).join("|"), c = C.map((I) => I.botId).join(",");
    return `${i}::${c}`;
  }, [N, C]);
  n.useEffect(() => {
    if (!Y) {
      const i = N.length > 0 ? "orca-group" : "custom-bots";
      if (Q(i), i === "orca-group") {
        const c = N.find((I) => I.groupId === te) ?? N.find((I) => I.isVideoStudioCapable !== !1) ?? N[0];
        if (c) {
          q(c.groupId);
          const I = c.members.map((se) => se.botId);
          H(I), B(
            (se) => Fe(c.members, I, se)
          );
        }
      } else {
        const c = nt(C);
        H(c), B(
          (I) => Fe(C, c, I)
        );
      }
    }
  }, [De, Y]);
  const Le = (i) => {
    const c = et.find(
      (I) => I.templateId === i
    );
    c && (oe(c.templateId), L(c.defaultGroupName), ge(c.members.map((I) => I.roleKey)), ke(
      Object.fromEntries(c.members.map((I) => [I.roleKey, I.defaultName]))
    ), je(
      c.members.find((I) => I.isDefaultLead)?.roleKey ?? c.members[0].roleKey
    ), ve("idle"));
  }, ze = (i) => {
    ge((c) => {
      if (c.includes(i)) {
        if (c.length <= 1) return c;
        const I = c.filter((se) => se !== i);
        return ee === i && I[0] && je(I[0]), I;
      }
      return [...c, i];
    });
  };
  if (!s) return null;
  const Ee = N.filter(
    (i) => i.isVideoStudioCapable !== !1
  ), ce = N.filter(
    (i) => i.isVideoStudioCapable === !1
  ), Oe = ae.trim().toLowerCase(), Se = Oe ? ce.map((i) => ({
    ...i,
    members: i.members.filter(
      (c) => c.displayName.toLowerCase().includes(Oe) || c.specialtySummary.toLowerCase().includes(Oe)
    )
  })).filter(
    (i) => i.name.toLowerCase().includes(Oe) || i.members.length > 0
  ) : ce, Me = Ee.length > 0 ? X ? [...Ee, ...Se] : Ee : X ? Se : [], ue = Me.find((i) => i.groupId === te) ?? Me[0] ?? null, Re = (i) => {
    if (x(!0), Q(i), i === "custom-bots") {
      const c = nt(C);
      H(c), B(Fe(C, c, ""));
    } else if (ue) {
      const c = ue.members.map((I) => I.botId);
      H(c), B(Fe(ue.members, c, ""));
    }
  }, fe = (i) => {
    q(i.groupId);
    const c = i.members.map((I) => I.botId);
    H(c), B(Fe(i.members, c, ""));
  }, me = M === "orca-group" ? ue?.members ?? [] : C, Ve = M === "custom-bots" && P === "local" ? C.filter((i) => !i.isRemoteHost) : me, He = new Set(F), Ze = me.filter(
    (i) => He.has(i.botId)
  ), we = Ze.length, Be = me.length, We = me.some((i) => !i.isRemoteHost), Ue = me.some((i) => i.isRemoteHost === !0), Ie = We && Ue, Ye = (i) => {
    H((c) => {
      const I = c.includes(i), se = I ? c.filter((Qe) => Qe !== i) : [...c, i];
      return I && W === i ? B(Fe(me, se, "")) : !I && !W && B(i), se;
    });
  }, Te = (i) => {
    H((c) => c.includes(i) ? c : [...c, i]), B(i);
  }, ye = () => {
    const i = Ve.map((c) => c.botId);
    H((c) => {
      const I = Array.from(/* @__PURE__ */ new Set([...c, ...i]));
      return B(
        (se) => Fe(me, I, se)
      ), I;
    });
  }, pe = () => {
    H([]), B("");
  }, Xe = () => {
    const i = me.filter((c) => !c.isRemoteHost).map((c) => c.botId);
    H(i), B(
      (c) => Fe(me, i, c)
    );
  }, Pe = () => {
    if (we === 0) return;
    const i = Ze.map((I) => I.botId), c = W && i.includes(W) ? W : i[0] ?? null;
    if (M === "orca-group" && ue) {
      A({
        groupId: ue.groupId,
        groupName: ue.name,
        memberBotIds: i,
        defaultResponderBotId: c
      });
      return;
    }
    A({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: i,
      defaultResponderBotId: c
    });
  }, Ke = () => {
    const i = {};
    for (const I of be) {
      const se = (Ce[I] ?? "").trim();
      se && (i[I] = se);
    }
    const c = re.trim();
    ve("idle"), O({
      templateId: J.templateId,
      groupName: y.trim() || J.defaultGroupName,
      selectedRoleKeys: [...be],
      memberNameOverrides: i,
      defaultLeadRoleKey: ee,
      ...c ? { worktreeSelector: c } : {}
    });
  }, Ge = () => {
    const i = J.members.filter((c) => be.includes(c.roleKey)).map((c) => ({
      roleKey: c.roleKey,
      requestedName: (Ce[c.roleKey] ?? c.defaultName).trim(),
      isDefaultLead: c.roleKey === ee
    }));
    b({
      templateId: J.templateId,
      groupName: y.trim() || J.defaultGroupName,
      memberRequests: i
    });
  }, Ae = w?.botPromptText ?? w?.guidedGroupSetupPayload?.starterPromptZh ?? null, qe = async () => {
    if (!Ae || !S) return;
    let i = !1;
    try {
      i = !!await S(Ae);
    } catch {
      i = !1;
    }
    i ? ve("copied") : (ve("failed"), Ne(!0));
  }, $e = w?.memberStatuses ?? [], l = $e.filter(
    (i) => i.state === "ready_linked" || i.state === "created_missing_mcp"
  ).length, T = $e.length, a = N.length === 0 && C.length === 0, m = j ? "正在接入本工程…" : M === "orca-group" && ue ? `导入「${ue.name}」（${we} 位成员）` : `接入已选 ${we} 位 Bot`, de = (i) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: i }),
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
                onClick: ye,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: pe,
                children: "清空"
              }
            ),
            Ie && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: Xe,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            we,
            " / ",
            Be,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ve.map((c) => {
          const I = He.has(c.botId), se = I && c.botId === W, Qe = c.hostLabel ?? (c.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${I ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${c.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${c.botId}`,
                      "aria-label": `选择 ${c.displayName}`,
                      checked: I,
                      onChange: () => Ye(c.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${c.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: c.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${c.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${c.botId}`,
                          children: Qe
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${c.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: c.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: c.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${se ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${c.botId}`,
                    "aria-pressed": se,
                    onClick: () => Te(c.botId),
                    children: se ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            c.botId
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
      "aria-label": t === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": u,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "ovs-team-wizard-title-row", children: /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup" }) }),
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
              "aria-selected": z === "import-group",
              className: `ovs-wizard-tab-btn ${z === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": z === "create-template",
              className: `ovs-wizard-tab-btn ${z === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => U("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        g && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${f}`,
            role: f === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": f,
            children: g
          }
        ),
        _ && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: _
          }
        ),
        z === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          onClick: () => Re("orca-group"),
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
                          onClick: () => Re("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  M === "orca-group" && ce.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    X && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: ae,
                        onChange: (i) => v(i.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": X,
                        onClick: () => Z((i) => !i),
                        children: X ? "收起其他项目群组" : `展开其他项目群组 (${ce.length})`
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
                            className: `ovs-import-mode-btn ${P === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": P === "local",
                            onClick: () => G("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${P === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": P === "all",
                            onClick: () => G("all"),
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
                      disabled: r,
                      onClick: $,
                      children: r ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              a ? /* @__PURE__ */ e.jsxs(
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
              ) : M === "orca-group" ? Me.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      C.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => Re("custom-bots"),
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
                    children: Me.map((i) => {
                      const c = ue?.groupId === i.groupId, I = i.hostLabel ?? (i.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${c ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${i.groupId}`,
                          "aria-pressed": c,
                          onClick: () => fe(i),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: i.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${i.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${i.groupId}`,
                                    children: I
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  i.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: i.members.map((se) => se.displayName).join(" · ") })
                          ]
                        },
                        i.groupId
                      );
                    })
                  }
                ),
                ue && de(`成员勾选：${ue.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: j || !ue || we === 0,
                    onClick: Pe,
                    children: m
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                de("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: j || we === 0,
                    onClick: Pe,
                    children: m
                  }
                ) })
              ] })
            ]
          }
        ),
        z === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: et.map((i) => {
                    const c = i.templateId === J.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${c ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${i.templateId}`,
                        "aria-pressed": c,
                        onClick: () => Le(i.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: i.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              i.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: i.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: i.members.map((I) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: I.isDefaultLead ? `★ ${I.defaultName}` : I.defaultName }, I.roleKey)) })
                        ]
                      },
                      i.templateId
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
                  "aria-expanded": xe,
                  onClick: () => K((i) => !i),
                  children: xe ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              xe && /* @__PURE__ */ e.jsxs(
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
                            value: y,
                            onChange: (i) => L(i.target.value),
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
                            value: re,
                            onChange: (i) => he(i.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: J.members.map((i) => {
                      const c = be.includes(i.roleKey), I = i.roleKey === ee;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${c ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${i.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${i.roleKey}`,
                                checked: c,
                                onChange: () => ze(i.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${i.roleKey}`,
                                    disabled: !c,
                                    value: Ce[i.roleKey] ?? i.defaultName,
                                    onChange: (se) => ke((Qe) => ({
                                      ...Qe,
                                      [i.roleKey]: se.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !c,
                                    className: `ovs-crown-btn ${I ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${i.roleKey}`,
                                    onClick: () => je(i.roleKey),
                                    children: I ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: i.purposeOneLine })
                            ] })
                          ] })
                        },
                        i.roleKey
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
                    disabled: j || be.length === 0,
                    onClick: Ke,
                    children: j ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: j,
                    onClick: Ge,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              $e.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            l,
                            " / ",
                            T
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: $e.map((i) => {
                      const c = _t[i.state] ?? _t.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${i.roleKey}`,
                          "data-approval-state": i.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: i.isDefaultLead ? `★ ${i.displayName}` : i.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${c.cls}`, children: c.label })
                          ]
                        },
                        i.roleKey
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
                    "aria-expanded": le,
                    onClick: () => Ne((i) => !i),
                    children: le ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                le && /* @__PURE__ */ e.jsxs(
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
                            qe();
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
  open: s,
  locale: o,
  initialTab: t = "soul",
  bots: u,
  activeBotId: p = null,
  environmentId: d = "local",
  initialSoulState: r = null,
  onClose: j,
  onReadLocalBotSoul: w,
  onSaveLocalBotSoul: g,
  onMutateBotTools: f,
  onCreateClientHostedTeam: _
}) {
  const [h, D] = n.useState(t), [$, A] = n.useState(
    p ?? u[0]?.botId ?? ""
  ), [O, b] = n.useState(
    r
  ), [S, N] = n.useState(
    r?.editableBody ?? ""
  ), [C, R] = n.useState(
    r?.installedSkills ?? []
  ), [k, z] = n.useState(
    r?.hasVideoStudioMcp ?? !1
  ), [U, M] = n.useState(!1), [Q, Y] = n.useState(null), [x, P] = n.useState(null), [G, te] = n.useState("OVS 创作团队"), [q, F] = n.useState("ovs-creative-team"), [H, W] = n.useState("video-director"), [B, X] = n.useState("分镜导演"), [Z, ae] = n.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (n.useEffect(() => {
    D(t);
  }, [t]), n.useEffect(() => {
    p && A(p);
  }, [p]), n.useEffect(() => {
    if (!(!s || h !== "soul" || !$ || !w)) {
      if (r && r.botId === $) {
        b(r), N(r.editableBody), R(r.installedSkills), z(r.hasVideoStudioMcp);
        return;
      }
      M(!0), P(null), w({ botId: $, environmentId: d }).then((y) => {
        b(y), N(y.editableBody), R(y.installedSkills), z(y.hasVideoStudioMcp), !y.ok && y.error && P(y.error);
      }).catch((y) => {
        P(y instanceof Error ? y.message : String(y));
      }).finally(() => M(!1));
    }
  }, [s, h, $, d, w, r]), !s) return null;
  const v = tt(S), ne = async (y) => {
    if (y.preventDefault(), P(null), Y(null), v) {
      P(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (at(S) || gt(S)) {
      P(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!O || !g)) {
      M(!0);
      try {
        const L = await g({
          botId: O.botId,
          editableBody: S,
          expectedRedLinesSha256: O.redLinesSha256,
          enabledSkills: C
        });
        L.ok ? Y(L.messageZh) : P(L.messageZh);
      } catch (L) {
        P(L instanceof Error ? L.message : String(L));
      } finally {
        M(!1);
      }
    }
  }, oe = async () => {
    if (!(!$ || !f)) {
      M(!0), P(null), Y(null);
      try {
        const L = await f({
          environmentId: d,
          botId: $,
          action: k ? "rm" : "add",
          toolName: "video-studio"
        });
        L.ok ? (z(L.hasVideoStudioMcp), Y(L.messageZh)) : P(L.messageZh);
      } catch (y) {
        P(y instanceof Error ? y.message : String(y));
      } finally {
        M(!1);
      }
    }
  }, J = async (y) => {
    if (y.preventDefault(), P(null), Y(null), tt(G) || tt(B) || tt(Z)) {
      P("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (at(G) || at(B) || at(Z) || gt(Z)) {
      P("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (_) {
      M(!0);
      try {
        const L = await _({
          teamId: q.trim(),
          teamName: G.trim(),
          environmentId: d,
          roles: [
            {
              roleSlug: H.trim(),
              displayName: B.trim(),
              purpose: Z.trim(),
              skills: vt.map((re) => re.skillId)
            }
          ]
        });
        L.ok ? Y(L.messageZh) : P(L.error ?? L.messageZh);
      } catch (L) {
        P(L instanceof Error ? L.message : String(L));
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
      "aria-label": o === "zh-CN" ? "成员角色 SOUL 与技能管理" : "Role SOUL & Team Hosting",
      "data-testid": "team-role-soul-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: o === "zh-CN" ? "成员角色 SOUL、技能与托管团队" : "Role SOUL, Skills & Team Hosting" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接管理本地成员 SOUL.md、视频技能挂载与客户端托管团队目录（无需切回 Orca 窗口）" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-role-soul-modal-btn",
              "aria-label": "关闭",
              onClick: j,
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
              "aria-selected": h === "soul",
              className: `ovs-import-mode-btn ${h === "soul" ? "ovs-import-mode-active" : ""}`,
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
              "aria-selected": h === "create_team",
              className: `ovs-import-mode-btn ${h === "create_team" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-create-team",
              onClick: () => D("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        Q && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: Q }),
        x && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: x }),
        h === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (y) => void ne(y), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: $,
                onChange: (y) => A(y.target.value),
                children: u.map((y) => /* @__PURE__ */ e.jsxs("option", { value: y.botId, children: [
                  y.displayName,
                  " (",
                  y.botId,
                  ")"
                ] }, y.botId))
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-mcp-row", children: [
            /* @__PURE__ */ e.jsxs("span", { children: [
              "视频工具（video-studio MCP）：",
              k ? "已挂载" : "未挂载"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "soul-toggle-mcp-btn",
                disabled: U || !f,
                onClick: () => void oe(),
                children: k ? "移除 video-studio 工具" : "一键挂载 video-studio 工具"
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
                value: S,
                onChange: (y) => N(y.target.value)
              }
            )
          ] }),
          v && /* @__PURE__ */ e.jsx(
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
              /* @__PURE__ */ e.jsx("code", { children: O?.redLinesSha256.slice(0, 12) || "—" })
            ] }),
            /* @__PURE__ */ e.jsx("pre", { className: "ovs-guided-prompt-pre", children: O?.lockedRedLines || "（当前 SOUL.md 未声明 ## Red Lines 区块）" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-skills-grid", "data-testid": "soul-skills-toggles", children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Video Studio 技能开关" }),
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: vt.map((y) => {
              const L = C.includes(y.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: L,
                    onChange: (re) => {
                      R(
                        (he) => re.target.checked ? [.../* @__PURE__ */ new Set([...he, y.skillId])] : he.filter((be) => be !== y.skillId)
                      );
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: y.name })
              ] }, y.skillId);
            }) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "soul-save-btn",
              disabled: U || v || !O?.ok,
              children: U ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (y) => void J(y), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: G,
                onChange: (y) => te(y.target.value)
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
                value: q,
                onChange: (y) => F(y.target.value)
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
                value: H,
                onChange: (y) => W(y.target.value)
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
                value: B,
                onChange: (y) => X(y.target.value)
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
                value: Z,
                onChange: (y) => ae(y.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: U || !_,
              children: U ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function Ga(s) {
  return na[s === "director-bot" || s === "visual-grade-bot" || s === "audio-beat-bot" || s === "edit-export-bot" ? s : "director-bot"];
}
function fs({
  open: s,
  locale: o,
  pendingPatches: t,
  pendingNeedsMeCards: u,
  activeExecutionPlan: p,
  conflictSessions: d,
  autoApprovePolicy: r,
  conflictAuditLog: j,
  rolledBackAuditIds: w,
  activeComparePatchId: g,
  activeCompareCandidateId: f,
  pendingNeedsMeDecisionIds: _,
  onClose: h,
  onAcceptPatch: D,
  onRejectPatch: $,
  onToggleComparePatch: A,
  onSelectNeedsMeOption: O,
  onFreeformNeedsMeReply: b,
  onToggleSplitCompareCandidate: S,
  onToggleAutoApprovePolicy: N,
  onRollbackConflictAudit: C
}) {
  if (!s) return null;
  const R = new Set(w), k = [...j].reverse().find((z) => !R.has(z.auditId));
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover ovs-plugin-proposals-popover",
      role: "dialog",
      "aria-label": o === "zh-CN" ? "待采纳提案与待确认事项" : "Proposals & Needs Me",
      "data-testid": "plugin-proposals-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: o === "zh-CN" ? "待采纳提案 / Needs Me" : "Proposals / Needs Me" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: "来自 Orca 协作群聊的提案与待决策项，可一键分屏对比、采纳或回滚" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              "data-testid": "close-plugin-proposals-btn",
              onClick: h,
              children: "×"
            }
          )
        ] }),
        u.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: u.map((z) => {
              const U = z.conflictId ? d.find((M) => M.conflictId === z.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                ca,
                {
                  locale: o,
                  card: z,
                  activePlan: p,
                  conflictSession: U,
                  autoApprovePolicy: r,
                  conflictAuditLog: j,
                  rolledBackAuditIds: w,
                  activeCompareCandidateId: f,
                  actionPending: !!_?.has(z.decisionId),
                  onSelectOption: O,
                  onFreeformReply: b,
                  onToggleSplitComparePatch: S,
                  onToggleAutoApprovePolicy: N,
                  onRollbackConflictAudit: C
                },
                z.decisionId
              );
            })
          }
        ),
        k && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                k.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => C(k.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        t.length === 0 && u.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: t.map((z) => {
          const U = Ga(z.authorBotId), M = g === z.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${z.patchId}`,
              style: { borderLeftColor: U.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${U.colorHex}26`,
                        color: U.colorHex,
                        borderColor: `${U.colorHex}66`
                      },
                      children: U.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: z.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${z.patchId}`,
                      onClick: () => D(z.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${M ? "aio-btn-active" : ""}`,
                      onClick: () => A(z.patchId),
                      children: M ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => $(z.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            z.patchId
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
