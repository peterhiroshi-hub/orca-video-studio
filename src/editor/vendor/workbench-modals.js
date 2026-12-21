/* Bundled offline from IcestoneTech/video-studio-core@d7a44284bf36e998d3017fcd5c277ea30eea36ff (@ovs/workbench-ui) */
import { aj as $t, ak as Dt, al as Pt, am as Rt, an as Lt, ao as Ft, a1 as ht, ap as nt, ab as _t, MATH_EXPLAINER_TEMPLATES as bt, aq as zt, x as Bt, getMathExplainerTemplate as xt, ar as Ut, as as Ht, at as Vt, au as mt, av as Zt, aw as it, ax as Et, ay as Kt, az as Gt, aA as qt, ah as Wt, ai as Yt, a7 as Xt, aB as Qt, aC as Jt, aD as ea, aE as ta, aF as Je, containsPlaintextApiCredential as et, DEFAULT_BUILTIN_OVS_SKILLS as vt, hasRedLinesHeading as tt, hasUnclosedCodeFence as gt, _ as aa } from "./core-schema.js";
import { g as sa, u as na, b as ia, a as oa, S as la, N as ra } from "./workbench-components.js";
import { r as i, j as e } from "./react-vendor.js";
import { o as Mt, s as Se, a as jt, d as da, n as ca } from "./zod-vendor.js";
import { o as ot, M as Nt, P as ft, m as yt, g as ua, n as ma } from "./ovs-engines.js";
const Ct = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], pa = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, ha = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function ba(s) {
  return $t(s) || pa.test(s);
}
const xa = Mt({
  timecode: Se().trim().min(1).max(40).optional(),
  label: Se().trim().min(1).max(240)
}).strict(), va = Mt({
  title: Se().trim().min(1).max(160),
  lutLabel: Se().trim().min(1).max(120).optional(),
  lutId: Se().trim().min(1).max(80).optional(),
  bpm: ca().finite().positive().max(300).optional(),
  pacing: Se().trim().min(1).max(120).optional(),
  budgetLabel: Se().trim().min(1).max(80).optional(),
  hook0to3s: Se().trim().min(1).max(400),
  midBeats: jt(da([Se().trim().min(1).max(240), xa])).max(12).optional(),
  ctaEndcard: Se().trim().min(1).max(240).optional(),
  activeSimPreferences: jt(Se().trim().min(1).max(160)).max(5).optional(),
  scopeTag: Se().trim().min(1).max(80).optional()
}).strict();
function ga(s) {
  let t;
  try {
    t = JSON.parse(s);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const a = t, d = a.budgetLabel ?? (typeof a.budgetUsd == "number" && Number.isFinite(a.budgetUsd) ? `$${a.budgetUsd.toFixed(2)}` : typeof a.budget == "number" && Number.isFinite(a.budget) ? `$${a.budget.toFixed(2)}` : a.budget), u = {
    title: a.title,
    ...a.lutLabel !== void 0 || a.cinematicLut !== void 0 ? { lutLabel: a.lutLabel ?? a.cinematicLut } : {},
    ...a.lutId !== void 0 ? { lutId: a.lutId } : {},
    ...a.bpm !== void 0 ? { bpm: a.bpm } : {},
    ...a.pacing !== void 0 ? { pacing: a.pacing } : {},
    ...d !== void 0 ? { budgetLabel: d } : {},
    hook0to3s: a.hook0to3s ?? a.hook,
    ...a.midBeats !== void 0 || a.beats !== void 0 ? { midBeats: a.midBeats ?? a.beats } : {},
    ...a.ctaEndcard !== void 0 ? { ctaEndcard: a.ctaEndcard } : {},
    ...a.activeSimPreferences !== void 0 || a.rememberedPreferences !== void 0 ? {
      activeSimPreferences: a.activeSimPreferences ?? a.rememberedPreferences
    } : {},
    ...a.scopeTag !== void 0 ? { scopeTag: a.scopeTag } : {}
  }, n = va.safeParse(u);
  return n.success ? n.data : null;
}
function ja(s) {
  if (typeof s != "string") return;
  const t = s.trim();
  return ha.test(t) ? t : void 0;
}
function lt(s, t) {
  if (typeof s != "string") return;
  const a = s.trim();
  return a.length > 0 && a.length <= t ? a : void 0;
}
function Na(s) {
  let t;
  try {
    t = JSON.parse(s);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const a = t, d = lt(
    a.contactSheetPngPath,
    4096
  ), u = ja(
    a.contactSheetPreviewDataUrl ?? a.previewDataUrl
  ), n = lt(a.videoPath, 4096), h = lt(a.scopeTag, 80);
  let N = a;
  if (a.report && typeof a.report == "object" && !Array.isArray(a.report))
    N = a.report;
  else {
    const {
      contactSheetPngPath: v,
      contactSheetPreviewDataUrl: g,
      previewDataUrl: w,
      videoPath: b,
      scopeTag: $,
      ...T
    } = a;
    N = T;
  }
  const S = Pt.safeParse(N);
  return S.success ? {
    report: S.data,
    ...d ? { contactSheetPngPath: d } : {},
    ...u ? { contactSheetPreviewDataUrl: u } : {},
    ...n ? { videoPath: n } : {},
    ...h ? { scopeTag: h } : {}
  } : null;
}
const fa = /^\s*```ovs-treatment\s*$/, ya = /^\s*```ovs-aesthetic-report\s*$/, Ca = /^\s*```\s*$/;
function Qa(s) {
  const t = s.split(/\r\n?|\n/), a = [];
  let d = [];
  const u = () => {
    const h = d.join(`
`);
    d = [], h.trim().length > 0 && a.push({ kind: "markdown", text: h });
  };
  let n = 0;
  for (; n < t.length; ) {
    const h = t[n], N = fa.test(h), S = !N && ya.test(h);
    if (!N && !S) {
      d.push(h), n += 1;
      continue;
    }
    const v = n, g = [];
    n += 1;
    let w = !1;
    for (; n < t.length; ) {
      if (Ca.test(t[n])) {
        w = !0, n += 1;
        break;
      }
      g.push(t[n]), n += 1;
    }
    if (!w) {
      d.push(...t.slice(v, n));
      continue;
    }
    const b = g.join(`
`);
    if (N) {
      const $ = ga(b);
      if ($) {
        u(), a.push({
          kind: "treatment",
          rawBlock: b,
          data: $
        });
        continue;
      }
    } else {
      const $ = Na(b);
      if ($) {
        u(), a.push({
          kind: "aesthetic-report",
          rawBlock: b,
          data: $
        });
        continue;
      }
    }
    d.push(...t.slice(v, n));
  }
  return u(), a;
}
function Ja(s) {
  const t = s.filter((d) => d.status === "ADOPTED").slice(0, Dt);
  return t.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${t.map(
    (d) => `- [${d.scopeTag}] ${d.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function es(s) {
  return Rt(s);
}
function ts(s, t) {
  return Lt(s, t);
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
]), as = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), ss = Object.freeze([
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
function ns(s, t = 120, a = 48e3) {
  const d = Math.max(1, Math.min(30, s)), u = Math.max(60, Math.min(200, t)), n = Math.round(d * a), h = new Float32Array(n), N = Math.round(60 / u * a), S = Math.round(0.025 * a);
  for (let v = 0; v < n; v += N) {
    const g = Math.min(n, v + S);
    for (let w = v; w < g; w += 1) {
      const b = 1 - (w - v) / S, $ = (w - v) / a;
      h[w] = 0.85 * b * Math.sin(2 * Math.PI * 120 * $);
    }
  }
  return h;
}
function is({
  open: s,
  report: t,
  defaultScopeTag: a = "current-style",
  onClose: d,
  onSubmitTasteCorrection: u
}) {
  const [n, h] = i.useState(""), [N, S] = i.useState(
    "current_style"
  ), [v, g] = i.useState(!1), [w, b] = i.useState(null), [$, T] = i.useState(null);
  if (!s) return null;
  const O = N === "global" ? "global" : a.trim() || "current-style", A = (k) => {
    const j = !!w;
    b(null), T(null), h((y) => {
      const M = y.trim();
      if (j || !M || Ct.includes(M))
        return k;
      const E = `${M}；${k}`;
      return E.length <= 140 ? E : k;
    });
  }, p = async (k) => {
    k.preventDefault(), b(null), T(null);
    const j = n.trim();
    if (!j) {
      b("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (j.length > 140) {
      b("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (ba(j)) {
      b("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    g(!0);
    try {
      const y = await u({
        directive: j,
        scopeMode: N,
        scopeTag: O,
        report: t
      });
      if (y && !y.ok) {
        b("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      T("已沉淀到团队品味经验并派发局部返修"), h("");
    } catch (y) {
      b(
        y instanceof Error ? y.message : "提交品味纠偏失败，请检查输入。"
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
              onClick: d,
              children: "✕"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: Ct.map((k) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${n.trim() === k ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${k}`,
            onClick: () => A(k),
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
              value: n,
              disabled: v,
              onChange: (k) => {
                h(k.target.value), w && b(null), $ && T(null);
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
                  checked: N === "current_style",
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
                  checked: N === "global",
                  onChange: () => S("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          w && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: w }),
          $ && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: $ }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-submit-row", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "taste-correction-submit",
              disabled: v,
              children: v ? "正在沉淀并派发…" : "沉淀经验并立即返修"
            }
          ) })
        ] })
      ]
    }
  );
}
const ka = [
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
], Sa = [
  "fal",
  "runway",
  "flux",
  "kling",
  "veo",
  "comfyui"
];
function wa(s) {
  for (const t of Sa) {
    const a = s.find((d) => d.providerId === t);
    if (a?.lastBalance && (a.lastBalance.status === "available" || a.lastBalance.status === "permission_required"))
      return a;
  }
  return null;
}
function Ia(s, t) {
  if (t.status === "available" && t.unit === "usd" && t.amount !== void 0) {
    const a = t.amount < 0 ? "-" : "";
    return `${s} 账户余额：${a}$${Math.abs(t.amount).toFixed(2)}`;
  }
  return `${s} 账户余额：${t.formattedLabel}`;
}
function os({
  open: s,
  locale: t,
  permissionMode: a,
  budgetGuard: d,
  projectSpentUsd: u,
  costLedger: n,
  vaultRecords: h = [],
  onRefreshProviderBalance: N,
  onChangePermissionMode: S,
  onUpdateBudgetCap: v,
  onOpenModelSettings: g
}) {
  const [w, b] = i.useState(
    () => d.projectCostCapUsd.toFixed(2)
  ), [$, T] = i.useState(
    () => d.runCostCapUsd.toFixed(2)
  ), [O, A] = i.useState(null), [p, k] = i.useState(!1);
  if (i.useEffect(() => {
    b(d.projectCostCapUsd.toFixed(2)), T(d.runCostCapUsd.toFixed(2)), A(null);
  }, [s, d.projectCostCapUsd, d.runCostCapUsd]), !s) return null;
  const j = Ft(d), y = Math.max(0.01, d.projectCostCapUsd), M = j ? 0 : Math.min(100, Math.round(u / y * 100)), E = `$${u.toFixed(2)}/$${Number.isInteger(d.projectCostCapUsd) ? d.projectCostCapUsd.toFixed(0) : d.projectCostCapUsd.toFixed(2)}`, R = () => {
    if (!v) return;
    const m = w.trim(), G = $.trim(), H = m === "" ? Number.NaN : Number(m), P = G === "" ? Number.NaN : Number(G);
    if (!Number.isFinite(H) || !Number.isFinite(P) || H < 0 || H > 1e5 || P < 0 || P > 100) {
      A(
        t === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let D = nt(P, "runCostCapUsd"), Z = nt(H, "projectCostCapUsd");
    const te = d.projectCostCapUsd <= 0 || d.runCostCapUsd <= 0, oe = Z < d.projectCostCapUsd - 1e-12, Y = Math.abs(D - d.runCostCapUsd) <= 1e-12;
    te && Z > d.projectCostCapUsd + 1e-12 && Z > 0 && Y && D <= 0 ? D = nt(
      Math.min(_t.runCostCapUsd, Z),
      "runCostCapUsd"
    ) : D > Z + 1e-12 && (oe && Y ? D = Z : Z = D), A(null), b(Z.toFixed(2)), T(D.toFixed(2)), v(D, Z);
  }, F = wa(h);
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
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: j ? t === "zh-CN" ? `单次上限 $0.00 · 工程 ${E}（$0 纯本地）` : `Run $0.00 · Project ${E} ($0 Local)` : `单次上限 $${d.runCostCapUsd.toFixed(2)} · 工程 ${E}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: ka.map((m) => {
          const G = a === m.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": G,
              className: `aio-chip-btn ${G ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${m.mode}`,
              title: m.descZh,
              onMouseDown: (H) => H.preventDefault(),
              onClick: () => S?.(m.mode),
              children: t === "zh-CN" ? m.labelZh : m.labelEn
            },
            m.mode
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-progress", "aria-label": "预算进度", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-progress-bar", children: /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-guardrail-progress-fill",
              style: { width: `${M}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            M,
            "%"
          ] })
        ] }),
        F && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: F.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Ia(
                F.providerId,
                F.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: p || !N,
                  onMouseDown: (m) => m.preventDefault(),
                  onClick: () => {
                    !N || p || (k(!0), Promise.resolve(
                      N(F.providerId)
                    ).catch(() => {
                    }).finally(() => k(!1)));
                  },
                  children: p ? "刷新中" : "刷新"
                }
              )
            ]
          }
        ),
        v && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${j ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (m) => m.preventDefault(),
                onClick: () => {
                  A(null), v(0, 0);
                },
                children: t === "zh-CN" ? "$0 纯本地" : "$0 Local"
              }
            ),
            [
              { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
              { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
              { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
            ].map((m) => /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${!j && Math.abs(d.runCostCapUsd - m.run) <= 1e-6 && Math.abs(d.projectCostCapUsd - m.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (G) => G.preventDefault(),
                onClick: () => {
                  A(null), v(m.run, m.proj);
                },
                children: m.label
              },
              m.label
            )),
            g && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (m) => m.preventDefault(),
                onClick: g,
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
                  onChange: (m) => {
                    b(m.target.value), O && A(null);
                  },
                  onKeyDown: (m) => {
                    m.key === "Enter" && (m.preventDefault(), m.stopPropagation(), R());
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
                  value: $,
                  onChange: (m) => {
                    T(m.target.value), O && A(null);
                  },
                  onKeyDown: (m) => {
                    m.key === "Enter" && (m.preventDefault(), m.stopPropagation(), R());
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
                onMouseDown: (m) => m.preventDefault(),
                onClick: R,
                children: t === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          O && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: O })
        ] }),
        n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: n.slice(-6).map((m) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            ht(m.stepId),
            " ·",
            " ",
            ht(m.providerId)
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
            "$",
            (m.actualCostUsd ?? m.estimatedCostUsd).toFixed(2)
          ] })
        ] }, m.entryId)) })
      ]
    }
  );
}
const _a = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function ls({
  open: s,
  locale: t,
  orcaConnected: a,
  loadingEngines: d = !1,
  loadingModels: u = !1,
  engines: n,
  models: h,
  selectedAgentId: N,
  selectedModelId: S,
  selectedEffort: v,
  hasActiveSession: g,
  onSelectEngine: w,
  onSelectModel: b,
  onSelectEffort: $
}) {
  if (!s) return null;
  const T = !a || n.length === 0, O = h.find((p) => p.modelId === S) ?? h.find((p) => p.isDefault) ?? h[0] ?? null, A = !!(O && O.effortsKnown !== !1 && O.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: T ? /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "ovs-model-offline-box",
          "data-testid": "composer-model-offline-notice",
          children: [
            /* @__PURE__ */ e.jsx("strong", { children: d ? "正在检测本机 Agent 引擎…" : "离线内置引擎（未连接 Orca）" }),
            /* @__PURE__ */ e.jsx("small", { children: "连接 Orca 后将自动加载本机真实已安装引擎（Codex / Antigravity / Claude 等）与对应模型列表。" })
          ]
        }
      ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "已安装引擎" : "ENGINES" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: n.map((p) => {
          const k = p.agentId === N;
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
        u ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : h.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: h.map((p) => {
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
        A && O && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: O.efforts.map((p) => {
            const k = (v ?? O.defaultEffort) === p;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${k ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${p}`,
                onMouseDown: (j) => j.preventDefault(),
                onClick: () => $(p),
                children: _a[p]
              },
              p
            );
          }) })
        ] }),
        g && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function rs({
  open: s,
  locale: t,
  onPickAttachment: a,
  onTriggerMention: d,
  onTriggerSlash: u,
  onTriggerSkills: n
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
            onMouseDown: (h) => h.preventDefault(),
            onClick: a,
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
            onClick: d,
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
            onMouseDown: (h) => h.preventDefault(),
            onClick: n,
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
function ds({
  open: s,
  locale: t,
  members: a,
  defaultResponderBotId: d,
  mentionOnly: u,
  onSelectResponder: n,
  onSelectMentionOnly: h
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: a.map((N) => {
          const S = !u && N.botId === d;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": S,
              className: `ovs-harness-menu-item ${S ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${N.botId}`,
              onMouseDown: (v) => v.preventDefault(),
              onClick: () => n(N.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  S ? "✓ " : "",
                  N.displayName
                ] }),
                /* @__PURE__ */ e.jsx("span", { children: N.paused ? "已暂停" : N.isRemoteHost ? N.hostLabel ?? "远端" : "本机" })
              ] })
            },
            N.botId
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
            onMouseDown: (N) => N.preventDefault(),
            onClick: h,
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
function cs({
  open: s,
  locale: t,
  memberName: a,
  environments: d,
  activeEnvironmentId: u,
  sessions: n,
  activeSessionId: h,
  loading: N = !1,
  onClose: S,
  onSelectEnvironment: v,
  onSelectSession: g,
  onCreateNewSession: w,
  onRenameSession: b
}) {
  const [$, T] = i.useState(null), [O, A] = i.useState("");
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
            a,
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
        d.length > 0 && v && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: d.map((p) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${p.id === u ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${p.id}`,
              disabled: !p.reachable,
              onMouseDown: (k) => k.preventDefault(),
              onClick: () => v(p.id),
              children: [
                "🖥 ",
                p.label
              ]
            },
            p.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        N ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: n.map((p) => {
          const k = p.sessionId === h, j = p.isGroupReadonlyProxy || p.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${k ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${p.sessionId}`,
              children: $ === p.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${p.sessionId}`,
                    value: O,
                    onChange: (y) => A(y.target.value),
                    onKeyDown: (y) => {
                      if (y.key === "Enter") {
                        y.preventDefault();
                        const M = O.trim();
                        M && b(p.sessionId, M), T(null);
                      } else y.key === "Escape" && (y.preventDefault(), T(null));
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
                      y && b(p.sessionId, y), T(null);
                    },
                    children: "保存"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: () => T(null),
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
                    onClick: () => g(p.sessionId),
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
                      T(p.sessionId), A(p.title);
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
function us({
  generationCard: s,
  locale: t,
  open: a,
  connectedMemberCount: d = 0,
  project: u,
  activeClip: n,
  activeGraph: h,
  luts: N,
  onToggleOpen: S,
  onUpdateColorGrade: v,
  onUpdateLut3d: g,
  onUpdateAudioMix: w,
  onSnapCutsToBeats: b,
  onApplyMotionTemplate: $,
  onSetClipTransition: T,
  onApplyCommercialMotion: O,
  onClearCommercialMotion: A,
  onApplyMotion3D: p,
  onClearMotion3D: k,
  onApplyProgrammaticMotion: j,
  onClearProgrammaticMotion: y,
  manimProbe: M = null,
  onApplyMathExplainer: E,
  onClearMathExplainer: R,
  onUpdateSubtitleCue: F
}) {
  const [m, G] = i.useState(
    kt[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [H, P] = i.useState("in"), [D, Z] = i.useState("circleopen"), [te, oe] = i.useState(0.6), [Y, X] = i.useState("kinetic_title"), [Q, U] = i.useState(
    ot[0].defaultParams.title
  ), [ae, q] = i.useState(
    ot[0].defaultParams.subtitle
  ), [J, x] = i.useState(320), [ne, pe] = i.useState("#38BDF8"), W = Nt[0], [C, z] = i.useState(W.id), [re, fe] = i.useState(
    W.defaultScene.headline
  ), [ce, ye] = i.useState(
    W.defaultScene.subtitle
  ), [Ce, we] = i.useState(
    W.defaultScene.accentColor
  ), [se, je] = i.useState(
    W.defaultScene.cameraOrbitDeg
  ), [V, le] = i.useState(
    W.defaultPostprocessing
  ), _ = ft[0], [K, ue] = i.useState(_.id), [Ee, Me] = i.useState(
    _.defaultParams.title
  ), [Ae, Be] = i.useState(
    _.defaultParams.subtitle
  ), [Ue, Ze] = i.useState(_.defaultParams.bpm), [$e, he] = i.useState(
    _.defaultParams.accentColor
  ), be = bt[0], [De, Te] = i.useState(be.id), [de, Ie] = i.useState(
    be.defaultScene.title
  ), [ke, ve] = i.useState(
    be.defaultScene.subtitle
  ), [Re, He] = i.useState(
    be.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Ve, _e] = i.useState(
    be.defaultScene.accentColor
  ), Ke = (o) => {
    Te(o);
    const f = xt(o);
    Ie(f.defaultScene.title), ve(f.defaultScene.subtitle), He(
      f.defaultScene.equations[0] ?? f.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), _e(f.defaultScene.accentColor);
  }, Ge = (o) => {
    z(o);
    const f = yt(o);
    fe(f.defaultScene.headline), ye(f.defaultScene.subtitle), we(f.defaultScene.accentColor), je(f.defaultScene.cameraOrbitDeg), le(f.defaultPostprocessing);
  }, qe = (o) => {
    ue(o);
    const f = ma(o);
    Me(f.defaultParams.title), Be(f.defaultParams.subtitle), Ze(f.defaultParams.bpm), he(f.defaultParams.accentColor);
  }, We = (o) => {
    X(o);
    const f = ua(o);
    U(f.defaultParams.title), q(f.defaultParams.subtitle), x(f.defaultParams.kpiValue), pe(f.defaultParams.accentColor);
  }, Oe = h?.nodes.find((o) => o.kind === "color_grade"), Ne = h?.nodes.find((o) => o.kind === "lut_3d"), r = Oe && Oe.kind === "color_grade" ? Oe.params : zt, L = sa(N), B = u.audioMixSpec, ee = B && B.targetLufs <= -15 ? -16 : -14, ge = B?.ducking.enabled ?? !0, me = B?.ducking.attenuationDb ?? -8, xe = u.tracks.find((o) => o.kind === "subtitle"), Le = xe?.clips[0] ?? null, Fe = Le?.subtitleCues[0] ?? null, ze = (o) => {
    !h || !Oe || Oe.kind !== "color_grade" || v(h.id, Oe.id, {
      ...r,
      ...o
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${a ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": a,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: S,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: a ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: t === "zh-CN" ? "Pro 检查器" : "Pro Inspector" })
            ]
          }
        ),
        a && /* @__PURE__ */ e.jsxs(
          "div",
          {
            id: "ovs-pro-inspector-body",
            className: "aio-pro-body",
            "data-testid": "pro-inspector-body",
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? d > 0 ? `已绑定 ${d} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : d > 0 ? `${d} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              s,
              n?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((o) => typeof n.metadata?.[o] == "string" ? /* @__PURE__ */ e.jsx("p", { children: n.metadata[o] }, o) : null)
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    r.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: r.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (o) => ze({ exposure: Number(o.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    r.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: r.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (o) => ze({ contrast: Number(o.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    r.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: r.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (o) => ze({ saturation: Number(o.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    r.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: r.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (o) => ze({ temperature: Number(o.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    r.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: r.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (o) => {
                        const f = Number(o.target.value);
                        ze({ lift: [f, f, f] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    r.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: r.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (o) => {
                        const f = Number(o.target.value);
                        ze({ gamma: [f, f, f] });
                      }
                    }
                  )
                ] }),
                Ne && Ne.kind === "lut_3d" && h && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Ne.params.lutId ?? "__none__",
                        onChange: (o) => g(
                          h.id,
                          Ne.id,
                          o.target.value === "__none__" ? null : o.target.value,
                          Ne.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          L.map((o) => /* @__PURE__ */ e.jsx("option", { value: o.id, children: o.title }, o.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Ne.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Ne.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (o) => g(
                          h.id,
                          Ne.id,
                          Ne.params.lutId,
                          Number(o.target.value)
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
                      className: `btn btn-secondary btn-compact ${ee === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => w(-14, ge, me),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${ee === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => w(-16, ge, me),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: ge,
                      onChange: (o) => w(
                        ee,
                        o.target.checked,
                        me
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    me,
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
                            className: `btn btn-secondary btn-compact ${H === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => P("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${H === "out" ? "aio-btn-active" : ""}`,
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
                            value: D,
                            onChange: (o) => Z(
                              o.target.value
                            ),
                            children: Bt.map((o) => /* @__PURE__ */ e.jsx("option", { value: o.presetId, children: t === "zh-CN" ? `${o.displayNameZh} (${o.presetId})` : o.displayNameEn }, o.presetId))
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
                            onChange: (o) => oe(Number(o.target.value))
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
                            disabled: !n,
                            onClick: () => {
                              n && T?.(n.id, H, {
                                id: `tr_${n.id}_${H}`,
                                presetId: D,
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
                            disabled: !n || !(H === "in" ? n.transitionIn : n.transitionOut),
                            onClick: () => {
                              n && T?.(n.id, H, null);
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
                          children: ot.map((o) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Y === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${o.id}`,
                              onClick: () => We(o.id),
                              children: t === "zh-CN" ? o.nameZh : o.nameEn
                            },
                            o.id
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
                            value: Q,
                            onChange: (o) => U(o.target.value)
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
                            value: ae,
                            onChange: (o) => q(o.target.value)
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
                              value: J,
                              onChange: (o) => x(Math.max(0, Number(o.target.value) || 0))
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
                              onChange: (o) => pe(o.target.value)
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
                            disabled: !n,
                            onClick: () => {
                              n && O?.(n.id, Y, {
                                title: Q.trim() || "ORCA VIDEO STUDIO",
                                subtitle: ae,
                                kpiValue: J,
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
                            disabled: !n || !n.metadata?.commercialMotion,
                            onClick: () => {
                              n && A?.(n.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Nt.map((o) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${C === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${o.id}`,
                              onClick: () => Ge(o.id),
                              children: t === "zh-CN" ? o.title : o.titleEn
                            },
                            o.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: re,
                                onChange: (o) => fe(o.target.value)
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
                                  value: ce,
                                  onChange: (o) => ye(o.target.value)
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
                                  value: Ce,
                                  onChange: (o) => we(o.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              se,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: se,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (o) => je(Number(o.target.value))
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
                                  checked: V.bloom.enabled,
                                  onChange: (o) => le((f) => ({
                                    ...f,
                                    bloom: { ...f.bloom, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                V.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            V.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: V.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (o) => le((f) => ({
                                  ...f,
                                  bloom: { ...f.bloom, intensity: Number(o.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: V.glitch.enabled,
                                  onChange: (o) => le((f) => ({
                                    ...f,
                                    glitch: { ...f.glitch, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(V.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            V.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: V.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (o) => le((f) => ({
                                  ...f,
                                  glitch: { ...f.glitch, intensity: Number(o.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: V.noise.enabled,
                                  onChange: (o) => le((f) => ({
                                    ...f,
                                    noise: { ...f.noise, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(V.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            V.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: V.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (o) => le((f) => ({
                                  ...f,
                                  noise: { ...f.noise, opacity: Number(o.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: V.depthOfField.enabled,
                                  onChange: (o) => le((f) => ({
                                    ...f,
                                    depthOfField: {
                                      ...f.depthOfField,
                                      enabled: o.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                V.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            V.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: V.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (o) => le((f) => ({
                                  ...f,
                                  depthOfField: {
                                    ...f.depthOfField,
                                    bokehScale: Number(o.target.value)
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
                                  checked: V.vignette.enabled,
                                  onChange: (o) => le((f) => ({
                                    ...f,
                                    vignette: { ...f.vignette, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(V.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            V.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: V.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (o) => le((f) => ({
                                  ...f,
                                  vignette: { ...f.vignette, darkness: Number(o.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: V.godRays.enabled,
                                  onChange: (o) => le((f) => ({
                                    ...f,
                                    godRays: { ...f.godRays, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                V.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            V.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: V.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (o) => le((f) => ({
                                  ...f,
                                  godRays: { ...f.godRays, exposure: Number(o.target.value) }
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
                                disabled: !n,
                                onClick: () => {
                                  if (!n) return;
                                  const o = yt(C);
                                  p?.(n.id, {
                                    ...o.defaultScene,
                                    presetId: C,
                                    headline: re.trim() || "ORCA STUDIO 3D",
                                    subtitle: ce,
                                    accentColor: Ce,
                                    cameraOrbitDeg: se,
                                    postprocessing: V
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
                                disabled: !n || !n.motion3D,
                                onClick: () => {
                                  n && k?.(n.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ft.map((o) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${K === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${o.id}`,
                              onClick: () => qe(o.id),
                              children: t === "zh-CN" ? o.title : o.titleEn
                            },
                            o.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: Ee,
                                onChange: (o) => Me(o.target.value)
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
                                  value: Ue,
                                  onChange: (o) => Ze(Math.max(40, Math.min(240, Number(o.target.value) || 120)))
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
                                  value: $e,
                                  onChange: (o) => he(o.target.value)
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
                                disabled: !n,
                                onClick: () => {
                                  n && j?.(n.id, K, {
                                    title: Ee.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: Ae,
                                    bpm: Ue,
                                    accentColor: $e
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
                                disabled: !n || !n.metadata?.programmaticMotion,
                                onClick: () => {
                                  n && y?.(n.id);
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
                              className: `aio-manim-readiness-badge ${M?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": M?.healthy ? "true" : "false",
                              title: M?.healthy ? `Manim ${M.version ?? ""} (${M.binaryPath ?? "manim"})` : M?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: M?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: bt.map((o) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${De === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${o.id}`,
                              onClick: () => Ke(o.id),
                              children: t === "zh-CN" ? o.title : o.titleEn
                            },
                            o.id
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
                                onChange: (o) => Ie(o.target.value)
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
                                  value: Re,
                                  onChange: (o) => He(o.target.value)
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
                                  value: Ve,
                                  onChange: (o) => _e(o.target.value)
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
                                disabled: !n,
                                onClick: () => {
                                  if (!n) return;
                                  const o = xt(De), f = Re.trim(), Qe = f ? [f, ...o.defaultScene.equations.slice(1)] : [...o.defaultScene.equations];
                                  E?.(n.id, {
                                    ...o.defaultScene,
                                    templateId: De,
                                    title: de.trim() || o.defaultScene.title,
                                    subtitle: ke,
                                    equations: Qe,
                                    accentColor: Ve,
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
                                disabled: !n || !n.mathExplainer,
                                onClick: () => {
                                  n && R?.(n.id);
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
                          value: m,
                          onChange: (o) => G(o.target.value),
                          children: kt.map((o) => /* @__PURE__ */ e.jsx("option", { value: o.id, children: o.name }, o.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !n,
                          onClick: () => {
                            n && $(n.id, m);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    xe && Le && Fe && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Fe.text,
                          onChange: (o) => F(xe.id, Le.id, {
                            ...Fe,
                            text: o.target.value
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
const Ea = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function ms({
  open: s,
  locale: t,
  projectName: a,
  orcaHostProbe: d,
  orcaConnection: u,
  orcaGroupTitle: n,
  discoveredBots: h,
  boundProjectPath: N,
  probing: S,
  onClose: v,
  onRecheckHost: g,
  onOpenOrcaApp: w,
  onImportTeam: b,
  onBindAndWatchProject: $,
  onCopyText: T
}) {
  const [O, A] = i.useState(null), [p, k] = i.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!s) return null;
  const j = d?.status ?? "not_installed", y = d?.installPluginCommand ?? Ut, M = N ?? u?.boundProjectPath ?? null, E = u?.liveSyncPhase ?? (M ? "watching" : "unbound"), R = h.filter((P) => P.origin === "orca_real_bot"), F = R.filter((P) => P.signals.explicitProjectBinding || P.linkState === "linked_ready"), m = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void w().then(A),
      children: "在 Orca 中打开"
    }
  ), G = async () => {
    const P = await T(y);
    A(
      P ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${y}`
    );
  }, H = async () => {
    let P = M;
    if (P || (P = await $()), !P) return;
    const D = P, Z = Ht({
      projectFilePath: D,
      projectName: a,
      userIntentZh: p.trim() || "请四位 Bot 协同优化当前视频工程"
    }), te = await T(Z);
    A(
      te ? `已复制多 Bot 协作指令（已嵌入工程路径：${D}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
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
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: d?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: v,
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
                onClick: () => void G(),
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
              onClick: g,
              children: S ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        j === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            m,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: S,
                onClick: g,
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
                onClick: () => void G(),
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
              onClick: g,
              children: S ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        j === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: F.length > 0 ? Ea[E] ?? E : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${R.length} 位本机/远端真实 Bot` }),
          n?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: t === "zh-CN" ? `已绑定 Orca 协作群「${n}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${n}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          F.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: F.map((P) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: P.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: P.isRemoteHost ? `远端 · ${P.hostLabel ?? P.server?.name ?? P.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: P.paused ? "暂停" : P.linkState === "linked_ready" && d?.runtimeReachable ? "在线" : "待命" })
          ] }, P.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: M ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: p,
                onChange: (P) => k(P.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            m,
            F.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: b, children: "导入 Orca 团队" }),
            !M && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  $().then((P) => {
                    P && A(`已绑定并开启 Live Sync：${P}`);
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
                onClick: () => void H(),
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
const Ma = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Tt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ta(s, t) {
  const a = s instanceof Error ? s.message : typeof s == "string" ? s : s != null ? String(s) : "", d = `${t ?? ""} ${a}`.replace(/`/g, "").trim(), u = d.toUpperCase(), n = d.toLowerCase();
  if (u.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (u.includes("UNTRUSTED_REPO_PATH") || u.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (u.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (u.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (u.includes("AUTH_REQUIRED") || n.includes("not logged into any github hosts") || n.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (u.includes("REMOTE_CONFLICT") || n.includes("non-fast-forward") || n.includes("fetch first") || n.includes("updates were rejected") || n.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (u.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (u.includes("INVALID_BRANCH_NAME"))
    return n.includes("directly from") || n.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (u.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (u.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (u.includes("ETIMEDOUT") || u.includes("ECONNREFUSED") || n.includes("timed out") || n.includes("timeout") || n.includes("could not resolve host") || n.includes("failed to connect") || n.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (u.includes("GH_COMMAND_FAILED") || u.includes("GIT_COMMAND_FAILED"))
    return n.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const h = a.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !h || Tt.test(h) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : h;
}
function Xe(s, t) {
  const a = t.repoSlug.trim(), d = t.commitMessage.trim(), u = t.branchName.trim();
  switch (s) {
    case "init_backup":
      return {
        ...d ? { commitMessage: d } : {},
        ...a ? { repoFullName: a } : {}
      };
    case "connect_repo":
      return {
        ...a ? { repoFullName: a } : {},
        ...d ? { commitMessage: d } : {}
      };
    case "commit_version":
      return {
        ...d ? { commitMessage: d } : {}
      };
    case "create_variant_branch":
      return {
        branchName: u || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: d || "剪辑方案评审 PR"
      };
  }
}
function ps({
  open: s,
  locale: t,
  githubBinding: a,
  boundProjectPath: d,
  busy: u,
  statusMessage: n,
  onClose: h,
  onBindProject: N,
  onRunAction: S
}) {
  const [v, g] = i.useState(a?.repoFullName ?? ""), [w, b] = i.useState("variant/warm-cut"), [$, T] = i.useState("保存当前剪辑版本"), O = i.useRef(a?.repoFullName);
  if (i.useEffect(() => {
    const M = a?.repoFullName;
    M && M !== O.current && (O.current = M, g((E) => E.trim().length === 0 ? M : E));
  }, [a?.repoFullName]), !s) return null;
  const A = a?.status ?? "not_connected", p = a?.pendingChangeSummary ?? [], k = {
    repoSlug: v,
    commitMessage: $,
    branchName: w
  }, j = a?.repoFullName ? `ovs-offline://github.com/${a.repoFullName}` : null, y = n ? Tt.test(n) ? Ta(n) : n.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": A,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Ma[A] ?? A })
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
        A === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "需要本机 GitHub CLI 认证" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: a?.authGuidanceText ? a.authGuidanceText.replace(/`/g, "") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                "请在终端运行 ",
                /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }),
                " ",
                "完成官方登录。工作台绝不采集、输入或保存任何明文 Token。"
              ] }) }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-cmd-box", children: /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }) })
            ]
          }
        ),
        !d && /* @__PURE__ */ e.jsxs(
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
                N && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: u,
                    onClick: () => void N(),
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
          d && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: d,
                children: d
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: a?.repoFullName ?? "未关联" })
          ] }),
          j && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: j })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: a?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              p.length,
              " 项"
            ] })
          ] }),
          a?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: a.lastCommitSha.slice(0, 10) })
          ] }),
          a?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-pr-url", children: a.openPrUrl })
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
                value: v,
                onChange: (M) => g(M.target.value)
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
                value: $,
                onChange: (M) => T(M.target.value)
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
                onChange: (M) => b(M.target.value)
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
              onClick: () => S(
                "init_backup",
                Xe("init_backup", k)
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
              onClick: () => S(
                "connect_repo",
                Xe("connect_repo", k)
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
              onClick: () => S(
                "commit_version",
                Xe("commit_version", k)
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
              onClick: () => S(
                "create_variant_branch",
                Xe("create_variant_branch", k)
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
              onClick: () => S(
                "open_review_pr",
                Xe("open_review_pr", k)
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
function hs({
  open: s,
  locale: t,
  revision: a,
  invariantsValid: d,
  boundProjectPath: u,
  diagnostics: n,
  statusNote: h,
  onClose: N,
  onOpenProjectFile: S,
  onNewProject: v,
  onSaveProjectFile: g,
  onSaveProjectFileAs: w,
  onOpenModelSettings: b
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
              onClick: N,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          v && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: v,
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
                N(), b();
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
              a
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: d ? "正常" : "需要修复" })
          ] }),
          n && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: n.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: n.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                n.platform,
                " / ",
                n.arch
              ] })
            ] })
          ] })
        ] }),
        h && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: h })
      ]
    }
  ) : null;
}
const Oa = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], rt = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function bs({
  project: s,
  open: t,
  initialFormat: a = "otio",
  manifests: d = s.exportManifests,
  outputDir: u = ".work/renders",
  overlayAssets: n,
  captureOverlayAssets: h,
  provider: N,
  onClose: S,
  onPlanExport: v,
  hostAdapter: g
}) {
  const [w, b] = i.useState(a), [$, T] = i.useState(!0), [O, A] = i.useState(!0), [p, k] = i.useState(
    "relative"
  ), [j, y] = i.useState("h264_videotoolbox"), [M, E] = i.useState(!1), [R, F] = i.useState("mp4"), [m, G] = i.useState(null), [H, P] = i.useState(!1), [D, Z] = i.useState(!1), [te, oe] = i.useState(""), [Y, X] = i.useState(), Q = i.useRef(), U = w === "local-render", ae = !!g?.runLocalFfmpegExport, q = U ? g?.runLocalFfmpegExport : void 0, J = na(s, t && q ? g?.resolveMediaPlaybackUrl : void 0), [x, ne] = i.useState(), pe = x === s.revision;
  i.useEffect(() => {
    ne(void 0), X(void 0);
  }, [t, s.id, U]);
  const W = J.pending || J.empty || !!J.missing.length && !pe, C = j === "prores_ks" ? "mov" : R, z = i.useMemo(() => ({
    videoCodec: j,
    container: C,
    audioCodec: j === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${s.revision}.${C}`
  }), [C, s.revision, j]), re = j === "prores_ks" && M, fe = i.useMemo(
    () => ia(s, w, {
      otio: { includeTakeCandidates: $ },
      fcpxml: { includeSubtitles: O, mediaPathMode: p },
      localRender: z,
      alphaMode: re ? "straight" : "none",
      outputDir: u,
      overlayAssets: n,
      // Only the main process can supply authorized media and temporary stills.
      provider: q ? null : N
    }),
    [
      s,
      w,
      q,
      $,
      O,
      p,
      z,
      re,
      u,
      n,
      N
    ]
  ), [ce, ye] = i.useState(
    null
  ), [Ce, we] = i.useState(!1);
  i.useEffect(() => {
    if (!t || q || w !== "local-render" || !h || n) {
      ye(null), we(!1);
      return;
    }
    let _ = !1;
    const K = typeof AbortController < "u" ? new AbortController() : null;
    return ye(null), we(!0), oa(s, w, {
      otio: { includeTakeCandidates: $ },
      fcpxml: { includeSubtitles: O, mediaPathMode: p },
      localRender: z,
      alphaMode: re ? "straight" : "none",
      outputDir: u,
      captureOverlayAssets: h,
      ...K ? { signal: K.signal } : {},
      provider: N
    }).then((ue) => {
      _ || K?.signal.aborted || ye(ue);
    }).catch(() => {
      _ || K?.signal.aborted || ye(null);
    }).finally(() => {
      _ || K?.signal.aborted || we(!1);
    }), () => {
      _ = !0, K?.abort();
    };
  }, [
    t,
    s,
    w,
    $,
    O,
    p,
    z,
    q,
    re,
    u,
    n,
    h,
    N
  ]);
  const se = ce ?? fe;
  i.useEffect(() => g?.onLocalFfmpegExportProgress?.(({ jobId: _, percent: K }) => {
    Q.current?.id === _ && Number.isFinite(K) && G((ue) => ue === null ? null : Math.max(ue, Math.min(K, 100)));
  }), [g]);
  const je = async () => {
    if (!(!v || D)) {
      Z(!0), oe("");
      try {
        U ? (await v(w, {
          localRender: z,
          alphaMode: re ? "straight" : "none",
          outputDir: u,
          overlayAssets: n
        }), oe("已生成离线导出方案。")) : await v(w);
      } catch {
        oe("无法保存导出方案，请重试。");
      } finally {
        Z(!1);
      }
    }
  }, V = () => {
    Q.current && (P(!0), Q.current.abort.abort(), g?.cancelLocalFfmpegExport?.(Q.current.id).catch(() => {
    }));
  }, le = async () => {
    if (!q || Q.current || W) return;
    const _ = crypto.randomUUID(), K = new AbortController();
    Q.current = { id: _, abort: K }, G(0), X(void 0);
    try {
      const ue = {
        ...z,
        container: C,
        videoCodec: j,
        outputFileName: z.outputFileName,
        audioCodec: z.audioCodec,
        width: s.settings.width,
        height: s.settings.height,
        fps: s.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, Ee = n ?? await h?.(s, ue, { outputDir: u, signal: K.signal });
      K.signal.throwIfAborted(), X(await q({
        jobId: _,
        project: s,
        spec: ue,
        overlayAssets: Ee,
        includeSubtitles: O,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: pe && !!J.missing.length,
        alphaMode: re ? "straight" : "none"
      }));
    } catch (ue) {
      X(K.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: ue instanceof Error ? ue.message : "导出失败。" });
    } finally {
      Q.current = void 0, G(null), P(!1);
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
                      d.length,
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
                        className: `badge ${q && W ? "" : se.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: q && W ? J.pending ? "检查素材" : "待绑定素材" : se.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    S && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: S,
                        disabled: m !== null,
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
                children: la.map((_) => {
                  const K = _.format === w;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": K,
                      className: `btn ${K ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        b(_.format), oe("");
                      },
                      disabled: m !== null || D,
                      children: _.format === "local-render" ? "MP4 / MOV" : _.label
                    },
                    _.format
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
                        checked: $,
                        onChange: (_) => T(_.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  q && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: O,
                          disabled: m !== null,
                          onChange: (_) => A(_.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    J.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !J.pending && !!J.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        J.missing.map((_) => _.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: pe,
                            disabled: m !== null,
                            onChange: (_) => ne(_.target.checked ? s.revision : void 0)
                          }
                        ),
                        " ",
                        J.draftLabel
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
                          onChange: (_) => A(_.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: rt,
                          value: p,
                          onChange: (_) => k(
                            _.target.value === "absolute" ? "absolute" : "relative"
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
                  U && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: rt,
                          value: C,
                          disabled: j === "prores_ks" || m !== null,
                          onChange: (_) => F(_.target.value === "mov" ? "mov" : "mp4"),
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
                          style: rt,
                          value: j,
                          disabled: m !== null,
                          onChange: (_) => y(
                            _.target.value
                          ),
                          children: Oa.map((_) => /* @__PURE__ */ e.jsx("option", { value: _.value, children: _.label }, _.value))
                        }
                      )
                    ] }),
                    j === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: M,
                          disabled: m !== null,
                          onChange: (_) => E(_.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !U && se.metrics.map((_) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                _.label,
                ": ",
                _.value
              ] }, _.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                se.fileName
              ] })
            ] }),
            (U ? !ae : se.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: U ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : se.warnings.map((_, K) => /* @__PURE__ */ e.jsx("div", { children: _ }, K))
              }
            ),
            se.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: U ? "导出参数无效，请检查项目和所选格式。" : se.validationIssues.map((_, K) => /* @__PURE__ */ e.jsx("div", { children: _ }, K))
              }
            ),
            !U && /* @__PURE__ */ e.jsx(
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
                children: se.content
              }
            ),
            q && m !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: m, max: 100 }),
              " ",
              m,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: H, onClick: V, children: H ? "正在取消…" : "取消导出" })
            ] }),
            q && Y && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: Y.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: Y.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (Y.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                Y.durationSeconds.toFixed(2),
                " 秒 · ",
                Y.width,
                " × ",
                Y.height
              ] }),
              g?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                g?.revealExportedFile?.(Y.outputPath).catch((_) => {
                  X({ ok: !1, code: "REVEAL_FAILED", message: _ instanceof Error ? _.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : Y.message }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: te ? /* @__PURE__ */ e.jsx("span", { role: "status", children: te }) : U ? ae ? "桌面端视频导出" : "离线导出方案" : `${se.title} (${se.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: q ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: W || !se.validationValid || m !== null,
                      onClick: () => void le(),
                      children: [
                        "导出 ",
                        C.toUpperCase()
                      ]
                    }
                  ) : v && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !se.validationValid || D || Ce,
                      onClick: () => void je(),
                      children: U ? "生成离线导出方案" : `生成 ${w.toUpperCase()} 导出方案`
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
const ut = {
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
function Ot(s, t) {
  const a = t && Object.hasOwn(St, t) ? St[t] : void 0;
  return s === void 0 || s > 100 || !a ? "报价未知" : `$${s}/${a}`;
}
const Aa = [void 0, "video", "image", "audio", "3d"], at = { limit: 5, includePricing: !0 }, $a = Object.entries(Vt).map(([s, t]) => `$${t.toFixed(2)}/s ${s}`).join(" · ");
function At({ endpointId: s }) {
  const t = mt(s);
  return t ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: $a }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      t !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Zt,
        "s 长镜头"
      ] }),
      (t === "reference-to-video" || t === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Da(s, t) {
  const a = t.endpointId;
  if (s.enabledModelIds.includes(a))
    return {
      enabledModelIds: s.enabledModelIds.filter((n) => n !== a),
      customFalEndpoints: s.customFalEndpoints.filter((n) => n.modelId !== a)
    };
  const d = Et.some((n) => n.modelId === a) || s.customFalEndpoints.some((n) => n.modelId === a), u = {
    modelId: a,
    displayName: t.displayName,
    modality: t.modality,
    category: t.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: t.category === "image-to-video",
    ...t.unitPriceUsd !== void 0 ? { unitPriceUsd: t.unitPriceUsd } : {},
    pricingUnit: t.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Kt(t.unitPriceUsd, t.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: t.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...s.enabledModelIds, a],
    customFalEndpoints: d ? s.customFalEndpoints : [...s.customFalEndpoints, u]
  };
}
function Pa({ search: s, modelPool: t, updateModelPool: a }) {
  const [d, u] = i.useState(""), [n, h] = i.useState(at), [N, S] = i.useState(() => ({
    result: it(at),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: v } = N, [g, w] = i.useState(!1);
  return i.useEffect(() => {
    let b = !0;
    const $ = s ?? it;
    return w(!0), Promise.resolve().then(() => $(n)).catch(() => it(n)).then((T) => {
      b && (S((O) => {
        const A = !!n.cursor && O.result.source === T.source, p = new Set(A ? O.visitedCursors : []);
        n.cursor && p.add(n.cursor);
        const k = new Map(A ? O.result.models.map((y) => [y.endpointId, y]) : []);
        for (const y of T.models.slice(0, n.limit ?? 10)) k.set(y.endpointId, y);
        const j = T.hasMore && T.nextCursor && !p.has(T.nextCursor) ? T.nextCursor : null;
        return {
          result: { ...T, models: [...k.values()], nextCursor: j, hasMore: j !== null },
          visitedCursors: p
        };
      }), w(!1));
    }), () => {
      b = !1;
    };
  }, [n, s]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (b) => {
      b.preventDefault(), h({ ...at, q: d.trim(), modality: n.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Aa.map((b) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${n.modality === b ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": n.modality === b,
          onClick: () => h({ ...at, q: d.trim(), modality: b }),
          children: b ? ut[b] : "全部"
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
          value: d,
          onChange: (b) => u(b.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: g ? "正在搜索…" : v.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      v.models.map((b) => {
        const $ = t.enabledModelIds.includes(b.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${b.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: b.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: b.endpointId, children: b.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: ut[b.modality] }),
            b.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: b.licenseType }),
            !mt(b.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Ot(b.unitPriceUsd, b.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(At, { endpointId: b.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => a(Da(t, b)),
              children: $ ? "移出" : "加入并启用"
            }
          )
        ] }) }, b.endpointId);
      }),
      !g && v.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    v.hasMore && v.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: g,
        onClick: () => h({ ...n, cursor: v.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function Ra(s) {
  return s.ready ? "已就绪" : s.skillInstalled ? "仅 Skill 已装" : s.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function La({ probe: s, copyText: t }) {
  const [a, d] = i.useState(0), [u, n] = i.useState(), [h, N] = i.useState();
  i.useEffect(() => {
    if (!s) return;
    let v = !0;
    return n(void 0), Promise.resolve().then(() => s()).then(
      (g) => {
        v && n(g.engines);
      },
      () => {
        v && n(null);
      }
    ), () => {
      v = !1;
    };
  }, [s, a]), i.useEffect(() => {
    if (!h) return;
    const v = setTimeout(() => N(void 0), 2e3);
    return () => clearTimeout(v);
  }, [h]);
  const S = async (v) => {
    let g = !1;
    try {
      t ? g = await t(v) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(v), g = !0);
    } catch {
    }
    N({ copied: g });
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
          onClick: () => d((v) => v + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !s && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    s && u === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    Gt.map((v) => {
      const g = s ? u?.find(({ engineId: w }) => w === v.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: v.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: v.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          s && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${g?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: g ? Ra(g) : u === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: v.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: v.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${v.engineId}`,
              "aria-label": `复制 ${v.displayName} 安装命令`,
              onClick: () => void S(v.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, v.engineId);
    }),
    !u?.some(({ ready: v }) => v) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: qt }),
    h && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${h.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: h.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const Fa = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], dt = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, ct = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", za = 6e4, wt = /* @__PURE__ */ new Set([
  "fal",
  "runway",
  "flux",
  "kling"
]);
function Ba(s, t) {
  if (s === "veo")
    return {
      text: "暂不支持 API 查余额",
      tone: "muted",
      hintZh: t?.lastBalance?.hintZh
    };
  if (s === "comfyui")
    return {
      text: "本地免费 ($0.00)",
      tone: "ok",
      hintZh: t?.lastBalance?.hintZh
    };
  const a = t?.lastBalance;
  if (!a)
    return { text: "暂未获取到余额", tone: "muted" };
  switch (a.status) {
    case "available":
      return { text: a.formattedLabel, tone: "ok", hintZh: a.hintZh };
    case "permission_required":
      return {
        text: a.formattedLabel || "余额查询需 billing 权限",
        tone: "warn",
        hintZh: a.hintZh
      };
    case "invalid_key":
      return {
        text: a.formattedLabel || "密钥无效或已失效",
        tone: "error",
        hintZh: a.hintZh
      };
    case "unsupported":
      return { text: a.formattedLabel, tone: "muted", hintZh: a.hintZh };
    case "network_error":
    case "unavailable":
    default:
      return { text: "暂未获取到余额", tone: "muted", hintZh: a.hintZh };
  }
}
function Ua(s) {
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
function xs({
  open: s,
  locale: t,
  modelPoolConfig: a = Wt,
  budgetGuard: d = _t,
  costLedger: u = [],
  cycleSpentUsd: n,
  currentRunSpentUsd: h = 0,
  initialVaultRecords: N,
  initialEncryptionAvailable: S = !1,
  onClose: v,
  onUpdateModelPool: g,
  onUpdateBudgetGuard: w,
  onListVaultSecrets: b,
  onSearchFalModels: $,
  onProbeExternalCodeVideoEngines: T,
  onCopyText: O,
  onUpsertVaultSecret: A,
  onDeleteVaultSecret: p,
  onVerifyVaultSecret: k,
  onFetchVaultProviderBalance: j,
  onVaultRecordsChange: y,
  onOpenOrcaDiagnostics: M
}) {
  const [E, R] = i.useState("fal"), [F, m] = i.useState(N ?? []), [G, H] = i.useState(
    S
  ), [P, D] = i.useState(""), [Z, te] = i.useState(!1), [oe, Y] = i.useState(!1), [X, Q] = i.useState(!1), [U, ae] = i.useState(null), q = i.useRef(/* @__PURE__ */ new Set()), J = i.useRef(y);
  J.current = y;
  const x = !!(b && A), ne = x && G, [pe, W] = i.useState(!1), [C, z] = i.useState(""), [re, fe] = i.useState(""), [ce, ye] = i.useState(
    "video"
  ), [Ce, we] = i.useState("0.28"), [se, je] = i.useState(
    null
  ), [V, le] = i.useState(
    d.runCostCapUsd.toFixed(2)
  ), [_, K] = i.useState(
    d.projectCostCapUsd.toFixed(2)
  ), [ue, Ee] = i.useState(
    d.cycleCostCapUsd.toFixed(2)
  ), [Me, Ae] = i.useState(
    d.cyclePeriod
  ), [Be, Ue] = i.useState(null), [Ze, $e] = i.useState(
    a.allowAllProviderModels === !1
  ), he = a.allowAllProviderModels !== !1;
  i.useEffect(() => {
    $e(!he);
  }, [he]), i.useEffect(() => {
    le(d.runCostCapUsd.toFixed(2)), K(d.projectCostCapUsd.toFixed(2)), Ee(d.cycleCostCapUsd.toFixed(2)), Ae(d.cyclePeriod);
  }, [
    d.runCostCapUsd,
    d.projectCostCapUsd,
    d.cycleCostCapUsd,
    d.cyclePeriod
  ]), i.useEffect(() => {
    if (!s) {
      Q(!1), q.current.clear();
      return;
    }
    if (!b) {
      Q(!0);
      return;
    }
    let r = !0;
    return Q(!1), b().then((L) => {
      r && (H(L.encryptionAvailable), m(L.records), J.current?.(L.records));
    }).catch(() => {
    }).finally(() => {
      r && Q(!0);
    }), () => {
      r = !1;
    };
  }, [s, b]);
  const be = (r, L) => {
    m((B) => {
      const ee = B.find((xe) => xe.providerId === r), ge = L(ee), me = ge ? [...B.filter((xe) => xe.providerId !== r), ge] : B.filter((xe) => xe.providerId !== r);
      return queueMicrotask(() => {
        J.current?.(me);
      }), me;
    });
  };
  i.useEffect(() => {
    if (!s || !X || !j || !wt.has(E)) return;
    const r = F.find((me) => me.providerId === E);
    if (!r || r.verifyStatus !== "ok") return;
    const L = r.lastBalance?.checkedAtIso ? Date.parse(r.lastBalance.checkedAtIso) : Number.NaN;
    if (!!r.lastBalance && Number.isFinite(L) && Date.now() - L <= za) return;
    const ee = `${E}:${r.lastVerifiedAtIso ?? ""}`;
    if (q.current.has(ee)) return;
    q.current.add(ee);
    let ge = !0;
    return Y(!0), j(E).then((me) => {
      if (!ge) return;
      const xe = me.lastBalance ?? me.balance;
      be(E, (Le) => me.record ? me.record : Le ? { ...Le, lastBalance: xe } : null);
    }).catch(() => {
    }).finally(() => {
      ge && Y(!1);
    }), () => {
      ge = !1;
    };
  }, [
    s,
    X,
    E,
    F,
    j
  ]);
  const De = i.useMemo(
    () => Yt(
      a.customFalEndpoints,
      Et
    ),
    [a.customFalEndpoints]
  ), Te = i.useMemo(
    () => Xt(u),
    [u]
  ), de = Math.max(n ?? 0, Te), Ie = i.useMemo(
    () => Qt({
      budgetGuard: d,
      runSpentUsd: h,
      projectSpentUsd: Te,
      cycleSpentUsd: de
    }),
    [d, h, Te, de]
  );
  if (!s) return null;
  const ke = F.find((r) => r.providerId === E) ?? null, ve = async () => {
    if (!b) return;
    const r = await b();
    H(r.encryptionAvailable), m(r.records), J.current?.(r.records);
  }, Re = async (r = E) => {
    if (j) {
      Y(!0);
      try {
        const L = await j(r), B = L.lastBalance ?? L.balance;
        be(r, (ee) => L.record ? L.record : ee ? { ...ee, lastBalance: B } : null);
      } catch {
      } finally {
        Y(!1);
      }
    }
  }, He = async () => {
    if (!ne || !A) return;
    const r = P.trim();
    if (!r) {
      ae("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    te(!0), ae(null);
    try {
      const L = await A({
        providerId: E,
        rawApiKey: r
      });
      D(""), ae(L.messageZh), L.ok && L.record ? be(L.record.providerId, () => L.record) : await ve();
    } finally {
      te(!1);
    }
  }, Ve = async () => {
    if (!k) {
      ae("当前预览环境未连接连通性测试通道。");
      return;
    }
    te(!0), ae(null);
    try {
      const r = await k(E);
      ae(r.messageZh);
      const L = r.record?.lastBalance ?? r.lastBalance;
      if (r.record) {
        const B = L ? { ...r.record, lastBalance: L } : r.record;
        be(B.providerId, () => B);
      } else
        await ve();
      r.ok && !L && j && wt.has(E) && await Re(E);
    } finally {
      te(!1);
    }
  }, _e = async () => {
    if (p) {
      te(!0), ae(null);
      try {
        await p(E), be(E, () => null), D(""), ae(`已清除 ${E} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        te(!1);
      }
    }
  }, Ke = (r) => {
    const B = a.enabledModelIds.includes(r) ? a.enabledModelIds.filter((ee) => ee !== r) : [...a.enabledModelIds, r];
    g({ enabledModelIds: B });
  }, Ge = () => {
    je(null);
    const r = C.trim().toLowerCase();
    if (!Jt(r)) {
      je(
        `端点 ID 格式需为 ${ct}。`
      );
      return;
    }
    const L = Number(Ce);
    if (!Number.isFinite(L) || L < 0 || L > 100) {
      je("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const B = ea.parse({
      modelId: r,
      displayName: re.trim() || `自定义 · ${r}`,
      modality: ce,
      isCustomEndpoint: !0,
      supportsImageToVideo: ce === "video",
      estimatedUnitCostUsd: L,
      typicalLatencySec: ce === "video" ? 30 : 6,
      strengthTags: ce === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), ee = [
      ...a.customFalEndpoints.filter(
        (me) => me.modelId !== B.modelId
      ),
      B
    ], ge = a.enabledModelIds.includes(B.modelId) ? a.enabledModelIds : [...a.enabledModelIds, B.modelId];
    g({
      customFalEndpoints: ee,
      enabledModelIds: ge
    }), z(""), fe(""), W(!1);
  }, qe = (r) => {
    g(r === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : r === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, We = () => {
    const r = Number(V), L = Number(_), B = Number(ue), ee = ta.safeParse({
      ...d,
      runCostCapUsd: r,
      projectCostCapUsd: L,
      cycleCostCapUsd: B,
      cyclePeriod: Me,
      autoFallbackToAskOnCap: !0
    });
    if (!ee.success) {
      Ue({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    w(ee.data), Ue({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${ee.data.runCostCapUsd.toFixed(2)} / 工程 $${ee.data.projectCostCapUsd.toFixed(2)} / ${dt[ee.data.cyclePeriod]} $${ee.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Oe = a.defaultDispatchMode === "single" ? "single" : a.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Ne = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Ie.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Ie.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${dt[Ie.cyclePeriod]}）`,
      usage: Ie.cycle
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
              onClick: v,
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
                      children: x ? G ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                x && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Fa.map((r) => {
                    const L = F.find((B) => B.providerId === r.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": E === r.id,
                        "data-testid": `vault-provider-tab-${r.id}`,
                        className: `ovs-provider-tab ${E === r.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          R(r.id), D(""), ae(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: r.labelZh }),
                          L && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      r.id
                    );
                  }) }),
                  (() => {
                    const r = Ba(
                      E,
                      ke
                    ), L = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${r.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: r.hintZh,
                          children: oe ? "查询余额中…" : r.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !j || Z || oe,
                          onClick: () => void Re(),
                          children: "刷新余额"
                        }
                      )
                    ] });
                    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      ke ? /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-vault-stored-row",
                          "data-testid": `vault-stored-record-${ke.providerId}`,
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                              /* @__PURE__ */ e.jsx(
                                "code",
                                {
                                  className: "ovs-masked-key-preview",
                                  "data-testid": "vault-masked-preview",
                                  children: ke.maskedPreview
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: ke.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-status-cluster", children: [
                              (() => {
                                const B = Ua(
                                  ke.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${B.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: B.text
                                  }
                                );
                              })(),
                              L
                            ] })
                          ]
                        }
                      ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-row ovs-vault-empty-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "ovs-vault-empty-hint", children: [
                          "当前未配置 ",
                          E,
                          " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                        ] }),
                        L
                      ] }),
                      ke?.lastBalance?.status === "permission_required" && r.hintZh && /* @__PURE__ */ e.jsx(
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
                        placeholder: E === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${E} API Key（硬件加密，永不写入工程文件）`,
                        value: P,
                        disabled: !ne || Z,
                        onChange: (r) => D(r.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !ne || Z,
                        onClick: () => void He(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !k || Z,
                        onClick: () => void Ve(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !p || Z || !ke,
                        onClick: () => void _e(),
                        children: "清除"
                      }
                    )
                  ] }),
                  U && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: U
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
                          "aria-pressed": he,
                          className: `ovs-mode-pill ${he ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => g({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !he,
                          className: `ovs-mode-pill ${he ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => g({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                he && /* @__PURE__ */ e.jsx(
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
                        checked: a.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (r) => g({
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
                          className: `ovs-mode-pill ${Oe === r.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => qe(r.id),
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
                    open: Ze,
                    onToggle: (r) => $e(r.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        De.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: De.map((r) => {
                        const L = mt(r.modelId), B = a.enabledModelIds.includes(
                          r.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${B ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${r.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: B,
                                  onChange: () => Ke(r.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: r.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    ut[r.modality],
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
                                  !L && /* @__PURE__ */ e.jsxs("span", { children: [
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
                                /* @__PURE__ */ e.jsx(At, { endpointId: r.modelId })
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
                      "aria-label": `添加自定义模型：${ct}`,
                      onClick: () => {
                        W((r) => !r), je(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: he ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${a.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${a.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
                ] }),
                pe && /* @__PURE__ */ e.jsxs(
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
                          placeholder: ct,
                          value: C,
                          onChange: (r) => z(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: re,
                          onChange: (r) => fe(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: ce,
                          onChange: (r) => ye(r.target.value),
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
                          value: Ce,
                          onChange: (r) => we(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Ge,
                          children: "确认添加"
                        }
                      ),
                      se && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: se })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Pa,
            {
              search: $,
              modelPool: a,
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
                      children: ["daily", "weekly", "monthly"].map((r) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${r}`,
                          className: `ovs-mode-pill ${Me === r ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ae(r),
                          children: dt[r]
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
                        value: V,
                        onChange: (r) => le(r.target.value)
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
                        value: _,
                        onChange: (r) => K(r.target.value)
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
                        value: ue,
                        onChange: (r) => Ee(r.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: We,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Be && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Be.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Be.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Ne.map(({ key: r, labelZh: L, usage: B }) => {
                  const ee = Math.min(100, Math.round(B.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${r}`,
                      "data-tone": B.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: L }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            B.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            B.capUsd.toFixed(2),
                            " · 剩余 $",
                            B.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${B.tone}`,
                            style: { width: `${ee}%` }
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
          /* @__PURE__ */ e.jsx(La, { probe: T, copyText: O }),
          M && /* @__PURE__ */ e.jsxs(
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
                    onClick: M,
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
function vs({
  open: s,
  locale: t,
  discoveredBots: a,
  defaultResponderBotId: d,
  probeDurationMs: u,
  refreshing: n = !1,
  statusMessage: h = null,
  statusTone: N = "info",
  handoffPromptText: S = null,
  autoExpandPrompt: v = !1,
  onClose: g,
  onRefresh: w,
  onAuthorizeBot: b,
  onSetDefaultLead: $,
  onProposeNewBot: T,
  onCopyPrompt: O,
  onOpenRoleSoulEditor: A
}) {
  const [p, k] = i.useState(!1), [j, y] = i.useState(!1), [M, E] = i.useState(v), [R, F] = i.useState(v);
  v && !R ? (F(!0), E(!0)) : !v && R && F(!1);
  const [m, G] = i.useState("idle"), [H, P] = i.useState("VideoDirectorBot"), [D, Z] = i.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (i.useEffect(() => {
    G("idle");
  }, [S]), !s) return null;
  const te = Array.isArray(a) ? a : [], oe = te.filter((x) => x.origin === "orca_real_bot"), Y = oe.filter(
    (x) => x.linkState === "linked_ready" || x.linkState === "needs_mcp_setup"
  ), X = oe.filter(
    (x) => x.linkState === "capable_unbound"
  ), Q = oe.filter(
    (x) => x.linkState === "unrelated_hidden"
  ), U = te.filter(
    (x) => x.origin === "builtin_local_perspective"
  ), ae = (x) => {
    x.preventDefault();
    const ne = H.trim(), pe = D.trim();
    !ne || !pe || (G("idle"), T(ne, pe));
  }, q = async () => {
    if (!S || !O) return;
    let x = !1;
    try {
      x = !!await O(S);
    } catch {
      x = !1;
    }
    x ? G("copied") : (G("failed"), E(!0));
  }, J = (x) => {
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
                disabled: n,
                onClick: w,
                children: n ? "刷新中…" : "刷新发现"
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
        h && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${N}`,
            role: N === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": N,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: h }),
              S && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": M,
                    onClick: () => E((x) => !x),
                    children: M ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                M && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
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
                      className: m === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": m,
                      onClick: () => {
                        q();
                      },
                      children: m === "copied" ? "已重新复制 ✓" : m === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: Y.length })
                ] }),
                Y.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: U.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Y.map((x) => {
                  const ne = x.botId === d, pe = x.linkState === "linked_ready" && !x.paused;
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
                              className: `aio-status-dot ${pe ? "dot-ok" : x.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
                              J(x),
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
                              onClick: () => $(x.botId),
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
                          A && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${x.botId}`,
                              onClick: () => A(x.botId, "soul"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: X.length })
                ] }),
                X.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: X.map((x) => /* @__PURE__ */ e.jsxs(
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
                            J(x),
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
                        Q.length,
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
                    children: Q.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Q.map((x) => /* @__PURE__ */ e.jsxs(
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
                                J(x),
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
            onSubmit: ae,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: H,
                    onChange: (x) => P(x.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: D,
                    onChange: (x) => Z(x.target.value)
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
          A && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-headless-client-team-btn",
              onClick: () => A(void 0, "create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }) })
      ] })
    }
  );
}
const Ha = Object.freeze([]), It = Object.freeze({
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
function Va(s) {
  return s.hasVideoStudioMcp || s.installedOvsSkills.length > 0 || !!s.soulCapabilityTag || s.linkState === "linked_ready" || s.linkState === "capable_unbound" || s.linkState === "needs_mcp_setup";
}
function Za(s) {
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
function Pe(s, t, a) {
  if (t.length === 0) return "";
  if (a && t.includes(a))
    return a;
  const d = new Set(t), u = s.filter((n) => d.has(n.botId));
  return u.find((n) => n.hasVideoStudioMcp)?.botId ?? u[0]?.botId ?? t[0] ?? "";
}
function st(s) {
  return s.filter((t) => !t.isRemoteHost && Va(t)).map((t) => t.botId);
}
function gs({
  open: s,
  initialTab: t = "import-group",
  locale: a,
  provisioningMode: d,
  existingGroups: u,
  discoveredBots: n = Ha,
  loadingGroups: h = !1,
  busy: N = !1,
  provisioningResult: S = null,
  statusMessage: v = null,
  statusTone: g = "info",
  errorMessage: w = null,
  autoExpandPrompt: b = !1,
  onClose: $,
  onRefreshGroups: T,
  onImportGroup: O,
  onProvisionTemplate: A,
  onRefreshTemplateStatus: p,
  onCopyGuidedSetup: k
}) {
  const j = i.useMemo(
    () => u.filter((l) => l.groupKind !== "custom_bots"),
    [u]
  ), y = i.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const c of n)
      c.origin === "orca_real_bot" && !l.has(c.botId) && l.set(c.botId, Za(c));
    for (const c of u)
      for (const I of c.members)
        l.has(I.botId) || l.set(I.botId, I);
    return Array.from(l.values());
  }, [n, u]), M = j.length > 0, E = j.find((l) => l.isVideoStudioCapable !== !1) ?? j[0] ?? null, [R, F] = i.useState(t), [m, G] = i.useState(
    () => M ? "orca-group" : "custom-bots"
  ), [H, P] = i.useState(!1), [D, Z] = i.useState("all"), [te, oe] = i.useState(
    () => E?.groupId ?? ""
  ), [Y, X] = i.useState(
    () => M && E ? E.members.map((l) => l.botId) : st(y)
  ), [Q, U] = i.useState(() => {
    const l = M && E ? E.members.map((I) => I.botId) : st(y), c = M && E ? E.members : y;
    return Pe(c, l, "");
  }), [ae, q] = i.useState(!1), [J, x] = i.useState(""), [ne, pe] = i.useState("ai-ad-4bot-crew"), W = i.useMemo(
    () => Je.find(
      (l) => l.templateId === ne
    ) ?? Je[0],
    [ne]
  ), [C, z] = i.useState(
    W.defaultGroupName
  ), [re, fe] = i.useState(""), [ce, ye] = i.useState(
    () => W.members.map((l) => l.roleKey)
  ), [Ce, we] = i.useState(
    () => Object.fromEntries(
      W.members.map((l) => [l.roleKey, l.defaultName])
    )
  ), [se, je] = i.useState(
    () => W.members.find((l) => l.isDefaultLead)?.roleKey ?? W.members[0].roleKey
  ), [V, le] = i.useState(!1), [_, K] = i.useState(b), [ue, Ee] = i.useState(b);
  b && !ue ? (Ee(!0), K(!0)) : !b && ue && Ee(!1);
  const [Me, Ae] = i.useState(
    "idle"
  );
  i.useEffect(() => {
    s && (F(t), P(!1));
  }, [s, t]);
  const Be = i.useMemo(() => {
    const l = j.map((I) => `${I.groupId}:${I.members.map((ie) => ie.botId).join(",")}`).join("|"), c = y.map((I) => I.botId).join(",");
    return `${l}::${c}`;
  }, [j, y]);
  i.useEffect(() => {
    if (!H) {
      const l = j.length > 0 ? "orca-group" : "custom-bots";
      if (G(l), l === "orca-group") {
        const c = j.find((I) => I.groupId === te) ?? j.find((I) => I.isVideoStudioCapable !== !1) ?? j[0];
        if (c) {
          oe(c.groupId);
          const I = c.members.map((ie) => ie.botId);
          X(I), U(
            (ie) => Pe(c.members, I, ie)
          );
        }
      } else {
        const c = st(y);
        X(c), U(
          (I) => Pe(y, c, I)
        );
      }
    }
  }, [Be, H]);
  const Ue = (l) => {
    const c = Je.find(
      (I) => I.templateId === l
    );
    c && (pe(c.templateId), z(c.defaultGroupName), ye(c.members.map((I) => I.roleKey)), we(
      Object.fromEntries(c.members.map((I) => [I.roleKey, I.defaultName]))
    ), je(
      c.members.find((I) => I.isDefaultLead)?.roleKey ?? c.members[0].roleKey
    ), Ae("idle"));
  }, Ze = (l) => {
    ye((c) => {
      if (c.includes(l)) {
        if (c.length <= 1) return c;
        const I = c.filter((ie) => ie !== l);
        return se === l && I[0] && je(I[0]), I;
      }
      return [...c, l];
    });
  };
  if (!s) return null;
  const $e = j.filter(
    (l) => l.isVideoStudioCapable !== !1
  ), he = j.filter(
    (l) => l.isVideoStudioCapable === !1
  ), be = J.trim().toLowerCase(), De = be ? he.map((l) => ({
    ...l,
    members: l.members.filter(
      (c) => c.displayName.toLowerCase().includes(be) || c.specialtySummary.toLowerCase().includes(be)
    )
  })).filter(
    (l) => l.name.toLowerCase().includes(be) || l.members.length > 0
  ) : he, Te = $e.length > 0 ? ae ? [...$e, ...De] : $e : ae ? De : [], de = Te.find((l) => l.groupId === te) ?? Te[0] ?? null, Ie = (l) => {
    if (P(!0), G(l), l === "custom-bots") {
      const c = st(y);
      X(c), U(Pe(y, c, ""));
    } else if (de) {
      const c = de.members.map((I) => I.botId);
      X(c), U(Pe(de.members, c, ""));
    }
  }, ke = (l) => {
    oe(l.groupId);
    const c = l.members.map((I) => I.botId);
    X(c), U(Pe(l.members, c, ""));
  }, ve = m === "orca-group" ? de?.members ?? [] : y, Re = m === "custom-bots" && D === "local" ? y.filter((l) => !l.isRemoteHost) : ve, He = new Set(Y), Ve = ve.filter(
    (l) => He.has(l.botId)
  ), _e = Ve.length, Ke = ve.length, Ge = ve.some((l) => !l.isRemoteHost), qe = ve.some((l) => l.isRemoteHost === !0), We = Ge && qe, Oe = (l) => {
    X((c) => {
      const I = c.includes(l), ie = I ? c.filter((Ye) => Ye !== l) : [...c, l];
      return I && Q === l ? U(Pe(ve, ie, "")) : !I && !Q && U(l), ie;
    });
  }, Ne = (l) => {
    X((c) => c.includes(l) ? c : [...c, l]), U(l);
  }, r = () => {
    const l = Re.map((c) => c.botId);
    X((c) => {
      const I = Array.from(/* @__PURE__ */ new Set([...c, ...l]));
      return U(
        (ie) => Pe(ve, I, ie)
      ), I;
    });
  }, L = () => {
    X([]), U("");
  }, B = () => {
    const l = ve.filter((c) => !c.isRemoteHost).map((c) => c.botId);
    X(l), U(
      (c) => Pe(ve, l, c)
    );
  }, ee = () => {
    if (_e === 0) return;
    const l = Ve.map((I) => I.botId), c = Q && l.includes(Q) ? Q : l[0] ?? null;
    if (m === "orca-group" && de) {
      O({
        groupId: de.groupId,
        groupName: de.name,
        memberBotIds: l,
        defaultResponderBotId: c
      });
      return;
    }
    O({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: l,
      defaultResponderBotId: c
    });
  }, ge = () => {
    const l = {};
    for (const I of ce) {
      const ie = (Ce[I] ?? "").trim();
      ie && (l[I] = ie);
    }
    const c = re.trim();
    Ae("idle"), A({
      templateId: W.templateId,
      groupName: C.trim() || W.defaultGroupName,
      selectedRoleKeys: [...ce],
      memberNameOverrides: l,
      defaultLeadRoleKey: se,
      ...c ? { worktreeSelector: c } : {}
    });
  }, me = () => {
    const l = W.members.filter((c) => ce.includes(c.roleKey)).map((c) => ({
      roleKey: c.roleKey,
      requestedName: (Ce[c.roleKey] ?? c.defaultName).trim(),
      isDefaultLead: c.roleKey === se
    }));
    p({
      templateId: W.templateId,
      groupName: C.trim() || W.defaultGroupName,
      memberRequests: l
    });
  }, xe = S?.botPromptText ?? S?.guidedGroupSetupPayload?.starterPromptZh ?? null, Le = async () => {
    if (!xe || !k) return;
    let l = !1;
    try {
      l = !!await k(xe);
    } catch {
      l = !1;
    }
    l ? Ae("copied") : (Ae("failed"), K(!0));
  }, Fe = S?.memberStatuses ?? [], ze = Fe.filter(
    (l) => l.state === "ready_linked" || l.state === "created_missing_mcp"
  ).length, o = Fe.length, f = j.length === 0 && y.length === 0, Qe = N ? "正在接入本工程…" : m === "orca-group" && de ? `导入「${de.name}」（${_e} 位成员）` : `接入已选 ${_e} 位 Bot`, pt = (l) => /* @__PURE__ */ e.jsxs(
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
                onClick: r,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: L,
                children: "清空"
              }
            ),
            We && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: B,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            _e,
            " / ",
            Ke,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Re.map((c) => {
          const I = He.has(c.botId), ie = I && c.botId === Q, Ye = c.hostLabel ?? (c.isRemoteHost ? "远端主机" : "本机");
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
                      onChange: () => Oe(c.botId)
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
                          children: Ye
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
                    className: `ovs-crown-btn ${ie ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${c.botId}`,
                    "aria-pressed": ie,
                    onClick: () => Ne(c.botId),
                    children: ie ? "★ 默认负责人" : "☆ 设为默认"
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
      "aria-label": a === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": d,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "ovs-team-wizard-title-row", children: /* @__PURE__ */ e.jsx("h3", { children: a === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup" }) }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接导入真实 Orca 协作群，或按 Bot 自由勾选专属成员" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-drawer-head-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-team-wizard-btn",
              "aria-label": "关闭",
              onClick: $,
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
              "aria-selected": R === "import-group",
              className: `ovs-wizard-tab-btn ${R === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => F("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": R === "create-template",
              className: `ovs-wizard-tab-btn ${R === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => F("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        v && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${g}`,
            role: g === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": g,
            children: v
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
        R === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${m === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": m === "orca-group",
                          onClick: () => Ie("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${m === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": m === "custom-bots",
                          onClick: () => Ie("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  m === "orca-group" && he.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    ae && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: J,
                        onChange: (l) => x(l.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": ae,
                        onClick: () => q((l) => !l),
                        children: ae ? "收起其他项目群组" : `展开其他项目群组 (${he.length})`
                      }
                    )
                  ] }),
                  m === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${D === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": D === "local",
                            onClick: () => Z("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${D === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": D === "all",
                            onClick: () => Z("all"),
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
                      onClick: T,
                      children: h ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              f ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => F("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : m === "orca-group" ? Te.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => Ie("custom-bots"),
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
                    children: Te.map((l) => {
                      const c = de?.groupId === l.groupId, I = l.hostLabel ?? (l.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${c ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${l.groupId}`,
                          "aria-pressed": c,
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
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: l.members.map((ie) => ie.displayName).join(" · ") })
                          ]
                        },
                        l.groupId
                      );
                    })
                  }
                ),
                de && pt(`成员勾选：${de.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: N || !de || _e === 0,
                    onClick: ee,
                    children: Qe
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                pt("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: N || _e === 0,
                    onClick: ee,
                    children: Qe
                  }
                ) })
              ] })
            ]
          }
        ),
        R === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: Je.map((l) => {
                    const c = l.templateId === W.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${c ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${l.templateId}`,
                        "aria-pressed": c,
                        onClick: () => Ue(l.templateId),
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
                  "aria-expanded": V,
                  onClick: () => le((l) => !l),
                  children: V ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              V && /* @__PURE__ */ e.jsxs(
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
                            value: re,
                            onChange: (l) => fe(l.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: W.members.map((l) => {
                      const c = ce.includes(l.roleKey), I = l.roleKey === se;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${c ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${l.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${l.roleKey}`,
                                checked: c,
                                onChange: () => Ze(l.roleKey)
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
                                    disabled: !c,
                                    value: Ce[l.roleKey] ?? l.defaultName,
                                    onChange: (ie) => we((Ye) => ({
                                      ...Ye,
                                      [l.roleKey]: ie.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !c,
                                    className: `ovs-crown-btn ${I ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${l.roleKey}`,
                                    onClick: () => je(l.roleKey),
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
                    disabled: N || ce.length === 0,
                    onClick: ge,
                    children: N ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: N,
                    onClick: me,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              Fe.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            ze,
                            " / ",
                            o
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Fe.map((l) => {
                      const c = It[l.state] ?? It.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${l.roleKey}`,
                          "data-approval-state": l.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: l.isDefaultLead ? `★ ${l.displayName}` : l.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${c.cls}`, children: c.label })
                          ]
                        },
                        l.roleKey
                      );
                    }) })
                  ]
                }
              ),
              xe && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": _,
                    onClick: () => K((l) => !l),
                    children: _ ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                _ && /* @__PURE__ */ e.jsxs(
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
                          children: xe
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: Me === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": Me,
                          onClick: () => {
                            Le();
                          },
                          children: Me === "copied" ? "已重新复制 ✓" : Me === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function js({
  open: s,
  locale: t,
  initialTab: a = "soul",
  bots: d,
  activeBotId: u = null,
  environmentId: n = "local",
  initialSoulState: h = null,
  onClose: N,
  onReadLocalBotSoul: S,
  onSaveLocalBotSoul: v,
  onMutateBotTools: g,
  onCreateClientHostedTeam: w
}) {
  const [b, $] = i.useState(a), [T, O] = i.useState(
    u ?? d[0]?.botId ?? ""
  ), [A, p] = i.useState(
    h
  ), [k, j] = i.useState(
    h?.editableBody ?? ""
  ), [y, M] = i.useState(
    h?.installedSkills ?? []
  ), [E, R] = i.useState(
    h?.hasVideoStudioMcp ?? !1
  ), [F, m] = i.useState(!1), [G, H] = i.useState(null), [P, D] = i.useState(null), [Z, te] = i.useState("OVS 创作团队"), [oe, Y] = i.useState("ovs-creative-team"), [X, Q] = i.useState("video-director"), [U, ae] = i.useState("分镜导演"), [q, J] = i.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (i.useEffect(() => {
    $(a);
  }, [a]), i.useEffect(() => {
    u && O(u);
  }, [u]), i.useEffect(() => {
    if (!(!s || b !== "soul" || !T || !S)) {
      if (h && h.botId === T) {
        p(h), j(h.editableBody), M(h.installedSkills), R(h.hasVideoStudioMcp);
        return;
      }
      m(!0), D(null), S({ botId: T, environmentId: n }).then((C) => {
        p(C), j(C.editableBody), M(C.installedSkills), R(C.hasVideoStudioMcp), !C.ok && C.error && D(C.error);
      }).catch((C) => {
        D(C instanceof Error ? C.message : String(C));
      }).finally(() => m(!1));
    }
  }, [s, b, T, n, S, h]), !s) return null;
  const x = et(k), ne = async (C) => {
    if (C.preventDefault(), D(null), H(null), x) {
      D(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (tt(k) || gt(k)) {
      D(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!A || !v)) {
      m(!0);
      try {
        const z = await v({
          botId: A.botId,
          editableBody: k,
          expectedRedLinesSha256: A.redLinesSha256,
          enabledSkills: y
        });
        z.ok ? H(z.messageZh) : D(z.messageZh);
      } catch (z) {
        D(z instanceof Error ? z.message : String(z));
      } finally {
        m(!1);
      }
    }
  }, pe = async () => {
    if (!(!T || !g)) {
      m(!0), D(null), H(null);
      try {
        const z = await g({
          environmentId: n,
          botId: T,
          action: E ? "rm" : "add",
          toolName: "video-studio"
        });
        z.ok ? (R(z.hasVideoStudioMcp), H(z.messageZh)) : D(z.messageZh);
      } catch (C) {
        D(C instanceof Error ? C.message : String(C));
      } finally {
        m(!1);
      }
    }
  }, W = async (C) => {
    if (C.preventDefault(), D(null), H(null), et(Z) || et(U) || et(q)) {
      D("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (tt(Z) || tt(U) || tt(q) || gt(q)) {
      D("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (w) {
      m(!0);
      try {
        const z = await w({
          teamId: oe.trim(),
          teamName: Z.trim(),
          environmentId: n,
          roles: [
            {
              roleSlug: X.trim(),
              displayName: U.trim(),
              purpose: q.trim(),
              skills: vt.map((re) => re.skillId)
            }
          ]
        });
        z.ok ? H(z.messageZh) : D(z.error ?? z.messageZh);
      } catch (z) {
        D(z instanceof Error ? z.message : String(z));
      } finally {
        m(!1);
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
              onClick: N,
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
              onClick: () => $("soul"),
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
              onClick: () => $("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        G && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: G }),
        P && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: P }),
        b === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (C) => void ne(C), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: T,
                onChange: (C) => O(C.target.value),
                children: d.map((C) => /* @__PURE__ */ e.jsxs("option", { value: C.botId, children: [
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
              E ? "已挂载" : "未挂载"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "soul-toggle-mcp-btn",
                disabled: F || !g,
                onClick: () => void pe(),
                children: E ? "移除 video-studio 工具" : "一键挂载 video-studio 工具"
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
              /* @__PURE__ */ e.jsx("code", { children: A?.redLinesSha256.slice(0, 12) || "—" })
            ] }),
            /* @__PURE__ */ e.jsx("pre", { className: "ovs-guided-prompt-pre", children: A?.lockedRedLines || "（当前 SOUL.md 未声明 ## Red Lines 区块）" })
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
                    onChange: (re) => {
                      M(
                        (fe) => re.target.checked ? [.../* @__PURE__ */ new Set([...fe, C.skillId])] : fe.filter((ce) => ce !== C.skillId)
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
              disabled: F || x || !A?.ok,
              children: F ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (C) => void W(C), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: Z,
                onChange: (C) => te(C.target.value)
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
                value: oe,
                onChange: (C) => Y(C.target.value)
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
                value: X,
                onChange: (C) => Q(C.target.value)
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
                value: U,
                onChange: (C) => ae(C.target.value)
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
                value: q,
                onChange: (C) => J(C.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: F || !w,
              children: F ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function Ka(s) {
  return aa[s === "director-bot" || s === "visual-grade-bot" || s === "audio-beat-bot" || s === "edit-export-bot" ? s : "director-bot"];
}
function Ns({
  open: s,
  locale: t,
  pendingPatches: a,
  pendingNeedsMeCards: d,
  activeExecutionPlan: u,
  conflictSessions: n,
  autoApprovePolicy: h,
  conflictAuditLog: N,
  rolledBackAuditIds: S,
  activeComparePatchId: v,
  activeCompareCandidateId: g,
  pendingNeedsMeDecisionIds: w,
  onClose: b,
  onAcceptPatch: $,
  onRejectPatch: T,
  onToggleComparePatch: O,
  onSelectNeedsMeOption: A,
  onFreeformNeedsMeReply: p,
  onToggleSplitCompareCandidate: k,
  onToggleAutoApprovePolicy: j,
  onRollbackConflictAudit: y
}) {
  if (!s) return null;
  const M = new Set(S), E = [...N].reverse().find((R) => !M.has(R.auditId));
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
        d.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: d.map((R) => {
              const F = R.conflictId ? n.find((m) => m.conflictId === R.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                ra,
                {
                  locale: t,
                  card: R,
                  activePlan: u,
                  conflictSession: F,
                  autoApprovePolicy: h,
                  conflictAuditLog: N,
                  rolledBackAuditIds: S,
                  activeCompareCandidateId: g,
                  actionPending: !!w?.has(R.decisionId),
                  onSelectOption: A,
                  onFreeformReply: p,
                  onToggleSplitComparePatch: k,
                  onToggleAutoApprovePolicy: j,
                  onRollbackConflictAudit: y
                },
                R.decisionId
              );
            })
          }
        ),
        E && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                E.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => y(E.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        a.length === 0 && d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: a.map((R) => {
          const F = Ka(R.authorBotId), m = v === R.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${R.patchId}`,
              style: { borderLeftColor: F.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${F.colorHex}26`,
                        color: F.colorHex,
                        borderColor: `${F.colorHex}66`
                      },
                      children: F.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: R.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${R.patchId}`,
                      onClick: () => $(R.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${m ? "aio-btn-active" : ""}`,
                      onClick: () => O(R.patchId),
                      children: m ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => T(R.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            R.patchId
          );
        }) })
      ]
    }
  );
}
export {
  is as A,
  os as C,
  ss as D,
  bs as E,
  ps as G,
  as as I,
  cs as M,
  ms as O,
  Ns as P,
  hs as S,
  js as T,
  kt as W,
  rs as a,
  ds as b,
  ls as c,
  ns as d,
  es as e,
  ts as f,
  us as g,
  xs as h,
  vs as i,
  gs as j,
  Ta as k,
  Ja as l,
  Qa as s
};
