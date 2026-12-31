/* Bundled offline from IcestoneTech/video-studio-core@0aea27525ac526634c1902172b4c0cefb8943f1b (@ovs/workbench-ui) */
import { AestheticEvaluationReportSchema as Ht, ag as Kt, SIM_RETRIEVAL_TOP_K as Gt, ah as Wt, ai as qt, aj as Yt, a0 as vt, ak as ot, a8 as Pt, MATH_EXPLAINER_TEMPLATES as ft, al as Xt, w as Qt, getMathExplainerTemplate as yt, am as Jt, an as ea, getProjectTimelines as ta, getActiveTimelineId as aa, x as sa, z as rt, ao as na, ap as gt, aq as ia, ar as lt, as as Dt, at as oa, au as ra, av as la, ae as da, af as ca, a4 as ua, aw as pa, ax as ma, ay as ha, az as ba, aA as tt, containsPlaintextApiCredential as at, DEFAULT_BUILTIN_OVS_SKILLS as jt, hasRedLinesHeading as st, hasUnclosedCodeFence as Nt, Z as xa } from "./core-schema.js";
import { g as ga, G as dt, u as va, c as fa, f as ya, b as ja, a as Na, S as Ca, N as ka } from "./workbench-components.js";
import { r as n, j as e } from "./react-vendor.js";
import { o as Ot, s as Oe, a as Ct, d as Sa, n as wa } from "./zod-vendor.js";
import { o as ct, M as kt, P as St, j as wt, l as Ia, n as _a } from "./ovs-engines.js";
const It = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], Ea = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, za = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function Ra(s) {
  return Kt(s) || Ea.test(s);
}
const Aa = Ot({
  timecode: Oe().trim().min(1).max(40).optional(),
  label: Oe().trim().min(1).max(240)
}).strict(), Ma = Ot({
  title: Oe().trim().min(1).max(160),
  lutLabel: Oe().trim().min(1).max(120).optional(),
  lutId: Oe().trim().min(1).max(80).optional(),
  bpm: wa().finite().positive().max(300).optional(),
  pacing: Oe().trim().min(1).max(120).optional(),
  budgetLabel: Oe().trim().min(1).max(80).optional(),
  hook0to3s: Oe().trim().min(1).max(400),
  midBeats: Ct(Sa([Oe().trim().min(1).max(240), Aa])).max(12).optional(),
  ctaEndcard: Oe().trim().min(1).max(240).optional(),
  activeSimPreferences: Ct(Oe().trim().min(1).max(160)).max(5).optional(),
  scopeTag: Oe().trim().min(1).max(80).optional()
}).strict();
function $a(s) {
  let a;
  try {
    a = JSON.parse(s);
  } catch {
    return null;
  }
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const t = a, l = t.budgetLabel ?? (typeof t.budgetUsd == "number" && Number.isFinite(t.budgetUsd) ? `$${t.budgetUsd.toFixed(2)}` : typeof t.budget == "number" && Number.isFinite(t.budget) ? `$${t.budget.toFixed(2)}` : t.budget), b = {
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
  }, p = Ma.safeParse(b);
  return p.success ? p.data : null;
}
function Ta(s) {
  if (typeof s != "string") return;
  const a = s.trim();
  return za.test(a) ? a : void 0;
}
function ut(s, a) {
  if (typeof s != "string") return;
  const t = s.trim();
  return t.length > 0 && t.length <= a ? t : void 0;
}
function La(s) {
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
  ), b = Ta(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), p = ut(t.videoPath, 4096), r = ut(t.scopeTag, 80);
  let x = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    x = t.report;
  else {
    const {
      contactSheetPngPath: y,
      contactSheetPreviewDataUrl: _,
      previewDataUrl: z,
      videoPath: u,
      scopeTag: D,
      ...E
    } = t;
    x = E;
  }
  const w = Ht.safeParse(x);
  return w.success ? {
    report: w.data,
    ...l ? { contactSheetPngPath: l } : {},
    ...b ? { contactSheetPreviewDataUrl: b } : {},
    ...p ? { videoPath: p } : {},
    ...r ? { scopeTag: r } : {}
  } : null;
}
const Pa = /^\s*```ovs-treatment\s*$/, Da = /^\s*```ovs-aesthetic-report\s*$/, Oa = /^\s*```\s*$/;
function Ss(s) {
  const a = s.split(/\r\n?|\n/), t = [];
  let l = [];
  const b = () => {
    const r = l.join(`
`);
    l = [], r.trim().length > 0 && t.push({ kind: "markdown", text: r });
  };
  let p = 0;
  for (; p < a.length; ) {
    const r = a[p], x = Pa.test(r), w = !x && Da.test(r);
    if (!x && !w) {
      l.push(r), p += 1;
      continue;
    }
    const y = p, _ = [];
    p += 1;
    let z = !1;
    for (; p < a.length; ) {
      if (Oa.test(a[p])) {
        z = !0, p += 1;
        break;
      }
      _.push(a[p]), p += 1;
    }
    if (!z) {
      l.push(...a.slice(y, p));
      continue;
    }
    const u = _.join(`
`);
    if (x) {
      const D = $a(u);
      if (D) {
        b(), t.push({
          kind: "treatment",
          rawBlock: u,
          data: D
        });
        continue;
      }
    } else {
      const D = La(u);
      if (D) {
        b(), t.push({
          kind: "aesthetic-report",
          rawBlock: u,
          data: D
        });
        continue;
      }
    }
    l.push(...a.slice(y, p));
  }
  return b(), t;
}
function ws(s) {
  const a = s.filter((l) => l.status === "ADOPTED").slice(0, Gt);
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
  return qt(s, a);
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
function Rs(s, a = 120, t = 48e3) {
  const l = Math.max(1, Math.min(30, s)), b = Math.max(60, Math.min(200, a)), p = Math.round(l * t), r = new Float32Array(p), x = Math.round(60 / b * t), w = Math.round(0.025 * t);
  for (let y = 0; y < p; y += x) {
    const _ = Math.min(p, y + w);
    for (let z = y; z < _; z += 1) {
      const u = 1 - (z - y) / w, D = (z - y) / t;
      r[z] = 0.85 * u * Math.sin(2 * Math.PI * 120 * D);
    }
  }
  return r;
}
function Fa(s) {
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
function As({
  open: s,
  locale: a,
  boundProjectPath: t,
  projects: l,
  loading: b,
  statusMessage: p,
  onClose: r,
  onOpenNativeDialog: x,
  onNewProject: w,
  onSaveProject: y,
  onOpenKnownProject: _
}) {
  const z = n.useRef(null);
  return n.useEffect(() => {
    if (!s || typeof window > "u" || typeof document > "u") return;
    const u = (E) => {
      E.key === "Escape" && (E.preventDefault(), E.stopPropagation(), r());
    }, D = (E) => {
      const O = E.target;
      O && (z.current?.contains(O) || O instanceof Element && O.closest('[data-testid="topbar-open-project-menu-btn"]') || r());
    };
    return window.addEventListener("keydown", u), document.addEventListener("mousedown", D), () => {
      window.removeEventListener("keydown", u), document.removeEventListener("mousedown", D);
    };
  }, [s, r]), s ? /* @__PURE__ */ e.jsxs(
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
              onClick: r,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-actions", children: [
          x && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "project-menu-open-btn",
              onClick: () => {
                r(), x();
              },
              children: a === "zh-CN" ? "从本地打开已有工程… (Cmd+O)" : "Open Project… (Cmd+O)"
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-sub-actions", children: [
            w && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-new-btn",
                onClick: () => {
                  r(), w();
                },
                children: a === "zh-CN" ? "新建空白工程" : "New Project"
              }
            ),
            y && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-save-btn",
                onClick: () => {
                  y();
                },
                children: a === "zh-CN" ? "保存工程" : "Save"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-section", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-heading", children: [
            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "已有本地项目" : "Local Projects" }),
            b && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "扫描中…" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-project-local-list", "data-testid": "project-menu-local-list", children: l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text aio-project-empty", children: b ? "正在读取本地项目…" : "暂无本地项目" }) : l.map((u) => {
            const D = !!(t && u.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${D ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: u.filePath,
                onClick: () => {
                  r(), _?.(u.filePath);
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-project-local-name", children: u.name }),
                    D && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-meta", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      u.timelineCount,
                      " 条时间轴"
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { children: Fa(u.updatedAtIso) })
                  ] })
                ]
              },
              u.filePath
            );
          }) })
        ] }),
        p && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-status", role: "status", children: p })
      ]
    }
  ) : null;
}
function Ms({
  open: s,
  report: a,
  defaultScopeTag: t = "current-style",
  onClose: l,
  onSubmitTasteCorrection: b
}) {
  const [p, r] = n.useState(""), [x, w] = n.useState(
    "current_style"
  ), [y, _] = n.useState(!1), [z, u] = n.useState(null), [D, E] = n.useState(null);
  if (!s) return null;
  const O = x === "global" ? "global" : t.trim() || "current-style", U = ($) => {
    const N = !!z;
    u(null), E(null), r((A) => {
      const V = A.trim();
      if (N || !V || It.includes(V))
        return $;
      const i = `${V}；${$}`;
      return i.length <= 140 ? i : $;
    });
  }, M = async ($) => {
    $.preventDefault(), u(null), E(null);
    const N = p.trim();
    if (!N) {
      u("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (N.length > 140) {
      u("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (Ra(N)) {
      u("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    _(!0);
    try {
      const A = await b({
        directive: N,
        scopeMode: x,
        scopeTag: O,
        report: a
      });
      if (A && !A.ok) {
        u("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      E("已沉淀到团队品味经验并派发局部返修"), r("");
    } catch (A) {
      u(
        A instanceof Error ? A.message : "提交品味纠偏失败，请检查输入。"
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: It.map(($) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${p.trim() === $ ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${$}`,
            onClick: () => U($),
            children: $
          },
          $
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: ($) => void M($), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: p,
              disabled: y,
              onChange: ($) => {
                r($.target.value), z && u(null), D && E(null);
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
                  checked: x === "current_style",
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
                  checked: x === "global",
                  onChange: () => w("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          z && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: z }),
          D && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: D }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-submit-row", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "taste-correction-submit",
              disabled: y,
              children: y ? "正在沉淀并派发…" : "沉淀经验并立即返修"
            }
          ) })
        ] })
      ]
    }
  );
}
const Ba = [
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
], Ua = [
  "fal",
  "runway",
  "flux",
  "kling",
  "veo",
  "comfyui"
];
function Za(s) {
  for (const a of Ua) {
    const t = s.find((l) => l.providerId === a);
    if (t?.lastBalance && (t.lastBalance.status === "available" || t.lastBalance.status === "permission_required"))
      return t;
  }
  return null;
}
function Va(s, a) {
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
  projectSpentUsd: b,
  costLedger: p,
  vaultRecords: r = [],
  onRefreshProviderBalance: x,
  onChangePermissionMode: w,
  onUpdateBudgetCap: y,
  onOpenModelSettings: _
}) {
  const [z, u] = n.useState(
    () => l.projectCostCapUsd.toFixed(2)
  ), [D, E] = n.useState(
    () => l.runCostCapUsd.toFixed(2)
  ), [O, U] = n.useState(null), [M, $] = n.useState(!1), N = n.useRef(!1), A = n.useRef(0), V = n.useRef(!0);
  if (n.useEffect(() => (V.current = !0, () => {
    V.current = !1, N.current = !1, A.current += 1;
  }), []), n.useEffect(() => {
    u(l.projectCostCapUsd.toFixed(2)), E(l.runCostCapUsd.toFixed(2)), U(null), s || (N.current = !1, A.current += 1, $(!1));
  }, [s, l.projectCostCapUsd, l.runCostCapUsd]), !s) return null;
  const i = Yt(l), k = Math.max(0.01, l.projectCostCapUsd), P = i ? 0 : Math.min(100, Math.round(b / k * 100)), S = `$${b.toFixed(2)}/$${Number.isInteger(l.projectCostCapUsd) ? l.projectCostCapUsd.toFixed(0) : l.projectCostCapUsd.toFixed(2)}`, Z = () => {
    if (!y) return;
    const v = z.trim(), F = D.trim(), Q = v === "" ? Number.NaN : Number(v), ne = F === "" ? Number.NaN : Number(F);
    if (!Number.isFinite(Q) || !Number.isFinite(ne) || Q < 0 || Q > 1e5 || ne < 0 || ne > 100) {
      U(
        a === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let se = ot(ne, "runCostCapUsd"), q = ot(Q, "projectCostCapUsd");
    const J = l.projectCostCapUsd <= 0 || l.runCostCapUsd <= 0, f = q < l.projectCostCapUsd - 1e-12, L = Math.abs(se - l.runCostCapUsd) <= 1e-12;
    J && q > l.projectCostCapUsd + 1e-12 && q > 0 && L && se <= 0 ? se = ot(
      Math.min(Pt.runCostCapUsd, q),
      "runCostCapUsd"
    ) : se > q + 1e-12 && (f && L ? se = q : q = se), U(null), u(q.toFixed(2)), E(se.toFixed(2)), y(se, q);
  }, I = Za(r);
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
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: i ? a === "zh-CN" ? `单次上限 $0.00 · 工程 ${S}（$0 纯本地）` : `Run $0.00 · Project ${S} ($0 Local)` : `单次上限 $${l.runCostCapUsd.toFixed(2)} · 工程 ${S}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Ba.map((v) => {
          const F = t === v.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": F,
              className: `aio-chip-btn ${F ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${v.mode}`,
              title: v.descZh,
              onMouseDown: (Q) => Q.preventDefault(),
              onClick: () => w?.(v.mode),
              children: a === "zh-CN" ? v.labelZh : v.labelEn
            },
            v.mode
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-progress", "aria-label": "预算进度", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-progress-bar", children: /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-guardrail-progress-fill",
              style: { width: `${P}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            P,
            "%"
          ] })
        ] }),
        I && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: I.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Va(
                I.providerId,
                I.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: M || !x,
                  onMouseDown: (v) => v.preventDefault(),
                  onClick: () => {
                    if (!x || N.current) return;
                    N.current = !0;
                    const v = ++A.current;
                    $(!0), (async () => {
                      try {
                        await x(I.providerId);
                      } catch {
                      } finally {
                        A.current === v && (N.current = !1, V.current && $(!1));
                      }
                    })();
                  },
                  children: M ? "刷新中" : "刷新"
                }
              )
            ]
          }
        ),
        y && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${i ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (v) => v.preventDefault(),
                onClick: () => {
                  U(null), y(0, 0);
                },
                children: a === "zh-CN" ? "$0 纯本地" : "$0 Local"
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
                className: `aio-chip-btn ${!i && Math.abs(l.runCostCapUsd - v.run) <= 1e-6 && Math.abs(l.projectCostCapUsd - v.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (F) => F.preventDefault(),
                onClick: () => {
                  U(null), y(v.run, v.proj);
                },
                children: v.label
              },
              v.label
            )),
            _ && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (v) => v.preventDefault(),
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
                  onChange: (v) => {
                    u(v.target.value), O && U(null);
                  },
                  onKeyDown: (v) => {
                    v.key === "Enter" && (v.preventDefault(), v.stopPropagation(), Z());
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
                  value: D,
                  onChange: (v) => {
                    E(v.target.value), O && U(null);
                  },
                  onKeyDown: (v) => {
                    v.key === "Enter" && (v.preventDefault(), v.stopPropagation(), Z());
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
                onClick: Z,
                children: a === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          O && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: O })
        ] }),
        p.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: p.slice(-6).map((v) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            vt(v.stepId),
            " ·",
            " ",
            vt(v.providerId)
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
const Ha = {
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
  loadingModels: b = !1,
  engines: p,
  models: r,
  selectedAgentId: x,
  selectedModelId: w,
  selectedEffort: y,
  hasActiveSession: _,
  onSelectEngine: z,
  onSelectModel: u,
  onSelectEffort: D
}) {
  if (!s) return null;
  const E = !t || p.length === 0, O = r.find((M) => M.modelId === w) ?? r.find((M) => M.isDefault) ?? r[0] ?? null, U = !!(O && O.effortsKnown !== !1 && O.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: E ? /* @__PURE__ */ e.jsxs(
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: p.map((M) => {
          const $ = M.agentId === x;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": $,
              className: `aio-chip-btn ${$ ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${M.agentId}`,
              onMouseDown: (N) => N.preventDefault(),
              onClick: () => z(M.agentId),
              children: M.displayName
            },
            M.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "可用模型" : "MODELS" }),
        b ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : r.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: r.map((M) => {
          const $ = M.modelId === O?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": $,
              className: `ovs-harness-menu-item ${$ ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${M.modelId}`,
              onMouseDown: (N) => N.preventDefault(),
              onClick: () => u(
                M.modelId,
                M.defaultEffort ?? M.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  $ ? "✓ " : "",
                  M.label
                ] }),
                M.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            M.modelId
          );
        }) }),
        U && O && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: O.efforts.map((M) => {
            const $ = (y ?? O.defaultEffort) === M;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${$ ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${M}`,
                onMouseDown: (N) => N.preventDefault(),
                onClick: () => D(M),
                children: Ha[M]
              },
              M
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
  onTriggerSlash: b,
  onTriggerSkills: p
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
            onMouseDown: (r) => r.preventDefault(),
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
            onMouseDown: (r) => r.preventDefault(),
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
            onMouseDown: (r) => r.preventDefault(),
            onClick: b,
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
            onMouseDown: (r) => r.preventDefault(),
            onClick: p,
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
function Ps({
  open: s,
  locale: a,
  members: t,
  defaultResponderBotId: l,
  mentionOnly: b,
  onSelectResponder: p,
  onSelectMentionOnly: r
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((x) => {
          const w = !b && x.botId === l;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": w,
              className: `ovs-harness-menu-item ${w ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${x.botId}`,
              onMouseDown: (y) => y.preventDefault(),
              onClick: () => p(x.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  w ? "✓ " : "",
                  x.displayName
                ] }),
                /* @__PURE__ */ e.jsx("span", { children: x.paused ? "已暂停" : x.isRemoteHost ? x.hostLabel ?? "远端" : "本机" })
              ] })
            },
            x.botId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-header-menu-divider" }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "option",
            "aria-selected": b,
            className: `ovs-harness-menu-item ${b ? "ovs-menu-item-selected" : ""}`,
            "data-testid": "replies-mention-only-btn",
            onMouseDown: (x) => x.preventDefault(),
            onClick: r,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                b ? "✓ " : "",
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
function Ds({
  open: s,
  locale: a,
  memberName: t,
  members: l = [],
  selectedMemberId: b = null,
  onSelectMember: p,
  environments: r,
  activeEnvironmentId: x,
  sessions: w,
  activeSessionId: y,
  loading: _ = !1,
  onClose: z,
  onSelectEnvironment: u,
  onSelectSession: D,
  onInspectSession: E,
  onCreateNewSession: O,
  onRenameSession: U
}) {
  const [M, $] = n.useState(null), [N, A] = n.useState("");
  if (!s) return null;
  const V = l.find((i) => i.botId === b)?.displayName ?? t;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-session-popover",
      "data-testid": "member-session-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "对话会话切换与主机环境" : "Sessions & Host",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-popover-head", children: [
          /* @__PURE__ */ e.jsxs("strong", { children: [
            V,
            " · 对话与运行环境"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-popover-head-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "session-new-chat-btn",
                onMouseDown: (i) => i.preventDefault(),
                onClick: O,
                children: "+ 新建对话"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "aria-label": "关闭",
                onMouseDown: (i) => i.preventDefault(),
                onClick: z,
                children: "×"
              }
            )
          ] })
        ] }),
        l.length > 1 && p && /* @__PURE__ */ e.jsx("div", { className: "ovs-session-member-tabs", "data-testid": "session-member-tabs", children: l.map((i) => {
          const k = i.botId === b;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${k ? "aio-btn-active" : ""}`,
              "data-testid": `session-member-tab-${i.botId}`,
              onMouseDown: (P) => P.preventDefault(),
              onClick: () => {
                $(null), p(i.botId);
              },
              children: i.displayName
            },
            i.botId
          );
        }) }),
        r.length > 0 && u && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: r.map((i) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${i.id === x ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${i.id}`,
              disabled: !i.reachable,
              onMouseDown: (k) => k.preventDefault(),
              onClick: () => u(i.id),
              children: [
                "🖥 ",
                i.label
              ]
            },
            i.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        _ ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : w.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: w.map((i) => {
          const k = i.sessionId === y, P = i.isGroupReadonlyProxy || i.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${k ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${i.sessionId}`,
              children: M === i.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${i.sessionId}`,
                    value: N,
                    onChange: (S) => A(S.target.value),
                    onKeyDown: (S) => {
                      if (S.key === "Enter") {
                        S.preventDefault();
                        const Z = N.trim();
                        Z && U(i.sessionId, Z), $(null);
                      } else S.key === "Escape" && (S.preventDefault(), $(null));
                    },
                    autoFocus: !0
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": `session-rename-save-${i.sessionId}`,
                    onClick: () => {
                      const S = N.trim();
                      S && U(i.sessionId, S), $(null);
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
                    "aria-selected": k,
                    disabled: P,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${i.sessionId}`,
                    onMouseDown: (S) => S.preventDefault(),
                    onClick: () => D(i.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        k ? "✓ " : "",
                        i.title
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-badges", children: [
                        i.isHome && /* @__PURE__ */ e.jsx("small", { children: "Home" }),
                        i.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "群只读" }),
                        i.state === "closed" && /* @__PURE__ */ e.jsx("small", { children: "历史" }),
                        i.modelId && /* @__PURE__ */ e.jsx("small", { children: i.modelId })
                      ] })
                    ]
                  }
                ),
                E && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-inspect-${i.sessionId}`,
                    "aria-label": `查看 ${i.title}`,
                    onMouseDown: (S) => S.preventDefault(),
                    onClick: () => E(i.sessionId),
                    children: "查看"
                  }
                ),
                !P && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${i.sessionId}`,
                    "aria-label": `重命名 ${i.title}`,
                    onMouseDown: (S) => S.preventDefault(),
                    onClick: () => {
                      $(i.sessionId), A(i.title);
                    },
                    children: "重命名"
                  }
                )
              ] })
            },
            i.sessionId
          );
        }) })
      ]
    }
  );
}
const Os = n.memo(function({
  generationCard: a,
  locale: t,
  open: l,
  connectedMemberCount: b = 0,
  project: p,
  activeClip: r,
  activeGraph: x,
  luts: w,
  onToggleOpen: y,
  onUpdateColorGrade: _,
  onUpdateLut3d: z,
  onUpdateAudioMix: u,
  onSnapCutsToBeats: D,
  onApplyMotionTemplate: E,
  onSetClipTransition: O,
  onApplyCommercialMotion: U,
  onClearCommercialMotion: M,
  onApplyMotion3D: $,
  onClearMotion3D: N,
  onApplyProgrammaticMotion: A,
  onClearProgrammaticMotion: V,
  manimProbe: i = null,
  onApplyMathExplainer: k,
  onClearMathExplainer: P,
  onUpdateSubtitleCue: S,
  onUpdateVisualBible: Z,
  onOpenBrandKitModal: I,
  onOpenViralityModal: v,
  onPatchMotionParam: F
}) {
  const [Q, ne] = n.useState(
    _t[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [se, q] = n.useState("in"), [J, f] = n.useState("circleopen"), [L, Y] = n.useState(0.6), [K, ae] = n.useState("kinetic_title"), [X, ve] = n.useState(
    ct[0].defaultParams.title
  ), [fe, ie] = n.useState(
    ct[0].defaultParams.subtitle
  ), [T, ee] = n.useState(320), [_e, be] = n.useState("#38BDF8"), xe = kt[0], [Ee, j] = n.useState(xe.id), [oe, ce] = n.useState(
    xe.defaultScene.headline
  ), [ye, we] = n.useState(
    xe.defaultScene.subtitle
  ), [Ae, je] = n.useState(
    xe.defaultScene.accentColor
  ), [Ie, pe] = n.useState(
    xe.defaultScene.cameraOrbitDeg
  ), [H, ue] = n.useState(
    xe.defaultPostprocessing
  ), ge = St[0], [Ce, c] = n.useState(ge.id), [h, G] = n.useState(
    ge.defaultParams.title
  ), [me, Re] = n.useState(
    ge.defaultParams.subtitle
  ), [ke, Le] = n.useState(ge.defaultParams.bpm), [he, $e] = n.useState(
    ge.defaultParams.accentColor
  ), Ne = ft[0], [Se, C] = n.useState(Ne.id), [le, Pe] = n.useState(
    Ne.defaultScene.title
  ), [Fe, We] = n.useState(
    Ne.defaultScene.subtitle
  ), [qe, Ze] = n.useState(
    Ne.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [De, Ye] = n.useState(
    Ne.defaultScene.accentColor
  ), Xe = (o) => {
    C(o);
    const R = yt(o);
    Pe(R.defaultScene.title), We(R.defaultScene.subtitle), Ze(
      R.defaultScene.equations[0] ?? R.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Ye(R.defaultScene.accentColor);
  }, Qe = (o) => {
    j(o);
    const R = wt(o);
    ce(R.defaultScene.headline), we(R.defaultScene.subtitle), je(R.defaultScene.accentColor), pe(R.defaultScene.cameraOrbitDeg), ue(R.defaultPostprocessing);
  }, Je = (o) => {
    c(o);
    const R = _a(o);
    G(R.defaultParams.title), Re(R.defaultParams.subtitle), Le(R.defaultParams.bpm), $e(R.defaultParams.accentColor);
  }, et = (o) => {
    ae(o);
    const R = Ia(o);
    ve(R.defaultParams.title), ie(R.defaultParams.subtitle), ee(R.defaultParams.kpiValue), be(R.defaultParams.accentColor);
  }, Be = x?.nodes.find((o) => o.kind === "color_grade"), Te = x?.nodes.find((o) => o.kind === "lut_3d"), Me = Be && Be.kind === "color_grade" ? Be.params : Xt, Ke = ga(w), Ge = p.audioMixSpec, Ue = Ge && Ge.targetLufs <= -15 ? -16 : -14, m = Ge?.ducking.enabled ?? !0, W = Ge?.ducking.attenuationDb ?? -8, te = p.tracks.find((o) => o.kind === "subtitle"), re = te?.clips[0] ?? null, ze = re?.subtitleCues[0] ?? null, g = (Array.isArray(r?.metadata?.inspectParams) ? r.metadata.inspectParams : Array.isArray(r?.metadata?.motionInspectParams) ? r.metadata.motionInspectParams : []).filter(
    (o) => !!(o && typeof o == "object" && typeof o.name == "string")
  ), B = typeof r?.metadata?.motionSourceFilePath == "string" ? r.metadata.motionSourceFilePath : void 0, de = (o) => {
    !x || !Be || Be.kind !== "color_grade" || _(x.id, Be.id, {
      ...Me,
      ...o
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
            onClick: y,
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? b > 0 ? `已绑定 ${b} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : b > 0 ? `${b} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              a,
              r?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((o) => typeof r.metadata?.[o] == "string" ? /* @__PURE__ */ e.jsx("p", { children: r.metadata[o] }, o) : null)
              ] }),
              r && g.length > 0 && /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", "data-testid": "inspector-motion-params", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "可调动效参数" : "Motion Parameters" }),
                g.map((o) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    o.label ?? o.name,
                    typeof o.value == "number" ? ` (${o.value})` : ""
                  ] }),
                  Array.isArray(o.options) && o.options.length > 0 ? /* @__PURE__ */ e.jsx(
                    "select",
                    {
                      className: "aio-text-input",
                      "data-testid": `inspector-motion-param-${o.name}`,
                      value: String(o.value),
                      onChange: (R) => F?.(r.id, o.name, R.target.value, B),
                      children: o.options.map((R) => /* @__PURE__ */ e.jsx("option", { value: R, children: R }, R))
                    }
                  ) : o.type === "color" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "color",
                      className: "aio-color-input",
                      "data-testid": `inspector-motion-param-${o.name}`,
                      value: String(o.value),
                      onChange: (R) => F?.(r.id, o.name, R.target.value, B)
                    }
                  ) : o.type === "boolean" || typeof o.value == "boolean" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      "data-testid": `inspector-motion-param-${o.name}`,
                      checked: !!o.value,
                      onChange: (R) => F?.(r.id, o.name, R.target.checked, B)
                    }
                  ) : o.type === "number" || typeof o.value == "number" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: o.min ?? 0,
                      max: o.max ?? 200,
                      step: o.step ?? 1,
                      value: Number(o.value),
                      "data-testid": `inspector-motion-param-${o.name}`,
                      onChange: (R) => F?.(r.id, o.name, Number(R.target.value), B)
                    }
                  ) : /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      "data-testid": `inspector-motion-param-${o.name}`,
                      value: String(o.value),
                      onChange: (R) => F?.(r.id, o.name, R.target.value, B)
                    }
                  )
                ] }, o.name))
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
                        onClick: v,
                        children: t === "zh-CN" ? "双脑预检" : "Dual-Brain Gate"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "inspector-brandkit-cover-btn",
                        onClick: I,
                        children: t === "zh-CN" ? "品牌与封面" : "Brand & Covers"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `btn btn-compact ${p.visualBible?.locked ? "btn-primary" : "btn-secondary"}`,
                        "data-testid": "visual-bible-lock-toggle",
                        onClick: () => Z?.({
                          ...p.visualBible ?? {},
                          locked: !p.visualBible?.locked
                        }),
                        children: p.visualBible?.locked ? t === "zh-CN" ? "已锁定" : "Locked" : t === "zh-CN" ? "锁定风格" : "Lock"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-visual-bible-meta", children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: "LUT:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("strong", { children: p.visualBible?.filmGrainAndLut ?? (Te?.kind === "lut_3d" && Te.params.lutId ? Te.params.lutId : "未指定") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "光影镜头:" : "Lens:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("span", { children: p.visualBible?.lightingAndLens ?? "自然光学对比 / 35mm" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "排版规则:" : "Type:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("span", { children: p.visualBible?.typographyRule ?? "四区安全网格 / <=2 字重" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "复用资产:" : "Ref Assets:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("strong", { children: p.visualBible?.referenceAssetIds?.length ?? p.assetReferences?.length ?? 0 })
                  ] })
                ] }),
                p.visualBible?.palette && p.visualBible.palette.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-visual-bible-swatches", children: p.visualBible.palette.map((o, R) => /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "ovs-visual-bible-swatch",
                    title: o,
                    style: { background: o }
                  },
                  `${o}_${R}`
                )) })
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    Me.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Me.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (o) => de({ exposure: Number(o.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Me.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Me.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (o) => de({ contrast: Number(o.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Me.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Me.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (o) => de({ saturation: Number(o.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Me.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Me.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (o) => de({ temperature: Number(o.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Me.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Me.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (o) => {
                        const R = Number(o.target.value);
                        de({ lift: [R, R, R] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Me.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Me.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (o) => {
                        const R = Number(o.target.value);
                        de({ gamma: [R, R, R] });
                      }
                    }
                  )
                ] }),
                Te && Te.kind === "lut_3d" && x && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Te.params.lutId ?? "__none__",
                        onChange: (o) => z(
                          x.id,
                          Te.id,
                          o.target.value === "__none__" ? null : o.target.value,
                          Te.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Ke.map((o) => /* @__PURE__ */ e.jsx("option", { value: o.id, children: o.title }, o.id))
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
                        onChange: (o) => z(
                          x.id,
                          Te.id,
                          Te.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${Ue === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-14, m, W),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ue === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-16, m, W),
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
                      onChange: (o) => u(
                        Ue,
                        o.target.checked,
                        W
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    W,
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
                            className: `btn btn-secondary btn-compact ${se === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => q("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${se === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => q("out"),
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
                            value: J,
                            onChange: (o) => f(
                              o.target.value
                            ),
                            children: Qt.map((o) => /* @__PURE__ */ e.jsx("option", { value: o.presetId, children: t === "zh-CN" ? `${o.displayNameZh} (${o.presetId})` : o.displayNameEn }, o.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          L.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: L,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (o) => Y(Number(o.target.value))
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
                              r && O?.(r.id, se, {
                                id: `tr_${r.id}_${se}`,
                                presetId: J,
                                durationSec: L,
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
                            disabled: !r || !(se === "in" ? r.transitionIn : r.transitionOut),
                            onClick: () => {
                              r && O?.(r.id, se, null);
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
                          children: ct.map((o) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${K === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${o.id}`,
                              onClick: () => et(o.id),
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
                            value: X,
                            onChange: (o) => ve(o.target.value)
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
                            onChange: (o) => ie(o.target.value)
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
                              value: T,
                              onChange: (o) => ee(Math.max(0, Number(o.target.value) || 0))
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
                              value: _e,
                              onChange: (o) => be(o.target.value)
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
                              r && U?.(r.id, K, {
                                title: X.trim() || "ORCA VIDEO STUDIO",
                                subtitle: fe,
                                kpiValue: T,
                                accentColor: _e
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
                              r && M?.(r.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: kt.map((o) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ee === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${o.id}`,
                              onClick: () => Qe(o.id),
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
                                value: oe,
                                onChange: (o) => ce(o.target.value)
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
                                  value: ye,
                                  onChange: (o) => we(o.target.value)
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
                                  value: Ae,
                                  onChange: (o) => je(o.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              Ie,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: Ie,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (o) => pe(Number(o.target.value))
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
                                  checked: H.bloom.enabled,
                                  onChange: (o) => ue((R) => ({
                                    ...R,
                                    bloom: { ...R.bloom, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                H.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            H.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: H.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (o) => ue((R) => ({
                                  ...R,
                                  bloom: { ...R.bloom, intensity: Number(o.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: H.glitch.enabled,
                                  onChange: (o) => ue((R) => ({
                                    ...R,
                                    glitch: { ...R.glitch, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(H.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            H.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: H.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (o) => ue((R) => ({
                                  ...R,
                                  glitch: { ...R.glitch, intensity: Number(o.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: H.noise.enabled,
                                  onChange: (o) => ue((R) => ({
                                    ...R,
                                    noise: { ...R.noise, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(H.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            H.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: H.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (o) => ue((R) => ({
                                  ...R,
                                  noise: { ...R.noise, opacity: Number(o.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: H.depthOfField.enabled,
                                  onChange: (o) => ue((R) => ({
                                    ...R,
                                    depthOfField: {
                                      ...R.depthOfField,
                                      enabled: o.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                H.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            H.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: H.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (o) => ue((R) => ({
                                  ...R,
                                  depthOfField: {
                                    ...R.depthOfField,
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
                                  checked: H.vignette.enabled,
                                  onChange: (o) => ue((R) => ({
                                    ...R,
                                    vignette: { ...R.vignette, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(H.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            H.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: H.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (o) => ue((R) => ({
                                  ...R,
                                  vignette: { ...R.vignette, darkness: Number(o.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: H.godRays.enabled,
                                  onChange: (o) => ue((R) => ({
                                    ...R,
                                    godRays: { ...R.godRays, enabled: o.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                H.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            H.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: H.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (o) => ue((R) => ({
                                  ...R,
                                  godRays: { ...R.godRays, exposure: Number(o.target.value) }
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
                                  const o = wt(Ee);
                                  $?.(r.id, {
                                    ...o.defaultScene,
                                    presetId: Ee,
                                    headline: oe.trim() || "ORCA STUDIO 3D",
                                    subtitle: ye,
                                    accentColor: Ae,
                                    cameraOrbitDeg: Ie,
                                    postprocessing: H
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: St.map((o) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ce === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${o.id}`,
                              onClick: () => Je(o.id),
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
                                value: h,
                                onChange: (o) => G(o.target.value)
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
                                  value: ke,
                                  onChange: (o) => Le(Math.max(40, Math.min(240, Number(o.target.value) || 120)))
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
                                  onChange: (o) => $e(o.target.value)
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
                                  r && A?.(r.id, Ce, {
                                    title: h.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: me,
                                    bpm: ke,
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
                                disabled: !r || !r.metadata?.programmaticMotion,
                                onClick: () => {
                                  r && V?.(r.id);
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
                              className: `aio-manim-readiness-badge ${i?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": i?.healthy ? "true" : "false",
                              title: i?.healthy ? `Manim ${i.version ?? ""} (${i.binaryPath ?? "manim"})` : i?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: i?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ft.map((o) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Se === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${o.id}`,
                              onClick: () => Xe(o.id),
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
                                value: le,
                                onChange: (o) => Pe(o.target.value)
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
                                  onChange: (o) => Ze(o.target.value)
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
                                  value: De,
                                  onChange: (o) => Ye(o.target.value)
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
                                  const o = yt(Se), R = qe.trim(), Vt = R ? [R, ...o.defaultScene.equations.slice(1)] : [...o.defaultScene.equations];
                                  k?.(r.id, {
                                    ...o.defaultScene,
                                    templateId: Se,
                                    title: le.trim() || o.defaultScene.title,
                                    subtitle: Fe,
                                    equations: Vt,
                                    accentColor: De,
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
                                  r && P?.(r.id);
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
                          onChange: (o) => ne(o.target.value),
                          children: _t.map((o) => /* @__PURE__ */ e.jsx("option", { value: o.id, children: o.name }, o.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !r,
                          onClick: () => {
                            r && E(r.id, Q);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    te && re && ze && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: ze.text,
                          onChange: (o) => S(te.id, re.id, {
                            ...ze,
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
}), Ka = {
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
  orcaConnection: b,
  orcaGroupTitle: p,
  discoveredBots: r,
  boundProjectPath: x,
  probing: w,
  onClose: y,
  onRecheckHost: _,
  onOpenOrcaApp: z,
  onImportTeam: u,
  onBindAndWatchProject: D,
  onCopyText: E
}) {
  const [O, U] = n.useState(null), [M, $] = n.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!s) return null;
  const N = l?.status ?? "not_installed", A = l?.installPluginCommand ?? Jt, V = x ?? b?.boundProjectPath ?? null, i = b?.liveSyncPhase ?? (V ? "watching" : "unbound"), k = r.filter((v) => v.origin === "orca_real_bot"), P = k.filter((v) => v.signals.explicitProjectBinding || v.linkState === "linked_ready"), S = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void z().then(U),
      children: "在 Orca 中打开"
    }
  ), Z = async () => {
    const v = await E(A);
    U(
      v ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${A}`
    );
  }, I = async () => {
    let v = V;
    if (v || (v = await D()), !v) return;
    const F = v, Q = ea({
      projectFilePath: F,
      projectName: t,
      userIntentZh: M.trim() || "请四位 Bot 协同优化当前视频工程"
    }), ne = await E(Q);
    U(
      ne ? `已复制多 Bot 协作指令（已嵌入工程路径：${F}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": N,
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
              onClick: y,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: A }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void Z(),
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
              onClick: _,
              children: w ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        N === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            S,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: w,
                onClick: _,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: A }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void Z(),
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
              onClick: _,
              children: w ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        N === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: P.length > 0 ? Ka[i] ?? i : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${k.length} 位本机/远端真实 Bot` }),
          p?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: a === "zh-CN" ? `已绑定 Orca 协作群「${p}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${p}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          P.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: P.map((v) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: v.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: v.isRemoteHost ? `远端 · ${v.hostLabel ?? v.server?.name ?? v.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: v.paused ? "暂停" : v.linkState === "linked_ready" && l?.runtimeReachable ? "在线" : "待命" })
          ] }, v.botId)) }),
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
                value: M,
                onChange: (v) => $(v.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            S,
            P.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: u, children: "导入 Orca 团队" }),
            !V && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  D().then((v) => {
                    v && U(`已绑定并开启 Live Sync：${v}`);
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
                onClick: () => void I(),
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
const Ga = {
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
}, Ft = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|INVALID_REMOTE_PROJECT|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Bs(s, a) {
  return Bt(s, a, "zh-CN");
}
function Bt(s, a, t = "zh-CN") {
  const l = t === "zh-CN", b = s instanceof Error ? s.message : typeof s == "string" ? s : s != null ? String(s) : "", p = `${a ?? ""} ${b}`.replace(/`/g, "").trim(), r = p.toUpperCase(), x = p.toLowerCase();
  if (r.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return l ? "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。" : "This project is inside a broad system or user directory (Documents, Desktop, or Downloads). Save it into a dedicated project subfolder before syncing.";
  if (r.includes("UNTRUSTED_REPO_PATH") || r.includes("UNAUTHORIZED_PATH"))
    return l ? "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。" : "The current project path is not locally authorized. Complete Step 1: Save Isolated Project Folder first, then sync with GitHub.";
  if (r.includes("SANDBOX_VIOLATION"))
    return l ? "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。" : "Security check blocked an untrusted path, symlink, prototype-polluting payload, or remote URL. Use an isolated project folder and a standard GitHub HTTPS repository.";
  if (r.includes("INVALID_REMOTE_PROJECT"))
    return l ? "远端工程文件 (project.ovs.json) 格式无效或未通过完整性校验，已安全拦截拉取，本机工程未受影响。" : "Remote project.ovs.json failed JSON, schema, or invariant validation. Pull was safely aborted and your local project was left untouched.";
  if (r.includes("MEDIA_BINARY_TOO_LARGE"))
    return l ? "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。" : "Blocked media or binary file(s) exceeding 5 MiB from entering Git history. Keep large assets excluded via .gitignore.";
  if (r.includes("AUTH_REQUIRED") || x.includes("not logged into any github hosts") || x.includes("github cli not authenticated"))
    return l ? "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。" : "Local GitHub CLI authentication is required. Run gh auth login in your terminal and retry; Workbench never collects plaintext tokens.";
  if (r.includes("REMOTE_CONFLICT") || x.includes("non-fast-forward") || x.includes("fetch first") || x.includes("updates were rejected") || x.includes("failed to push some refs"))
    return l ? "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。" : "Remote repository has conflicting commits and push was safely aborted (force-push is forbidden). Pull and smart-merge first, or create a variant branch.";
  if (r.includes("INVALID_REPO_SLUG"))
    return l ? "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。" : "Invalid repository slug. Enter a standard owner/repo (e.g. IcestoneTech/brand-promo-project).";
  if (r.includes("INVALID_BRANCH_NAME"))
    return x.includes("directly from") || x.includes("create a variant branch") ? l ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "Cannot open a review PR directly from the main branch. Create a variant branch first." : l ? "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。" : "Invalid branch name. Use letters, numbers, slashes, or hyphens (e.g. variant/warm-cut), without spaces or a leading hyphen.";
  if (r.includes("NOTHING_TO_COMMIT"))
    return l ? "当前工程与上次提交完全一致，暂时没有需要提交的新改动。" : "No new lightweight project changes to commit since the last snapshot.";
  if (r.includes("NOT_A_GIT_REPO"))
    return l ? "当前工程目录尚未初始化 Git 仓库，请先开启本地版本历史或关联远程仓库。" : "This project folder is not a Git repository yet. Enable local version history or connect a remote repository first.";
  if (r.includes("ETIMEDOUT") || r.includes("ECONNREFUSED") || x.includes("timed out") || x.includes("timeout") || x.includes("could not resolve host") || x.includes("failed to connect") || x.includes("network"))
    return l ? "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。" : "GitHub connection timed out or is unreachable. Check your network or proxy settings and retry.";
  if (r.includes("GH_COMMAND_FAILED") || r.includes("GIT_COMMAND_FAILED"))
    return x.includes("尚未绑定 github 远程仓库") ? l ? "尚未绑定 GitHub 远程仓库，请先选择或新建远程仓库。" : "No GitHub remote repository is connected yet. Select or create a repository first." : l ? "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。" : "GitHub sync did not complete. Verify gh auth login and repository write permissions, then retry.";
  const w = b.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !w || Ft.test(w) ? l ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : "GitHub sync did not complete. Save an isolated project folder, verify gh auth login, and retry." : w;
}
function Ve(s, a, t = "zh-CN") {
  const l = a.repoSlug.trim(), b = a.commitMessage.trim(), p = a.branchName.trim(), r = {
    ...a.conflictPreference ? { conflictPreference: a.conflictPreference } : {},
    ...a.keepConflictCopyTimeline !== void 0 ? { keepConflictCopyTimeline: a.keepConflictCopyTimeline } : {}
  };
  switch (s) {
    case "init_backup":
      return {
        ...b ? { commitMessage: b } : {},
        ...l ? { repoFullName: l } : {}
      };
    case "connect_repo":
      return {
        ...l ? { repoFullName: l } : {},
        ...b ? { commitMessage: b } : {},
        ...r
      };
    case "commit_version":
    case "sync_smart":
      return {
        ...b ? { commitMessage: b } : {},
        ...r
      };
    case "pull_remote":
      return {
        ...r
      };
    case "create_variant_branch":
      return {
        branchName: p || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: b || (t === "zh-CN" ? "剪辑方案评审 PR" : "Editing variant review PR")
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
function Rt(s, a = !0) {
  const t = Date.parse(s);
  if (!Number.isFinite(t)) return "";
  try {
    return new Date(t).toLocaleString(a ? "zh-CN" : "en-US", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return s.slice(0, 16);
  }
}
function Us({
  open: s,
  locale: a,
  githubBinding: t,
  boundProjectPath: l,
  projectId: b,
  projectName: p,
  activeTimelineName: r,
  accountContext: x,
  accountLoading: w = !1,
  versionHistory: y,
  historyLoading: _ = !1,
  autoCheckpointEnabled: z = !0,
  busy: u,
  statusMessage: D,
  onClose: E,
  onBindProject: O,
  onRefreshContext: U,
  onCopyText: M,
  onOpenExternalUrl: $,
  onToggleAutoCheckpoint: N,
  onRollbackVersion: A,
  onRunAction: V
}) {
  const i = a === "zh-CN", k = r ? i ? `更新「${r}」时间轴` : `Update "${r}" timeline` : i ? "保存当前剪辑版本" : "Save current editing version", [P, S] = n.useState(t?.repoFullName ?? ""), [Z, I] = n.useState(""), [v, F] = n.useState("all"), [Q, ne] = n.useState(!1), [se, q] = n.useState("variant/warm-cut"), [J, f] = n.useState(k), [L, Y] = n.useState(!1), [K, ae] = n.useState("existing"), [X, ve] = n.useState(""), [fe, ie] = n.useState(() => zt(p)), [T, ee] = n.useState(!1), [_e, be] = n.useState(null), [xe, Ee] = n.useState("prefer_local"), [j, oe] = n.useState(!1), ce = n.useRef(t?.repoFullName), ye = `${b ?? ""}\0${l ?? ""}`, we = n.useRef(ye), Ae = n.useRef(!1);
  n.useEffect(() => {
    we.current !== ye && (we.current = ye, ce.current = null, S(""), I(""), F("all"), ne(!1), ie(zt(p)), be(null), Y(!1), ae("existing"));
  }, [ye, p]), n.useEffect(() => {
    s && !Ae.current && (U?.({ fetchRemote: !0 }), be(null)), Ae.current = s;
  }, [s, U]), n.useEffect(() => {
    L || f(k);
  }, [L, k]), n.useEffect(() => {
    const C = t?.repoFullName;
    C && C !== ce.current && (ce.current = C, S((le) => le.trim().length === 0 ? C : le));
  }, [t?.repoFullName, ye]);
  const je = n.useMemo(() => {
    const C = [];
    x?.login && C.push(x.login);
    for (const le of x?.orgs ?? [])
      le && !C.includes(le) && C.push(le);
    for (const le of x?.repos ?? []) {
      const Pe = le.nameWithOwner.split("/")[0]?.trim();
      Pe && !C.includes(Pe) && C.push(Pe);
    }
    return C;
  }, [x?.login, x?.orgs, x?.repos]);
  n.useEffect(() => {
    !X && je[0] && ve(je[0]);
  }, [X, je]), n.useEffect(() => {
    v !== "all" && !je.includes(v) && F("all");
  }, [je, v]);
  const Ie = x?.repos ?? [], pe = n.useMemo(() => {
    const C = Z.trim().toLowerCase();
    return Ie.filter((le) => v !== "all" && (le.nameWithOwner.split("/")[0] ?? "") !== v ? !1 : C ? le.nameWithOwner.toLowerCase().includes(C) || (le.description?.toLowerCase().includes(C) ?? !1) : !0).slice(0, 50);
  }, [Ie, Z, v]);
  if (!s) return null;
  const H = t?.status ?? "not_connected", ue = !!t?.repoFullName, ge = t?.aheadCount ?? 0, Ce = t?.behindCount ?? 0, c = !!t?.diverged, h = ue && (H === "bound_clean" || H === "dirty_changes" || H === "syncing" || H === "error"), G = !!(y?.isGitRepo || t?.lastCommitSha), me = P.trim(), Re = Et(me), ke = t?.pendingChangeSummary ?? [], Le = ke.length > 0 || H === "dirty_changes" || H === "error" || c || ge > 0, he = {
    repoSlug: P,
    commitMessage: J,
    branchName: se,
    conflictPreference: xe,
    keepConflictCopyTimeline: j
  }, $e = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, Ne = D ? Ft.test(D) ? Bt(D, void 0, a) : D.replace(/`/g, "") : null, Se = (C) => {
    $ && $(C);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": i ? "云端备份与多人同步" : "Cloud Backup & Team Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": H,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: i ? "云端备份与多人同步" : "Cloud Backup & Team Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !ue && H === "bound_clean" ? i ? "本机版本历史已开启" : "Local version history enabled" : !ue && H === "dirty_changes" ? i ? "有本机修改待保存备份" : "Local edits ready to back up" : c ? i ? "本机与云端均有新修改，需智能合并" : "Local & cloud both edited — smart merge ready" : Ce > 0 && H === "bound_clean" ? i ? `云端有 ${Ce} 个新版本可拉取` : `${Ce} cloud update(s) ready to pull` : H === "dirty_changes" && ge > 0 && ke.length === 0 ? i ? `有 ${ge} 个本机版本待上传` : `${ge} local version(s) pending upload` : i ? Ga[H] ?? H : Wa[H] ?? H })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": i ? "关闭" : "Close",
              onClick: E,
              children: "×"
            }
          )
        ] }),
        H === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: i ? "需要本机 GitHub CLI 认证" : "Local GitHub CLI Sign-In Required" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: t?.authGuidanceText && (i || !/[\u4e00-\u9fff]/.test(t.authGuidanceText)) ? t.authGuidanceText.replace(/`/g, "") : i ? "请在终端运行 gh auth login 完成官方登录。工作台绝不采集、输入或保存任何明文 Token。" : "Run gh auth login in your terminal to sign in officially. Workbench never collects, inputs, or stores plaintext tokens." }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-cmd-box", children: /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }) }),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "github-copy-login-cmd",
                    onClick: () => M?.("gh auth login"),
                    children: i ? "复制登录命令" : "Copy Login Command"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-recheck-auth-btn",
                    disabled: u || w,
                    onClick: () => U?.({ fetchRemote: !0 }),
                    children: i ? "重新检测登录状态" : "Recheck Sign-In Status"
                  }
                )
              ] })
            ]
          }
        ),
        l && H !== "auth_required" && !h && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? "工程目录" : "Project Folder" }),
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
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? "本机备份" : "Local Snapshot" }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              i ? "版本 " : "v ",
              /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: t.lastCommitSha.slice(0, 10) })
            ] })
          ] })
        ] }),
        !l && H !== "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-onboarding-card aio-github-guide",
            "data-testid": "github-two-step-guide",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: i ? "第一步：保存独立工程目录" : "Step 1: Save Isolated Project Folder" }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: i ? "将工程保存到专属文件夹，自动配置 .gitignore 排除大型媒体文件并开启实时同步。" : "Save your project into a dedicated folder to auto-configure .gitignore (excluding large media) and enable live sync." }),
                O && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: u,
                    onClick: () => void O(),
                    children: u ? i ? "正在打开保存框…" : "Opening save dialog…" : i ? "保存独立工程目录" : "Save Project Folder"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: i ? "第二步：连接或创建 GitHub 仓库" : "Step 2: Connect or Create GitHub Repo" }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: i ? "保存完成后，选择已有仓库或一键新建私有仓库并推送当前时间轴版本。" : "After saving, choose an existing repository or create a new private repo in one click and push your current timeline." })
              ] })
            ]
          }
        ),
        !h && H !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
          (w || x == null) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-loading", children: [
            /* @__PURE__ */ e.jsx(dt, {}),
            /* @__PURE__ */ e.jsx("span", { children: i ? "正在读取 GitHub 账号与仓库列表…" : "Loading GitHub account and repositories…" })
          ] }),
          x?.status === "authenticated" && x.login && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-badge", children: [
            /* @__PURE__ */ e.jsx(dt, {}),
            /* @__PURE__ */ e.jsx("span", { children: i ? `已登录：${x.login}` : `Signed in: ${x.login}` }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? `已加载 ${Ie.length} 个仓库` : `${Ie.length} repo(s) loaded` }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-refresh-repos",
                disabled: u || w,
                onClick: () => U?.(),
                children: i ? "刷新仓库" : "Refresh Repos"
              }
            )
          ] }),
          !w && x != null && (x.status !== "authenticated" || !!x.messageZh) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-error", "data-testid": "github-account-error-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: x.messageZh && (i || !/[\u4e00-\u9fff]/.test(x.messageZh)) ? x.messageZh.replace(/`/g, "") : i ? "GitHub 账号或仓库列表加载失败，请点击重试。" : "Failed to load GitHub account or repositories. Please retry." }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-retry-repos",
                disabled: u || w,
                onClick: () => U?.(),
                children: i ? "重试加载仓库" : "Retry Loading Repos"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "aio-tool-segmented",
              role: "tablist",
              "aria-label": i ? "关联方式" : "Connection mode",
              children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": K === "existing",
                    className: `aio-tool-btn ${K === "existing" ? "aio-tool-active" : ""}`,
                    "data-testid": "github-tab-existing",
                    onClick: () => ae("existing"),
                    children: i ? "关联已有仓库" : "Connect Existing Repo"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": K === "new_private",
                    className: `aio-tool-btn ${K === "new_private" ? "aio-tool-active" : ""}`,
                    "data-testid": "github-tab-new-private",
                    onClick: () => ae("new_private"),
                    children: i ? "一键新建私有仓库" : "Create Private Repo"
                  }
                )
              ]
            }
          ),
          K === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            Ie.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              je.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-owner-filters", "data-testid": "github-owner-filters", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${v === "all" ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": "github-owner-filter-all",
                    onClick: () => F("all"),
                    children: i ? "全部" : "All"
                  }
                ),
                je.map((C) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${v === C ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": `github-owner-filter-${C}`,
                    onClick: () => F(C),
                    children: C
                  },
                  C
                ))
              ] }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-repo-input",
                  placeholder: i ? "搜索并筛选已有仓库…" : "Search and filter existing repos…",
                  value: Z,
                  onChange: (C) => {
                    const le = C.target.value;
                    I(le), Et(le) && S(le.trim());
                  }
                }
              ),
              pe.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: pe.map((C) => {
                const le = me === C.nameWithOwner;
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-repo-item ${le ? "aio-github-repo-item-selected" : ""}`,
                    "data-testid": `github-repo-item-${C.nameWithOwner}`,
                    onClick: () => S(C.nameWithOwner),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-github-repo-main", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-name", children: [
                          le ? "✓ " : "",
                          C.nameWithOwner
                        ] }),
                        C.description && /* @__PURE__ */ e.jsx("span", { className: "aio-github-repo-desc", title: C.description, children: C.description })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "badge", children: C.isPrivate ? i ? "私有" : "Private" : i ? "公开" : "Public" }),
                        C.updatedAt && /* @__PURE__ */ e.jsx("span", { children: Rt(C.updatedAt, i) })
                      ] })
                    ]
                  },
                  C.nameWithOwner
                );
              }) }) : /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", "data-testid": "github-repo-filter-empty", children: i ? "未找到匹配的仓库，可切换筛选或手动输入仓库标识。" : "No matching repositories found. Change filters or enter owner/repo manually." })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-manual-fallback", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-link-btn aio-github-manual-toggle",
                  "data-testid": "github-manual-repo-toggle",
                  onClick: () => ne((C) => !C),
                  children: Q ? i ? "收起手动输入" : "Hide manual input" : i ? "找不到目标仓库？手动输入 owner/repo" : "Can't find your repo? Enter owner/repo manually"
                }
              ),
              Q && /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-manual-repo-input",
                  placeholder: i ? "输入 owner/repo（例如 IcestoneTech/brand-promo）" : "Enter owner/repo (e.g. IcestoneTech/brand-promo)",
                  value: P,
                  onChange: (C) => S(C.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-github-selected-preview", "data-testid": "github-selected-repo-preview", children: Re ? /* @__PURE__ */ e.jsxs("span", { children: [
              i ? "已选仓库：" : "Selected repo: ",
              /* @__PURE__ */ e.jsx("code", { children: me })
            ] }) : /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Ie.length > 0 ? i ? "请在上方列表点击选择仓库" : "Select a repository from the list above" : i ? "请先重试加载仓库，或展开手动输入 owner/repo" : "Retry loading repositories, or enter owner/repo manually" }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: u || !Re,
                  onClick: () => V(
                    "connect_repo",
                    Ve("connect_repo", he, a)
                  ),
                  children: i ? "关联并同步" : "Connect & Sync"
                }
              ),
              !G && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-init-backup",
                  disabled: u,
                  onClick: () => V(
                    "init_backup",
                    Ve("init_backup", he, a)
                  ),
                  children: i ? "仅初始化本地备份" : "Init Local Backup Only"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", "data-testid": "github-new-private-panel", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-new-repo-row", children: [
              je.length > 0 ? /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  value: X || je[0],
                  onChange: (C) => ve(C.target.value),
                  children: je.map((C) => /* @__PURE__ */ e.jsx("option", { value: C, children: C }, C))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: i ? "owner / 组织名" : "owner / org",
                  value: X,
                  onChange: (C) => ve(C.target.value)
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
                  value: fe,
                  onChange: (C) => ie(C.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-connect-repo",
                disabled: u || !fe.trim(),
                onClick: () => {
                  const C = (X || je[0] || "").trim(), le = fe.trim(), Pe = C ? `${C}/${le}` : le;
                  V("connect_repo", {
                    repoFullName: Pe,
                    visibility: "private",
                    commitMessage: J.trim() || k
                  });
                },
                children: i ? "一键新建私有仓库并同步" : "Create Private Repo & Sync"
              }
            )
          ] })
        ] }),
        h && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connected-panel", "data-testid": "github-connected-card", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
            l && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? "工程目录" : "Project Folder" }),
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
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? "仓库" : "Repository" }),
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
                ) : /* @__PURE__ */ e.jsx("span", { children: t?.repoFullName ?? (i ? "未关联" : "Not connected") })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? "分支" : "Branch" }),
              /* @__PURE__ */ e.jsx("span", { className: "badge", "data-testid": "github-branch-name", children: t?.branch ?? "main" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? "同步状态" : "Sync Status" }),
              /* @__PURE__ */ e.jsx("span", { "data-testid": "github-dirty-count", children: c ? i ? "本机与云端均有新修改（支持智能合并）" : "Local & cloud diverged (smart merge ready)" : ke.length > 0 ? i ? `${ke.length} 处修改待同步` : `${ke.length} edit(s) pending sync` : ge > 0 && Ce > 0 ? i ? `本机待上传 ${ge} 版 / 云端有 ${Ce} 版更新` : `${ge} ahead / ${Ce} behind` : ge > 0 ? i ? `${ge} 个本机版本待上传云端` : `${ge} local version(s) ready to upload` : Ce > 0 ? i ? `云端有 ${Ce} 个更新可拉取` : `${Ce} cloud update(s) available` : ue ? i ? "已与云端保持同步" : "Synced with cloud" : i ? "本机版本历史已开启" : "Local version history enabled" })
            ] }),
            t?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? "当前版本" : "Current Version" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                i ? "版本 " : "v ",
                /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: t.lastCommitSha.slice(0, 10) })
              ] })
            ] }),
            t?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? "评审 PR" : "Review PR" }),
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
          ke.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-diff-preview", "data-testid": "github-diff-preview", children: [
            ke.slice(0, 4).map((C) => /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "• ",
              C
            ] }, C)),
            ke.length > 4 && /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: i ? `…其余 ${ke.length - 4} 项` : `…and ${ke.length - 4} more` })
          ] }),
          (c || H === "error") && /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "aio-github-guide",
              "data-testid": "github-conflict-preference-panel",
              children: [
                /* @__PURE__ */ e.jsx("strong", { style: { fontSize: "12px" }, children: i ? "多人同改一处镜头时的合并偏好" : "When the same shot changed on both sides" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", style: { marginTop: "6px" }, children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-compact ${xe === "prefer_local" ? "btn-primary" : "btn-secondary"}`,
                      "data-testid": "github-conflict-prefer-local",
                      "aria-pressed": xe === "prefer_local",
                      onClick: () => Ee("prefer_local"),
                      children: i ? "同一镜头以本机修改为准" : "Keep Local Shot Edit"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-compact ${xe === "prefer_remote" ? "btn-primary" : "btn-secondary"}`,
                      "data-testid": "github-conflict-prefer-remote",
                      "aria-pressed": xe === "prefer_remote",
                      onClick: () => Ee("prefer_remote"),
                      children: i ? "同一镜头以云端版本为准" : "Use Cloud Shot Edit"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-github-checkpoint-toggle", style: { marginTop: "6px" }, children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      "data-testid": "github-keep-conflict-copy-toggle",
                      checked: j,
                      onChange: (C) => oe(C.target.checked)
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { children: i ? "同时将另一版保留为备份时间轴标签" : "Also keep the other version as a backup timeline tab" })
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
                "aria-label": i ? "版本说明" : "Version note",
                value: J,
                onChange: (C) => {
                  Y(!0), f(C.target.value);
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
                    const C = c ? "sync_smart" : "commit_version";
                    V(
                      C,
                      Ve(C, he)
                    );
                  },
                  children: u ? i ? "正在同步…" : "Syncing…" : c ? i ? "一键智能合并并同步" : "Smart Merge & Sync" : i ? "一键智能同步" : "Smart Sync Now"
                }
              ),
              ue && /* @__PURE__ */ e.jsx(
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
                  children: i ? "拉取云端更新" : "Pull Cloud Updates"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-refresh-status-btn",
                  disabled: u,
                  onClick: () => U?.({ fetchRemote: !0 }),
                  children: i ? "检查云端更新" : "Check Cloud Updates"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-clean-row", "data-testid": "github-clean-state", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Ce > 0 ? i ? `云端有 ${Ce} 个新版本` : `${Ce} cloud update(s) ready` : i ? "当前已是最新版本" : "Already up to date" }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              ue && /* @__PURE__ */ e.jsx(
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
                  children: i ? "拉取云端更新" : "Pull Cloud Updates"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-refresh-status-btn",
                  disabled: u,
                  onClick: () => U?.({ fetchRemote: !0 }),
                  children: i ? "检查云端更新" : "Check Cloud Updates"
                }
              ),
              $e && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-view-remote-btn",
                  onClick: () => Se($e),
                  children: i ? "打开云端仓库" : "View Remote"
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
                "aria-expanded": T,
                onClick: () => ee((C) => !C),
                children: /* @__PURE__ */ e.jsxs("span", { children: [
                  i ? "团队多方案与高级选项" : "Team Variants & Advanced Options",
                  " ",
                  T ? "▴" : "▾"
                ] })
              }
            ),
            T && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-advanced-body", "data-testid": "github-advanced-drawer", children: [
              /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                /* @__PURE__ */ e.jsx("span", { children: i ? "变体分支名" : "Variant Branch" }),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "github-branch-input",
                    value: se,
                    onChange: (C) => q(C.target.value)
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
                      Ve("create_variant_branch", he, a)
                    ),
                    children: i ? "新建剪辑变体分支" : "Create Variant Branch"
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
                      Ve("open_review_pr", he, a)
                    ),
                    children: i ? "发起团队评审 PR" : "Open Review PR"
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
                      Ve("init_backup", he, a)
                    ),
                    children: i ? "初始化本地备份" : "Init Local Backup"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                /* @__PURE__ */ e.jsx("span", { children: i ? "切换/重新绑定仓库 (owner/repo)" : "Switch / Rebind Repo (owner/repo)" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      "data-testid": "github-repo-input",
                      value: P,
                      onChange: (C) => S(C.target.value)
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
                        Ve("connect_repo", he, a)
                      ),
                      children: i ? "绑定" : "Bind"
                    }
                  )
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-section", "data-testid": "github-version-history", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-head", children: [
            /* @__PURE__ */ e.jsx("strong", { children: i ? "历史版本与一键找回" : "Version History & Restore" }),
            N && /* @__PURE__ */ e.jsxs("label", { className: "aio-github-checkpoint-toggle", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  "data-testid": "github-auto-checkpoint-toggle",
                  checked: z,
                  onChange: (C) => N(C.target.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: i ? "AI 改片前自动保存历史备份" : "Auto-backup before AI edits" })
            ] })
          ] }),
          y?.isGitRepo ? y.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: i ? "暂无历史版本记录" : "No saved versions yet" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: y.commits.map((C) => {
            const le = _e === C.sha;
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: `aio-github-history-item ${C.isHead ? "aio-github-history-item-head" : ""}`,
                "data-testid": `github-history-item-${C.shortSha}`,
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-github-history-subject", title: C.subject, children: C.subject }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-badges", children: [
                      C.isHead && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: i ? "当前版本" : "Current" }),
                      C.isAutoCheckpoint && /* @__PURE__ */ e.jsx("span", { className: "badge badge-tech", children: i ? "Agent 自动快照" : "Agent Auto-Snapshot" }),
                      C.isRollback && /* @__PURE__ */ e.jsx("span", { className: "badge", children: i ? "回滚" : "Rollback" })
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-meta", children: [
                    /* @__PURE__ */ e.jsx("code", { children: C.shortSha }),
                    /* @__PURE__ */ e.jsx("span", { children: Rt(C.committedAtIso, i) }),
                    !C.isHead && A && !le && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${C.shortSha}`,
                        disabled: u,
                        onClick: () => be(C.sha),
                        children: i ? "恢复到此版本" : "Restore This Version"
                      }
                    )
                  ] }),
                  le && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${C.shortSha}`, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: i ? "确认恢复到此版本？当前改动会先自动存为保护快照，不会丢失任何音视频素材" : "Restore this version? Your current edits are automatically saved as a protective snapshot first, preserving all media assets." }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `github-rollback-confirm-${C.shortSha}`,
                          disabled: u,
                          onClick: () => {
                            be(null), A?.(C.sha);
                          },
                          children: i ? "确认恢复" : "Confirm Restore"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `github-rollback-cancel-${C.shortSha}`,
                          onClick: () => be(null),
                          children: i ? "取消" : "Cancel"
                        }
                      )
                    ] })
                  ] })
                ]
              },
              C.sha
            );
          }) }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-empty", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: _ ? i ? "正在读取历史版本…" : "Loading version history…" : i ? "开启本机版本历史后，AI 每次改片前将自动保存可随时恢复的历史备份。" : "Enable local version history to auto-save recoverable backups before AI edits." }),
            l && !_ && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-enable-local-history-btn",
                disabled: u,
                onClick: () => V("init_backup", {
                  commitMessage: i ? "初始化本机版本历史" : "Initialize local version history"
                }),
                children: i ? "开启本机版本历史" : "Enable Local Version History"
              }
            )
          ] })
        ] }),
        Ne && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: Ne
          }
        )
      ]
    }
  );
}
function Zs({
  open: s,
  locale: a,
  revision: t,
  invariantsValid: l,
  boundProjectPath: b,
  diagnostics: p,
  statusNote: r,
  onClose: x,
  onOpenProjectFile: w,
  onNewProject: y,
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
              onClick: x,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          y && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: y,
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
                x(), u();
              },
              children: "模型与密钥设置"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: b ?? "未保存到磁盘" })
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
          p && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: p.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: p.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                p.platform,
                " / ",
                p.arch
              ] })
            ] })
          ] })
        ] }),
        r && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: r })
      ]
    }
  ) : null;
}
const qa = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], pt = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Ya(s, a = "timeline") {
  const t = s.normalize("NFC").replace(/\.\.+/g, "-").replace(/[\\/:*?"<>|\u0000-\u001f\s]+/g, "-").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 48);
  return t || a.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "timeline";
}
function Vs({
  project: s,
  open: a,
  initialFormat: t = "otio",
  manifests: l = s.exportManifests,
  outputDir: b = ".work/renders",
  overlayAssets: p,
  captureOverlayAssets: r,
  provider: x,
  onClose: w,
  onPlanExport: y,
  hostAdapter: _
}) {
  const [z, u] = n.useState(t), [D, E] = n.useState(!0), [O, U] = n.useState(!0), [M, $] = n.useState(
    "relative"
  ), [N, A] = n.useState("h264_videotoolbox"), [V, i] = n.useState(!1), [k, P] = n.useState("mp4"), [S, Z] = n.useState(null), [I, v] = n.useState(!1), [F, Q] = n.useState(!1), [ne, se] = n.useState(""), [q, J] = n.useState(), f = n.useRef(), L = z === "local-render", Y = !!_?.runLocalFfmpegExport, K = L ? _?.runLocalFfmpegExport : void 0, ae = va(s, a && K ? _?.resolveMediaPlaybackUrl : void 0), [X, ve] = n.useState(), fe = X === s.revision;
  n.useEffect(() => {
    ve(void 0), J(void 0);
  }, [a, s.id, L]);
  const ie = ae.pending || ae.empty || !!ae.missing.length && !fe, T = N === "prores_ks" ? "mov" : k, ee = ta(s), _e = aa(s), be = ee.find((h) => h.id === _e) ?? ee[0], xe = fa(be), Ee = ya(s.settings.width, s.settings.height), j = ee.length > 1 ? `-${Ya(be.name, be.id)}` : "", oe = n.useMemo(() => ({
    videoCodec: N,
    container: T,
    audioCodec: N === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${s.revision}${j}.${T}`
  }), [T, s.revision, j, N]), ce = N === "prores_ks" && V, ye = n.useMemo(
    () => ja(s, z, {
      otio: { includeTakeCandidates: D },
      fcpxml: { includeSubtitles: O, mediaPathMode: M },
      localRender: oe,
      alphaMode: ce ? "straight" : "none",
      outputDir: b,
      overlayAssets: p,
      // Only the main process can supply authorized media and temporary stills.
      provider: K ? null : x
    }),
    [
      s,
      z,
      K,
      D,
      O,
      M,
      oe,
      ce,
      b,
      p,
      x
    ]
  ), [we, Ae] = n.useState(
    null
  ), [je, Ie] = n.useState(!1);
  n.useEffect(() => {
    if (!a || K || z !== "local-render" || !r || p) {
      Ae(null), Ie(!1);
      return;
    }
    let h = !1;
    const G = typeof AbortController < "u" ? new AbortController() : null;
    return Ae(null), Ie(!0), Na(s, z, {
      otio: { includeTakeCandidates: D },
      fcpxml: { includeSubtitles: O, mediaPathMode: M },
      localRender: oe,
      alphaMode: ce ? "straight" : "none",
      outputDir: b,
      captureOverlayAssets: r,
      ...G ? { signal: G.signal } : {},
      provider: x
    }).then((me) => {
      h || G?.signal.aborted || Ae(me);
    }).catch(() => {
      h || G?.signal.aborted || Ae(null);
    }).finally(() => {
      h || G?.signal.aborted || Ie(!1);
    }), () => {
      h = !0, G?.abort();
    };
  }, [
    a,
    s,
    z,
    D,
    O,
    M,
    oe,
    K,
    ce,
    b,
    p,
    r,
    x
  ]);
  const pe = we ?? ye, H = n.useMemo(() => L ? Y && pe.mode === "stage-a-preview" ? [] : pe.warnings.filter(
    (h) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(h)
  ) : pe.warnings, [Y, L, pe.mode, pe.warnings]), ue = n.useMemo(() => {
    const { videoTracks: h, video: G, audio: me, anyAudioSolo: Re, clipVolumeDb: ke } = sa(s.tracks), Le = me.some((Ne) => Ne.mediaRef.kind !== "missing" && (ke[Ne.id] ?? 0) > -120), $e = !(Re && !h[0]?.solo) && G.some(
      (Ne) => Ne.mediaRef.kind !== "missing" && Ne.mediaRef.metadata?.hasAudio === !0 && (ke[Ne.id] ?? 0) > -120
    );
    return Le || $e;
  }, [s.tracks]);
  n.useEffect(() => _?.onLocalFfmpegExportProgress?.(({ jobId: h, percent: G }) => {
    f.current?.id === h && Number.isFinite(G) && Z((me) => me === null ? null : Math.max(me, Math.min(G, 100)));
  }), [_]);
  const ge = async () => {
    if (!(!y || F)) {
      Q(!0), se("");
      try {
        L ? (await y(z, {
          localRender: oe,
          alphaMode: ce ? "straight" : "none",
          outputDir: b,
          overlayAssets: p
        }), se("已生成离线导出方案。")) : await y(z);
      } catch {
        se("无法保存导出方案，请重试。");
      } finally {
        Q(!1);
      }
    }
  }, Ce = () => {
    f.current && (v(!0), f.current.abort.abort(), _?.cancelLocalFfmpegExport?.(f.current.id).catch(() => {
    }));
  }, c = async () => {
    if (!K || f.current || ie) return;
    const h = crypto.randomUUID(), G = new AbortController();
    f.current = { id: h, abort: G }, Z(0), J(void 0);
    try {
      const me = {
        ...oe,
        container: T,
        videoCodec: N,
        outputFileName: oe.outputFileName,
        audioCodec: oe.audioCodec,
        width: s.settings.width,
        height: s.settings.height,
        fps: s.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, Re = p ?? await r?.(s, me, { outputDir: b, signal: G.signal });
      G.signal.throwIfAborted(), J(await K({
        jobId: h,
        project: s,
        spec: me,
        overlayAssets: Re,
        includeSubtitles: O,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: fe && !!ae.missing.length,
        alphaMode: ce ? "straight" : "none"
      }));
    } catch (me) {
      J(G.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: me instanceof Error ? me.message : "导出失败。" });
    } finally {
      f.current = void 0, Z(null), v(!1);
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
                      Ee,
                      " ·",
                      " ",
                      s.settings.width,
                      " × ",
                      s.settings.height,
                      " ·",
                      " ",
                      s.settings.fps,
                      " 帧/秒 · ",
                      xe.toFixed(1),
                      "s · 版本 ",
                      s.revision,
                      " ·",
                      " ",
                      l.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    je && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${K && ie ? "" : pe.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: K && ie ? ae.pending ? "检查素材" : "待绑定素材" : pe.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    w && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: w,
                        disabled: S !== null,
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
                children: Ca.map((h) => {
                  const G = h.format === z;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": G,
                      className: `btn ${G ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        u(h.format), se("");
                      },
                      disabled: S !== null || F,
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
                        checked: D,
                        onChange: (h) => E(h.target.checked)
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
                          disabled: S !== null,
                          onChange: (h) => U(h.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    ae.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !ae.pending && !!ae.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        ae.missing.map((h) => h.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: fe,
                            disabled: S !== null,
                            onChange: (h) => ve(h.target.checked ? s.revision : void 0)
                          }
                        ),
                        " ",
                        ae.draftLabel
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
                          onChange: (h) => U(h.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: pt,
                          value: M,
                          onChange: (h) => $(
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
                  L && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: pt,
                          value: T,
                          disabled: N === "prores_ks" || S !== null,
                          onChange: (h) => P(h.target.value === "mov" ? "mov" : "mp4"),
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
                          style: pt,
                          value: N,
                          disabled: S !== null,
                          onChange: (h) => A(
                            h.target.value
                          ),
                          children: qa.map((h) => /* @__PURE__ */ e.jsx("option", { value: h.value, children: h.label }, h.value))
                        }
                      )
                    ] }),
                    N === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: V,
                          disabled: S !== null,
                          onChange: (h) => i(h.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !L && pe.metrics.map((h) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                h.label,
                ": ",
                h.value
              ] }, h.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                pe.fileName
              ] })
            ] }),
            (L && !Y || H.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  L && !Y && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  H.map((h, G) => /* @__PURE__ */ e.jsx("div", { children: h }, G))
                ]
              }
            ),
            L && !ue && /* @__PURE__ */ e.jsx(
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
            pe.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: L ? "导出参数无效，请检查项目和所选格式。" : pe.validationIssues.map((h, G) => /* @__PURE__ */ e.jsx("div", { children: h }, G))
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
                children: pe.content
              }
            ),
            K && S !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: S, max: 100 }),
              " ",
              S,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: I, onClick: Ce, children: I ? "正在取消…" : "取消导出" })
            ] }),
            K && q && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: q.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: `badge ${q.audioSilent || !q.hasAudio ? "" : "badge-ok"}`,
                  "data-testid": "export-audio-status-badge",
                  style: q.audioSilent || !q.hasAudio ? { background: "rgba(251, 191, 36, 0.16)", color: "var(--accent-amber, #fbbf24)" } : void 0,
                  children: q.audioSilent || !q.hasAudio ? "静音导出" : typeof q.audioMeanVolumeDb == "number" && Number.isFinite(q.audioMeanVolumeDb) ? `有声 · ${q.audioMeanVolumeDb.toFixed(1)} dB` : "有声"
                }
              ) }),
              q.audioWarning && /* @__PURE__ */ e.jsx("p", { style: { margin: "6px 0 0", fontSize: 12, color: "var(--accent-amber, #fbbf24)" }, children: q.audioWarning }),
              /* @__PURE__ */ e.jsx("p", { children: q.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (q.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                q.durationSeconds.toFixed(2),
                " 秒 · ",
                q.width,
                " × ",
                q.height
              ] }),
              _?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                _?.revealExportedFile?.(q.outputPath).catch((h) => {
                  J({ ok: !1, code: "REVEAL_FAILED", message: h instanceof Error ? h.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              q.audioSilent && /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "badge",
                  "data-testid": "export-audio-status-badge",
                  style: { background: "rgba(248, 113, 113, 0.16)", color: "var(--accent-danger, #f87171)", marginRight: 8 },
                  children: "导出拦截 · 音轨静音"
                }
              ),
              q.message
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: ne ? /* @__PURE__ */ e.jsx("span", { role: "status", children: ne }) : L ? Y ? "桌面端视频导出" : "离线导出方案" : `${pe.title} (${pe.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: K ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: ie || !pe.validationValid || S !== null,
                      onClick: () => void c(),
                      children: [
                        "导出 ",
                        T.toUpperCase()
                      ]
                    }
                  ) : y && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !pe.validationValid || F || je,
                      onClick: () => void ge(),
                      children: L ? "生成离线导出方案" : `生成 ${z.toUpperCase()} 导出方案`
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
function Hs({
  open: s,
  locale: a,
  activeClip: t,
  playhead: l,
  applying: b = !1,
  statusMessage: p,
  onClose: r,
  onApplySurgicalEdit: x
}) {
  const [w, y] = n.useState("relight"), [_, z] = n.useState(""), [u, D] = n.useState("local_ffmpeg"), [E, O] = n.useState("warm_rim"), [U, M] = n.useState("push_in"), [$, N] = n.useState(null);
  if (n.useEffect(() => {
    if (!s) return;
    N(null);
    const Z = (I) => {
      I.key === "Escape" && r();
    };
    return window.addEventListener("keydown", Z), () => window.removeEventListener("keydown", Z);
  }, [s, r]), !s) return null;
  const A = Math.max(1, l.rate || 24), V = t ? rt(t.timelineStart) : 0, i = t ? rt(t.sourceRange.duration) : 0, k = Math.max(
    0,
    Math.min(i, rt(l) - V)
  ), P = t?.takes ?? [], S = async () => {
    if (!t) {
      N(a === "zh-CN" ? "请先在时间轴选择一个视频片段。" : "Select a video clip first.");
      return;
    }
    const Z = _.trim();
    if (!Z) {
      N(a === "zh-CN" ? "请输入局部改片提示词。" : "Enter a surgical edit prompt.");
      return;
    }
    N(null), await x?.({
      clipId: t.id,
      timestampSec: Number((Math.round(k * A) / A).toFixed(3)),
      mode: w,
      prompt: Z,
      provider: u,
      ...w === "relight" ? { lightingPreset: E } : {},
      ...w === "camera_move" || w === "change_angle" ? { cameraMotionPreset: U } : {}
    });
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "aio-modal-backdrop",
      "data-testid": "editing-room-modal-backdrop",
      onClick: r,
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
          onClick: (Z) => Z.stopPropagation(),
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
                /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, color: "#94a3b8", marginTop: 2 }, children: t ? `${t.name} · @ ${k.toFixed(2)}s · ${a === "zh-CN" ? "无损附加 Take（原片 0 改动）" : "Non-destructive Take"}` : a === "zh-CN" ? "未选中片段" : "No clip selected" })
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "editing-room-close-btn",
                  onClick: r,
                  children: a === "zh-CN" ? "关闭" : "Close"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6 }, children: Xa.map((Z) => {
              const I = w === Z.id;
              return /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  "data-testid": `editing-room-mode-${Z.id}`,
                  "aria-pressed": I,
                  onClick: () => y(Z.id),
                  style: {
                    textAlign: "left",
                    padding: "7px 9px",
                    borderRadius: 8,
                    border: I ? "1px solid #38bdf8" : "1px solid rgba(51, 65, 85, 0.8)",
                    background: I ? "rgba(56, 189, 248, 0.16)" : "rgba(15, 23, 42, 0.7)",
                    color: I ? "#f8fafc" : "#cbd5e1",
                    cursor: "pointer",
                    fontSize: 12
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600 }, children: a === "zh-CN" ? Z.labelZh : Z.labelEn }),
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 10.5, color: "#94a3b8", marginTop: 2 }, children: Z.hintZh })
                  ]
                },
                Z.id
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
                    onChange: (Z) => D(Z.target.value),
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
              w === "relight" && /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#cbd5e1", display: "flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "布光预设" : "Lighting" }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    value: E,
                    onChange: (Z) => O(Z.target.value),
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
              (w === "camera_move" || w === "change_angle") && /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#cbd5e1", display: "flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "运镜预设" : "Motion" }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    value: U,
                    onChange: (Z) => M(Z.target.value),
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
                onChange: (Z) => z(Z.target.value),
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
            ($ || p) && /* @__PURE__ */ e.jsx(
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
                children: $ || p
              }
            ),
            P.length > 0 && /* @__PURE__ */ e.jsxs("div", { "data-testid": "editing-room-takes-list", style: { fontSize: 11.5, color: "#94a3b8" }, children: [
              /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600, color: "#cbd5e1", marginBottom: 4 }, children: a === "zh-CN" ? `候选 Takes (${P.length})` : `Takes (${P.length})` }),
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: P.slice(-4).map((Z) => /* @__PURE__ */ e.jsxs(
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
                    /* @__PURE__ */ e.jsx("span", { children: Z.label }),
                    /* @__PURE__ */ e.jsx("span", { children: Z.status })
                  ]
                },
                Z.id
              )) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 }, children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  onClick: r,
                  children: a === "zh-CN" ? "取消" : "Cancel"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "editing-room-apply-btn",
                  disabled: b || !t,
                  onClick: () => void S(),
                  children: b ? a === "zh-CN" ? "生成中…" : "Applying…" : a === "zh-CN" ? "生成局部改片 Take ($0.00)" : "Apply Surgical Take"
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
  const t = a[0] || "#38BDF8", l = a[1] || "#6366F1", b = a[2] || "#F59E0B";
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
    /* @__PURE__ */ e.jsx("circle", { cx: "716", cy: "308", r: "22", fill: b })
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
    /* @__PURE__ */ e.jsx("path", { d: "M 412 572 L 612 572 L 586 636 L 438 636 Z", fill: b }),
    /* @__PURE__ */ e.jsx("path", { d: "M 474 446 L 568 504 L 474 562 Z", fill: "#0A0D14" }),
    /* @__PURE__ */ e.jsx("circle", { cx: "512", cy: "214", r: "18", fill: b })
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
    /* @__PURE__ */ e.jsx("path", { d: "M 442 426 L 614 512 L 442 598 Z", fill: b }),
    /* @__PURE__ */ e.jsx("rect", { x: "220", y: "498", width: "28", height: "28", rx: "6", fill: t }),
    /* @__PURE__ */ e.jsx("rect", { x: "776", y: "498", width: "28", height: "28", rx: "6", fill: b })
  ] });
}
function Ks({
  open: s,
  locale: a,
  project: t,
  boundProjectPath: l = null,
  hostAdapter: b,
  initialTab: p = "brandkit",
  onClose: r,
  onApplyUpdatedProject: x,
  onRefreshResources: w
}) {
  const [y, _] = n.useState(p), [z, u] = n.useState(!1), [D, E] = n.useState(null), [O, U] = n.useState([]), [M, $] = n.useState(""), [N, A] = n.useState(""), [V, i] = n.useState("create-identity"), [k, P] = n.useState("akina_studio"), [S, Z] = n.useState("Inter"), [I, v] = n.useState("anamorphic_aperture_blade"), [F, Q] = n.useState([]), [ne, se] = n.useState({}), [q, J] = n.useState(() => t.name || "Akina Cinema Cut"), [f, L] = n.useState("4K Safe-Zone Edition"), [Y, K] = n.useState("1080p"), [ae, X] = n.useState(3), [ve, fe] = n.useState(["16:9", "9:16"]), [ie, T] = n.useState([]), [ee, _e] = n.useState({}), [be, xe] = n.useState(""), [Ee, j] = n.useState(!0), [oe, ce] = n.useState(null), ye = t.visualBible?.palette?.length ? t.visualBible.palette : ["#38BDF8", "#6366F1", "#F59E0B", "#0A0D14"];
  if (n.useEffect(() => {
    s && (_(p), E(null));
  }, [s, p]), n.useEffect(() => {
    if (!s) return;
    const c = (h) => {
      h.key === "Escape" && r();
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [s, r]), n.useEffect(() => {
    !s || !b || (y === "memory" && b.manageCreativeMemory && b.manageCreativeMemory({ action: "list" }).then((c) => {
      c.ok && Array.isArray(c.items) && U(c.items);
    }).catch(() => {
    }), y === "brandkit" && b.manageBrandkit && l && b.manageBrandkit({ action: "get_status", projectPath: l }).then((c) => {
      c.ok && Array.isArray(c.slots) && (Q(c.slots), typeof c.brandkitId == "string" && P(c.brandkitId));
    }).catch(() => {
    }));
  }, [s, y, b, l]), !s) return null;
  const we = (c) => {
    fe((h) => h.includes(c) ? h.length > 1 ? h.filter((G) => G !== c) : h : [...h, c]);
  }, Ae = async () => {
    if (!b?.manageCreativeMemory) {
      E(a === "zh-CN" ? "当前为离线预览模式（无桌面宿主连接）。" : "Offline preview mode.");
      return;
    }
    u(!0);
    try {
      const c = await b.manageCreativeMemory({ action: "list" });
      c.ok && Array.isArray(c.items) && (U(c.items), E(String(c.summaryZh || "已刷新共享记忆库。")));
    } finally {
      u(!1);
    }
  }, je = async () => {
    const c = M.trim();
    if (!c) {
      E("请输入角色名称。");
      return;
    }
    const h = c.toLowerCase().replace(/[^a-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || `soul_${Date.now()}`;
    if (!b?.manageCreativeMemory) {
      U((G) => [
        ...G,
        {
          entityType: "soul_character",
          id: h,
          record: { characterId: h, displayName: c, styleNotes: N.trim() }
        }
      ]), $(""), A(""), E(`已在本地预览暂存 Soul 角色 "${c}"。`);
      return;
    }
    u(!0);
    try {
      const G = await b.manageCreativeMemory({
        action: "upsert_soul_character",
        id: h,
        payload: {
          characterId: h,
          displayName: c,
          description: N.trim() || c,
          styleNotes: N.trim() || "Optical rim light, anti-plastic natural skin",
          referenceAssetPaths: [],
          colorAnchors: ye.slice(0, 3)
        }
      });
      E(String(G.summaryZh || G.messageZh || "已保存共享角色。")), G.ok && ($(""), A(""), await Ae());
    } finally {
      u(!1);
    }
  }, Ie = async (c) => {
    if (!b?.manageCreativeMemory) {
      E(`预览模式：已标记继承 ${c.id}。`);
      return;
    }
    u(!0);
    try {
      const h = await b.manageCreativeMemory({
        action: "inherit_into_project",
        entityType: c.entityType,
        id: c.id,
        projectPath: l
      });
      h.ok && h.updatedProject && (x?.(h.updatedProject, `继承共享记忆 (${c.id})`), w?.()), E(String(h.summaryZh || h.messageZh || "继承完成。"));
    } finally {
      u(!1);
    }
  }, pe = async () => {
    if (!b?.manageBrandkit) {
      E("已就绪 3 套 Akina 矢量标识候选预览。");
      return;
    }
    u(!0);
    try {
      const c = await b.manageBrandkit({
        action: "generate_svg_logo_candidates",
        projectPath: l,
        brandkitId: k,
        paletteHex: ye,
        persistToSharedMemory: !0
      });
      if (c.ok && Array.isArray(c.candidates)) {
        const h = {};
        for (const G of c.candidates)
          G.candidateId && G.svgMarkup && (h[G.candidateId] = G.svgMarkup);
        se(h);
      }
      E(String(c.summaryZh || c.messageZh || "已生成 3 套 Logo 候选。"));
    } finally {
      u(!1);
    }
  }, H = async () => {
    if (!b?.manageBrandkit) {
      E(`预览模式：已选中标识方案 ${I}（${V}）。`);
      return;
    }
    u(!0);
    try {
      const c = ne[I], h = await b.manageBrandkit({
        action: "init_or_update",
        projectPath: l,
        mode: V,
        brandkitId: k,
        paletteHex: ye,
        typography: { headingFont: S, bodyFont: S, scale: "editorial_1.25", maxWeights: 2 },
        ...c ? { logoSvg: c } : {},
        persistToSharedMemory: !0
      });
      h.ok && Array.isArray(h.slots) && Q(h.slots), h.ok && h.updatedProject && (x?.(h.updatedProject, `应用 BrandKit (${k})`), w?.()), E(String(h.summaryZh || h.messageZh || "BrandKit 更新完成。"));
    } finally {
      u(!1);
    }
  }, ue = async () => {
    if (!q.trim()) {
      E("请输入封面主标题。");
      return;
    }
    if (!b?.generateCoverVariants) {
      E("当前为离线预览模式，请在桌面端生成真实 4K/1080p PNG 封面。");
      return;
    }
    u(!0);
    try {
      const c = await b.generateCoverVariants({
        projectPath: l,
        timelineId: t.activeTimelineId,
        variantCount: ae,
        aspectRatios: [...ve],
        resolution: Y,
        titleText: q.trim(),
        subtitleText: f.trim() || void 0,
        brandkitId: k,
        safeZoneCheck: !0
      });
      if (c.ok && Array.isArray(c.variants)) {
        const h = c.variants;
        if (T(h), b.resolveMediaPlaybackUrl) {
          const G = {};
          for (const me of h)
            try {
              const Re = await b.resolveMediaPlaybackUrl(me.filePath);
              typeof Re == "string" && Re && (G[me.filePath] = Re);
            } catch {
            }
          _e(G);
        }
      }
      c.ok && c.updatedProject && (x?.(c.updatedProject, `生成 ${Y} 封面`), w?.()), E(String(c.summaryZh || c.messageZh || "封面生成完成。"));
    } finally {
      u(!1);
    }
  }, ge = async () => {
    const c = be.trim();
    if (!c) {
      E("请输入要导入的产品链接（仅限 HTTPS）。");
      return;
    }
    if (!b?.importProductUrl) {
      E("当前为离线预览模式，请在桌面端运行 SSRF 安全链接导品。");
      return;
    }
    u(!0);
    try {
      const h = await b.importProductUrl({
        url: c,
        projectPath: l,
        persistSku: !0,
        createTimelines: Ee,
        timelineModes: ["tv_spot", "product_showcase", "ugc_review", "explainer"]
      });
      if (h.ok) {
        const G = h.extracted ?? {};
        ce({
          title: String(G.title || h.skuId || "SKU"),
          skuId: String(h.skuId || ""),
          hooks: Array.isArray(G.sellingHooks) ? G.sellingHooks : [],
          timelines: Array.isArray(h.createdTimelines) ? h.createdTimelines : []
        }), h.updatedProject && (x?.(h.updatedProject, `链接导品 (${String(h.skuId || "SKU")})`), w?.());
      }
      E(String(h.summaryZh || h.messageZh || "链接导品已完成。"));
    } finally {
      u(!1);
    }
  }, Ce = [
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
      onClick: r,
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
                  onClick: r,
                  children: a === "zh-CN" ? "关闭" : "Close"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: Ce.map((c) => {
              const h = y === c.id;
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
            D && /* @__PURE__ */ e.jsx(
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
                children: D
              }
            ),
            y === "memory" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-memory", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "memory-soul-name-input",
                    value: M,
                    onChange: (c) => $(c.target.value),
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
                    value: N,
                    onChange: (c) => A(c.target.value),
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
                    onClick: () => void je(),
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
                    onClick: () => void Ae(),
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
                          onClick: () => void Ie(c),
                          children: a === "zh-CN" ? "一键继承到本工程" : "Inherit"
                        }
                      )
                    ]
                  },
                  `${c.entityType}:${c.id}`
                );
              }) })
            ] }),
            y === "brandkit" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-brandkit", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", alignItems: "center", gap: 6 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "构建模式" : "Mode" }),
                  /* @__PURE__ */ e.jsxs(
                    "select",
                    {
                      "data-testid": "brandkit-mode-select",
                      value: V,
                      onChange: (c) => i(c.target.value),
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
                      value: k,
                      onChange: (c) => P(c.target.value),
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
                      value: S,
                      onChange: (c) => Z(c.target.value),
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
                    const h = I === c.candidateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-testid": `brandkit-logo-candidate-${c.candidateId}`,
                        "aria-pressed": h,
                        onClick: () => v(c.candidateId),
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
                          /* @__PURE__ */ e.jsx(Ja, { candidateId: c.candidateId, paletteHex: ye }),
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
                    onClick: () => void pe(),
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
                    onClick: () => void H(),
                    children: a === "zh-CN" ? "应用 BrandKit DAG" : "Apply BrandKit DAG"
                  }
                )
              ] }),
              F.length > 0 && /* @__PURE__ */ e.jsx(
                "div",
                {
                  "data-testid": "brandkit-dag-slots",
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: 6,
                    fontSize: 11
                  },
                  children: F.map((c) => /* @__PURE__ */ e.jsxs(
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
            y === "covers" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-covers", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", flexDirection: "column", gap: 4 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "封面主标题" : "Title" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      "data-testid": "cover-title-input",
                      value: q,
                      onChange: (c) => J(c.target.value),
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
                      value: f,
                      onChange: (c) => L(c.target.value),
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
                      value: Y,
                      onChange: (c) => K(c.target.value),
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
                      value: ae,
                      onChange: (c) => X(Number(c.target.value)),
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
                    onClick: () => void ue(),
                    style: { marginLeft: "auto" },
                    children: a === "zh-CN" ? "生成真实关键帧封面" : "Generate Covers"
                  }
                )
              ] }),
              ie.length > 0 && /* @__PURE__ */ e.jsx(
                "div",
                {
                  "data-testid": "cover-workshop-gallery",
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
                    gap: 8
                  },
                  children: ie.map((c) => {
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
            y === "url" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-url", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "url-importer-input",
                    value: be,
                    onChange: (c) => xe(c.target.value),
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
                    checked: Ee,
                    onChange: (c) => j(c.target.checked)
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "同步创建 #1217 多模式 Campaign 时间轴（tv_spot / product_showcase / ugc_review / explainer，保留 tl_main 不变）" : "Scaffold #1217 multi-mode campaign timelines (tl_main untouched)" })
              ] }),
              oe && /* @__PURE__ */ e.jsxs(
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
                      oe.title,
                      " (",
                      oe.skuId,
                      ")"
                    ] }),
                    oe.hooks.length > 0 && /* @__PURE__ */ e.jsxs("div", { style: { color: "#CBD5E1" }, children: [
                      a === "zh-CN" ? "卖点提取：" : "Hooks: ",
                      oe.hooks.join(" · ")
                    ] }),
                    oe.timelines.length > 0 && /* @__PURE__ */ e.jsxs("div", { style: { color: "#38BDF8" }, children: [
                      a === "zh-CN" ? "已生成时间轴：" : "Timelines: ",
                      oe.timelines.map((c) => c.name).join(" / ")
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
function Gs({
  open: s,
  locale: a,
  project: t,
  boundProjectPath: l = null,
  hostAdapter: b,
  report: p,
  overlayOpen: r = !1,
  onToggleOverlay: x,
  onReportUpdated: w,
  onApplyUpdatedProject: y,
  onClose: _
}) {
  const [z, u] = n.useState("tiktok"), [D, E] = n.useState(!1), [O, U] = n.useState(null);
  n.useEffect(() => {
    if (!s) return;
    U(null);
    const I = (v) => {
      v.key === "Escape" && _();
    };
    return window.addEventListener("keydown", I), () => window.removeEventListener("keydown", I);
  }, [s, _]);
  const M = p?.retentionCurve ?? [], $ = n.useMemo(() => {
    if (M.length === 0) return "";
    const I = Math.max(1, M.length - 1);
    return M.map((v, F) => {
      const Q = F / I * 300, ne = 74 - Math.max(0, Math.min(100, v.expectedRetentionPct)) / 100 * 66;
      return `${F === 0 ? "M" : "L"}${Q.toFixed(1)},${ne.toFixed(1)}`;
    }).join(" ");
  }, [M]);
  if (!s) return null;
  const N = p?.dualBrainGate, A = N?.brainA_cinematicAesthetic, V = N?.brainB_viralityAndAttention, i = N?.releaseVerdict ?? "BLOCKED_DUAL_BRAIN_GATE", k = p?.safeZoneCollisions ?? [], P = k.filter((I) => I.platform === z), S = p?.attentionHeatmap, Z = async () => {
    if (!b?.evaluateViralityAndAttention) {
      U(a === "zh-CN" ? "当前桌面适配器未绑定双脑评估 IPC。" : "Dual-Brain IPC unavailable.");
      return;
    }
    E(!0), U(null);
    try {
      const I = await b.evaluateViralityAndAttention({
        ...l ? { projectPath: l } : {},
        timelineId: t.activeTimelineId,
        targetPlatforms: ["tiktok", "instagram_reels", "youtube_shorts", "youtube_16_9"],
        analysisMode: "local_zero_cost",
        hookFloor: 85,
        aestheticFloor: 90,
        exportHeatmapArtifact: !!l
      });
      if (I.ok) {
        const v = I;
        w?.(v), v.updatedProject && y?.(v.updatedProject, "Dual-Brain Virality Gate"), U(
          typeof v.summaryZh == "string" ? v.summaryZh : a === "zh-CN" ? "已完成双脑预检。" : "Dual-Brain Gate complete."
        );
      } else
        U(typeof I.messageZh == "string" ? I.messageZh : "Evaluation failed.");
    } catch (I) {
      U(I instanceof Error ? I.message : String(I));
    } finally {
      E(!1);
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
          onClick: (I) => I.stopPropagation(),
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
                      background: N?.passed ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)",
                      color: N?.passed ? "#6ee7b7" : "#fca5a5",
                      border: `1px solid ${N?.passed ? "rgba(16, 185, 129, 0.55)" : "rgba(239, 68, 68, 0.55)"}`
                    },
                    children: p ? i : a === "zh-CN" ? "待评估" : "PENDING"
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
                    onClick: x,
                    children: r ? a === "zh-CN" ? "隐藏画布叠层" : "Hide Stage Overlay" : a === "zh-CN" ? "显示画布叠层" : "Show Stage Overlay"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "dual-brain-run-btn",
                    disabled: D,
                    onClick: () => void Z(),
                    children: D ? a === "zh-CN" ? "评估中…" : "Evaluating…" : a === "zh-CN" ? "运行双脑预检 ($0.00)" : "Run Dual-Brain Gate ($0.00)"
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
              es.map((I) => /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  "data-testid": `virality-platform-${I.id}`,
                  className: `btn btn-compact ${z === I.id ? "btn-primary" : "btn-secondary"}`,
                  onClick: () => u(I.id),
                  children: [
                    I.label,
                    k.some((v) => v.platform === I.id && v.severity === "blocking") ? " !" : ""
                  ]
                },
                I.id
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
                      /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, fontWeight: 700, color: A?.passed ? "#6ee7b7" : "#fca5a5" }, children: A ? `${A.score} / ${A.floor} (${A.gradeTier})` : "—" })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 11.5, color: "#cbd5e1" }, children: [
                      a === "zh-CN" ? `硬性否决: ${A?.hardVetoes ?? 0}` : `Hard Vetoes: ${A?.hardVetoes ?? 0}`,
                      A?.violationCodes?.length ? ` · ${A.violationCodes.join(", ")}` : ""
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
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#cbd5e1" }, children: a === "zh-CN" ? `阻塞碰撞: ${V?.blockingSafeZoneCollisions ?? 0} · 均值留存: ${p?.retentionSummary?.averageRetentionPct ?? "—"}%` : `Blocking Collisions: ${V?.blockingSafeZoneCollisions ?? 0} · Avg Retention: ${p?.retentionSummary?.averageRetentionPct ?? "—"}%` })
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
                    M.length > 0 ? /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 300 84", width: "100%", height: "84", style: { display: "block" }, children: [
                      /* @__PURE__ */ e.jsx("line", { x1: "0", y1: "74", x2: "300", y2: "74", stroke: "#25324d", strokeWidth: "1" }),
                      /* @__PURE__ */ e.jsx("path", { d: $, fill: "none", stroke: "#38bdf8", strokeWidth: "2.2" }),
                      M.map((I, v) => {
                        const F = Math.max(1, M.length - 1), Q = v / F * 300, ne = 74 - I.expectedRetentionPct / 100 * 66, se = I.dropRiskLevel === "high" ? "#ef4444" : I.dropRiskLevel === "medium" ? "#f59e0b" : "#10b981";
                        return /* @__PURE__ */ e.jsx("circle", { cx: Q, cy: ne, r: "3", fill: se }, I.second);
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
                    S && S.values.length > 0 ? /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: `repeat(${S.gridWidth}, 1fr)`,
                          gap: 1,
                          background: "#070b14",
                          padding: 3,
                          borderRadius: 6
                        },
                        children: S.values.flatMap(
                          (I, v) => I.map((F, Q) => /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              style: { height: 8, background: ts(F), borderRadius: 1 }
                            },
                            `${v}-${Q}`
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
                  /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 }, children: a === "zh-CN" ? `平台安全区碰撞明细 (${z}: ${P.length} 项)` : `Safe-Zone Collisions (${z}: ${P.length})` }),
                  P.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#6ee7b7" }, children: a === "zh-CN" ? "0 处安全区阻塞碰撞。" : "0 safe-zone collisions detected." }) : /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: P.map((I, v) => /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      "data-testid": `virality-collision-${I.clipId}`,
                      style: {
                        fontSize: 11.5,
                        padding: "6px 8px",
                        borderRadius: 6,
                        background: I.severity === "blocking" ? "rgba(239, 68, 68, 0.14)" : "rgba(245, 158, 11, 0.14)",
                        border: `1px solid ${I.severity === "blocking" ? "rgba(239, 68, 68, 0.4)" : "rgba(245, 158, 11, 0.4)"}`
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { children: [
                          /* @__PURE__ */ e.jsx("strong", { children: I.clipId }),
                          " · ",
                          I.zoneId,
                          " · ",
                          I.startSec,
                          "s–",
                          I.endSec,
                          "s ·",
                          " ",
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            I.overlapAreaPct,
                            "% (",
                            I.severity,
                            ")"
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { style: { color: "#cbd5e1", marginTop: 2 }, children: I.fixSuggestion })
                      ]
                    },
                    `${I.clipId}-${I.zoneId}-${v}`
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
}, At = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Ut(s, a) {
  const t = a && Object.hasOwn(At, a) ? At[a] : void 0;
  return s === void 0 || s > 100 || !t ? "报价未知" : `$${s}/${t}`;
}
const as = [void 0, "video", "image", "audio", "3d"], nt = { limit: 5, includePricing: !0 }, ss = Object.entries(na).map(([s, a]) => `$${a.toFixed(2)}/s ${s}`).join(" · ");
function Zt({ endpointId: s }) {
  const a = gt(s);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: ss }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        ia,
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
      enabledModelIds: s.enabledModelIds.filter((p) => p !== t),
      customFalEndpoints: s.customFalEndpoints.filter((p) => p.modelId !== t)
    };
  const l = Dt.some((p) => p.modelId === t) || s.customFalEndpoints.some((p) => p.modelId === t), b = {
    modelId: t,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: oa(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...s.enabledModelIds, t],
    customFalEndpoints: l ? s.customFalEndpoints : [...s.customFalEndpoints, b]
  };
}
function is({ search: s, modelPool: a, updateModelPool: t }) {
  const [l, b] = n.useState(""), [p, r] = n.useState(nt), [x, w] = n.useState(() => ({
    result: lt(nt),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: y } = x, [_, z] = n.useState(!1);
  return n.useEffect(() => {
    let u = !0;
    const D = s ?? lt;
    return z(!0), Promise.resolve().then(() => D(p)).catch(() => lt(p)).then((E) => {
      u && (w((O) => {
        const U = !!p.cursor && O.result.source === E.source, M = new Set(U ? O.visitedCursors : []);
        p.cursor && M.add(p.cursor);
        const $ = new Map(U ? O.result.models.map((A) => [A.endpointId, A]) : []);
        for (const A of E.models.slice(0, p.limit ?? 10)) $.set(A.endpointId, A);
        const N = E.hasMore && E.nextCursor && !M.has(E.nextCursor) ? E.nextCursor : null;
        return {
          result: { ...E, models: [...$.values()], nextCursor: N, hasMore: N !== null },
          visitedCursors: M
        };
      }), z(!1));
    }), () => {
      u = !1;
    };
  }, [p, s]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (u) => {
      u.preventDefault(), r({ ...nt, q: l.trim(), modality: p.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: as.map((u) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${p.modality === u ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": p.modality === u,
          onClick: () => r({ ...nt, q: l.trim(), modality: u }),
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
          onChange: (u) => b(u.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: _ ? "正在搜索…" : y.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      y.models.map((u) => {
        const D = a.enabledModelIds.includes(u.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${u.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: u.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: u.endpointId, children: u.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: xt[u.modality] }),
            u.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: u.licenseType }),
            !gt(u.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Ut(u.unitPriceUsd, u.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Zt, { endpointId: u.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(ns(a, u)),
              children: D ? "移出" : "加入并启用"
            }
          )
        ] }) }, u.endpointId);
      }),
      !_ && y.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    y.hasMore && y.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: _,
        onClick: () => r({ ...p, cursor: y.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function os(s) {
  return s.ready ? "已就绪" : s.skillInstalled ? "仅 Skill 已装" : s.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function rs({ probe: s, copyText: a }) {
  const [t, l] = n.useState(0), [b, p] = n.useState(), [r, x] = n.useState();
  n.useEffect(() => {
    if (!s) return;
    let y = !0;
    return p(void 0), Promise.resolve().then(() => s()).then(
      (_) => {
        y && p(_.engines);
      },
      () => {
        y && p(null);
      }
    ), () => {
      y = !1;
    };
  }, [s, t]), n.useEffect(() => {
    if (!r) return;
    const y = setTimeout(() => x(void 0), 2e3);
    return () => clearTimeout(y);
  }, [r]);
  const w = async (y) => {
    let _ = !1;
    try {
      a ? _ = await a(y) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(y), _ = !0);
    } catch {
    }
    x({ copied: _ });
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
          disabled: b === void 0,
          onClick: () => l((y) => y + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !s && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    s && b === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    ra.map((y) => {
      const _ = s ? b?.find(({ engineId: z }) => z === y.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: y.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: y.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          s && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${_?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: _ ? os(_) : b === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: y.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: y.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${y.engineId}`,
              "aria-label": `复制 ${y.displayName} 安装命令`,
              onClick: () => void w(y.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, y.engineId);
    }),
    !b?.some(({ ready: y }) => y) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: la }),
    r && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${r.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: r.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const Mt = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], mt = {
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
  modelPoolConfig: t = da,
  budgetGuard: l = Pt,
  costLedger: b = [],
  cycleSpentUsd: p,
  currentRunSpentUsd: r = 0,
  initialVaultRecords: x,
  initialEncryptionAvailable: w = !1,
  onClose: y,
  onUpdateModelPool: _,
  onUpdateBudgetGuard: z,
  onListVaultSecrets: u,
  onSearchFalModels: D,
  onProbeExternalCodeVideoEngines: E,
  onCopyText: O,
  onUpsertVaultSecret: U,
  onDeleteVaultSecret: M,
  onVerifyVaultSecret: $,
  onFetchVaultProviderBalance: N,
  onVaultRecordsChange: A,
  onOpenOrcaDiagnostics: V
}) {
  const [i, k] = n.useState("fal"), [P, S] = n.useState(x ?? []), [Z, I] = n.useState(
    w
  ), [v, F] = n.useState(""), [Q, ne] = n.useState(!1), [se, q] = n.useState({}), [J, f] = n.useState(!1), [L, Y] = n.useState(null), K = n.useRef(/* @__PURE__ */ new Set()), ae = n.useRef(P);
  ae.current = P;
  const X = n.useRef({}), ve = n.useRef(
    /* @__PURE__ */ new Set()
  ), fe = n.useRef(!0), ie = n.useRef(A);
  ie.current = A;
  const T = !!(u && U), ee = T && Z;
  n.useEffect(() => (fe.current = !0, () => {
    fe.current = !1, ve.current.clear();
  }), []);
  const _e = (m) => {
    const W = (X.current[m] ?? 0) + 1;
    return X.current[m] = W, W;
  }, be = (m, W) => {
    q((te) => {
      if (!!te[m] === W) return te;
      if (!W) {
        const re = { ...te };
        return delete re[m], re;
      }
      return { ...te, [m]: !0 };
    });
  }, [xe, Ee] = n.useState(!1), [j, oe] = n.useState(""), [ce, ye] = n.useState(""), [we, Ae] = n.useState(
    "video"
  ), [je, Ie] = n.useState("0.28"), [pe, H] = n.useState(
    null
  ), [ue, ge] = n.useState(
    l.runCostCapUsd.toFixed(2)
  ), [Ce, c] = n.useState(
    l.projectCostCapUsd.toFixed(2)
  ), [h, G] = n.useState(
    l.cycleCostCapUsd.toFixed(2)
  ), [me, Re] = n.useState(
    l.cyclePeriod
  ), [ke, Le] = n.useState(null), [he, $e] = n.useState(
    t.allowAllProviderModels === !1
  ), Ne = t.allowAllProviderModels !== !1;
  n.useEffect(() => {
    $e(!Ne);
  }, [Ne]), n.useEffect(() => {
    ge(l.runCostCapUsd.toFixed(2)), c(l.projectCostCapUsd.toFixed(2)), G(l.cycleCostCapUsd.toFixed(2)), Re(l.cyclePeriod);
  }, [
    l.runCostCapUsd,
    l.projectCostCapUsd,
    l.cycleCostCapUsd,
    l.cyclePeriod
  ]), n.useEffect(() => {
    if (!s) {
      f(!1), K.current.clear(), ve.current.clear();
      for (const W of Mt)
        _e(W.id);
      q({});
      return;
    }
    if (!u) {
      f(!0);
      return;
    }
    let m = !0;
    return f(!1), u().then((W) => {
      m && (I(W.encryptionAvailable), S(W.records), ie.current?.(W.records));
    }).catch(() => {
    }).finally(() => {
      m && f(!0);
    }), () => {
      m = !1;
    };
  }, [s, u]);
  const Se = (m, W) => {
    S((te) => {
      const re = te.find((g) => g.providerId === m), ze = W(re), d = ze ? [...te.filter((g) => g.providerId !== m), ze] : te.filter((g) => g.providerId !== m);
      return queueMicrotask(() => {
        ie.current?.(d);
      }), d;
    });
  }, C = P.find(
    (m) => m.providerId === i
  ), le = C?.verifyStatus ?? "", Pe = C?.lastVerifiedAtIso ?? "";
  n.useEffect(() => {
    if (!s || !J || !N || !$t.has(i) || ve.current.has(i)) return;
    const m = ae.current.find(
      (g) => g.providerId === i
    );
    if (!m || m.verifyStatus !== "ok") return;
    const W = m.lastBalance?.checkedAtIso ? Date.parse(m.lastBalance.checkedAtIso) : Number.NaN;
    if (!!m.lastBalance && Number.isFinite(W) && Date.now() - W <= ls) return;
    const re = `${i}:${m.lastVerifiedAtIso ?? ""}`;
    if (K.current.has(re)) return;
    K.current.add(re);
    const ze = i, d = _e(ze);
    be(ze, !0), Promise.resolve().then(() => N(ze)).then((g) => {
      if (!fe.current || X.current[ze] !== d)
        return;
      const B = g.lastBalance ?? g.balance;
      Se(ze, (de) => g.record ? g.record : de ? { ...de, lastBalance: B } : null);
    }).catch(() => {
    }).finally(() => {
      fe.current && X.current[ze] === d && be(ze, !1);
    });
  }, [
    s,
    J,
    i,
    le,
    Pe,
    N
  ]);
  const Fe = n.useMemo(
    () => ca(
      t.customFalEndpoints,
      Dt
    ),
    [t.customFalEndpoints]
  ), We = n.useMemo(
    () => ua(b),
    [b]
  ), qe = Math.max(p ?? 0, We), Ze = n.useMemo(
    () => pa({
      budgetGuard: l,
      runSpentUsd: r,
      projectSpentUsd: We,
      cycleSpentUsd: qe
    }),
    [l, r, We, qe]
  );
  if (!s) return null;
  const De = P.find((m) => m.providerId === i) ?? null, Ye = async () => {
    if (!u) return;
    const m = await u();
    I(m.encryptionAvailable), S(m.records), ie.current?.(m.records);
  }, Xe = async (m = i) => {
    if (!N || ve.current.has(m)) return;
    ve.current.add(m);
    const W = ae.current.find(
      (re) => re.providerId === m
    );
    W && K.current.add(
      `${m}:${W.lastVerifiedAtIso ?? ""}`
    );
    const te = _e(m);
    be(m, !0);
    try {
      const re = await N(m);
      if (!fe.current || X.current[m] !== te)
        return;
      const ze = re.lastBalance ?? re.balance;
      Se(m, (d) => re.record ? re.record : d ? { ...d, lastBalance: ze } : null);
    } catch {
    } finally {
      ve.current.delete(m), fe.current && X.current[m] === te && be(m, !1);
    }
  }, Qe = async () => {
    if (!ee || !U) return;
    const m = v.trim();
    if (!m) {
      Y("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    ne(!0), Y(null);
    try {
      const W = await U({
        providerId: i,
        rawApiKey: m
      });
      F(""), Y(W.messageZh), W.ok && W.record ? Se(W.record.providerId, () => W.record) : await Ye();
    } finally {
      ne(!1);
    }
  }, Je = async () => {
    if (!$) {
      Y("当前预览环境未连接连通性测试通道。");
      return;
    }
    ne(!0), Y(null);
    try {
      const m = await $(i);
      Y(m.messageZh);
      const W = m.record?.lastBalance ?? m.lastBalance;
      if (m.record) {
        const te = W ? { ...m.record, lastBalance: W } : m.record;
        Se(te.providerId, () => te);
      } else
        await Ye();
      m.ok && !W && N && $t.has(i) && await Xe(i);
    } finally {
      ne(!1);
    }
  }, et = async () => {
    if (M) {
      ne(!0), Y(null);
      try {
        await M(i), Se(i, () => null), F(""), Y(`已清除 ${i} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        ne(!1);
      }
    }
  }, Be = (m) => {
    const te = t.enabledModelIds.includes(m) ? t.enabledModelIds.filter((re) => re !== m) : [...t.enabledModelIds, m];
    _({ enabledModelIds: te });
  }, Te = () => {
    H(null);
    const m = j.trim().toLowerCase();
    if (!ma(m)) {
      H(
        `端点 ID 格式需为 ${ht}。`
      );
      return;
    }
    const W = Number(je);
    if (!Number.isFinite(W) || W < 0 || W > 100) {
      H("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const te = ha.parse({
      modelId: m,
      displayName: ce.trim() || `自定义 · ${m}`,
      modality: we,
      isCustomEndpoint: !0,
      supportsImageToVideo: we === "video",
      estimatedUnitCostUsd: W,
      typicalLatencySec: we === "video" ? 30 : 6,
      strengthTags: we === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), re = [
      ...t.customFalEndpoints.filter(
        (d) => d.modelId !== te.modelId
      ),
      te
    ], ze = t.enabledModelIds.includes(te.modelId) ? t.enabledModelIds : [...t.enabledModelIds, te.modelId];
    _({
      customFalEndpoints: re,
      enabledModelIds: ze
    }), oe(""), ye(""), Ee(!1);
  }, Me = (m) => {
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
    const m = Number(ue), W = Number(Ce), te = Number(h), re = ba.safeParse({
      ...l,
      runCostCapUsd: m,
      projectCostCapUsd: W,
      cycleCostCapUsd: te,
      cyclePeriod: me,
      autoFallbackToAskOnCap: !0
    });
    if (!re.success) {
      Le({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    z(re.data), Le({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${re.data.runCostCapUsd.toFixed(2)} / 工程 $${re.data.projectCostCapUsd.toFixed(2)} / ${mt[re.data.cyclePeriod]} $${re.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ge = t.defaultDispatchMode === "single" ? "single" : t.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Ue = [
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
      labelZh: `周期累计额度（${mt[Ze.cyclePeriod]}）`,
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
              onClick: y,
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
                      children: T ? Z ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                T && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Mt.map((m) => {
                    const W = P.find((te) => te.providerId === m.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": i === m.id,
                        "data-testid": `vault-provider-tab-${m.id}`,
                        className: `ovs-provider-tab ${i === m.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          k(m.id), F(""), Y(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: m.labelZh }),
                          W && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      m.id
                    );
                  }) }),
                  (() => {
                    const m = ds(
                      i,
                      De
                    ), W = !!se[i], te = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${m.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: m.hintZh,
                          children: W ? "查询余额中…" : m.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !N || Q || W,
                          onClick: () => void Xe(),
                          children: "刷新余额"
                        }
                      )
                    ] });
                    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      De ? /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-vault-stored-row",
                          "data-testid": `vault-stored-record-${De.providerId}`,
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                              /* @__PURE__ */ e.jsx(
                                "code",
                                {
                                  className: "ovs-masked-key-preview",
                                  "data-testid": "vault-masked-preview",
                                  children: De.maskedPreview
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: De.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-status-cluster", children: [
                              (() => {
                                const re = cs(
                                  De.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${re.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: re.text
                                  }
                                );
                              })(),
                              te
                            ] })
                          ]
                        }
                      ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-row ovs-vault-empty-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "ovs-vault-empty-hint", children: [
                          "当前未配置 ",
                          i,
                          " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                        ] }),
                        te
                      ] }),
                      De?.lastBalance?.status === "permission_required" && m.hintZh && /* @__PURE__ */ e.jsx(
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
                        placeholder: i === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${i} API Key（硬件加密，永不写入工程文件）`,
                        value: v,
                        disabled: !ee || Q,
                        onChange: (m) => F(m.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !ee || Q,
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
                        disabled: !$ || Q,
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
                        disabled: !M || Q || !De,
                        onClick: () => void et(),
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
                          "aria-pressed": Ne,
                          className: `ovs-mode-pill ${Ne ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => _({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !Ne,
                          className: `ovs-mode-pill ${Ne ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => _({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                Ne && /* @__PURE__ */ e.jsx(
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
                          className: `ovs-mode-pill ${Ge === m.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Me(m.id),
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
                        const W = gt(m.modelId), te = t.enabledModelIds.includes(
                          m.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${te ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${m.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: te,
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
                                  !W && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Ut(
                                      m.unitPriceUsd ?? m.estimatedUnitCostUsd ?? void 0,
                                      m.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    m.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Zt, { endpointId: m.modelId })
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
                        Ee((m) => !m), H(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Ne ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
                ] }),
                xe && /* @__PURE__ */ e.jsxs(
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
                          onChange: (m) => oe(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: ce,
                          onChange: (m) => ye(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: we,
                          onChange: (m) => Ae(m.target.value),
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
                          value: je,
                          onChange: (m) => Ie(m.target.value)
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
                      pe && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: pe })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            is,
            {
              search: D,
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
                          className: `ovs-mode-pill ${me === m ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Re(m),
                          children: mt[m]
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
                        value: ue,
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
                        value: Ce,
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
                        onChange: (m) => G(m.target.value)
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
                ke && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: ke.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: ke.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Ue.map(({ key: m, labelZh: W, usage: te }) => {
                  const re = Math.min(100, Math.round(te.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${m}`,
                      "data-tone": te.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: W }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            te.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            te.capUsd.toFixed(2),
                            " · 剩余 $",
                            te.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${te.tone}`,
                            style: { width: `${re}%` }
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
          /* @__PURE__ */ e.jsx(rs, { probe: E, copyText: O }),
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
function qs({
  open: s,
  locale: a,
  discoveredBots: t,
  defaultResponderBotId: l,
  probeDurationMs: b,
  refreshing: p = !1,
  statusMessage: r = null,
  statusTone: x = "info",
  handoffPromptText: w = null,
  autoExpandPrompt: y = !1,
  hostOffline: _ = !1,
  mcpInstallFailedBotIds: z,
  onClose: u,
  onRefresh: D,
  onAuthorizeBot: E,
  onEnsureBotVideoStudioMcp: O,
  onSetDefaultLead: U,
  onProposeNewBot: M,
  onCopyPrompt: $,
  onOpenRoleSoulEditor: N
}) {
  const [A, V] = n.useState(!1), [i, k] = n.useState(!1), [P, S] = n.useState(y), [Z, I] = n.useState(y);
  y && !Z ? (I(!0), S(!0)) : !y && Z && I(!1);
  const [v, F] = n.useState("idle"), [Q, ne] = n.useState("VideoDirectorBot"), [se, q] = n.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  ), J = n.useRef(/* @__PURE__ */ new Set()), [f, L] = n.useState(
    () => /* @__PURE__ */ new Set()
  ), [Y, K] = n.useState(null);
  n.useEffect(() => {
    K(null);
  }, [r, s]);
  const ae = z instanceof Set ? z : new Set(z ?? []), X = (j) => {
    if (J.current.has(j.botId))
      return;
    const oe = j.isRemoteHost && j.server?.serverTargetKind === "server" && j.server.on ? j.server.on : "local";
    if (!O) {
      E(j.botId, "bind", !0);
      return;
    }
    K(null), J.current.add(j.botId), L(new Set(J.current)), Promise.resolve(O(j.botId, oe)).catch((ce) => {
      K(
        ce instanceof Error && ce.message ? ce.message : "重装 MCP 失败"
      );
    }).finally(() => {
      J.current.delete(j.botId), L(new Set(J.current));
    });
  };
  if (n.useEffect(() => {
    F("idle");
  }, [w]), !s) return null;
  const ve = Array.isArray(t) ? t : [], fe = ve.filter((j) => j.origin === "orca_real_bot"), ie = fe.filter(
    (j) => j.linkState === "linked_ready" || j.linkState === "needs_mcp_setup"
  ), T = fe.filter(
    (j) => j.linkState === "capable_unbound"
  ), ee = fe.filter(
    (j) => j.linkState === "unrelated_hidden"
  ), _e = ve.filter(
    (j) => j.origin === "builtin_local_perspective"
  ), be = (j) => {
    j.preventDefault();
    const oe = Q.trim(), ce = se.trim();
    !oe || !ce || (F("idle"), M(oe, ce));
  }, xe = async () => {
    if (!w || !$) return;
    let j = !1;
    try {
      j = !!await $(w);
    } catch {
      j = !1;
    }
    j ? F("copied") : (F("failed"), S(!0));
  }, Ee = (j) => {
    const oe = j.hostLabel ?? (j.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${j.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${j.botId}`,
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
      "aria-label": a === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: a === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "自动发现本机及已配对主机上的视频协作 Bot，其他项目 Bot 默认折叠隔离" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-drawer-head-actions", children: [
            b !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(b),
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
                disabled: p,
                onClick: D,
                children: p ? "刷新中…" : "刷新发现"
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
        (Y ?? r) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${Y ? "error" : x}`,
            role: (Y ? "error" : x) === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": Y ? "error" : x,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: Y ?? r }),
              w && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": P,
                    onClick: () => S((j) => !j),
                    children: P ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                P && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: w
                    }
                  ),
                  $ && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: v === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": v,
                      onClick: () => {
                        xe();
                      },
                      children: v === "copied" ? "已重新复制 ✓" : v === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: ie.length })
                ] }),
                ie.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: _e.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ie.map((j) => {
                  const oe = j.botId === l, ce = ae.has(j.botId), ye = _ || j.linkState === "needs_mcp_setup" || ce, we = f.has(j.botId), Ae = j.linkState === "linked_ready" && !j.paused && !ye;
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
                              className: `aio-status-dot ${Ae ? "dot-ok" : j.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
                              Ee(j),
                              oe && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              j.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              !ye && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-signal-tag",
                                  "data-testid": `manage-bot-mcp-ready-${j.botId}`,
                                  children: "视频工具 MCP 已自动就绪"
                                }
                              ),
                              ye && /* @__PURE__ */ e.jsx(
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
                          j.linkState === "linked_ready" && !oe && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${j.botId}`,
                              onClick: () => U(j.botId),
                              children: "设为默认"
                            }
                          ),
                          ye && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-reinstall-mcp-${j.botId}`,
                              disabled: we,
                              onClick: () => X(j),
                              children: we ? "重装中…" : "重装 MCP"
                            }
                          ),
                          N && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${j.botId}`,
                              onClick: () => N(j.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${j.botId}`,
                              onClick: () => E(j.botId, "unbind"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: T.length })
                ] }),
                T.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: T.map((j) => /* @__PURE__ */ e.jsxs(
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
                            Ee(j),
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
                          onClick: () => E(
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
                    "aria-expanded": A,
                    onClick: () => V((j) => !j),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        ee.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: A ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                A && /* @__PURE__ */ e.jsx(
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
                                Ee(j),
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
                              onClick: () => E(j.botId, "bind", !0),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: i ? /* @__PURE__ */ e.jsxs(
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
                    value: Q,
                    onChange: (j) => ne(j.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: se,
                    onChange: (j) => q(j.target.value)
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
                    onClick: () => k(!1),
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
              onClick: () => k(!0),
              children: "新建专属 Bot（复制指令并打开 Orca）"
            }
          ),
          N && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-headless-client-team-btn",
              onClick: () => N(void 0, "create_team"),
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
function ps(s) {
  return s.hasVideoStudioMcp || s.installedOvsSkills.length > 0 || !!s.soulCapabilityTag || s.linkState === "linked_ready" || s.linkState === "capable_unbound" || s.linkState === "needs_mcp_setup";
}
function ms(s) {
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
  const l = new Set(a), b = s.filter((p) => l.has(p.botId));
  return b.find((p) => p.hasVideoStudioMcp)?.botId ?? b[0]?.botId ?? a[0] ?? "";
}
function it(s) {
  return s.filter((a) => !a.isRemoteHost && ps(a)).map((a) => a.botId);
}
function Ys({
  open: s,
  initialTab: a = "import-group",
  locale: t,
  provisioningMode: l,
  existingGroups: b,
  discoveredBots: p = us,
  loadingGroups: r = !1,
  busy: x = !1,
  provisioningResult: w = null,
  statusMessage: y = null,
  statusTone: _ = "info",
  errorMessage: z = null,
  autoExpandPrompt: u = !1,
  onClose: D,
  onRefreshGroups: E,
  onImportGroup: O,
  onProvisionTemplate: U,
  onRefreshTemplateStatus: M,
  onCopyGuidedSetup: $
}) {
  const N = n.useMemo(
    () => b.filter((d) => d.groupKind !== "custom_bots"),
    [b]
  ), A = n.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const g of p)
      g.origin === "orca_real_bot" && !d.has(g.botId) && d.set(g.botId, ms(g));
    for (const g of b)
      for (const B of g.members)
        d.has(B.botId) || d.set(B.botId, B);
    return Array.from(d.values());
  }, [p, b]), V = N.length > 0, i = N.find((d) => d.isVideoStudioCapable !== !1) ?? N[0] ?? null, [k, P] = n.useState(a), [S, Z] = n.useState(
    () => V ? "orca-group" : "custom-bots"
  ), [I, v] = n.useState(!1), [F, Q] = n.useState("all"), [ne, se] = n.useState(
    () => i?.groupId ?? ""
  ), [q, J] = n.useState(
    () => V && i ? i.members.map((d) => d.botId) : it(A)
  ), [f, L] = n.useState(() => {
    const d = V && i ? i.members.map((B) => B.botId) : it(A), g = V && i ? i.members : A;
    return He(g, d, "");
  }), [Y, K] = n.useState(!1), [ae, X] = n.useState(""), [ve, fe] = n.useState("ai-ad-4bot-crew"), ie = n.useMemo(
    () => tt.find(
      (d) => d.templateId === ve
    ) ?? tt[0],
    [ve]
  ), [T, ee] = n.useState(
    ie.defaultGroupName
  ), [_e, be] = n.useState(""), [xe, Ee] = n.useState(
    () => ie.members.map((d) => d.roleKey)
  ), [j, oe] = n.useState(
    () => Object.fromEntries(
      ie.members.map((d) => [d.roleKey, d.defaultName])
    )
  ), [ce, ye] = n.useState(
    () => ie.members.find((d) => d.isDefaultLead)?.roleKey ?? ie.members[0].roleKey
  ), [we, Ae] = n.useState(!1), [je, Ie] = n.useState(u), [pe, H] = n.useState(u);
  u && !pe ? (H(!0), Ie(!0)) : !u && pe && H(!1);
  const [ue, ge] = n.useState(
    "idle"
  );
  n.useEffect(() => {
    s && (P(a), v(!1));
  }, [s, a]);
  const Ce = n.useMemo(() => {
    const d = N.map((B) => `${B.groupId}:${B.members.map((de) => de.botId).join(",")}`).join("|"), g = A.map((B) => B.botId).join(",");
    return `${d}::${g}`;
  }, [N, A]);
  n.useEffect(() => {
    if (!I) {
      const d = N.length > 0 ? "orca-group" : "custom-bots";
      if (Z(d), d === "orca-group") {
        const g = N.find((B) => B.groupId === ne) ?? N.find((B) => B.isVideoStudioCapable !== !1) ?? N[0];
        if (g) {
          se(g.groupId);
          const B = g.members.map((de) => de.botId);
          J(B), L(
            (de) => He(g.members, B, de)
          );
        }
      } else {
        const g = it(A);
        J(g), L(
          (B) => He(A, g, B)
        );
      }
    }
  }, [Ce, I]);
  const c = (d) => {
    const g = tt.find(
      (B) => B.templateId === d
    );
    g && (fe(g.templateId), ee(g.defaultGroupName), Ee(g.members.map((B) => B.roleKey)), oe(
      Object.fromEntries(g.members.map((B) => [B.roleKey, B.defaultName]))
    ), ye(
      g.members.find((B) => B.isDefaultLead)?.roleKey ?? g.members[0].roleKey
    ), ge("idle"));
  }, h = (d) => {
    Ee((g) => {
      if (g.includes(d)) {
        if (g.length <= 1) return g;
        const B = g.filter((de) => de !== d);
        return ce === d && B[0] && ye(B[0]), B;
      }
      return [...g, d];
    });
  };
  if (!s) return null;
  const G = N.filter(
    (d) => d.isVideoStudioCapable !== !1
  ), me = N.filter(
    (d) => d.isVideoStudioCapable === !1
  ), Re = ae.trim().toLowerCase(), ke = Re ? me.map((d) => ({
    ...d,
    members: d.members.filter(
      (g) => g.displayName.toLowerCase().includes(Re) || g.specialtySummary.toLowerCase().includes(Re)
    )
  })).filter(
    (d) => d.name.toLowerCase().includes(Re) || d.members.length > 0
  ) : me, Le = G.length > 0 ? Y ? [...G, ...ke] : G : Y ? ke : [], he = Le.find((d) => d.groupId === ne) ?? Le[0] ?? null, $e = (d) => {
    if (v(!0), Z(d), d === "custom-bots") {
      const g = it(A);
      J(g), L(He(A, g, ""));
    } else if (he) {
      const g = he.members.map((B) => B.botId);
      J(g), L(He(he.members, g, ""));
    }
  }, Ne = (d) => {
    se(d.groupId);
    const g = d.members.map((B) => B.botId);
    J(g), L(He(d.members, g, ""));
  }, Se = S === "orca-group" ? he?.members ?? [] : A, C = S === "custom-bots" && F === "local" ? A.filter((d) => !d.isRemoteHost) : Se, le = new Set(q), Pe = Se.filter(
    (d) => le.has(d.botId)
  ), Fe = Pe.length, We = Se.length, qe = Se.some((d) => !d.isRemoteHost), Ze = Se.some((d) => d.isRemoteHost === !0), De = qe && Ze, Ye = (d) => {
    J((g) => {
      const B = g.includes(d), de = B ? g.filter((o) => o !== d) : [...g, d];
      return B && f === d ? L(He(Se, de, "")) : !B && !f && L(d), de;
    });
  }, Xe = (d) => {
    J((g) => g.includes(d) ? g : [...g, d]), L(d);
  }, Qe = () => {
    const d = C.map((g) => g.botId);
    J((g) => {
      const B = Array.from(/* @__PURE__ */ new Set([...g, ...d]));
      return L(
        (de) => He(Se, B, de)
      ), B;
    });
  }, Je = () => {
    J([]), L("");
  }, et = () => {
    const d = Se.filter((g) => !g.isRemoteHost).map((g) => g.botId);
    J(d), L(
      (g) => He(Se, d, g)
    );
  }, Be = () => {
    if (Fe === 0) return;
    const d = Pe.map((B) => B.botId), g = f && d.includes(f) ? f : d[0] ?? null;
    if (S === "orca-group" && he) {
      O({
        groupId: he.groupId,
        groupName: he.name,
        memberBotIds: d,
        defaultResponderBotId: g
      });
      return;
    }
    O({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: d,
      defaultResponderBotId: g
    });
  }, Te = () => {
    const d = {};
    for (const B of xe) {
      const de = (j[B] ?? "").trim();
      de && (d[B] = de);
    }
    const g = _e.trim();
    ge("idle"), U({
      templateId: ie.templateId,
      groupName: T.trim() || ie.defaultGroupName,
      selectedRoleKeys: [...xe],
      memberNameOverrides: d,
      defaultLeadRoleKey: ce,
      ...g ? { worktreeSelector: g } : {}
    });
  }, Me = () => {
    const d = ie.members.filter((g) => xe.includes(g.roleKey)).map((g) => ({
      roleKey: g.roleKey,
      requestedName: (j[g.roleKey] ?? g.defaultName).trim(),
      isDefaultLead: g.roleKey === ce
    }));
    M({
      templateId: ie.templateId,
      groupName: T.trim() || ie.defaultGroupName,
      memberRequests: d
    });
  }, Ke = w?.botPromptText ?? w?.guidedGroupSetupPayload?.starterPromptZh ?? null, Ge = async () => {
    if (!Ke || !$) return;
    let d = !1;
    try {
      d = !!await $(Ke);
    } catch {
      d = !1;
    }
    d ? ge("copied") : (ge("failed"), Ie(!0));
  }, Ue = w?.memberStatuses ?? [], m = Ue.filter(
    (d) => d.state === "ready_linked" || d.state === "created_missing_mcp"
  ).length, W = Ue.length, te = N.length === 0 && A.length === 0, re = x ? "正在接入本工程…" : S === "orca-group" && he ? `导入「${he.name}」（${Fe} 位成员）` : `接入已选 ${Fe} 位 Bot`, ze = (d) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: d }),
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
            De && /* @__PURE__ */ e.jsx(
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
            We,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: C.map((g) => {
          const B = le.has(g.botId), de = B && g.botId === f, o = g.hostLabel ?? (g.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${B ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${g.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${g.botId}`,
                      "aria-label": `选择 ${g.displayName}`,
                      checked: B,
                      onChange: () => Ye(g.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${g.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: g.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${g.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${g.botId}`,
                          children: o
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${g.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: g.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: g.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${de ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${g.botId}`,
                    "aria-pressed": de,
                    onClick: () => Xe(g.botId),
                    children: de ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            g.botId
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
              "aria-selected": k === "import-group",
              className: `ovs-wizard-tab-btn ${k === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => P("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": k === "create-template",
              className: `ovs-wizard-tab-btn ${k === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => P("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        y && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${_}`,
            role: _ === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": _,
            children: y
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
        k === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${S === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": S === "orca-group",
                          onClick: () => $e("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${S === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": S === "custom-bots",
                          onClick: () => $e("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  S === "orca-group" && me.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    Y && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: ae,
                        onChange: (d) => X(d.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": Y,
                        onClick: () => K((d) => !d),
                        children: Y ? "收起其他项目群组" : `展开其他项目群组 (${me.length})`
                      }
                    )
                  ] }),
                  S === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${F === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": F === "local",
                            onClick: () => Q("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${F === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": F === "all",
                            onClick: () => Q("all"),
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
                      onClick: E,
                      children: r ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              te ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => P("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : S === "orca-group" ? Le.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      A.length,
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
                    children: Le.map((d) => {
                      const g = he?.groupId === d.groupId, B = d.hostLabel ?? (d.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${g ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${d.groupId}`,
                          "aria-pressed": g,
                          onClick: () => Ne(d),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: d.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${d.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${d.groupId}`,
                                    children: B
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  d.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: d.members.map((de) => de.displayName).join(" · ") })
                          ]
                        },
                        d.groupId
                      );
                    })
                  }
                ),
                he && ze(`成员勾选：${he.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: x || !he || Fe === 0,
                    onClick: Be,
                    children: re
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                ze("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: x || Fe === 0,
                    onClick: Be,
                    children: re
                  }
                ) })
              ] })
            ]
          }
        ),
        k === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: tt.map((d) => {
                    const g = d.templateId === ie.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${g ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${d.templateId}`,
                        "aria-pressed": g,
                        onClick: () => c(d.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: d.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              d.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: d.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: d.members.map((B) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: B.isDefaultLead ? `★ ${B.defaultName}` : B.defaultName }, B.roleKey)) })
                        ]
                      },
                      d.templateId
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
                  onClick: () => Ae((d) => !d),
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
                            value: T,
                            onChange: (d) => ee(d.target.value),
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
                            value: _e,
                            onChange: (d) => be(d.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ie.members.map((d) => {
                      const g = xe.includes(d.roleKey), B = d.roleKey === ce;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${g ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${d.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${d.roleKey}`,
                                checked: g,
                                onChange: () => h(d.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${d.roleKey}`,
                                    disabled: !g,
                                    value: j[d.roleKey] ?? d.defaultName,
                                    onChange: (de) => oe((o) => ({
                                      ...o,
                                      [d.roleKey]: de.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !g,
                                    className: `ovs-crown-btn ${B ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${d.roleKey}`,
                                    onClick: () => ye(d.roleKey),
                                    children: B ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: d.purposeOneLine })
                            ] })
                          ] })
                        },
                        d.roleKey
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
                    disabled: x || xe.length === 0,
                    onClick: Te,
                    children: x ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: x,
                    onClick: Me,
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
                            W
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Ue.map((d) => {
                      const g = Tt[d.state] ?? Tt.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${d.roleKey}`,
                          "data-approval-state": d.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: d.isDefaultLead ? `★ ${d.displayName}` : d.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${g.cls}`, children: g.label })
                          ]
                        },
                        d.roleKey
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
                    "aria-expanded": je,
                    onClick: () => Ie((d) => !d),
                    children: je ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                je && /* @__PURE__ */ e.jsxs(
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
                          className: ue === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": ue,
                          onClick: () => {
                            Ge();
                          },
                          children: ue === "copied" ? "已重新复制 ✓" : ue === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Xs({
  open: s,
  locale: a,
  initialTab: t = "soul",
  bots: l,
  activeBotId: b = null,
  environmentId: p = "local",
  initialSoulState: r = null,
  onClose: x,
  onReadLocalBotSoul: w,
  onSaveLocalBotSoul: y,
  onMutateBotTools: _,
  onCreateClientHostedTeam: z
}) {
  const [u, D] = n.useState(t), [E, O] = n.useState(
    b ?? l[0]?.botId ?? ""
  ), [U, M] = n.useState(
    r
  ), [$, N] = n.useState(
    r?.editableBody ?? ""
  ), [A, V] = n.useState(
    r?.installedSkills ?? []
  ), [i, k] = n.useState(
    r?.hasVideoStudioMcp ?? !1
  ), [P, S] = n.useState(!1), [Z, I] = n.useState(null), [v, F] = n.useState(null), [Q, ne] = n.useState("OVS 创作团队"), [se, q] = n.useState("ovs-creative-team"), [J, f] = n.useState("video-director"), [L, Y] = n.useState("分镜导演"), [K, ae] = n.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (n.useEffect(() => {
    D(t);
  }, [t]), n.useEffect(() => {
    b && O(b);
  }, [b]), n.useEffect(() => {
    if (!(!s || u !== "soul" || !E || !w)) {
      if (r && r.botId === E) {
        M(r), N(r.editableBody), V(r.installedSkills), k(r.hasVideoStudioMcp);
        return;
      }
      S(!0), F(null), w({ botId: E, environmentId: p }).then((T) => {
        M(T), N(T.editableBody), V(T.installedSkills), k(T.hasVideoStudioMcp), !T.ok && T.error && F(T.error);
      }).catch((T) => {
        F(T instanceof Error ? T.message : String(T));
      }).finally(() => S(!1));
    }
  }, [s, u, E, p, w, r]), !s) return null;
  const X = at($), ve = async (T) => {
    if (T.preventDefault(), F(null), I(null), X) {
      F(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (st($) || Nt($)) {
      F(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!U || !y)) {
      S(!0);
      try {
        const ee = await y({
          botId: U.botId,
          editableBody: $,
          expectedRedLinesSha256: U.redLinesSha256,
          enabledSkills: A
        });
        ee.ok ? I(ee.messageZh) : F(ee.messageZh);
      } catch (ee) {
        F(ee instanceof Error ? ee.message : String(ee));
      } finally {
        S(!1);
      }
    }
  }, fe = async () => {
    if (!(!E || !_)) {
      S(!0), F(null), I(null);
      try {
        const ee = await _({
          environmentId: p,
          botId: E,
          action: i ? "rm" : "add",
          toolName: "video-studio"
        });
        ee.ok ? (k(ee.hasVideoStudioMcp), I(ee.messageZh)) : F(ee.messageZh);
      } catch (T) {
        F(T instanceof Error ? T.message : String(T));
      } finally {
        S(!1);
      }
    }
  }, ie = async (T) => {
    if (T.preventDefault(), F(null), I(null), at(Q) || at(L) || at(K)) {
      F("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (st(Q) || st(L) || st(K) || Nt(K)) {
      F("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (z) {
      S(!0);
      try {
        const ee = await z({
          teamId: se.trim(),
          teamName: Q.trim(),
          environmentId: p,
          roles: [
            {
              roleSlug: J.trim(),
              displayName: L.trim(),
              purpose: K.trim(),
              skills: jt.map((_e) => _e.skillId)
            }
          ]
        });
        ee.ok ? I(ee.messageZh) : F(ee.error ?? ee.messageZh);
      } catch (ee) {
        F(ee instanceof Error ? ee.message : String(ee));
      } finally {
        S(!1);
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
              onClick: x,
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
              onClick: () => D("soul"),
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
              onClick: () => D("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        Z && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: Z }),
        v && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: v }),
        u === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (T) => void ve(T), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: E,
                onChange: (T) => O(T.target.value),
                children: l.map((T) => /* @__PURE__ */ e.jsxs("option", { value: T.botId, children: [
                  T.displayName,
                  " (",
                  T.botId,
                  ")"
                ] }, T.botId))
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-mcp-row", children: [
            /* @__PURE__ */ e.jsxs("span", { children: [
              "视频工具（video-studio MCP）：",
              i ? "已挂载" : "未挂载"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "soul-toggle-mcp-btn",
                disabled: P || !_,
                onClick: () => void fe(),
                children: i ? "移除 video-studio 工具" : "一键挂载 video-studio 工具"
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
                value: $,
                onChange: (T) => N(T.target.value)
              }
            )
          ] }),
          X && /* @__PURE__ */ e.jsx(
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
              /* @__PURE__ */ e.jsx("code", { children: U?.redLinesSha256.slice(0, 12) || "—" })
            ] }),
            /* @__PURE__ */ e.jsx("pre", { className: "ovs-guided-prompt-pre", children: U?.lockedRedLines || "（当前 SOUL.md 未声明 ## Red Lines 区块）" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-skills-grid", "data-testid": "soul-skills-toggles", children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Video Studio 技能开关" }),
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: jt.map((T) => {
              const ee = A.includes(T.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: ee,
                    onChange: (_e) => {
                      V(
                        (be) => _e.target.checked ? [.../* @__PURE__ */ new Set([...be, T.skillId])] : be.filter((xe) => xe !== T.skillId)
                      );
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: T.name })
              ] }, T.skillId);
            }) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "soul-save-btn",
              disabled: P || X || !U?.ok,
              children: P ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (T) => void ie(T), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: Q,
                onChange: (T) => ne(T.target.value)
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
                value: se,
                onChange: (T) => q(T.target.value)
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
                value: J,
                onChange: (T) => f(T.target.value)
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
                onChange: (T) => Y(T.target.value)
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
                onChange: (T) => ae(T.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: P || !z,
              children: P ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function hs(s) {
  return xa[s === "director-bot" || s === "visual-grade-bot" || s === "audio-beat-bot" || s === "edit-export-bot" ? s : "director-bot"];
}
function Qs({
  open: s,
  locale: a,
  pendingPatches: t,
  pendingNeedsMeCards: l,
  activeExecutionPlan: b,
  conflictSessions: p,
  autoApprovePolicy: r,
  conflictAuditLog: x,
  rolledBackAuditIds: w,
  activeComparePatchId: y,
  activeCompareCandidateId: _,
  pendingNeedsMeDecisionIds: z,
  onClose: u,
  onAcceptPatch: D,
  onRejectPatch: E,
  onToggleComparePatch: O,
  onSelectNeedsMeOption: U,
  onFreeformNeedsMeReply: M,
  onToggleSplitCompareCandidate: $,
  onToggleAutoApprovePolicy: N,
  onRollbackConflictAudit: A
}) {
  if (!s) return null;
  const V = new Set(w), i = [...x].reverse().find((k) => !V.has(k.auditId));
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
            children: l.map((k) => {
              const P = k.conflictId ? p.find((S) => S.conflictId === k.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                ka,
                {
                  locale: a,
                  card: k,
                  activePlan: b,
                  conflictSession: P,
                  autoApprovePolicy: r,
                  conflictAuditLog: x,
                  rolledBackAuditIds: w,
                  activeCompareCandidateId: _,
                  actionPending: !!z?.has(k.decisionId),
                  onSelectOption: U,
                  onFreeformReply: M,
                  onToggleSplitComparePatch: $,
                  onToggleAutoApprovePolicy: N,
                  onRollbackConflictAudit: A
                },
                k.decisionId
              );
            })
          }
        ),
        i && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                i.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => A(i.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        t.length === 0 && l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: t.map((k) => {
          const P = hs(k.authorBotId), S = y === k.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${k.patchId}`,
              style: { borderLeftColor: P.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${P.colorHex}26`,
                        color: P.colorHex,
                        borderColor: `${P.colorHex}66`
                      },
                      children: P.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: k.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${k.patchId}`,
                      onClick: () => D(k.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${S ? "aio-btn-active" : ""}`,
                      onClick: () => O(k.patchId),
                      children: S ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => E(k.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            k.patchId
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
const Js = n.memo(function({
  open: a,
  locale: t,
  items: l,
  loading: b = !1,
  truncated: p = !1,
  errorMessage: r = null,
  assetReferenceUris: x,
  onToggleOpen: w,
  onClose: y,
  onRefresh: _,
  onImportMedia: z,
  onAddToTimeline: u,
  onSetAsReferenceAsset: D,
  onRevealInFinder: E
}) {
  if (typeof globalThis < "u") {
    const f = globalThis;
    f.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ = (f.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ ?? 0) + 1;
  }
  const [O, U] = n.useState(!1), [M, $] = n.useState("all"), [N, A] = n.useState(""), [V, i] = n.useState("latest"), [k, P] = n.useState(
    null
  ), [S, Z] = n.useState(null), I = n.useRef(null), v = n.useRef(null), F = n.useRef(null);
  n.useEffect(() => {
    if (!a) {
      P(null);
      return;
    }
    if (k) {
      const f = l.find((L) => L.id === k.id);
      f ? f !== k && P(f) : P(null);
    }
  }, [a, l, k]), n.useEffect(() => {
    if (!S) return;
    const f = setTimeout(() => Z(null), 2600);
    return () => clearTimeout(f);
  }, [S]), n.useEffect(() => {
    if (!a || O || k || typeof document > "u")
      return;
    const f = (L) => {
      const Y = L.target;
      Y && (I.current?.contains(Y) || v.current?.contains(Y) || F.current?.contains(Y) || y());
    };
    return document.addEventListener("pointerdown", f, !0), document.addEventListener("mousedown", f, !0), () => {
      document.removeEventListener("pointerdown", f, !0), document.removeEventListener("mousedown", f, !0);
    };
  }, [a, O, k, y]), n.useEffect(() => {
    if (!a || typeof window > "u") return;
    const f = (L) => {
      L.key === "Escape" && (L.preventDefault(), L.stopPropagation(), k ? P(null) : y());
    };
    return window.addEventListener("keydown", f, !0), () => window.removeEventListener("keydown", f, !0);
  }, [a, k, y]);
  const Q = n.useMemo(() => {
    const f = N.trim().toLowerCase(), Y = [...l.filter((K) => {
      if (!gs(K, M, x))
        return !1;
      if (!f) return !0;
      const ae = bt(K.sourceTag, t).toLowerCase();
      return [
        K.name,
        K.uri,
        K.filePath,
        ae,
        K.assetReferenceKind ?? "",
        ...K.usedInTimelineNames
      ].join(" ").toLowerCase().includes(f);
    })];
    return Y.sort((K, ae) => {
      if (V === "name")
        return K.name.localeCompare(ae.name, t);
      if (V === "type") {
        const X = K.mediaKind.localeCompare(ae.mediaKind);
        return X !== 0 ? X : K.name.localeCompare(ae.name, t);
      }
      return ae.modifiedAtMs !== K.modifiedAtMs ? ae.modifiedAtMs - K.modifiedAtMs : K.name.localeCompare(ae.name, t);
    }), Y;
  }, [l, M, x, N, V, t]), ne = n.useCallback(
    async (f, L) => {
      if (L?.stopPropagation(), !u) return;
      const Y = await u(f);
      Z(
        Y ? t === "zh-CN" ? `已将「${f.name}」添加到时间轴` : `Added "${f.name}" to timeline` : t === "zh-CN" ? `无法添加到时间轴：${f.name}` : `Could not add "${f.name}"`
      );
    },
    [u, t]
  ), se = n.useCallback(
    async (f, L) => {
      if (L?.stopPropagation(), !D) return;
      const Y = await D(f);
      Z(
        Y ? t === "zh-CN" ? `已设为参考资产：${f.name}` : `Saved "${f.name}" as reference asset` : t === "zh-CN" ? `设置参考资产失败：${f.name}` : `Failed to set reference "${f.name}"`
      );
    },
    [D, t]
  ), q = n.useCallback(
    async (f, L) => {
      L?.stopPropagation(), !(!E || !f.canReveal || !f.filePath) && await E(f);
    },
    [E]
  ), J = k && Lt(k.playbackUrl) ? k.playbackUrl : null;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        ref: v,
        type: "button",
        className: `ovs-reslib-floating-toggle ${a ? "ovs-reslib-floating-toggle-open" : ""}`,
        "data-testid": "resource-library-toggle",
        "aria-expanded": a,
        "aria-label": t === "zh-CN" ? "项目资源库 (Cmd+Shift+L)" : "Resource Library (Cmd+Shift+L)",
        title: t === "zh-CN" ? "项目资源库 (Cmd+Shift+L)" : "Resource Library (Cmd+Shift+L)",
        onClick: w,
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
        ref: I,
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
                Q.length,
                "/",
                l.length,
                p ? "+" : ""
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
                  disabled: b,
                  onClick: _,
                  children: b ? t === "zh-CN" ? "刷新中…" : "Refreshing…" : t === "zh-CN" ? "刷新" : "Refresh"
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
                  onClick: () => U((f) => !f),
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
                  onClick: y,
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
                value: N,
                onChange: (f) => A(f.target.value)
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "select",
              {
                className: "ovs-reslib-sort-select",
                "data-testid": "resource-library-sort",
                "aria-label": t === "zh-CN" ? "排序方式" : "Sort resources",
                value: V,
                onChange: (f) => i(f.target.value),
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
              children: xs.map((f) => {
                const L = M === f.id;
                return /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": L,
                    className: `ovs-reslib-cat-pill ${L ? "ovs-reslib-cat-pill-active" : ""}`,
                    "data-testid": `resource-category-${f.id}`,
                    onClick: () => $(f.id),
                    children: t === "zh-CN" ? f.labelZh : f.labelEn
                  },
                  f.id
                );
              })
            }
          ),
          (S || r) && /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-reslib-banner ${r ? "ovs-reslib-banner-error" : ""}`,
              "data-testid": "resource-library-status",
              children: r ?? S
            }
          ),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-grid", "data-testid": "resource-library-grid", children: Q.length === 0 ? /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-reslib-empty",
              "data-testid": "resource-library-empty",
              children: b ? t === "zh-CN" ? "正在扫描项目资源…" : "Indexing project resources…" : t === "zh-CN" ? "暂无匹配素材，可点击「导入本地素材」或通过 AI 生成。" : "No matching resources found."
            }
          ) : Q.map((f) => {
            const L = Lt(f.playbackUrl) ? f.playbackUrl : null, Y = f.isReferenceAsset || !!(x?.has(f.uri) || x?.has(f.filePath)), K = bt(f.sourceTag, t), ae = [
              fs(f.durationSec),
              f.width && f.height ? `${f.width}×${f.height}` : "",
              vs(f.sizeBytes)
            ].filter(Boolean);
            return /* @__PURE__ */ e.jsxs(
              "article",
              {
                className: "ovs-reslib-card",
                "data-testid": "resource-library-card",
                "data-resource-id": f.id,
                children: [
                  /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-reslib-preview",
                      "data-testid": "resource-card-preview",
                      role: "button",
                      tabIndex: 0,
                      onClick: () => P(f),
                      onKeyDown: (X) => {
                        (X.key === "Enter" || X.key === " ") && (X.preventDefault(), P(f));
                      },
                      children: [
                        f.mediaKind === "video" && L ? /* @__PURE__ */ e.jsx(
                          "video",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: L,
                            muted: !0,
                            playsInline: !0,
                            preload: "metadata",
                            onMouseEnter: (X) => {
                              X.currentTarget.play().catch(() => {
                              });
                            },
                            onMouseLeave: (X) => {
                              X.currentTarget.pause();
                            }
                          }
                        ) : f.mediaKind === "image" && L ? /* @__PURE__ */ e.jsx(
                          "img",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: L,
                            alt: f.name,
                            loading: "lazy"
                          }
                        ) : f.mediaKind === "audio" && L ? /* @__PURE__ */ e.jsxs(
                          "div",
                          {
                            className: "ovs-reslib-audio-preview",
                            onClick: (X) => X.stopPropagation(),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-audio-icon", "aria-hidden": "true", children: "♪" }),
                              /* @__PURE__ */ e.jsx(
                                "audio",
                                {
                                  className: "ovs-reslib-audio-player",
                                  controls: !0,
                                  preload: "metadata",
                                  src: L
                                }
                              )
                            ]
                          }
                        ) : f.brandHexColors?.length ? /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-palette-swatches", children: f.brandHexColors.slice(0, 5).map((X) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "ovs-reslib-swatch",
                            style: { backgroundColor: X },
                            title: X
                          },
                          X
                        )) }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: f.mediaKind === "3d" ? "3D" : f.mediaKind.toUpperCase() }) }),
                        f.isRenderOutput && /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-corner-pill", children: t === "zh-CN" ? "成片" : "Render" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-card-body", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-title", title: f.name, children: f.name }),
                    ae.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-meta", children: ae.join(" · ") }),
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-badges", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-source",
                          "data-testid": "resource-source-badge",
                          children: K
                        }
                      ),
                      Y && /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-ref",
                          "data-testid": "resource-ref-badge",
                          children: t === "zh-CN" ? "参考资产" : "Reference"
                        }
                      ),
                      f.usedInTimelineNames.length > 0 && /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-timeline",
                          "data-testid": "resource-timeline-badge",
                          children: f.usedInTimelineNames.join(" · ")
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
                          disabled: !u || f.mediaKind !== "video" && f.mediaKind !== "image" && f.mediaKind !== "audio",
                          onClick: (X) => void ne(f, X),
                          children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-set-reference",
                          disabled: !D,
                          onClick: (X) => void se(f, X),
                          children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-reveal",
                          disabled: !E || !f.canReveal || !f.filePath,
                          onClick: (X) => void q(f, X),
                          children: t === "zh-CN" ? "在 Finder 中显示" : "Reveal in Finder"
                        }
                      )
                    ] })
                  ] })
                ]
              },
              f.id
            );
          }) })
        ]
      }
    ),
    a && k && /* @__PURE__ */ e.jsx(
      "div",
      {
        ref: F,
        className: "ovs-reslib-lightbox-backdrop",
        "data-testid": "resource-library-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": k.name,
        onClick: () => P(null),
        children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-reslib-lightbox-card",
            onClick: (f) => f.stopPropagation(),
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-head", children: [
                /* @__PURE__ */ e.jsxs("div", { children: [
                  /* @__PURE__ */ e.jsx("h3", { className: "ovs-reslib-lightbox-title", children: k.name }),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-sub", children: [
                    bt(k.sourceTag, t),
                    k.usedInTimelineNames.length > 0 ? ` · ${k.usedInTimelineNames.join(" · ")}` : ""
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-close",
                    "aria-label": t === "zh-CN" ? "关闭预览" : "Close Lightbox",
                    onClick: () => P(null),
                    children: "✕"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-lightbox-stage", children: k.mediaKind === "video" && J ? /* @__PURE__ */ e.jsx(
                "video",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: J,
                  controls: !0,
                  autoPlay: !0,
                  muted: !0
                }
              ) : k.mediaKind === "image" && J ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: J,
                  alt: k.name
                }
              ) : k.mediaKind === "audio" && J ? /* @__PURE__ */ e.jsx(
                "audio",
                {
                  className: "ovs-reslib-lightbox-audio",
                  src: J,
                  controls: !0,
                  autoPlay: !0
                }
              ) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: k.uri }) }) }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-foot", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "resource-lightbox-add-timeline",
                    disabled: !u || k.mediaKind !== "video" && k.mediaKind !== "image" && k.mediaKind !== "audio",
                    onClick: () => void ne(k),
                    children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-set-reference",
                    disabled: !D,
                    onClick: () => void se(k),
                    children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-reveal",
                    disabled: !E || !k.canReveal || !k.filePath,
                    onClick: () => void q(k),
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
  Ms as A,
  Ks as B,
  $s as C,
  zs as D,
  Vs as E,
  Us as G,
  Es as I,
  Ds as M,
  Fs as O,
  Qs as P,
  Js as R,
  Zs as S,
  Xs as T,
  Gs as V,
  _t as W,
  Ls as a,
  Ps as b,
  Ts as c,
  Rs as d,
  Is as e,
  _s as f,
  As as g,
  Os as h,
  Hs as i,
  Ws as j,
  qs as k,
  Ys as l,
  Bs as m,
  ws as n,
  Ss as s
};
