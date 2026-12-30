/* Bundled offline from IcestoneTech/video-studio-core@72afcd23e0ebf07c20297ab6a487bcb167c11287 (@ovs/workbench-ui) */
import { AestheticEvaluationReportSchema as Vt, ah as Ht, SIM_RETRIEVAL_TOP_K as Kt, ai as Wt, aj as Gt, ak as qt, a1 as vt, al as ot, a9 as Dt, MATH_EXPLAINER_TEMPLATES as ft, am as Yt, x as Xt, getMathExplainerTemplate as yt, an as Qt, ao as Jt, getProjectTimelines as ea, getActiveTimelineId as ta, y as aa, B as rt, ap as sa, aq as gt, ar as na, as as lt, at as Ot, au as ia, av as oa, aw as ra, af as la, ag as da, a5 as ca, ax as ua, ay as ma, az as pa, aA as ha, aB as tt, containsPlaintextApiCredential as at, DEFAULT_BUILTIN_OVS_SKILLS as jt, hasRedLinesHeading as st, hasUnclosedCodeFence as Nt, _ as ba } from "./core-schema.js";
import { g as xa, G as dt, u as ga, c as va, f as fa, b as ya, a as ja, S as Na, N as Ca } from "./workbench-components.js";
import { r as n, j as e } from "./react-vendor.js";
import { o as Pt, s as Pe, a as Ct, d as ka, n as Sa } from "./zod-vendor.js";
import { o as ct, M as kt, P as St, j as wt, l as wa, n as Ia } from "./ovs-engines.js";
const It = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], _a = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, Ea = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function za(s) {
  return Ht(s) || _a.test(s);
}
const Aa = Pt({
  timecode: Pe().trim().min(1).max(40).optional(),
  label: Pe().trim().min(1).max(240)
}).strict(), Ma = Pt({
  title: Pe().trim().min(1).max(160),
  lutLabel: Pe().trim().min(1).max(120).optional(),
  lutId: Pe().trim().min(1).max(80).optional(),
  bpm: Sa().finite().positive().max(300).optional(),
  pacing: Pe().trim().min(1).max(120).optional(),
  budgetLabel: Pe().trim().min(1).max(80).optional(),
  hook0to3s: Pe().trim().min(1).max(400),
  midBeats: Ct(ka([Pe().trim().min(1).max(240), Aa])).max(12).optional(),
  ctaEndcard: Pe().trim().min(1).max(240).optional(),
  activeSimPreferences: Ct(Pe().trim().min(1).max(160)).max(5).optional(),
  scopeTag: Pe().trim().min(1).max(80).optional()
}).strict();
function Ra(s) {
  let a;
  try {
    a = JSON.parse(s);
  } catch {
    return null;
  }
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const t = a, l = t.budgetLabel ?? (typeof t.budgetUsd == "number" && Number.isFinite(t.budgetUsd) ? `$${t.budgetUsd.toFixed(2)}` : typeof t.budget == "number" && Number.isFinite(t.budget) ? `$${t.budget.toFixed(2)}` : t.budget), p = {
    title: t.title,
    ...t.lutLabel !== void 0 || t.cinematicLut !== void 0 ? { lutLabel: t.lutLabel ?? t.cinematicLut } : {},
    ...t.lutId !== void 0 ? { lutId: t.lutId } : {},
    ...t.bpm !== void 0 ? { bpm: t.bpm } : {},
    ...t.pacing !== void 0 ? { pacing: t.pacing } : {},
    ...l !== void 0 ? { budgetLabel: l } : {},
    hook0to3s: t.hook0to3s ?? t.hook,
    ...t.midBeats !== void 0 || t.beats !== void 0 ? { midBeats: t.midBeats ?? t.beats } : {},
    ...t.ctaEndcard !== void 0 ? { ctaEndcard: t.ctaEndcard } : {},
    ...t.activeSimPreferences !== void 0 || t.rememberedPreferences !== void 0 ? {
      activeSimPreferences: t.activeSimPreferences ?? t.rememberedPreferences
    } : {},
    ...t.scopeTag !== void 0 ? { scopeTag: t.scopeTag } : {}
  }, d = Ma.safeParse(p);
  return d.success ? d.data : null;
}
function $a(s) {
  if (typeof s != "string") return;
  const a = s.trim();
  return Ea.test(a) ? a : void 0;
}
function ut(s, a) {
  if (typeof s != "string") return;
  const t = s.trim();
  return t.length > 0 && t.length <= a ? t : void 0;
}
function Ta(s) {
  let a;
  try {
    a = JSON.parse(s);
  } catch {
    return null;
  }
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const t = a, l = ut(
    t.contactSheetPngPath,
    4096
  ), p = $a(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), d = ut(t.videoPath, 4096), o = ut(t.scopeTag, 80);
  let y = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    y = t.report;
  else {
    const {
      contactSheetPngPath: v,
      contactSheetPreviewDataUrl: _,
      previewDataUrl: z,
      videoPath: u,
      scopeTag: P,
      ...S
    } = t;
    y = S;
  }
  const E = Vt.safeParse(y);
  return E.success ? {
    report: E.data,
    ...l ? { contactSheetPngPath: l } : {},
    ...p ? { contactSheetPreviewDataUrl: p } : {},
    ...d ? { videoPath: d } : {},
    ...o ? { scopeTag: o } : {}
  } : null;
}
const La = /^\s*```ovs-treatment\s*$/, Da = /^\s*```ovs-aesthetic-report\s*$/, Oa = /^\s*```\s*$/;
function Ss(s) {
  const a = s.split(/\r\n?|\n/), t = [];
  let l = [];
  const p = () => {
    const o = l.join(`
`);
    l = [], o.trim().length > 0 && t.push({ kind: "markdown", text: o });
  };
  let d = 0;
  for (; d < a.length; ) {
    const o = a[d], y = La.test(o), E = !y && Da.test(o);
    if (!y && !E) {
      l.push(o), d += 1;
      continue;
    }
    const v = d, _ = [];
    d += 1;
    let z = !1;
    for (; d < a.length; ) {
      if (Oa.test(a[d])) {
        z = !0, d += 1;
        break;
      }
      _.push(a[d]), d += 1;
    }
    if (!z) {
      l.push(...a.slice(v, d));
      continue;
    }
    const u = _.join(`
`);
    if (y) {
      const P = Ra(u);
      if (P) {
        p(), t.push({
          kind: "treatment",
          rawBlock: u,
          data: P
        });
        continue;
      }
    } else {
      const P = Ta(u);
      if (P) {
        p(), t.push({
          kind: "aesthetic-report",
          rawBlock: u,
          data: P
        });
        continue;
      }
    }
    l.push(...a.slice(v, d));
  }
  return p(), t;
}
function ws(s) {
  const a = s.filter((l) => l.status === "ADOPTED").slice(0, Kt);
  return a.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${a.map(
    (l) => `- [${l.scopeTag}] ${l.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function Is(s) {
  return Wt(s);
}
function _s(s, a) {
  return Gt(s, a);
}
const _t = Object.freeze([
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
]), Es = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), zs = Object.freeze([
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
function As(s, a = 120, t = 48e3) {
  const l = Math.max(1, Math.min(30, s)), p = Math.max(60, Math.min(200, a)), d = Math.round(l * t), o = new Float32Array(d), y = Math.round(60 / p * t), E = Math.round(0.025 * t);
  for (let v = 0; v < d; v += y) {
    const _ = Math.min(d, v + E);
    for (let z = v; z < _; z += 1) {
      const u = 1 - (z - v) / E, P = (z - v) / t;
      o[z] = 0.85 * u * Math.sin(2 * Math.PI * 120 * P);
    }
  }
  return o;
}
function Pa(s) {
  const a = Date.parse(s);
  if (!Number.isFinite(a)) return "";
  try {
    return new Date(a).toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return s.slice(0, 16);
  }
}
function Ms({
  open: s,
  locale: a,
  boundProjectPath: t,
  projects: l,
  loading: p,
  statusMessage: d,
  onClose: o,
  onOpenNativeDialog: y,
  onNewProject: E,
  onSaveProject: v,
  onOpenKnownProject: _
}) {
  const z = n.useRef(null);
  return n.useEffect(() => {
    if (!s || typeof window > "u" || typeof document > "u") return;
    const u = (S) => {
      S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), o());
    }, P = (S) => {
      const O = S.target;
      O && (z.current?.contains(O) || O instanceof Element && O.closest('[data-testid="topbar-open-project-menu-btn"]') || o());
    };
    return window.addEventListener("keydown", u), document.addEventListener("mousedown", P), () => {
      window.removeEventListener("keydown", u), document.removeEventListener("mousedown", P);
    };
  }, [s, o]), s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: z,
      className: "aio-popover aio-project-switcher-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "打开或切换工程" : "Open or Switch Project",
      "data-testid": "project-switcher-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "工程文件与项目切换" : "Projects" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: a === "zh-CN" ? "快速打开本地项目或新建工程" : "Open existing projects or create new" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: o,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-actions", children: [
          y && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "project-menu-open-btn",
              onClick: () => {
                o(), y();
              },
              children: a === "zh-CN" ? "从本地打开已有工程… (Cmd+O)" : "Open Project… (Cmd+O)"
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-sub-actions", children: [
            E && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-new-btn",
                onClick: () => {
                  o(), E();
                },
                children: a === "zh-CN" ? "新建空白工程" : "New Project"
              }
            ),
            v && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-save-btn",
                onClick: () => {
                  v();
                },
                children: a === "zh-CN" ? "保存工程" : "Save"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-section", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-heading", children: [
            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "已有本地项目" : "Local Projects" }),
            p && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "扫描中…" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-project-local-list", "data-testid": "project-menu-local-list", children: l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text aio-project-empty", children: p ? "正在读取本地项目…" : "暂无本地项目" }) : l.map((u) => {
            const P = !!(t && u.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${P ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: u.filePath,
                onClick: () => {
                  o(), _?.(u.filePath);
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-project-local-name", children: u.name }),
                    P && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-meta", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      u.timelineCount,
                      " 条时间轴"
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { children: Pa(u.updatedAtIso) })
                  ] })
                ]
              },
              u.filePath
            );
          }) })
        ] }),
        d && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-status", role: "status", children: d })
      ]
    }
  ) : null;
}
function Rs({
  open: s,
  report: a,
  defaultScopeTag: t = "current-style",
  onClose: l,
  onSubmitTasteCorrection: p
}) {
  const [d, o] = n.useState(""), [y, E] = n.useState(
    "current_style"
  ), [v, _] = n.useState(!1), [z, u] = n.useState(null), [P, S] = n.useState(null);
  if (!s) return null;
  const O = y === "global" ? "global" : t.trim() || "current-style", Z = (M) => {
    const C = !!z;
    u(null), S(null), o((w) => {
      const V = w.trim();
      if (C || !V || It.includes(V))
        return M;
      const R = `${V}；${M}`;
      return R.length <= 140 ? R : M;
    });
  }, f = async (M) => {
    M.preventDefault(), u(null), S(null);
    const C = d.trim();
    if (!C) {
      u("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (C.length > 140) {
      u("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (za(C)) {
      u("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    _(!0);
    try {
      const w = await p({
        directive: C,
        scopeMode: y,
        scopeTag: O,
        report: a
      });
      if (w && !w.ok) {
        u("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      S("已沉淀到团队品味经验并派发局部返修"), o("");
    } catch (w) {
      u(
        w instanceof Error ? w.message : "提交品味纠偏失败，请检查输入。"
      );
    } finally {
      _(!1);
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
              onClick: l,
              children: "✕"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: It.map((M) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${d.trim() === M ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${M}`,
            onClick: () => Z(M),
            children: M
          },
          M
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (M) => void f(M), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: d,
              disabled: v,
              onChange: (M) => {
                o(M.target.value), z && u(null), P && S(null);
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
                  checked: y === "current_style",
                  onChange: () => E("current_style")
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
                  checked: y === "global",
                  onChange: () => E("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          z && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: z }),
          P && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: P }),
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
const Fa = [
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
], Ba = [
  "fal",
  "runway",
  "flux",
  "kling",
  "veo",
  "comfyui"
];
function Ua(s) {
  for (const a of Ba) {
    const t = s.find((l) => l.providerId === a);
    if (t?.lastBalance && (t.lastBalance.status === "available" || t.lastBalance.status === "permission_required"))
      return t;
  }
  return null;
}
function Za(s, a) {
  if (a.status === "available" && a.unit === "usd" && a.amount !== void 0) {
    const t = a.amount < 0 ? "-" : "";
    return `${s} 账户余额：${t}$${Math.abs(a.amount).toFixed(2)}`;
  }
  return `${s} 账户余额：${a.formattedLabel}`;
}
function $s({
  open: s,
  locale: a,
  permissionMode: t,
  budgetGuard: l,
  projectSpentUsd: p,
  costLedger: d,
  vaultRecords: o = [],
  onRefreshProviderBalance: y,
  onChangePermissionMode: E,
  onUpdateBudgetCap: v,
  onOpenModelSettings: _
}) {
  const [z, u] = n.useState(
    () => l.projectCostCapUsd.toFixed(2)
  ), [P, S] = n.useState(
    () => l.runCostCapUsd.toFixed(2)
  ), [O, Z] = n.useState(null), [f, M] = n.useState(!1), C = n.useRef(!1), w = n.useRef(0), V = n.useRef(!0);
  if (n.useEffect(() => (V.current = !0, () => {
    V.current = !1, C.current = !1, w.current += 1;
  }), []), n.useEffect(() => {
    u(l.projectCostCapUsd.toFixed(2)), S(l.runCostCapUsd.toFixed(2)), Z(null), s || (C.current = !1, w.current += 1, M(!1));
  }, [s, l.projectCostCapUsd, l.runCostCapUsd]), !s) return null;
  const R = qt(l), I = Math.max(0.01, l.projectCostCapUsd), B = R ? 0 : Math.min(100, Math.round(p / I * 100)), L = `$${p.toFixed(2)}/$${Number.isInteger(l.projectCostCapUsd) ? l.projectCostCapUsd.toFixed(0) : l.projectCostCapUsd.toFixed(2)}`, H = () => {
    if (!v) return;
    const g = z.trim(), U = P.trim(), J = g === "" ? Number.NaN : Number(g), re = U === "" ? Number.NaN : Number(U);
    if (!Number.isFinite(J) || !Number.isFinite(re) || J < 0 || J > 1e5 || re < 0 || re > 100) {
      Z(
        a === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let ne = ot(re, "runCostCapUsd"), Y = ot(J, "projectCostCapUsd");
    const te = l.projectCostCapUsd <= 0 || l.runCostCapUsd <= 0, x = Y < l.projectCostCapUsd - 1e-12, D = Math.abs(ne - l.runCostCapUsd) <= 1e-12;
    te && Y > l.projectCostCapUsd + 1e-12 && Y > 0 && D && ne <= 0 ? ne = ot(
      Math.min(Dt.runCostCapUsd, Y),
      "runCostCapUsd"
    ) : ne > Y + 1e-12 && (x && D ? ne = Y : Y = ne), Z(null), u(Y.toFixed(2)), S(ne.toFixed(2)), v(ne, Y);
  }, k = Ua(o);
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-cost-ledger-panel ovs-composer-upward-popover ovs-guardrail-popover",
      "data-testid": "cost-ledger-panel",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "执行护栏与费用预算" : "Guardrail & Budget",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
          /* @__PURE__ */ e.jsxs("strong", { children: [
            "🛡 ",
            a === "zh-CN" ? "执行护栏与费用预算" : "Execution Guardrail & Budget"
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: R ? a === "zh-CN" ? `单次上限 $0.00 · 工程 ${L}（$0 纯本地）` : `Run $0.00 · Project ${L} ($0 Local)` : `单次上限 $${l.runCostCapUsd.toFixed(2)} · 工程 ${L}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Fa.map((g) => {
          const U = t === g.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": U,
              className: `aio-chip-btn ${U ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${g.mode}`,
              title: g.descZh,
              onMouseDown: (J) => J.preventDefault(),
              onClick: () => E?.(g.mode),
              children: a === "zh-CN" ? g.labelZh : g.labelEn
            },
            g.mode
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
        k && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: k.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Za(
                k.providerId,
                k.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: f || !y,
                  onMouseDown: (g) => g.preventDefault(),
                  onClick: () => {
                    if (!y || C.current) return;
                    C.current = !0;
                    const g = ++w.current;
                    M(!0), (async () => {
                      try {
                        await y(k.providerId);
                      } catch {
                      } finally {
                        w.current === g && (C.current = !1, V.current && M(!1));
                      }
                    })();
                  },
                  children: f ? "刷新中" : "刷新"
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
                className: `aio-chip-btn ${R ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (g) => g.preventDefault(),
                onClick: () => {
                  Z(null), v(0, 0);
                },
                children: a === "zh-CN" ? "$0 纯本地" : "$0 Local"
              }
            ),
            [
              { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
              { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
              { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
            ].map((g) => /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${!R && Math.abs(l.runCostCapUsd - g.run) <= 1e-6 && Math.abs(l.projectCostCapUsd - g.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (U) => U.preventDefault(),
                onClick: () => {
                  Z(null), v(g.run, g.proj);
                },
                children: g.label
              },
              g.label
            )),
            _ && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (g) => g.preventDefault(),
                onClick: _,
                children: "模型与密钥设置"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-custom-row", "data-testid": "guardrail-custom-cap-form", children: [
            /* @__PURE__ */ e.jsxs("label", { className: "ovs-guardrail-custom-field", children: [
              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "工程总预算 ($)" : "Project ($)" }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "number",
                  min: 0,
                  max: 1e5,
                  step: "0.5",
                  inputMode: "decimal",
                  "data-testid": "guardrail-custom-project-cap-input",
                  value: z,
                  onChange: (g) => {
                    u(g.target.value), O && Z(null);
                  },
                  onKeyDown: (g) => {
                    g.key === "Enter" && (g.preventDefault(), g.stopPropagation(), H());
                  }
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("label", { className: "ovs-guardrail-custom-field", children: [
              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "单次上限 ($)" : "Run ($)" }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "number",
                  min: 0,
                  max: 100,
                  step: "0.1",
                  inputMode: "decimal",
                  "data-testid": "guardrail-custom-run-cap-input",
                  value: P,
                  onChange: (g) => {
                    S(g.target.value), O && Z(null);
                  },
                  onKeyDown: (g) => {
                    g.key === "Enter" && (g.preventDefault(), g.stopPropagation(), H());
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
                onMouseDown: (g) => g.preventDefault(),
                onClick: H,
                children: a === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          O && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: O })
        ] }),
        d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: d.slice(-6).map((g) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            vt(g.stepId),
            " ·",
            " ",
            vt(g.providerId)
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
            "$",
            (g.actualCostUsd ?? g.estimatedCostUsd).toFixed(2)
          ] })
        ] }, g.entryId)) })
      ]
    }
  );
}
const Va = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function Ts({
  open: s,
  locale: a,
  orcaConnected: t,
  loadingEngines: l = !1,
  loadingModels: p = !1,
  engines: d,
  models: o,
  selectedAgentId: y,
  selectedModelId: E,
  selectedEffort: v,
  hasActiveSession: _,
  onSelectEngine: z,
  onSelectModel: u,
  onSelectEffort: P
}) {
  if (!s) return null;
  const S = !t || d.length === 0, O = o.find((f) => f.modelId === E) ?? o.find((f) => f.isDefault) ?? o[0] ?? null, Z = !!(O && O.effortsKnown !== !1 && O.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: S ? /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "ovs-model-offline-box",
          "data-testid": "composer-model-offline-notice",
          children: [
            /* @__PURE__ */ e.jsx("strong", { children: l ? "正在检测本机 Agent 引擎…" : "离线内置引擎（未连接 Orca）" }),
            /* @__PURE__ */ e.jsx("small", { children: "连接 Orca 后将自动加载本机真实已安装引擎（Codex / Antigravity / Claude 等）与对应模型列表。" })
          ]
        }
      ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "已安装引擎" : "ENGINES" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: d.map((f) => {
          const M = f.agentId === y;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": M,
              className: `aio-chip-btn ${M ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${f.agentId}`,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => z(f.agentId),
              children: f.displayName
            },
            f.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "可用模型" : "MODELS" }),
        p ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: o.map((f) => {
          const M = f.modelId === O?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": M,
              className: `ovs-harness-menu-item ${M ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${f.modelId}`,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => u(
                f.modelId,
                f.defaultEffort ?? f.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  M ? "✓ " : "",
                  f.label
                ] }),
                f.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            f.modelId
          );
        }) }),
        Z && O && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: O.efforts.map((f) => {
            const M = (v ?? O.defaultEffort) === f;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${M ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${f}`,
                onMouseDown: (C) => C.preventDefault(),
                onClick: () => P(f),
                children: Va[f]
              },
              f
            );
          }) })
        ] }),
        _ && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function Ls({
  open: s,
  locale: a,
  onPickAttachment: t,
  onTriggerMention: l,
  onTriggerSlash: p,
  onTriggerSkills: d
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-plus-menu-popover",
      "data-testid": "composer-plus-menu-popover",
      role: "menu",
      "aria-label": a === "zh-CN" ? "创作工具菜单" : "Composer Actions",
      children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "menuitem",
            className: "ovs-harness-menu-item",
            "data-testid": "harness-attach-file-btn",
            onMouseDown: (o) => o.preventDefault(),
            onClick: t,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "📎 ",
                a === "zh-CN" ? "添加附件" : "Attachment"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "视频 / 音频 / 图片" : "Media & files" })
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
            onMouseDown: (o) => o.preventDefault(),
            onClick: l,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "@ ",
                a === "zh-CN" ? "点名成员" : "Mention Member"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "指定成员或 @everyone" : "Target member" })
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
            onMouseDown: (o) => o.preventDefault(),
            onClick: p,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "/ ",
                a === "zh-CN" ? "快捷指令" : "Slash Command"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "规划 / 调色 / 卡点" : "Workflows" })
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
            onMouseDown: (o) => o.preventDefault(),
            onClick: d,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "✦ ",
                a === "zh-CN" ? "创作技能" : "Creative Skill"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "预设视频编排技能" : "Installed skills" })
            ] })
          }
        )
      ]
    }
  ) : null;
}
function Ds({
  open: s,
  locale: a,
  members: t,
  defaultResponderBotId: l,
  mentionOnly: p,
  onSelectResponder: d,
  onSelectMentionOnly: o
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-replies-popover",
      "data-testid": "composer-replies-popover",
      role: "listbox",
      "aria-label": a === "zh-CN" ? "选择默认回复成员" : "Default Responder",
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "默认接单成员" : "DEFAULT RESPONDER" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((y) => {
          const E = !p && y.botId === l;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": E,
              className: `ovs-harness-menu-item ${E ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${y.botId}`,
              onMouseDown: (v) => v.preventDefault(),
              onClick: () => d(y.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  E ? "✓ " : "",
                  y.displayName
                ] }),
                /* @__PURE__ */ e.jsx("span", { children: y.paused ? "已暂停" : y.isRemoteHost ? y.hostLabel ?? "远端" : "本机" })
              ] })
            },
            y.botId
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
            onMouseDown: (y) => y.preventDefault(),
            onClick: o,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                p ? "✓ " : "",
                a === "zh-CN" ? "仅 @ 点名触发" : "Mentions only"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "未 @ 时不自动派单" : "No auto-lead" })
            ] })
          }
        )
      ]
    }
  ) : null;
}
function Os({
  open: s,
  locale: a,
  memberName: t,
  environments: l,
  activeEnvironmentId: p,
  sessions: d,
  activeSessionId: o,
  loading: y = !1,
  onClose: E,
  onSelectEnvironment: v,
  onSelectSession: _,
  onCreateNewSession: z,
  onRenameSession: u
}) {
  const [P, S] = n.useState(null), [O, Z] = n.useState("");
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-session-popover",
      "data-testid": "member-session-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "对话会话切换与主机环境" : "Sessions & Host",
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
                onMouseDown: (f) => f.preventDefault(),
                onClick: z,
                children: "+ 新建对话"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "aria-label": "关闭",
                onMouseDown: (f) => f.preventDefault(),
                onClick: E,
                children: "×"
              }
            )
          ] })
        ] }),
        l.length > 0 && v && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: l.map((f) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${f.id === p ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${f.id}`,
              disabled: !f.reachable,
              onMouseDown: (M) => M.preventDefault(),
              onClick: () => v(f.id),
              children: [
                "🖥 ",
                f.label
              ]
            },
            f.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        y ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: d.map((f) => {
          const M = f.sessionId === o, C = f.isGroupReadonlyProxy || f.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${M ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${f.sessionId}`,
              children: P === f.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${f.sessionId}`,
                    value: O,
                    onChange: (w) => Z(w.target.value),
                    onKeyDown: (w) => {
                      if (w.key === "Enter") {
                        w.preventDefault();
                        const V = O.trim();
                        V && u(f.sessionId, V), S(null);
                      } else w.key === "Escape" && (w.preventDefault(), S(null));
                    },
                    autoFocus: !0
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": `session-rename-save-${f.sessionId}`,
                    onClick: () => {
                      const w = O.trim();
                      w && u(f.sessionId, w), S(null);
                    },
                    children: "保存"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: () => S(null),
                    children: "取消"
                  }
                )
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": M,
                    disabled: C,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${f.sessionId}`,
                    onMouseDown: (w) => w.preventDefault(),
                    onClick: () => _(f.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        M ? "✓ " : "",
                        f.title
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-badges", children: [
                        f.isHome && /* @__PURE__ */ e.jsx("small", { children: "Home" }),
                        f.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "群只读" }),
                        f.modelId && /* @__PURE__ */ e.jsx("small", { children: f.modelId })
                      ] })
                    ]
                  }
                ),
                !C && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${f.sessionId}`,
                    "aria-label": `重命名 ${f.title}`,
                    onMouseDown: (w) => w.preventDefault(),
                    onClick: () => {
                      S(f.sessionId), Z(f.title);
                    },
                    children: "重命名"
                  }
                )
              ] })
            },
            f.sessionId
          );
        }) })
      ]
    }
  ) : null;
}
const Ps = n.memo(function({
  generationCard: a,
  locale: t,
  open: l,
  connectedMemberCount: p = 0,
  project: d,
  activeClip: o,
  activeGraph: y,
  luts: E,
  onToggleOpen: v,
  onUpdateColorGrade: _,
  onUpdateLut3d: z,
  onUpdateAudioMix: u,
  onSnapCutsToBeats: P,
  onApplyMotionTemplate: S,
  onSetClipTransition: O,
  onApplyCommercialMotion: Z,
  onClearCommercialMotion: f,
  onApplyMotion3D: M,
  onClearMotion3D: C,
  onApplyProgrammaticMotion: w,
  onClearProgrammaticMotion: V,
  manimProbe: R = null,
  onApplyMathExplainer: I,
  onClearMathExplainer: B,
  onUpdateSubtitleCue: L,
  onUpdateVisualBible: H,
  onOpenBrandKitModal: k,
  onOpenViralityModal: g,
  onPatchMotionParam: U
}) {
  const [J, re] = n.useState(
    _t[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [ne, Y] = n.useState("in"), [te, x] = n.useState("circleopen"), [D, G] = n.useState(0.6), [W, se] = n.useState("kinetic_title"), [Q, ve] = n.useState(
    ct[0].defaultParams.title
  ), [fe, oe] = n.useState(
    ct[0].defaultParams.subtitle
  ), [$, ee] = n.useState(320), [je, be] = n.useState("#38BDF8"), Ne = kt[0], [_e, j] = n.useState(Ne.id), [ie, de] = n.useState(
    Ne.defaultScene.headline
  ), [Ce, we] = n.useState(
    Ne.defaultScene.subtitle
  ), [xe, ze] = n.useState(
    Ne.defaultScene.accentColor
  ), [Me, T] = n.useState(
    Ne.defaultScene.cameraOrbitDeg
  ), [K, me] = n.useState(
    Ne.defaultPostprocessing
  ), ge = St[0], [ke, c] = n.useState(ge.id), [h, q] = n.useState(
    ge.defaultParams.title
  ), [pe, Ae] = n.useState(
    ge.defaultParams.subtitle
  ), [Ie, Le] = n.useState(ge.defaultParams.bpm), [he, $e] = n.useState(
    ge.defaultParams.accentColor
  ), ye = ft[0], [Se, N] = n.useState(ye.id), [ce, De] = n.useState(
    ye.defaultScene.title
  ), [Fe, Ge] = n.useState(
    ye.defaultScene.subtitle
  ), [qe, Ze] = n.useState(
    ye.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Oe, Ye] = n.useState(
    ye.defaultScene.accentColor
  ), Xe = (i) => {
    N(i);
    const A = yt(i);
    De(A.defaultScene.title), Ge(A.defaultScene.subtitle), Ze(
      A.defaultScene.equations[0] ?? A.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Ye(A.defaultScene.accentColor);
  }, Qe = (i) => {
    j(i);
    const A = wt(i);
    de(A.defaultScene.headline), we(A.defaultScene.subtitle), ze(A.defaultScene.accentColor), T(A.defaultScene.cameraOrbitDeg), me(A.defaultPostprocessing);
  }, Je = (i) => {
    c(i);
    const A = Ia(i);
    q(A.defaultParams.title), Ae(A.defaultParams.subtitle), Le(A.defaultParams.bpm), $e(A.defaultParams.accentColor);
  }, et = (i) => {
    se(i);
    const A = wa(i);
    ve(A.defaultParams.title), oe(A.defaultParams.subtitle), ee(A.defaultParams.kpiValue), be(A.defaultParams.accentColor);
  }, Be = y?.nodes.find((i) => i.kind === "color_grade"), Te = y?.nodes.find((i) => i.kind === "lut_3d"), Re = Be && Be.kind === "color_grade" ? Be.params : Yt, Ke = xa(E), We = d.audioMixSpec, Ue = We && We.targetLufs <= -15 ? -16 : -14, m = We?.ducking.enabled ?? !0, X = We?.ducking.attenuationDb ?? -8, ae = d.tracks.find((i) => i.kind === "subtitle"), le = ae?.clips[0] ?? null, Ee = le?.subtitleCues[0] ?? null, b = (Array.isArray(o?.metadata?.inspectParams) ? o.metadata.inspectParams : Array.isArray(o?.metadata?.motionInspectParams) ? o.metadata.motionInspectParams : []).filter(
    (i) => !!(i && typeof i == "object" && typeof i.name == "string")
  ), F = typeof o?.metadata?.motionSourceFilePath == "string" ? o.metadata.motionSourceFilePath : void 0, ue = (i) => {
    !y || !Be || Be.kind !== "color_grade" || _(y.id, Be.id, {
      ...Re,
      ...i
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${l ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": l ? "zone:pro_inspector" : void 0,
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "data-ovs-target": l ? void 0 : "zone:pro_inspector",
            "aria-expanded": l,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: v,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: l ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: t === "zh-CN" ? "Pro 检查器" : "Pro Inspector" })
            ]
          }
        ),
        l && /* @__PURE__ */ e.jsxs(
          "div",
          {
            id: "ovs-pro-inspector-body",
            className: "aio-pro-body",
            "data-testid": "pro-inspector-body",
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? p > 0 ? `已绑定 ${p} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : p > 0 ? `${p} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              a,
              o?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((i) => typeof o.metadata?.[i] == "string" ? /* @__PURE__ */ e.jsx("p", { children: o.metadata[i] }, i) : null)
              ] }),
              o && b.length > 0 && /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", "data-testid": "inspector-motion-params", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "可调动效参数" : "Motion Parameters" }),
                b.map((i) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    i.label ?? i.name,
                    typeof i.value == "number" ? ` (${i.value})` : ""
                  ] }),
                  Array.isArray(i.options) && i.options.length > 0 ? /* @__PURE__ */ e.jsx(
                    "select",
                    {
                      className: "aio-text-input",
                      "data-testid": `inspector-motion-param-${i.name}`,
                      value: String(i.value),
                      onChange: (A) => U?.(o.id, i.name, A.target.value, F),
                      children: i.options.map((A) => /* @__PURE__ */ e.jsx("option", { value: A, children: A }, A))
                    }
                  ) : i.type === "color" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "color",
                      className: "aio-color-input",
                      "data-testid": `inspector-motion-param-${i.name}`,
                      value: String(i.value),
                      onChange: (A) => U?.(o.id, i.name, A.target.value, F)
                    }
                  ) : i.type === "boolean" || typeof i.value == "boolean" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      "data-testid": `inspector-motion-param-${i.name}`,
                      checked: !!i.value,
                      onChange: (A) => U?.(o.id, i.name, A.target.checked, F)
                    }
                  ) : i.type === "number" || typeof i.value == "number" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: i.min ?? 0,
                      max: i.max ?? 200,
                      step: i.step ?? 1,
                      value: Number(i.value),
                      "data-testid": `inspector-motion-param-${i.name}`,
                      onChange: (A) => U?.(o.id, i.name, Number(A.target.value), F)
                    }
                  ) : /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      "data-testid": `inspector-motion-param-${i.name}`,
                      value: String(i.value),
                      onChange: (A) => U?.(o.id, i.name, A.target.value, F)
                    }
                  )
                ] }, i.name))
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group ovs-visual-bible-card", "data-testid": "visual-bible-card", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-visual-bible-head", style: { flexWrap: "wrap" }, children: [
                  /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "视觉圣经 (Visual Bible)" : "Visual Bible" }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 4, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end" }, children: [
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "inspector-dual-brain-gate-btn",
                        onClick: g,
                        children: t === "zh-CN" ? "双脑预检" : "Dual-Brain Gate"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "inspector-brandkit-cover-btn",
                        onClick: k,
                        children: t === "zh-CN" ? "品牌与封面" : "Brand & Covers"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `btn btn-compact ${d.visualBible?.locked ? "btn-primary" : "btn-secondary"}`,
                        "data-testid": "visual-bible-lock-toggle",
                        onClick: () => H?.({
                          ...d.visualBible ?? {},
                          locked: !d.visualBible?.locked
                        }),
                        children: d.visualBible?.locked ? t === "zh-CN" ? "已锁定" : "Locked" : t === "zh-CN" ? "锁定风格" : "Lock"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-visual-bible-meta", children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: "LUT:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("strong", { children: d.visualBible?.filmGrainAndLut ?? (Te?.kind === "lut_3d" && Te.params.lutId ? Te.params.lutId : "未指定") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "光影镜头:" : "Lens:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("span", { children: d.visualBible?.lightingAndLens ?? "自然光学对比 / 35mm" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "排版规则:" : "Type:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("span", { children: d.visualBible?.typographyRule ?? "四区安全网格 / <=2 字重" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "复用资产:" : "Ref Assets:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("strong", { children: d.visualBible?.referenceAssetIds?.length ?? d.assetReferences?.length ?? 0 })
                  ] })
                ] }),
                d.visualBible?.palette && d.visualBible.palette.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-visual-bible-swatches", children: d.visualBible.palette.map((i, A) => /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "ovs-visual-bible-swatch",
                    title: i,
                    style: { background: i }
                  },
                  `${i}_${A}`
                )) })
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    Re.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Re.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (i) => ue({ exposure: Number(i.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Re.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Re.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (i) => ue({ contrast: Number(i.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Re.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Re.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (i) => ue({ saturation: Number(i.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Re.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Re.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (i) => ue({ temperature: Number(i.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Re.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Re.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (i) => {
                        const A = Number(i.target.value);
                        ue({ lift: [A, A, A] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Re.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Re.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (i) => {
                        const A = Number(i.target.value);
                        ue({ gamma: [A, A, A] });
                      }
                    }
                  )
                ] }),
                Te && Te.kind === "lut_3d" && y && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Te.params.lutId ?? "__none__",
                        onChange: (i) => z(
                          y.id,
                          Te.id,
                          i.target.value === "__none__" ? null : i.target.value,
                          Te.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Ke.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.id, children: i.title }, i.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Te.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Te.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (i) => z(
                          y.id,
                          Te.id,
                          Te.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${Ue === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-14, m, X),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ue === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-16, m, X),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: m,
                      onChange: (i) => u(
                        Ue,
                        i.target.checked,
                        X
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    X,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: P,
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
                            className: `btn btn-secondary btn-compact ${ne === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => Y("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${ne === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => Y("out"),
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
                            value: te,
                            onChange: (i) => x(
                              i.target.value
                            ),
                            children: Xt.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.presetId, children: t === "zh-CN" ? `${i.displayNameZh} (${i.presetId})` : i.displayNameEn }, i.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          D.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: D,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (i) => G(Number(i.target.value))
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
                              o && O?.(o.id, ne, {
                                id: `tr_${o.id}_${ne}`,
                                presetId: te,
                                durationSec: D,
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
                            disabled: !o || !(ne === "in" ? o.transitionIn : o.transitionOut),
                            onClick: () => {
                              o && O?.(o.id, ne, null);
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
                          children: ct.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${W === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${i.id}`,
                              onClick: () => et(i.id),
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
                            value: Q,
                            onChange: (i) => ve(i.target.value)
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
                            value: fe,
                            onChange: (i) => oe(i.target.value)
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
                              value: $,
                              onChange: (i) => ee(Math.max(0, Number(i.target.value) || 0))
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
                              value: je,
                              onChange: (i) => be(i.target.value)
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
                              o && Z?.(o.id, W, {
                                title: Q.trim() || "ORCA VIDEO STUDIO",
                                subtitle: fe,
                                kpiValue: $,
                                accentColor: je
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
                              o && f?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: kt.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${_e === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${i.id}`,
                              onClick: () => Qe(i.id),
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
                                value: ie,
                                onChange: (i) => de(i.target.value)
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
                                  value: Ce,
                                  onChange: (i) => we(i.target.value)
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
                                  value: xe,
                                  onChange: (i) => ze(i.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              Me,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: Me,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (i) => T(Number(i.target.value))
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
                                  onChange: (i) => me((A) => ({
                                    ...A,
                                    bloom: { ...A.bloom, enabled: i.target.checked }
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
                                onChange: (i) => me((A) => ({
                                  ...A,
                                  bloom: { ...A.bloom, intensity: Number(i.target.value) }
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
                                  onChange: (i) => me((A) => ({
                                    ...A,
                                    glitch: { ...A.glitch, enabled: i.target.checked }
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
                                onChange: (i) => me((A) => ({
                                  ...A,
                                  glitch: { ...A.glitch, intensity: Number(i.target.value) }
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
                                  onChange: (i) => me((A) => ({
                                    ...A,
                                    noise: { ...A.noise, enabled: i.target.checked }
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
                                onChange: (i) => me((A) => ({
                                  ...A,
                                  noise: { ...A.noise, opacity: Number(i.target.value) }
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
                                  onChange: (i) => me((A) => ({
                                    ...A,
                                    depthOfField: {
                                      ...A.depthOfField,
                                      enabled: i.target.checked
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
                                onChange: (i) => me((A) => ({
                                  ...A,
                                  depthOfField: {
                                    ...A.depthOfField,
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
                                  checked: K.vignette.enabled,
                                  onChange: (i) => me((A) => ({
                                    ...A,
                                    vignette: { ...A.vignette, enabled: i.target.checked }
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
                                onChange: (i) => me((A) => ({
                                  ...A,
                                  vignette: { ...A.vignette, darkness: Number(i.target.value) }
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
                                  onChange: (i) => me((A) => ({
                                    ...A,
                                    godRays: { ...A.godRays, enabled: i.target.checked }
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
                                onChange: (i) => me((A) => ({
                                  ...A,
                                  godRays: { ...A.godRays, exposure: Number(i.target.value) }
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
                                  const i = wt(_e);
                                  M?.(o.id, {
                                    ...i.defaultScene,
                                    presetId: _e,
                                    headline: ie.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ce,
                                    accentColor: xe,
                                    cameraOrbitDeg: Me,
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
                                disabled: !o || !o.motion3D,
                                onClick: () => {
                                  o && C?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: St.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${ke === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${i.id}`,
                              onClick: () => Je(i.id),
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
                                value: h,
                                onChange: (i) => q(i.target.value)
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
                                  value: Ie,
                                  onChange: (i) => Le(Math.max(40, Math.min(240, Number(i.target.value) || 120)))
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
                                  value: he,
                                  onChange: (i) => $e(i.target.value)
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
                                  o && w?.(o.id, ke, {
                                    title: h.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: pe,
                                    bpm: Ie,
                                    accentColor: he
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
                                  o && V?.(o.id);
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
                              className: `aio-manim-readiness-badge ${R?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": R?.healthy ? "true" : "false",
                              title: R?.healthy ? `Manim ${R.version ?? ""} (${R.binaryPath ?? "manim"})` : R?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: R?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ft.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Se === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${i.id}`,
                              onClick: () => Xe(i.id),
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
                                value: ce,
                                onChange: (i) => De(i.target.value)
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
                                  value: qe,
                                  onChange: (i) => Ze(i.target.value)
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
                                  value: Oe,
                                  onChange: (i) => Ye(i.target.value)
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
                                  const i = yt(Se), A = qe.trim(), Zt = A ? [A, ...i.defaultScene.equations.slice(1)] : [...i.defaultScene.equations];
                                  I?.(o.id, {
                                    ...i.defaultScene,
                                    templateId: Se,
                                    title: ce.trim() || i.defaultScene.title,
                                    subtitle: Fe,
                                    equations: Zt,
                                    accentColor: Oe,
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
                                  o && B?.(o.id);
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
                          value: J,
                          onChange: (i) => re(i.target.value),
                          children: _t.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.id, children: i.name }, i.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !o,
                          onClick: () => {
                            o && S(o.id, J);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    ae && le && Ee && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Ee.text,
                          onChange: (i) => L(ae.id, le.id, {
                            ...Ee,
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
}), Ha = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Fs({
  open: s,
  locale: a,
  projectName: t,
  orcaHostProbe: l,
  orcaConnection: p,
  orcaGroupTitle: d,
  discoveredBots: o,
  boundProjectPath: y,
  probing: E,
  onClose: v,
  onRecheckHost: _,
  onOpenOrcaApp: z,
  onImportTeam: u,
  onBindAndWatchProject: P,
  onCopyText: S
}) {
  const [O, Z] = n.useState(null), [f, M] = n.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!s) return null;
  const C = l?.status ?? "not_installed", w = l?.installPluginCommand ?? Qt, V = y ?? p?.boundProjectPath ?? null, R = p?.liveSyncPhase ?? (V ? "watching" : "unbound"), I = o.filter((g) => g.origin === "orca_real_bot"), B = I.filter((g) => g.signals.explicitProjectBinding || g.linkState === "linked_ready"), L = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void z().then(Z),
      children: "在 Orca 中打开"
    }
  ), H = async () => {
    const g = await S(w);
    Z(
      g ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${w}`
    );
  }, k = async () => {
    let g = V;
    if (g || (g = await P()), !g) return;
    const U = g, J = Jt({
      projectFilePath: U,
      projectName: t,
      userIntentZh: f.trim() || "请四位 Bot 协同优化当前视频工程"
    }), re = await S(J);
    Z(
      re ? `已复制多 Bot 协作指令（已嵌入工程路径：${U}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": C,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: l?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: w }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void H(),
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
              disabled: E,
              onClick: _,
              children: E ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        C === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            L,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: E,
                onClick: _,
                children: E ? "检测中…" : "重新检测"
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: w }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void H(),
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
              disabled: E,
              onClick: _,
              children: E ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        C === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: B.length > 0 ? Ha[R] ?? R : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${I.length} 位本机/远端真实 Bot` }),
          d?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: a === "zh-CN" ? `已绑定 Orca 协作群「${d}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${d}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          B.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: B.map((g) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: g.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: g.isRemoteHost ? `远端 · ${g.hostLabel ?? g.server?.name ?? g.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: g.paused ? "暂停" : g.linkState === "linked_ready" && l?.runtimeReachable ? "在线" : "待命" })
          ] }, g.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: V ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: f,
                onChange: (g) => M(g.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            L,
            B.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: u, children: "导入 Orca 团队" }),
            !V && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  P().then((g) => {
                    g && Z(`已绑定并开启 Live Sync：${g}`);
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
                onClick: () => void k(),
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
const Ka = {
  not_connected: "尚未连接云端备份仓库",
  auth_required: "请先完成本机 GitHub 登录",
  bound_clean: "已与云端保持同步",
  dirty_changes: "有本机修改待同步",
  syncing: "正在智能同步…",
  error: "同步遇到问题"
}, Wa = {
  not_connected: "Cloud repo not connected",
  auth_required: "GitHub sign-in required",
  bound_clean: "Synced with cloud",
  dirty_changes: "Local edits pending sync",
  syncing: "Syncing…",
  error: "Sync needs attention"
}, Ft = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ga(s, a) {
  const t = s instanceof Error ? s.message : typeof s == "string" ? s : s != null ? String(s) : "", l = `${a ?? ""} ${t}`.replace(/`/g, "").trim(), p = l.toUpperCase(), d = l.toLowerCase();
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
    return "当前工程目录尚未初始化 Git 仓库，请先开启本地版本历史或关联远程仓库。";
  if (p.includes("ETIMEDOUT") || p.includes("ECONNREFUSED") || d.includes("timed out") || d.includes("timeout") || d.includes("could not resolve host") || d.includes("failed to connect") || d.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (p.includes("GH_COMMAND_FAILED") || p.includes("GIT_COMMAND_FAILED"))
    return d.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先选择或新建远程仓库。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const o = t.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !o || Ft.test(o) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : o;
}
function Ve(s, a) {
  const t = a.repoSlug.trim(), l = a.commitMessage.trim(), p = a.branchName.trim(), d = {
    ...a.conflictPreference ? { conflictPreference: a.conflictPreference } : {},
    ...a.keepConflictCopyTimeline !== void 0 ? { keepConflictCopyTimeline: a.keepConflictCopyTimeline } : {}
  };
  switch (s) {
    case "init_backup":
      return {
        ...l ? { commitMessage: l } : {},
        ...t ? { repoFullName: t } : {}
      };
    case "connect_repo":
      return {
        ...t ? { repoFullName: t } : {},
        ...l ? { commitMessage: l } : {},
        ...d
      };
    case "commit_version":
    case "sync_smart":
      return {
        ...l ? { commitMessage: l } : {},
        ...d
      };
    case "pull_remote":
      return {
        ...d
      };
    case "create_variant_branch":
      return {
        branchName: p || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: l || "剪辑方案评审 PR"
      };
  }
}
function Et(s) {
  const a = s.trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9_.-]+$/.test(a))
    return !1;
  const [t, l] = a.split("/");
  return !t || !l ? !1 : t !== "." && t !== ".." && l !== "." && l !== ".." && !a.includes("..");
}
function zt(s) {
  return (s ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "orca-video-project";
}
function At(s) {
  const a = Date.parse(s);
  if (!Number.isFinite(a)) return "";
  try {
    return new Date(a).toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return s.slice(0, 16);
  }
}
function Bs({
  open: s,
  locale: a,
  githubBinding: t,
  boundProjectPath: l,
  projectId: p,
  projectName: d,
  activeTimelineName: o,
  accountContext: y,
  accountLoading: E = !1,
  versionHistory: v,
  historyLoading: _ = !1,
  autoCheckpointEnabled: z = !0,
  busy: u,
  statusMessage: P,
  onClose: S,
  onBindProject: O,
  onRefreshContext: Z,
  onCopyText: f,
  onOpenExternalUrl: M,
  onToggleAutoCheckpoint: C,
  onRollbackVersion: w,
  onRunAction: V
}) {
  const R = o ? `更新「${o}」时间轴` : "保存当前剪辑版本", [I, B] = n.useState(t?.repoFullName ?? ""), [L, H] = n.useState(""), [k, g] = n.useState("all"), [U, J] = n.useState(!1), [re, ne] = n.useState("variant/warm-cut"), [Y, te] = n.useState(R), [x, D] = n.useState(!1), [G, W] = n.useState("existing"), [se, Q] = n.useState(""), [ve, fe] = n.useState(() => zt(d)), [oe, $] = n.useState(!1), [ee, je] = n.useState(null), [be, Ne] = n.useState("prefer_local"), [_e, j] = n.useState(!1), ie = n.useRef(t?.repoFullName), de = `${p ?? ""}\0${l ?? ""}`, Ce = n.useRef(de), we = n.useRef(!1);
  n.useEffect(() => {
    Ce.current !== de && (Ce.current = de, ie.current = null, B(""), H(""), g("all"), J(!1), fe(zt(d)), je(null), D(!1), W("existing"));
  }, [de, d]), n.useEffect(() => {
    s && !we.current && (Z?.({ fetchRemote: !0 }), je(null)), we.current = s;
  }, [s, Z]), n.useEffect(() => {
    x || te(R);
  }, [x, R]), n.useEffect(() => {
    const N = t?.repoFullName;
    N && N !== ie.current && (ie.current = N, B((ce) => ce.trim().length === 0 ? N : ce));
  }, [t?.repoFullName, de]);
  const xe = n.useMemo(() => {
    const N = [];
    y?.login && N.push(y.login);
    for (const ce of y?.orgs ?? [])
      ce && !N.includes(ce) && N.push(ce);
    for (const ce of y?.repos ?? []) {
      const De = ce.nameWithOwner.split("/")[0]?.trim();
      De && !N.includes(De) && N.push(De);
    }
    return N;
  }, [y?.login, y?.orgs, y?.repos]);
  n.useEffect(() => {
    !se && xe[0] && Q(xe[0]);
  }, [se, xe]), n.useEffect(() => {
    k !== "all" && !xe.includes(k) && g("all");
  }, [xe, k]);
  const ze = y?.repos ?? [], Me = n.useMemo(() => {
    const N = L.trim().toLowerCase();
    return ze.filter((ce) => k !== "all" && (ce.nameWithOwner.split("/")[0] ?? "") !== k ? !1 : N ? ce.nameWithOwner.toLowerCase().includes(N) || (ce.description?.toLowerCase().includes(N) ?? !1) : !0).slice(0, 50);
  }, [ze, L, k]);
  if (!s) return null;
  const T = a === "zh-CN", K = t?.status ?? "not_connected", me = !!t?.repoFullName, ge = t?.aheadCount ?? 0, ke = t?.behindCount ?? 0, c = !!t?.diverged, h = me && (K === "bound_clean" || K === "dirty_changes" || K === "syncing" || K === "error"), q = !!(v?.isGitRepo || t?.lastCommitSha), pe = I.trim(), Ae = Et(pe), Ie = t?.pendingChangeSummary ?? [], Le = Ie.length > 0 || K === "dirty_changes" || K === "error" || c || ge > 0, he = {
    repoSlug: I,
    commitMessage: Y,
    branchName: re,
    conflictPreference: be,
    keepConflictCopyTimeline: _e
  }, $e = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, ye = P ? Ft.test(P) ? Ga(P) : P.replace(/`/g, "") : null, Se = (N) => {
    M && M(N);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": T ? "云端备份与多人同步" : "Cloud Backup & Team Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": K,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: T ? "云端备份与多人同步" : "Cloud Backup & Team Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !me && K === "bound_clean" ? T ? "本机版本历史已开启" : "Local version history enabled" : !me && K === "dirty_changes" ? T ? "有本机修改待保存备份" : "Local edits ready to back up" : c ? T ? "本机与云端均有新修改，需智能合并" : "Local & cloud both edited — smart merge ready" : ke > 0 && K === "bound_clean" ? T ? `云端有 ${ke} 个新版本可拉取` : `${ke} cloud update(s) ready to pull` : K === "dirty_changes" && ge > 0 && Ie.length === 0 ? T ? `有 ${ge} 个本机版本待上传` : `${ge} local version(s) pending upload` : T ? Ka[K] ?? K : Wa[K] ?? K })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": T ? "关闭" : "Close",
              onClick: S,
              children: "×"
            }
          )
        ] }),
        K === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "需要本机 GitHub CLI 认证" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: t?.authGuidanceText ? t.authGuidanceText.replace(/`/g, "") : "请在终端运行 gh auth login 完成官方登录。工作台绝不采集、输入或保存任何明文 Token。" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-cmd-box", children: /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }) }),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "github-copy-login-cmd",
                    onClick: () => f?.("gh auth login"),
                    children: "复制登录命令"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-recheck-auth-btn",
                    disabled: u || E,
                    onClick: () => Z?.({ fetchRemote: !0 }),
                    children: "重新检测登录状态"
                  }
                )
              ] })
            ]
          }
        ),
        l && K !== "auth_required" && !h && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: l,
                children: l
              }
            )
          ] }),
          t?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: T ? "本机备份" : "Local Snapshot" }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              T ? "版本 " : "v ",
              /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: t.lastCommitSha.slice(0, 10) })
            ] })
          ] })
        ] }),
        !l && K !== "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-onboarding-card aio-github-guide",
            "data-testid": "github-two-step-guide",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第一步：保存独立工程目录" }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "将工程保存到专属文件夹，自动配置 .gitignore 排除大型媒体文件并开启实时同步。" }),
                O && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: u,
                    onClick: () => void O(),
                    children: u ? "正在打开保存框…" : "保存独立工程目录"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第二步：连接或创建 GitHub 仓库" }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "保存完成后，选择已有仓库或一键新建私有仓库并推送当前时间轴版本。" })
              ] })
            ]
          }
        ),
        !h && K !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
          (E || y == null) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-loading", children: [
            /* @__PURE__ */ e.jsx(dt, {}),
            /* @__PURE__ */ e.jsx("span", { children: "正在读取 GitHub 账号与仓库列表…" })
          ] }),
          y?.status === "authenticated" && y.login && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-badge", children: [
            /* @__PURE__ */ e.jsx(dt, {}),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "已登录：",
              y.login
            ] }),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "已加载 ",
              ze.length,
              " 个仓库"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-refresh-repos",
                disabled: u || E,
                onClick: () => Z?.(),
                children: "刷新仓库"
              }
            )
          ] }),
          !E && y != null && (y.status !== "authenticated" || !!y.messageZh) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-error", "data-testid": "github-account-error-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: y.messageZh?.replace(/`/g, "") || "GitHub 账号或仓库列表加载失败，请点击重试。" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-retry-repos",
                disabled: u || E,
                onClick: () => Z?.(),
                children: "重试加载仓库"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-tool-segmented", role: "tablist", "aria-label": "关联方式", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": G === "existing",
                className: `aio-tool-btn ${G === "existing" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-existing",
                onClick: () => W("existing"),
                children: "关联已有仓库"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": G === "new_private",
                className: `aio-tool-btn ${G === "new_private" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-new-private",
                onClick: () => W("new_private"),
                children: "一键新建私有仓库"
              }
            )
          ] }),
          G === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            ze.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              xe.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-owner-filters", "data-testid": "github-owner-filters", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${k === "all" ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": "github-owner-filter-all",
                    onClick: () => g("all"),
                    children: "全部"
                  }
                ),
                xe.map((N) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${k === N ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": `github-owner-filter-${N}`,
                    onClick: () => g(N),
                    children: N
                  },
                  N
                ))
              ] }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-repo-input",
                  placeholder: "搜索并筛选已有仓库…",
                  value: L,
                  onChange: (N) => {
                    const ce = N.target.value;
                    H(ce), Et(ce) && B(ce.trim());
                  }
                }
              ),
              Me.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: Me.map((N) => {
                const ce = pe === N.nameWithOwner;
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-repo-item ${ce ? "aio-github-repo-item-selected" : ""}`,
                    "data-testid": `github-repo-item-${N.nameWithOwner}`,
                    onClick: () => B(N.nameWithOwner),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-github-repo-main", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-name", children: [
                          ce ? "✓ " : "",
                          N.nameWithOwner
                        ] }),
                        N.description && /* @__PURE__ */ e.jsx("span", { className: "aio-github-repo-desc", title: N.description, children: N.description })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "badge", children: N.isPrivate ? "私有" : "公开" }),
                        N.updatedAt && /* @__PURE__ */ e.jsx("span", { children: At(N.updatedAt) })
                      ] })
                    ]
                  },
                  N.nameWithOwner
                );
              }) }) : /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", "data-testid": "github-repo-filter-empty", children: "未找到匹配的仓库，可切换筛选或手动输入仓库标识。" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-manual-fallback", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-link-btn aio-github-manual-toggle",
                  "data-testid": "github-manual-repo-toggle",
                  onClick: () => J((N) => !N),
                  children: U ? "收起手动输入" : "找不到目标仓库？手动输入 owner/repo"
                }
              ),
              U && /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-manual-repo-input",
                  placeholder: "输入 owner/repo（例如 IcestoneTech/brand-promo）",
                  value: I,
                  onChange: (N) => B(N.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-github-selected-preview", "data-testid": "github-selected-repo-preview", children: Ae ? /* @__PURE__ */ e.jsxs("span", { children: [
              "已选仓库：",
              /* @__PURE__ */ e.jsx("code", { children: pe })
            ] }) : /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ze.length > 0 ? "请在上方列表点击选择仓库" : "请先重试加载仓库，或展开手动输入 owner/repo" }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: u || !Ae,
                  onClick: () => V(
                    "connect_repo",
                    Ve("connect_repo", he)
                  ),
                  children: "关联并同步"
                }
              ),
              !q && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-init-backup",
                  disabled: u,
                  onClick: () => V(
                    "init_backup",
                    Ve("init_backup", he)
                  ),
                  children: "仅初始化本地备份"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", "data-testid": "github-new-private-panel", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-new-repo-row", children: [
              xe.length > 0 ? /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  value: se || xe[0],
                  onChange: (N) => Q(N.target.value),
                  children: xe.map((N) => /* @__PURE__ */ e.jsx("option", { value: N, children: N }, N))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: "owner / 组织名",
                  value: se,
                  onChange: (N) => Q(N.target.value)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "/" }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-name",
                  placeholder: "warehouse-slug",
                  value: ve,
                  onChange: (N) => fe(N.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-connect-repo",
                disabled: u || !ve.trim(),
                onClick: () => {
                  const N = (se || xe[0] || "").trim(), ce = ve.trim(), De = N ? `${N}/${ce}` : ce;
                  V("connect_repo", {
                    repoFullName: De,
                    visibility: "private",
                    commitMessage: Y.trim() || R
                  });
                },
                children: "一键新建私有仓库并同步"
              }
            )
          ] })
        ] }),
        h && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connected-panel", "data-testid": "github-connected-card", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
            l && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
              /* @__PURE__ */ e.jsx(
                "code",
                {
                  className: "aio-path-code",
                  "data-testid": "github-bound-project-path",
                  title: l,
                  children: l
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-link-wrap", "data-testid": "github-repo-slug", children: [
                /* @__PURE__ */ e.jsx(dt, {}),
                $e ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-link-btn",
                    "data-testid": "github-repo-url",
                    onClick: () => Se($e),
                    children: t?.repoFullName
                  }
                ) : /* @__PURE__ */ e.jsx("span", { children: t?.repoFullName ?? "未关联" })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "分支" }),
              /* @__PURE__ */ e.jsx("span", { className: "badge", "data-testid": "github-branch-name", children: t?.branch ?? "main" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: T ? "同步状态" : "Sync Status" }),
              /* @__PURE__ */ e.jsx("span", { "data-testid": "github-dirty-count", children: c ? T ? "本机与云端均有新修改（支持智能合并）" : "Local & cloud diverged (smart merge ready)" : Ie.length > 0 ? T ? `${Ie.length} 处修改待同步` : `${Ie.length} edit(s) pending sync` : ge > 0 && ke > 0 ? T ? `本机待上传 ${ge} 版 / 云端有 ${ke} 版更新` : `${ge} ahead / ${ke} behind` : ge > 0 ? T ? `${ge} 个本机版本待上传云端` : `${ge} local version(s) ready to upload` : ke > 0 ? T ? `云端有 ${ke} 个更新可拉取` : `${ke} cloud update(s) available` : me ? T ? "已与云端保持同步" : "Synced with cloud" : T ? "本机版本历史已开启" : "Local version history enabled" })
            ] }),
            t?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: T ? "当前版本" : "Current Version" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                T ? "版本 " : "v ",
                /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: t.lastCommitSha.slice(0, 10) })
              ] })
            ] }),
            t?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-link-btn",
                  "data-testid": "github-pr-url",
                  onClick: () => Se(t.openPrUrl),
                  children: t.openPrUrl
                }
              )
            ] })
          ] }),
          Ie.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-diff-preview", "data-testid": "github-diff-preview", children: [
            Ie.slice(0, 4).map((N) => /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "• ",
              N
            ] }, N)),
            Ie.length > 4 && /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "…其余 ",
              Ie.length - 4,
              " 项"
            ] })
          ] }),
          (c || K === "error") && /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "aio-github-guide",
              "data-testid": "github-conflict-preference-panel",
              children: [
                /* @__PURE__ */ e.jsx("strong", { style: { fontSize: "12px" }, children: T ? "多人同改一处镜头时的合并偏好" : "When the same shot changed on both sides" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", style: { marginTop: "6px" }, children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-compact ${be === "prefer_local" ? "btn-primary" : "btn-secondary"}`,
                      "data-testid": "github-conflict-prefer-local",
                      "aria-pressed": be === "prefer_local",
                      onClick: () => Ne("prefer_local"),
                      children: T ? "同一镜头以本机修改为准" : "Keep Local Shot Edit"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-compact ${be === "prefer_remote" ? "btn-primary" : "btn-secondary"}`,
                      "data-testid": "github-conflict-prefer-remote",
                      "aria-pressed": be === "prefer_remote",
                      onClick: () => Ne("prefer_remote"),
                      children: T ? "同一镜头以云端版本为准" : "Use Cloud Shot Edit"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-github-checkpoint-toggle", style: { marginTop: "6px" }, children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      "data-testid": "github-keep-conflict-copy-toggle",
                      checked: _e,
                      onChange: (N) => j(N.target.checked)
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { children: T ? "同时将另一版保留为备份时间轴标签" : "Also keep the other version as a backup timeline tab" })
                ] })
              ]
            }
          ),
          Le ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                "aria-label": T ? "版本说明" : "Version note",
                value: Y,
                onChange: (N) => {
                  D(!0), te(N.target.value);
                }
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-commit-version",
                  disabled: u,
                  onClick: () => {
                    const N = c ? "sync_smart" : "commit_version";
                    V(
                      N,
                      Ve(N, he)
                    );
                  },
                  children: u ? T ? "正在同步…" : "Syncing…" : c ? T ? "一键智能合并并同步" : "Smart Merge & Sync" : T ? "一键智能同步" : "Smart Sync Now"
                }
              ),
              me && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-pull-remote",
                  disabled: u,
                  onClick: () => V(
                    "pull_remote",
                    Ve("pull_remote", he)
                  ),
                  children: T ? "拉取云端更新" : "Pull Cloud Updates"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-refresh-status-btn",
                  disabled: u,
                  onClick: () => Z?.({ fetchRemote: !0 }),
                  children: T ? "检查云端更新" : "Check Cloud Updates"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-clean-row", "data-testid": "github-clean-state", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ke > 0 ? T ? `云端有 ${ke} 个新版本` : `${ke} cloud update(s) ready` : T ? "当前已是最新版本" : "Already up to date" }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              me && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-pull-remote",
                  disabled: u,
                  onClick: () => V(
                    "pull_remote",
                    Ve("pull_remote", he)
                  ),
                  children: T ? "拉取云端更新" : "Pull Cloud Updates"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-refresh-status-btn",
                  disabled: u,
                  onClick: () => Z?.({ fetchRemote: !0 }),
                  children: T ? "检查云端更新" : "Check Cloud Updates"
                }
              ),
              $e && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-view-remote-btn",
                  onClick: () => Se($e),
                  children: T ? "打开云端仓库" : "View Remote"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-github-advanced-wrap", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-tool-calls-toggle",
                "data-testid": "github-advanced-toggle",
                "aria-expanded": oe,
                onClick: () => $((N) => !N),
                children: /* @__PURE__ */ e.jsxs("span", { children: [
                  T ? "团队多方案与高级选项" : "Team Variants & Advanced Options",
                  " ",
                  oe ? "▴" : "▾"
                ] })
              }
            ),
            oe && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-advanced-body", "data-testid": "github-advanced-drawer", children: [
              /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                /* @__PURE__ */ e.jsx("span", { children: "变体分支名" }),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "github-branch-input",
                    value: re,
                    onChange: (N) => ne(N.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-action-grid", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "github-action-create-branch",
                    disabled: u,
                    onClick: () => V(
                      "create_variant_branch",
                      Ve("create_variant_branch", he)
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
                    onClick: () => V(
                      "open_review_pr",
                      Ve("open_review_pr", he)
                    ),
                    children: "发起团队评审 PR"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "github-action-init-backup",
                    disabled: u,
                    onClick: () => V(
                      "init_backup",
                      Ve("init_backup", he)
                    ),
                    children: "初始化本地备份"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                /* @__PURE__ */ e.jsx("span", { children: "切换/重新绑定仓库 (owner/repo)" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      "data-testid": "github-repo-input",
                      value: I,
                      onChange: (N) => B(N.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "github-action-connect-repo",
                      disabled: u,
                      onClick: () => V(
                        "connect_repo",
                        Ve("connect_repo", he)
                      ),
                      children: "绑定"
                    }
                  )
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-section", "data-testid": "github-version-history", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-head", children: [
            /* @__PURE__ */ e.jsx("strong", { children: T ? "历史版本与一键找回" : "Version History & Restore" }),
            C && /* @__PURE__ */ e.jsxs("label", { className: "aio-github-checkpoint-toggle", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  "data-testid": "github-auto-checkpoint-toggle",
                  checked: z,
                  onChange: (N) => C(N.target.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: T ? "AI 改片前自动保存历史备份" : "Auto-backup before AI edits" })
            ] })
          ] }),
          v?.isGitRepo ? v.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: T ? "暂无历史版本记录" : "No saved versions yet" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: v.commits.map((N) => {
            const ce = ee === N.sha;
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: `aio-github-history-item ${N.isHead ? "aio-github-history-item-head" : ""}`,
                "data-testid": `github-history-item-${N.shortSha}`,
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-github-history-subject", title: N.subject, children: N.subject }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-badges", children: [
                      N.isHead && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前版本" }),
                      N.isAutoCheckpoint && /* @__PURE__ */ e.jsx("span", { className: "badge badge-tech", children: "Agent 自动快照" }),
                      N.isRollback && /* @__PURE__ */ e.jsx("span", { className: "badge", children: "回滚" })
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-meta", children: [
                    /* @__PURE__ */ e.jsx("code", { children: N.shortSha }),
                    /* @__PURE__ */ e.jsx("span", { children: At(N.committedAtIso) }),
                    !N.isHead && w && !ce && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${N.shortSha}`,
                        disabled: u,
                        onClick: () => je(N.sha),
                        children: T ? "恢复到此版本" : "Restore This Version"
                      }
                    )
                  ] }),
                  ce && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${N.shortSha}`, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: T ? "确认恢复到此版本？当前改动会先自动存为保护快照，不会丢失任何音视频素材" : "Restore this version? Your current edits are automatically saved as a protective snapshot first, preserving all media assets." }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `github-rollback-confirm-${N.shortSha}`,
                          disabled: u,
                          onClick: () => {
                            je(null), w?.(N.sha);
                          },
                          children: T ? "确认恢复" : "Confirm Restore"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `github-rollback-cancel-${N.shortSha}`,
                          onClick: () => je(null),
                          children: T ? "取消" : "Cancel"
                        }
                      )
                    ] })
                  ] })
                ]
              },
              N.sha
            );
          }) }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-empty", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: _ ? T ? "正在读取历史版本…" : "Loading version history…" : T ? "开启本机版本历史后，AI 每次改片前将自动保存可随时恢复的历史备份。" : "Enable local version history to auto-save recoverable backups before AI edits." }),
            l && !_ && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-enable-local-history-btn",
                disabled: u,
                onClick: () => V("init_backup", {
                  commitMessage: "初始化本机版本历史"
                }),
                children: T ? "开启本机版本历史" : "Enable Local Version History"
              }
            )
          ] })
        ] }),
        ye && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: ye
          }
        )
      ]
    }
  );
}
function Us({
  open: s,
  locale: a,
  revision: t,
  invariantsValid: l,
  boundProjectPath: p,
  diagnostics: d,
  statusNote: o,
  onClose: y,
  onOpenProjectFile: E,
  onNewProject: v,
  onSaveProjectFile: _,
  onSaveProjectFileAs: z,
  onOpenModelSettings: u
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-system-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "工程文件与运行状态" : "Project & Diagnostics",
      "data-testid": "system-status-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "工程文件与本地运行状态" : "Project & Diagnostics" }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: y,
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
          E && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: E,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          _ && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: _,
              children: "保存工程"
            }
          ),
          z && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: z,
              children: "另存为"
            }
          ),
          u && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                y(), u();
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
            /* @__PURE__ */ e.jsx("span", { children: l ? "正常" : "需要修复" })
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
        o && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: o })
      ]
    }
  ) : null;
}
const qa = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], mt = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Ya(s, a = "timeline") {
  const t = s.normalize("NFC").replace(/\.\.+/g, "-").replace(/[\\/:*?"<>|\u0000-\u001f\s]+/g, "-").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 48);
  return t || a.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "timeline";
}
function Zs({
  project: s,
  open: a,
  initialFormat: t = "otio",
  manifests: l = s.exportManifests,
  outputDir: p = ".work/renders",
  overlayAssets: d,
  captureOverlayAssets: o,
  provider: y,
  onClose: E,
  onPlanExport: v,
  hostAdapter: _
}) {
  const [z, u] = n.useState(t), [P, S] = n.useState(!0), [O, Z] = n.useState(!0), [f, M] = n.useState(
    "relative"
  ), [C, w] = n.useState("h264_videotoolbox"), [V, R] = n.useState(!1), [I, B] = n.useState("mp4"), [L, H] = n.useState(null), [k, g] = n.useState(!1), [U, J] = n.useState(!1), [re, ne] = n.useState(""), [Y, te] = n.useState(), x = n.useRef(), D = z === "local-render", G = !!_?.runLocalFfmpegExport, W = D ? _?.runLocalFfmpegExport : void 0, se = ga(s, a && W ? _?.resolveMediaPlaybackUrl : void 0), [Q, ve] = n.useState(), fe = Q === s.revision;
  n.useEffect(() => {
    ve(void 0), te(void 0);
  }, [a, s.id, D]);
  const oe = se.pending || se.empty || !!se.missing.length && !fe, $ = C === "prores_ks" ? "mov" : I, ee = ea(s), je = ta(s), be = ee.find((h) => h.id === je) ?? ee[0], Ne = va(be), _e = fa(s.settings.width, s.settings.height), j = ee.length > 1 ? `-${Ya(be.name, be.id)}` : "", ie = n.useMemo(() => ({
    videoCodec: C,
    container: $,
    audioCodec: C === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${s.revision}${j}.${$}`
  }), [$, s.revision, j, C]), de = C === "prores_ks" && V, Ce = n.useMemo(
    () => ya(s, z, {
      otio: { includeTakeCandidates: P },
      fcpxml: { includeSubtitles: O, mediaPathMode: f },
      localRender: ie,
      alphaMode: de ? "straight" : "none",
      outputDir: p,
      overlayAssets: d,
      // Only the main process can supply authorized media and temporary stills.
      provider: W ? null : y
    }),
    [
      s,
      z,
      W,
      P,
      O,
      f,
      ie,
      de,
      p,
      d,
      y
    ]
  ), [we, xe] = n.useState(
    null
  ), [ze, Me] = n.useState(!1);
  n.useEffect(() => {
    if (!a || W || z !== "local-render" || !o || d) {
      xe(null), Me(!1);
      return;
    }
    let h = !1;
    const q = typeof AbortController < "u" ? new AbortController() : null;
    return xe(null), Me(!0), ja(s, z, {
      otio: { includeTakeCandidates: P },
      fcpxml: { includeSubtitles: O, mediaPathMode: f },
      localRender: ie,
      alphaMode: de ? "straight" : "none",
      outputDir: p,
      captureOverlayAssets: o,
      ...q ? { signal: q.signal } : {},
      provider: y
    }).then((pe) => {
      h || q?.signal.aborted || xe(pe);
    }).catch(() => {
      h || q?.signal.aborted || xe(null);
    }).finally(() => {
      h || q?.signal.aborted || Me(!1);
    }), () => {
      h = !0, q?.abort();
    };
  }, [
    a,
    s,
    z,
    P,
    O,
    f,
    ie,
    W,
    de,
    p,
    d,
    o,
    y
  ]);
  const T = we ?? Ce, K = n.useMemo(() => D ? G && T.mode === "stage-a-preview" ? [] : T.warnings.filter(
    (h) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(h)
  ) : T.warnings, [G, D, T.mode, T.warnings]), me = n.useMemo(() => {
    const { videoTracks: h, video: q, audio: pe, anyAudioSolo: Ae, clipVolumeDb: Ie } = aa(s.tracks), Le = pe.some((ye) => ye.mediaRef.kind !== "missing" && (Ie[ye.id] ?? 0) > -120), $e = !(Ae && !h[0]?.solo) && q.some(
      (ye) => ye.mediaRef.kind !== "missing" && ye.mediaRef.metadata?.hasAudio === !0 && (Ie[ye.id] ?? 0) > -120
    );
    return Le || $e;
  }, [s.tracks]);
  n.useEffect(() => _?.onLocalFfmpegExportProgress?.(({ jobId: h, percent: q }) => {
    x.current?.id === h && Number.isFinite(q) && H((pe) => pe === null ? null : Math.max(pe, Math.min(q, 100)));
  }), [_]);
  const ge = async () => {
    if (!(!v || U)) {
      J(!0), ne("");
      try {
        D ? (await v(z, {
          localRender: ie,
          alphaMode: de ? "straight" : "none",
          outputDir: p,
          overlayAssets: d
        }), ne("已生成离线导出方案。")) : await v(z);
      } catch {
        ne("无法保存导出方案，请重试。");
      } finally {
        J(!1);
      }
    }
  }, ke = () => {
    x.current && (g(!0), x.current.abort.abort(), _?.cancelLocalFfmpegExport?.(x.current.id).catch(() => {
    }));
  }, c = async () => {
    if (!W || x.current || oe) return;
    const h = crypto.randomUUID(), q = new AbortController();
    x.current = { id: h, abort: q }, H(0), te(void 0);
    try {
      const pe = {
        ...ie,
        container: $,
        videoCodec: C,
        outputFileName: ie.outputFileName,
        audioCodec: ie.audioCodec,
        width: s.settings.width,
        height: s.settings.height,
        fps: s.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, Ae = d ?? await o?.(s, pe, { outputDir: p, signal: q.signal });
      q.signal.throwIfAborted(), te(await W({
        jobId: h,
        project: s,
        spec: pe,
        overlayAssets: Ae,
        includeSubtitles: O,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: fe && !!se.missing.length,
        alphaMode: de ? "straight" : "none"
      }));
    } catch (pe) {
      te(q.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: pe instanceof Error ? pe.message : "导出失败。" });
    } finally {
      x.current = void 0, H(null), g(!1);
    }
  };
  return a ? /* @__PURE__ */ e.jsx(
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
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, "data-testid": "export-active-timeline-spec", children: [
                      "时间轴：",
                      be.name,
                      " · ",
                      _e,
                      " ·",
                      " ",
                      s.settings.width,
                      " × ",
                      s.settings.height,
                      " ·",
                      " ",
                      s.settings.fps,
                      " 帧/秒 · ",
                      Ne.toFixed(1),
                      "s · 版本 ",
                      s.revision,
                      " ·",
                      " ",
                      l.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    ze && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${W && oe ? "" : T.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: W && oe ? se.pending ? "检查素材" : "待绑定素材" : T.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    E && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: E,
                        disabled: L !== null,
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
                children: Na.map((h) => {
                  const q = h.format === z;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": q,
                      className: `btn ${q ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        u(h.format), ne("");
                      },
                      disabled: L !== null || U,
                      children: h.format === "local-render" ? "MP4 / MOV" : h.label
                    },
                    h.format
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
                  z === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: P,
                        onChange: (h) => S(h.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  W && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: O,
                          disabled: L !== null,
                          onChange: (h) => Z(h.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    se.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !se.pending && !!se.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        se.missing.map((h) => h.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: fe,
                            disabled: L !== null,
                            onChange: (h) => ve(h.target.checked ? s.revision : void 0)
                          }
                        ),
                        " ",
                        se.draftLabel
                      ] })
                    ] })
                  ] }),
                  z === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: O,
                          onChange: (h) => Z(h.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: mt,
                          value: f,
                          onChange: (h) => M(
                            h.target.value === "absolute" ? "absolute" : "relative"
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
                  D && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: mt,
                          value: $,
                          disabled: C === "prores_ks" || L !== null,
                          onChange: (h) => B(h.target.value === "mov" ? "mov" : "mp4"),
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
                          style: mt,
                          value: C,
                          disabled: L !== null,
                          onChange: (h) => w(
                            h.target.value
                          ),
                          children: qa.map((h) => /* @__PURE__ */ e.jsx("option", { value: h.value, children: h.label }, h.value))
                        }
                      )
                    ] }),
                    C === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: V,
                          disabled: L !== null,
                          onChange: (h) => R(h.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !D && T.metrics.map((h) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                h.label,
                ": ",
                h.value
              ] }, h.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                T.fileName
              ] })
            ] }),
            (D && !G || K.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  D && !G && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  K.map((h, q) => /* @__PURE__ */ e.jsx("div", { children: h }, q))
                ]
              }
            ),
            D && !me && /* @__PURE__ */ e.jsx(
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
            T.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: D ? "导出参数无效，请检查项目和所选格式。" : T.validationIssues.map((h, q) => /* @__PURE__ */ e.jsx("div", { children: h }, q))
              }
            ),
            !D && /* @__PURE__ */ e.jsx(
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
                children: T.content
              }
            ),
            W && L !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: L, max: 100 }),
              " ",
              L,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: k, onClick: ke, children: k ? "正在取消…" : "取消导出" })
            ] }),
            W && Y && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: Y.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: `badge ${Y.audioSilent || !Y.hasAudio ? "" : "badge-ok"}`,
                  "data-testid": "export-audio-status-badge",
                  style: Y.audioSilent || !Y.hasAudio ? { background: "rgba(251, 191, 36, 0.16)", color: "var(--accent-amber, #fbbf24)" } : void 0,
                  children: Y.audioSilent || !Y.hasAudio ? "静音导出" : typeof Y.audioMeanVolumeDb == "number" && Number.isFinite(Y.audioMeanVolumeDb) ? `有声 · ${Y.audioMeanVolumeDb.toFixed(1)} dB` : "有声"
                }
              ) }),
              Y.audioWarning && /* @__PURE__ */ e.jsx("p", { style: { margin: "6px 0 0", fontSize: 12, color: "var(--accent-amber, #fbbf24)" }, children: Y.audioWarning }),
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
              _?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                _?.revealExportedFile?.(Y.outputPath).catch((h) => {
                  te({ ok: !1, code: "REVEAL_FAILED", message: h instanceof Error ? h.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              Y.audioSilent && /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "badge",
                  "data-testid": "export-audio-status-badge",
                  style: { background: "rgba(248, 113, 113, 0.16)", color: "var(--accent-danger, #f87171)", marginRight: 8 },
                  children: "导出拦截 · 音轨静音"
                }
              ),
              Y.message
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: re ? /* @__PURE__ */ e.jsx("span", { role: "status", children: re }) : D ? G ? "桌面端视频导出" : "离线导出方案" : `${T.title} (${T.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: W ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: oe || !T.validationValid || L !== null,
                      onClick: () => void c(),
                      children: [
                        "导出 ",
                        $.toUpperCase()
                      ]
                    }
                  ) : v && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !T.validationValid || U || ze,
                      onClick: () => void ge(),
                      children: D ? "生成离线导出方案" : `生成 ${z.toUpperCase()} 导出方案`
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
const Xa = [
  { id: "prompt_brush", labelZh: "涂抹局部重绘", labelEn: "Prompt Brush", hintZh: "局部区域提示词修补/替换" },
  { id: "relight", labelZh: "局部重打光", labelEn: "Relight", hintZh: "暖色轮廓光 / 冷调摄影棚 / 黑白电影" },
  { id: "camera_move", labelZh: "运镜推进", labelEn: "Camera Move", hintZh: "推进 / 横移 / 仰摇，音频保持 1.0x" },
  { id: "change_angle", labelZh: "切换机位", labelEn: "Change Angle", hintZh: "确定性视角偏移构图" },
  { id: "clean_plate_bg", labelZh: "净板去杂物", labelEn: "Clean Plate", hintZh: "清理前景干扰物并保留原片" },
  { id: "swap_subject", labelZh: "替换主体", labelEn: "Swap Subject", hintZh: "局部替换主体元素并生成新 Take" }
];
function Vs({
  open: s,
  locale: a,
  activeClip: t,
  playhead: l,
  applying: p = !1,
  statusMessage: d,
  onClose: o,
  onApplySurgicalEdit: y
}) {
  const [E, v] = n.useState("relight"), [_, z] = n.useState(""), [u, P] = n.useState("local_ffmpeg"), [S, O] = n.useState("warm_rim"), [Z, f] = n.useState("push_in"), [M, C] = n.useState(null);
  if (n.useEffect(() => {
    if (!s) return;
    C(null);
    const H = (k) => {
      k.key === "Escape" && o();
    };
    return window.addEventListener("keydown", H), () => window.removeEventListener("keydown", H);
  }, [s, o]), !s) return null;
  const w = Math.max(1, l.rate || 24), V = t ? rt(t.timelineStart) : 0, R = t ? rt(t.sourceRange.duration) : 0, I = Math.max(
    0,
    Math.min(R, rt(l) - V)
  ), B = t?.takes ?? [], L = async () => {
    if (!t) {
      C(a === "zh-CN" ? "请先在时间轴选择一个视频片段。" : "Select a video clip first.");
      return;
    }
    const H = _.trim();
    if (!H) {
      C(a === "zh-CN" ? "请输入局部改片提示词。" : "Enter a surgical edit prompt.");
      return;
    }
    C(null), await y?.({
      clipId: t.id,
      timestampSec: Number((Math.round(I * w) / w).toFixed(3)),
      mode: E,
      prompt: H,
      provider: u,
      ...E === "relight" ? { lightingPreset: S } : {},
      ...E === "camera_move" || E === "change_angle" ? { cameraMotionPreset: Z } : {}
    });
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "aio-modal-backdrop",
      "data-testid": "editing-room-modal-backdrop",
      onClick: o,
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 60,
        background: "rgba(4, 7, 15, 0.72)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16
      },
      children: /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "aio-editing-room-modal",
          "data-testid": "editing-room-modal",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": a === "zh-CN" ? "局部改片工作台" : "Editing Room",
          onClick: (H) => H.stopPropagation(),
          style: {
            width: "min(620px, 94vw)",
            maxHeight: "88vh",
            overflowY: "auto",
            borderRadius: 12,
            border: "1px solid rgba(148, 163, 184, 0.28)",
            background: "#0f172a",
            color: "#f1f5f9",
            padding: 18,
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55)",
            display: "flex",
            flexDirection: "column",
            gap: 12
          },
          children: [
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }, children: [
              /* @__PURE__ */ e.jsxs("div", { children: [
                /* @__PURE__ */ e.jsx("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: a === "zh-CN" ? "局部改片工作台 · Editing Room" : "Surgical Editing Room" }),
                /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, color: "#94a3b8", marginTop: 2 }, children: t ? `${t.name} · @ ${I.toFixed(2)}s · ${a === "zh-CN" ? "无损附加 Take（原片 0 改动）" : "Non-destructive Take"}` : a === "zh-CN" ? "未选中片段" : "No clip selected" })
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "editing-room-close-btn",
                  onClick: o,
                  children: a === "zh-CN" ? "关闭" : "Close"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6 }, children: Xa.map((H) => {
              const k = E === H.id;
              return /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  "data-testid": `editing-room-mode-${H.id}`,
                  "aria-pressed": k,
                  onClick: () => v(H.id),
                  style: {
                    textAlign: "left",
                    padding: "7px 9px",
                    borderRadius: 8,
                    border: k ? "1px solid #38bdf8" : "1px solid rgba(51, 65, 85, 0.8)",
                    background: k ? "rgba(56, 189, 248, 0.16)" : "rgba(15, 23, 42, 0.7)",
                    color: k ? "#f8fafc" : "#cbd5e1",
                    cursor: "pointer",
                    fontSize: 12
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600 }, children: a === "zh-CN" ? H.labelZh : H.labelEn }),
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 10.5, color: "#94a3b8", marginTop: 2 }, children: H.hintZh })
                  ]
                },
                H.id
              );
            }) }),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#cbd5e1", display: "flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "执行引擎" : "Engine" }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "data-testid": "editing-room-provider-select",
                    value: u,
                    onChange: (H) => P(H.target.value),
                    style: {
                      background: "#1e293b",
                      color: "#f8fafc",
                      border: "1px solid rgba(148, 163, 184, 0.3)",
                      borderRadius: 6,
                      padding: "4px 8px",
                      fontSize: 12
                    },
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "local_ffmpeg", children: "local_ffmpeg ($0.00)" }),
                      /* @__PURE__ */ e.jsx("option", { value: "cloud_provider", children: "cloud_provider (Cost-Gate)" })
                    ]
                  }
                )
              ] }),
              E === "relight" && /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#cbd5e1", display: "flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "布光预设" : "Lighting" }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    value: S,
                    onChange: (H) => O(H.target.value),
                    style: {
                      background: "#1e293b",
                      color: "#f8fafc",
                      border: "1px solid rgba(148, 163, 184, 0.3)",
                      borderRadius: 6,
                      padding: "4px 8px",
                      fontSize: 12
                    },
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "warm_rim", children: "Warm Rim" }),
                      /* @__PURE__ */ e.jsx("option", { value: "cool_studio", children: "Cool Studio" }),
                      /* @__PURE__ */ e.jsx("option", { value: "dramatic_noir", children: "Dramatic Noir" })
                    ]
                  }
                )
              ] }),
              (E === "camera_move" || E === "change_angle") && /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#cbd5e1", display: "flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "运镜预设" : "Motion" }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    value: Z,
                    onChange: (H) => f(H.target.value),
                    style: {
                      background: "#1e293b",
                      color: "#f8fafc",
                      border: "1px solid rgba(148, 163, 184, 0.3)",
                      borderRadius: 6,
                      padding: "4px 8px",
                      fontSize: 12
                    },
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "push_in", children: "Push In" }),
                      /* @__PURE__ */ e.jsx("option", { value: "pan_left", children: "Pan Left" }),
                      /* @__PURE__ */ e.jsx("option", { value: "pan_right", children: "Pan Right" }),
                      /* @__PURE__ */ e.jsx("option", { value: "tilt_up", children: "Tilt Up" })
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ e.jsx(
              "textarea",
              {
                "data-testid": "editing-room-prompt-input",
                rows: 3,
                value: _,
                onChange: (H) => z(H.target.value),
                placeholder: a === "zh-CN" ? "描述要局部修改的画面内容（例如：给主体右侧补暖色轮廓光 / 平滑推进特写）" : "Describe surgical edit...",
                style: {
                  width: "100%",
                  boxSizing: "border-box",
                  borderRadius: 8,
                  border: "1px solid rgba(148, 163, 184, 0.3)",
                  background: "#020617",
                  color: "#f8fafc",
                  padding: 10,
                  fontSize: 12.5,
                  resize: "vertical"
                }
              }
            ),
            (M || d) && /* @__PURE__ */ e.jsx(
              "div",
              {
                "data-testid": "editing-room-status",
                style: {
                  fontSize: 12,
                  padding: "6px 10px",
                  borderRadius: 6,
                  background: "rgba(56, 189, 248, 0.12)",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                  color: "#e0f2fe"
                },
                children: M || d
              }
            ),
            B.length > 0 && /* @__PURE__ */ e.jsxs("div", { "data-testid": "editing-room-takes-list", style: { fontSize: 11.5, color: "#94a3b8" }, children: [
              /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600, color: "#cbd5e1", marginBottom: 4 }, children: a === "zh-CN" ? `候选 Takes (${B.length})` : `Takes (${B.length})` }),
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: B.slice(-4).map((H) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "4px 8px",
                    borderRadius: 6,
                    background: "rgba(30, 41, 59, 0.65)"
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("span", { children: H.label }),
                    /* @__PURE__ */ e.jsx("span", { children: H.status })
                  ]
                },
                H.id
              )) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 }, children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  onClick: o,
                  children: a === "zh-CN" ? "取消" : "Cancel"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "editing-room-apply-btn",
                  disabled: p || !t,
                  onClick: () => void L(),
                  children: p ? a === "zh-CN" ? "生成中…" : "Applying…" : a === "zh-CN" ? "生成局部改片 Take ($0.00)" : "Apply Surgical Take"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
const Qa = [
  {
    candidateId: "anamorphic_aperture_blade",
    titleZh: "光圈棱镜刃",
    subtitleZh: "Anamorphic Aperture Blade · 6 瓣光学虹膜",
    titleEn: "Anamorphic Aperture Blade"
  },
  {
    candidateId: "akina_apex_monogram",
    titleZh: "极境三角徽标",
    subtitleZh: "Akina Apex Monogram · 双光束几何 A",
    titleEn: "Akina Apex Monogram"
  },
  {
    candidateId: "prism_frame_ribbon",
    titleZh: "折光画幅丝带",
    subtitleZh: "Prism Frame Ribbon · 莫比乌斯画幅带",
    titleEn: "Prism Frame Ribbon"
  }
];
function Ja({
  candidateId: s,
  paletteHex: a
}) {
  const t = a[0] || "#38BDF8", l = a[1] || "#6366F1", p = a[2] || "#F59E0B";
  return s === "anamorphic_aperture_blade" ? /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 1024 1024", width: "84", height: "84", "aria-hidden": "true", children: [
    /* @__PURE__ */ e.jsx(
      "path",
      {
        d: "M 512 100 C 748 100, 824 100, 874 150 C 924 200, 924 276, 924 512 C 924 748, 924 824, 874 874 C 824 924, 748 924, 512 924 C 276 924, 200 924, 150 874 C 100 824, 100 748, 100 512 C 100 276, 100 200, 150 150 C 200 100, 276 100, 512 100 Z",
        fill: "#0A0D14",
        stroke: "#1E293B",
        strokeWidth: "10"
      }
    ),
    /* @__PURE__ */ e.jsx("circle", { cx: "512", cy: "512", r: "276", fill: "#070A11", stroke: "#1E293B", strokeWidth: "6" }),
    /* @__PURE__ */ e.jsx("path", { d: "M 716 346 A 262 262 0 1 1 650 288", fill: "none", stroke: t, strokeWidth: "32", strokeLinecap: "round" }),
    /* @__PURE__ */ e.jsx("path", { d: "M 512 292 L 664 380 L 588 468 L 436 380 Z", fill: t, fillOpacity: "0.24", stroke: t, strokeWidth: "4" }),
    /* @__PURE__ */ e.jsx("path", { d: "M 702 404 L 702 580 L 588 552 L 588 376 Z", fill: l, fillOpacity: "0.24", stroke: l, strokeWidth: "4" }),
    /* @__PURE__ */ e.jsx("path", { d: "M 322 620 L 322 444 L 436 472 L 436 648 Z", fill: t, fillOpacity: "0.22", stroke: t, strokeWidth: "4" }),
    /* @__PURE__ */ e.jsx("circle", { cx: "512", cy: "512", r: "108", fill: "#0B111E", stroke: t, strokeWidth: "8" }),
    /* @__PURE__ */ e.jsx("path", { d: "M 472 444 L 588 512 L 472 580 Z", fill: t }),
    /* @__PURE__ */ e.jsx("circle", { cx: "716", cy: "308", r: "22", fill: p })
  ] }) : s === "akina_apex_monogram" ? /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 1024 1024", width: "84", height: "84", "aria-hidden": "true", children: [
    /* @__PURE__ */ e.jsx(
      "path",
      {
        d: "M 512 100 C 748 100, 824 100, 874 150 C 924 200, 924 276, 924 512 C 924 748, 924 824, 874 874 C 824 924, 748 924, 512 924 C 276 924, 200 924, 150 874 C 100 824, 100 748, 100 512 C 100 276, 100 200, 150 150 C 200 100, 276 100, 512 100 Z",
        fill: "#0A0D14",
        stroke: "#1E293B",
        strokeWidth: "10"
      }
    ),
    /* @__PURE__ */ e.jsx("circle", { cx: "512", cy: "512", r: "256", fill: "none", stroke: "#1E293B", strokeWidth: "6", strokeDasharray: "16 14" }),
    /* @__PURE__ */ e.jsx("path", { d: "M 490 256 L 296 742 L 382 742 L 512 404 L 642 742 L 728 742 L 534 256 Z", fill: t }),
    /* @__PURE__ */ e.jsx("path", { d: "M 412 572 L 612 572 L 586 636 L 438 636 Z", fill: p }),
    /* @__PURE__ */ e.jsx("path", { d: "M 474 446 L 568 504 L 474 562 Z", fill: "#0A0D14" }),
    /* @__PURE__ */ e.jsx("circle", { cx: "512", cy: "214", r: "18", fill: p })
  ] }) : /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 1024 1024", width: "84", height: "84", "aria-hidden": "true", children: [
    /* @__PURE__ */ e.jsx(
      "path",
      {
        d: "M 512 100 C 748 100, 824 100, 874 150 C 924 200, 924 276, 924 512 C 924 748, 924 824, 874 874 C 824 924, 748 924, 512 924 C 276 924, 200 924, 150 874 C 100 824, 100 748, 100 512 C 100 276, 100 200, 150 150 C 200 100, 276 100, 512 100 Z",
        fill: "#0A0D14",
        stroke: "#1E293B",
        strokeWidth: "10"
      }
    ),
    /* @__PURE__ */ e.jsx(
      "path",
      {
        d: "M 264 360 C 264 292 318 244 388 244 L 640 244 C 712 244 764 294 764 364 L 764 520 L 672 520 L 672 376 C 672 346 650 326 620 326 L 398 326 C 368 326 346 348 346 378 L 346 646 C 346 676 368 698 398 698 L 532 698 L 532 780 L 388 780 C 318 780 264 728 264 656 Z",
        fill: t
      }
    ),
    /* @__PURE__ */ e.jsx(
      "path",
      {
        d: "M 760 664 C 760 732 706 780 636 780 L 444 780 L 444 698 L 626 698 C 656 698 678 676 678 646 L 678 468 L 760 468 Z",
        fill: l,
        fillOpacity: "0.88"
      }
    ),
    /* @__PURE__ */ e.jsx("path", { d: "M 442 426 L 614 512 L 442 598 Z", fill: p }),
    /* @__PURE__ */ e.jsx("rect", { x: "220", y: "498", width: "28", height: "28", rx: "6", fill: t }),
    /* @__PURE__ */ e.jsx("rect", { x: "776", y: "498", width: "28", height: "28", rx: "6", fill: p })
  ] });
}
function Hs({
  open: s,
  locale: a,
  project: t,
  boundProjectPath: l = null,
  hostAdapter: p,
  initialTab: d = "brandkit",
  onClose: o,
  onApplyUpdatedProject: y,
  onRefreshResources: E
}) {
  const [v, _] = n.useState(d), [z, u] = n.useState(!1), [P, S] = n.useState(null), [O, Z] = n.useState([]), [f, M] = n.useState(""), [C, w] = n.useState(""), [V, R] = n.useState("create-identity"), [I, B] = n.useState("akina_studio"), [L, H] = n.useState("Inter"), [k, g] = n.useState("anamorphic_aperture_blade"), [U, J] = n.useState([]), [re, ne] = n.useState({}), [Y, te] = n.useState(() => t.name || "Akina Cinema Cut"), [x, D] = n.useState("4K Safe-Zone Edition"), [G, W] = n.useState("1080p"), [se, Q] = n.useState(3), [ve, fe] = n.useState(["16:9", "9:16"]), [oe, $] = n.useState([]), [ee, je] = n.useState({}), [be, Ne] = n.useState(""), [_e, j] = n.useState(!0), [ie, de] = n.useState(null), Ce = t.visualBible?.palette?.length ? t.visualBible.palette : ["#38BDF8", "#6366F1", "#F59E0B", "#0A0D14"];
  if (n.useEffect(() => {
    s && (_(d), S(null));
  }, [s, d]), n.useEffect(() => {
    if (!s) return;
    const c = (h) => {
      h.key === "Escape" && o();
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [s, o]), n.useEffect(() => {
    !s || !p || (v === "memory" && p.manageCreativeMemory && p.manageCreativeMemory({ action: "list" }).then((c) => {
      c.ok && Array.isArray(c.items) && Z(c.items);
    }).catch(() => {
    }), v === "brandkit" && p.manageBrandkit && l && p.manageBrandkit({ action: "get_status", projectPath: l }).then((c) => {
      c.ok && Array.isArray(c.slots) && (J(c.slots), typeof c.brandkitId == "string" && B(c.brandkitId));
    }).catch(() => {
    }));
  }, [s, v, p, l]), !s) return null;
  const we = (c) => {
    fe((h) => h.includes(c) ? h.length > 1 ? h.filter((q) => q !== c) : h : [...h, c]);
  }, xe = async () => {
    if (!p?.manageCreativeMemory) {
      S(a === "zh-CN" ? "当前为离线预览模式（无桌面宿主连接）。" : "Offline preview mode.");
      return;
    }
    u(!0);
    try {
      const c = await p.manageCreativeMemory({ action: "list" });
      c.ok && Array.isArray(c.items) && (Z(c.items), S(String(c.summaryZh || "已刷新共享记忆库。")));
    } finally {
      u(!1);
    }
  }, ze = async () => {
    const c = f.trim();
    if (!c) {
      S("请输入角色名称。");
      return;
    }
    const h = c.toLowerCase().replace(/[^a-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || `soul_${Date.now()}`;
    if (!p?.manageCreativeMemory) {
      Z((q) => [
        ...q,
        {
          entityType: "soul_character",
          id: h,
          record: { characterId: h, displayName: c, styleNotes: C.trim() }
        }
      ]), M(""), w(""), S(`已在本地预览暂存 Soul 角色 "${c}"。`);
      return;
    }
    u(!0);
    try {
      const q = await p.manageCreativeMemory({
        action: "upsert_soul_character",
        id: h,
        payload: {
          characterId: h,
          displayName: c,
          description: C.trim() || c,
          styleNotes: C.trim() || "Optical rim light, anti-plastic natural skin",
          referenceAssetPaths: [],
          colorAnchors: Ce.slice(0, 3)
        }
      });
      S(String(q.summaryZh || q.messageZh || "已保存共享角色。")), q.ok && (M(""), w(""), await xe());
    } finally {
      u(!1);
    }
  }, Me = async (c) => {
    if (!p?.manageCreativeMemory) {
      S(`预览模式：已标记继承 ${c.id}。`);
      return;
    }
    u(!0);
    try {
      const h = await p.manageCreativeMemory({
        action: "inherit_into_project",
        entityType: c.entityType,
        id: c.id,
        projectPath: l
      });
      h.ok && h.updatedProject && (y?.(h.updatedProject, `继承共享记忆 (${c.id})`), E?.()), S(String(h.summaryZh || h.messageZh || "继承完成。"));
    } finally {
      u(!1);
    }
  }, T = async () => {
    if (!p?.manageBrandkit) {
      S("已就绪 3 套 Akina 矢量标识候选预览。");
      return;
    }
    u(!0);
    try {
      const c = await p.manageBrandkit({
        action: "generate_svg_logo_candidates",
        projectPath: l,
        brandkitId: I,
        paletteHex: Ce,
        persistToSharedMemory: !0
      });
      if (c.ok && Array.isArray(c.candidates)) {
        const h = {};
        for (const q of c.candidates)
          q.candidateId && q.svgMarkup && (h[q.candidateId] = q.svgMarkup);
        ne(h);
      }
      S(String(c.summaryZh || c.messageZh || "已生成 3 套 Logo 候选。"));
    } finally {
      u(!1);
    }
  }, K = async () => {
    if (!p?.manageBrandkit) {
      S(`预览模式：已选中标识方案 ${k}（${V}）。`);
      return;
    }
    u(!0);
    try {
      const c = re[k], h = await p.manageBrandkit({
        action: "init_or_update",
        projectPath: l,
        mode: V,
        brandkitId: I,
        paletteHex: Ce,
        typography: { headingFont: L, bodyFont: L, scale: "editorial_1.25", maxWeights: 2 },
        ...c ? { logoSvg: c } : {},
        persistToSharedMemory: !0
      });
      h.ok && Array.isArray(h.slots) && J(h.slots), h.ok && h.updatedProject && (y?.(h.updatedProject, `应用 BrandKit (${I})`), E?.()), S(String(h.summaryZh || h.messageZh || "BrandKit 更新完成。"));
    } finally {
      u(!1);
    }
  }, me = async () => {
    if (!Y.trim()) {
      S("请输入封面主标题。");
      return;
    }
    if (!p?.generateCoverVariants) {
      S("当前为离线预览模式，请在桌面端生成真实 4K/1080p PNG 封面。");
      return;
    }
    u(!0);
    try {
      const c = await p.generateCoverVariants({
        projectPath: l,
        timelineId: t.activeTimelineId,
        variantCount: se,
        aspectRatios: [...ve],
        resolution: G,
        titleText: Y.trim(),
        subtitleText: x.trim() || void 0,
        brandkitId: I,
        safeZoneCheck: !0
      });
      if (c.ok && Array.isArray(c.variants)) {
        const h = c.variants;
        if ($(h), p.resolveMediaPlaybackUrl) {
          const q = {};
          for (const pe of h)
            try {
              const Ae = await p.resolveMediaPlaybackUrl(pe.filePath);
              typeof Ae == "string" && Ae && (q[pe.filePath] = Ae);
            } catch {
            }
          je(q);
        }
      }
      c.ok && c.updatedProject && (y?.(c.updatedProject, `生成 ${G} 封面`), E?.()), S(String(c.summaryZh || c.messageZh || "封面生成完成。"));
    } finally {
      u(!1);
    }
  }, ge = async () => {
    const c = be.trim();
    if (!c) {
      S("请输入要导入的产品链接（仅限 HTTPS）。");
      return;
    }
    if (!p?.importProductUrl) {
      S("当前为离线预览模式，请在桌面端运行 SSRF 安全链接导品。");
      return;
    }
    u(!0);
    try {
      const h = await p.importProductUrl({
        url: c,
        projectPath: l,
        persistSku: !0,
        createTimelines: _e,
        timelineModes: ["tv_spot", "product_showcase", "ugc_review", "explainer"]
      });
      if (h.ok) {
        const q = h.extracted ?? {};
        de({
          title: String(q.title || h.skuId || "SKU"),
          skuId: String(h.skuId || ""),
          hooks: Array.isArray(q.sellingHooks) ? q.sellingHooks : [],
          timelines: Array.isArray(h.createdTimelines) ? h.createdTimelines : []
        }), h.updatedProject && (y?.(h.updatedProject, `链接导品 (${String(h.skuId || "SKU")})`), E?.());
      }
      S(String(h.summaryZh || h.messageZh || "链接导品已完成。"));
    } finally {
      u(!1);
    }
  }, ke = [
    { id: "memory", labelZh: "共享记忆", labelEn: "Shared Memory" },
    { id: "brandkit", labelZh: "品牌工坊", labelEn: "BrandKit" },
    { id: "covers", labelZh: "封面工坊", labelEn: "Covers" },
    { id: "url", labelZh: "链接导品", labelEn: "URL Import" }
  ];
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "aio-modal-backdrop",
      "data-testid": "brandkit-cover-modal-backdrop",
      onClick: o,
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 62,
        background: "rgba(4, 7, 15, 0.76)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16
      },
      children: /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "aio-brandkit-modal",
          "data-testid": "brandkit-cover-modal",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": a === "zh-CN" ? "品牌与封面工坊" : "BrandKit & Cover Workshop",
          onClick: (c) => c.stopPropagation(),
          style: {
            width: "min(760px, 95vw)",
            maxHeight: "88vh",
            overflowY: "auto",
            borderRadius: 14,
            border: "1px solid rgba(148, 163, 184, 0.28)",
            background: "#0A0D14",
            color: "#F1F5F9",
            padding: 18,
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65)",
            display: "flex",
            flexDirection: "column",
            gap: 12
          },
          children: [
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }, children: [
              /* @__PURE__ */ e.jsxs("div", { children: [
                /* @__PURE__ */ e.jsx("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: a === "zh-CN" ? "品牌视觉与封面工坊 · BrandKit & Covers" : "BrandKit & Cover Workshop" }),
                /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#94A3B8", marginTop: 2 }, children: a === "zh-CN" ? "跨工程共享记忆 · DAG 矢量品牌套件 · 4K/1080p 关键帧封面 · SSRF 安全导品" : "Cross-Project Memory · DAG SVG BrandKit · 4K Covers · SSRF-Safe URL Importer" })
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "brandkit-modal-close-btn",
                  onClick: o,
                  children: a === "zh-CN" ? "关闭" : "Close"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: ke.map((c) => {
              const h = v === c.id;
              return /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  "data-testid": `brandkit-tab-${c.id}`,
                  "aria-pressed": h,
                  onClick: () => _(c.id),
                  style: {
                    padding: "6px 12px",
                    borderRadius: 8,
                    border: h ? "1px solid #38BDF8" : "1px solid rgba(51, 65, 85, 0.85)",
                    background: h ? "rgba(56, 189, 248, 0.16)" : "rgba(15, 23, 42, 0.72)",
                    color: h ? "#F8FAFC" : "#CBD5E1",
                    fontSize: 12.5,
                    fontWeight: h ? 700 : 500,
                    cursor: "pointer"
                  },
                  children: a === "zh-CN" ? c.labelZh : c.labelEn
                },
                c.id
              );
            }) }),
            P && /* @__PURE__ */ e.jsx(
              "div",
              {
                "data-testid": "brandkit-modal-status",
                style: {
                  fontSize: 12,
                  padding: "7px 10px",
                  borderRadius: 8,
                  background: "rgba(56, 189, 248, 0.12)",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                  color: "#E0F2FE"
                },
                children: P
              }
            ),
            v === "memory" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-memory", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "memory-soul-name-input",
                    value: f,
                    onChange: (c) => M(c.target.value),
                    placeholder: a === "zh-CN" ? "新增 Soul 角色名称（如 Akina Presenter）" : "New Soul character name",
                    style: {
                      flex: 1,
                      minWidth: 180,
                      background: "#0F172A",
                      color: "#F8FAFC",
                      border: "1px solid rgba(148, 163, 184, 0.3)",
                      borderRadius: 6,
                      padding: "6px 10px",
                      fontSize: 12
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "memory-soul-notes-input",
                    value: C,
                    onChange: (c) => w(c.target.value),
                    placeholder: a === "zh-CN" ? "风格锚点备注" : "Style notes",
                    style: {
                      flex: 1,
                      minWidth: 160,
                      background: "#0F172A",
                      color: "#F8FAFC",
                      border: "1px solid rgba(148, 163, 184, 0.3)",
                      borderRadius: 6,
                      padding: "6px 10px",
                      fontSize: 12
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "memory-add-soul-btn",
                    disabled: z,
                    onClick: () => void ze(),
                    children: a === "zh-CN" ? "存入共享库" : "Save Soul"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "memory-refresh-btn",
                    disabled: z,
                    onClick: () => void xe(),
                    children: a === "zh-CN" ? "刷新" : "Refresh"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: O.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, color: "#94A3B8", padding: "12px 0" }, children: a === "zh-CN" ? "共享创意记忆库暂无条目，可上方新增角色或通过「链接导品」存入 SKU。" : "No shared creative memory items yet." }) : O.map((c) => {
                const h = String(c.record.displayName || c.record.name || c.record.brandkitId || c.id);
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    "data-testid": `memory-item-${c.id}`,
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                      padding: "8px 10px",
                      borderRadius: 8,
                      background: "rgba(15, 23, 42, 0.85)",
                      border: "1px solid rgba(51, 65, 85, 0.7)"
                    },
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { children: [
                        /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12.5, fontWeight: 600 }, children: h }),
                        /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 11, color: "#94A3B8" }, children: [
                          c.entityType,
                          " · ",
                          c.id
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `brandkit-inherit-btn-${c.id}`,
                          disabled: z,
                          onClick: () => void Me(c),
                          children: a === "zh-CN" ? "一键继承到本工程" : "Inherit"
                        }
                      )
                    ]
                  },
                  `${c.entityType}:${c.id}`
                );
              }) })
            ] }),
            v === "brandkit" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-brandkit", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", alignItems: "center", gap: 6 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "构建模式" : "Mode" }),
                  /* @__PURE__ */ e.jsxs(
                    "select",
                    {
                      "data-testid": "brandkit-mode-select",
                      value: V,
                      onChange: (c) => R(c.target.value),
                      style: {
                        background: "#1E293B",
                        color: "#F8FAFC",
                        border: "1px solid rgba(148, 163, 184, 0.3)",
                        borderRadius: 6,
                        padding: "4px 8px",
                        fontSize: 12
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("option", { value: "create-identity", children: "create-identity" }),
                        /* @__PURE__ */ e.jsx("option", { value: "extend-partial", children: "extend-partial" }),
                        /* @__PURE__ */ e.jsx("option", { value: "apply-existing", children: "apply-existing" })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", alignItems: "center", gap: 6 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: "BrandKit ID" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      "data-testid": "brandkit-id-input",
                      value: I,
                      onChange: (c) => B(c.target.value),
                      style: {
                        width: 130,
                        background: "#0F172A",
                        color: "#F8FAFC",
                        border: "1px solid rgba(148, 163, 184, 0.3)",
                        borderRadius: 6,
                        padding: "4px 8px",
                        fontSize: 12
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", alignItems: "center", gap: 6 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "字体" : "Font" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      "data-testid": "brandkit-font-input",
                      value: L,
                      onChange: (c) => H(c.target.value),
                      style: {
                        width: 100,
                        background: "#0F172A",
                        color: "#F8FAFC",
                        border: "1px solid rgba(148, 163, 184, 0.3)",
                        borderRadius: 6,
                        padding: "4px 8px",
                        fontSize: 12
                      }
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, fontWeight: 600, color: "#CBD5E1" }, children: a === "zh-CN" ? "Akina 2.0 高精度矢量标识候选（3 选 1）" : "3 Akina SVG Logo Candidates" }),
              /* @__PURE__ */ e.jsx(
                "div",
                {
                  "data-testid": "brandkit-logo-candidates-grid",
                  style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 },
                  children: Qa.map((c) => {
                    const h = k === c.candidateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-testid": `brandkit-logo-candidate-${c.candidateId}`,
                        "aria-pressed": h,
                        onClick: () => g(c.candidateId),
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 8,
                          padding: 12,
                          borderRadius: 10,
                          border: h ? "1.5px solid #38BDF8" : "1px solid rgba(51, 65, 85, 0.85)",
                          background: h ? "rgba(56, 189, 248, 0.14)" : "rgba(15, 23, 42, 0.82)",
                          color: "#F8FAFC",
                          cursor: "pointer",
                          textAlign: "center"
                        },
                        children: [
                          /* @__PURE__ */ e.jsx(Ja, { candidateId: c.candidateId, paletteHex: Ce }),
                          /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12.5, fontWeight: 700 }, children: a === "zh-CN" ? c.titleZh : c.titleEn }),
                          /* @__PURE__ */ e.jsx("div", { style: { fontSize: 10.5, color: "#94A3B8" }, children: c.subtitleZh })
                        ]
                      },
                      c.candidateId
                    );
                  })
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "brandkit-generate-candidates-btn",
                    disabled: z,
                    onClick: () => void T(),
                    children: a === "zh-CN" ? "导出 3 套 SVG 候选" : "Export 3 SVG Candidates"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "brandkit-apply-btn",
                    disabled: z,
                    onClick: () => void K(),
                    children: a === "zh-CN" ? "应用 BrandKit DAG" : "Apply BrandKit DAG"
                  }
                )
              ] }),
              U.length > 0 && /* @__PURE__ */ e.jsx(
                "div",
                {
                  "data-testid": "brandkit-dag-slots",
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: 6,
                    fontSize: 11
                  },
                  children: U.map((c) => /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "5px 8px",
                        borderRadius: 6,
                        background: "rgba(15, 23, 42, 0.78)",
                        border: "1px solid rgba(51, 65, 85, 0.6)"
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: c.slotName }),
                        /* @__PURE__ */ e.jsxs("span", { style: { color: c.status === "approved" ? "#34D399" : "#94A3B8" }, children: [
                          c.status,
                          " · ",
                          c.sha256.slice(0, 8)
                        ] })
                      ]
                    },
                    c.slotName
                  ))
                }
              )
            ] }),
            v === "covers" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-covers", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", flexDirection: "column", gap: 4 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "封面主标题" : "Title" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      "data-testid": "cover-title-input",
                      value: Y,
                      onChange: (c) => te(c.target.value),
                      style: {
                        background: "#0F172A",
                        color: "#F8FAFC",
                        border: "1px solid rgba(148, 163, 184, 0.3)",
                        borderRadius: 6,
                        padding: "6px 10px",
                        fontSize: 12
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", flexDirection: "column", gap: 4 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "副标题" : "Subtitle" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      "data-testid": "cover-subtitle-input",
                      value: x,
                      onChange: (c) => D(c.target.value),
                      style: {
                        background: "#0F172A",
                        color: "#F8FAFC",
                        border: "1px solid rgba(148, 163, 184, 0.3)",
                        borderRadius: 6,
                        padding: "6px 10px",
                        fontSize: 12
                      }
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", fontSize: 12 }, children: [
                /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "center" }, children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "画幅" : "Aspects",
                    ":"
                  ] }),
                  ["16:9", "9:16", "1:1", "4:5"].map((c) => {
                    const h = ve.includes(c);
                    return /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        "data-testid": `cover-ratio-${c}`,
                        "aria-pressed": h,
                        onClick: () => we(c),
                        style: {
                          padding: "3px 8px",
                          borderRadius: 6,
                          border: h ? "1px solid #38BDF8" : "1px solid rgba(51, 65, 85, 0.8)",
                          background: h ? "rgba(56, 189, 248, 0.16)" : "transparent",
                          color: "#F8FAFC",
                          fontSize: 11.5,
                          cursor: "pointer"
                        },
                        children: c
                      },
                      c
                    );
                  })
                ] }),
                /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "清晰度" : "Resolution" }),
                  /* @__PURE__ */ e.jsxs(
                    "select",
                    {
                      "data-testid": "cover-resolution-select",
                      value: G,
                      onChange: (c) => W(c.target.value),
                      style: {
                        background: "#1E293B",
                        color: "#F8FAFC",
                        border: "1px solid rgba(148, 163, 184, 0.3)",
                        borderRadius: 6,
                        padding: "4px 8px",
                        fontSize: 12
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("option", { value: "1080p", children: "1080p" }),
                        /* @__PURE__ */ e.jsx("option", { value: "4k", children: "4K UHD" })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "变体数" : "Variants" }),
                  /* @__PURE__ */ e.jsx(
                    "select",
                    {
                      "data-testid": "cover-count-select",
                      value: se,
                      onChange: (c) => Q(Number(c.target.value)),
                      style: {
                        background: "#1E293B",
                        color: "#F8FAFC",
                        border: "1px solid rgba(148, 163, 184, 0.3)",
                        borderRadius: 6,
                        padding: "4px 8px",
                        fontSize: 12
                      },
                      children: [1, 2, 3, 4, 5, 6].map((c) => /* @__PURE__ */ e.jsx("option", { value: c, children: c }, c))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "cover-workshop-generate-btn",
                    disabled: z,
                    onClick: () => void me(),
                    style: { marginLeft: "auto" },
                    children: a === "zh-CN" ? "生成真实关键帧封面" : "Generate Covers"
                  }
                )
              ] }),
              oe.length > 0 && /* @__PURE__ */ e.jsx(
                "div",
                {
                  "data-testid": "cover-workshop-gallery",
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
                    gap: 8
                  },
                  children: oe.map((c) => {
                    const h = ee[c.filePath];
                    return /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        style: {
                          borderRadius: 8,
                          border: "1px solid rgba(51, 65, 85, 0.85)",
                          background: "#0F172A",
                          padding: 8,
                          display: "flex",
                          flexDirection: "column",
                          gap: 6
                        },
                        children: [
                          h ? /* @__PURE__ */ e.jsx(
                            "img",
                            {
                              src: h,
                              alt: `Cover v${c.variantIndex} ${c.aspectRatio}`,
                              style: {
                                width: "100%",
                                height: 96,
                                objectFit: "cover",
                                borderRadius: 6,
                                background: "#020617"
                              }
                            }
                          ) : /* @__PURE__ */ e.jsxs(
                            "div",
                            {
                              style: {
                                height: 96,
                                borderRadius: 6,
                                background: "linear-gradient(135deg, #0F172A, #1E293B)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 12,
                                color: "#38BDF8",
                                fontWeight: 700
                              },
                              children: [
                                c.width,
                                "×",
                                c.height
                              ]
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 11.5, fontWeight: 600 }, children: [
                            "v",
                            c.variantIndex,
                            " · ",
                            c.aspectRatio,
                            " · ",
                            c.width,
                            "×",
                            c.height
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 10.5, color: "#94A3B8" }, children: [
                            c.sourceMode,
                            " · ",
                            c.safeZoneCheck?.withinSafeZone ? "Safe-Zone OK" : ""
                          ] })
                        ]
                      },
                      c.filePath
                    );
                  })
                }
              )
            ] }),
            v === "url" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-url", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "url-importer-input",
                    value: be,
                    onChange: (c) => Ne(c.target.value),
                    placeholder: a === "zh-CN" ? "输入产品官网链接，如 brand.example.com/product (仅限 HTTPS)" : "Enter product page URL (HTTPS only)",
                    style: {
                      flex: 1,
                      minWidth: 260,
                      background: "#0F172A",
                      color: "#F8FAFC",
                      border: "1px solid rgba(148, 163, 184, 0.3)",
                      borderRadius: 6,
                      padding: "7px 10px",
                      fontSize: 12
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "url-importer-submit-btn",
                    disabled: z,
                    onClick: () => void ge(),
                    children: a === "zh-CN" ? "SSRF 安全解析导品" : "Import Product"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#CBD5E1" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    "data-testid": "url-importer-create-timelines-checkbox",
                    checked: _e,
                    onChange: (c) => j(c.target.checked)
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "同步创建 #1217 多模式 Campaign 时间轴（tv_spot / product_showcase / ugc_review / explainer，保留 tl_main 不变）" : "Scaffold #1217 multi-mode campaign timelines (tl_main untouched)" })
              ] }),
              ie && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  "data-testid": "url-importer-result",
                  style: {
                    padding: 10,
                    borderRadius: 8,
                    background: "rgba(15, 23, 42, 0.85)",
                    border: "1px solid rgba(51, 65, 85, 0.75)",
                    fontSize: 12,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6
                  },
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { style: { fontWeight: 700 }, children: [
                      ie.title,
                      " (",
                      ie.skuId,
                      ")"
                    ] }),
                    ie.hooks.length > 0 && /* @__PURE__ */ e.jsxs("div", { style: { color: "#CBD5E1" }, children: [
                      a === "zh-CN" ? "卖点提取：" : "Hooks: ",
                      ie.hooks.join(" · ")
                    ] }),
                    ie.timelines.length > 0 && /* @__PURE__ */ e.jsxs("div", { style: { color: "#38BDF8" }, children: [
                      a === "zh-CN" ? "已生成时间轴：" : "Timelines: ",
                      ie.timelines.map((c) => c.name).join(" / ")
                    ] })
                  ]
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
const es = [
  { id: "tiktok", label: "TikTok" },
  { id: "instagram_reels", label: "Reels" },
  { id: "youtube_shorts", label: "Shorts" },
  { id: "youtube_16_9", label: "YT 16:9" }
];
function ts(s) {
  const a = Math.max(0, Math.min(1, s));
  return a < 0.35 ? `rgba(56, 189, 248, ${(0.14 + a * 0.8).toFixed(2)})` : a < 0.7 ? `rgba(245, 158, 11, ${(0.36 + a * 0.45).toFixed(2)})` : `rgba(239, 68, 68, ${(0.55 + a * 0.38).toFixed(2)})`;
}
function Ks({
  open: s,
  locale: a,
  project: t,
  boundProjectPath: l = null,
  hostAdapter: p,
  report: d,
  overlayOpen: o = !1,
  onToggleOverlay: y,
  onReportUpdated: E,
  onApplyUpdatedProject: v,
  onClose: _
}) {
  const [z, u] = n.useState("tiktok"), [P, S] = n.useState(!1), [O, Z] = n.useState(null);
  n.useEffect(() => {
    if (!s) return;
    Z(null);
    const k = (g) => {
      g.key === "Escape" && _();
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [s, _]);
  const f = d?.retentionCurve ?? [], M = n.useMemo(() => {
    if (f.length === 0) return "";
    const k = Math.max(1, f.length - 1);
    return f.map((g, U) => {
      const J = U / k * 300, re = 74 - Math.max(0, Math.min(100, g.expectedRetentionPct)) / 100 * 66;
      return `${U === 0 ? "M" : "L"}${J.toFixed(1)},${re.toFixed(1)}`;
    }).join(" ");
  }, [f]);
  if (!s) return null;
  const C = d?.dualBrainGate, w = C?.brainA_cinematicAesthetic, V = C?.brainB_viralityAndAttention, R = C?.releaseVerdict ?? "BLOCKED_DUAL_BRAIN_GATE", I = d?.safeZoneCollisions ?? [], B = I.filter((k) => k.platform === z), L = d?.attentionHeatmap, H = async () => {
    if (!p?.evaluateViralityAndAttention) {
      Z(a === "zh-CN" ? "当前桌面适配器未绑定双脑评估 IPC。" : "Dual-Brain IPC unavailable.");
      return;
    }
    S(!0), Z(null);
    try {
      const k = await p.evaluateViralityAndAttention({
        ...l ? { projectPath: l } : {},
        timelineId: t.activeTimelineId,
        targetPlatforms: ["tiktok", "instagram_reels", "youtube_shorts", "youtube_16_9"],
        analysisMode: "local_zero_cost",
        hookFloor: 85,
        aestheticFloor: 90,
        exportHeatmapArtifact: !!l
      });
      if (k.ok) {
        const g = k;
        E?.(g), g.updatedProject && v?.(g.updatedProject, "Dual-Brain Virality Gate"), Z(
          typeof g.summaryZh == "string" ? g.summaryZh : a === "zh-CN" ? "已完成双脑预检。" : "Dual-Brain Gate complete."
        );
      } else
        Z(typeof k.messageZh == "string" ? k.messageZh : "Evaluation failed.");
    } catch (k) {
      Z(k instanceof Error ? k.message : String(k));
    } finally {
      S(!1);
    }
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "aio-modal-backdrop",
      "data-testid": "virality-modal-backdrop",
      onClick: _,
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 65,
        background: "rgba(4, 7, 15, 0.76)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16
      },
      children: /* @__PURE__ */ e.jsxs(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": a === "zh-CN" ? "双脑预检与传播热力门禁" : "Dual-Brain Virality & Attention Gate",
          "data-testid": "virality-attention-modal",
          onClick: (k) => k.stopPropagation(),
          style: {
            width: "min(820px, 100%)",
            maxHeight: "88vh",
            overflowY: "auto",
            background: "#0d1322",
            border: "1px solid #23304c",
            borderRadius: 12,
            padding: 16,
            color: "#f4f2ee",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            boxShadow: "0 20px 60px rgba(0,0,0,0.65)"
          },
          children: [
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx("h3", { style: { margin: 0, fontSize: 15 }, children: a === "zh-CN" ? "双脑发布预检 · Brain A × Brain B" : "Dual-Brain Pre-Publish Gate" }),
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    "data-testid": "dual-brain-verdict-badge",
                    style: {
                      padding: "3px 10px",
                      borderRadius: 999,
                      fontSize: 11.5,
                      fontWeight: 700,
                      background: C?.passed ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)",
                      color: C?.passed ? "#6ee7b7" : "#fca5a5",
                      border: `1px solid ${C?.passed ? "rgba(16, 185, 129, 0.55)" : "rgba(239, 68, 68, 0.55)"}`
                    },
                    children: d ? R : a === "zh-CN" ? "待评估" : "PENDING"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "dual-brain-toggle-overlay-btn",
                    onClick: y,
                    children: o ? a === "zh-CN" ? "隐藏画布叠层" : "Hide Stage Overlay" : a === "zh-CN" ? "显示画布叠层" : "Show Stage Overlay"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "dual-brain-run-btn",
                    disabled: P,
                    onClick: () => void H(),
                    children: P ? a === "zh-CN" ? "评估中…" : "Evaluating…" : a === "zh-CN" ? "运行双脑预检 ($0.00)" : "Run Dual-Brain Gate ($0.00)"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "virality-modal-close-btn",
                    onClick: _,
                    children: a === "zh-CN" ? "关闭" : "Close"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "#94a3b8" }, children: a === "zh-CN" ? "目标平台安全区：" : "Platform Safe-Zone:" }),
              es.map((k) => /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  "data-testid": `virality-platform-${k.id}`,
                  className: `btn btn-compact ${z === k.id ? "btn-primary" : "btn-secondary"}`,
                  onClick: () => u(k.id),
                  children: [
                    k.label,
                    I.some((g) => g.platform === k.id && g.severity === "blocking") ? " !" : ""
                  ]
                },
                k.id
              ))
            ] }),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs(
                "section",
                {
                  "data-testid": "virality-brain-a-card",
                  style: { background: "#121a2e", border: "1px solid #1e2a45", borderRadius: 8, padding: 10 },
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }, children: [
                      /* @__PURE__ */ e.jsx("strong", { style: { fontSize: 12.5 }, children: "Brain A · 6D Aesthetic" }),
                      /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, fontWeight: 700, color: w?.passed ? "#6ee7b7" : "#fca5a5" }, children: w ? `${w.score} / ${w.floor} (${w.gradeTier})` : "—" })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 11.5, color: "#cbd5e1" }, children: [
                      a === "zh-CN" ? `硬性否决: ${w?.hardVetoes ?? 0}` : `Hard Vetoes: ${w?.hardVetoes ?? 0}`,
                      w?.violationCodes?.length ? ` · ${w.violationCodes.join(", ")}` : ""
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "section",
                {
                  "data-testid": "virality-brain-b-card",
                  style: { background: "#121a2e", border: "1px solid #1e2a45", borderRadius: 8, padding: 10 },
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }, children: [
                      /* @__PURE__ */ e.jsx("strong", { style: { fontSize: 12.5 }, children: "Brain B · 0–3s Hook & Safe-Zone" }),
                      /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, fontWeight: 700, color: V?.passed ? "#6ee7b7" : "#fca5a5" }, children: V ? `${V.hookScore} / ${V.hookFloor}` : "—" })
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#cbd5e1" }, children: a === "zh-CN" ? `阻塞碰撞: ${V?.blockingSafeZoneCollisions ?? 0} · 均值留存: ${d?.retentionSummary?.averageRetentionPct ?? "—"}%` : `Blocking Collisions: ${V?.blockingSafeZoneCollisions ?? 0} · Avg Retention: ${d?.retentionSummary?.averageRetentionPct ?? "—"}%` })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs(
                "section",
                {
                  "data-testid": "virality-retention-section",
                  style: { background: "#121a2e", border: "1px solid #1e2a45", borderRadius: 8, padding: 10 },
                  children: [
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 }, children: a === "zh-CN" ? "逐秒留存预测曲线 (Retention Curve)" : "Per-Second Retention Curve" }),
                    f.length > 0 ? /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 300 84", width: "100%", height: "84", style: { display: "block" }, children: [
                      /* @__PURE__ */ e.jsx("line", { x1: "0", y1: "74", x2: "300", y2: "74", stroke: "#25324d", strokeWidth: "1" }),
                      /* @__PURE__ */ e.jsx("path", { d: M, fill: "none", stroke: "#38bdf8", strokeWidth: "2.2" }),
                      f.map((k, g) => {
                        const U = Math.max(1, f.length - 1), J = g / U * 300, re = 74 - k.expectedRetentionPct / 100 * 66, ne = k.dropRiskLevel === "high" ? "#ef4444" : k.dropRiskLevel === "medium" ? "#f59e0b" : "#10b981";
                        return /* @__PURE__ */ e.jsx("circle", { cx: J, cy: re, r: "3", fill: ne }, k.second);
                      })
                    ] }) : /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#94a3b8", padding: "18px 0" }, children: a === "zh-CN" ? "点击“运行双脑预检”生成逐秒留存曲线。" : "Run evaluation to compute retention curve." })
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "section",
                {
                  "data-testid": "virality-heatmap-section",
                  style: { background: "#121a2e", border: "1px solid #1e2a45", borderRadius: 8, padding: 10 },
                  children: [
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 }, children: a === "zh-CN" ? "视觉显著性热力图 (Attention)" : "Attention Saliency Heatmap" }),
                    L && L.values.length > 0 ? /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: `repeat(${L.gridWidth}, 1fr)`,
                          gap: 1,
                          background: "#070b14",
                          padding: 3,
                          borderRadius: 6
                        },
                        children: L.values.flatMap(
                          (k, g) => k.map((U, J) => /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              style: { height: 8, background: ts(U), borderRadius: 1 }
                            },
                            `${g}-${J}`
                          ))
                        )
                      }
                    ) : /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#94a3b8", padding: "18px 0" }, children: a === "zh-CN" ? "尚无热力采样数据。" : "No heatmap data yet." })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs(
              "section",
              {
                "data-testid": "virality-collisions-section",
                style: { background: "#121a2e", border: "1px solid #1e2a45", borderRadius: 8, padding: 10 },
                children: [
                  /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 }, children: a === "zh-CN" ? `平台安全区碰撞明细 (${z}: ${B.length} 项)` : `Safe-Zone Collisions (${z}: ${B.length})` }),
                  B.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#6ee7b7" }, children: a === "zh-CN" ? "0 处安全区阻塞碰撞。" : "0 safe-zone collisions detected." }) : /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: B.map((k, g) => /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      "data-testid": `virality-collision-${k.clipId}`,
                      style: {
                        fontSize: 11.5,
                        padding: "6px 8px",
                        borderRadius: 6,
                        background: k.severity === "blocking" ? "rgba(239, 68, 68, 0.14)" : "rgba(245, 158, 11, 0.14)",
                        border: `1px solid ${k.severity === "blocking" ? "rgba(239, 68, 68, 0.4)" : "rgba(245, 158, 11, 0.4)"}`
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { children: [
                          /* @__PURE__ */ e.jsx("strong", { children: k.clipId }),
                          " · ",
                          k.zoneId,
                          " · ",
                          k.startSec,
                          "s–",
                          k.endSec,
                          "s ·",
                          " ",
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            k.overlapAreaPct,
                            "% (",
                            k.severity,
                            ")"
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { style: { color: "#cbd5e1", marginTop: 2 }, children: k.fixSuggestion })
                      ]
                    },
                    `${k.clipId}-${k.zoneId}-${g}`
                  )) })
                ]
              }
            ),
            O && /* @__PURE__ */ e.jsx("div", { "data-testid": "virality-status-msg", style: { fontSize: 12, color: "#7dd3fc" }, children: O })
          ]
        }
      )
    }
  );
}
const xt = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, Mt = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Bt(s, a) {
  const t = a && Object.hasOwn(Mt, a) ? Mt[a] : void 0;
  return s === void 0 || s > 100 || !t ? "报价未知" : `$${s}/${t}`;
}
const as = [void 0, "video", "image", "audio", "3d"], nt = { limit: 5, includePricing: !0 }, ss = Object.entries(sa).map(([s, a]) => `$${a.toFixed(2)}/s ${s}`).join(" · ");
function Ut({ endpointId: s }) {
  const a = gt(s);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: ss }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        na,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function ns(s, a) {
  const t = a.endpointId;
  if (s.enabledModelIds.includes(t))
    return {
      enabledModelIds: s.enabledModelIds.filter((d) => d !== t),
      customFalEndpoints: s.customFalEndpoints.filter((d) => d.modelId !== t)
    };
  const l = Ot.some((d) => d.modelId === t) || s.customFalEndpoints.some((d) => d.modelId === t), p = {
    modelId: t,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: ia(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...s.enabledModelIds, t],
    customFalEndpoints: l ? s.customFalEndpoints : [...s.customFalEndpoints, p]
  };
}
function is({ search: s, modelPool: a, updateModelPool: t }) {
  const [l, p] = n.useState(""), [d, o] = n.useState(nt), [y, E] = n.useState(() => ({
    result: lt(nt),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: v } = y, [_, z] = n.useState(!1);
  return n.useEffect(() => {
    let u = !0;
    const P = s ?? lt;
    return z(!0), Promise.resolve().then(() => P(d)).catch(() => lt(d)).then((S) => {
      u && (E((O) => {
        const Z = !!d.cursor && O.result.source === S.source, f = new Set(Z ? O.visitedCursors : []);
        d.cursor && f.add(d.cursor);
        const M = new Map(Z ? O.result.models.map((w) => [w.endpointId, w]) : []);
        for (const w of S.models.slice(0, d.limit ?? 10)) M.set(w.endpointId, w);
        const C = S.hasMore && S.nextCursor && !f.has(S.nextCursor) ? S.nextCursor : null;
        return {
          result: { ...S, models: [...M.values()], nextCursor: C, hasMore: C !== null },
          visitedCursors: f
        };
      }), z(!1));
    }), () => {
      u = !1;
    };
  }, [d, s]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (u) => {
      u.preventDefault(), o({ ...nt, q: l.trim(), modality: d.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: as.map((u) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${d.modality === u ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": d.modality === u,
          onClick: () => o({ ...nt, q: l.trim(), modality: u }),
          children: u ? xt[u] : "全部"
        },
        u ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: l,
          onChange: (u) => p(u.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: _ ? "正在搜索…" : v.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      v.models.map((u) => {
        const P = a.enabledModelIds.includes(u.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${u.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: u.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: u.endpointId, children: u.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: xt[u.modality] }),
            u.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: u.licenseType }),
            !gt(u.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Bt(u.unitPriceUsd, u.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Ut, { endpointId: u.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(ns(a, u)),
              children: P ? "移出" : "加入并启用"
            }
          )
        ] }) }, u.endpointId);
      }),
      !_ && v.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    v.hasMore && v.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: _,
        onClick: () => o({ ...d, cursor: v.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function os(s) {
  return s.ready ? "已就绪" : s.skillInstalled ? "仅 Skill 已装" : s.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function rs({ probe: s, copyText: a }) {
  const [t, l] = n.useState(0), [p, d] = n.useState(), [o, y] = n.useState();
  n.useEffect(() => {
    if (!s) return;
    let v = !0;
    return d(void 0), Promise.resolve().then(() => s()).then(
      (_) => {
        v && d(_.engines);
      },
      () => {
        v && d(null);
      }
    ), () => {
      v = !1;
    };
  }, [s, t]), n.useEffect(() => {
    if (!o) return;
    const v = setTimeout(() => y(void 0), 2e3);
    return () => clearTimeout(v);
  }, [o]);
  const E = async (v) => {
    let _ = !1;
    try {
      a ? _ = await a(v) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(v), _ = !0);
    } catch {
    }
    y({ copied: _ });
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
          onClick: () => l((v) => v + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !s && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    s && p === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    oa.map((v) => {
      const _ = s ? p?.find(({ engineId: z }) => z === v.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: v.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: v.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          s && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${_?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: _ ? os(_) : p === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void E(v.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, v.engineId);
    }),
    !p?.some(({ ready: v }) => v) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ra }),
    o && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${o.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: o.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const Rt = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], pt = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, ht = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", ls = 6e4, $t = /* @__PURE__ */ new Set([
  "fal",
  "runway",
  "flux",
  "kling"
]);
function ds(s, a) {
  if (s === "veo")
    return {
      text: "暂不支持 API 查余额",
      tone: "muted",
      hintZh: a?.lastBalance?.hintZh
    };
  if (s === "comfyui")
    return {
      text: "本地免费 ($0.00)",
      tone: "ok",
      hintZh: a?.lastBalance?.hintZh
    };
  const t = a?.lastBalance;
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
function cs(s) {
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
function Ws({
  open: s,
  locale: a,
  modelPoolConfig: t = la,
  budgetGuard: l = Dt,
  costLedger: p = [],
  cycleSpentUsd: d,
  currentRunSpentUsd: o = 0,
  initialVaultRecords: y,
  initialEncryptionAvailable: E = !1,
  onClose: v,
  onUpdateModelPool: _,
  onUpdateBudgetGuard: z,
  onListVaultSecrets: u,
  onSearchFalModels: P,
  onProbeExternalCodeVideoEngines: S,
  onCopyText: O,
  onUpsertVaultSecret: Z,
  onDeleteVaultSecret: f,
  onVerifyVaultSecret: M,
  onFetchVaultProviderBalance: C,
  onVaultRecordsChange: w,
  onOpenOrcaDiagnostics: V
}) {
  const [R, I] = n.useState("fal"), [B, L] = n.useState(y ?? []), [H, k] = n.useState(
    E
  ), [g, U] = n.useState(""), [J, re] = n.useState(!1), [ne, Y] = n.useState({}), [te, x] = n.useState(!1), [D, G] = n.useState(null), W = n.useRef(/* @__PURE__ */ new Set()), se = n.useRef(B);
  se.current = B;
  const Q = n.useRef({}), ve = n.useRef(
    /* @__PURE__ */ new Set()
  ), fe = n.useRef(!0), oe = n.useRef(w);
  oe.current = w;
  const $ = !!(u && Z), ee = $ && H;
  n.useEffect(() => (fe.current = !0, () => {
    fe.current = !1, ve.current.clear();
  }), []);
  const je = (m) => {
    const X = (Q.current[m] ?? 0) + 1;
    return Q.current[m] = X, X;
  }, be = (m, X) => {
    Y((ae) => {
      if (!!ae[m] === X) return ae;
      if (!X) {
        const le = { ...ae };
        return delete le[m], le;
      }
      return { ...ae, [m]: !0 };
    });
  }, [Ne, _e] = n.useState(!1), [j, ie] = n.useState(""), [de, Ce] = n.useState(""), [we, xe] = n.useState(
    "video"
  ), [ze, Me] = n.useState("0.28"), [T, K] = n.useState(
    null
  ), [me, ge] = n.useState(
    l.runCostCapUsd.toFixed(2)
  ), [ke, c] = n.useState(
    l.projectCostCapUsd.toFixed(2)
  ), [h, q] = n.useState(
    l.cycleCostCapUsd.toFixed(2)
  ), [pe, Ae] = n.useState(
    l.cyclePeriod
  ), [Ie, Le] = n.useState(null), [he, $e] = n.useState(
    t.allowAllProviderModels === !1
  ), ye = t.allowAllProviderModels !== !1;
  n.useEffect(() => {
    $e(!ye);
  }, [ye]), n.useEffect(() => {
    ge(l.runCostCapUsd.toFixed(2)), c(l.projectCostCapUsd.toFixed(2)), q(l.cycleCostCapUsd.toFixed(2)), Ae(l.cyclePeriod);
  }, [
    l.runCostCapUsd,
    l.projectCostCapUsd,
    l.cycleCostCapUsd,
    l.cyclePeriod
  ]), n.useEffect(() => {
    if (!s) {
      x(!1), W.current.clear(), ve.current.clear();
      for (const X of Rt)
        je(X.id);
      Y({});
      return;
    }
    if (!u) {
      x(!0);
      return;
    }
    let m = !0;
    return x(!1), u().then((X) => {
      m && (k(X.encryptionAvailable), L(X.records), oe.current?.(X.records));
    }).catch(() => {
    }).finally(() => {
      m && x(!0);
    }), () => {
      m = !1;
    };
  }, [s, u]);
  const Se = (m, X) => {
    L((ae) => {
      const le = ae.find((b) => b.providerId === m), Ee = X(le), r = Ee ? [...ae.filter((b) => b.providerId !== m), Ee] : ae.filter((b) => b.providerId !== m);
      return queueMicrotask(() => {
        oe.current?.(r);
      }), r;
    });
  }, N = B.find(
    (m) => m.providerId === R
  ), ce = N?.verifyStatus ?? "", De = N?.lastVerifiedAtIso ?? "";
  n.useEffect(() => {
    if (!s || !te || !C || !$t.has(R) || ve.current.has(R)) return;
    const m = se.current.find(
      (b) => b.providerId === R
    );
    if (!m || m.verifyStatus !== "ok") return;
    const X = m.lastBalance?.checkedAtIso ? Date.parse(m.lastBalance.checkedAtIso) : Number.NaN;
    if (!!m.lastBalance && Number.isFinite(X) && Date.now() - X <= ls) return;
    const le = `${R}:${m.lastVerifiedAtIso ?? ""}`;
    if (W.current.has(le)) return;
    W.current.add(le);
    const Ee = R, r = je(Ee);
    be(Ee, !0), Promise.resolve().then(() => C(Ee)).then((b) => {
      if (!fe.current || Q.current[Ee] !== r)
        return;
      const F = b.lastBalance ?? b.balance;
      Se(Ee, (ue) => b.record ? b.record : ue ? { ...ue, lastBalance: F } : null);
    }).catch(() => {
    }).finally(() => {
      fe.current && Q.current[Ee] === r && be(Ee, !1);
    });
  }, [
    s,
    te,
    R,
    ce,
    De,
    C
  ]);
  const Fe = n.useMemo(
    () => da(
      t.customFalEndpoints,
      Ot
    ),
    [t.customFalEndpoints]
  ), Ge = n.useMemo(
    () => ca(p),
    [p]
  ), qe = Math.max(d ?? 0, Ge), Ze = n.useMemo(
    () => ua({
      budgetGuard: l,
      runSpentUsd: o,
      projectSpentUsd: Ge,
      cycleSpentUsd: qe
    }),
    [l, o, Ge, qe]
  );
  if (!s) return null;
  const Oe = B.find((m) => m.providerId === R) ?? null, Ye = async () => {
    if (!u) return;
    const m = await u();
    k(m.encryptionAvailable), L(m.records), oe.current?.(m.records);
  }, Xe = async (m = R) => {
    if (!C || ve.current.has(m)) return;
    ve.current.add(m);
    const X = se.current.find(
      (le) => le.providerId === m
    );
    X && W.current.add(
      `${m}:${X.lastVerifiedAtIso ?? ""}`
    );
    const ae = je(m);
    be(m, !0);
    try {
      const le = await C(m);
      if (!fe.current || Q.current[m] !== ae)
        return;
      const Ee = le.lastBalance ?? le.balance;
      Se(m, (r) => le.record ? le.record : r ? { ...r, lastBalance: Ee } : null);
    } catch {
    } finally {
      ve.current.delete(m), fe.current && Q.current[m] === ae && be(m, !1);
    }
  }, Qe = async () => {
    if (!ee || !Z) return;
    const m = g.trim();
    if (!m) {
      G("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    re(!0), G(null);
    try {
      const X = await Z({
        providerId: R,
        rawApiKey: m
      });
      U(""), G(X.messageZh), X.ok && X.record ? Se(X.record.providerId, () => X.record) : await Ye();
    } finally {
      re(!1);
    }
  }, Je = async () => {
    if (!M) {
      G("当前预览环境未连接连通性测试通道。");
      return;
    }
    re(!0), G(null);
    try {
      const m = await M(R);
      G(m.messageZh);
      const X = m.record?.lastBalance ?? m.lastBalance;
      if (m.record) {
        const ae = X ? { ...m.record, lastBalance: X } : m.record;
        Se(ae.providerId, () => ae);
      } else
        await Ye();
      m.ok && !X && C && $t.has(R) && await Xe(R);
    } finally {
      re(!1);
    }
  }, et = async () => {
    if (f) {
      re(!0), G(null);
      try {
        await f(R), Se(R, () => null), U(""), G(`已清除 ${R} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        re(!1);
      }
    }
  }, Be = (m) => {
    const ae = t.enabledModelIds.includes(m) ? t.enabledModelIds.filter((le) => le !== m) : [...t.enabledModelIds, m];
    _({ enabledModelIds: ae });
  }, Te = () => {
    K(null);
    const m = j.trim().toLowerCase();
    if (!ma(m)) {
      K(
        `端点 ID 格式需为 ${ht}。`
      );
      return;
    }
    const X = Number(ze);
    if (!Number.isFinite(X) || X < 0 || X > 100) {
      K("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const ae = pa.parse({
      modelId: m,
      displayName: de.trim() || `自定义 · ${m}`,
      modality: we,
      isCustomEndpoint: !0,
      supportsImageToVideo: we === "video",
      estimatedUnitCostUsd: X,
      typicalLatencySec: we === "video" ? 30 : 6,
      strengthTags: we === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), le = [
      ...t.customFalEndpoints.filter(
        (r) => r.modelId !== ae.modelId
      ),
      ae
    ], Ee = t.enabledModelIds.includes(ae.modelId) ? t.enabledModelIds : [...t.enabledModelIds, ae.modelId];
    _({
      customFalEndpoints: le,
      enabledModelIds: Ee
    }), ie(""), Ce(""), _e(!1);
  }, Re = (m) => {
    _(m === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : m === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ke = () => {
    const m = Number(me), X = Number(ke), ae = Number(h), le = ha.safeParse({
      ...l,
      runCostCapUsd: m,
      projectCostCapUsd: X,
      cycleCostCapUsd: ae,
      cyclePeriod: pe,
      autoFallbackToAskOnCap: !0
    });
    if (!le.success) {
      Le({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    z(le.data), Le({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${le.data.runCostCapUsd.toFixed(2)} / 工程 $${le.data.projectCostCapUsd.toFixed(2)} / ${pt[le.data.cyclePeriod]} $${le.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, We = t.defaultDispatchMode === "single" ? "single" : t.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Ue = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Ze.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Ze.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${pt[Ze.cyclePeriod]}）`,
      usage: Ze.cycle
    }
  ];
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": a === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings",
      "data-testid": "model-gateway-settings-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: a === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings" }),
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
                      className: `ovs-vault-hw-badge ${ee ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: $ ? H ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                $ && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Rt.map((m) => {
                    const X = B.find((ae) => ae.providerId === m.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": R === m.id,
                        "data-testid": `vault-provider-tab-${m.id}`,
                        className: `ovs-provider-tab ${R === m.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          I(m.id), U(""), G(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: m.labelZh }),
                          X && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      m.id
                    );
                  }) }),
                  (() => {
                    const m = ds(
                      R,
                      Oe
                    ), X = !!ne[R], ae = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${m.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: m.hintZh,
                          children: X ? "查询余额中…" : m.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !C || J || X,
                          onClick: () => void Xe(),
                          children: "刷新余额"
                        }
                      )
                    ] });
                    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      Oe ? /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-vault-stored-row",
                          "data-testid": `vault-stored-record-${Oe.providerId}`,
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                              /* @__PURE__ */ e.jsx(
                                "code",
                                {
                                  className: "ovs-masked-key-preview",
                                  "data-testid": "vault-masked-preview",
                                  children: Oe.maskedPreview
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: Oe.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-status-cluster", children: [
                              (() => {
                                const le = cs(
                                  Oe.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${le.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: le.text
                                  }
                                );
                              })(),
                              ae
                            ] })
                          ]
                        }
                      ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-row ovs-vault-empty-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "ovs-vault-empty-hint", children: [
                          "当前未配置 ",
                          R,
                          " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                        ] }),
                        ae
                      ] }),
                      Oe?.lastBalance?.status === "permission_required" && m.hintZh && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-vault-balance-hint",
                          "data-testid": "vault-balance-hint",
                          children: m.hintZh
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
                        placeholder: R === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${R} API Key（硬件加密，永不写入工程文件）`,
                        value: g,
                        disabled: !ee || J,
                        onChange: (m) => U(m.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !ee || J,
                        onClick: () => void Qe(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !M || J,
                        onClick: () => void Je(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !f || J || !Oe,
                        onClick: () => void et(),
                        children: "清除"
                      }
                    )
                  ] }),
                  D && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: D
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
                          "aria-pressed": ye,
                          className: `ovs-mode-pill ${ye ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => _({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !ye,
                          className: `ovs-mode-pill ${ye ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => _({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                ye && /* @__PURE__ */ e.jsx(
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
                        onChange: (m) => _({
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
                          className: `ovs-mode-pill ${We === m.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Re(m.id),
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
                    open: he,
                    onToggle: (m) => $e(m.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        Fe.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Fe.map((m) => {
                        const X = gt(m.modelId), ae = t.enabledModelIds.includes(
                          m.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${ae ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${m.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: ae,
                                  onChange: () => Be(m.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: m.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    xt[m.modality],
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
                                  !X && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Bt(
                                      m.unitPriceUsd ?? m.estimatedUnitCostUsd ?? void 0,
                                      m.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    m.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Ut, { endpointId: m.modelId })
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
                      "aria-label": `添加自定义模型：${ht}`,
                      onClick: () => {
                        _e((m) => !m), K(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ye ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
                ] }),
                Ne && /* @__PURE__ */ e.jsxs(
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
                          placeholder: ht,
                          value: j,
                          onChange: (m) => ie(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: de,
                          onChange: (m) => Ce(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: we,
                          onChange: (m) => xe(m.target.value),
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
                          value: ze,
                          onChange: (m) => Me(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Te,
                          children: "确认添加"
                        }
                      ),
                      T && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: T })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            is,
            {
              search: P,
              modelPool: t,
              updateModelPool: _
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
                          className: `ovs-mode-pill ${pe === m ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ae(m),
                          children: pt[m]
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
                        value: me,
                        onChange: (m) => ge(m.target.value)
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
                        value: ke,
                        onChange: (m) => c(m.target.value)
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
                        value: h,
                        onChange: (m) => q(m.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Ke,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Ie && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Ie.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Ie.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Ue.map(({ key: m, labelZh: X, usage: ae }) => {
                  const le = Math.min(100, Math.round(ae.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${m}`,
                      "data-tone": ae.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: X }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            ae.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            ae.capUsd.toFixed(2),
                            " · 剩余 $",
                            ae.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${ae.tone}`,
                            style: { width: `${le}%` }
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
          /* @__PURE__ */ e.jsx(rs, { probe: S, copyText: O }),
          V && /* @__PURE__ */ e.jsxs(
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
                    onClick: V,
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
function Gs({
  open: s,
  locale: a,
  discoveredBots: t,
  defaultResponderBotId: l,
  probeDurationMs: p,
  refreshing: d = !1,
  statusMessage: o = null,
  statusTone: y = "info",
  handoffPromptText: E = null,
  autoExpandPrompt: v = !1,
  hostOffline: _ = !1,
  mcpInstallFailedBotIds: z,
  onClose: u,
  onRefresh: P,
  onAuthorizeBot: S,
  onEnsureBotVideoStudioMcp: O,
  onSetDefaultLead: Z,
  onProposeNewBot: f,
  onCopyPrompt: M,
  onOpenRoleSoulEditor: C
}) {
  const [w, V] = n.useState(!1), [R, I] = n.useState(!1), [B, L] = n.useState(v), [H, k] = n.useState(v);
  v && !H ? (k(!0), L(!0)) : !v && H && k(!1);
  const [g, U] = n.useState("idle"), [J, re] = n.useState("VideoDirectorBot"), [ne, Y] = n.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  ), te = n.useRef(/* @__PURE__ */ new Set()), [x, D] = n.useState(
    () => /* @__PURE__ */ new Set()
  ), [G, W] = n.useState(null);
  n.useEffect(() => {
    W(null);
  }, [o, s]);
  const se = z instanceof Set ? z : new Set(z ?? []), Q = (j) => {
    if (te.current.has(j.botId))
      return;
    const ie = j.isRemoteHost && j.server?.serverTargetKind === "server" && j.server.on ? j.server.on : "local";
    if (!O) {
      S(j.botId, "bind", !0);
      return;
    }
    W(null), te.current.add(j.botId), D(new Set(te.current)), Promise.resolve(O(j.botId, ie)).catch((de) => {
      W(
        de instanceof Error && de.message ? de.message : "重装 MCP 失败"
      );
    }).finally(() => {
      te.current.delete(j.botId), D(new Set(te.current));
    });
  };
  if (n.useEffect(() => {
    U("idle");
  }, [E]), !s) return null;
  const ve = Array.isArray(t) ? t : [], fe = ve.filter((j) => j.origin === "orca_real_bot"), oe = fe.filter(
    (j) => j.linkState === "linked_ready" || j.linkState === "needs_mcp_setup"
  ), $ = fe.filter(
    (j) => j.linkState === "capable_unbound"
  ), ee = fe.filter(
    (j) => j.linkState === "unrelated_hidden"
  ), je = ve.filter(
    (j) => j.origin === "builtin_local_perspective"
  ), be = (j) => {
    j.preventDefault();
    const ie = J.trim(), de = ne.trim();
    !ie || !de || (U("idle"), f(ie, de));
  }, Ne = async () => {
    if (!E || !M) return;
    let j = !1;
    try {
      j = !!await M(E);
    } catch {
      j = !1;
    }
    j ? U("copied") : (U("failed"), L(!0));
  }, _e = (j) => {
    const ie = j.hostLabel ?? (j.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${j.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${j.botId}`,
        children: ie
      }
    );
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": a === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: a === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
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
                onClick: P,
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
                onClick: u,
                children: "×"
              }
            )
          ] })
        ] }),
        (G ?? o) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${G ? "error" : y}`,
            role: (G ? "error" : y) === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": G ? "error" : y,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: G ?? o }),
              E && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": B,
                    onClick: () => L((j) => !j),
                    children: B ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                B && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: E
                    }
                  ),
                  M && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: g === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": g,
                      onClick: () => {
                        Ne();
                      },
                      children: g === "copied" ? "已重新复制 ✓" : g === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: oe.length })
                ] }),
                oe.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: je.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: oe.map((j) => {
                  const ie = j.botId === l, de = se.has(j.botId), Ce = _ || j.linkState === "needs_mcp_setup" || de, we = x.has(j.botId), xe = j.linkState === "linked_ready" && !j.paused && !Ce;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${j.botId}`,
                      "data-link-state": j.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${xe ? "dot-ok" : j.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
                              _e(j),
                              ie && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              j.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              !Ce && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-signal-tag",
                                  "data-testid": `manage-bot-mcp-ready-${j.botId}`,
                                  children: "视频工具 MCP 已自动就绪"
                                }
                              ),
                              Ce && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-state-badge ovs-state-error",
                                  "data-testid": `manage-bot-mcp-failed-${j.botId}`,
                                  children: _ ? "主机离线 · MCP 待重装" : "MCP 安装未就绪"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: j.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          j.linkState === "linked_ready" && !ie && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${j.botId}`,
                              onClick: () => Z(j.botId),
                              children: "设为默认"
                            }
                          ),
                          Ce && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-reinstall-mcp-${j.botId}`,
                              disabled: we,
                              onClick: () => Q(j),
                              children: we ? "重装中…" : "重装 MCP"
                            }
                          ),
                          C && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${j.botId}`,
                              onClick: () => C(j.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${j.botId}`,
                              onClick: () => S(j.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    j.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: $.length })
                ] }),
                $.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: $.map((j) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${j.botId}`,
                    "data-link-state": j.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
                            _e(j),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: j.signals.hasVideoStudioMcp ? "视频工具已就绪" : j.signals.installedOvsSkills.length > 0 ? `含 ${j.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: j.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${j.botId}`,
                          onClick: () => S(
                            j.botId,
                            "bind",
                            !0
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  j.botId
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
                    "aria-expanded": w,
                    onClick: () => V((j) => !j),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        ee.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: w ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                w && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: ee.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : ee.map((j) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${j.botId}`,
                        "data-link-state": j.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
                                _e(j),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: j.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${j.botId}`,
                              onClick: () => S(j.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      j.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: R ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: be,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: J,
                    onChange: (j) => re(j.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: ne,
                    onChange: (j) => Y(j.target.value)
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
                    onClick: () => I(!1),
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
              onClick: () => I(!0),
              children: "新建专属 Bot（复制指令并打开 Orca）"
            }
          ),
          C && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-headless-client-team-btn",
              onClick: () => C(void 0, "create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }) })
      ] })
    }
  );
}
const us = Object.freeze([]), Tt = Object.freeze({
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
function ms(s) {
  return s.hasVideoStudioMcp || s.installedOvsSkills.length > 0 || !!s.soulCapabilityTag || s.linkState === "linked_ready" || s.linkState === "capable_unbound" || s.linkState === "needs_mcp_setup";
}
function ps(s) {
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
function He(s, a, t) {
  if (a.length === 0) return "";
  if (t && a.includes(t))
    return t;
  const l = new Set(a), p = s.filter((d) => l.has(d.botId));
  return p.find((d) => d.hasVideoStudioMcp)?.botId ?? p[0]?.botId ?? a[0] ?? "";
}
function it(s) {
  return s.filter((a) => !a.isRemoteHost && ms(a)).map((a) => a.botId);
}
function qs({
  open: s,
  initialTab: a = "import-group",
  locale: t,
  provisioningMode: l,
  existingGroups: p,
  discoveredBots: d = us,
  loadingGroups: o = !1,
  busy: y = !1,
  provisioningResult: E = null,
  statusMessage: v = null,
  statusTone: _ = "info",
  errorMessage: z = null,
  autoExpandPrompt: u = !1,
  onClose: P,
  onRefreshGroups: S,
  onImportGroup: O,
  onProvisionTemplate: Z,
  onRefreshTemplateStatus: f,
  onCopyGuidedSetup: M
}) {
  const C = n.useMemo(
    () => p.filter((r) => r.groupKind !== "custom_bots"),
    [p]
  ), w = n.useMemo(() => {
    const r = /* @__PURE__ */ new Map();
    for (const b of d)
      b.origin === "orca_real_bot" && !r.has(b.botId) && r.set(b.botId, ps(b));
    for (const b of p)
      for (const F of b.members)
        r.has(F.botId) || r.set(F.botId, F);
    return Array.from(r.values());
  }, [d, p]), V = C.length > 0, R = C.find((r) => r.isVideoStudioCapable !== !1) ?? C[0] ?? null, [I, B] = n.useState(a), [L, H] = n.useState(
    () => V ? "orca-group" : "custom-bots"
  ), [k, g] = n.useState(!1), [U, J] = n.useState("all"), [re, ne] = n.useState(
    () => R?.groupId ?? ""
  ), [Y, te] = n.useState(
    () => V && R ? R.members.map((r) => r.botId) : it(w)
  ), [x, D] = n.useState(() => {
    const r = V && R ? R.members.map((F) => F.botId) : it(w), b = V && R ? R.members : w;
    return He(b, r, "");
  }), [G, W] = n.useState(!1), [se, Q] = n.useState(""), [ve, fe] = n.useState("ai-ad-4bot-crew"), oe = n.useMemo(
    () => tt.find(
      (r) => r.templateId === ve
    ) ?? tt[0],
    [ve]
  ), [$, ee] = n.useState(
    oe.defaultGroupName
  ), [je, be] = n.useState(""), [Ne, _e] = n.useState(
    () => oe.members.map((r) => r.roleKey)
  ), [j, ie] = n.useState(
    () => Object.fromEntries(
      oe.members.map((r) => [r.roleKey, r.defaultName])
    )
  ), [de, Ce] = n.useState(
    () => oe.members.find((r) => r.isDefaultLead)?.roleKey ?? oe.members[0].roleKey
  ), [we, xe] = n.useState(!1), [ze, Me] = n.useState(u), [T, K] = n.useState(u);
  u && !T ? (K(!0), Me(!0)) : !u && T && K(!1);
  const [me, ge] = n.useState(
    "idle"
  );
  n.useEffect(() => {
    s && (B(a), g(!1));
  }, [s, a]);
  const ke = n.useMemo(() => {
    const r = C.map((F) => `${F.groupId}:${F.members.map((ue) => ue.botId).join(",")}`).join("|"), b = w.map((F) => F.botId).join(",");
    return `${r}::${b}`;
  }, [C, w]);
  n.useEffect(() => {
    if (!k) {
      const r = C.length > 0 ? "orca-group" : "custom-bots";
      if (H(r), r === "orca-group") {
        const b = C.find((F) => F.groupId === re) ?? C.find((F) => F.isVideoStudioCapable !== !1) ?? C[0];
        if (b) {
          ne(b.groupId);
          const F = b.members.map((ue) => ue.botId);
          te(F), D(
            (ue) => He(b.members, F, ue)
          );
        }
      } else {
        const b = it(w);
        te(b), D(
          (F) => He(w, b, F)
        );
      }
    }
  }, [ke, k]);
  const c = (r) => {
    const b = tt.find(
      (F) => F.templateId === r
    );
    b && (fe(b.templateId), ee(b.defaultGroupName), _e(b.members.map((F) => F.roleKey)), ie(
      Object.fromEntries(b.members.map((F) => [F.roleKey, F.defaultName]))
    ), Ce(
      b.members.find((F) => F.isDefaultLead)?.roleKey ?? b.members[0].roleKey
    ), ge("idle"));
  }, h = (r) => {
    _e((b) => {
      if (b.includes(r)) {
        if (b.length <= 1) return b;
        const F = b.filter((ue) => ue !== r);
        return de === r && F[0] && Ce(F[0]), F;
      }
      return [...b, r];
    });
  };
  if (!s) return null;
  const q = C.filter(
    (r) => r.isVideoStudioCapable !== !1
  ), pe = C.filter(
    (r) => r.isVideoStudioCapable === !1
  ), Ae = se.trim().toLowerCase(), Ie = Ae ? pe.map((r) => ({
    ...r,
    members: r.members.filter(
      (b) => b.displayName.toLowerCase().includes(Ae) || b.specialtySummary.toLowerCase().includes(Ae)
    )
  })).filter(
    (r) => r.name.toLowerCase().includes(Ae) || r.members.length > 0
  ) : pe, Le = q.length > 0 ? G ? [...q, ...Ie] : q : G ? Ie : [], he = Le.find((r) => r.groupId === re) ?? Le[0] ?? null, $e = (r) => {
    if (g(!0), H(r), r === "custom-bots") {
      const b = it(w);
      te(b), D(He(w, b, ""));
    } else if (he) {
      const b = he.members.map((F) => F.botId);
      te(b), D(He(he.members, b, ""));
    }
  }, ye = (r) => {
    ne(r.groupId);
    const b = r.members.map((F) => F.botId);
    te(b), D(He(r.members, b, ""));
  }, Se = L === "orca-group" ? he?.members ?? [] : w, N = L === "custom-bots" && U === "local" ? w.filter((r) => !r.isRemoteHost) : Se, ce = new Set(Y), De = Se.filter(
    (r) => ce.has(r.botId)
  ), Fe = De.length, Ge = Se.length, qe = Se.some((r) => !r.isRemoteHost), Ze = Se.some((r) => r.isRemoteHost === !0), Oe = qe && Ze, Ye = (r) => {
    te((b) => {
      const F = b.includes(r), ue = F ? b.filter((i) => i !== r) : [...b, r];
      return F && x === r ? D(He(Se, ue, "")) : !F && !x && D(r), ue;
    });
  }, Xe = (r) => {
    te((b) => b.includes(r) ? b : [...b, r]), D(r);
  }, Qe = () => {
    const r = N.map((b) => b.botId);
    te((b) => {
      const F = Array.from(/* @__PURE__ */ new Set([...b, ...r]));
      return D(
        (ue) => He(Se, F, ue)
      ), F;
    });
  }, Je = () => {
    te([]), D("");
  }, et = () => {
    const r = Se.filter((b) => !b.isRemoteHost).map((b) => b.botId);
    te(r), D(
      (b) => He(Se, r, b)
    );
  }, Be = () => {
    if (Fe === 0) return;
    const r = De.map((F) => F.botId), b = x && r.includes(x) ? x : r[0] ?? null;
    if (L === "orca-group" && he) {
      O({
        groupId: he.groupId,
        groupName: he.name,
        memberBotIds: r,
        defaultResponderBotId: b
      });
      return;
    }
    O({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: r,
      defaultResponderBotId: b
    });
  }, Te = () => {
    const r = {};
    for (const F of Ne) {
      const ue = (j[F] ?? "").trim();
      ue && (r[F] = ue);
    }
    const b = je.trim();
    ge("idle"), Z({
      templateId: oe.templateId,
      groupName: $.trim() || oe.defaultGroupName,
      selectedRoleKeys: [...Ne],
      memberNameOverrides: r,
      defaultLeadRoleKey: de,
      ...b ? { worktreeSelector: b } : {}
    });
  }, Re = () => {
    const r = oe.members.filter((b) => Ne.includes(b.roleKey)).map((b) => ({
      roleKey: b.roleKey,
      requestedName: (j[b.roleKey] ?? b.defaultName).trim(),
      isDefaultLead: b.roleKey === de
    }));
    f({
      templateId: oe.templateId,
      groupName: $.trim() || oe.defaultGroupName,
      memberRequests: r
    });
  }, Ke = E?.botPromptText ?? E?.guidedGroupSetupPayload?.starterPromptZh ?? null, We = async () => {
    if (!Ke || !M) return;
    let r = !1;
    try {
      r = !!await M(Ke);
    } catch {
      r = !1;
    }
    r ? ge("copied") : (ge("failed"), Me(!0));
  }, Ue = E?.memberStatuses ?? [], m = Ue.filter(
    (r) => r.state === "ready_linked" || r.state === "created_missing_mcp"
  ).length, X = Ue.length, ae = C.length === 0 && w.length === 0, le = y ? "正在接入本工程…" : L === "orca-group" && he ? `导入「${he.name}」（${Fe} 位成员）` : `接入已选 ${Fe} 位 Bot`, Ee = (r) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: r }),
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
                onClick: Qe,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: Je,
                children: "清空"
              }
            ),
            Oe && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: et,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Fe,
            " / ",
            Ge,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: N.map((b) => {
          const F = ce.has(b.botId), ue = F && b.botId === x, i = b.hostLabel ?? (b.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${F ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${b.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${b.botId}`,
                      "aria-label": `选择 ${b.displayName}`,
                      checked: F,
                      onChange: () => Ye(b.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${b.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: b.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${b.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${b.botId}`,
                          children: i
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${b.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: b.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: b.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ue ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${b.botId}`,
                    "aria-pressed": ue,
                    onClick: () => Xe(b.botId),
                    children: ue ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            b.botId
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
      "data-provisioning-mode": l,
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
              onClick: P,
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
              "aria-selected": I === "import-group",
              className: `ovs-wizard-tab-btn ${I === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": I === "create-template",
              className: `ovs-wizard-tab-btn ${I === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => B("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        v && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${_}`,
            role: _ === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": _,
            children: v
          }
        ),
        z && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: z
          }
        ),
        I === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${L === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": L === "orca-group",
                          onClick: () => $e("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${L === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": L === "custom-bots",
                          onClick: () => $e("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  L === "orca-group" && pe.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    G && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: se,
                        onChange: (r) => Q(r.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": G,
                        onClick: () => W((r) => !r),
                        children: G ? "收起其他项目群组" : `展开其他项目群组 (${pe.length})`
                      }
                    )
                  ] }),
                  L === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${U === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": U === "local",
                            onClick: () => J("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${U === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": U === "all",
                            onClick: () => J("all"),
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
                      disabled: o,
                      onClick: S,
                      children: o ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              ae ? /* @__PURE__ */ e.jsxs(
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
              ) : L === "orca-group" ? Le.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      w.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => $e("custom-bots"),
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
                    children: Le.map((r) => {
                      const b = he?.groupId === r.groupId, F = r.hostLabel ?? (r.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${b ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${r.groupId}`,
                          "aria-pressed": b,
                          onClick: () => ye(r),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: r.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${r.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${r.groupId}`,
                                    children: F
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  r.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: r.members.map((ue) => ue.displayName).join(" · ") })
                          ]
                        },
                        r.groupId
                      );
                    })
                  }
                ),
                he && Ee(`成员勾选：${he.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: y || !he || Fe === 0,
                    onClick: Be,
                    children: le
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                Ee("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: y || Fe === 0,
                    onClick: Be,
                    children: le
                  }
                ) })
              ] })
            ]
          }
        ),
        I === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: tt.map((r) => {
                    const b = r.templateId === oe.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${b ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${r.templateId}`,
                        "aria-pressed": b,
                        onClick: () => c(r.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: r.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              r.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: r.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: r.members.map((F) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: F.isDefaultLead ? `★ ${F.defaultName}` : F.defaultName }, F.roleKey)) })
                        ]
                      },
                      r.templateId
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
                  "aria-expanded": we,
                  onClick: () => xe((r) => !r),
                  children: we ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              we && /* @__PURE__ */ e.jsxs(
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
                            value: $,
                            onChange: (r) => ee(r.target.value),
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
                            value: je,
                            onChange: (r) => be(r.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: oe.members.map((r) => {
                      const b = Ne.includes(r.roleKey), F = r.roleKey === de;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${b ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${r.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${r.roleKey}`,
                                checked: b,
                                onChange: () => h(r.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${r.roleKey}`,
                                    disabled: !b,
                                    value: j[r.roleKey] ?? r.defaultName,
                                    onChange: (ue) => ie((i) => ({
                                      ...i,
                                      [r.roleKey]: ue.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !b,
                                    className: `ovs-crown-btn ${F ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${r.roleKey}`,
                                    onClick: () => Ce(r.roleKey),
                                    children: F ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: r.purposeOneLine })
                            ] })
                          ] })
                        },
                        r.roleKey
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
                    disabled: y || Ne.length === 0,
                    onClick: Te,
                    children: y ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: y,
                    onClick: Re,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              Ue.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            m,
                            " / ",
                            X
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Ue.map((r) => {
                      const b = Tt[r.state] ?? Tt.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${r.roleKey}`,
                          "data-approval-state": r.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: r.isDefaultLead ? `★ ${r.displayName}` : r.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${b.cls}`, children: b.label })
                          ]
                        },
                        r.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Ke && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": ze,
                    onClick: () => Me((r) => !r),
                    children: ze ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                ze && /* @__PURE__ */ e.jsxs(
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
                          children: Ke
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: me === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": me,
                          onClick: () => {
                            We();
                          },
                          children: me === "copied" ? "已重新复制 ✓" : me === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Ys({
  open: s,
  locale: a,
  initialTab: t = "soul",
  bots: l,
  activeBotId: p = null,
  environmentId: d = "local",
  initialSoulState: o = null,
  onClose: y,
  onReadLocalBotSoul: E,
  onSaveLocalBotSoul: v,
  onMutateBotTools: _,
  onCreateClientHostedTeam: z
}) {
  const [u, P] = n.useState(t), [S, O] = n.useState(
    p ?? l[0]?.botId ?? ""
  ), [Z, f] = n.useState(
    o
  ), [M, C] = n.useState(
    o?.editableBody ?? ""
  ), [w, V] = n.useState(
    o?.installedSkills ?? []
  ), [R, I] = n.useState(
    o?.hasVideoStudioMcp ?? !1
  ), [B, L] = n.useState(!1), [H, k] = n.useState(null), [g, U] = n.useState(null), [J, re] = n.useState("OVS 创作团队"), [ne, Y] = n.useState("ovs-creative-team"), [te, x] = n.useState("video-director"), [D, G] = n.useState("分镜导演"), [W, se] = n.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (n.useEffect(() => {
    P(t);
  }, [t]), n.useEffect(() => {
    p && O(p);
  }, [p]), n.useEffect(() => {
    if (!(!s || u !== "soul" || !S || !E)) {
      if (o && o.botId === S) {
        f(o), C(o.editableBody), V(o.installedSkills), I(o.hasVideoStudioMcp);
        return;
      }
      L(!0), U(null), E({ botId: S, environmentId: d }).then(($) => {
        f($), C($.editableBody), V($.installedSkills), I($.hasVideoStudioMcp), !$.ok && $.error && U($.error);
      }).catch(($) => {
        U($ instanceof Error ? $.message : String($));
      }).finally(() => L(!1));
    }
  }, [s, u, S, d, E, o]), !s) return null;
  const Q = at(M), ve = async ($) => {
    if ($.preventDefault(), U(null), k(null), Q) {
      U(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (st(M) || Nt(M)) {
      U(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!Z || !v)) {
      L(!0);
      try {
        const ee = await v({
          botId: Z.botId,
          editableBody: M,
          expectedRedLinesSha256: Z.redLinesSha256,
          enabledSkills: w
        });
        ee.ok ? k(ee.messageZh) : U(ee.messageZh);
      } catch (ee) {
        U(ee instanceof Error ? ee.message : String(ee));
      } finally {
        L(!1);
      }
    }
  }, fe = async () => {
    if (!(!S || !_)) {
      L(!0), U(null), k(null);
      try {
        const ee = await _({
          environmentId: d,
          botId: S,
          action: R ? "rm" : "add",
          toolName: "video-studio"
        });
        ee.ok ? (I(ee.hasVideoStudioMcp), k(ee.messageZh)) : U(ee.messageZh);
      } catch ($) {
        U($ instanceof Error ? $.message : String($));
      } finally {
        L(!1);
      }
    }
  }, oe = async ($) => {
    if ($.preventDefault(), U(null), k(null), at(J) || at(D) || at(W)) {
      U("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (st(J) || st(D) || st(W) || Nt(W)) {
      U("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (z) {
      L(!0);
      try {
        const ee = await z({
          teamId: ne.trim(),
          teamName: J.trim(),
          environmentId: d,
          roles: [
            {
              roleSlug: te.trim(),
              displayName: D.trim(),
              purpose: W.trim(),
              skills: jt.map((je) => je.skillId)
            }
          ]
        });
        ee.ok ? k(ee.messageZh) : U(ee.error ?? ee.messageZh);
      } catch (ee) {
        U(ee instanceof Error ? ee.message : String(ee));
      } finally {
        L(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": a === "zh-CN" ? "成员角色 SOUL 与技能管理" : "Role SOUL & Team Hosting",
      "data-testid": "team-role-soul-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: a === "zh-CN" ? "成员角色 SOUL、技能与托管团队" : "Role SOUL, Skills & Team Hosting" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接管理本地成员 SOUL.md、视频技能挂载与客户端托管团队目录（无需切回 Orca 窗口）" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-role-soul-modal-btn",
              "aria-label": "关闭",
              onClick: y,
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
              "aria-selected": u === "soul",
              className: `ovs-import-mode-btn ${u === "soul" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-soul",
              onClick: () => P("soul"),
              children: "编辑成员 SOUL 与工具"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": u === "create_team",
              className: `ovs-import-mode-btn ${u === "create_team" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-create-team",
              onClick: () => P("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        H && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: H }),
        g && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: g }),
        u === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: ($) => void ve($), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: S,
                onChange: ($) => O($.target.value),
                children: l.map(($) => /* @__PURE__ */ e.jsxs("option", { value: $.botId, children: [
                  $.displayName,
                  " (",
                  $.botId,
                  ")"
                ] }, $.botId))
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-mcp-row", children: [
            /* @__PURE__ */ e.jsxs("span", { children: [
              "视频工具（video-studio MCP）：",
              R ? "已挂载" : "未挂载"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "soul-toggle-mcp-btn",
                disabled: B || !_,
                onClick: () => void fe(),
                children: R ? "移除 video-studio 工具" : "一键挂载 video-studio 工具"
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
                value: M,
                onChange: ($) => C($.target.value)
              }
            )
          ] }),
          Q && /* @__PURE__ */ e.jsx(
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
              /* @__PURE__ */ e.jsx("code", { children: Z?.redLinesSha256.slice(0, 12) || "—" })
            ] }),
            /* @__PURE__ */ e.jsx("pre", { className: "ovs-guided-prompt-pre", children: Z?.lockedRedLines || "（当前 SOUL.md 未声明 ## Red Lines 区块）" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-skills-grid", "data-testid": "soul-skills-toggles", children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Video Studio 技能开关" }),
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: jt.map(($) => {
              const ee = w.includes($.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: ee,
                    onChange: (je) => {
                      V(
                        (be) => je.target.checked ? [.../* @__PURE__ */ new Set([...be, $.skillId])] : be.filter((Ne) => Ne !== $.skillId)
                      );
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: $.name })
              ] }, $.skillId);
            }) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "soul-save-btn",
              disabled: B || Q || !Z?.ok,
              children: B ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: ($) => void oe($), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: J,
                onChange: ($) => re($.target.value)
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
                onChange: ($) => Y($.target.value)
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
                value: te,
                onChange: ($) => x($.target.value)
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
                value: D,
                onChange: ($) => G($.target.value)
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
                value: W,
                onChange: ($) => se($.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: B || !z,
              children: B ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function hs(s) {
  return ba[s === "director-bot" || s === "visual-grade-bot" || s === "audio-beat-bot" || s === "edit-export-bot" ? s : "director-bot"];
}
function Xs({
  open: s,
  locale: a,
  pendingPatches: t,
  pendingNeedsMeCards: l,
  activeExecutionPlan: p,
  conflictSessions: d,
  autoApprovePolicy: o,
  conflictAuditLog: y,
  rolledBackAuditIds: E,
  activeComparePatchId: v,
  activeCompareCandidateId: _,
  pendingNeedsMeDecisionIds: z,
  onClose: u,
  onAcceptPatch: P,
  onRejectPatch: S,
  onToggleComparePatch: O,
  onSelectNeedsMeOption: Z,
  onFreeformNeedsMeReply: f,
  onToggleSplitCompareCandidate: M,
  onToggleAutoApprovePolicy: C,
  onRollbackConflictAudit: w
}) {
  if (!s) return null;
  const V = new Set(E), R = [...y].reverse().find((I) => !V.has(I.auditId));
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover ovs-plugin-proposals-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "待采纳提案与待确认事项" : "Proposals & Needs Me",
      "data-testid": "plugin-proposals-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "待采纳提案 / Needs Me" : "Proposals / Needs Me" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: "来自 Orca 协作群聊的提案与待决策项，可一键分屏对比、采纳或回滚" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              "data-testid": "close-plugin-proposals-btn",
              onClick: u,
              children: "×"
            }
          )
        ] }),
        l.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: l.map((I) => {
              const B = I.conflictId ? d.find((L) => L.conflictId === I.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Ca,
                {
                  locale: a,
                  card: I,
                  activePlan: p,
                  conflictSession: B,
                  autoApprovePolicy: o,
                  conflictAuditLog: y,
                  rolledBackAuditIds: E,
                  activeCompareCandidateId: _,
                  actionPending: !!z?.has(I.decisionId),
                  onSelectOption: Z,
                  onFreeformReply: f,
                  onToggleSplitComparePatch: M,
                  onToggleAutoApprovePolicy: C,
                  onRollbackConflictAudit: w
                },
                I.decisionId
              );
            })
          }
        ),
        R && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                R.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => w(R.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        t.length === 0 && l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: t.map((I) => {
          const B = hs(I.authorBotId), L = v === I.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${I.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: I.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${I.patchId}`,
                      onClick: () => P(I.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${L ? "aio-btn-active" : ""}`,
                      onClick: () => O(I.patchId),
                      children: L ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => S(I.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            I.patchId
          );
        }) })
      ]
    }
  );
}
const bs = /^ovs-media:\/\/local\/[a-f0-9]{48}$/;
function Lt(s) {
  return typeof s == "string" && bs.test(s);
}
const xs = [
  { id: "all", labelZh: "全部", labelEn: "All" },
  { id: "video", labelZh: "视频", labelEn: "Video" },
  { id: "image", labelZh: "图片", labelEn: "Image" },
  { id: "audio", labelZh: "音频", labelEn: "Audio" },
  { id: "3d_motion", labelZh: "3D / 动效", labelEn: "3D / Motion" },
  { id: "render", labelZh: "渲染成片", labelEn: "Renders" },
  { id: "reference", labelZh: "参考资产", labelEn: "References" }
];
function bt(s, a) {
  switch (s) {
    case "ai_generated":
      return a === "zh-CN" ? "AI 生成" : "AI Generated";
    case "blender":
      return "Blender";
    case "hyperframes":
      return "HyperFrames";
    case "voiceover":
      return a === "zh-CN" ? "配音" : "Voiceover";
    case "local_import":
      return a === "zh-CN" ? "本地导入" : "Local Import";
    case "render_export":
      return a === "zh-CN" ? "渲染导出" : "Render";
    case "reference_asset":
      return a === "zh-CN" ? "参考资产" : "Reference";
  }
}
function gs(s, a, t) {
  return a === "all" ? !0 : a === "video" ? s.mediaKind === "video" : a === "image" ? s.mediaKind === "image" : a === "audio" ? s.mediaKind === "audio" : a === "3d_motion" ? s.category === "3d_motion" || s.mediaKind === "3d" || s.mediaKind === "motion" || s.sourceTag === "blender" || s.sourceTag === "hyperframes" : a === "render" ? s.isRenderOutput || s.category === "render" : a === "reference" ? s.isReferenceAsset || s.category === "reference" || !!(t?.has(s.uri) || t?.has(s.filePath)) : !0;
}
function vs(s) {
  return s === void 0 || !Number.isFinite(s) ? "" : s < 1024 ? `${s} B` : s < 1024 * 1024 ? `${(s / 1024).toFixed(1)} KB` : `${(s / (1024 * 1024)).toFixed(1)} MB`;
}
function fs(s) {
  if (s === void 0 || !Number.isFinite(s) || s <= 0) return "";
  if (s < 60) return `${s.toFixed(1)}s`;
  const a = Math.floor(s / 60), t = Math.round(s % 60);
  return `${a}:${String(t).padStart(2, "0")}`;
}
const Qs = n.memo(function({
  open: a,
  locale: t,
  items: l,
  loading: p = !1,
  truncated: d = !1,
  errorMessage: o = null,
  assetReferenceUris: y,
  onToggleOpen: E,
  onClose: v,
  onRefresh: _,
  onImportMedia: z,
  onAddToTimeline: u,
  onSetAsReferenceAsset: P,
  onRevealInFinder: S
}) {
  if (typeof globalThis < "u") {
    const x = globalThis;
    x.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ = (x.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ ?? 0) + 1;
  }
  const [O, Z] = n.useState(!1), [f, M] = n.useState("all"), [C, w] = n.useState(""), [V, R] = n.useState("latest"), [I, B] = n.useState(
    null
  ), [L, H] = n.useState(null), k = n.useRef(null), g = n.useRef(null), U = n.useRef(null);
  n.useEffect(() => {
    if (!a) {
      B(null);
      return;
    }
    if (I) {
      const x = l.find((D) => D.id === I.id);
      x ? x !== I && B(x) : B(null);
    }
  }, [a, l, I]), n.useEffect(() => {
    if (!L) return;
    const x = setTimeout(() => H(null), 2600);
    return () => clearTimeout(x);
  }, [L]), n.useEffect(() => {
    if (!a || O || I || typeof document > "u")
      return;
    const x = (D) => {
      const G = D.target;
      G && (k.current?.contains(G) || g.current?.contains(G) || U.current?.contains(G) || v());
    };
    return document.addEventListener("pointerdown", x, !0), document.addEventListener("mousedown", x, !0), () => {
      document.removeEventListener("pointerdown", x, !0), document.removeEventListener("mousedown", x, !0);
    };
  }, [a, O, I, v]), n.useEffect(() => {
    if (!a || typeof window > "u") return;
    const x = (D) => {
      D.key === "Escape" && (D.preventDefault(), D.stopPropagation(), I ? B(null) : v());
    };
    return window.addEventListener("keydown", x, !0), () => window.removeEventListener("keydown", x, !0);
  }, [a, I, v]);
  const J = n.useMemo(() => {
    const x = C.trim().toLowerCase(), G = [...l.filter((W) => {
      if (!gs(W, f, y))
        return !1;
      if (!x) return !0;
      const se = bt(W.sourceTag, t).toLowerCase();
      return [
        W.name,
        W.uri,
        W.filePath,
        se,
        W.assetReferenceKind ?? "",
        ...W.usedInTimelineNames
      ].join(" ").toLowerCase().includes(x);
    })];
    return G.sort((W, se) => {
      if (V === "name")
        return W.name.localeCompare(se.name, t);
      if (V === "type") {
        const Q = W.mediaKind.localeCompare(se.mediaKind);
        return Q !== 0 ? Q : W.name.localeCompare(se.name, t);
      }
      return se.modifiedAtMs !== W.modifiedAtMs ? se.modifiedAtMs - W.modifiedAtMs : W.name.localeCompare(se.name, t);
    }), G;
  }, [l, f, y, C, V, t]), re = n.useCallback(
    async (x, D) => {
      if (D?.stopPropagation(), !u) return;
      const G = await u(x);
      H(
        G ? t === "zh-CN" ? `已将「${x.name}」添加到时间轴` : `Added "${x.name}" to timeline` : t === "zh-CN" ? `无法添加到时间轴：${x.name}` : `Could not add "${x.name}"`
      );
    },
    [u, t]
  ), ne = n.useCallback(
    async (x, D) => {
      if (D?.stopPropagation(), !P) return;
      const G = await P(x);
      H(
        G ? t === "zh-CN" ? `已设为参考资产：${x.name}` : `Saved "${x.name}" as reference asset` : t === "zh-CN" ? `设置参考资产失败：${x.name}` : `Failed to set reference "${x.name}"`
      );
    },
    [P, t]
  ), Y = n.useCallback(
    async (x, D) => {
      D?.stopPropagation(), !(!S || !x.canReveal || !x.filePath) && await S(x);
    },
    [S]
  ), te = I && Lt(I.playbackUrl) ? I.playbackUrl : null;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        ref: g,
        type: "button",
        className: `ovs-reslib-floating-toggle ${a ? "ovs-reslib-floating-toggle-open" : ""}`,
        "data-testid": "resource-library-toggle",
        "aria-expanded": a,
        "aria-label": t === "zh-CN" ? "项目资源库 (Cmd+Shift+L)" : "Resource Library (Cmd+Shift+L)",
        title: t === "zh-CN" ? "项目资源库 (Cmd+Shift+L)" : "Resource Library (Cmd+Shift+L)",
        onClick: E,
        children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-toggle-label", children: t === "zh-CN" ? "资源库" : "Resources" }),
          /* @__PURE__ */ e.jsx(
            "span",
            {
              className: "ovs-reslib-count-badge",
              "data-testid": "resource-library-count",
              children: l.length
            }
          )
        ]
      }
    ),
    a && /* @__PURE__ */ e.jsxs(
      "aside",
      {
        ref: k,
        className: "ovs-reslib-drawer",
        "data-testid": "resource-library-drawer",
        "data-overlay-open": "true",
        "data-pinned": String(O),
        role: "dialog",
        "aria-label": t === "zh-CN" ? "项目资源库" : "Project Resource Library",
        children: [
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-header", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-title-group", children: [
              /* @__PURE__ */ e.jsx("h2", { className: "ovs-reslib-title", children: t === "zh-CN" ? "项目资源库" : "Resource Library" }),
              /* @__PURE__ */ e.jsxs("span", { className: "ovs-reslib-header-count", children: [
                J.length,
                "/",
                l.length,
                d ? "+" : ""
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-header-actions", children: [
              z && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact ovs-reslib-header-btn",
                  "data-testid": "resource-library-import",
                  onClick: z,
                  children: t === "zh-CN" ? "导入本地素材" : "Import Media"
                }
              ),
              _ && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact ovs-reslib-header-btn",
                  "data-testid": "resource-library-refresh",
                  disabled: p,
                  onClick: _,
                  children: p ? t === "zh-CN" ? "刷新中…" : "Refreshing…" : t === "zh-CN" ? "刷新" : "Refresh"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ovs-reslib-pin-btn ${O ? "ovs-reslib-pin-active" : ""}`,
                  "data-testid": "resource-library-pin",
                  "aria-pressed": O,
                  title: O ? t === "zh-CN" ? "已固定（点击外部不关闭）" : "Pinned (stays open on outside click)" : t === "zh-CN" ? "固定面板" : "Pin drawer",
                  onClick: () => Z((x) => !x),
                  children: O ? t === "zh-CN" ? "已固定" : "Pinned" : t === "zh-CN" ? "固定" : "Pin"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "resource-library-close",
                  "aria-label": t === "zh-CN" ? "关闭资源库" : "Close Resource Library",
                  onClick: v,
                  children: "✕"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-toolbar", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "search",
                className: "ovs-reslib-search-input",
                "data-testid": "resource-library-search",
                placeholder: t === "zh-CN" ? "搜索名称、来源或时间轴…" : "Search name, source, timeline…",
                value: C,
                onChange: (x) => w(x.target.value)
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "select",
              {
                className: "ovs-reslib-sort-select",
                "data-testid": "resource-library-sort",
                "aria-label": t === "zh-CN" ? "排序方式" : "Sort resources",
                value: V,
                onChange: (x) => R(x.target.value),
                children: [
                  /* @__PURE__ */ e.jsx("option", { value: "latest", children: t === "zh-CN" ? "最新生成" : "Latest" }),
                  /* @__PURE__ */ e.jsx("option", { value: "name", children: t === "zh-CN" ? "名称" : "Name" }),
                  /* @__PURE__ */ e.jsx("option", { value: "type", children: t === "zh-CN" ? "类型" : "Type" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-reslib-categories",
              role: "tablist",
              "aria-label": t === "zh-CN" ? "资源分类" : "Resource categories",
              children: xs.map((x) => {
                const D = f === x.id;
                return /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": D,
                    className: `ovs-reslib-cat-pill ${D ? "ovs-reslib-cat-pill-active" : ""}`,
                    "data-testid": `resource-category-${x.id}`,
                    onClick: () => M(x.id),
                    children: t === "zh-CN" ? x.labelZh : x.labelEn
                  },
                  x.id
                );
              })
            }
          ),
          (L || o) && /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-reslib-banner ${o ? "ovs-reslib-banner-error" : ""}`,
              "data-testid": "resource-library-status",
              children: o ?? L
            }
          ),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-grid", "data-testid": "resource-library-grid", children: J.length === 0 ? /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-reslib-empty",
              "data-testid": "resource-library-empty",
              children: p ? t === "zh-CN" ? "正在扫描项目资源…" : "Indexing project resources…" : t === "zh-CN" ? "暂无匹配素材，可点击「导入本地素材」或通过 AI 生成。" : "No matching resources found."
            }
          ) : J.map((x) => {
            const D = Lt(x.playbackUrl) ? x.playbackUrl : null, G = x.isReferenceAsset || !!(y?.has(x.uri) || y?.has(x.filePath)), W = bt(x.sourceTag, t), se = [
              fs(x.durationSec),
              x.width && x.height ? `${x.width}×${x.height}` : "",
              vs(x.sizeBytes)
            ].filter(Boolean);
            return /* @__PURE__ */ e.jsxs(
              "article",
              {
                className: "ovs-reslib-card",
                "data-testid": "resource-library-card",
                "data-resource-id": x.id,
                children: [
                  /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-reslib-preview",
                      "data-testid": "resource-card-preview",
                      role: "button",
                      tabIndex: 0,
                      onClick: () => B(x),
                      onKeyDown: (Q) => {
                        (Q.key === "Enter" || Q.key === " ") && (Q.preventDefault(), B(x));
                      },
                      children: [
                        x.mediaKind === "video" && D ? /* @__PURE__ */ e.jsx(
                          "video",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: D,
                            muted: !0,
                            playsInline: !0,
                            preload: "metadata",
                            onMouseEnter: (Q) => {
                              Q.currentTarget.play().catch(() => {
                              });
                            },
                            onMouseLeave: (Q) => {
                              Q.currentTarget.pause();
                            }
                          }
                        ) : x.mediaKind === "image" && D ? /* @__PURE__ */ e.jsx(
                          "img",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: D,
                            alt: x.name,
                            loading: "lazy"
                          }
                        ) : x.mediaKind === "audio" && D ? /* @__PURE__ */ e.jsxs(
                          "div",
                          {
                            className: "ovs-reslib-audio-preview",
                            onClick: (Q) => Q.stopPropagation(),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-audio-icon", "aria-hidden": "true", children: "♪" }),
                              /* @__PURE__ */ e.jsx(
                                "audio",
                                {
                                  className: "ovs-reslib-audio-player",
                                  controls: !0,
                                  preload: "metadata",
                                  src: D
                                }
                              )
                            ]
                          }
                        ) : x.brandHexColors?.length ? /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-palette-swatches", children: x.brandHexColors.slice(0, 5).map((Q) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "ovs-reslib-swatch",
                            style: { backgroundColor: Q },
                            title: Q
                          },
                          Q
                        )) }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: x.mediaKind === "3d" ? "3D" : x.mediaKind.toUpperCase() }) }),
                        x.isRenderOutput && /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-corner-pill", children: t === "zh-CN" ? "成片" : "Render" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-card-body", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-title", title: x.name, children: x.name }),
                    se.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-meta", children: se.join(" · ") }),
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-badges", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-source",
                          "data-testid": "resource-source-badge",
                          children: W
                        }
                      ),
                      G && /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-ref",
                          "data-testid": "resource-ref-badge",
                          children: t === "zh-CN" ? "参考资产" : "Reference"
                        }
                      ),
                      x.usedInTimelineNames.length > 0 && /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-timeline",
                          "data-testid": "resource-timeline-badge",
                          children: x.usedInTimelineNames.join(" · ")
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-card-actions", children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-add-timeline",
                          disabled: !u || x.mediaKind !== "video" && x.mediaKind !== "image" && x.mediaKind !== "audio",
                          onClick: (Q) => void re(x, Q),
                          children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-set-reference",
                          disabled: !P,
                          onClick: (Q) => void ne(x, Q),
                          children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-reveal",
                          disabled: !S || !x.canReveal || !x.filePath,
                          onClick: (Q) => void Y(x, Q),
                          children: t === "zh-CN" ? "在 Finder 中显示" : "Reveal in Finder"
                        }
                      )
                    ] })
                  ] })
                ]
              },
              x.id
            );
          }) })
        ]
      }
    ),
    a && I && /* @__PURE__ */ e.jsx(
      "div",
      {
        ref: U,
        className: "ovs-reslib-lightbox-backdrop",
        "data-testid": "resource-library-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": I.name,
        onClick: () => B(null),
        children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-reslib-lightbox-card",
            onClick: (x) => x.stopPropagation(),
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-head", children: [
                /* @__PURE__ */ e.jsxs("div", { children: [
                  /* @__PURE__ */ e.jsx("h3", { className: "ovs-reslib-lightbox-title", children: I.name }),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-sub", children: [
                    bt(I.sourceTag, t),
                    I.usedInTimelineNames.length > 0 ? ` · ${I.usedInTimelineNames.join(" · ")}` : ""
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-close",
                    "aria-label": t === "zh-CN" ? "关闭预览" : "Close Lightbox",
                    onClick: () => B(null),
                    children: "✕"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-lightbox-stage", children: I.mediaKind === "video" && te ? /* @__PURE__ */ e.jsx(
                "video",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: te,
                  controls: !0,
                  autoPlay: !0,
                  muted: !0
                }
              ) : I.mediaKind === "image" && te ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: te,
                  alt: I.name
                }
              ) : I.mediaKind === "audio" && te ? /* @__PURE__ */ e.jsx(
                "audio",
                {
                  className: "ovs-reslib-lightbox-audio",
                  src: te,
                  controls: !0,
                  autoPlay: !0
                }
              ) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: I.uri }) }) }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-foot", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "resource-lightbox-add-timeline",
                    disabled: !u || I.mediaKind !== "video" && I.mediaKind !== "image" && I.mediaKind !== "audio",
                    onClick: () => void re(I),
                    children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-set-reference",
                    disabled: !P,
                    onClick: () => void ne(I),
                    children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-reveal",
                    disabled: !S || !I.canReveal || !I.filePath,
                    onClick: () => void Y(I),
                    children: t === "zh-CN" ? "在 Finder 中显示" : "Reveal in Finder"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
});
export {
  Rs as A,
  Hs as B,
  $s as C,
  zs as D,
  Zs as E,
  Bs as G,
  Es as I,
  Os as M,
  Fs as O,
  Xs as P,
  Qs as R,
  Us as S,
  Ys as T,
  Ks as V,
  _t as W,
  Ls as a,
  Ds as b,
  Ts as c,
  As as d,
  Is as e,
  _s as f,
  Ms as g,
  Ps as h,
  Vs as i,
  Ws as j,
  Gs as k,
  qs as l,
  Ga as m,
  ws as n,
  Ss as s
};
