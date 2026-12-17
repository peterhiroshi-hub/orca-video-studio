/* Bundled offline from IcestoneTech/video-studio-core@029a9a58b48f964b441c5e8933f60bf6b256d985 (@ovs/workbench-ui) */
import { ao as Tt, ap as Ot, aq as At, ar as Pt, as as Dt, a6 as pt, MATH_EXPLAINER_TEMPLATES as ht, at as $t, D as Ft, getMathExplainerTemplate as bt, au as zt, av as Lt, aw as Rt, ax as mt, ay as Bt, az as nt, aA as wt, aB as Ut, aC as Vt, aD as Ht, ag as Gt, an as Kt, am as Zt, ac as qt, aE as Wt, aF as Yt, aG as Xt, aH as Qt, aI as qe, containsPlaintextApiCredential as We, DEFAULT_BUILTIN_OVS_SKILLS as xt, hasRedLinesHeading as Ye, hasUnclosedCodeFence as vt, a3 as Jt } from "./core-schema.js";
import { g as ea, u as ta, b as aa, a as sa, S as na, N as ia } from "./workbench-components.js";
import { r as l, j as e } from "./react-vendor.js";
import { o as It, s as fe, a as gt, d as oa, n as la } from "./zod-vendor.js";
import { o as it, M as jt, P as Nt, m as ft, g as ra, n as da } from "./ovs-engines.js";
const yt = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], ca = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, ma = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function ua(s) {
  return Tt(s) || ca.test(s);
}
const pa = It({
  timecode: fe().trim().min(1).max(40).optional(),
  label: fe().trim().min(1).max(240)
}).strict(), ha = It({
  title: fe().trim().min(1).max(160),
  lutLabel: fe().trim().min(1).max(120).optional(),
  lutId: fe().trim().min(1).max(80).optional(),
  bpm: la().finite().positive().max(300).optional(),
  pacing: fe().trim().min(1).max(120).optional(),
  budgetLabel: fe().trim().min(1).max(80).optional(),
  hook0to3s: fe().trim().min(1).max(400),
  midBeats: gt(oa([fe().trim().min(1).max(240), pa])).max(12).optional(),
  ctaEndcard: fe().trim().min(1).max(240).optional(),
  activeSimPreferences: gt(fe().trim().min(1).max(160)).max(5).optional(),
  scopeTag: fe().trim().min(1).max(80).optional()
}).strict();
function ba(s) {
  let t;
  try {
    t = JSON.parse(s);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const n = t, c = n.budgetLabel ?? (typeof n.budgetUsd == "number" && Number.isFinite(n.budgetUsd) ? `$${n.budgetUsd.toFixed(2)}` : typeof n.budget == "number" && Number.isFinite(n.budget) ? `$${n.budget.toFixed(2)}` : n.budget), u = {
    title: n.title,
    ...n.lutLabel !== void 0 || n.cinematicLut !== void 0 ? { lutLabel: n.lutLabel ?? n.cinematicLut } : {},
    ...n.lutId !== void 0 ? { lutId: n.lutId } : {},
    ...n.bpm !== void 0 ? { bpm: n.bpm } : {},
    ...n.pacing !== void 0 ? { pacing: n.pacing } : {},
    ...c !== void 0 ? { budgetLabel: c } : {},
    hook0to3s: n.hook0to3s ?? n.hook,
    ...n.midBeats !== void 0 || n.beats !== void 0 ? { midBeats: n.midBeats ?? n.beats } : {},
    ...n.ctaEndcard !== void 0 ? { ctaEndcard: n.ctaEndcard } : {},
    ...n.activeSimPreferences !== void 0 || n.rememberedPreferences !== void 0 ? {
      activeSimPreferences: n.activeSimPreferences ?? n.rememberedPreferences
    } : {},
    ...n.scopeTag !== void 0 ? { scopeTag: n.scopeTag } : {}
  }, a = ha.safeParse(u);
  return a.success ? a.data : null;
}
function xa(s) {
  if (typeof s != "string") return;
  const t = s.trim();
  return ma.test(t) ? t : void 0;
}
function ot(s, t) {
  if (typeof s != "string") return;
  const n = s.trim();
  return n.length > 0 && n.length <= t ? n : void 0;
}
function va(s) {
  let t;
  try {
    t = JSON.parse(s);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const n = t, c = ot(
    n.contactSheetPngPath,
    4096
  ), u = xa(
    n.contactSheetPreviewDataUrl ?? n.previewDataUrl
  ), a = ot(n.videoPath, 4096), p = ot(n.scopeTag, 80);
  let j = n;
  if (n.report && typeof n.report == "object" && !Array.isArray(n.report))
    j = n.report;
  else {
    const {
      contactSheetPngPath: x,
      contactSheetPreviewDataUrl: g,
      previewDataUrl: k,
      videoPath: r,
      scopeTag: E,
      ...M
    } = n;
    j = M;
  }
  const y = At.safeParse(j);
  return y.success ? {
    report: y.data,
    ...c ? { contactSheetPngPath: c } : {},
    ...u ? { contactSheetPreviewDataUrl: u } : {},
    ...a ? { videoPath: a } : {},
    ...p ? { scopeTag: p } : {}
  } : null;
}
const ga = /^\s*```ovs-treatment\s*$/, ja = /^\s*```ovs-aesthetic-report\s*$/, Na = /^\s*```\s*$/;
function Ha(s) {
  const t = s.split(/\r\n?|\n/), n = [];
  let c = [];
  const u = () => {
    const p = c.join(`
`);
    c = [], p.trim().length > 0 && n.push({ kind: "markdown", text: p });
  };
  let a = 0;
  for (; a < t.length; ) {
    const p = t[a], j = ga.test(p), y = !j && ja.test(p);
    if (!j && !y) {
      c.push(p), a += 1;
      continue;
    }
    const x = a, g = [];
    a += 1;
    let k = !1;
    for (; a < t.length; ) {
      if (Na.test(t[a])) {
        k = !0, a += 1;
        break;
      }
      g.push(t[a]), a += 1;
    }
    if (!k) {
      c.push(...t.slice(x, a));
      continue;
    }
    const r = g.join(`
`);
    if (j) {
      const E = ba(r);
      if (E) {
        u(), n.push({
          kind: "treatment",
          rawBlock: r,
          data: E
        });
        continue;
      }
    } else {
      const E = va(r);
      if (E) {
        u(), n.push({
          kind: "aesthetic-report",
          rawBlock: r,
          data: E
        });
        continue;
      }
    }
    c.push(...t.slice(x, a));
  }
  return u(), n;
}
function Ga(s) {
  const t = s.filter((c) => c.status === "ADOPTED").slice(0, Ot);
  return t.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${t.map(
    (c) => `- [${c.scopeTag}] ${c.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function Ka(s) {
  return Pt(s);
}
function Za(s, t) {
  return Dt(s, t);
}
const Ct = Object.freeze([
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
]), qa = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Wa = Object.freeze([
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
function Ya(s, t = 120, n = 48e3) {
  const c = Math.max(1, Math.min(30, s)), u = Math.max(60, Math.min(200, t)), a = Math.round(c * n), p = new Float32Array(a), j = Math.round(60 / u * n), y = Math.round(0.025 * n);
  for (let x = 0; x < a; x += j) {
    const g = Math.min(a, x + y);
    for (let k = x; k < g; k += 1) {
      const r = 1 - (k - x) / y, E = (k - x) / n;
      p[k] = 0.85 * r * Math.sin(2 * Math.PI * 120 * E);
    }
  }
  return p;
}
function Xa({
  open: s,
  report: t,
  defaultScopeTag: n = "current-style",
  onClose: c,
  onSubmitTasteCorrection: u
}) {
  const [a, p] = l.useState(""), [j, y] = l.useState(
    "current_style"
  ), [x, g] = l.useState(!1), [k, r] = l.useState(null), [E, M] = l.useState(null);
  if (!s) return null;
  const O = j === "global" ? "global" : n.trim() || "current-style", P = (S) => {
    const C = !!k;
    r(null), M(null), p((v) => {
      const _ = v.trim();
      if (C || !_ || yt.includes(_))
        return S;
      const T = `${_}；${S}`;
      return T.length <= 140 ? T : S;
    });
  }, h = async (S) => {
    S.preventDefault(), r(null), M(null);
    const C = a.trim();
    if (!C) {
      r("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (C.length > 140) {
      r("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (ua(C)) {
      r("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    g(!0);
    try {
      const v = await u({
        directive: C,
        scopeMode: j,
        scopeTag: O,
        report: t
      });
      if (v && !v.ok) {
        r("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      M("已沉淀到团队品味经验并派发局部返修"), p("");
    } catch (v) {
      r(
        v instanceof Error ? v.message : "提交品味纠偏失败，请检查输入。"
      );
    } finally {
      g(!1);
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: yt.map((S) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${a.trim() === S ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${S}`,
            onClick: () => P(S),
            children: S
          },
          S
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (S) => void h(S), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: a,
              disabled: x,
              onChange: (S) => {
                p(S.target.value), k && r(null), E && M(null);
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
                  onChange: () => y("current_style")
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
                  onChange: () => y("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          k && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: k }),
          E && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: E }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-submit-row", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "taste-correction-submit",
              disabled: x,
              children: x ? "正在沉淀并派发…" : "沉淀经验并立即返修"
            }
          ) })
        ] })
      ]
    }
  );
}
const fa = [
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
];
function Qa({
  open: s,
  locale: t,
  permissionMode: n,
  budgetGuard: c,
  projectSpentUsd: u,
  costLedger: a,
  onChangePermissionMode: p,
  onUpdateBudgetCap: j,
  onOpenModelSettings: y
}) {
  if (!s) return null;
  const x = Math.max(0.01, c.projectCostCapUsd), g = Math.min(100, Math.round(u / x * 100)), k = `$${u.toFixed(2)}/$${Number.isInteger(c.projectCostCapUsd) ? c.projectCostCapUsd.toFixed(0) : c.projectCostCapUsd.toFixed(2)}`;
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
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: [
            "单次上限 $",
            c.runCostCapUsd.toFixed(2),
            " · 工程 ",
            k
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: fa.map((r) => {
          const E = n === r.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": E,
              className: `aio-chip-btn ${E ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${r.mode}`,
              title: r.descZh,
              onMouseDown: (M) => M.preventDefault(),
              onClick: () => p?.(r.mode),
              children: t === "zh-CN" ? r.labelZh : r.labelEn
            },
            r.mode
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-progress", "aria-label": "预算进度", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-progress-bar", children: /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-guardrail-progress-fill",
              style: { width: `${g}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            g,
            "%"
          ] })
        ] }),
        j && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
          [
            { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
            { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
            { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
          ].map((r) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${c.runCostCapUsd === r.run ? "aio-btn-active" : ""}`,
              onMouseDown: (E) => E.preventDefault(),
              onClick: () => j(r.run, r.proj),
              children: r.label
            },
            r.label
          )),
          y && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-chip-btn aio-chip-accent",
              "data-testid": "ledger-open-model-settings-btn",
              onMouseDown: (r) => r.preventDefault(),
              onClick: y,
              children: "模型与密钥设置"
            }
          )
        ] }),
        a.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: a.slice(-6).map((r) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            pt(r.stepId),
            " ·",
            " ",
            pt(r.providerId)
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
            "$",
            (r.actualCostUsd ?? r.estimatedCostUsd).toFixed(2)
          ] })
        ] }, r.entryId)) })
      ]
    }
  );
}
const ya = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function Ja({
  open: s,
  locale: t,
  orcaConnected: n,
  loadingEngines: c = !1,
  loadingModels: u = !1,
  engines: a,
  models: p,
  selectedAgentId: j,
  selectedModelId: y,
  selectedEffort: x,
  hasActiveSession: g,
  onSelectEngine: k,
  onSelectModel: r,
  onSelectEffort: E
}) {
  if (!s) return null;
  const M = !n || a.length === 0, O = p.find((h) => h.modelId === y) ?? p.find((h) => h.isDefault) ?? p[0] ?? null, P = !!(O && O.effortsKnown !== !1 && O.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: M ? /* @__PURE__ */ e.jsxs(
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: a.map((h) => {
          const S = h.agentId === j;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": S,
              className: `aio-chip-btn ${S ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${h.agentId}`,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => k(h.agentId),
              children: h.displayName
            },
            h.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "可用模型" : "MODELS" }),
        u ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : p.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: p.map((h) => {
          const S = h.modelId === O?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": S,
              className: `ovs-harness-menu-item ${S ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${h.modelId}`,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => r(
                h.modelId,
                h.defaultEffort ?? h.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  S ? "✓ " : "",
                  h.label
                ] }),
                h.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            h.modelId
          );
        }) }),
        P && O && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: O.efforts.map((h) => {
            const S = (x ?? O.defaultEffort) === h;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${S ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${h}`,
                onMouseDown: (C) => C.preventDefault(),
                onClick: () => E(h),
                children: ya[h]
              },
              h
            );
          }) })
        ] }),
        g && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function es({
  open: s,
  locale: t,
  onPickAttachment: n,
  onTriggerMention: c,
  onTriggerSlash: u,
  onTriggerSkills: a
}) {
  return s ? /* @__PURE__ */ e.jsxs(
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
            onMouseDown: (p) => p.preventDefault(),
            onClick: n,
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
            onMouseDown: (p) => p.preventDefault(),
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
            onMouseDown: (p) => p.preventDefault(),
            onClick: u,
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
            onMouseDown: (p) => p.preventDefault(),
            onClick: a,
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
function ts({
  open: s,
  locale: t,
  members: n,
  defaultResponderBotId: c,
  mentionOnly: u,
  onSelectResponder: a,
  onSelectMentionOnly: p
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-replies-popover",
      "data-testid": "composer-replies-popover",
      role: "listbox",
      "aria-label": t === "zh-CN" ? "选择默认回复成员" : "Default Responder",
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "默认接单成员" : "DEFAULT RESPONDER" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: n.map((j) => {
          const y = !u && j.botId === c;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": y,
              className: `ovs-harness-menu-item ${y ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${j.botId}`,
              onMouseDown: (x) => x.preventDefault(),
              onClick: () => a(j.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  y ? "✓ " : "",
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
            "aria-selected": u,
            className: `ovs-harness-menu-item ${u ? "ovs-menu-item-selected" : ""}`,
            "data-testid": "replies-mention-only-btn",
            onMouseDown: (j) => j.preventDefault(),
            onClick: p,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                u ? "✓ " : "",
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
function as({
  open: s,
  locale: t,
  memberName: n,
  environments: c,
  activeEnvironmentId: u,
  sessions: a,
  activeSessionId: p,
  loading: j = !1,
  onClose: y,
  onSelectEnvironment: x,
  onSelectSession: g,
  onCreateNewSession: k,
  onRenameSession: r
}) {
  const [E, M] = l.useState(null), [O, P] = l.useState("");
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-session-popover",
      "data-testid": "member-session-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "对话会话切换与主机环境" : "Sessions & Host",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-popover-head", children: [
          /* @__PURE__ */ e.jsxs("strong", { children: [
            n,
            " · 对话与运行环境"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-popover-head-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "session-new-chat-btn",
                onMouseDown: (h) => h.preventDefault(),
                onClick: k,
                children: "+ 新建对话"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "aria-label": "关闭",
                onMouseDown: (h) => h.preventDefault(),
                onClick: y,
                children: "×"
              }
            )
          ] })
        ] }),
        c.length > 0 && x && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: c.map((h) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${h.id === u ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${h.id}`,
              disabled: !h.reachable,
              onMouseDown: (S) => S.preventDefault(),
              onClick: () => x(h.id),
              children: [
                "🖥 ",
                h.label
              ]
            },
            h.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        j ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : a.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: a.map((h) => {
          const S = h.sessionId === p, C = h.isGroupReadonlyProxy || h.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${S ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${h.sessionId}`,
              children: E === h.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${h.sessionId}`,
                    value: O,
                    onChange: (v) => P(v.target.value),
                    onKeyDown: (v) => {
                      if (v.key === "Enter") {
                        v.preventDefault();
                        const _ = O.trim();
                        _ && r(h.sessionId, _), M(null);
                      } else v.key === "Escape" && (v.preventDefault(), M(null));
                    },
                    autoFocus: !0
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": `session-rename-save-${h.sessionId}`,
                    onClick: () => {
                      const v = O.trim();
                      v && r(h.sessionId, v), M(null);
                    },
                    children: "保存"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: () => M(null),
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
                    disabled: C,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${h.sessionId}`,
                    onMouseDown: (v) => v.preventDefault(),
                    onClick: () => g(h.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        S ? "✓ " : "",
                        h.title
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-badges", children: [
                        h.isHome && /* @__PURE__ */ e.jsx("small", { children: "Home" }),
                        h.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "群只读" }),
                        h.modelId && /* @__PURE__ */ e.jsx("small", { children: h.modelId })
                      ] })
                    ]
                  }
                ),
                !C && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${h.sessionId}`,
                    "aria-label": `重命名 ${h.title}`,
                    onMouseDown: (v) => v.preventDefault(),
                    onClick: () => {
                      M(h.sessionId), P(h.title);
                    },
                    children: "重命名"
                  }
                )
              ] })
            },
            h.sessionId
          );
        }) })
      ]
    }
  ) : null;
}
function ss({
  generationCard: s,
  locale: t,
  open: n,
  connectedMemberCount: c = 0,
  project: u,
  activeClip: a,
  activeGraph: p,
  luts: j,
  onToggleOpen: y,
  onUpdateColorGrade: x,
  onUpdateLut3d: g,
  onUpdateAudioMix: k,
  onSnapCutsToBeats: r,
  onApplyMotionTemplate: E,
  onSetClipTransition: M,
  onApplyCommercialMotion: O,
  onClearCommercialMotion: P,
  onApplyMotion3D: h,
  onClearMotion3D: S,
  onApplyProgrammaticMotion: C,
  onClearProgrammaticMotion: v,
  manimProbe: _ = null,
  onApplyMathExplainer: T,
  onClearMathExplainer: B,
  onUpdateSubtitleCue: V
}) {
  const [A, te] = l.useState(
    Ct[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [G, D] = l.useState("in"), [$, oe] = l.useState("circleopen"), [W, ae] = l.useState(0.6), [X, q] = l.useState("kinetic_title"), [Y, z] = l.useState(
    it[0].defaultParams.title
  ), [re, K] = l.useState(
    it[0].defaultParams.subtitle
  ), [Q, b] = l.useState(320), [se, de] = l.useState("#38BDF8"), Z = jt[0], [f, F] = l.useState(Z.id), [le, xe] = l.useState(
    Z.defaultScene.headline
  ), [ue, be] = l.useState(
    Z.defaultScene.subtitle
  ), [ve, ge] = l.useState(
    Z.defaultScene.accentColor
  ), [J, ye] = l.useState(
    Z.defaultScene.cameraOrbitDeg
  ), [R, ne] = l.useState(
    Z.defaultPostprocessing
  ), I = Nt[0], [U, ce] = l.useState(I.id), [je, he] = l.useState(
    I.defaultParams.title
  ), [ke, Ue] = l.useState(
    I.defaultParams.subtitle
  ), [Fe, ze] = l.useState(I.defaultParams.bpm), [_e, Se] = l.useState(
    I.defaultParams.accentColor
  ), Ne = ht[0], [Ee, Me] = l.useState(Ne.id), [me, m] = l.useState(
    Ne.defaultScene.title
  ), [H, L] = l.useState(
    Ne.defaultScene.subtitle
  ), [ie, De] = l.useState(
    Ne.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [$e, we] = l.useState(
    Ne.defaultScene.accentColor
  ), Je = (i) => {
    Me(i);
    const N = bt(i);
    m(N.defaultScene.title), L(N.defaultScene.subtitle), De(
      N.defaultScene.equations[0] ?? N.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), we(N.defaultScene.accentColor);
  }, et = (i) => {
    F(i);
    const N = ft(i);
    xe(N.defaultScene.headline), be(N.defaultScene.subtitle), ge(N.defaultScene.accentColor), ye(N.defaultScene.cameraOrbitDeg), ne(N.defaultPostprocessing);
  }, tt = (i) => {
    ce(i);
    const N = da(i);
    he(N.defaultParams.title), Ue(N.defaultParams.subtitle), ze(N.defaultParams.bpm), Se(N.defaultParams.accentColor);
  }, at = (i) => {
    q(i);
    const N = ra(i);
    z(N.defaultParams.title), K(N.defaultParams.subtitle), b(N.defaultParams.kpiValue), de(N.defaultParams.accentColor);
  }, Te = p?.nodes.find((i) => i.kind === "color_grade"), Ce = p?.nodes.find((i) => i.kind === "lut_3d"), pe = Te && Te.kind === "color_grade" ? Te.params : $t, st = ea(j), Le = u.audioMixSpec, Re = Le && Le.targetLufs <= -15 ? -16 : -14, Ve = Le?.ducking.enabled ?? !0, Be = Le?.ducking.attenuationDb ?? -8, Oe = u.tracks.find((i) => i.kind === "subtitle"), He = Oe?.clips[0] ?? null, Ae = He?.subtitleCues[0] ?? null, Pe = (i) => {
    !p || !Te || Te.kind !== "color_grade" || x(p.id, Te.id, {
      ...pe,
      ...i
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${n ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": n,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: y,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: n ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: t === "zh-CN" ? "Pro 检查器" : "Pro Inspector" })
            ]
          }
        ),
        n && /* @__PURE__ */ e.jsxs(
          "div",
          {
            id: "ovs-pro-inspector-body",
            className: "aio-pro-body",
            "data-testid": "pro-inspector-body",
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? c > 0 ? `已绑定 ${c} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : c > 0 ? `${c} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              s,
              a?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((i) => typeof a.metadata?.[i] == "string" ? /* @__PURE__ */ e.jsx("p", { children: a.metadata[i] }, i) : null)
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
                      onChange: (i) => Pe({ exposure: Number(i.target.value) })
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
                      onChange: (i) => Pe({ contrast: Number(i.target.value) })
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
                      onChange: (i) => Pe({ saturation: Number(i.target.value) })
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
                      onChange: (i) => Pe({ temperature: Number(i.target.value) })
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
                      onChange: (i) => {
                        const N = Number(i.target.value);
                        Pe({ lift: [N, N, N] });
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
                      onChange: (i) => {
                        const N = Number(i.target.value);
                        Pe({ gamma: [N, N, N] });
                      }
                    }
                  )
                ] }),
                Ce && Ce.kind === "lut_3d" && p && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Ce.params.lutId ?? "__none__",
                        onChange: (i) => g(
                          p.id,
                          Ce.id,
                          i.target.value === "__none__" ? null : i.target.value,
                          Ce.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          st.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.id, children: i.title }, i.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Ce.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Ce.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (i) => g(
                          p.id,
                          Ce.id,
                          Ce.params.lutId,
                          Number(i.target.value)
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
                      className: `btn btn-secondary btn-compact ${Re === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => k(-14, Ve, Be),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Re === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => k(-16, Ve, Be),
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
                      onChange: (i) => k(
                        Re,
                        i.target.checked,
                        Be
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Be,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: r,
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
                            className: `btn btn-secondary btn-compact ${G === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => D("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${G === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => D("out"),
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
                            value: $,
                            onChange: (i) => oe(
                              i.target.value
                            ),
                            children: Ft.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.presetId, children: t === "zh-CN" ? `${i.displayNameZh} (${i.presetId})` : i.displayNameEn }, i.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          W.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: W,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (i) => ae(Number(i.target.value))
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
                            disabled: !a,
                            onClick: () => {
                              a && M?.(a.id, G, {
                                id: `tr_${a.id}_${G}`,
                                presetId: $,
                                durationSec: W,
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
                            disabled: !a || !(G === "in" ? a.transitionIn : a.transitionOut),
                            onClick: () => {
                              a && M?.(a.id, G, null);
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
                          children: it.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${X === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${i.id}`,
                              onClick: () => at(i.id),
                              children: t === "zh-CN" ? i.nameZh : i.nameEn
                            },
                            i.id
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
                            value: Y,
                            onChange: (i) => z(i.target.value)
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
                            value: re,
                            onChange: (i) => K(i.target.value)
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
                              value: Q,
                              onChange: (i) => b(Math.max(0, Number(i.target.value) || 0))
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
                              value: se,
                              onChange: (i) => de(i.target.value)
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
                            disabled: !a,
                            onClick: () => {
                              a && O?.(a.id, X, {
                                title: Y.trim() || "ORCA VIDEO STUDIO",
                                subtitle: re,
                                kpiValue: Q,
                                accentColor: se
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
                            disabled: !a || !a.metadata?.commercialMotion,
                            onClick: () => {
                              a && P?.(a.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: jt.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${f === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${i.id}`,
                              onClick: () => et(i.id),
                              children: t === "zh-CN" ? i.title : i.titleEn
                            },
                            i.id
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
                                onChange: (i) => xe(i.target.value)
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
                                  onChange: (i) => be(i.target.value)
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
                                  value: ve,
                                  onChange: (i) => ge(i.target.value)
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
                                onChange: (i) => ye(Number(i.target.value))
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
                                  checked: R.bloom.enabled,
                                  onChange: (i) => ne((N) => ({
                                    ...N,
                                    bloom: { ...N.bloom, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                R.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            R.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: R.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (i) => ne((N) => ({
                                  ...N,
                                  bloom: { ...N.bloom, intensity: Number(i.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: R.glitch.enabled,
                                  onChange: (i) => ne((N) => ({
                                    ...N,
                                    glitch: { ...N.glitch, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(R.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            R.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: R.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (i) => ne((N) => ({
                                  ...N,
                                  glitch: { ...N.glitch, intensity: Number(i.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: R.noise.enabled,
                                  onChange: (i) => ne((N) => ({
                                    ...N,
                                    noise: { ...N.noise, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(R.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            R.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: R.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (i) => ne((N) => ({
                                  ...N,
                                  noise: { ...N.noise, opacity: Number(i.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: R.depthOfField.enabled,
                                  onChange: (i) => ne((N) => ({
                                    ...N,
                                    depthOfField: {
                                      ...N.depthOfField,
                                      enabled: i.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                R.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            R.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: R.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (i) => ne((N) => ({
                                  ...N,
                                  depthOfField: {
                                    ...N.depthOfField,
                                    bokehScale: Number(i.target.value)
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
                                  checked: R.vignette.enabled,
                                  onChange: (i) => ne((N) => ({
                                    ...N,
                                    vignette: { ...N.vignette, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(R.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            R.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: R.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (i) => ne((N) => ({
                                  ...N,
                                  vignette: { ...N.vignette, darkness: Number(i.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: R.godRays.enabled,
                                  onChange: (i) => ne((N) => ({
                                    ...N,
                                    godRays: { ...N.godRays, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                R.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            R.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: R.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (i) => ne((N) => ({
                                  ...N,
                                  godRays: { ...N.godRays, exposure: Number(i.target.value) }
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
                                disabled: !a,
                                onClick: () => {
                                  if (!a) return;
                                  const i = ft(f);
                                  h?.(a.id, {
                                    ...i.defaultScene,
                                    presetId: f,
                                    headline: le.trim() || "ORCA STUDIO 3D",
                                    subtitle: ue,
                                    accentColor: ve,
                                    cameraOrbitDeg: J,
                                    postprocessing: R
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
                                disabled: !a || !a.motion3D,
                                onClick: () => {
                                  a && S?.(a.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Nt.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${U === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${i.id}`,
                              onClick: () => tt(i.id),
                              children: t === "zh-CN" ? i.title : i.titleEn
                            },
                            i.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: je,
                                onChange: (i) => he(i.target.value)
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
                                  value: Fe,
                                  onChange: (i) => ze(Math.max(40, Math.min(240, Number(i.target.value) || 120)))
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
                                  onChange: (i) => Se(i.target.value)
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
                                disabled: !a,
                                onClick: () => {
                                  a && C?.(a.id, U, {
                                    title: je.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: ke,
                                    bpm: Fe,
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
                                disabled: !a || !a.metadata?.programmaticMotion,
                                onClick: () => {
                                  a && v?.(a.id);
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
                              className: `aio-manim-readiness-badge ${_?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": _?.healthy ? "true" : "false",
                              title: _?.healthy ? `Manim ${_.version ?? ""} (${_.binaryPath ?? "manim"})` : _?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: _?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ht.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ee === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${i.id}`,
                              onClick: () => Je(i.id),
                              children: t === "zh-CN" ? i.title : i.titleEn
                            },
                            i.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "主标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-math-explainer-title",
                                value: me,
                                onChange: (i) => m(i.target.value)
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
                                  value: ie,
                                  onChange: (i) => De(i.target.value)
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
                                  value: $e,
                                  onChange: (i) => we(i.target.value)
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
                                disabled: !a,
                                onClick: () => {
                                  if (!a) return;
                                  const i = bt(Ee), N = ie.trim(), Ze = N ? [N, ...i.defaultScene.equations.slice(1)] : [...i.defaultScene.equations];
                                  T?.(a.id, {
                                    ...i.defaultScene,
                                    templateId: Ee,
                                    title: me.trim() || i.defaultScene.title,
                                    subtitle: H,
                                    equations: Ze,
                                    accentColor: $e,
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
                                disabled: !a || !a.mathExplainer,
                                onClick: () => {
                                  a && B?.(a.id);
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
                          value: A,
                          onChange: (i) => te(i.target.value),
                          children: Ct.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.id, children: i.name }, i.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !a,
                          onClick: () => {
                            a && E(a.id, A);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    Oe && He && Ae && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Ae.text,
                          onChange: (i) => V(Oe.id, He.id, {
                            ...Ae,
                            text: i.target.value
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
const Ca = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function ns({
  open: s,
  locale: t,
  projectName: n,
  orcaHostProbe: c,
  orcaConnection: u,
  orcaGroupTitle: a,
  discoveredBots: p,
  boundProjectPath: j,
  probing: y,
  onClose: x,
  onRecheckHost: g,
  onOpenOrcaApp: k,
  onImportTeam: r,
  onBindAndWatchProject: E,
  onCopyText: M
}) {
  const [O, P] = l.useState(null), [h, S] = l.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!s) return null;
  const C = c?.status ?? "not_installed", v = c?.installPluginCommand ?? zt, _ = j ?? u?.boundProjectPath ?? null, T = u?.liveSyncPhase ?? (_ ? "watching" : "unbound"), B = p.filter((D) => D.origin === "orca_real_bot"), V = B.filter((D) => D.signals.explicitProjectBinding || D.linkState === "linked_ready"), A = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void k().then(P),
      children: "在 Orca 中打开"
    }
  ), te = async () => {
    const D = await M(v);
    P(
      D ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${v}`
    );
  }, G = async () => {
    let D = _;
    if (D || (D = await E()), !D) return;
    const $ = D, oe = Lt({
      projectFilePath: $,
      projectName: n,
      userIntentZh: h.trim() || "请四位 Bot 协同优化当前视频工程"
    }), W = await M(oe);
    P(
      W ? `已复制多 Bot 协作指令（已嵌入工程路径：${$}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": C,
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
              onClick: x,
              children: "×"
            }
          )
        ] }),
        C === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: v }),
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
              disabled: y,
              onClick: g,
              children: y ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        C === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            A,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: y,
                onClick: g,
                children: y ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        C === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: v }),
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
              disabled: y,
              onClick: g,
              children: y ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        C === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: V.length > 0 ? Ca[T] ?? T : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${B.length} 位本机/远端真实 Bot` }),
          a?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: t === "zh-CN" ? `已绑定 Orca 协作群「${a}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${a}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          V.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: V.map((D) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: D.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: D.isRemoteHost ? `远端 · ${D.hostLabel ?? D.server?.name ?? D.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: D.paused ? "暂停" : D.linkState === "linked_ready" && c?.runtimeReachable ? "在线" : "待命" })
          ] }, D.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: _ ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: h,
                onChange: (D) => S(D.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            A,
            V.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: r, children: "导入 Orca 团队" }),
            !_ && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  E().then((D) => {
                    D && P(`已绑定并开启 Live Sync：${D}`);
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
                onClick: () => void G(),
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
const ka = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, _t = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Sa(s, t) {
  const n = s instanceof Error ? s.message : typeof s == "string" ? s : s != null ? String(s) : "", c = `${t ?? ""} ${n}`.replace(/`/g, "").trim(), u = c.toUpperCase(), a = c.toLowerCase();
  if (u.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (u.includes("UNTRUSTED_REPO_PATH") || u.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (u.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (u.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (u.includes("AUTH_REQUIRED") || a.includes("not logged into any github hosts") || a.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (u.includes("REMOTE_CONFLICT") || a.includes("non-fast-forward") || a.includes("fetch first") || a.includes("updates were rejected") || a.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (u.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (u.includes("INVALID_BRANCH_NAME"))
    return a.includes("directly from") || a.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (u.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (u.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (u.includes("ETIMEDOUT") || u.includes("ECONNREFUSED") || a.includes("timed out") || a.includes("timeout") || a.includes("could not resolve host") || a.includes("failed to connect") || a.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (u.includes("GH_COMMAND_FAILED") || u.includes("GIT_COMMAND_FAILED"))
    return a.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const p = n.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !p || _t.test(p) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : p;
}
function Ke(s, t) {
  const n = t.repoSlug.trim(), c = t.commitMessage.trim(), u = t.branchName.trim();
  switch (s) {
    case "init_backup":
      return {
        ...c ? { commitMessage: c } : {},
        ...n ? { repoFullName: n } : {}
      };
    case "connect_repo":
      return {
        ...n ? { repoFullName: n } : {},
        ...c ? { commitMessage: c } : {}
      };
    case "commit_version":
      return {
        ...c ? { commitMessage: c } : {}
      };
    case "create_variant_branch":
      return {
        branchName: u || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: c || "剪辑方案评审 PR"
      };
  }
}
function is({
  open: s,
  locale: t,
  githubBinding: n,
  boundProjectPath: c,
  busy: u,
  statusMessage: a,
  onClose: p,
  onBindProject: j,
  onRunAction: y
}) {
  const [x, g] = l.useState(n?.repoFullName ?? ""), [k, r] = l.useState("variant/warm-cut"), [E, M] = l.useState("保存当前剪辑版本"), O = l.useRef(n?.repoFullName);
  if (l.useEffect(() => {
    const _ = n?.repoFullName;
    _ && _ !== O.current && (O.current = _, g((T) => T.trim().length === 0 ? _ : T));
  }, [n?.repoFullName]), !s) return null;
  const P = n?.status ?? "not_connected", h = n?.pendingChangeSummary ?? [], S = {
    repoSlug: x,
    commitMessage: E,
    branchName: k
  }, C = n?.repoFullName ? `ovs-offline://github.com/${n.repoFullName}` : null, v = a ? _t.test(a) ? Sa(a) : a.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": P,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: ka[P] ?? P })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: p,
              children: "×"
            }
          )
        ] }),
        P === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "需要本机 GitHub CLI 认证" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: n?.authGuidanceText ? n.authGuidanceText.replace(/`/g, "") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
                j && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: u,
                    onClick: () => void j(),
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
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: n?.repoFullName ?? "未关联" })
          ] }),
          C && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: C })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: n?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              h.length,
              " 项"
            ] })
          ] }),
          n?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: n.lastCommitSha.slice(0, 10) })
          ] }),
          n?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-pr-url", children: n.openPrUrl })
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
                value: x,
                onChange: (_) => g(_.target.value)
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
                onChange: (_) => M(_.target.value)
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
                value: k,
                onChange: (_) => r(_.target.value)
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
              onClick: () => y(
                "init_backup",
                Ke("init_backup", S)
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
              onClick: () => y(
                "connect_repo",
                Ke("connect_repo", S)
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
              onClick: () => y(
                "commit_version",
                Ke("commit_version", S)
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
              onClick: () => y(
                "create_variant_branch",
                Ke("create_variant_branch", S)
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
              onClick: () => y(
                "open_review_pr",
                Ke("open_review_pr", S)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        v && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: v
          }
        )
      ]
    }
  );
}
function os({
  open: s,
  locale: t,
  revision: n,
  invariantsValid: c,
  boundProjectPath: u,
  diagnostics: a,
  statusNote: p,
  onClose: j,
  onOpenProjectFile: y,
  onNewProject: x,
  onSaveProjectFile: g,
  onSaveProjectFileAs: k,
  onOpenModelSettings: r
}) {
  return s ? /* @__PURE__ */ e.jsxs(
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
              onClick: j,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          x && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: x,
              children: "新建工程"
            }
          ),
          y && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: y,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          g && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: g,
              children: "保存工程"
            }
          ),
          k && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: k,
              children: "另存为"
            }
          ),
          r && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                j(), r();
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
              n
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: c ? "正常" : "需要修复" })
          ] }),
          a && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: a.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: a.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                a.platform,
                " / ",
                a.arch
              ] })
            ] })
          ] })
        ] }),
        p && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: p })
      ]
    }
  ) : null;
}
const wa = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], lt = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function ls({
  project: s,
  open: t,
  initialFormat: n = "otio",
  manifests: c = s.exportManifests,
  outputDir: u = ".work/renders",
  overlayAssets: a,
  captureOverlayAssets: p,
  provider: j,
  onClose: y,
  onPlanExport: x,
  hostAdapter: g
}) {
  const [k, r] = l.useState(n), [E, M] = l.useState(!0), [O, P] = l.useState(!0), [h, S] = l.useState(
    "relative"
  ), [C, v] = l.useState("h264_videotoolbox"), [_, T] = l.useState(!1), [B, V] = l.useState("mp4"), [A, te] = l.useState(null), [G, D] = l.useState(!1), [$, oe] = l.useState(!1), [W, ae] = l.useState(""), [X, q] = l.useState(), Y = l.useRef(), z = k === "local-render", re = !!g?.runLocalFfmpegExport, K = z ? g?.runLocalFfmpegExport : void 0, Q = ta(s, t && K ? g?.resolveMediaPlaybackUrl : void 0), [b, se] = l.useState(), de = b === s.revision;
  l.useEffect(() => {
    se(void 0), q(void 0);
  }, [t, s.id, z]);
  const Z = Q.pending || Q.empty || !!Q.missing.length && !de, f = C === "prores_ks" ? "mov" : B, F = l.useMemo(() => ({
    videoCodec: C,
    container: f,
    audioCodec: C === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${s.revision}.${f}`
  }), [f, s.revision, C]), le = C === "prores_ks" && _, xe = l.useMemo(
    () => aa(s, k, {
      otio: { includeTakeCandidates: E },
      fcpxml: { includeSubtitles: O, mediaPathMode: h },
      localRender: F,
      alphaMode: le ? "straight" : "none",
      outputDir: u,
      overlayAssets: a,
      // Only the main process can supply authorized media and temporary stills.
      provider: K ? null : j
    }),
    [
      s,
      k,
      K,
      E,
      O,
      h,
      F,
      le,
      u,
      a,
      j
    ]
  ), [ue, be] = l.useState(
    null
  ), [ve, ge] = l.useState(!1);
  l.useEffect(() => {
    if (!t || K || k !== "local-render" || !p || a) {
      be(null), ge(!1);
      return;
    }
    let I = !1;
    const U = typeof AbortController < "u" ? new AbortController() : null;
    return be(null), ge(!0), sa(s, k, {
      otio: { includeTakeCandidates: E },
      fcpxml: { includeSubtitles: O, mediaPathMode: h },
      localRender: F,
      alphaMode: le ? "straight" : "none",
      outputDir: u,
      captureOverlayAssets: p,
      ...U ? { signal: U.signal } : {},
      provider: j
    }).then((ce) => {
      I || U?.signal.aborted || be(ce);
    }).catch(() => {
      I || U?.signal.aborted || be(null);
    }).finally(() => {
      I || U?.signal.aborted || ge(!1);
    }), () => {
      I = !0, U?.abort();
    };
  }, [
    t,
    s,
    k,
    E,
    O,
    h,
    F,
    K,
    le,
    u,
    a,
    p,
    j
  ]);
  const J = ue ?? xe;
  l.useEffect(() => g?.onLocalFfmpegExportProgress?.(({ jobId: I, percent: U }) => {
    Y.current?.id === I && Number.isFinite(U) && te((ce) => ce === null ? null : Math.max(ce, Math.min(U, 100)));
  }), [g]);
  const ye = async () => {
    if (!(!x || $)) {
      oe(!0), ae("");
      try {
        z ? (await x(k, {
          localRender: F,
          alphaMode: le ? "straight" : "none",
          outputDir: u,
          overlayAssets: a
        }), ae("已生成离线导出方案。")) : await x(k);
      } catch {
        ae("无法保存导出方案，请重试。");
      } finally {
        oe(!1);
      }
    }
  }, R = () => {
    Y.current && (D(!0), Y.current.abort.abort(), g?.cancelLocalFfmpegExport?.(Y.current.id).catch(() => {
    }));
  }, ne = async () => {
    if (!K || Y.current || Z) return;
    const I = crypto.randomUUID(), U = new AbortController();
    Y.current = { id: I, abort: U }, te(0), q(void 0);
    try {
      const ce = {
        ...F,
        container: f,
        videoCodec: C,
        outputFileName: F.outputFileName,
        audioCodec: F.audioCodec,
        width: s.settings.width,
        height: s.settings.height,
        fps: s.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, je = a ?? await p?.(s, ce, { outputDir: u, signal: U.signal });
      U.signal.throwIfAborted(), q(await K({
        jobId: I,
        project: s,
        spec: ce,
        overlayAssets: je,
        includeSubtitles: O,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: de && !!Q.missing.length,
        alphaMode: le ? "straight" : "none"
      }));
    } catch (ce) {
      q(U.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: ce instanceof Error ? ce.message : "导出失败。" });
    } finally {
      Y.current = void 0, te(null), D(!1);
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
                      c.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    ve && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${K && Z ? "" : J.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: K && Z ? Q.pending ? "检查素材" : "待绑定素材" : J.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    y && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: y,
                        disabled: A !== null,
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
                children: na.map((I) => {
                  const U = I.format === k;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": U,
                      className: `btn ${U ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        r(I.format), ae("");
                      },
                      disabled: A !== null || $,
                      children: I.format === "local-render" ? "MP4 / MOV" : I.label
                    },
                    I.format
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
                  k === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: E,
                        onChange: (I) => M(I.target.checked)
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
                          disabled: A !== null,
                          onChange: (I) => P(I.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    Q.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !Q.pending && !!Q.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        Q.missing.map((I) => I.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: de,
                            disabled: A !== null,
                            onChange: (I) => se(I.target.checked ? s.revision : void 0)
                          }
                        ),
                        " ",
                        Q.draftLabel
                      ] })
                    ] })
                  ] }),
                  k === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: O,
                          onChange: (I) => P(I.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: lt,
                          value: h,
                          onChange: (I) => S(
                            I.target.value === "absolute" ? "absolute" : "relative"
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
                  z && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: lt,
                          value: f,
                          disabled: C === "prores_ks" || A !== null,
                          onChange: (I) => V(I.target.value === "mov" ? "mov" : "mp4"),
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
                          style: lt,
                          value: C,
                          disabled: A !== null,
                          onChange: (I) => v(
                            I.target.value
                          ),
                          children: wa.map((I) => /* @__PURE__ */ e.jsx("option", { value: I.value, children: I.label }, I.value))
                        }
                      )
                    ] }),
                    C === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: _,
                          disabled: A !== null,
                          onChange: (I) => T(I.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !z && J.metrics.map((I) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                I.label,
                ": ",
                I.value
              ] }, I.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                J.fileName
              ] })
            ] }),
            (z ? !re : J.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: z ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : J.warnings.map((I, U) => /* @__PURE__ */ e.jsx("div", { children: I }, U))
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
                children: z ? "导出参数无效，请检查项目和所选格式。" : J.validationIssues.map((I, U) => /* @__PURE__ */ e.jsx("div", { children: I }, U))
              }
            ),
            !z && /* @__PURE__ */ e.jsx(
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
            K && A !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: A, max: 100 }),
              " ",
              A,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: G, onClick: R, children: G ? "正在取消…" : "取消导出" })
            ] }),
            K && X && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: X.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: X.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (X.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                X.durationSeconds.toFixed(2),
                " 秒 · ",
                X.width,
                " × ",
                X.height
              ] }),
              g?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                g?.revealExportedFile?.(X.outputPath).catch((I) => {
                  q({ ok: !1, code: "REVEAL_FAILED", message: I instanceof Error ? I.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : X.message }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: W ? /* @__PURE__ */ e.jsx("span", { role: "status", children: W }) : z ? re ? "桌面端视频导出" : "离线导出方案" : `${J.title} (${J.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: K ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: Z || !J.validationValid || A !== null,
                      onClick: () => void ne(),
                      children: [
                        "导出 ",
                        f.toUpperCase()
                      ]
                    }
                  ) : x && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !J.validationValid || $ || ve,
                      onClick: () => void ye(),
                      children: z ? "生成离线导出方案" : `生成 ${k.toUpperCase()} 导出方案`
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
const ct = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, kt = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Et(s, t) {
  const n = t && Object.hasOwn(kt, t) ? kt[t] : void 0;
  return s === void 0 || s > 100 || !n ? "报价未知" : `$${s}/${n}`;
}
const Ia = [void 0, "video", "image", "audio", "3d"], Xe = { limit: 5, includePricing: !0 }, _a = Object.entries(Rt).map(([s, t]) => `$${t.toFixed(2)}/s ${s}`).join(" · ");
function Mt({ endpointId: s }) {
  const t = mt(s);
  return t ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: _a }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      t !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Bt,
        "s 长镜头"
      ] }),
      (t === "reference-to-video" || t === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Ea(s, t) {
  const n = t.endpointId;
  if (s.enabledModelIds.includes(n))
    return {
      enabledModelIds: s.enabledModelIds.filter((a) => a !== n),
      customFalEndpoints: s.customFalEndpoints.filter((a) => a.modelId !== n)
    };
  const c = wt.some((a) => a.modelId === n) || s.customFalEndpoints.some((a) => a.modelId === n), u = {
    modelId: n,
    displayName: t.displayName,
    modality: t.modality,
    category: t.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: t.category === "image-to-video",
    ...t.unitPriceUsd !== void 0 ? { unitPriceUsd: t.unitPriceUsd } : {},
    pricingUnit: t.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Ut(t.unitPriceUsd, t.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: t.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...s.enabledModelIds, n],
    customFalEndpoints: c ? s.customFalEndpoints : [...s.customFalEndpoints, u]
  };
}
function Ma({ search: s, modelPool: t, updateModelPool: n }) {
  const [c, u] = l.useState(""), [a, p] = l.useState(Xe), [j, y] = l.useState(() => ({
    result: nt(Xe),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: x } = j, [g, k] = l.useState(!1);
  return l.useEffect(() => {
    let r = !0;
    const E = s ?? nt;
    return k(!0), Promise.resolve().then(() => E(a)).catch(() => nt(a)).then((M) => {
      r && (y((O) => {
        const P = !!a.cursor && O.result.source === M.source, h = new Set(P ? O.visitedCursors : []);
        a.cursor && h.add(a.cursor);
        const S = new Map(P ? O.result.models.map((v) => [v.endpointId, v]) : []);
        for (const v of M.models.slice(0, a.limit ?? 10)) S.set(v.endpointId, v);
        const C = M.hasMore && M.nextCursor && !h.has(M.nextCursor) ? M.nextCursor : null;
        return {
          result: { ...M, models: [...S.values()], nextCursor: C, hasMore: C !== null },
          visitedCursors: h
        };
      }), k(!1));
    }), () => {
      r = !1;
    };
  }, [a, s]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (r) => {
      r.preventDefault(), p({ ...Xe, q: c.trim(), modality: a.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Ia.map((r) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${a.modality === r ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": a.modality === r,
          onClick: () => p({ ...Xe, q: c.trim(), modality: r }),
          children: r ? ct[r] : "全部"
        },
        r ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: c,
          onChange: (r) => u(r.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: g ? "正在搜索…" : x.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      x.models.map((r) => {
        const E = t.enabledModelIds.includes(r.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${r.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: r.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: r.endpointId, children: r.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: ct[r.modality] }),
            r.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: r.licenseType }),
            !mt(r.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Et(r.unitPriceUsd, r.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Mt, { endpointId: r.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => n(Ea(t, r)),
              children: E ? "移出" : "加入并启用"
            }
          )
        ] }) }, r.endpointId);
      }),
      !g && x.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    x.hasMore && x.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: g,
        onClick: () => p({ ...a, cursor: x.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function Ta(s) {
  return s.ready ? "已就绪" : s.skillInstalled ? "仅 Skill 已装" : s.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Oa({ probe: s, copyText: t }) {
  const [n, c] = l.useState(0), [u, a] = l.useState(), [p, j] = l.useState();
  l.useEffect(() => {
    if (!s) return;
    let x = !0;
    return a(void 0), Promise.resolve().then(() => s()).then(
      (g) => {
        x && a(g.engines);
      },
      () => {
        x && a(null);
      }
    ), () => {
      x = !1;
    };
  }, [s, n]), l.useEffect(() => {
    if (!p) return;
    const x = setTimeout(() => j(void 0), 2e3);
    return () => clearTimeout(x);
  }, [p]);
  const y = async (x) => {
    let g = !1;
    try {
      t ? g = await t(x) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(x), g = !0);
    } catch {
    }
    j({ copied: g });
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
          disabled: u === void 0,
          onClick: () => c((x) => x + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !s && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    s && u === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    Vt.map((x) => {
      const g = s ? u?.find(({ engineId: k }) => k === x.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: x.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          s && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${g?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: g ? Ta(g) : u === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: x.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: x.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${x.engineId}`,
              "aria-label": `复制 ${x.displayName} 安装命令`,
              onClick: () => void y(x.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, x.engineId);
    }),
    !u?.some(({ ready: x }) => x) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Ht }),
    p && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${p.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: p.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const Aa = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], rt = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, dt = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function Pa(s) {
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
function rs({
  open: s,
  locale: t,
  modelPoolConfig: n = Zt,
  budgetGuard: c = Gt,
  costLedger: u = [],
  cycleSpentUsd: a,
  currentRunSpentUsd: p = 0,
  initialVaultRecords: j,
  initialEncryptionAvailable: y = !1,
  onClose: x,
  onUpdateModelPool: g,
  onUpdateBudgetGuard: k,
  onListVaultSecrets: r,
  onSearchFalModels: E,
  onProbeExternalCodeVideoEngines: M,
  onCopyText: O,
  onUpsertVaultSecret: P,
  onDeleteVaultSecret: h,
  onVerifyVaultSecret: S,
  onOpenOrcaDiagnostics: C
}) {
  const [v, _] = l.useState("fal"), [T, B] = l.useState(j ?? []), [V, A] = l.useState(
    y
  ), [te, G] = l.useState(""), [D, $] = l.useState(!1), [oe, W] = l.useState(null), ae = !!(r && P), X = ae && V, [q, Y] = l.useState(!1), [z, re] = l.useState(""), [K, Q] = l.useState(""), [b, se] = l.useState(
    "video"
  ), [de, Z] = l.useState("0.28"), [f, F] = l.useState(
    null
  ), [le, xe] = l.useState(
    c.runCostCapUsd.toFixed(2)
  ), [ue, be] = l.useState(
    c.projectCostCapUsd.toFixed(2)
  ), [ve, ge] = l.useState(
    c.cycleCostCapUsd.toFixed(2)
  ), [J, ye] = l.useState(
    c.cyclePeriod
  ), [R, ne] = l.useState(null);
  l.useEffect(() => {
    xe(c.runCostCapUsd.toFixed(2)), be(c.projectCostCapUsd.toFixed(2)), ge(c.cycleCostCapUsd.toFixed(2)), ye(c.cyclePeriod);
  }, [
    c.runCostCapUsd,
    c.projectCostCapUsd,
    c.cycleCostCapUsd,
    c.cyclePeriod
  ]), l.useEffect(() => {
    if (!s || !r) return;
    let m = !0;
    return r().then((H) => {
      m && (A(H.encryptionAvailable), B(H.records));
    }).catch(() => {
    }), () => {
      m = !1;
    };
  }, [s, r]);
  const I = l.useMemo(
    () => Kt(
      n.customFalEndpoints,
      wt
    ),
    [n.customFalEndpoints]
  ), U = l.useMemo(
    () => qt(u),
    [u]
  ), ce = Math.max(a ?? 0, U), je = l.useMemo(
    () => Wt({
      budgetGuard: c,
      runSpentUsd: p,
      projectSpentUsd: U,
      cycleSpentUsd: ce
    }),
    [c, p, U, ce]
  );
  if (!s) return null;
  const he = T.find((m) => m.providerId === v) ?? null, ke = async () => {
    if (!r) return;
    const m = await r();
    A(m.encryptionAvailable), B(m.records);
  }, Ue = async () => {
    if (!X || !P) return;
    const m = te.trim();
    if (!m) {
      W("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    $(!0), W(null);
    try {
      const H = await P({
        providerId: v,
        rawApiKey: m
      });
      G(""), W(H.messageZh), H.ok && H.record ? B((L) => [
        ...L.filter((ie) => ie.providerId !== H.record.providerId),
        H.record
      ]) : await ke();
    } finally {
      $(!1);
    }
  }, Fe = async () => {
    if (!S) {
      W("当前预览环境未连接连通性测试通道。");
      return;
    }
    $(!0), W(null);
    try {
      const m = await S(v);
      W(m.messageZh), m.record ? B((H) => [
        ...H.filter((L) => L.providerId !== m.record.providerId),
        m.record
      ]) : await ke();
    } finally {
      $(!1);
    }
  }, ze = async () => {
    if (h) {
      $(!0), W(null);
      try {
        await h(v), B(
          (m) => m.filter((H) => H.providerId !== v)
        ), G(""), W(`已清除 ${v} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        $(!1);
      }
    }
  }, _e = (m) => {
    const L = n.enabledModelIds.includes(m) ? n.enabledModelIds.filter((ie) => ie !== m) : [...n.enabledModelIds, m];
    g({ enabledModelIds: L });
  }, Se = () => {
    F(null);
    const m = z.trim().toLowerCase();
    if (!Yt(m)) {
      F(
        `端点 ID 格式需为 ${dt}。`
      );
      return;
    }
    const H = Number(de);
    if (!Number.isFinite(H) || H < 0 || H > 100) {
      F("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const L = Xt.parse({
      modelId: m,
      displayName: K.trim() || `自定义 · ${m}`,
      modality: b,
      isCustomEndpoint: !0,
      supportsImageToVideo: b === "video",
      estimatedUnitCostUsd: H,
      typicalLatencySec: b === "video" ? 30 : 6,
      strengthTags: b === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), ie = [
      ...n.customFalEndpoints.filter(
        ($e) => $e.modelId !== L.modelId
      ),
      L
    ], De = n.enabledModelIds.includes(L.modelId) ? n.enabledModelIds : [...n.enabledModelIds, L.modelId];
    g({
      customFalEndpoints: ie,
      enabledModelIds: De
    }), re(""), Q(""), Y(!1);
  }, Ne = (m) => {
    g(m === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : m === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ee = () => {
    const m = Number(le), H = Number(ue), L = Number(ve), ie = Qt.safeParse({
      ...c,
      runCostCapUsd: m,
      projectCostCapUsd: H,
      cycleCostCapUsd: L,
      cyclePeriod: J,
      autoFallbackToAskOnCap: !0
    });
    if (!ie.success) {
      ne({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    k(ie.data), ne({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${ie.data.runCostCapUsd.toFixed(2)} / 工程 $${ie.data.projectCostCapUsd.toFixed(2)} / ${rt[ie.data.cyclePeriod]} $${ie.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Me = n.defaultDispatchMode === "single" ? "single" : n.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", me = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: je.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: je.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${rt[je.cyclePeriod]}）`,
      usage: je.cycle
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
              onClick: x,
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
                      className: `ovs-vault-hw-badge ${X ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: ae ? V ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                ae && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Aa.map((m) => {
                    const H = T.find((L) => L.providerId === m.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": v === m.id,
                        "data-testid": `vault-provider-tab-${m.id}`,
                        className: `ovs-provider-tab ${v === m.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          _(m.id), G(""), W(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: m.labelZh }),
                          H && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      m.id
                    );
                  }) }),
                  he ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${he.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: he.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: he.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const m = Pa(
                            he.verifyStatus
                          );
                          return /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `ovs-verify-pill ovs-verify-${m.tone}`,
                              "data-testid": "vault-verify-status",
                              children: m.text
                            }
                          );
                        })()
                      ]
                    }
                  ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                    "当前未配置 ",
                    v,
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
                        placeholder: v === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${v} API Key（硬件加密，永不写入工程文件）`,
                        value: te,
                        disabled: !X || D,
                        onChange: (m) => G(m.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !X || D,
                        onClick: () => void Ue(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !S || D,
                        onClick: () => void Fe(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !h || D || !he,
                        onClick: () => void ze(),
                        children: "清除"
                      }
                    )
                  ] }),
                  oe && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: oe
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
                        checked: n.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (m) => g({
                          preferMotionGraphicForGraphics: m.target.checked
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
                      ].map((m) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${m.id}`,
                          className: `ovs-mode-pill ${Me === m.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ne(m.id),
                          children: m.label
                        },
                        m.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: I.map((m) => {
                  const H = mt(m.modelId), L = n.enabledModelIds.includes(
                    m.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${L ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${m.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: L,
                            onChange: () => _e(m.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: m.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              ct[m.modality],
                              m.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: m.modelId,
                                children: m.modelId
                              }
                            ),
                            !H && /* @__PURE__ */ e.jsxs("span", { children: [
                              Et(
                                m.unitPriceUsd ?? m.estimatedUnitCostUsd ?? void 0,
                                m.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              m.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(Mt, { endpointId: m.modelId })
                        ] })
                      ]
                    },
                    m.modelId
                  );
                }) }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-custom-endpoint-bar", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "toggle-custom-endpoint-btn",
                      "aria-label": `添加自定义模型：${dt}`,
                      onClick: () => {
                        Y((m) => !m), F(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "已勾选 ",
                    n.enabledModelIds.length,
                    " 个云端模型（Agent 严禁越权调用未勾选模型）"
                  ] })
                ] }),
                q && /* @__PURE__ */ e.jsxs(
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
                          placeholder: dt,
                          value: z,
                          onChange: (m) => re(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: K,
                          onChange: (m) => Q(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: b,
                          onChange: (m) => se(m.target.value),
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
                          value: de,
                          onChange: (m) => Z(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Se,
                          children: "确认添加"
                        }
                      ),
                      f && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: f })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Ma,
            {
              search: E,
              modelPool: n,
              updateModelPool: g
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
                      children: ["daily", "weekly", "monthly"].map((m) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${m}`,
                          className: `ovs-mode-pill ${J === m ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => ye(m),
                          children: rt[m]
                        },
                        m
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
                        value: le,
                        onChange: (m) => xe(m.target.value)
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
                        value: ue,
                        onChange: (m) => be(m.target.value)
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
                        value: ve,
                        onChange: (m) => ge(m.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Ee,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                R && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: R.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: R.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: me.map(({ key: m, labelZh: H, usage: L }) => {
                  const ie = Math.min(100, Math.round(L.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${m}`,
                      "data-tone": L.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: H }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            L.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            L.capUsd.toFixed(2),
                            " · 剩余 $",
                            L.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${L.tone}`,
                            style: { width: `${ie}%` }
                          }
                        ) })
                      ]
                    },
                    m
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(Oa, { probe: M, copyText: O }),
          C && /* @__PURE__ */ e.jsxs(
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
                    onClick: C,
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
function ds({
  open: s,
  locale: t,
  discoveredBots: n,
  defaultResponderBotId: c,
  probeDurationMs: u,
  refreshing: a = !1,
  statusMessage: p = null,
  statusTone: j = "info",
  handoffPromptText: y = null,
  autoExpandPrompt: x = !1,
  onClose: g,
  onRefresh: k,
  onAuthorizeBot: r,
  onSetDefaultLead: E,
  onProposeNewBot: M,
  onCopyPrompt: O,
  onOpenRoleSoulEditor: P
}) {
  const [h, S] = l.useState(!1), [C, v] = l.useState(!1), [_, T] = l.useState(x), [B, V] = l.useState(x);
  x && !B ? (V(!0), T(!0)) : !x && B && V(!1);
  const [A, te] = l.useState("idle"), [G, D] = l.useState("VideoDirectorBot"), [$, oe] = l.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (l.useEffect(() => {
    te("idle");
  }, [y]), !s) return null;
  const W = Array.isArray(n) ? n : [], ae = W.filter((b) => b.origin === "orca_real_bot"), X = ae.filter(
    (b) => b.linkState === "linked_ready" || b.linkState === "needs_mcp_setup"
  ), q = ae.filter(
    (b) => b.linkState === "capable_unbound"
  ), Y = ae.filter(
    (b) => b.linkState === "unrelated_hidden"
  ), z = W.filter(
    (b) => b.origin === "builtin_local_perspective"
  ), re = (b) => {
    b.preventDefault();
    const se = G.trim(), de = $.trim();
    !se || !de || (te("idle"), M(se, de));
  }, K = async () => {
    if (!y || !O) return;
    let b = !1;
    try {
      b = !!await O(y);
    } catch {
      b = !1;
    }
    b ? te("copied") : (te("failed"), T(!0));
  }, Q = (b) => {
    const se = b.hostLabel ?? (b.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${b.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${b.botId}`,
        children: se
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
                disabled: a,
                onClick: k,
                children: a ? "刷新中…" : "刷新发现"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "data-testid": "close-manage-bots-drawer-btn",
                "aria-label": "关闭",
                onClick: g,
                children: "×"
              }
            )
          ] })
        ] }),
        p && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${j}`,
            role: j === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": j,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: p }),
              y && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": _,
                    onClick: () => T((b) => !b),
                    children: _ ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                _ && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: y
                    }
                  ),
                  O && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: A === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": A,
                      onClick: () => {
                        K();
                      },
                      children: A === "copied" ? "已重新复制 ✓" : A === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: X.length })
                ] }),
                X.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: z.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: X.map((b) => {
                  const se = b.botId === c, de = b.linkState === "linked_ready" && !b.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${b.botId}`,
                      "data-link-state": b.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${de ? "dot-ok" : b.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: b.displayName }),
                              Q(b),
                              se && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              b.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              b.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: b.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          b.linkState === "linked_ready" && !se && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${b.botId}`,
                              onClick: () => E(b.botId),
                              children: "设为默认"
                            }
                          ),
                          b.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${b.botId}`,
                              onClick: () => r(b.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          P && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${b.botId}`,
                              onClick: () => P(b.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${b.botId}`,
                              onClick: () => r(b.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    b.botId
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
                q.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: q.map((b) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${b.botId}`,
                    "data-link-state": b.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: b.displayName }),
                            Q(b),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: b.signals.hasVideoStudioMcp ? "视频工具已就绪" : b.signals.installedOvsSkills.length > 0 ? `含 ${b.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: b.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${b.botId}`,
                          onClick: () => r(
                            b.botId,
                            "bind",
                            !b.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  b.botId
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
                    "aria-expanded": h,
                    onClick: () => S((b) => !b),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        Y.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: h ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                h && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: Y.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Y.map((b) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${b.botId}`,
                        "data-link-state": b.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: b.displayName }),
                                Q(b),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: b.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${b.botId}`,
                              onClick: () => r(b.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      b.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: C ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: re,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: G,
                    onChange: (b) => D(b.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: $,
                    onChange: (b) => oe(b.target.value)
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
                    onClick: () => v(!1),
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
              onClick: () => v(!0),
              children: "新建专属 Bot（复制指令并打开 Orca）"
            }
          ),
          P && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-headless-client-team-btn",
              onClick: () => P(void 0, "create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }) })
      ] })
    }
  );
}
const Da = Object.freeze([]), St = Object.freeze({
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
function $a(s) {
  return s.hasVideoStudioMcp || s.installedOvsSkills.length > 0 || !!s.soulCapabilityTag || s.linkState === "linked_ready" || s.linkState === "capable_unbound" || s.linkState === "needs_mcp_setup";
}
function Fa(s) {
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
function Ie(s, t, n) {
  if (t.length === 0) return "";
  if (n && t.includes(n))
    return n;
  const c = new Set(t), u = s.filter((a) => c.has(a.botId));
  return u.find((a) => a.hasVideoStudioMcp)?.botId ?? u[0]?.botId ?? t[0] ?? "";
}
function Qe(s) {
  return s.filter((t) => !t.isRemoteHost && $a(t)).map((t) => t.botId);
}
function cs({
  open: s,
  initialTab: t = "import-group",
  locale: n,
  provisioningMode: c,
  existingGroups: u,
  discoveredBots: a = Da,
  loadingGroups: p = !1,
  busy: j = !1,
  provisioningResult: y = null,
  statusMessage: x = null,
  statusTone: g = "info",
  errorMessage: k = null,
  autoExpandPrompt: r = !1,
  onClose: E,
  onRefreshGroups: M,
  onImportGroup: O,
  onProvisionTemplate: P,
  onRefreshTemplateStatus: h,
  onCopyGuidedSetup: S
}) {
  const C = l.useMemo(
    () => u.filter((o) => o.groupKind !== "custom_bots"),
    [u]
  ), v = l.useMemo(() => {
    const o = /* @__PURE__ */ new Map();
    for (const d of a)
      d.origin === "orca_real_bot" && !o.has(d.botId) && o.set(d.botId, Fa(d));
    for (const d of u)
      for (const w of d.members)
        o.has(w.botId) || o.set(w.botId, w);
    return Array.from(o.values());
  }, [a, u]), _ = C.length > 0, T = C.find((o) => o.isVideoStudioCapable !== !1) ?? C[0] ?? null, [B, V] = l.useState(t), [A, te] = l.useState(
    () => _ ? "orca-group" : "custom-bots"
  ), [G, D] = l.useState(!1), [$, oe] = l.useState("all"), [W, ae] = l.useState(
    () => T?.groupId ?? ""
  ), [X, q] = l.useState(
    () => _ && T ? T.members.map((o) => o.botId) : Qe(v)
  ), [Y, z] = l.useState(() => {
    const o = _ && T ? T.members.map((w) => w.botId) : Qe(v), d = _ && T ? T.members : v;
    return Ie(d, o, "");
  }), [re, K] = l.useState(!1), [Q, b] = l.useState(""), [se, de] = l.useState("ai-ad-4bot-crew"), Z = l.useMemo(
    () => qe.find(
      (o) => o.templateId === se
    ) ?? qe[0],
    [se]
  ), [f, F] = l.useState(
    Z.defaultGroupName
  ), [le, xe] = l.useState(""), [ue, be] = l.useState(
    () => Z.members.map((o) => o.roleKey)
  ), [ve, ge] = l.useState(
    () => Object.fromEntries(
      Z.members.map((o) => [o.roleKey, o.defaultName])
    )
  ), [J, ye] = l.useState(
    () => Z.members.find((o) => o.isDefaultLead)?.roleKey ?? Z.members[0].roleKey
  ), [R, ne] = l.useState(!1), [I, U] = l.useState(r), [ce, je] = l.useState(r);
  r && !ce ? (je(!0), U(!0)) : !r && ce && je(!1);
  const [he, ke] = l.useState(
    "idle"
  );
  l.useEffect(() => {
    s && (V(t), D(!1));
  }, [s, t]);
  const Ue = l.useMemo(() => {
    const o = C.map((w) => `${w.groupId}:${w.members.map((ee) => ee.botId).join(",")}`).join("|"), d = v.map((w) => w.botId).join(",");
    return `${o}::${d}`;
  }, [C, v]);
  l.useEffect(() => {
    if (!G) {
      const o = C.length > 0 ? "orca-group" : "custom-bots";
      if (te(o), o === "orca-group") {
        const d = C.find((w) => w.groupId === W) ?? C.find((w) => w.isVideoStudioCapable !== !1) ?? C[0];
        if (d) {
          ae(d.groupId);
          const w = d.members.map((ee) => ee.botId);
          q(w), z(
            (ee) => Ie(d.members, w, ee)
          );
        }
      } else {
        const d = Qe(v);
        q(d), z(
          (w) => Ie(v, d, w)
        );
      }
    }
  }, [Ue, G]);
  const Fe = (o) => {
    const d = qe.find(
      (w) => w.templateId === o
    );
    d && (de(d.templateId), F(d.defaultGroupName), be(d.members.map((w) => w.roleKey)), ge(
      Object.fromEntries(d.members.map((w) => [w.roleKey, w.defaultName]))
    ), ye(
      d.members.find((w) => w.isDefaultLead)?.roleKey ?? d.members[0].roleKey
    ), ke("idle"));
  }, ze = (o) => {
    be((d) => {
      if (d.includes(o)) {
        if (d.length <= 1) return d;
        const w = d.filter((ee) => ee !== o);
        return J === o && w[0] && ye(w[0]), w;
      }
      return [...d, o];
    });
  };
  if (!s) return null;
  const _e = C.filter(
    (o) => o.isVideoStudioCapable !== !1
  ), Se = C.filter(
    (o) => o.isVideoStudioCapable === !1
  ), Ne = Q.trim().toLowerCase(), Ee = Ne ? Se.map((o) => ({
    ...o,
    members: o.members.filter(
      (d) => d.displayName.toLowerCase().includes(Ne) || d.specialtySummary.toLowerCase().includes(Ne)
    )
  })).filter(
    (o) => o.name.toLowerCase().includes(Ne) || o.members.length > 0
  ) : Se, Me = _e.length > 0 ? re ? [..._e, ...Ee] : _e : re ? Ee : [], me = Me.find((o) => o.groupId === W) ?? Me[0] ?? null, m = (o) => {
    if (D(!0), te(o), o === "custom-bots") {
      const d = Qe(v);
      q(d), z(Ie(v, d, ""));
    } else if (me) {
      const d = me.members.map((w) => w.botId);
      q(d), z(Ie(me.members, d, ""));
    }
  }, H = (o) => {
    ae(o.groupId);
    const d = o.members.map((w) => w.botId);
    q(d), z(Ie(o.members, d, ""));
  }, L = A === "orca-group" ? me?.members ?? [] : v, ie = A === "custom-bots" && $ === "local" ? v.filter((o) => !o.isRemoteHost) : L, De = new Set(X), $e = L.filter(
    (o) => De.has(o.botId)
  ), we = $e.length, Je = L.length, et = L.some((o) => !o.isRemoteHost), tt = L.some((o) => o.isRemoteHost === !0), at = et && tt, Te = (o) => {
    q((d) => {
      const w = d.includes(o), ee = w ? d.filter((Ge) => Ge !== o) : [...d, o];
      return w && Y === o ? z(Ie(L, ee, "")) : !w && !Y && z(o), ee;
    });
  }, Ce = (o) => {
    q((d) => d.includes(o) ? d : [...d, o]), z(o);
  }, pe = () => {
    const o = ie.map((d) => d.botId);
    q((d) => {
      const w = Array.from(/* @__PURE__ */ new Set([...d, ...o]));
      return z(
        (ee) => Ie(L, w, ee)
      ), w;
    });
  }, st = () => {
    q([]), z("");
  }, Le = () => {
    const o = L.filter((d) => !d.isRemoteHost).map((d) => d.botId);
    q(o), z(
      (d) => Ie(L, o, d)
    );
  }, Re = () => {
    if (we === 0) return;
    const o = $e.map((w) => w.botId), d = Y && o.includes(Y) ? Y : o[0] ?? null;
    if (A === "orca-group" && me) {
      O({
        groupId: me.groupId,
        groupName: me.name,
        memberBotIds: o,
        defaultResponderBotId: d
      });
      return;
    }
    O({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: o,
      defaultResponderBotId: d
    });
  }, Ve = () => {
    const o = {};
    for (const w of ue) {
      const ee = (ve[w] ?? "").trim();
      ee && (o[w] = ee);
    }
    const d = le.trim();
    ke("idle"), P({
      templateId: Z.templateId,
      groupName: f.trim() || Z.defaultGroupName,
      selectedRoleKeys: [...ue],
      memberNameOverrides: o,
      defaultLeadRoleKey: J,
      ...d ? { worktreeSelector: d } : {}
    });
  }, Be = () => {
    const o = Z.members.filter((d) => ue.includes(d.roleKey)).map((d) => ({
      roleKey: d.roleKey,
      requestedName: (ve[d.roleKey] ?? d.defaultName).trim(),
      isDefaultLead: d.roleKey === J
    }));
    h({
      templateId: Z.templateId,
      groupName: f.trim() || Z.defaultGroupName,
      memberRequests: o
    });
  }, Oe = y?.botPromptText ?? y?.guidedGroupSetupPayload?.starterPromptZh ?? null, He = async () => {
    if (!Oe || !S) return;
    let o = !1;
    try {
      o = !!await S(Oe);
    } catch {
      o = !1;
    }
    o ? ke("copied") : (ke("failed"), U(!0));
  }, Ae = y?.memberStatuses ?? [], Pe = Ae.filter(
    (o) => o.state === "ready_linked" || o.state === "created_missing_mcp"
  ).length, i = Ae.length, N = C.length === 0 && v.length === 0, Ze = j ? "正在接入本工程…" : A === "orca-group" && me ? `导入「${me.name}」（${we} 位成员）` : `接入已选 ${we} 位 Bot`, ut = (o) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: o }),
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
                onClick: pe,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: st,
                children: "清空"
              }
            ),
            at && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: Le,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            we,
            " / ",
            Je,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ie.map((d) => {
          const w = De.has(d.botId), ee = w && d.botId === Y, Ge = d.hostLabel ?? (d.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${w ? "" : "ovs-bot-row-muted"}`,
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
                      checked: w,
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
                    className: `ovs-crown-btn ${ee ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${d.botId}`,
                    "aria-pressed": ee,
                    onClick: () => Ce(d.botId),
                    children: ee ? "★ 默认负责人" : "☆ 设为默认"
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
      "aria-label": n === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": c,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "ovs-team-wizard-title-row", children: /* @__PURE__ */ e.jsx("h3", { children: n === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup" }) }),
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
              "aria-selected": B === "import-group",
              className: `ovs-wizard-tab-btn ${B === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => V("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": B === "create-template",
              className: `ovs-wizard-tab-btn ${B === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => V("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        x && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${g}`,
            role: g === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": g,
            children: x
          }
        ),
        k && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: k
          }
        ),
        B === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${A === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": A === "orca-group",
                          onClick: () => m("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${A === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": A === "custom-bots",
                          onClick: () => m("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  A === "orca-group" && Se.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    re && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: Q,
                        onChange: (o) => b(o.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": re,
                        onClick: () => K((o) => !o),
                        children: re ? "收起其他项目群组" : `展开其他项目群组 (${Se.length})`
                      }
                    )
                  ] }),
                  A === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${$ === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": $ === "local",
                            onClick: () => oe("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${$ === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": $ === "all",
                            onClick: () => oe("all"),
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
                      disabled: p,
                      onClick: M,
                      children: p ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              N ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => V("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : A === "orca-group" ? Me.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      v.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => m("custom-bots"),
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
                    children: Me.map((o) => {
                      const d = me?.groupId === o.groupId, w = o.hostLabel ?? (o.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${d ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${o.groupId}`,
                          "aria-pressed": d,
                          onClick: () => H(o),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: o.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${o.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${o.groupId}`,
                                    children: w
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  o.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: o.members.map((ee) => ee.displayName).join(" · ") })
                          ]
                        },
                        o.groupId
                      );
                    })
                  }
                ),
                me && ut(`成员勾选：${me.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: j || !me || we === 0,
                    onClick: Re,
                    children: Ze
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                ut("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: j || we === 0,
                    onClick: Re,
                    children: Ze
                  }
                ) })
              ] })
            ]
          }
        ),
        B === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: qe.map((o) => {
                    const d = o.templateId === Z.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${d ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${o.templateId}`,
                        "aria-pressed": d,
                        onClick: () => Fe(o.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: o.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              o.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: o.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: o.members.map((w) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: w.isDefaultLead ? `★ ${w.defaultName}` : w.defaultName }, w.roleKey)) })
                        ]
                      },
                      o.templateId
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
                  "aria-expanded": R,
                  onClick: () => ne((o) => !o),
                  children: R ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              R && /* @__PURE__ */ e.jsxs(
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
                            value: f,
                            onChange: (o) => F(o.target.value),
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
                            onChange: (o) => xe(o.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Z.members.map((o) => {
                      const d = ue.includes(o.roleKey), w = o.roleKey === J;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${d ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${o.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${o.roleKey}`,
                                checked: d,
                                onChange: () => ze(o.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${o.roleKey}`,
                                    disabled: !d,
                                    value: ve[o.roleKey] ?? o.defaultName,
                                    onChange: (ee) => ge((Ge) => ({
                                      ...Ge,
                                      [o.roleKey]: ee.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !d,
                                    className: `ovs-crown-btn ${w ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${o.roleKey}`,
                                    onClick: () => ye(o.roleKey),
                                    children: w ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: o.purposeOneLine })
                            ] })
                          ] })
                        },
                        o.roleKey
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
                    disabled: j || ue.length === 0,
                    onClick: Ve,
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
                    onClick: Be,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              Ae.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            Pe,
                            " / ",
                            i
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Ae.map((o) => {
                      const d = St[o.state] ?? St.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${o.roleKey}`,
                          "data-approval-state": o.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: o.isDefaultLead ? `★ ${o.displayName}` : o.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${d.cls}`, children: d.label })
                          ]
                        },
                        o.roleKey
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
                    "aria-expanded": I,
                    onClick: () => U((o) => !o),
                    children: I ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                I && /* @__PURE__ */ e.jsxs(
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
                          className: he === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": he,
                          onClick: () => {
                            He();
                          },
                          children: he === "copied" ? "已重新复制 ✓" : he === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function ms({
  open: s,
  locale: t,
  initialTab: n = "soul",
  bots: c,
  activeBotId: u = null,
  environmentId: a = "local",
  initialSoulState: p = null,
  onClose: j,
  onReadLocalBotSoul: y,
  onSaveLocalBotSoul: x,
  onMutateBotTools: g,
  onCreateClientHostedTeam: k
}) {
  const [r, E] = l.useState(n), [M, O] = l.useState(
    u ?? c[0]?.botId ?? ""
  ), [P, h] = l.useState(
    p
  ), [S, C] = l.useState(
    p?.editableBody ?? ""
  ), [v, _] = l.useState(
    p?.installedSkills ?? []
  ), [T, B] = l.useState(
    p?.hasVideoStudioMcp ?? !1
  ), [V, A] = l.useState(!1), [te, G] = l.useState(null), [D, $] = l.useState(null), [oe, W] = l.useState("OVS 创作团队"), [ae, X] = l.useState("ovs-creative-team"), [q, Y] = l.useState("video-director"), [z, re] = l.useState("分镜导演"), [K, Q] = l.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (l.useEffect(() => {
    E(n);
  }, [n]), l.useEffect(() => {
    u && O(u);
  }, [u]), l.useEffect(() => {
    if (!(!s || r !== "soul" || !M || !y)) {
      if (p && p.botId === M) {
        h(p), C(p.editableBody), _(p.installedSkills), B(p.hasVideoStudioMcp);
        return;
      }
      A(!0), $(null), y({ botId: M, environmentId: a }).then((f) => {
        h(f), C(f.editableBody), _(f.installedSkills), B(f.hasVideoStudioMcp), !f.ok && f.error && $(f.error);
      }).catch((f) => {
        $(f instanceof Error ? f.message : String(f));
      }).finally(() => A(!1));
    }
  }, [s, r, M, a, y, p]), !s) return null;
  const b = We(S), se = async (f) => {
    if (f.preventDefault(), $(null), G(null), b) {
      $(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (Ye(S) || vt(S)) {
      $(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!P || !x)) {
      A(!0);
      try {
        const F = await x({
          botId: P.botId,
          editableBody: S,
          expectedRedLinesSha256: P.redLinesSha256,
          enabledSkills: v
        });
        F.ok ? G(F.messageZh) : $(F.messageZh);
      } catch (F) {
        $(F instanceof Error ? F.message : String(F));
      } finally {
        A(!1);
      }
    }
  }, de = async () => {
    if (!(!M || !g)) {
      A(!0), $(null), G(null);
      try {
        const F = await g({
          environmentId: a,
          botId: M,
          action: T ? "rm" : "add",
          toolName: "video-studio"
        });
        F.ok ? (B(F.hasVideoStudioMcp), G(F.messageZh)) : $(F.messageZh);
      } catch (f) {
        $(f instanceof Error ? f.message : String(f));
      } finally {
        A(!1);
      }
    }
  }, Z = async (f) => {
    if (f.preventDefault(), $(null), G(null), We(oe) || We(z) || We(K)) {
      $("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (Ye(oe) || Ye(z) || Ye(K) || vt(K)) {
      $("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (k) {
      A(!0);
      try {
        const F = await k({
          teamId: ae.trim(),
          teamName: oe.trim(),
          environmentId: a,
          roles: [
            {
              roleSlug: q.trim(),
              displayName: z.trim(),
              purpose: K.trim(),
              skills: xt.map((le) => le.skillId)
            }
          ]
        });
        F.ok ? G(F.messageZh) : $(F.error ?? F.messageZh);
      } catch (F) {
        $(F instanceof Error ? F.message : String(F));
      } finally {
        A(!1);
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
              "aria-selected": r === "soul",
              className: `ovs-import-mode-btn ${r === "soul" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-soul",
              onClick: () => E("soul"),
              children: "编辑成员 SOUL 与工具"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": r === "create_team",
              className: `ovs-import-mode-btn ${r === "create_team" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-create-team",
              onClick: () => E("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        te && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: te }),
        D && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: D }),
        r === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (f) => void se(f), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: M,
                onChange: (f) => O(f.target.value),
                children: c.map((f) => /* @__PURE__ */ e.jsxs("option", { value: f.botId, children: [
                  f.displayName,
                  " (",
                  f.botId,
                  ")"
                ] }, f.botId))
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-mcp-row", children: [
            /* @__PURE__ */ e.jsxs("span", { children: [
              "视频工具（video-studio MCP）：",
              T ? "已挂载" : "未挂载"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "soul-toggle-mcp-btn",
                disabled: V || !g,
                onClick: () => void de(),
                children: T ? "移除 video-studio 工具" : "一键挂载 video-studio 工具"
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
                onChange: (f) => C(f.target.value)
              }
            )
          ] }),
          b && /* @__PURE__ */ e.jsx(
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
              /* @__PURE__ */ e.jsx("code", { children: P?.redLinesSha256.slice(0, 12) || "—" })
            ] }),
            /* @__PURE__ */ e.jsx("pre", { className: "ovs-guided-prompt-pre", children: P?.lockedRedLines || "（当前 SOUL.md 未声明 ## Red Lines 区块）" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-skills-grid", "data-testid": "soul-skills-toggles", children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Video Studio 技能开关" }),
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: xt.map((f) => {
              const F = v.includes(f.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: F,
                    onChange: (le) => {
                      _(
                        (xe) => le.target.checked ? [.../* @__PURE__ */ new Set([...xe, f.skillId])] : xe.filter((ue) => ue !== f.skillId)
                      );
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: f.name })
              ] }, f.skillId);
            }) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "soul-save-btn",
              disabled: V || b || !P?.ok,
              children: V ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (f) => void Z(f), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: oe,
                onChange: (f) => W(f.target.value)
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
                value: ae,
                onChange: (f) => X(f.target.value)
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
                onChange: (f) => Y(f.target.value)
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
                value: z,
                onChange: (f) => re(f.target.value)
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
                onChange: (f) => Q(f.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: V || !k,
              children: V ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function za(s) {
  return Jt[s === "director-bot" || s === "visual-grade-bot" || s === "audio-beat-bot" || s === "edit-export-bot" ? s : "director-bot"];
}
function us({
  open: s,
  locale: t,
  pendingPatches: n,
  pendingNeedsMeCards: c,
  activeExecutionPlan: u,
  conflictSessions: a,
  autoApprovePolicy: p,
  conflictAuditLog: j,
  rolledBackAuditIds: y,
  activeComparePatchId: x,
  activeCompareCandidateId: g,
  onClose: k,
  onAcceptPatch: r,
  onRejectPatch: E,
  onToggleComparePatch: M,
  onSelectNeedsMeOption: O,
  onFreeformNeedsMeReply: P,
  onToggleSplitCompareCandidate: h,
  onToggleAutoApprovePolicy: S,
  onRollbackConflictAudit: C
}) {
  if (!s) return null;
  const v = new Set(y), _ = [...j].reverse().find((T) => !v.has(T.auditId));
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
              onClick: k,
              children: "×"
            }
          )
        ] }),
        c.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: c.map((T) => {
              const B = T.conflictId ? a.find((V) => V.conflictId === T.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                ia,
                {
                  locale: t,
                  card: T,
                  activePlan: u,
                  conflictSession: B,
                  autoApprovePolicy: p,
                  conflictAuditLog: j,
                  rolledBackAuditIds: y,
                  activeCompareCandidateId: g,
                  onSelectOption: O,
                  onFreeformReply: P,
                  onToggleSplitComparePatch: h,
                  onToggleAutoApprovePolicy: S,
                  onRollbackConflictAudit: C
                },
                T.decisionId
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
                  onClick: () => C(_.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        n.length === 0 && c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: n.map((T) => {
          const B = za(T.authorBotId), V = x === T.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${T.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: T.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${T.patchId}`,
                      onClick: () => r(T.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${V ? "aio-btn-active" : ""}`,
                      onClick: () => M(T.patchId),
                      children: V ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => E(T.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            T.patchId
          );
        }) })
      ]
    }
  );
}
export {
  Xa as A,
  Qa as C,
  Wa as D,
  ls as E,
  is as G,
  qa as I,
  as as M,
  ns as O,
  us as P,
  os as S,
  ms as T,
  Ct as W,
  es as a,
  ts as b,
  Ja as c,
  Ya as d,
  Ka as e,
  Za as f,
  ss as g,
  rs as h,
  ds as i,
  cs as j,
  Sa as k,
  Ga as l,
  Ha as s
};
