/* Bundled offline from IcestoneTech/video-studio-core@1adff1550dc02ce9d2eb9abf0753c7d2e1d9f927 (@ovs/workbench-ui) */
import { aj as At, ak as Pt, al as $t, am as Dt, an as Ft, ao as zt, a1 as ht, ap as nt, ab as It, MATH_EXPLAINER_TEMPLATES as bt, aq as Lt, x as Rt, getMathExplainerTemplate as xt, ar as Bt, as as Ut, at as Vt, au as ut, av as Ht, aw as ot, ax as _t, ay as Kt, az as Gt, aA as Zt, ah as qt, ai as Wt, a7 as Yt, aB as Xt, aC as Qt, aD as Jt, aE as ea, aF as Ye, containsPlaintextApiCredential as Xe, DEFAULT_BUILTIN_OVS_SKILLS as vt, hasRedLinesHeading as Qe, hasUnclosedCodeFence as gt, _ as ta } from "./core-schema.js";
import { g as aa, u as sa, b as na, a as oa, S as ia, N as la } from "./workbench-components.js";
import { r as l, j as e } from "./react-vendor.js";
import { o as Et, s as Ne, a as jt, d as ra, n as da } from "./zod-vendor.js";
import { o as it, M as Nt, P as ft, m as yt, g as ca, n as ma } from "./ovs-engines.js";
const Ct = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], ua = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, pa = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function ha(s) {
  return At(s) || ua.test(s);
}
const ba = Et({
  timecode: Ne().trim().min(1).max(40).optional(),
  label: Ne().trim().min(1).max(240)
}).strict(), xa = Et({
  title: Ne().trim().min(1).max(160),
  lutLabel: Ne().trim().min(1).max(120).optional(),
  lutId: Ne().trim().min(1).max(80).optional(),
  bpm: da().finite().positive().max(300).optional(),
  pacing: Ne().trim().min(1).max(120).optional(),
  budgetLabel: Ne().trim().min(1).max(80).optional(),
  hook0to3s: Ne().trim().min(1).max(400),
  midBeats: jt(ra([Ne().trim().min(1).max(240), ba])).max(12).optional(),
  ctaEndcard: Ne().trim().min(1).max(240).optional(),
  activeSimPreferences: jt(Ne().trim().min(1).max(160)).max(5).optional(),
  scopeTag: Ne().trim().min(1).max(80).optional()
}).strict();
function va(s) {
  let t;
  try {
    t = JSON.parse(s);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const n = t, r = n.budgetLabel ?? (typeof n.budgetUsd == "number" && Number.isFinite(n.budgetUsd) ? `$${n.budgetUsd.toFixed(2)}` : typeof n.budget == "number" && Number.isFinite(n.budget) ? `$${n.budget.toFixed(2)}` : n.budget), u = {
    title: n.title,
    ...n.lutLabel !== void 0 || n.cinematicLut !== void 0 ? { lutLabel: n.lutLabel ?? n.cinematicLut } : {},
    ...n.lutId !== void 0 ? { lutId: n.lutId } : {},
    ...n.bpm !== void 0 ? { bpm: n.bpm } : {},
    ...n.pacing !== void 0 ? { pacing: n.pacing } : {},
    ...r !== void 0 ? { budgetLabel: r } : {},
    hook0to3s: n.hook0to3s ?? n.hook,
    ...n.midBeats !== void 0 || n.beats !== void 0 ? { midBeats: n.midBeats ?? n.beats } : {},
    ...n.ctaEndcard !== void 0 ? { ctaEndcard: n.ctaEndcard } : {},
    ...n.activeSimPreferences !== void 0 || n.rememberedPreferences !== void 0 ? {
      activeSimPreferences: n.activeSimPreferences ?? n.rememberedPreferences
    } : {},
    ...n.scopeTag !== void 0 ? { scopeTag: n.scopeTag } : {}
  }, a = xa.safeParse(u);
  return a.success ? a.data : null;
}
function ga(s) {
  if (typeof s != "string") return;
  const t = s.trim();
  return pa.test(t) ? t : void 0;
}
function lt(s, t) {
  if (typeof s != "string") return;
  const n = s.trim();
  return n.length > 0 && n.length <= t ? n : void 0;
}
function ja(s) {
  let t;
  try {
    t = JSON.parse(s);
  } catch {
    return null;
  }
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const n = t, r = lt(
    n.contactSheetPngPath,
    4096
  ), u = ga(
    n.contactSheetPreviewDataUrl ?? n.previewDataUrl
  ), a = lt(n.videoPath, 4096), h = lt(n.scopeTag, 80);
  let j = n;
  if (n.report && typeof n.report == "object" && !Array.isArray(n.report))
    j = n.report;
  else {
    const {
      contactSheetPngPath: v,
      contactSheetPreviewDataUrl: g,
      previewDataUrl: S,
      videoPath: b,
      scopeTag: O,
      ...M
    } = n;
    j = M;
  }
  const k = $t.safeParse(j);
  return k.success ? {
    report: k.data,
    ...r ? { contactSheetPngPath: r } : {},
    ...u ? { contactSheetPreviewDataUrl: u } : {},
    ...a ? { videoPath: a } : {},
    ...h ? { scopeTag: h } : {}
  } : null;
}
const Na = /^\s*```ovs-treatment\s*$/, fa = /^\s*```ovs-aesthetic-report\s*$/, ya = /^\s*```\s*$/;
function Ga(s) {
  const t = s.split(/\r\n?|\n/), n = [];
  let r = [];
  const u = () => {
    const h = r.join(`
`);
    r = [], h.trim().length > 0 && n.push({ kind: "markdown", text: h });
  };
  let a = 0;
  for (; a < t.length; ) {
    const h = t[a], j = Na.test(h), k = !j && fa.test(h);
    if (!j && !k) {
      r.push(h), a += 1;
      continue;
    }
    const v = a, g = [];
    a += 1;
    let S = !1;
    for (; a < t.length; ) {
      if (ya.test(t[a])) {
        S = !0, a += 1;
        break;
      }
      g.push(t[a]), a += 1;
    }
    if (!S) {
      r.push(...t.slice(v, a));
      continue;
    }
    const b = g.join(`
`);
    if (j) {
      const O = va(b);
      if (O) {
        u(), n.push({
          kind: "treatment",
          rawBlock: b,
          data: O
        });
        continue;
      }
    } else {
      const O = ja(b);
      if (O) {
        u(), n.push({
          kind: "aesthetic-report",
          rawBlock: b,
          data: O
        });
        continue;
      }
    }
    r.push(...t.slice(v, a));
  }
  return u(), n;
}
function Za(s) {
  const t = s.filter((r) => r.status === "ADOPTED").slice(0, Pt);
  return t.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${t.map(
    (r) => `- [${r.scopeTag}] ${r.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function qa(s) {
  return Dt(s);
}
function Wa(s, t) {
  return Ft(s, t);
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
]), Ya = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Xa = Object.freeze([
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
function Qa(s, t = 120, n = 48e3) {
  const r = Math.max(1, Math.min(30, s)), u = Math.max(60, Math.min(200, t)), a = Math.round(r * n), h = new Float32Array(a), j = Math.round(60 / u * n), k = Math.round(0.025 * n);
  for (let v = 0; v < a; v += j) {
    const g = Math.min(a, v + k);
    for (let S = v; S < g; S += 1) {
      const b = 1 - (S - v) / k, O = (S - v) / n;
      h[S] = 0.85 * b * Math.sin(2 * Math.PI * 120 * O);
    }
  }
  return h;
}
function Ja({
  open: s,
  report: t,
  defaultScopeTag: n = "current-style",
  onClose: r,
  onSubmitTasteCorrection: u
}) {
  const [a, h] = l.useState(""), [j, k] = l.useState(
    "current_style"
  ), [v, g] = l.useState(!1), [S, b] = l.useState(null), [O, M] = l.useState(null);
  if (!s) return null;
  const T = j === "global" ? "global" : n.trim() || "current-style", $ = (C) => {
    const f = !!S;
    b(null), M(null), h((d) => {
      const E = d.trim();
      if (f || !E || Ct.includes(E))
        return C;
      const D = `${E}；${C}`;
      return D.length <= 140 ? D : C;
    });
  }, p = async (C) => {
    C.preventDefault(), b(null), M(null);
    const f = a.trim();
    if (!f) {
      b("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (f.length > 140) {
      b("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (ha(f)) {
      b("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    g(!0);
    try {
      const d = await u({
        directive: f,
        scopeMode: j,
        scopeTag: T,
        report: t
      });
      if (d && !d.ok) {
        b("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      M("已沉淀到团队品味经验并派发局部返修"), h("");
    } catch (d) {
      b(
        d instanceof Error ? d.message : "提交品味纠偏失败，请检查输入。"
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
              onClick: r,
              children: "✕"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: Ct.map((C) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${a.trim() === C ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${C}`,
            onClick: () => $(C),
            children: C
          },
          C
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (C) => void p(C), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: a,
              disabled: v,
              onChange: (C) => {
                h(C.target.value), S && b(null), O && M(null);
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
                  onChange: () => k("current_style")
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
                  onChange: () => k("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          S && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: S }),
          O && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: O }),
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
const Ca = [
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
function es({
  open: s,
  locale: t,
  permissionMode: n,
  budgetGuard: r,
  projectSpentUsd: u,
  costLedger: a,
  onChangePermissionMode: h,
  onUpdateBudgetCap: j,
  onOpenModelSettings: k
}) {
  const [v, g] = l.useState(
    () => r.projectCostCapUsd.toFixed(2)
  ), [S, b] = l.useState(
    () => r.runCostCapUsd.toFixed(2)
  ), [O, M] = l.useState(null);
  if (l.useEffect(() => {
    g(r.projectCostCapUsd.toFixed(2)), b(r.runCostCapUsd.toFixed(2)), M(null);
  }, [s, r.projectCostCapUsd, r.runCostCapUsd]), !s) return null;
  const T = zt(r), $ = Math.max(0.01, r.projectCostCapUsd), p = T ? 0 : Math.min(100, Math.round(u / $ * 100)), C = `$${u.toFixed(2)}/$${Number.isInteger(r.projectCostCapUsd) ? r.projectCostCapUsd.toFixed(0) : r.projectCostCapUsd.toFixed(2)}`, f = () => {
    if (!j) return;
    const d = v.trim(), E = S.trim(), D = d === "" ? Number.NaN : Number(d), A = E === "" ? Number.NaN : Number(E);
    if (!Number.isFinite(D) || !Number.isFinite(A) || D < 0 || D > 1e5 || A < 0 || A > 100) {
      M(
        t === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let F = nt(A, "runCostCapUsd"), I = nt(D, "projectCostCapUsd");
    const ee = r.projectCostCapUsd <= 0 || r.runCostCapUsd <= 0, V = I < r.projectCostCapUsd - 1e-12, P = Math.abs(F - r.runCostCapUsd) <= 1e-12;
    ee && I > r.projectCostCapUsd + 1e-12 && I > 0 && P && F <= 0 ? F = nt(
      Math.min(It.runCostCapUsd, I),
      "runCostCapUsd"
    ) : F > I + 1e-12 && (V && P ? F = I : I = F), M(null), g(I.toFixed(2)), b(F.toFixed(2)), j(F, I);
  };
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
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: T ? t === "zh-CN" ? `单次上限 $0.00 · 工程 ${C}（$0 纯本地）` : `Run $0.00 · Project ${C} ($0 Local)` : `单次上限 $${r.runCostCapUsd.toFixed(2)} · 工程 ${C}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Ca.map((d) => {
          const E = n === d.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": E,
              className: `aio-chip-btn ${E ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${d.mode}`,
              title: d.descZh,
              onMouseDown: (D) => D.preventDefault(),
              onClick: () => h?.(d.mode),
              children: t === "zh-CN" ? d.labelZh : d.labelEn
            },
            d.mode
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-progress", "aria-label": "预算进度", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-progress-bar", children: /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-guardrail-progress-fill",
              style: { width: `${p}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            p,
            "%"
          ] })
        ] }),
        j && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${T ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (d) => d.preventDefault(),
                onClick: () => {
                  M(null), j(0, 0);
                },
                children: t === "zh-CN" ? "$0 纯本地" : "$0 Local"
              }
            ),
            [
              { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
              { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
              { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
            ].map((d) => /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${!T && Math.abs(r.runCostCapUsd - d.run) <= 1e-6 && Math.abs(r.projectCostCapUsd - d.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (E) => E.preventDefault(),
                onClick: () => {
                  M(null), j(d.run, d.proj);
                },
                children: d.label
              },
              d.label
            )),
            k && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (d) => d.preventDefault(),
                onClick: k,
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
                  value: v,
                  onChange: (d) => {
                    g(d.target.value), O && M(null);
                  },
                  onKeyDown: (d) => {
                    d.key === "Enter" && (d.preventDefault(), d.stopPropagation(), f());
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
                  value: S,
                  onChange: (d) => {
                    b(d.target.value), O && M(null);
                  },
                  onKeyDown: (d) => {
                    d.key === "Enter" && (d.preventDefault(), d.stopPropagation(), f());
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
                onMouseDown: (d) => d.preventDefault(),
                onClick: f,
                children: t === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          O && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: O })
        ] }),
        a.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: a.slice(-6).map((d) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            ht(d.stepId),
            " ·",
            " ",
            ht(d.providerId)
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
            "$",
            (d.actualCostUsd ?? d.estimatedCostUsd).toFixed(2)
          ] })
        ] }, d.entryId)) })
      ]
    }
  );
}
const ka = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function ts({
  open: s,
  locale: t,
  orcaConnected: n,
  loadingEngines: r = !1,
  loadingModels: u = !1,
  engines: a,
  models: h,
  selectedAgentId: j,
  selectedModelId: k,
  selectedEffort: v,
  hasActiveSession: g,
  onSelectEngine: S,
  onSelectModel: b,
  onSelectEffort: O
}) {
  if (!s) return null;
  const M = !n || a.length === 0, T = h.find((p) => p.modelId === k) ?? h.find((p) => p.isDefault) ?? h[0] ?? null, $ = !!(T && T.effortsKnown !== !1 && T.efforts.length > 0);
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
            /* @__PURE__ */ e.jsx("strong", { children: r ? "正在检测本机 Agent 引擎…" : "离线内置引擎（未连接 Orca）" }),
            /* @__PURE__ */ e.jsx("small", { children: "连接 Orca 后将自动加载本机真实已安装引擎（Codex / Antigravity / Claude 等）与对应模型列表。" })
          ]
        }
      ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "已安装引擎" : "ENGINES" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: a.map((p) => {
          const C = p.agentId === j;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": C,
              className: `aio-chip-btn ${C ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${p.agentId}`,
              onMouseDown: (f) => f.preventDefault(),
              onClick: () => S(p.agentId),
              children: p.displayName
            },
            p.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "可用模型" : "MODELS" }),
        u ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : h.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: h.map((p) => {
          const C = p.modelId === T?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": C,
              className: `ovs-harness-menu-item ${C ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${p.modelId}`,
              onMouseDown: (f) => f.preventDefault(),
              onClick: () => b(
                p.modelId,
                p.defaultEffort ?? p.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  C ? "✓ " : "",
                  p.label
                ] }),
                p.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            p.modelId
          );
        }) }),
        $ && T && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: T.efforts.map((p) => {
            const C = (v ?? T.defaultEffort) === p;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${C ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${p}`,
                onMouseDown: (f) => f.preventDefault(),
                onClick: () => O(p),
                children: ka[p]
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
function as({
  open: s,
  locale: t,
  onPickAttachment: n,
  onTriggerMention: r,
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
            onMouseDown: (h) => h.preventDefault(),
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
            onMouseDown: (h) => h.preventDefault(),
            onClick: r,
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
function ss({
  open: s,
  locale: t,
  members: n,
  defaultResponderBotId: r,
  mentionOnly: u,
  onSelectResponder: a,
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: n.map((j) => {
          const k = !u && j.botId === r;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": k,
              className: `ovs-harness-menu-item ${k ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${j.botId}`,
              onMouseDown: (v) => v.preventDefault(),
              onClick: () => a(j.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  k ? "✓ " : "",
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
function ns({
  open: s,
  locale: t,
  memberName: n,
  environments: r,
  activeEnvironmentId: u,
  sessions: a,
  activeSessionId: h,
  loading: j = !1,
  onClose: k,
  onSelectEnvironment: v,
  onSelectSession: g,
  onCreateNewSession: S,
  onRenameSession: b
}) {
  const [O, M] = l.useState(null), [T, $] = l.useState("");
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
                onMouseDown: (p) => p.preventDefault(),
                onClick: S,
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
                onClick: k,
                children: "×"
              }
            )
          ] })
        ] }),
        r.length > 0 && v && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: r.map((p) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${p.id === u ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${p.id}`,
              disabled: !p.reachable,
              onMouseDown: (C) => C.preventDefault(),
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
        j ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : a.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: a.map((p) => {
          const C = p.sessionId === h, f = p.isGroupReadonlyProxy || p.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${C ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${p.sessionId}`,
              children: O === p.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${p.sessionId}`,
                    value: T,
                    onChange: (d) => $(d.target.value),
                    onKeyDown: (d) => {
                      if (d.key === "Enter") {
                        d.preventDefault();
                        const E = T.trim();
                        E && b(p.sessionId, E), M(null);
                      } else d.key === "Escape" && (d.preventDefault(), M(null));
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
                      const d = T.trim();
                      d && b(p.sessionId, d), M(null);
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
                    "aria-selected": C,
                    disabled: f,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${p.sessionId}`,
                    onMouseDown: (d) => d.preventDefault(),
                    onClick: () => g(p.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        C ? "✓ " : "",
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
                !f && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${p.sessionId}`,
                    "aria-label": `重命名 ${p.title}`,
                    onMouseDown: (d) => d.preventDefault(),
                    onClick: () => {
                      M(p.sessionId), $(p.title);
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
function os({
  generationCard: s,
  locale: t,
  open: n,
  connectedMemberCount: r = 0,
  project: u,
  activeClip: a,
  activeGraph: h,
  luts: j,
  onToggleOpen: k,
  onUpdateColorGrade: v,
  onUpdateLut3d: g,
  onUpdateAudioMix: S,
  onSnapCutsToBeats: b,
  onApplyMotionTemplate: O,
  onSetClipTransition: M,
  onApplyCommercialMotion: T,
  onClearCommercialMotion: $,
  onApplyMotion3D: p,
  onClearMotion3D: C,
  onApplyProgrammaticMotion: f,
  onClearProgrammaticMotion: d,
  manimProbe: E = null,
  onApplyMathExplainer: D,
  onClearMathExplainer: A,
  onUpdateSubtitleCue: F
}) {
  const [I, ee] = l.useState(
    kt[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [V, P] = l.useState("in"), [z, le] = l.useState("circleopen"), [W, ne] = l.useState(0.6), [X, q] = l.useState("kinetic_title"), [Y, R] = l.useState(
    it[0].defaultParams.title
  ), [de, G] = l.useState(
    it[0].defaultParams.subtitle
  ), [Q, x] = l.useState(320), [oe, ce] = l.useState("#38BDF8"), Z = Nt[0], [y, L] = l.useState(Z.id), [re, xe] = l.useState(
    Z.defaultScene.headline
  ), [ue, he] = l.useState(
    Z.defaultScene.subtitle
  ), [ve, ge] = l.useState(
    Z.defaultScene.accentColor
  ), [J, fe] = l.useState(
    Z.defaultScene.cameraOrbitDeg
  ), [B, ie] = l.useState(
    Z.defaultPostprocessing
  ), _ = ft[0], [H, te] = l.useState(_.id), [Se, ye] = l.useState(
    _.defaultParams.title
  ), [we, Ee] = l.useState(
    _.defaultParams.subtitle
  ), [Ce, ze] = l.useState(_.defaultParams.bpm), [Me, Ie] = l.useState(
    _.defaultParams.accentColor
  ), je = bt[0], [Te, Oe] = l.useState(je.id), [me, Ae] = l.useState(
    je.defaultScene.title
  ), [Ue, be] = l.useState(
    je.defaultScene.subtitle
  ), [m, U] = l.useState(
    je.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [K, ae] = l.useState(
    je.defaultScene.accentColor
  ), Ve = (o) => {
    Oe(o);
    const N = xt(o);
    Ae(N.defaultScene.title), be(N.defaultScene.subtitle), U(
      N.defaultScene.equations[0] ?? N.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), ae(N.defaultScene.accentColor);
  }, He = (o) => {
    L(o);
    const N = yt(o);
    xe(N.defaultScene.headline), he(N.defaultScene.subtitle), ge(N.defaultScene.accentColor), fe(N.defaultScene.cameraOrbitDeg), ie(N.defaultPostprocessing);
  }, tt = (o) => {
    te(o);
    const N = ma(o);
    ye(N.defaultParams.title), Ee(N.defaultParams.subtitle), ze(N.defaultParams.bpm), Ie(N.defaultParams.accentColor);
  }, at = (o) => {
    q(o);
    const N = ca(o);
    R(N.defaultParams.title), G(N.defaultParams.subtitle), x(N.defaultParams.kpiValue), ce(N.defaultParams.accentColor);
  }, Pe = h?.nodes.find((o) => o.kind === "color_grade"), ke = h?.nodes.find((o) => o.kind === "lut_3d"), pe = Pe && Pe.kind === "color_grade" ? Pe.params : Lt, st = aa(j), Le = u.audioMixSpec, Re = Le && Le.targetLufs <= -15 ? -16 : -14, Ke = Le?.ducking.enabled ?? !0, Be = Le?.ducking.attenuationDb ?? -8, $e = u.tracks.find((o) => o.kind === "subtitle"), Ge = $e?.clips[0] ?? null, De = Ge?.subtitleCues[0] ?? null, Fe = (o) => {
    !h || !Pe || Pe.kind !== "color_grade" || v(h.id, Pe.id, {
      ...pe,
      ...o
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
            onClick: k,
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? r > 0 ? `已绑定 ${r} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : r > 0 ? `${r} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              s,
              a?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((o) => typeof a.metadata?.[o] == "string" ? /* @__PURE__ */ e.jsx("p", { children: a.metadata[o] }, o) : null)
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
                      onChange: (o) => Fe({ exposure: Number(o.target.value) })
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
                      onChange: (o) => Fe({ contrast: Number(o.target.value) })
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
                      onChange: (o) => Fe({ saturation: Number(o.target.value) })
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
                      onChange: (o) => Fe({ temperature: Number(o.target.value) })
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
                      onChange: (o) => {
                        const N = Number(o.target.value);
                        Fe({ lift: [N, N, N] });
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
                      onChange: (o) => {
                        const N = Number(o.target.value);
                        Fe({ gamma: [N, N, N] });
                      }
                    }
                  )
                ] }),
                ke && ke.kind === "lut_3d" && h && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: ke.params.lutId ?? "__none__",
                        onChange: (o) => g(
                          h.id,
                          ke.id,
                          o.target.value === "__none__" ? null : o.target.value,
                          ke.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          st.map((o) => /* @__PURE__ */ e.jsx("option", { value: o.id, children: o.title }, o.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(ke.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: ke.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (o) => g(
                          h.id,
                          ke.id,
                          ke.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${Re === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => S(-14, Ke, Be),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Re === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => S(-16, Ke, Be),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Ke,
                      onChange: (o) => S(
                        Re,
                        o.target.checked,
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
                            className: `btn btn-secondary btn-compact ${V === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => P("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${V === "out" ? "aio-btn-active" : ""}`,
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
                            value: z,
                            onChange: (o) => le(
                              o.target.value
                            ),
                            children: Rt.map((o) => /* @__PURE__ */ e.jsx("option", { value: o.presetId, children: t === "zh-CN" ? `${o.displayNameZh} (${o.presetId})` : o.displayNameEn }, o.presetId))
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
                            onChange: (o) => ne(Number(o.target.value))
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
                              a && M?.(a.id, V, {
                                id: `tr_${a.id}_${V}`,
                                presetId: z,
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
                            disabled: !a || !(V === "in" ? a.transitionIn : a.transitionOut),
                            onClick: () => {
                              a && M?.(a.id, V, null);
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
                          children: it.map((o) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${X === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${o.id}`,
                              onClick: () => at(o.id),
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
                            value: Y,
                            onChange: (o) => R(o.target.value)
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
                            value: de,
                            onChange: (o) => G(o.target.value)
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
                              value: oe,
                              onChange: (o) => ce(o.target.value)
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
                              a && T?.(a.id, X, {
                                title: Y.trim() || "ORCA VIDEO STUDIO",
                                subtitle: de,
                                kpiValue: Q,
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
                            disabled: !a || !a.metadata?.commercialMotion,
                            onClick: () => {
                              a && $?.(a.id);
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
                              className: `aio-pro-motion-chip ${y === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${o.id}`,
                              onClick: () => He(o.id),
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
                                onChange: (o) => xe(o.target.value)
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
                                  onChange: (o) => he(o.target.value)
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
                                  onChange: (o) => ge(o.target.value)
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
                                onChange: (o) => fe(Number(o.target.value))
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
                                  checked: B.bloom.enabled,
                                  onChange: (o) => ie((N) => ({
                                    ...N,
                                    bloom: { ...N.bloom, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                B.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            B.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: B.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (o) => ie((N) => ({
                                  ...N,
                                  bloom: { ...N.bloom, intensity: Number(o.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: B.glitch.enabled,
                                  onChange: (o) => ie((N) => ({
                                    ...N,
                                    glitch: { ...N.glitch, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(B.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            B.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: B.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (o) => ie((N) => ({
                                  ...N,
                                  glitch: { ...N.glitch, intensity: Number(o.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: B.noise.enabled,
                                  onChange: (o) => ie((N) => ({
                                    ...N,
                                    noise: { ...N.noise, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(B.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            B.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: B.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (o) => ie((N) => ({
                                  ...N,
                                  noise: { ...N.noise, opacity: Number(o.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: B.depthOfField.enabled,
                                  onChange: (o) => ie((N) => ({
                                    ...N,
                                    depthOfField: {
                                      ...N.depthOfField,
                                      enabled: o.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                B.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            B.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: B.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (o) => ie((N) => ({
                                  ...N,
                                  depthOfField: {
                                    ...N.depthOfField,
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
                                  checked: B.vignette.enabled,
                                  onChange: (o) => ie((N) => ({
                                    ...N,
                                    vignette: { ...N.vignette, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(B.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            B.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: B.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (o) => ie((N) => ({
                                  ...N,
                                  vignette: { ...N.vignette, darkness: Number(o.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: B.godRays.enabled,
                                  onChange: (o) => ie((N) => ({
                                    ...N,
                                    godRays: { ...N.godRays, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                B.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            B.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: B.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (o) => ie((N) => ({
                                  ...N,
                                  godRays: { ...N.godRays, exposure: Number(o.target.value) }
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
                                  const o = yt(y);
                                  p?.(a.id, {
                                    ...o.defaultScene,
                                    presetId: y,
                                    headline: re.trim() || "ORCA STUDIO 3D",
                                    subtitle: ue,
                                    accentColor: ve,
                                    cameraOrbitDeg: J,
                                    postprocessing: B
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
                                  a && C?.(a.id);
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
                              className: `aio-pro-motion-chip ${H === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${o.id}`,
                              onClick: () => tt(o.id),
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
                                value: Se,
                                onChange: (o) => ye(o.target.value)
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
                                  value: Ce,
                                  onChange: (o) => ze(Math.max(40, Math.min(240, Number(o.target.value) || 120)))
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
                                  value: Me,
                                  onChange: (o) => Ie(o.target.value)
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
                                  a && f?.(a.id, H, {
                                    title: Se.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: we,
                                    bpm: Ce,
                                    accentColor: Me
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
                                  a && d?.(a.id);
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
                              className: `aio-manim-readiness-badge ${E?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": E?.healthy ? "true" : "false",
                              title: E?.healthy ? `Manim ${E.version ?? ""} (${E.binaryPath ?? "manim"})` : E?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: E?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: bt.map((o) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Te === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${o.id}`,
                              onClick: () => Ve(o.id),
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
                                value: me,
                                onChange: (o) => Ae(o.target.value)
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
                                  value: m,
                                  onChange: (o) => U(o.target.value)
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
                                  value: K,
                                  onChange: (o) => ae(o.target.value)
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
                                  const o = xt(Te), N = m.trim(), We = N ? [N, ...o.defaultScene.equations.slice(1)] : [...o.defaultScene.equations];
                                  D?.(a.id, {
                                    ...o.defaultScene,
                                    templateId: Te,
                                    title: me.trim() || o.defaultScene.title,
                                    subtitle: Ue,
                                    equations: We,
                                    accentColor: K,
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
                                  a && A?.(a.id);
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
                          value: I,
                          onChange: (o) => ee(o.target.value),
                          children: kt.map((o) => /* @__PURE__ */ e.jsx("option", { value: o.id, children: o.name }, o.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !a,
                          onClick: () => {
                            a && O(a.id, I);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    $e && Ge && De && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: De.text,
                          onChange: (o) => F($e.id, Ge.id, {
                            ...De,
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
const Sa = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function is({
  open: s,
  locale: t,
  projectName: n,
  orcaHostProbe: r,
  orcaConnection: u,
  orcaGroupTitle: a,
  discoveredBots: h,
  boundProjectPath: j,
  probing: k,
  onClose: v,
  onRecheckHost: g,
  onOpenOrcaApp: S,
  onImportTeam: b,
  onBindAndWatchProject: O,
  onCopyText: M
}) {
  const [T, $] = l.useState(null), [p, C] = l.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!s) return null;
  const f = r?.status ?? "not_installed", d = r?.installPluginCommand ?? Bt, E = j ?? u?.boundProjectPath ?? null, D = u?.liveSyncPhase ?? (E ? "watching" : "unbound"), A = h.filter((P) => P.origin === "orca_real_bot"), F = A.filter((P) => P.signals.explicitProjectBinding || P.linkState === "linked_ready"), I = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void S().then($),
      children: "在 Orca 中打开"
    }
  ), ee = async () => {
    const P = await M(d);
    $(
      P ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${d}`
    );
  }, V = async () => {
    let P = E;
    if (P || (P = await O()), !P) return;
    const z = P, le = Ut({
      projectFilePath: z,
      projectName: n,
      userIntentZh: p.trim() || "请四位 Bot 协同优化当前视频工程"
    }), W = await M(le);
    $(
      W ? `已复制多 Bot 协作指令（已嵌入工程路径：${z}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": f,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: r?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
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
        f === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: d }),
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
              disabled: k,
              onClick: g,
              children: k ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        f === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            I,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: k,
                onClick: g,
                children: k ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        f === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: d }),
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
              disabled: k,
              onClick: g,
              children: k ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        f === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: F.length > 0 ? Sa[D] ?? D : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${A.length} 位本机/远端真实 Bot` }),
          a?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: t === "zh-CN" ? `已绑定 Orca 协作群「${a}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${a}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          F.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: F.map((P) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: P.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: P.isRemoteHost ? `远端 · ${P.hostLabel ?? P.server?.name ?? P.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: P.paused ? "暂停" : P.linkState === "linked_ready" && r?.runtimeReachable ? "在线" : "待命" })
          ] }, P.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: E ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: p,
                onChange: (P) => C(P.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            I,
            F.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: b, children: "导入 Orca 团队" }),
            !E && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  O().then((P) => {
                    P && $(`已绑定并开启 Live Sync：${P}`);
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
                onClick: () => void V(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        T && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: T })
      ]
    }
  );
}
const wa = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Mt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ia(s, t) {
  const n = s instanceof Error ? s.message : typeof s == "string" ? s : s != null ? String(s) : "", r = `${t ?? ""} ${n}`.replace(/`/g, "").trim(), u = r.toUpperCase(), a = r.toLowerCase();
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
  const h = n.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !h || Mt.test(h) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : h;
}
function qe(s, t) {
  const n = t.repoSlug.trim(), r = t.commitMessage.trim(), u = t.branchName.trim();
  switch (s) {
    case "init_backup":
      return {
        ...r ? { commitMessage: r } : {},
        ...n ? { repoFullName: n } : {}
      };
    case "connect_repo":
      return {
        ...n ? { repoFullName: n } : {},
        ...r ? { commitMessage: r } : {}
      };
    case "commit_version":
      return {
        ...r ? { commitMessage: r } : {}
      };
    case "create_variant_branch":
      return {
        branchName: u || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: r || "剪辑方案评审 PR"
      };
  }
}
function ls({
  open: s,
  locale: t,
  githubBinding: n,
  boundProjectPath: r,
  busy: u,
  statusMessage: a,
  onClose: h,
  onBindProject: j,
  onRunAction: k
}) {
  const [v, g] = l.useState(n?.repoFullName ?? ""), [S, b] = l.useState("variant/warm-cut"), [O, M] = l.useState("保存当前剪辑版本"), T = l.useRef(n?.repoFullName);
  if (l.useEffect(() => {
    const E = n?.repoFullName;
    E && E !== T.current && (T.current = E, g((D) => D.trim().length === 0 ? E : D));
  }, [n?.repoFullName]), !s) return null;
  const $ = n?.status ?? "not_connected", p = n?.pendingChangeSummary ?? [], C = {
    repoSlug: v,
    commitMessage: O,
    branchName: S
  }, f = n?.repoFullName ? `ovs-offline://github.com/${n.repoFullName}` : null, d = a ? Mt.test(a) ? Ia(a) : a.replace(/`/g, "") : null;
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
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: wa[$] ?? $ })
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
        !r && /* @__PURE__ */ e.jsxs(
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
          r && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: r,
                children: r
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: n?.repoFullName ?? "未关联" })
          ] }),
          f && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: f })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: n?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              p.length,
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
                value: v,
                onChange: (E) => g(E.target.value)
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
                value: O,
                onChange: (E) => M(E.target.value)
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
                value: S,
                onChange: (E) => b(E.target.value)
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
              onClick: () => k(
                "init_backup",
                qe("init_backup", C)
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
              onClick: () => k(
                "connect_repo",
                qe("connect_repo", C)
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
              onClick: () => k(
                "commit_version",
                qe("commit_version", C)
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
              onClick: () => k(
                "create_variant_branch",
                qe("create_variant_branch", C)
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
              onClick: () => k(
                "open_review_pr",
                qe("open_review_pr", C)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        d && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: d
          }
        )
      ]
    }
  );
}
function rs({
  open: s,
  locale: t,
  revision: n,
  invariantsValid: r,
  boundProjectPath: u,
  diagnostics: a,
  statusNote: h,
  onClose: j,
  onOpenProjectFile: k,
  onNewProject: v,
  onSaveProjectFile: g,
  onSaveProjectFileAs: S,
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
              onClick: j,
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
          k && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: k,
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
          S && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: S,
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
                j(), b();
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
            /* @__PURE__ */ e.jsx("span", { children: r ? "正常" : "需要修复" })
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
        h && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: h })
      ]
    }
  ) : null;
}
const _a = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], rt = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function ds({
  project: s,
  open: t,
  initialFormat: n = "otio",
  manifests: r = s.exportManifests,
  outputDir: u = ".work/renders",
  overlayAssets: a,
  captureOverlayAssets: h,
  provider: j,
  onClose: k,
  onPlanExport: v,
  hostAdapter: g
}) {
  const [S, b] = l.useState(n), [O, M] = l.useState(!0), [T, $] = l.useState(!0), [p, C] = l.useState(
    "relative"
  ), [f, d] = l.useState("h264_videotoolbox"), [E, D] = l.useState(!1), [A, F] = l.useState("mp4"), [I, ee] = l.useState(null), [V, P] = l.useState(!1), [z, le] = l.useState(!1), [W, ne] = l.useState(""), [X, q] = l.useState(), Y = l.useRef(), R = S === "local-render", de = !!g?.runLocalFfmpegExport, G = R ? g?.runLocalFfmpegExport : void 0, Q = sa(s, t && G ? g?.resolveMediaPlaybackUrl : void 0), [x, oe] = l.useState(), ce = x === s.revision;
  l.useEffect(() => {
    oe(void 0), q(void 0);
  }, [t, s.id, R]);
  const Z = Q.pending || Q.empty || !!Q.missing.length && !ce, y = f === "prores_ks" ? "mov" : A, L = l.useMemo(() => ({
    videoCodec: f,
    container: y,
    audioCodec: f === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${s.revision}.${y}`
  }), [y, s.revision, f]), re = f === "prores_ks" && E, xe = l.useMemo(
    () => na(s, S, {
      otio: { includeTakeCandidates: O },
      fcpxml: { includeSubtitles: T, mediaPathMode: p },
      localRender: L,
      alphaMode: re ? "straight" : "none",
      outputDir: u,
      overlayAssets: a,
      // Only the main process can supply authorized media and temporary stills.
      provider: G ? null : j
    }),
    [
      s,
      S,
      G,
      O,
      T,
      p,
      L,
      re,
      u,
      a,
      j
    ]
  ), [ue, he] = l.useState(
    null
  ), [ve, ge] = l.useState(!1);
  l.useEffect(() => {
    if (!t || G || S !== "local-render" || !h || a) {
      he(null), ge(!1);
      return;
    }
    let _ = !1;
    const H = typeof AbortController < "u" ? new AbortController() : null;
    return he(null), ge(!0), oa(s, S, {
      otio: { includeTakeCandidates: O },
      fcpxml: { includeSubtitles: T, mediaPathMode: p },
      localRender: L,
      alphaMode: re ? "straight" : "none",
      outputDir: u,
      captureOverlayAssets: h,
      ...H ? { signal: H.signal } : {},
      provider: j
    }).then((te) => {
      _ || H?.signal.aborted || he(te);
    }).catch(() => {
      _ || H?.signal.aborted || he(null);
    }).finally(() => {
      _ || H?.signal.aborted || ge(!1);
    }), () => {
      _ = !0, H?.abort();
    };
  }, [
    t,
    s,
    S,
    O,
    T,
    p,
    L,
    G,
    re,
    u,
    a,
    h,
    j
  ]);
  const J = ue ?? xe;
  l.useEffect(() => g?.onLocalFfmpegExportProgress?.(({ jobId: _, percent: H }) => {
    Y.current?.id === _ && Number.isFinite(H) && ee((te) => te === null ? null : Math.max(te, Math.min(H, 100)));
  }), [g]);
  const fe = async () => {
    if (!(!v || z)) {
      le(!0), ne("");
      try {
        R ? (await v(S, {
          localRender: L,
          alphaMode: re ? "straight" : "none",
          outputDir: u,
          overlayAssets: a
        }), ne("已生成离线导出方案。")) : await v(S);
      } catch {
        ne("无法保存导出方案，请重试。");
      } finally {
        le(!1);
      }
    }
  }, B = () => {
    Y.current && (P(!0), Y.current.abort.abort(), g?.cancelLocalFfmpegExport?.(Y.current.id).catch(() => {
    }));
  }, ie = async () => {
    if (!G || Y.current || Z) return;
    const _ = crypto.randomUUID(), H = new AbortController();
    Y.current = { id: _, abort: H }, ee(0), q(void 0);
    try {
      const te = {
        ...L,
        container: y,
        videoCodec: f,
        outputFileName: L.outputFileName,
        audioCodec: L.audioCodec,
        width: s.settings.width,
        height: s.settings.height,
        fps: s.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, Se = a ?? await h?.(s, te, { outputDir: u, signal: H.signal });
      H.signal.throwIfAborted(), q(await G({
        jobId: _,
        project: s,
        spec: te,
        overlayAssets: Se,
        includeSubtitles: T,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: ce && !!Q.missing.length,
        alphaMode: re ? "straight" : "none"
      }));
    } catch (te) {
      q(H.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: te instanceof Error ? te.message : "导出失败。" });
    } finally {
      Y.current = void 0, ee(null), P(!1);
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
                      r.length,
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
                        className: `badge ${G && Z ? "" : J.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: G && Z ? Q.pending ? "检查素材" : "待绑定素材" : J.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    k && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: k,
                        disabled: I !== null,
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
                children: ia.map((_) => {
                  const H = _.format === S;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": H,
                      className: `btn ${H ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        b(_.format), ne("");
                      },
                      disabled: I !== null || z,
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
                  S === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: O,
                        onChange: (_) => M(_.target.checked)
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
                          checked: T,
                          disabled: I !== null,
                          onChange: (_) => $(_.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    Q.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !Q.pending && !!Q.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        Q.missing.map((_) => _.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: ce,
                            disabled: I !== null,
                            onChange: (_) => oe(_.target.checked ? s.revision : void 0)
                          }
                        ),
                        " ",
                        Q.draftLabel
                      ] })
                    ] })
                  ] }),
                  S === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: T,
                          onChange: (_) => $(_.target.checked)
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
                          onChange: (_) => C(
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
                  R && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: rt,
                          value: y,
                          disabled: f === "prores_ks" || I !== null,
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
                          value: f,
                          disabled: I !== null,
                          onChange: (_) => d(
                            _.target.value
                          ),
                          children: _a.map((_) => /* @__PURE__ */ e.jsx("option", { value: _.value, children: _.label }, _.value))
                        }
                      )
                    ] }),
                    f === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: E,
                          disabled: I !== null,
                          onChange: (_) => D(_.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !R && J.metrics.map((_) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                _.label,
                ": ",
                _.value
              ] }, _.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                J.fileName
              ] })
            ] }),
            (R ? !de : J.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: R ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : J.warnings.map((_, H) => /* @__PURE__ */ e.jsx("div", { children: _ }, H))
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
                children: R ? "导出参数无效，请检查项目和所选格式。" : J.validationIssues.map((_, H) => /* @__PURE__ */ e.jsx("div", { children: _ }, H))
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
                children: J.content
              }
            ),
            G && I !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: I, max: 100 }),
              " ",
              I,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: V, onClick: B, children: V ? "正在取消…" : "取消导出" })
            ] }),
            G && X && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: X.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
                g?.revealExportedFile?.(X.outputPath).catch((_) => {
                  q({ ok: !1, code: "REVEAL_FAILED", message: _ instanceof Error ? _.message : "无法显示导出文件。" });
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: W ? /* @__PURE__ */ e.jsx("span", { role: "status", children: W }) : R ? de ? "桌面端视频导出" : "离线导出方案" : `${J.title} (${J.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: G ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: Z || !J.validationValid || I !== null,
                      onClick: () => void ie(),
                      children: [
                        "导出 ",
                        y.toUpperCase()
                      ]
                    }
                  ) : v && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !J.validationValid || z || ve,
                      onClick: () => void fe(),
                      children: R ? "生成离线导出方案" : `生成 ${S.toUpperCase()} 导出方案`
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
function Tt(s, t) {
  const n = t && Object.hasOwn(St, t) ? St[t] : void 0;
  return s === void 0 || s > 100 || !n ? "报价未知" : `$${s}/${n}`;
}
const Ea = [void 0, "video", "image", "audio", "3d"], Je = { limit: 5, includePricing: !0 }, Ma = Object.entries(Vt).map(([s, t]) => `$${t.toFixed(2)}/s ${s}`).join(" · ");
function Ot({ endpointId: s }) {
  const t = ut(s);
  return t ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Ma }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      t !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Ht,
        "s 长镜头"
      ] }),
      (t === "reference-to-video" || t === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Ta(s, t) {
  const n = t.endpointId;
  if (s.enabledModelIds.includes(n))
    return {
      enabledModelIds: s.enabledModelIds.filter((a) => a !== n),
      customFalEndpoints: s.customFalEndpoints.filter((a) => a.modelId !== n)
    };
  const r = _t.some((a) => a.modelId === n) || s.customFalEndpoints.some((a) => a.modelId === n), u = {
    modelId: n,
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
    enabledModelIds: [...s.enabledModelIds, n],
    customFalEndpoints: r ? s.customFalEndpoints : [...s.customFalEndpoints, u]
  };
}
function Oa({ search: s, modelPool: t, updateModelPool: n }) {
  const [r, u] = l.useState(""), [a, h] = l.useState(Je), [j, k] = l.useState(() => ({
    result: ot(Je),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: v } = j, [g, S] = l.useState(!1);
  return l.useEffect(() => {
    let b = !0;
    const O = s ?? ot;
    return S(!0), Promise.resolve().then(() => O(a)).catch(() => ot(a)).then((M) => {
      b && (k((T) => {
        const $ = !!a.cursor && T.result.source === M.source, p = new Set($ ? T.visitedCursors : []);
        a.cursor && p.add(a.cursor);
        const C = new Map($ ? T.result.models.map((d) => [d.endpointId, d]) : []);
        for (const d of M.models.slice(0, a.limit ?? 10)) C.set(d.endpointId, d);
        const f = M.hasMore && M.nextCursor && !p.has(M.nextCursor) ? M.nextCursor : null;
        return {
          result: { ...M, models: [...C.values()], nextCursor: f, hasMore: f !== null },
          visitedCursors: p
        };
      }), S(!1));
    }), () => {
      b = !1;
    };
  }, [a, s]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (b) => {
      b.preventDefault(), h({ ...Je, q: r.trim(), modality: a.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Ea.map((b) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${a.modality === b ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": a.modality === b,
          onClick: () => h({ ...Je, q: r.trim(), modality: b }),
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
          value: r,
          onChange: (b) => u(b.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: g ? "正在搜索…" : v.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      v.models.map((b) => {
        const O = t.enabledModelIds.includes(b.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${b.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: b.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: b.endpointId, children: b.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: mt[b.modality] }),
            b.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: b.licenseType }),
            !ut(b.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Tt(b.unitPriceUsd, b.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Ot, { endpointId: b.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => n(Ta(t, b)),
              children: O ? "移出" : "加入并启用"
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
        onClick: () => h({ ...a, cursor: v.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function Aa(s) {
  return s.ready ? "已就绪" : s.skillInstalled ? "仅 Skill 已装" : s.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Pa({ probe: s, copyText: t }) {
  const [n, r] = l.useState(0), [u, a] = l.useState(), [h, j] = l.useState();
  l.useEffect(() => {
    if (!s) return;
    let v = !0;
    return a(void 0), Promise.resolve().then(() => s()).then(
      (g) => {
        v && a(g.engines);
      },
      () => {
        v && a(null);
      }
    ), () => {
      v = !1;
    };
  }, [s, n]), l.useEffect(() => {
    if (!h) return;
    const v = setTimeout(() => j(void 0), 2e3);
    return () => clearTimeout(v);
  }, [h]);
  const k = async (v) => {
    let g = !1;
    try {
      t ? g = await t(v) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(v), g = !0);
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
          onClick: () => r((v) => v + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !s && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    s && u === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    Gt.map((v) => {
      const g = s ? u?.find(({ engineId: S }) => S === v.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: v.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: v.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          s && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${g?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: g ? Aa(g) : u === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void k(v.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, v.engineId);
    }),
    !u?.some(({ ready: v }) => v) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Zt }),
    h && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${h.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: h.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const $a = [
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
}, ct = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function Da(s) {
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
function cs({
  open: s,
  locale: t,
  modelPoolConfig: n = qt,
  budgetGuard: r = It,
  costLedger: u = [],
  cycleSpentUsd: a,
  currentRunSpentUsd: h = 0,
  initialVaultRecords: j,
  initialEncryptionAvailable: k = !1,
  onClose: v,
  onUpdateModelPool: g,
  onUpdateBudgetGuard: S,
  onListVaultSecrets: b,
  onSearchFalModels: O,
  onProbeExternalCodeVideoEngines: M,
  onCopyText: T,
  onUpsertVaultSecret: $,
  onDeleteVaultSecret: p,
  onVerifyVaultSecret: C,
  onOpenOrcaDiagnostics: f
}) {
  const [d, E] = l.useState("fal"), [D, A] = l.useState(j ?? []), [F, I] = l.useState(
    k
  ), [ee, V] = l.useState(""), [P, z] = l.useState(!1), [le, W] = l.useState(null), ne = !!(b && $), X = ne && F, [q, Y] = l.useState(!1), [R, de] = l.useState(""), [G, Q] = l.useState(""), [x, oe] = l.useState(
    "video"
  ), [ce, Z] = l.useState("0.28"), [y, L] = l.useState(
    null
  ), [re, xe] = l.useState(
    r.runCostCapUsd.toFixed(2)
  ), [ue, he] = l.useState(
    r.projectCostCapUsd.toFixed(2)
  ), [ve, ge] = l.useState(
    r.cycleCostCapUsd.toFixed(2)
  ), [J, fe] = l.useState(
    r.cyclePeriod
  ), [B, ie] = l.useState(null), [_, H] = l.useState(
    n.allowAllProviderModels === !1
  ), te = n.allowAllProviderModels !== !1;
  l.useEffect(() => {
    H(!te);
  }, [te]), l.useEffect(() => {
    xe(r.runCostCapUsd.toFixed(2)), he(r.projectCostCapUsd.toFixed(2)), ge(r.cycleCostCapUsd.toFixed(2)), fe(r.cyclePeriod);
  }, [
    r.runCostCapUsd,
    r.projectCostCapUsd,
    r.cycleCostCapUsd,
    r.cyclePeriod
  ]), l.useEffect(() => {
    if (!s || !b) return;
    let m = !0;
    return b().then((U) => {
      m && (I(U.encryptionAvailable), A(U.records));
    }).catch(() => {
    }), () => {
      m = !1;
    };
  }, [s, b]);
  const Se = l.useMemo(
    () => Wt(
      n.customFalEndpoints,
      _t
    ),
    [n.customFalEndpoints]
  ), ye = l.useMemo(
    () => Yt(u),
    [u]
  ), we = Math.max(a ?? 0, ye), Ee = l.useMemo(
    () => Xt({
      budgetGuard: r,
      runSpentUsd: h,
      projectSpentUsd: ye,
      cycleSpentUsd: we
    }),
    [r, h, ye, we]
  );
  if (!s) return null;
  const Ce = D.find((m) => m.providerId === d) ?? null, ze = async () => {
    if (!b) return;
    const m = await b();
    I(m.encryptionAvailable), A(m.records);
  }, Me = async () => {
    if (!X || !$) return;
    const m = ee.trim();
    if (!m) {
      W("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    z(!0), W(null);
    try {
      const U = await $({
        providerId: d,
        rawApiKey: m
      });
      V(""), W(U.messageZh), U.ok && U.record ? A((K) => [
        ...K.filter((ae) => ae.providerId !== U.record.providerId),
        U.record
      ]) : await ze();
    } finally {
      z(!1);
    }
  }, Ie = async () => {
    if (!C) {
      W("当前预览环境未连接连通性测试通道。");
      return;
    }
    z(!0), W(null);
    try {
      const m = await C(d);
      W(m.messageZh), m.record ? A((U) => [
        ...U.filter((K) => K.providerId !== m.record.providerId),
        m.record
      ]) : await ze();
    } finally {
      z(!1);
    }
  }, je = async () => {
    if (p) {
      z(!0), W(null);
      try {
        await p(d), A(
          (m) => m.filter((U) => U.providerId !== d)
        ), V(""), W(`已清除 ${d} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        z(!1);
      }
    }
  }, Te = (m) => {
    const K = n.enabledModelIds.includes(m) ? n.enabledModelIds.filter((ae) => ae !== m) : [...n.enabledModelIds, m];
    g({ enabledModelIds: K });
  }, Oe = () => {
    L(null);
    const m = R.trim().toLowerCase();
    if (!Qt(m)) {
      L(
        `端点 ID 格式需为 ${ct}。`
      );
      return;
    }
    const U = Number(ce);
    if (!Number.isFinite(U) || U < 0 || U > 100) {
      L("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const K = Jt.parse({
      modelId: m,
      displayName: G.trim() || `自定义 · ${m}`,
      modality: x,
      isCustomEndpoint: !0,
      supportsImageToVideo: x === "video",
      estimatedUnitCostUsd: U,
      typicalLatencySec: x === "video" ? 30 : 6,
      strengthTags: x === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), ae = [
      ...n.customFalEndpoints.filter(
        (He) => He.modelId !== K.modelId
      ),
      K
    ], Ve = n.enabledModelIds.includes(K.modelId) ? n.enabledModelIds : [...n.enabledModelIds, K.modelId];
    g({
      customFalEndpoints: ae,
      enabledModelIds: Ve
    }), de(""), Q(""), Y(!1);
  }, me = (m) => {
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
  }, Ae = () => {
    const m = Number(re), U = Number(ue), K = Number(ve), ae = ea.safeParse({
      ...r,
      runCostCapUsd: m,
      projectCostCapUsd: U,
      cycleCostCapUsd: K,
      cyclePeriod: J,
      autoFallbackToAskOnCap: !0
    });
    if (!ae.success) {
      ie({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    S(ae.data), ie({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${ae.data.runCostCapUsd.toFixed(2)} / 工程 $${ae.data.projectCostCapUsd.toFixed(2)} / ${dt[ae.data.cyclePeriod]} $${ae.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ue = n.defaultDispatchMode === "single" ? "single" : n.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", be = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Ee.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Ee.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${dt[Ee.cyclePeriod]}）`,
      usage: Ee.cycle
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
                      className: `ovs-vault-hw-badge ${X ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: ne ? F ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                ne && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: $a.map((m) => {
                    const U = D.find((K) => K.providerId === m.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": d === m.id,
                        "data-testid": `vault-provider-tab-${m.id}`,
                        className: `ovs-provider-tab ${d === m.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          E(m.id), V(""), W(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: m.labelZh }),
                          U && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      m.id
                    );
                  }) }),
                  Ce ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${Ce.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: Ce.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: Ce.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const m = Da(
                            Ce.verifyStatus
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
                    d,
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
                        placeholder: d === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${d} API Key（硬件加密，永不写入工程文件）`,
                        value: ee,
                        disabled: !X || P,
                        onChange: (m) => V(m.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !X || P,
                        onClick: () => void Me(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !C || P,
                        onClick: () => void Ie(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !p || P || !Ce,
                        onClick: () => void je(),
                        children: "清除"
                      }
                    )
                  ] }),
                  le && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: le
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
                          "aria-pressed": te,
                          className: `ovs-mode-pill ${te ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => g({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !te,
                          className: `ovs-mode-pill ${te ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => g({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                te && /* @__PURE__ */ e.jsx(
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
                          className: `ovs-mode-pill ${Ue === m.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => me(m.id),
                          children: m.label
                        },
                        m.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "details",
                  {
                    className: "ovs-model-catalog-details",
                    "data-testid": "model-pool-catalog-details",
                    open: _,
                    onToggle: (m) => H(m.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        Se.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Se.map((m) => {
                        const U = ut(m.modelId), K = n.enabledModelIds.includes(
                          m.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${K ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${m.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: K,
                                  onChange: () => Te(m.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: m.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    mt[m.modality],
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
                                  !U && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Tt(
                                      m.unitPriceUsd ?? m.estimatedUnitCostUsd ?? void 0,
                                      m.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    m.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Ot, { endpointId: m.modelId })
                              ] })
                            ]
                          },
                          m.modelId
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
                        Y((m) => !m), L(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: te ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${n.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${n.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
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
                          placeholder: ct,
                          value: R,
                          onChange: (m) => de(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: G,
                          onChange: (m) => Q(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: x,
                          onChange: (m) => oe(m.target.value),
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
                          value: ce,
                          onChange: (m) => Z(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Oe,
                          children: "确认添加"
                        }
                      ),
                      y && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: y })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Oa,
            {
              search: O,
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
                          onClick: () => fe(m),
                          children: dt[m]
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
                        min: "0",
                        max: "100.00",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-run-cap",
                        value: re,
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
                        min: "0",
                        max: "100000",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-project-cap",
                        value: ue,
                        onChange: (m) => he(m.target.value)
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
                      onClick: Ae,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                B && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: B.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: B.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: be.map(({ key: m, labelZh: U, usage: K }) => {
                  const ae = Math.min(100, Math.round(K.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${m}`,
                      "data-tone": K.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: U }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            K.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            K.capUsd.toFixed(2),
                            " · 剩余 $",
                            K.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${K.tone}`,
                            style: { width: `${ae}%` }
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
          /* @__PURE__ */ e.jsx(Pa, { probe: M, copyText: T }),
          f && /* @__PURE__ */ e.jsxs(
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
                    onClick: f,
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
function ms({
  open: s,
  locale: t,
  discoveredBots: n,
  defaultResponderBotId: r,
  probeDurationMs: u,
  refreshing: a = !1,
  statusMessage: h = null,
  statusTone: j = "info",
  handoffPromptText: k = null,
  autoExpandPrompt: v = !1,
  onClose: g,
  onRefresh: S,
  onAuthorizeBot: b,
  onSetDefaultLead: O,
  onProposeNewBot: M,
  onCopyPrompt: T,
  onOpenRoleSoulEditor: $
}) {
  const [p, C] = l.useState(!1), [f, d] = l.useState(!1), [E, D] = l.useState(v), [A, F] = l.useState(v);
  v && !A ? (F(!0), D(!0)) : !v && A && F(!1);
  const [I, ee] = l.useState("idle"), [V, P] = l.useState("VideoDirectorBot"), [z, le] = l.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (l.useEffect(() => {
    ee("idle");
  }, [k]), !s) return null;
  const W = Array.isArray(n) ? n : [], ne = W.filter((x) => x.origin === "orca_real_bot"), X = ne.filter(
    (x) => x.linkState === "linked_ready" || x.linkState === "needs_mcp_setup"
  ), q = ne.filter(
    (x) => x.linkState === "capable_unbound"
  ), Y = ne.filter(
    (x) => x.linkState === "unrelated_hidden"
  ), R = W.filter(
    (x) => x.origin === "builtin_local_perspective"
  ), de = (x) => {
    x.preventDefault();
    const oe = V.trim(), ce = z.trim();
    !oe || !ce || (ee("idle"), M(oe, ce));
  }, G = async () => {
    if (!k || !T) return;
    let x = !1;
    try {
      x = !!await T(k);
    } catch {
      x = !1;
    }
    x ? ee("copied") : (ee("failed"), D(!0));
  }, Q = (x) => {
    const oe = x.hostLabel ?? (x.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${x.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${x.botId}`,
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
                disabled: a,
                onClick: S,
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
        h && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${j}`,
            role: j === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": j,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: h }),
              k && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": E,
                    onClick: () => D((x) => !x),
                    children: E ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                E && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: k
                    }
                  ),
                  T && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: I === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": I,
                      onClick: () => {
                        G();
                      },
                      children: I === "copied" ? "已重新复制 ✓" : I === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                X.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: R.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: X.map((x) => {
                  const oe = x.botId === r, ce = x.linkState === "linked_ready" && !x.paused;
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
                              className: `aio-status-dot ${ce ? "dot-ok" : x.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
                              Q(x),
                              oe && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              x.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              x.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: x.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          x.linkState === "linked_ready" && !oe && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${x.botId}`,
                              onClick: () => O(x.botId),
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
                            Q(x),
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
                    onClick: () => C((x) => !x),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        Y.length,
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
                    children: Y.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Y.map((x) => /* @__PURE__ */ e.jsxs(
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
                                Q(x),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: f ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: de,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: V,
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
                    value: z,
                    onChange: (x) => le(x.target.value)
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
                    onClick: () => d(!1),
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
              onClick: () => d(!0),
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
const Fa = Object.freeze([]), wt = Object.freeze({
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
function za(s) {
  return s.hasVideoStudioMcp || s.installedOvsSkills.length > 0 || !!s.soulCapabilityTag || s.linkState === "linked_ready" || s.linkState === "capable_unbound" || s.linkState === "needs_mcp_setup";
}
function La(s) {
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
function _e(s, t, n) {
  if (t.length === 0) return "";
  if (n && t.includes(n))
    return n;
  const r = new Set(t), u = s.filter((a) => r.has(a.botId));
  return u.find((a) => a.hasVideoStudioMcp)?.botId ?? u[0]?.botId ?? t[0] ?? "";
}
function et(s) {
  return s.filter((t) => !t.isRemoteHost && za(t)).map((t) => t.botId);
}
function us({
  open: s,
  initialTab: t = "import-group",
  locale: n,
  provisioningMode: r,
  existingGroups: u,
  discoveredBots: a = Fa,
  loadingGroups: h = !1,
  busy: j = !1,
  provisioningResult: k = null,
  statusMessage: v = null,
  statusTone: g = "info",
  errorMessage: S = null,
  autoExpandPrompt: b = !1,
  onClose: O,
  onRefreshGroups: M,
  onImportGroup: T,
  onProvisionTemplate: $,
  onRefreshTemplateStatus: p,
  onCopyGuidedSetup: C
}) {
  const f = l.useMemo(
    () => u.filter((i) => i.groupKind !== "custom_bots"),
    [u]
  ), d = l.useMemo(() => {
    const i = /* @__PURE__ */ new Map();
    for (const c of a)
      c.origin === "orca_real_bot" && !i.has(c.botId) && i.set(c.botId, La(c));
    for (const c of u)
      for (const w of c.members)
        i.has(w.botId) || i.set(w.botId, w);
    return Array.from(i.values());
  }, [a, u]), E = f.length > 0, D = f.find((i) => i.isVideoStudioCapable !== !1) ?? f[0] ?? null, [A, F] = l.useState(t), [I, ee] = l.useState(
    () => E ? "orca-group" : "custom-bots"
  ), [V, P] = l.useState(!1), [z, le] = l.useState("all"), [W, ne] = l.useState(
    () => D?.groupId ?? ""
  ), [X, q] = l.useState(
    () => E && D ? D.members.map((i) => i.botId) : et(d)
  ), [Y, R] = l.useState(() => {
    const i = E && D ? D.members.map((w) => w.botId) : et(d), c = E && D ? D.members : d;
    return _e(c, i, "");
  }), [de, G] = l.useState(!1), [Q, x] = l.useState(""), [oe, ce] = l.useState("ai-ad-4bot-crew"), Z = l.useMemo(
    () => Ye.find(
      (i) => i.templateId === oe
    ) ?? Ye[0],
    [oe]
  ), [y, L] = l.useState(
    Z.defaultGroupName
  ), [re, xe] = l.useState(""), [ue, he] = l.useState(
    () => Z.members.map((i) => i.roleKey)
  ), [ve, ge] = l.useState(
    () => Object.fromEntries(
      Z.members.map((i) => [i.roleKey, i.defaultName])
    )
  ), [J, fe] = l.useState(
    () => Z.members.find((i) => i.isDefaultLead)?.roleKey ?? Z.members[0].roleKey
  ), [B, ie] = l.useState(!1), [_, H] = l.useState(b), [te, Se] = l.useState(b);
  b && !te ? (Se(!0), H(!0)) : !b && te && Se(!1);
  const [ye, we] = l.useState(
    "idle"
  );
  l.useEffect(() => {
    s && (F(t), P(!1));
  }, [s, t]);
  const Ee = l.useMemo(() => {
    const i = f.map((w) => `${w.groupId}:${w.members.map((se) => se.botId).join(",")}`).join("|"), c = d.map((w) => w.botId).join(",");
    return `${i}::${c}`;
  }, [f, d]);
  l.useEffect(() => {
    if (!V) {
      const i = f.length > 0 ? "orca-group" : "custom-bots";
      if (ee(i), i === "orca-group") {
        const c = f.find((w) => w.groupId === W) ?? f.find((w) => w.isVideoStudioCapable !== !1) ?? f[0];
        if (c) {
          ne(c.groupId);
          const w = c.members.map((se) => se.botId);
          q(w), R(
            (se) => _e(c.members, w, se)
          );
        }
      } else {
        const c = et(d);
        q(c), R(
          (w) => _e(d, c, w)
        );
      }
    }
  }, [Ee, V]);
  const Ce = (i) => {
    const c = Ye.find(
      (w) => w.templateId === i
    );
    c && (ce(c.templateId), L(c.defaultGroupName), he(c.members.map((w) => w.roleKey)), ge(
      Object.fromEntries(c.members.map((w) => [w.roleKey, w.defaultName]))
    ), fe(
      c.members.find((w) => w.isDefaultLead)?.roleKey ?? c.members[0].roleKey
    ), we("idle"));
  }, ze = (i) => {
    he((c) => {
      if (c.includes(i)) {
        if (c.length <= 1) return c;
        const w = c.filter((se) => se !== i);
        return J === i && w[0] && fe(w[0]), w;
      }
      return [...c, i];
    });
  };
  if (!s) return null;
  const Me = f.filter(
    (i) => i.isVideoStudioCapable !== !1
  ), Ie = f.filter(
    (i) => i.isVideoStudioCapable === !1
  ), je = Q.trim().toLowerCase(), Te = je ? Ie.map((i) => ({
    ...i,
    members: i.members.filter(
      (c) => c.displayName.toLowerCase().includes(je) || c.specialtySummary.toLowerCase().includes(je)
    )
  })).filter(
    (i) => i.name.toLowerCase().includes(je) || i.members.length > 0
  ) : Ie, Oe = Me.length > 0 ? de ? [...Me, ...Te] : Me : de ? Te : [], me = Oe.find((i) => i.groupId === W) ?? Oe[0] ?? null, Ae = (i) => {
    if (P(!0), ee(i), i === "custom-bots") {
      const c = et(d);
      q(c), R(_e(d, c, ""));
    } else if (me) {
      const c = me.members.map((w) => w.botId);
      q(c), R(_e(me.members, c, ""));
    }
  }, Ue = (i) => {
    ne(i.groupId);
    const c = i.members.map((w) => w.botId);
    q(c), R(_e(i.members, c, ""));
  }, be = I === "orca-group" ? me?.members ?? [] : d, m = I === "custom-bots" && z === "local" ? d.filter((i) => !i.isRemoteHost) : be, U = new Set(X), K = be.filter(
    (i) => U.has(i.botId)
  ), ae = K.length, Ve = be.length, He = be.some((i) => !i.isRemoteHost), tt = be.some((i) => i.isRemoteHost === !0), at = He && tt, Pe = (i) => {
    q((c) => {
      const w = c.includes(i), se = w ? c.filter((Ze) => Ze !== i) : [...c, i];
      return w && Y === i ? R(_e(be, se, "")) : !w && !Y && R(i), se;
    });
  }, ke = (i) => {
    q((c) => c.includes(i) ? c : [...c, i]), R(i);
  }, pe = () => {
    const i = m.map((c) => c.botId);
    q((c) => {
      const w = Array.from(/* @__PURE__ */ new Set([...c, ...i]));
      return R(
        (se) => _e(be, w, se)
      ), w;
    });
  }, st = () => {
    q([]), R("");
  }, Le = () => {
    const i = be.filter((c) => !c.isRemoteHost).map((c) => c.botId);
    q(i), R(
      (c) => _e(be, i, c)
    );
  }, Re = () => {
    if (ae === 0) return;
    const i = K.map((w) => w.botId), c = Y && i.includes(Y) ? Y : i[0] ?? null;
    if (I === "orca-group" && me) {
      T({
        groupId: me.groupId,
        groupName: me.name,
        memberBotIds: i,
        defaultResponderBotId: c
      });
      return;
    }
    T({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: i,
      defaultResponderBotId: c
    });
  }, Ke = () => {
    const i = {};
    for (const w of ue) {
      const se = (ve[w] ?? "").trim();
      se && (i[w] = se);
    }
    const c = re.trim();
    we("idle"), $({
      templateId: Z.templateId,
      groupName: y.trim() || Z.defaultGroupName,
      selectedRoleKeys: [...ue],
      memberNameOverrides: i,
      defaultLeadRoleKey: J,
      ...c ? { worktreeSelector: c } : {}
    });
  }, Be = () => {
    const i = Z.members.filter((c) => ue.includes(c.roleKey)).map((c) => ({
      roleKey: c.roleKey,
      requestedName: (ve[c.roleKey] ?? c.defaultName).trim(),
      isDefaultLead: c.roleKey === J
    }));
    p({
      templateId: Z.templateId,
      groupName: y.trim() || Z.defaultGroupName,
      memberRequests: i
    });
  }, $e = k?.botPromptText ?? k?.guidedGroupSetupPayload?.starterPromptZh ?? null, Ge = async () => {
    if (!$e || !C) return;
    let i = !1;
    try {
      i = !!await C($e);
    } catch {
      i = !1;
    }
    i ? we("copied") : (we("failed"), H(!0));
  }, De = k?.memberStatuses ?? [], Fe = De.filter(
    (i) => i.state === "ready_linked" || i.state === "created_missing_mcp"
  ).length, o = De.length, N = f.length === 0 && d.length === 0, We = j ? "正在接入本工程…" : I === "orca-group" && me ? `导入「${me.name}」（${ae} 位成员）` : `接入已选 ${ae} 位 Bot`, pt = (i) => /* @__PURE__ */ e.jsxs(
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
            ae,
            " / ",
            Ve,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: m.map((c) => {
          const w = U.has(c.botId), se = w && c.botId === Y, Ze = c.hostLabel ?? (c.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${w ? "" : "ovs-bot-row-muted"}`,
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
                      checked: w,
                      onChange: () => Pe(c.botId)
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
                          children: Ze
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
                    onClick: () => ke(c.botId),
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
      "aria-label": n === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": r,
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
              onClick: O,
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
              "aria-selected": A === "import-group",
              className: `ovs-wizard-tab-btn ${A === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": A === "create-template",
              className: `ovs-wizard-tab-btn ${A === "create-template" ? "ovs-wizard-tab-active" : ""}`,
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
        S && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: S
          }
        ),
        A === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${I === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": I === "orca-group",
                          onClick: () => Ae("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${I === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": I === "custom-bots",
                          onClick: () => Ae("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  I === "orca-group" && Ie.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    de && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: Q,
                        onChange: (i) => x(i.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": de,
                        onClick: () => G((i) => !i),
                        children: de ? "收起其他项目群组" : `展开其他项目群组 (${Ie.length})`
                      }
                    )
                  ] }),
                  I === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${z === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": z === "local",
                            onClick: () => le("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${z === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": z === "all",
                            onClick: () => le("all"),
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
                      onClick: M,
                      children: h ? "刷新中…" : "刷新发现"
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
                        onClick: () => F("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : I === "orca-group" ? Oe.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      d.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => Ae("custom-bots"),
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
                    children: Oe.map((i) => {
                      const c = me?.groupId === i.groupId, w = i.hostLabel ?? (i.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${c ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${i.groupId}`,
                          "aria-pressed": c,
                          onClick: () => Ue(i),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: i.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${i.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${i.groupId}`,
                                    children: w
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
                me && pt(`成员勾选：${me.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: j || !me || ae === 0,
                    onClick: Re,
                    children: We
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
                    disabled: j || ae === 0,
                    onClick: Re,
                    children: We
                  }
                ) })
              ] })
            ]
          }
        ),
        A === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: Ye.map((i) => {
                    const c = i.templateId === Z.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${c ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${i.templateId}`,
                        "aria-pressed": c,
                        onClick: () => Ce(i.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: i.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              i.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: i.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: i.members.map((w) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: w.isDefaultLead ? `★ ${w.defaultName}` : w.defaultName }, w.roleKey)) })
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
                  "aria-expanded": B,
                  onClick: () => ie((i) => !i),
                  children: B ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              B && /* @__PURE__ */ e.jsxs(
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
                            onChange: (i) => xe(i.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Z.members.map((i) => {
                      const c = ue.includes(i.roleKey), w = i.roleKey === J;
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
                                    value: ve[i.roleKey] ?? i.defaultName,
                                    onChange: (se) => ge((Ze) => ({
                                      ...Ze,
                                      [i.roleKey]: se.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !c,
                                    className: `ovs-crown-btn ${w ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${i.roleKey}`,
                                    onClick: () => fe(i.roleKey),
                                    children: w ? "★ 默认" : "☆"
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
                    disabled: j || ue.length === 0,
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
                    onClick: Be,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              De.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            Fe,
                            " / ",
                            o
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: De.map((i) => {
                      const c = wt[i.state] ?? wt.awaiting_bot_chat_handoff;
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
              $e && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": _,
                    onClick: () => H((i) => !i),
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
                          children: $e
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
                            Ge();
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
function ps({
  open: s,
  locale: t,
  initialTab: n = "soul",
  bots: r,
  activeBotId: u = null,
  environmentId: a = "local",
  initialSoulState: h = null,
  onClose: j,
  onReadLocalBotSoul: k,
  onSaveLocalBotSoul: v,
  onMutateBotTools: g,
  onCreateClientHostedTeam: S
}) {
  const [b, O] = l.useState(n), [M, T] = l.useState(
    u ?? r[0]?.botId ?? ""
  ), [$, p] = l.useState(
    h
  ), [C, f] = l.useState(
    h?.editableBody ?? ""
  ), [d, E] = l.useState(
    h?.installedSkills ?? []
  ), [D, A] = l.useState(
    h?.hasVideoStudioMcp ?? !1
  ), [F, I] = l.useState(!1), [ee, V] = l.useState(null), [P, z] = l.useState(null), [le, W] = l.useState("OVS 创作团队"), [ne, X] = l.useState("ovs-creative-team"), [q, Y] = l.useState("video-director"), [R, de] = l.useState("分镜导演"), [G, Q] = l.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (l.useEffect(() => {
    O(n);
  }, [n]), l.useEffect(() => {
    u && T(u);
  }, [u]), l.useEffect(() => {
    if (!(!s || b !== "soul" || !M || !k)) {
      if (h && h.botId === M) {
        p(h), f(h.editableBody), E(h.installedSkills), A(h.hasVideoStudioMcp);
        return;
      }
      I(!0), z(null), k({ botId: M, environmentId: a }).then((y) => {
        p(y), f(y.editableBody), E(y.installedSkills), A(y.hasVideoStudioMcp), !y.ok && y.error && z(y.error);
      }).catch((y) => {
        z(y instanceof Error ? y.message : String(y));
      }).finally(() => I(!1));
    }
  }, [s, b, M, a, k, h]), !s) return null;
  const x = Xe(C), oe = async (y) => {
    if (y.preventDefault(), z(null), V(null), x) {
      z(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (Qe(C) || gt(C)) {
      z(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!$ || !v)) {
      I(!0);
      try {
        const L = await v({
          botId: $.botId,
          editableBody: C,
          expectedRedLinesSha256: $.redLinesSha256,
          enabledSkills: d
        });
        L.ok ? V(L.messageZh) : z(L.messageZh);
      } catch (L) {
        z(L instanceof Error ? L.message : String(L));
      } finally {
        I(!1);
      }
    }
  }, ce = async () => {
    if (!(!M || !g)) {
      I(!0), z(null), V(null);
      try {
        const L = await g({
          environmentId: a,
          botId: M,
          action: D ? "rm" : "add",
          toolName: "video-studio"
        });
        L.ok ? (A(L.hasVideoStudioMcp), V(L.messageZh)) : z(L.messageZh);
      } catch (y) {
        z(y instanceof Error ? y.message : String(y));
      } finally {
        I(!1);
      }
    }
  }, Z = async (y) => {
    if (y.preventDefault(), z(null), V(null), Xe(le) || Xe(R) || Xe(G)) {
      z("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (Qe(le) || Qe(R) || Qe(G) || gt(G)) {
      z("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (S) {
      I(!0);
      try {
        const L = await S({
          teamId: ne.trim(),
          teamName: le.trim(),
          environmentId: a,
          roles: [
            {
              roleSlug: q.trim(),
              displayName: R.trim(),
              purpose: G.trim(),
              skills: vt.map((re) => re.skillId)
            }
          ]
        });
        L.ok ? V(L.messageZh) : z(L.error ?? L.messageZh);
      } catch (L) {
        z(L instanceof Error ? L.message : String(L));
      } finally {
        I(!1);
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
              "aria-selected": b === "soul",
              className: `ovs-import-mode-btn ${b === "soul" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-soul",
              onClick: () => O("soul"),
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
              onClick: () => O("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        ee && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: ee }),
        P && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: P }),
        b === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (y) => void oe(y), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: M,
                onChange: (y) => T(y.target.value),
                children: r.map((y) => /* @__PURE__ */ e.jsxs("option", { value: y.botId, children: [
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
              D ? "已挂载" : "未挂载"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "soul-toggle-mcp-btn",
                disabled: F || !g,
                onClick: () => void ce(),
                children: D ? "移除 video-studio 工具" : "一键挂载 video-studio 工具"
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
                value: C,
                onChange: (y) => f(y.target.value)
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
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: vt.map((y) => {
              const L = d.includes(y.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: L,
                    onChange: (re) => {
                      E(
                        (xe) => re.target.checked ? [.../* @__PURE__ */ new Set([...xe, y.skillId])] : xe.filter((ue) => ue !== y.skillId)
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
              disabled: F || x || !$?.ok,
              children: F ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (y) => void Z(y), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: le,
                onChange: (y) => W(y.target.value)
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
                value: ne,
                onChange: (y) => X(y.target.value)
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
                onChange: (y) => Y(y.target.value)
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
                value: R,
                onChange: (y) => de(y.target.value)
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
                value: G,
                onChange: (y) => Q(y.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: F || !S,
              children: F ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function Ra(s) {
  return ta[s === "director-bot" || s === "visual-grade-bot" || s === "audio-beat-bot" || s === "edit-export-bot" ? s : "director-bot"];
}
function hs({
  open: s,
  locale: t,
  pendingPatches: n,
  pendingNeedsMeCards: r,
  activeExecutionPlan: u,
  conflictSessions: a,
  autoApprovePolicy: h,
  conflictAuditLog: j,
  rolledBackAuditIds: k,
  activeComparePatchId: v,
  activeCompareCandidateId: g,
  pendingNeedsMeDecisionIds: S,
  onClose: b,
  onAcceptPatch: O,
  onRejectPatch: M,
  onToggleComparePatch: T,
  onSelectNeedsMeOption: $,
  onFreeformNeedsMeReply: p,
  onToggleSplitCompareCandidate: C,
  onToggleAutoApprovePolicy: f,
  onRollbackConflictAudit: d
}) {
  if (!s) return null;
  const E = new Set(k), D = [...j].reverse().find((A) => !E.has(A.auditId));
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
        r.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: r.map((A) => {
              const F = A.conflictId ? a.find((I) => I.conflictId === A.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                la,
                {
                  locale: t,
                  card: A,
                  activePlan: u,
                  conflictSession: F,
                  autoApprovePolicy: h,
                  conflictAuditLog: j,
                  rolledBackAuditIds: k,
                  activeCompareCandidateId: g,
                  actionPending: !!S?.has(A.decisionId),
                  onSelectOption: $,
                  onFreeformReply: p,
                  onToggleSplitComparePatch: C,
                  onToggleAutoApprovePolicy: f,
                  onRollbackConflictAudit: d
                },
                A.decisionId
              );
            })
          }
        ),
        D && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                D.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => d(D.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        n.length === 0 && r.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: n.map((A) => {
          const F = Ra(A.authorBotId), I = v === A.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${A.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: A.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${A.patchId}`,
                      onClick: () => O(A.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${I ? "aio-btn-active" : ""}`,
                      onClick: () => T(A.patchId),
                      children: I ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => M(A.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            A.patchId
          );
        }) })
      ]
    }
  );
}
export {
  Ja as A,
  es as C,
  Xa as D,
  ds as E,
  ls as G,
  Ya as I,
  ns as M,
  is as O,
  hs as P,
  rs as S,
  ps as T,
  kt as W,
  as as a,
  ss as b,
  ts as c,
  Qa as d,
  qa as e,
  Wa as f,
  os as g,
  cs as h,
  ms as i,
  us as j,
  Ia as k,
  Za as l,
  Ga as s
};
