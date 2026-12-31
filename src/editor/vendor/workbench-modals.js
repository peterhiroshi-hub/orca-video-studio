/* Bundled offline from IcestoneTech/video-studio-core@3181c2fd6df22a1ea0cf92929156ab5f5e793ac1 (@ovs/workbench-ui) */
import { AestheticEvaluationReportSchema as Gt, af as Wt, SIM_RETRIEVAL_TOP_K as qt, ag as Yt, ah as Xt, ai as Qt, a0 as ft, aj as lt, a8 as Dt, MATH_EXPLAINER_TEMPLATES as yt, ak as Jt, w as ea, getMathExplainerTemplate as jt, al as ta, am as aa, getProjectTimelines as sa, getActiveTimelineId as na, x as ia, ab as oa, y as dt, an as ra, ao as vt, ap as la, aq as ct, ar as Ft, as as da, at as ca, au as ua, ad as ma, ae as pa, a4 as ha, av as ba, aw as xa, ax as ga, ay as va, az as at, containsPlaintextApiCredential as st, DEFAULT_BUILTIN_OVS_SKILLS as Nt, hasRedLinesHeading as nt, hasUnclosedCodeFence as Ct, Z as fa } from "./core-schema.js";
import { g as ya, G as ut, u as ja, c as Na, f as Ca, b as ka, a as Sa, S as wa, N as Ia } from "./workbench-components.js";
import { r as s, j as e } from "./react-vendor.js";
import { o as Bt, s as We, a as kt, d as _a, n as Ea } from "./zod-vendor.js";
import { o as mt, M as St, P as wt, j as It, l as Ra, n as Aa } from "./ovs-engines.js";
const _t = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], za = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, Ma = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function $a(n) {
  return Wt(n) || za.test(n);
}
const Ta = Bt({
  timecode: We().trim().min(1).max(40).optional(),
  label: We().trim().min(1).max(240)
}).strict(), La = Bt({
  title: We().trim().min(1).max(160),
  lutLabel: We().trim().min(1).max(120).optional(),
  lutId: We().trim().min(1).max(80).optional(),
  bpm: Ea().finite().positive().max(300).optional(),
  pacing: We().trim().min(1).max(120).optional(),
  budgetLabel: We().trim().min(1).max(80).optional(),
  hook0to3s: We().trim().min(1).max(400),
  midBeats: kt(_a([We().trim().min(1).max(240), Ta])).max(12).optional(),
  ctaEndcard: We().trim().min(1).max(240).optional(),
  activeSimPreferences: kt(We().trim().min(1).max(160)).max(5).optional(),
  scopeTag: We().trim().min(1).max(80).optional()
}).strict();
function Oa(n) {
  let a;
  try {
    a = JSON.parse(n);
  } catch {
    return null;
  }
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const t = a, o = t.budgetLabel ?? (typeof t.budgetUsd == "number" && Number.isFinite(t.budgetUsd) ? `$${t.budgetUsd.toFixed(2)}` : typeof t.budget == "number" && Number.isFinite(t.budget) ? `$${t.budget.toFixed(2)}` : t.budget), b = {
    title: t.title,
    ...t.lutLabel !== void 0 || t.cinematicLut !== void 0 ? { lutLabel: t.lutLabel ?? t.cinematicLut } : {},
    ...t.lutId !== void 0 ? { lutId: t.lutId } : {},
    ...t.bpm !== void 0 ? { bpm: t.bpm } : {},
    ...t.pacing !== void 0 ? { pacing: t.pacing } : {},
    ...o !== void 0 ? { budgetLabel: o } : {},
    hook0to3s: t.hook0to3s ?? t.hook,
    ...t.midBeats !== void 0 || t.beats !== void 0 ? { midBeats: t.midBeats ?? t.beats } : {},
    ...t.ctaEndcard !== void 0 ? { ctaEndcard: t.ctaEndcard } : {},
    ...t.activeSimPreferences !== void 0 || t.rememberedPreferences !== void 0 ? {
      activeSimPreferences: t.activeSimPreferences ?? t.rememberedPreferences
    } : {},
    ...t.scopeTag !== void 0 ? { scopeTag: t.scopeTag } : {}
  }, m = La.safeParse(b);
  return m.success ? m.data : null;
}
function Pa(n) {
  if (typeof n != "string") return;
  const a = n.trim();
  return Ma.test(a) ? a : void 0;
}
function pt(n, a) {
  if (typeof n != "string") return;
  const t = n.trim();
  return t.length > 0 && t.length <= a ? t : void 0;
}
function Da(n) {
  let a;
  try {
    a = JSON.parse(n);
  } catch {
    return null;
  }
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const t = a, o = pt(
    t.contactSheetPngPath,
    4096
  ), b = Pa(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), m = pt(t.videoPath, 4096), l = pt(t.scopeTag, 80);
  let x = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    x = t.report;
  else {
    const {
      contactSheetPngPath: N,
      contactSheetPreviewDataUrl: _,
      previewDataUrl: z,
      videoPath: u,
      scopeTag: U,
      ...y
    } = t;
    x = y;
  }
  const I = Gt.safeParse(x);
  return I.success ? {
    report: I.data,
    ...o ? { contactSheetPngPath: o } : {},
    ...b ? { contactSheetPreviewDataUrl: b } : {},
    ...m ? { videoPath: m } : {},
    ...l ? { scopeTag: l } : {}
  } : null;
}
const Fa = /^\s*```ovs-treatment\s*$/, Ba = /^\s*```ovs-aesthetic-report\s*$/, Ua = /^\s*```\s*$/;
function zs(n) {
  const a = n.split(/\r\n?|\n/), t = [];
  let o = [];
  const b = () => {
    const l = o.join(`
`);
    o = [], l.trim().length > 0 && t.push({ kind: "markdown", text: l });
  };
  let m = 0;
  for (; m < a.length; ) {
    const l = a[m], x = Fa.test(l), I = !x && Ba.test(l);
    if (!x && !I) {
      o.push(l), m += 1;
      continue;
    }
    const N = m, _ = [];
    m += 1;
    let z = !1;
    for (; m < a.length; ) {
      if (Ua.test(a[m])) {
        z = !0, m += 1;
        break;
      }
      _.push(a[m]), m += 1;
    }
    if (!z) {
      o.push(...a.slice(N, m));
      continue;
    }
    const u = _.join(`
`);
    if (x) {
      const U = Oa(u);
      if (U) {
        b(), t.push({
          kind: "treatment",
          rawBlock: u,
          data: U
        });
        continue;
      }
    } else {
      const U = Da(u);
      if (U) {
        b(), t.push({
          kind: "aesthetic-report",
          rawBlock: u,
          data: U
        });
        continue;
      }
    }
    o.push(...a.slice(N, m));
  }
  return b(), t;
}
function Ms(n) {
  const a = n.filter((o) => o.status === "ADOPTED").slice(0, qt);
  return a.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${a.map(
    (o) => `- [${o.scopeTag}] ${o.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function $s(n) {
  return Yt(n);
}
function Ts(n, a) {
  return Xt(n, a);
}
const Et = Object.freeze([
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
]), Ls = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Os = Object.freeze([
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
function Ps(n, a = 120, t = 48e3) {
  const o = Math.max(1, Math.min(30, n)), b = Math.max(60, Math.min(200, a)), m = Math.round(o * t), l = new Float32Array(m), x = Math.round(60 / b * t), I = Math.round(0.025 * t);
  for (let N = 0; N < m; N += x) {
    const _ = Math.min(m, N + I);
    for (let z = N; z < _; z += 1) {
      const u = 1 - (z - N) / I, U = (z - N) / t;
      l[z] = 0.85 * u * Math.sin(2 * Math.PI * 120 * U);
    }
  }
  return l;
}
function Va(n) {
  const a = Date.parse(n);
  if (!Number.isFinite(a)) return "";
  try {
    return new Date(a).toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return n.slice(0, 16);
  }
}
function Ds({
  open: n,
  locale: a,
  boundProjectPath: t,
  projects: o,
  loading: b,
  statusMessage: m,
  onClose: l,
  onOpenNativeDialog: x,
  onNewProject: I,
  onSaveProject: N,
  onOpenKnownProject: _
}) {
  const z = s.useRef(null);
  return s.useEffect(() => {
    if (!n || typeof window > "u" || typeof document > "u") return;
    const u = (y) => {
      y.key === "Escape" && (y.preventDefault(), y.stopPropagation(), l());
    }, U = (y) => {
      const O = y.target;
      O && (z.current?.contains(O) || O instanceof Element && O.closest('[data-testid="topbar-open-project-menu-btn"]') || l());
    };
    return window.addEventListener("keydown", u), document.addEventListener("mousedown", U), () => {
      window.removeEventListener("keydown", u), document.removeEventListener("mousedown", U);
    };
  }, [n, l]), n ? /* @__PURE__ */ e.jsxs(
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
              onClick: l,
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
                l(), x();
              },
              children: a === "zh-CN" ? "从本地打开已有工程… (Cmd+O)" : "Open Project… (Cmd+O)"
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-sub-actions", children: [
            I && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-new-btn",
                onClick: () => {
                  l(), I();
                },
                children: a === "zh-CN" ? "新建空白工程" : "New Project"
              }
            ),
            N && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-save-btn",
                onClick: () => {
                  N();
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-project-local-list", "data-testid": "project-menu-local-list", children: o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text aio-project-empty", children: b ? "正在读取本地项目…" : "暂无本地项目" }) : o.map((u) => {
            const U = !!(t && u.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${U ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: u.filePath,
                onClick: () => {
                  l(), _?.(u.filePath);
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-project-local-name", children: u.name }),
                    U && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-meta", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      u.timelineCount,
                      " 条时间轴"
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { children: Va(u.updatedAtIso) })
                  ] })
                ]
              },
              u.filePath
            );
          }) })
        ] }),
        m && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-status", role: "status", children: m })
      ]
    }
  ) : null;
}
function Fs({
  open: n,
  report: a,
  defaultScopeTag: t = "current-style",
  onClose: o,
  onSubmitTasteCorrection: b
}) {
  const [m, l] = s.useState(""), [x, I] = s.useState(
    "current_style"
  ), [N, _] = s.useState(!1), [z, u] = s.useState(null), [U, y] = s.useState(null);
  if (!n) return null;
  const O = x === "global" ? "global" : t.trim() || "current-style", D = (M) => {
    const k = !!z;
    u(null), y(null), l((R) => {
      const K = R.trim();
      if (k || !K || _t.includes(K))
        return M;
      const i = `${K}；${M}`;
      return i.length <= 140 ? i : M;
    });
  }, P = async (M) => {
    M.preventDefault(), u(null), y(null);
    const k = m.trim();
    if (!k) {
      u("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (k.length > 140) {
      u("纠偏指令请控制在 140 字以内。");
      return;
    }
    if ($a(k)) {
      u("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    _(!0);
    try {
      const R = await b({
        directive: k,
        scopeMode: x,
        scopeTag: O,
        report: a
      });
      if (R && !R.ok) {
        u("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      y("已沉淀到团队品味经验并派发局部返修"), l("");
    } catch (R) {
      u(
        R instanceof Error ? R.message : "提交品味纠偏失败，请检查输入。"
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
              onClick: o,
              children: "✕"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: _t.map((M) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${m.trim() === M ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${M}`,
            onClick: () => D(M),
            children: M
          },
          M
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (M) => void P(M), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: m,
              disabled: N,
              onChange: (M) => {
                l(M.target.value), z && u(null), U && y(null);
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
                  onChange: () => I("current_style")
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
                  onChange: () => I("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          z && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: z }),
          U && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: U }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-submit-row", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "taste-correction-submit",
              disabled: N,
              children: N ? "正在沉淀并派发…" : "沉淀经验并立即返修"
            }
          ) })
        ] })
      ]
    }
  );
}
const Za = [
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
], Ha = [
  "fal",
  "runway",
  "flux",
  "kling",
  "veo",
  "comfyui"
];
function Ka(n) {
  for (const a of Ha) {
    const t = n.find((o) => o.providerId === a);
    if (t?.lastBalance && (t.lastBalance.status === "available" || t.lastBalance.status === "permission_required"))
      return t;
  }
  return null;
}
function Ga(n, a) {
  if (a.status === "available" && a.unit === "usd" && a.amount !== void 0) {
    const t = a.amount < 0 ? "-" : "";
    return `${n} 账户余额：${t}$${Math.abs(a.amount).toFixed(2)}`;
  }
  return `${n} 账户余额：${a.formattedLabel}`;
}
function Bs({
  open: n,
  locale: a,
  permissionMode: t,
  budgetGuard: o,
  projectSpentUsd: b,
  costLedger: m,
  vaultRecords: l = [],
  onRefreshProviderBalance: x,
  onChangePermissionMode: I,
  onUpdateBudgetCap: N,
  onOpenModelSettings: _
}) {
  const [z, u] = s.useState(
    () => o.projectCostCapUsd.toFixed(2)
  ), [U, y] = s.useState(
    () => o.runCostCapUsd.toFixed(2)
  ), [O, D] = s.useState(null), [P, M] = s.useState(!1), k = s.useRef(!1), R = s.useRef(0), K = s.useRef(!0);
  if (s.useEffect(() => (K.current = !0, () => {
    K.current = !1, k.current = !1, R.current += 1;
  }), []), s.useEffect(() => {
    u(o.projectCostCapUsd.toFixed(2)), y(o.runCostCapUsd.toFixed(2)), D(null), n || (k.current = !1, R.current += 1, M(!1));
  }, [n, o.projectCostCapUsd, o.runCostCapUsd]), !n) return null;
  const i = Qt(o), V = Math.max(0.01, o.projectCostCapUsd), w = i ? 0 : Math.min(100, Math.round(b / V * 100)), E = `$${b.toFixed(2)}/$${Number.isInteger(o.projectCostCapUsd) ? o.projectCostCapUsd.toFixed(0) : o.projectCostCapUsd.toFixed(2)}`, H = () => {
    if (!N) return;
    const g = z.trim(), F = U.trim(), B = g === "" ? Number.NaN : Number(g), se = F === "" ? Number.NaN : Number(F);
    if (!Number.isFinite(B) || !Number.isFinite(se) || B < 0 || B > 1e5 || se < 0 || se > 100) {
      D(
        a === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let ne = lt(se, "runCostCapUsd"), q = lt(B, "projectCostCapUsd");
    const ie = o.projectCostCapUsd <= 0 || o.runCostCapUsd <= 0, pe = q < o.projectCostCapUsd - 1e-12, X = Math.abs(ne - o.runCostCapUsd) <= 1e-12;
    ie && q > o.projectCostCapUsd + 1e-12 && q > 0 && X && ne <= 0 ? ne = lt(
      Math.min(Dt.runCostCapUsd, q),
      "runCostCapUsd"
    ) : ne > q + 1e-12 && (pe && X ? ne = q : q = ne), D(null), u(q.toFixed(2)), y(ne.toFixed(2)), N(ne, q);
  }, A = Ka(l);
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
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: i ? a === "zh-CN" ? `单次上限 $0.00 · 工程 ${E}（$0 纯本地）` : `Run $0.00 · Project ${E} ($0 Local)` : `单次上限 $${o.runCostCapUsd.toFixed(2)} · 工程 ${E}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Za.map((g) => {
          const F = t === g.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": F,
              className: `aio-chip-btn ${F ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${g.mode}`,
              title: g.descZh,
              onMouseDown: (B) => B.preventDefault(),
              onClick: () => I?.(g.mode),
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
              style: { width: `${w}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            w,
            "%"
          ] })
        ] }),
        A && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: A.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Ga(
                A.providerId,
                A.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: P || !x,
                  onMouseDown: (g) => g.preventDefault(),
                  onClick: () => {
                    if (!x || k.current) return;
                    k.current = !0;
                    const g = ++R.current;
                    M(!0), (async () => {
                      try {
                        await x(A.providerId);
                      } catch {
                      } finally {
                        R.current === g && (k.current = !1, K.current && M(!1));
                      }
                    })();
                  },
                  children: P ? "刷新中" : "刷新"
                }
              )
            ]
          }
        ),
        N && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${i ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (g) => g.preventDefault(),
                onClick: () => {
                  D(null), N(0, 0);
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
                className: `aio-chip-btn ${!i && Math.abs(o.runCostCapUsd - g.run) <= 1e-6 && Math.abs(o.projectCostCapUsd - g.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (F) => F.preventDefault(),
                onClick: () => {
                  D(null), N(g.run, g.proj);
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
                    u(g.target.value), O && D(null);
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
                  value: U,
                  onChange: (g) => {
                    y(g.target.value), O && D(null);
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
        m.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: m.slice(-6).map((g) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            ft(g.stepId),
            " ·",
            " ",
            ft(g.providerId)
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
const Wa = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function Us({
  open: n,
  locale: a,
  orcaConnected: t,
  loadingEngines: o = !1,
  loadingModels: b = !1,
  engines: m,
  models: l,
  selectedAgentId: x,
  selectedModelId: I,
  selectedEffort: N,
  hasActiveSession: _,
  onSelectEngine: z,
  onSelectModel: u,
  onSelectEffort: U
}) {
  if (!n) return null;
  const y = !t || m.length === 0, O = l.find((P) => P.modelId === I) ?? l.find((P) => P.isDefault) ?? l[0] ?? null, D = !!(O && O.effortsKnown !== !1 && O.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: y ? /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "ovs-model-offline-box",
          "data-testid": "composer-model-offline-notice",
          children: [
            /* @__PURE__ */ e.jsx("strong", { children: o ? "正在检测本机 Agent 引擎…" : "离线内置引擎（未连接 Orca）" }),
            /* @__PURE__ */ e.jsx("small", { children: "连接 Orca 后将自动加载本机真实已安装引擎（Codex / Antigravity / Claude 等）与对应模型列表。" })
          ]
        }
      ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "已安装引擎" : "ENGINES" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: m.map((P) => {
          const M = P.agentId === x;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": M,
              className: `aio-chip-btn ${M ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${P.agentId}`,
              onMouseDown: (k) => k.preventDefault(),
              onClick: () => z(P.agentId),
              children: P.displayName
            },
            P.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "可用模型" : "MODELS" }),
        b ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: l.map((P) => {
          const M = P.modelId === O?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": M,
              className: `ovs-harness-menu-item ${M ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${P.modelId}`,
              onMouseDown: (k) => k.preventDefault(),
              onClick: () => u(
                P.modelId,
                P.defaultEffort ?? P.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  M ? "✓ " : "",
                  P.label
                ] }),
                P.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            P.modelId
          );
        }) }),
        D && O && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: O.efforts.map((P) => {
            const M = (N ?? O.defaultEffort) === P;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${M ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${P}`,
                onMouseDown: (k) => k.preventDefault(),
                onClick: () => U(P),
                children: Wa[P]
              },
              P
            );
          }) })
        ] }),
        _ && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function Vs({
  open: n,
  locale: a,
  onPickAttachment: t,
  onTriggerMention: o,
  onTriggerSlash: b,
  onTriggerSkills: m
}) {
  return n ? /* @__PURE__ */ e.jsxs(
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
            onMouseDown: (l) => l.preventDefault(),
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
            onMouseDown: (l) => l.preventDefault(),
            onClick: o,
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
            onMouseDown: (l) => l.preventDefault(),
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
            onMouseDown: (l) => l.preventDefault(),
            onClick: m,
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
function Zs({
  open: n,
  locale: a,
  members: t,
  defaultResponderBotId: o,
  mentionOnly: b,
  onSelectResponder: m,
  onSelectMentionOnly: l
}) {
  return n ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-replies-popover",
      "data-testid": "composer-replies-popover",
      role: "listbox",
      "aria-label": a === "zh-CN" ? "选择默认回复成员" : "Default Responder",
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "默认接单成员" : "DEFAULT RESPONDER" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((x) => {
          const I = !b && x.botId === o;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": I,
              className: `ovs-harness-menu-item ${I ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${x.botId}`,
              onMouseDown: (N) => N.preventDefault(),
              onClick: () => m(x.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  I ? "✓ " : "",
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
            onClick: l,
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
function Hs({
  open: n,
  locale: a,
  memberName: t,
  members: o = [],
  selectedMemberId: b = null,
  onSelectMember: m,
  environments: l,
  activeEnvironmentId: x,
  sessions: I,
  activeSessionId: N,
  loading: _ = !1,
  onClose: z,
  onSelectEnvironment: u,
  onSelectSession: U,
  onInspectSession: y,
  onCreateNewSession: O,
  onRenameSession: D
}) {
  const [P, M] = s.useState(null), [k, R] = s.useState("");
  if (!n) return null;
  const K = o.find((i) => i.botId === b)?.displayName ?? t;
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
            K,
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
        o.length > 1 && m && /* @__PURE__ */ e.jsx("div", { className: "ovs-session-member-tabs", "data-testid": "session-member-tabs", children: o.map((i) => {
          const V = i.botId === b;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${V ? "aio-btn-active" : ""}`,
              "data-testid": `session-member-tab-${i.botId}`,
              onMouseDown: (w) => w.preventDefault(),
              onClick: () => {
                M(null), m(i.botId);
              },
              children: i.displayName
            },
            i.botId
          );
        }) }),
        l.length > 0 && u && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: l.map((i) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${i.id === x ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${i.id}`,
              disabled: !i.reachable,
              onMouseDown: (V) => V.preventDefault(),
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
        _ ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : I.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: I.map((i) => {
          const V = i.sessionId === N, w = i.isGroupReadonlyProxy || i.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${V ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${i.sessionId}`,
              children: P === i.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${i.sessionId}`,
                    value: k,
                    onChange: (E) => R(E.target.value),
                    onKeyDown: (E) => {
                      if (E.key === "Enter") {
                        E.preventDefault();
                        const H = k.trim();
                        H && D(i.sessionId, H), M(null);
                      } else E.key === "Escape" && (E.preventDefault(), M(null));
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
                      const E = k.trim();
                      E && D(i.sessionId, E), M(null);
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
                    "aria-selected": V,
                    disabled: w,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${i.sessionId}`,
                    onMouseDown: (E) => E.preventDefault(),
                    onClick: () => U(i.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        V ? "✓ " : "",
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
                y && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-inspect-${i.sessionId}`,
                    "aria-label": `查看 ${i.title}`,
                    onMouseDown: (E) => E.preventDefault(),
                    onClick: () => y(i.sessionId),
                    children: "查看"
                  }
                ),
                !w && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${i.sessionId}`,
                    "aria-label": `重命名 ${i.title}`,
                    onMouseDown: (E) => E.preventDefault(),
                    onClick: () => {
                      M(i.sessionId), R(i.title);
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
const Ks = s.memo(function({
  generationCard: a,
  locale: t,
  open: o,
  connectedMemberCount: b = 0,
  project: m,
  activeClip: l,
  activeGraph: x,
  luts: I,
  onToggleOpen: N,
  onUpdateColorGrade: _,
  onUpdateLut3d: z,
  onUpdateAudioMix: u,
  onSnapCutsToBeats: U,
  onApplyMotionTemplate: y,
  onSetClipTransition: O,
  onApplyCommercialMotion: D,
  onClearCommercialMotion: P,
  onApplyMotion3D: M,
  onClearMotion3D: k,
  onApplyProgrammaticMotion: R,
  onClearProgrammaticMotion: K,
  manimProbe: i = null,
  onApplyMathExplainer: V,
  onClearMathExplainer: w,
  onUpdateSubtitleCue: E,
  onUpdateVisualBible: H,
  onOpenBrandKitModal: A,
  onOpenViralityModal: g,
  onPatchMotionParam: F
}) {
  const [B, se] = s.useState(
    Et[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [ne, q] = s.useState("in"), [ie, pe] = s.useState("circleopen"), [X, re] = s.useState(0.6), [oe, fe] = s.useState("kinetic_title"), [ke, Se] = s.useState(
    mt[0].defaultParams.title
  ), [he, de] = s.useState(
    mt[0].defaultParams.subtitle
  ), [T, Q] = s.useState(320), [Re, ve] = s.useState("#38BDF8"), be = St[0], [we, j] = s.useState(be.id), [J, le] = s.useState(
    be.defaultScene.headline
  ), [Ne, Me] = s.useState(
    be.defaultScene.subtitle
  ), [Oe, Ie] = s.useState(
    be.defaultScene.accentColor
  ), [Ee, xe] = s.useState(
    be.defaultScene.cameraOrbitDeg
  ), [G, ee] = s.useState(
    be.defaultPostprocessing
  ), Ce = wt[0], [Ae, c] = s.useState(Ce.id), [p, W] = s.useState(
    Ce.defaultParams.title
  ), [ce, Te] = s.useState(
    Ce.defaultParams.subtitle
  ), [$e, Ze] = s.useState(Ce.defaultParams.bpm), [je, _e] = s.useState(
    Ce.defaultParams.accentColor
  ), Pe = yt[0], [ze, C] = s.useState(Pe.id), [ge, Ve] = s.useState(
    Pe.defaultScene.title
  ), [Ke, f] = s.useState(
    Pe.defaultScene.subtitle
  ), [L, S] = s.useState(
    Pe.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [te, ue] = s.useState(
    Pe.defaultScene.accentColor
  ), Le = (r) => {
    C(r);
    const $ = jt(r);
    Ve($.defaultScene.title), f($.defaultScene.subtitle), S(
      $.defaultScene.equations[0] ?? $.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), ue($.defaultScene.accentColor);
  }, Be = (r) => {
    j(r);
    const $ = It(r);
    le($.defaultScene.headline), Me($.defaultScene.subtitle), Ie($.defaultScene.accentColor), xe($.defaultScene.cameraOrbitDeg), ee($.defaultPostprocessing);
  }, Ge = (r) => {
    c(r);
    const $ = Aa(r);
    W($.defaultParams.title), Te($.defaultParams.subtitle), Ze($.defaultParams.bpm), _e($.defaultParams.accentColor);
  }, qe = (r) => {
    fe(r);
    const $ = Ra(r);
    Se($.defaultParams.title), de($.defaultParams.subtitle), Q($.defaultParams.kpiValue), ve($.defaultParams.accentColor);
  }, He = x?.nodes.find((r) => r.kind === "color_grade"), Ue = x?.nodes.find((r) => r.kind === "lut_3d"), Fe = He && He.kind === "color_grade" ? He.params : Jt, Ye = ya(I), Xe = m.audioMixSpec, Qe = Xe && Xe.targetLufs <= -15 ? -16 : -14, h = Xe?.ducking.enabled ?? !0, Y = Xe?.ducking.attenuationDb ?? -8, ae = m.tracks.find((r) => r.kind === "subtitle"), me = ae?.clips[0] ?? null, De = me?.subtitleCues[0] ?? null, v = (Array.isArray(l?.metadata?.inspectParams) ? l.metadata.inspectParams : Array.isArray(l?.metadata?.motionInspectParams) ? l.metadata.motionInspectParams : []).filter(
    (r) => !!(r && typeof r == "object" && typeof r.name == "string")
  ), Z = typeof l?.metadata?.motionSourceFilePath == "string" ? l.metadata.motionSourceFilePath : void 0, ye = (r) => {
    !x || !He || He.kind !== "color_grade" || _(x.id, He.id, {
      ...Fe,
      ...r
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${o ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": o ? "zone:pro_inspector" : void 0,
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "data-ovs-target": o ? void 0 : "zone:pro_inspector",
            "aria-expanded": o,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: N,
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? b > 0 ? `已绑定 ${b} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : b > 0 ? `${b} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              a,
              l?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((r) => typeof l.metadata?.[r] == "string" ? /* @__PURE__ */ e.jsx("p", { children: l.metadata[r] }, r) : null)
              ] }),
              l && v.length > 0 && /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", "data-testid": "inspector-motion-params", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "可调动效参数" : "Motion Parameters" }),
                v.map((r) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    r.label ?? r.name,
                    typeof r.value == "number" ? ` (${r.value})` : ""
                  ] }),
                  Array.isArray(r.options) && r.options.length > 0 ? /* @__PURE__ */ e.jsx(
                    "select",
                    {
                      className: "aio-text-input",
                      "data-testid": `inspector-motion-param-${r.name}`,
                      value: String(r.value),
                      onChange: ($) => F?.(l.id, r.name, $.target.value, Z),
                      children: r.options.map(($) => /* @__PURE__ */ e.jsx("option", { value: $, children: $ }, $))
                    }
                  ) : r.type === "color" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "color",
                      className: "aio-color-input",
                      "data-testid": `inspector-motion-param-${r.name}`,
                      value: String(r.value),
                      onChange: ($) => F?.(l.id, r.name, $.target.value, Z)
                    }
                  ) : r.type === "boolean" || typeof r.value == "boolean" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      "data-testid": `inspector-motion-param-${r.name}`,
                      checked: !!r.value,
                      onChange: ($) => F?.(l.id, r.name, $.target.checked, Z)
                    }
                  ) : r.type === "number" || typeof r.value == "number" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: r.min ?? 0,
                      max: r.max ?? 200,
                      step: r.step ?? 1,
                      value: Number(r.value),
                      "data-testid": `inspector-motion-param-${r.name}`,
                      onChange: ($) => F?.(l.id, r.name, Number($.target.value), Z)
                    }
                  ) : /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      "data-testid": `inspector-motion-param-${r.name}`,
                      value: String(r.value),
                      onChange: ($) => F?.(l.id, r.name, $.target.value, Z)
                    }
                  )
                ] }, r.name))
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
                        onClick: A,
                        children: t === "zh-CN" ? "品牌与封面" : "Brand & Covers"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `btn btn-compact ${m.visualBible?.locked ? "btn-primary" : "btn-secondary"}`,
                        "data-testid": "visual-bible-lock-toggle",
                        onClick: () => H?.({
                          ...m.visualBible ?? {},
                          locked: !m.visualBible?.locked
                        }),
                        children: m.visualBible?.locked ? t === "zh-CN" ? "已锁定" : "Locked" : t === "zh-CN" ? "锁定风格" : "Lock"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-visual-bible-meta", children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: "LUT:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("strong", { children: m.visualBible?.filmGrainAndLut ?? (Ue?.kind === "lut_3d" && Ue.params.lutId ? Ue.params.lutId : "未指定") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "光影镜头:" : "Lens:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("span", { children: m.visualBible?.lightingAndLens ?? "自然光学对比 / 35mm" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "排版规则:" : "Type:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("span", { children: m.visualBible?.typographyRule ?? "四区安全网格 / <=2 字重" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "复用资产:" : "Ref Assets:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("strong", { children: m.visualBible?.referenceAssetIds?.length ?? m.assetReferences?.length ?? 0 })
                  ] })
                ] }),
                m.visualBible?.palette && m.visualBible.palette.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-visual-bible-swatches", children: m.visualBible.palette.map((r, $) => /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "ovs-visual-bible-swatch",
                    title: r,
                    style: { background: r }
                  },
                  `${r}_${$}`
                )) })
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    Fe.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Fe.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (r) => ye({ exposure: Number(r.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Fe.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Fe.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (r) => ye({ contrast: Number(r.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Fe.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Fe.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (r) => ye({ saturation: Number(r.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Fe.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Fe.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (r) => ye({ temperature: Number(r.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Fe.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Fe.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (r) => {
                        const $ = Number(r.target.value);
                        ye({ lift: [$, $, $] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Fe.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Fe.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (r) => {
                        const $ = Number(r.target.value);
                        ye({ gamma: [$, $, $] });
                      }
                    }
                  )
                ] }),
                Ue && Ue.kind === "lut_3d" && x && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Ue.params.lutId ?? "__none__",
                        onChange: (r) => z(
                          x.id,
                          Ue.id,
                          r.target.value === "__none__" ? null : r.target.value,
                          Ue.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Ye.map((r) => /* @__PURE__ */ e.jsx("option", { value: r.id, children: r.title }, r.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Ue.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Ue.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (r) => z(
                          x.id,
                          Ue.id,
                          Ue.params.lutId,
                          Number(r.target.value)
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
                      className: `btn btn-secondary btn-compact ${Qe === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-14, h, Y),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Qe === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-16, h, Y),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: h,
                      onChange: (r) => u(
                        Qe,
                        r.target.checked,
                        Y
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Y,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: U,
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
                            onClick: () => q("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${ne === "out" ? "aio-btn-active" : ""}`,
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
                            value: ie,
                            onChange: (r) => pe(
                              r.target.value
                            ),
                            children: ea.map((r) => /* @__PURE__ */ e.jsx("option", { value: r.presetId, children: t === "zh-CN" ? `${r.displayNameZh} (${r.presetId})` : r.displayNameEn }, r.presetId))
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
                            onChange: (r) => re(Number(r.target.value))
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
                            disabled: !l,
                            onClick: () => {
                              l && O?.(l.id, ne, {
                                id: `tr_${l.id}_${ne}`,
                                presetId: ie,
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
                            disabled: !l || !(ne === "in" ? l.transitionIn : l.transitionOut),
                            onClick: () => {
                              l && O?.(l.id, ne, null);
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
                          children: mt.map((r) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${oe === r.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${r.id}`,
                              onClick: () => qe(r.id),
                              children: t === "zh-CN" ? r.nameZh : r.nameEn
                            },
                            r.id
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
                            value: ke,
                            onChange: (r) => Se(r.target.value)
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
                            value: he,
                            onChange: (r) => de(r.target.value)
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
                              onChange: (r) => Q(Math.max(0, Number(r.target.value) || 0))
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
                              value: Re,
                              onChange: (r) => ve(r.target.value)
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
                            disabled: !l,
                            onClick: () => {
                              l && D?.(l.id, oe, {
                                title: ke.trim() || "ORCA VIDEO STUDIO",
                                subtitle: he,
                                kpiValue: T,
                                accentColor: Re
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
                            disabled: !l || !l.metadata?.commercialMotion,
                            onClick: () => {
                              l && P?.(l.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: St.map((r) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${we === r.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${r.id}`,
                              onClick: () => Be(r.id),
                              children: t === "zh-CN" ? r.title : r.titleEn
                            },
                            r.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: J,
                                onChange: (r) => le(r.target.value)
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
                                  value: Ne,
                                  onChange: (r) => Me(r.target.value)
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
                                  value: Oe,
                                  onChange: (r) => Ie(r.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              Ee,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: Ee,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (r) => xe(Number(r.target.value))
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
                                  checked: G.bloom.enabled,
                                  onChange: (r) => ee(($) => ({
                                    ...$,
                                    bloom: { ...$.bloom, enabled: r.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                G.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            G.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: G.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (r) => ee(($) => ({
                                  ...$,
                                  bloom: { ...$.bloom, intensity: Number(r.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: G.glitch.enabled,
                                  onChange: (r) => ee(($) => ({
                                    ...$,
                                    glitch: { ...$.glitch, enabled: r.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(G.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            G.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: G.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (r) => ee(($) => ({
                                  ...$,
                                  glitch: { ...$.glitch, intensity: Number(r.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: G.noise.enabled,
                                  onChange: (r) => ee(($) => ({
                                    ...$,
                                    noise: { ...$.noise, enabled: r.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(G.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            G.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: G.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (r) => ee(($) => ({
                                  ...$,
                                  noise: { ...$.noise, opacity: Number(r.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: G.depthOfField.enabled,
                                  onChange: (r) => ee(($) => ({
                                    ...$,
                                    depthOfField: {
                                      ...$.depthOfField,
                                      enabled: r.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                G.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            G.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: G.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (r) => ee(($) => ({
                                  ...$,
                                  depthOfField: {
                                    ...$.depthOfField,
                                    bokehScale: Number(r.target.value)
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
                                  checked: G.vignette.enabled,
                                  onChange: (r) => ee(($) => ({
                                    ...$,
                                    vignette: { ...$.vignette, enabled: r.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(G.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            G.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: G.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (r) => ee(($) => ({
                                  ...$,
                                  vignette: { ...$.vignette, darkness: Number(r.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: G.godRays.enabled,
                                  onChange: (r) => ee(($) => ({
                                    ...$,
                                    godRays: { ...$.godRays, enabled: r.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                G.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            G.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: G.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (r) => ee(($) => ({
                                  ...$,
                                  godRays: { ...$.godRays, exposure: Number(r.target.value) }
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
                                disabled: !l,
                                onClick: () => {
                                  if (!l) return;
                                  const r = It(we);
                                  M?.(l.id, {
                                    ...r.defaultScene,
                                    presetId: we,
                                    headline: J.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ne,
                                    accentColor: Oe,
                                    cameraOrbitDeg: Ee,
                                    postprocessing: G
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
                                disabled: !l || !l.motion3D,
                                onClick: () => {
                                  l && k?.(l.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: wt.map((r) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ae === r.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${r.id}`,
                              onClick: () => Ge(r.id),
                              children: t === "zh-CN" ? r.title : r.titleEn
                            },
                            r.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: p,
                                onChange: (r) => W(r.target.value)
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
                                  value: $e,
                                  onChange: (r) => Ze(Math.max(40, Math.min(240, Number(r.target.value) || 120)))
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
                                  value: je,
                                  onChange: (r) => _e(r.target.value)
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
                                disabled: !l,
                                onClick: () => {
                                  l && R?.(l.id, Ae, {
                                    title: p.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: ce,
                                    bpm: $e,
                                    accentColor: je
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
                                disabled: !l || !l.metadata?.programmaticMotion,
                                onClick: () => {
                                  l && K?.(l.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: yt.map((r) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${ze === r.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${r.id}`,
                              onClick: () => Le(r.id),
                              children: t === "zh-CN" ? r.title : r.titleEn
                            },
                            r.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "主标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-math-explainer-title",
                                value: ge,
                                onChange: (r) => Ve(r.target.value)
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
                                  value: L,
                                  onChange: (r) => S(r.target.value)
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
                                  value: te,
                                  onChange: (r) => ue(r.target.value)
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
                                disabled: !l,
                                onClick: () => {
                                  if (!l) return;
                                  const r = jt(ze), $ = L.trim(), Kt = $ ? [$, ...r.defaultScene.equations.slice(1)] : [...r.defaultScene.equations];
                                  V?.(l.id, {
                                    ...r.defaultScene,
                                    templateId: ze,
                                    title: ge.trim() || r.defaultScene.title,
                                    subtitle: Ke,
                                    equations: Kt,
                                    accentColor: te,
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
                                disabled: !l || !l.mathExplainer,
                                onClick: () => {
                                  l && w?.(l.id);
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
                          value: B,
                          onChange: (r) => se(r.target.value),
                          children: Et.map((r) => /* @__PURE__ */ e.jsx("option", { value: r.id, children: r.name }, r.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !l,
                          onClick: () => {
                            l && y(l.id, B);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    ae && me && De && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: De.text,
                          onChange: (r) => E(ae.id, me.id, {
                            ...De,
                            text: r.target.value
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
}), qa = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Gs({
  open: n,
  locale: a,
  projectName: t,
  orcaHostProbe: o,
  orcaConnection: b,
  orcaGroupTitle: m,
  discoveredBots: l,
  boundProjectPath: x,
  probing: I,
  onClose: N,
  onRecheckHost: _,
  onOpenOrcaApp: z,
  onImportTeam: u,
  onBindAndWatchProject: U,
  onCopyText: y
}) {
  const [O, D] = s.useState(null), [P, M] = s.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!n) return null;
  const k = o?.status ?? "not_installed", R = o?.installPluginCommand ?? ta, K = x ?? b?.boundProjectPath ?? null, i = b?.liveSyncPhase ?? (K ? "watching" : "unbound"), V = l.filter((g) => g.origin === "orca_real_bot"), w = V.filter((g) => g.signals.explicitProjectBinding || g.linkState === "linked_ready"), E = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void z().then(D),
      children: "在 Orca 中打开"
    }
  ), H = async () => {
    const g = await y(R);
    D(
      g ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${R}`
    );
  }, A = async () => {
    let g = K;
    if (g || (g = await U()), !g) return;
    const F = g, B = aa({
      projectFilePath: F,
      projectName: t,
      userIntentZh: P.trim() || "请四位 Bot 协同优化当前视频工程"
    }), se = await y(B);
    D(
      se ? `已复制多 Bot 协作指令（已嵌入工程路径：${F}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": k,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: o?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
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
        k === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: R }),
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
              disabled: I,
              onClick: _,
              children: I ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        k === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            E,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: I,
                onClick: _,
                children: I ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        k === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: R }),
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
              disabled: I,
              onClick: _,
              children: I ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        k === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: w.length > 0 ? qa[i] ?? i : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${V.length} 位本机/远端真实 Bot` }),
          m?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: a === "zh-CN" ? `已绑定 Orca 协作群「${m}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${m}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          w.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: w.map((g) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: g.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: g.isRemoteHost ? `远端 · ${g.hostLabel ?? g.server?.name ?? g.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: g.paused ? "暂停" : g.linkState === "linked_ready" && o?.runtimeReachable ? "在线" : "待命" })
          ] }, g.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: K ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: P,
                onChange: (g) => M(g.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            E,
            w.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: u, children: "导入 Orca 团队" }),
            !K && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  U().then((g) => {
                    g && D(`已绑定并开启 Live Sync：${g}`);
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
                onClick: () => void A(),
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
const Ya = {
  not_connected: "尚未连接云端备份仓库",
  auth_required: "请先完成本机 GitHub 登录",
  bound_clean: "已与云端保持同步",
  dirty_changes: "有本机修改待同步",
  syncing: "正在智能同步…",
  error: "同步遇到问题"
}, Xa = {
  not_connected: "Cloud repo not connected",
  auth_required: "GitHub sign-in required",
  bound_clean: "Synced with cloud",
  dirty_changes: "Local edits pending sync",
  syncing: "Syncing…",
  error: "Sync needs attention"
}, Ut = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|INVALID_REMOTE_PROJECT|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ws(n, a) {
  return Vt(n, a, "zh-CN");
}
function Vt(n, a, t = "zh-CN") {
  const o = t === "zh-CN", b = n instanceof Error ? n.message : typeof n == "string" ? n : n != null ? String(n) : "", m = `${a ?? ""} ${b}`.replace(/`/g, "").trim(), l = m.toUpperCase(), x = m.toLowerCase();
  if (l.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return o ? "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。" : "This project is inside a broad system or user directory (Documents, Desktop, or Downloads). Save it into a dedicated project subfolder before syncing.";
  if (l.includes("UNTRUSTED_REPO_PATH") || l.includes("UNAUTHORIZED_PATH"))
    return o ? "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。" : "The current project path is not locally authorized. Complete Step 1: Save Isolated Project Folder first, then sync with GitHub.";
  if (l.includes("SANDBOX_VIOLATION"))
    return o ? "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。" : "Security check blocked an untrusted path, symlink, prototype-polluting payload, or remote URL. Use an isolated project folder and a standard GitHub HTTPS repository.";
  if (l.includes("INVALID_REMOTE_PROJECT"))
    return o ? "远端工程文件 (project.ovs.json) 格式无效或未通过完整性校验，已安全拦截拉取，本机工程未受影响。" : "Remote project.ovs.json failed JSON, schema, or invariant validation. Pull was safely aborted and your local project was left untouched.";
  if (l.includes("MEDIA_BINARY_TOO_LARGE"))
    return o ? "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。" : "Blocked media or binary file(s) exceeding 5 MiB from entering Git history. Keep large assets excluded via .gitignore.";
  if (l.includes("AUTH_REQUIRED") || x.includes("not logged into any github hosts") || x.includes("github cli not authenticated"))
    return o ? "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。" : "Local GitHub CLI authentication is required. Run gh auth login in your terminal and retry; Workbench never collects plaintext tokens.";
  if (l.includes("REMOTE_CONFLICT") || x.includes("non-fast-forward") || x.includes("fetch first") || x.includes("updates were rejected") || x.includes("failed to push some refs"))
    return o ? "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。" : "Remote repository has conflicting commits and push was safely aborted (force-push is forbidden). Pull and smart-merge first, or create a variant branch.";
  if (l.includes("INVALID_REPO_SLUG"))
    return o ? "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。" : "Invalid repository slug. Enter a standard owner/repo (e.g. IcestoneTech/brand-promo-project).";
  if (l.includes("INVALID_BRANCH_NAME"))
    return x.includes("directly from") || x.includes("create a variant branch") ? o ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "Cannot open a review PR directly from the main branch. Create a variant branch first." : o ? "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。" : "Invalid branch name. Use letters, numbers, slashes, or hyphens (e.g. variant/warm-cut), without spaces or a leading hyphen.";
  if (l.includes("NOTHING_TO_COMMIT"))
    return o ? "当前工程与上次提交完全一致，暂时没有需要提交的新改动。" : "No new lightweight project changes to commit since the last snapshot.";
  if (l.includes("NOT_A_GIT_REPO"))
    return o ? "当前工程目录尚未初始化 Git 仓库，请先开启本地版本历史或关联远程仓库。" : "This project folder is not a Git repository yet. Enable local version history or connect a remote repository first.";
  if (l.includes("ETIMEDOUT") || l.includes("ECONNREFUSED") || x.includes("timed out") || x.includes("timeout") || x.includes("could not resolve host") || x.includes("failed to connect") || x.includes("network"))
    return o ? "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。" : "GitHub connection timed out or is unreachable. Check your network or proxy settings and retry.";
  if (l.includes("GH_COMMAND_FAILED") || l.includes("GIT_COMMAND_FAILED"))
    return x.includes("尚未绑定 github 远程仓库") ? o ? "尚未绑定 GitHub 远程仓库，请先选择或新建远程仓库。" : "No GitHub remote repository is connected yet. Select or create a repository first." : o ? "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。" : "GitHub sync did not complete. Verify gh auth login and repository write permissions, then retry.";
  const I = b.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !I || Ut.test(I) ? o ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : "GitHub sync did not complete. Save an isolated project folder, verify gh auth login, and retry." : I;
}
function et(n, a, t = "zh-CN") {
  const o = a.repoSlug.trim(), b = a.commitMessage.trim(), m = a.branchName.trim(), l = {
    ...a.conflictPreference ? { conflictPreference: a.conflictPreference } : {},
    ...a.keepConflictCopyTimeline !== void 0 ? { keepConflictCopyTimeline: a.keepConflictCopyTimeline } : {}
  };
  switch (n) {
    case "init_backup":
      return {
        ...b ? { commitMessage: b } : {},
        ...o ? { repoFullName: o } : {}
      };
    case "connect_repo":
      return {
        ...o ? { repoFullName: o } : {},
        ...b ? { commitMessage: b } : {},
        ...l
      };
    case "commit_version":
    case "sync_smart":
      return {
        ...b ? { commitMessage: b } : {},
        ...l
      };
    case "pull_remote":
      return {
        ...l
      };
    case "create_variant_branch":
      return {
        branchName: m || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: b || (t === "zh-CN" ? "剪辑方案评审 PR" : "Editing variant review PR")
      };
  }
}
function Rt(n) {
  const a = n.trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9_.-]+$/.test(a))
    return !1;
  const [t, o] = a.split("/");
  return !t || !o ? !1 : t !== "." && t !== ".." && o !== "." && o !== ".." && !a.includes("..");
}
function At(n) {
  return (n ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "orca-video-project";
}
function zt(n, a = !0) {
  const t = Date.parse(n);
  if (!Number.isFinite(t)) return "";
  try {
    return new Date(t).toLocaleString(a ? "zh-CN" : "en-US", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return n.slice(0, 16);
  }
}
function qs({
  open: n,
  locale: a,
  githubBinding: t,
  boundProjectPath: o,
  projectId: b,
  projectName: m,
  activeTimelineName: l,
  accountContext: x,
  accountLoading: I = !1,
  versionHistory: N,
  historyLoading: _ = !1,
  autoCheckpointEnabled: z = !0,
  busy: u,
  statusMessage: U,
  onClose: y,
  onBindProject: O,
  onRefreshContext: D,
  onCopyText: P,
  onOpenExternalUrl: M,
  onToggleAutoCheckpoint: k,
  onRollbackVersion: R,
  onRunAction: K
}) {
  const i = a === "zh-CN", V = l ? i ? `更新「${l}」时间轴` : `Update "${l}" timeline` : i ? "保存当前剪辑版本" : "Save current editing version", [w, E] = s.useState(t?.repoFullName ?? ""), [H, A] = s.useState(""), [g, F] = s.useState("all"), [B, se] = s.useState(!1), [ne, q] = s.useState("variant/warm-cut"), [ie, pe] = s.useState(V), [X, re] = s.useState(!1), [oe, fe] = s.useState("existing"), [ke, Se] = s.useState(""), [he, de] = s.useState(() => At(m)), [T, Q] = s.useState(!1), [Re, ve] = s.useState(null), [be, we] = s.useState("prefer_local"), [j, J] = s.useState(!1), le = s.useRef(t?.repoFullName), Ne = `${b ?? ""}\0${o ?? ""}`, Me = s.useRef(Ne), Oe = s.useRef(!1);
  s.useEffect(() => {
    Me.current !== Ne && (Me.current = Ne, le.current = null, E(""), A(""), F("all"), se(!1), de(At(m)), ve(null), re(!1), fe("existing"));
  }, [Ne, m]), s.useEffect(() => {
    n && !Oe.current && (D?.({ fetchRemote: !0 }), ve(null)), Oe.current = n;
  }, [n, D]), s.useEffect(() => {
    X || pe(V);
  }, [X, V]), s.useEffect(() => {
    const C = t?.repoFullName;
    C && C !== le.current && (le.current = C, E((ge) => ge.trim().length === 0 ? C : ge));
  }, [t?.repoFullName, Ne]);
  const Ie = s.useMemo(() => {
    const C = [];
    x?.login && C.push(x.login);
    for (const ge of x?.orgs ?? [])
      ge && !C.includes(ge) && C.push(ge);
    for (const ge of x?.repos ?? []) {
      const Ve = ge.nameWithOwner.split("/")[0]?.trim();
      Ve && !C.includes(Ve) && C.push(Ve);
    }
    return C;
  }, [x?.login, x?.orgs, x?.repos]);
  s.useEffect(() => {
    !ke && Ie[0] && Se(Ie[0]);
  }, [ke, Ie]), s.useEffect(() => {
    g !== "all" && !Ie.includes(g) && F("all");
  }, [Ie, g]);
  const Ee = x?.repos ?? [], xe = s.useMemo(() => {
    const C = H.trim().toLowerCase();
    return Ee.filter((ge) => g !== "all" && (ge.nameWithOwner.split("/")[0] ?? "") !== g ? !1 : C ? ge.nameWithOwner.toLowerCase().includes(C) || (ge.description?.toLowerCase().includes(C) ?? !1) : !0).slice(0, 50);
  }, [Ee, H, g]);
  if (!n) return null;
  const G = t?.status ?? "not_connected", ee = !!t?.repoFullName, Ce = t?.aheadCount ?? 0, Ae = t?.behindCount ?? 0, c = !!t?.diverged, p = ee && (G === "bound_clean" || G === "dirty_changes" || G === "syncing" || G === "error"), W = !!(N?.isGitRepo || t?.lastCommitSha), ce = w.trim(), Te = Rt(ce), $e = t?.pendingChangeSummary ?? [], Ze = $e.length > 0 || G === "dirty_changes" || G === "error" || c || Ce > 0, je = {
    repoSlug: w,
    commitMessage: ie,
    branchName: ne,
    conflictPreference: be,
    keepConflictCopyTimeline: j
  }, _e = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, Pe = U ? Ut.test(U) ? Vt(U, void 0, a) : U.replace(/`/g, "") : null, ze = (C) => {
    M && M(C);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": i ? "云端备份与多人同步" : "Cloud Backup & Team Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": G,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: i ? "云端备份与多人同步" : "Cloud Backup & Team Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !ee && G === "bound_clean" ? i ? "本机版本历史已开启" : "Local version history enabled" : !ee && G === "dirty_changes" ? i ? "有本机修改待保存备份" : "Local edits ready to back up" : c ? i ? "本机与云端均有新修改，需智能合并" : "Local & cloud both edited — smart merge ready" : Ae > 0 && G === "bound_clean" ? i ? `云端有 ${Ae} 个新版本可拉取` : `${Ae} cloud update(s) ready to pull` : G === "dirty_changes" && Ce > 0 && $e.length === 0 ? i ? `有 ${Ce} 个本机版本待上传` : `${Ce} local version(s) pending upload` : i ? Ya[G] ?? G : Xa[G] ?? G })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": i ? "关闭" : "Close",
              onClick: y,
              children: "×"
            }
          )
        ] }),
        G === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                    onClick: () => P?.("gh auth login"),
                    children: i ? "复制登录命令" : "Copy Login Command"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-recheck-auth-btn",
                    disabled: u || I,
                    onClick: () => D?.({ fetchRemote: !0 }),
                    children: i ? "重新检测登录状态" : "Recheck Sign-In Status"
                  }
                )
              ] })
            ]
          }
        ),
        o && G !== "auth_required" && !p && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? "工程目录" : "Project Folder" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: o,
                children: o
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
        !o && G !== "auth_required" && /* @__PURE__ */ e.jsxs(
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
        !p && G !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
          (I || x == null) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-loading", children: [
            /* @__PURE__ */ e.jsx(ut, {}),
            /* @__PURE__ */ e.jsx("span", { children: i ? "正在读取 GitHub 账号与仓库列表…" : "Loading GitHub account and repositories…" })
          ] }),
          x?.status === "authenticated" && x.login && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-badge", children: [
            /* @__PURE__ */ e.jsx(ut, {}),
            /* @__PURE__ */ e.jsx("span", { children: i ? `已登录：${x.login}` : `Signed in: ${x.login}` }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? `已加载 ${Ee.length} 个仓库` : `${Ee.length} repo(s) loaded` }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-refresh-repos",
                disabled: u || I,
                onClick: () => D?.(),
                children: i ? "刷新仓库" : "Refresh Repos"
              }
            )
          ] }),
          !I && x != null && (x.status !== "authenticated" || !!x.messageZh) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-error", "data-testid": "github-account-error-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: x.messageZh && (i || !/[\u4e00-\u9fff]/.test(x.messageZh)) ? x.messageZh.replace(/`/g, "") : i ? "GitHub 账号或仓库列表加载失败，请点击重试。" : "Failed to load GitHub account or repositories. Please retry." }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-retry-repos",
                disabled: u || I,
                onClick: () => D?.(),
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
                    "aria-selected": oe === "existing",
                    className: `aio-tool-btn ${oe === "existing" ? "aio-tool-active" : ""}`,
                    "data-testid": "github-tab-existing",
                    onClick: () => fe("existing"),
                    children: i ? "关联已有仓库" : "Connect Existing Repo"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": oe === "new_private",
                    className: `aio-tool-btn ${oe === "new_private" ? "aio-tool-active" : ""}`,
                    "data-testid": "github-tab-new-private",
                    onClick: () => fe("new_private"),
                    children: i ? "一键新建私有仓库" : "Create Private Repo"
                  }
                )
              ]
            }
          ),
          oe === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            Ee.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              Ie.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-owner-filters", "data-testid": "github-owner-filters", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${g === "all" ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": "github-owner-filter-all",
                    onClick: () => F("all"),
                    children: i ? "全部" : "All"
                  }
                ),
                Ie.map((C) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${g === C ? "aio-github-filter-pill-active" : ""}`,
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
                  value: H,
                  onChange: (C) => {
                    const ge = C.target.value;
                    A(ge), Rt(ge) && E(ge.trim());
                  }
                }
              ),
              xe.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: xe.map((C) => {
                const ge = ce === C.nameWithOwner;
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-repo-item ${ge ? "aio-github-repo-item-selected" : ""}`,
                    "data-testid": `github-repo-item-${C.nameWithOwner}`,
                    onClick: () => E(C.nameWithOwner),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-github-repo-main", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-name", children: [
                          ge ? "✓ " : "",
                          C.nameWithOwner
                        ] }),
                        C.description && /* @__PURE__ */ e.jsx("span", { className: "aio-github-repo-desc", title: C.description, children: C.description })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "badge", children: C.isPrivate ? i ? "私有" : "Private" : i ? "公开" : "Public" }),
                        C.updatedAt && /* @__PURE__ */ e.jsx("span", { children: zt(C.updatedAt, i) })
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
                  onClick: () => se((C) => !C),
                  children: B ? i ? "收起手动输入" : "Hide manual input" : i ? "找不到目标仓库？手动输入 owner/repo" : "Can't find your repo? Enter owner/repo manually"
                }
              ),
              B && /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-manual-repo-input",
                  placeholder: i ? "输入 owner/repo（例如 IcestoneTech/brand-promo）" : "Enter owner/repo (e.g. IcestoneTech/brand-promo)",
                  value: w,
                  onChange: (C) => E(C.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-github-selected-preview", "data-testid": "github-selected-repo-preview", children: Te ? /* @__PURE__ */ e.jsxs("span", { children: [
              i ? "已选仓库：" : "Selected repo: ",
              /* @__PURE__ */ e.jsx("code", { children: ce })
            ] }) : /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Ee.length > 0 ? i ? "请在上方列表点击选择仓库" : "Select a repository from the list above" : i ? "请先重试加载仓库，或展开手动输入 owner/repo" : "Retry loading repositories, or enter owner/repo manually" }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: u || !Te,
                  onClick: () => K(
                    "connect_repo",
                    et("connect_repo", je, a)
                  ),
                  children: i ? "关联并同步" : "Connect & Sync"
                }
              ),
              !W && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-init-backup",
                  disabled: u,
                  onClick: () => K(
                    "init_backup",
                    et("init_backup", je, a)
                  ),
                  children: i ? "仅初始化本地备份" : "Init Local Backup Only"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", "data-testid": "github-new-private-panel", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-new-repo-row", children: [
              Ie.length > 0 ? /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  value: ke || Ie[0],
                  onChange: (C) => Se(C.target.value),
                  children: Ie.map((C) => /* @__PURE__ */ e.jsx("option", { value: C, children: C }, C))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: i ? "owner / 组织名" : "owner / org",
                  value: ke,
                  onChange: (C) => Se(C.target.value)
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
                  value: he,
                  onChange: (C) => de(C.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-connect-repo",
                disabled: u || !he.trim(),
                onClick: () => {
                  const C = (ke || Ie[0] || "").trim(), ge = he.trim(), Ve = C ? `${C}/${ge}` : ge;
                  K("connect_repo", {
                    repoFullName: Ve,
                    visibility: "private",
                    commitMessage: ie.trim() || V
                  });
                },
                children: i ? "一键新建私有仓库并同步" : "Create Private Repo & Sync"
              }
            )
          ] })
        ] }),
        p && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connected-panel", "data-testid": "github-connected-card", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
            o && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? "工程目录" : "Project Folder" }),
              /* @__PURE__ */ e.jsx(
                "code",
                {
                  className: "aio-path-code",
                  "data-testid": "github-bound-project-path",
                  title: o,
                  children: o
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? "仓库" : "Repository" }),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-link-wrap", "data-testid": "github-repo-slug", children: [
                /* @__PURE__ */ e.jsx(ut, {}),
                _e ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-link-btn",
                    "data-testid": "github-repo-url",
                    onClick: () => ze(_e),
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
              /* @__PURE__ */ e.jsx("span", { "data-testid": "github-dirty-count", children: c ? i ? "本机与云端均有新修改（支持智能合并）" : "Local & cloud diverged (smart merge ready)" : $e.length > 0 ? i ? `${$e.length} 处修改待同步` : `${$e.length} edit(s) pending sync` : Ce > 0 && Ae > 0 ? i ? `本机待上传 ${Ce} 版 / 云端有 ${Ae} 版更新` : `${Ce} ahead / ${Ae} behind` : Ce > 0 ? i ? `${Ce} 个本机版本待上传云端` : `${Ce} local version(s) ready to upload` : Ae > 0 ? i ? `云端有 ${Ae} 个更新可拉取` : `${Ae} cloud update(s) available` : ee ? i ? "已与云端保持同步" : "Synced with cloud" : i ? "本机版本历史已开启" : "Local version history enabled" })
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
                  onClick: () => ze(t.openPrUrl),
                  children: t.openPrUrl
                }
              )
            ] })
          ] }),
          $e.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-diff-preview", "data-testid": "github-diff-preview", children: [
            $e.slice(0, 4).map((C) => /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "• ",
              C
            ] }, C)),
            $e.length > 4 && /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: i ? `…其余 ${$e.length - 4} 项` : `…and ${$e.length - 4} more` })
          ] }),
          (c || G === "error") && /* @__PURE__ */ e.jsxs(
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
                      className: `btn btn-compact ${be === "prefer_local" ? "btn-primary" : "btn-secondary"}`,
                      "data-testid": "github-conflict-prefer-local",
                      "aria-pressed": be === "prefer_local",
                      onClick: () => we("prefer_local"),
                      children: i ? "同一镜头以本机修改为准" : "Keep Local Shot Edit"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-compact ${be === "prefer_remote" ? "btn-primary" : "btn-secondary"}`,
                      "data-testid": "github-conflict-prefer-remote",
                      "aria-pressed": be === "prefer_remote",
                      onClick: () => we("prefer_remote"),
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
                      onChange: (C) => J(C.target.checked)
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { children: i ? "同时将另一版保留为备份时间轴标签" : "Also keep the other version as a backup timeline tab" })
                ] })
              ]
            }
          ),
          Ze ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                "aria-label": i ? "版本说明" : "Version note",
                value: ie,
                onChange: (C) => {
                  re(!0), pe(C.target.value);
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
                    K(
                      C,
                      et(C, je)
                    );
                  },
                  children: u ? i ? "正在同步…" : "Syncing…" : c ? i ? "一键智能合并并同步" : "Smart Merge & Sync" : i ? "一键智能同步" : "Smart Sync Now"
                }
              ),
              ee && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-pull-remote",
                  disabled: u,
                  onClick: () => K(
                    "pull_remote",
                    et("pull_remote", je)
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
                  onClick: () => D?.({ fetchRemote: !0 }),
                  children: i ? "检查云端更新" : "Check Cloud Updates"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-clean-row", "data-testid": "github-clean-state", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Ae > 0 ? i ? `云端有 ${Ae} 个新版本` : `${Ae} cloud update(s) ready` : i ? "当前已是最新版本" : "Already up to date" }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              ee && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-pull-remote",
                  disabled: u,
                  onClick: () => K(
                    "pull_remote",
                    et("pull_remote", je)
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
                  onClick: () => D?.({ fetchRemote: !0 }),
                  children: i ? "检查云端更新" : "Check Cloud Updates"
                }
              ),
              _e && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-view-remote-btn",
                  onClick: () => ze(_e),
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
                onClick: () => Q((C) => !C),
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
                    value: ne,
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
                    onClick: () => K(
                      "create_variant_branch",
                      et("create_variant_branch", je, a)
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
                    onClick: () => K(
                      "open_review_pr",
                      et("open_review_pr", je, a)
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
                    onClick: () => K(
                      "init_backup",
                      et("init_backup", je, a)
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
                      value: w,
                      onChange: (C) => E(C.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "github-action-connect-repo",
                      disabled: u,
                      onClick: () => K(
                        "connect_repo",
                        et("connect_repo", je, a)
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
            k && /* @__PURE__ */ e.jsxs("label", { className: "aio-github-checkpoint-toggle", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  "data-testid": "github-auto-checkpoint-toggle",
                  checked: z,
                  onChange: (C) => k(C.target.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: i ? "AI 改片前自动保存历史备份" : "Auto-backup before AI edits" })
            ] })
          ] }),
          N?.isGitRepo ? N.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: i ? "暂无历史版本记录" : "No saved versions yet" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: N.commits.map((C) => {
            const ge = Re === C.sha;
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
                    /* @__PURE__ */ e.jsx("span", { children: zt(C.committedAtIso, i) }),
                    !C.isHead && R && !ge && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${C.shortSha}`,
                        disabled: u,
                        onClick: () => ve(C.sha),
                        children: i ? "恢复到此版本" : "Restore This Version"
                      }
                    )
                  ] }),
                  ge && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${C.shortSha}`, children: [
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
                            ve(null), R?.(C.sha);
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
                          onClick: () => ve(null),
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
            o && !_ && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-enable-local-history-btn",
                disabled: u,
                onClick: () => K("init_backup", {
                  commitMessage: i ? "初始化本机版本历史" : "Initialize local version history"
                }),
                children: i ? "开启本机版本历史" : "Enable Local Version History"
              }
            )
          ] })
        ] }),
        Pe && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: Pe
          }
        )
      ]
    }
  );
}
function Ys({
  open: n,
  locale: a,
  revision: t,
  invariantsValid: o,
  boundProjectPath: b,
  diagnostics: m,
  statusNote: l,
  onClose: x,
  onOpenProjectFile: I,
  onNewProject: N,
  onSaveProjectFile: _,
  onSaveProjectFileAs: z,
  onOpenModelSettings: u
}) {
  return n ? /* @__PURE__ */ e.jsxs(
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
          N && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: N,
              children: "新建工程"
            }
          ),
          I && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: I,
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
            /* @__PURE__ */ e.jsx("span", { children: o ? "正常" : "需要修复" })
          ] }),
          m && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: m.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: m.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                m.platform,
                " / ",
                m.arch
              ] })
            ] })
          ] })
        ] }),
        l && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: l })
      ]
    }
  ) : null;
}
const Qa = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], ht = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Ja(n, a = "timeline") {
  const t = n.normalize("NFC").replace(/\.\.+/g, "-").replace(/[\\/:*?"<>|\u0000-\u001f\s]+/g, "-").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 48);
  return t || a.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "timeline";
}
function Xs({
  project: n,
  open: a,
  initialFormat: t = "otio",
  manifests: o = n.exportManifests,
  outputDir: b = ".work/renders",
  overlayAssets: m,
  captureOverlayAssets: l,
  provider: x,
  onClose: I,
  onPlanExport: N,
  hostAdapter: _
}) {
  const [z, u] = s.useState(t), [U, y] = s.useState(!0), [O, D] = s.useState(!0), [P, M] = s.useState(
    "relative"
  ), [k, R] = s.useState("h264_videotoolbox"), [K, i] = s.useState(!1), [V, w] = s.useState("mp4"), [E, H] = s.useState(null), [A, g] = s.useState(!1), [F, B] = s.useState(!1), [se, ne] = s.useState(""), [q, ie] = s.useState(), pe = s.useRef(), X = z === "local-render", re = !!_?.runLocalFfmpegExport, oe = X ? _?.runLocalFfmpegExport : void 0, fe = ja(n, a && oe ? _?.resolveMediaPlaybackUrl : void 0), [ke, Se] = s.useState(), he = ke === n.revision;
  s.useEffect(() => {
    Se(void 0), ie(void 0);
  }, [a, n.id, X]);
  const de = fe.pending || fe.empty || !!fe.missing.length && !he, T = k === "prores_ks" ? "mov" : V, Q = sa(n), Re = na(n), ve = Q.find((p) => p.id === Re) ?? Q[0], be = Na(ve), we = Ca(n.settings.width, n.settings.height), j = Q.length > 1 ? `-${Ja(ve.name, ve.id)}` : "", J = s.useMemo(() => ({
    videoCodec: k,
    container: T,
    audioCodec: k === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${n.revision}${j}.${T}`
  }), [T, n.revision, j, k]), le = k === "prores_ks" && K, Ne = s.useMemo(
    () => ka(n, z, {
      otio: { includeTakeCandidates: U },
      fcpxml: { includeSubtitles: O, mediaPathMode: P },
      localRender: J,
      alphaMode: le ? "straight" : "none",
      outputDir: b,
      overlayAssets: m,
      // Only the main process can supply authorized media and temporary stills.
      provider: oe ? null : x
    }),
    [
      n,
      z,
      oe,
      U,
      O,
      P,
      J,
      le,
      b,
      m,
      x
    ]
  ), [Me, Oe] = s.useState(
    null
  ), [Ie, Ee] = s.useState(!1);
  s.useEffect(() => {
    if (!a || oe || z !== "local-render" || !l || m) {
      Oe(null), Ee(!1);
      return;
    }
    let p = !1;
    const W = typeof AbortController < "u" ? new AbortController() : null;
    return Oe(null), Ee(!0), Sa(n, z, {
      otio: { includeTakeCandidates: U },
      fcpxml: { includeSubtitles: O, mediaPathMode: P },
      localRender: J,
      alphaMode: le ? "straight" : "none",
      outputDir: b,
      captureOverlayAssets: l,
      ...W ? { signal: W.signal } : {},
      provider: x
    }).then((ce) => {
      p || W?.signal.aborted || Oe(ce);
    }).catch(() => {
      p || W?.signal.aborted || Oe(null);
    }).finally(() => {
      p || W?.signal.aborted || Ee(!1);
    }), () => {
      p = !0, W?.abort();
    };
  }, [
    a,
    n,
    z,
    U,
    O,
    P,
    J,
    oe,
    le,
    b,
    m,
    l,
    x
  ]);
  const xe = Me ?? Ne, G = s.useMemo(() => X ? re && xe.mode === "stage-a-preview" ? [] : xe.warnings.filter(
    (p) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(p)
  ) : xe.warnings, [re, X, xe.mode, xe.warnings]), ee = s.useMemo(() => {
    const { videoTracks: p, audio: W, anyAudioSolo: ce, clipVolumeDb: Te } = ia(n.tracks), $e = W.some((_e) => _e.mediaRef.kind !== "missing" && (Te[_e.id] ?? 0) > -120), je = p.filter((_e) => !_e.muted && (!ce || _e.solo)).flatMap((_e) => _e.clips.filter(oa)).some(
      (_e) => _e.mediaRef.kind !== "missing" && _e.mediaRef.metadata?.hasAudio === !0 && (Te[_e.id] ?? 0) > -120
    );
    return $e || je;
  }, [n.tracks]);
  s.useEffect(() => _?.onLocalFfmpegExportProgress?.(({ jobId: p, percent: W }) => {
    pe.current?.id === p && Number.isFinite(W) && H((ce) => ce === null ? null : Math.max(ce, Math.min(W, 100)));
  }), [_]);
  const Ce = async () => {
    if (!(!N || F)) {
      B(!0), ne("");
      try {
        X ? (await N(z, {
          localRender: J,
          alphaMode: le ? "straight" : "none",
          outputDir: b,
          overlayAssets: m
        }), ne("已生成离线导出方案。")) : await N(z);
      } catch {
        ne("无法保存导出方案，请重试。");
      } finally {
        B(!1);
      }
    }
  }, Ae = () => {
    pe.current && (g(!0), pe.current.abort.abort(), _?.cancelLocalFfmpegExport?.(pe.current.id).catch(() => {
    }));
  }, c = async () => {
    if (!oe || pe.current || de) return;
    const p = crypto.randomUUID(), W = new AbortController();
    pe.current = { id: p, abort: W }, H(0), ie(void 0);
    try {
      const ce = {
        ...J,
        container: T,
        videoCodec: k,
        outputFileName: J.outputFileName,
        audioCodec: J.audioCodec,
        width: n.settings.width,
        height: n.settings.height,
        fps: n.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, Te = m ?? await l?.(n, ce, { outputDir: b, signal: W.signal });
      W.signal.throwIfAborted(), ie(await oe({
        jobId: p,
        project: n,
        spec: ce,
        overlayAssets: Te,
        includeSubtitles: O,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: he && !!fe.missing.length,
        alphaMode: le ? "straight" : "none"
      }));
    } catch (ce) {
      ie(W.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: ce instanceof Error ? ce.message : "导出失败。" });
    } finally {
      pe.current = void 0, H(null), g(!1);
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
                      n.name
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, "data-testid": "export-active-timeline-spec", children: [
                      "时间轴：",
                      ve.name,
                      " · ",
                      we,
                      " ·",
                      " ",
                      n.settings.width,
                      " × ",
                      n.settings.height,
                      " ·",
                      " ",
                      n.settings.fps,
                      " 帧/秒 · ",
                      be.toFixed(1),
                      "s · 版本 ",
                      n.revision,
                      " ·",
                      " ",
                      o.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    Ie && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${oe && de ? "" : xe.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: oe && de ? fe.pending ? "检查素材" : "待绑定素材" : xe.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    I && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: I,
                        disabled: E !== null,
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
                children: wa.map((p) => {
                  const W = p.format === z;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": W,
                      className: `btn ${W ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        u(p.format), ne("");
                      },
                      disabled: E !== null || F,
                      children: p.format === "local-render" ? "MP4 / MOV" : p.label
                    },
                    p.format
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
                        checked: U,
                        onChange: (p) => y(p.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  oe && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: O,
                          disabled: E !== null,
                          onChange: (p) => D(p.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    fe.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !fe.pending && !!fe.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        fe.missing.map((p) => p.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: he,
                            disabled: E !== null,
                            onChange: (p) => Se(p.target.checked ? n.revision : void 0)
                          }
                        ),
                        " ",
                        fe.draftLabel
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
                          onChange: (p) => D(p.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ht,
                          value: P,
                          onChange: (p) => M(
                            p.target.value === "absolute" ? "absolute" : "relative"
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
                  X && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ht,
                          value: T,
                          disabled: k === "prores_ks" || E !== null,
                          onChange: (p) => w(p.target.value === "mov" ? "mov" : "mp4"),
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
                          style: ht,
                          value: k,
                          disabled: E !== null,
                          onChange: (p) => R(
                            p.target.value
                          ),
                          children: Qa.map((p) => /* @__PURE__ */ e.jsx("option", { value: p.value, children: p.label }, p.value))
                        }
                      )
                    ] }),
                    k === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: K,
                          disabled: E !== null,
                          onChange: (p) => i(p.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !X && xe.metrics.map((p) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                p.label,
                ": ",
                p.value
              ] }, p.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                xe.fileName
              ] })
            ] }),
            (X && !re || G.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  X && !re && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  G.map((p, W) => /* @__PURE__ */ e.jsx("div", { children: p }, W))
                ]
              }
            ),
            X && !ee && /* @__PURE__ */ e.jsx(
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
            xe.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: X ? "导出参数无效，请检查项目和所选格式。" : xe.validationIssues.map((p, W) => /* @__PURE__ */ e.jsx("div", { children: p }, W))
              }
            ),
            !X && /* @__PURE__ */ e.jsx(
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
                children: xe.content
              }
            ),
            oe && E !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: E, max: 100 }),
              " ",
              E,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: A, onClick: Ae, children: A ? "正在取消…" : "取消导出" })
            ] }),
            oe && q && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: q.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
                _?.revealExportedFile?.(q.outputPath).catch((p) => {
                  ie({ ok: !1, code: "REVEAL_FAILED", message: p instanceof Error ? p.message : "无法显示导出文件。" });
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: se ? /* @__PURE__ */ e.jsx("span", { role: "status", children: se }) : X ? re ? "桌面端视频导出" : "离线导出方案" : `${xe.title} (${xe.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: oe ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: de || !xe.validationValid || E !== null,
                      onClick: () => void c(),
                      children: [
                        "导出 ",
                        T.toUpperCase()
                      ]
                    }
                  ) : N && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !xe.validationValid || F || Ie,
                      onClick: () => void Ce(),
                      children: X ? "生成离线导出方案" : `生成 ${z.toUpperCase()} 导出方案`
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
const es = [
  { id: "prompt_brush", labelZh: "涂抹局部重绘", labelEn: "Prompt Brush", hintZh: "局部区域提示词修补/替换" },
  { id: "relight", labelZh: "局部重打光", labelEn: "Relight", hintZh: "暖色轮廓光 / 冷调摄影棚 / 黑白电影" },
  { id: "camera_move", labelZh: "运镜推进", labelEn: "Camera Move", hintZh: "推进 / 横移 / 仰摇，音频保持 1.0x" },
  { id: "change_angle", labelZh: "切换机位", labelEn: "Change Angle", hintZh: "确定性视角偏移构图" },
  { id: "clean_plate_bg", labelZh: "净板去杂物", labelEn: "Clean Plate", hintZh: "清理前景干扰物并保留原片" },
  { id: "swap_subject", labelZh: "替换主体", labelEn: "Swap Subject", hintZh: "局部替换主体元素并生成新 Take" }
];
function Qs({
  open: n,
  locale: a,
  activeClip: t,
  playhead: o,
  applying: b = !1,
  statusMessage: m,
  onClose: l,
  onApplySurgicalEdit: x
}) {
  const [I, N] = s.useState("relight"), [_, z] = s.useState(""), [u, U] = s.useState("local_ffmpeg"), [y, O] = s.useState("warm_rim"), [D, P] = s.useState("push_in"), [M, k] = s.useState(null);
  if (s.useEffect(() => {
    if (!n) return;
    k(null);
    const H = (A) => {
      A.key === "Escape" && l();
    };
    return window.addEventListener("keydown", H), () => window.removeEventListener("keydown", H);
  }, [n, l]), !n) return null;
  const R = Math.max(1, o.rate || 24), K = t ? dt(t.timelineStart) : 0, i = t ? dt(t.sourceRange.duration) : 0, V = Math.max(
    0,
    Math.min(i, dt(o) - K)
  ), w = t?.takes ?? [], E = async () => {
    if (!t) {
      k(a === "zh-CN" ? "请先在时间轴选择一个视频片段。" : "Select a video clip first.");
      return;
    }
    const H = _.trim();
    if (!H) {
      k(a === "zh-CN" ? "请输入局部改片提示词。" : "Enter a surgical edit prompt.");
      return;
    }
    k(null), await x?.({
      clipId: t.id,
      timestampSec: Number((Math.round(V * R) / R).toFixed(3)),
      mode: I,
      prompt: H,
      provider: u,
      ...I === "relight" ? { lightingPreset: y } : {},
      ...I === "camera_move" || I === "change_angle" ? { cameraMotionPreset: D } : {}
    });
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "aio-modal-backdrop",
      "data-testid": "editing-room-modal-backdrop",
      onClick: l,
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
                /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, color: "#94a3b8", marginTop: 2 }, children: t ? `${t.name} · @ ${V.toFixed(2)}s · ${a === "zh-CN" ? "无损附加 Take（原片 0 改动）" : "Non-destructive Take"}` : a === "zh-CN" ? "未选中片段" : "No clip selected" })
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "editing-room-close-btn",
                  onClick: l,
                  children: a === "zh-CN" ? "关闭" : "Close"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6 }, children: es.map((H) => {
              const A = I === H.id;
              return /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  "data-testid": `editing-room-mode-${H.id}`,
                  "aria-pressed": A,
                  onClick: () => N(H.id),
                  style: {
                    textAlign: "left",
                    padding: "7px 9px",
                    borderRadius: 8,
                    border: A ? "1px solid #38bdf8" : "1px solid rgba(51, 65, 85, 0.8)",
                    background: A ? "rgba(56, 189, 248, 0.16)" : "rgba(15, 23, 42, 0.7)",
                    color: A ? "#f8fafc" : "#cbd5e1",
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
                    onChange: (H) => U(H.target.value),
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
              I === "relight" && /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#cbd5e1", display: "flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "布光预设" : "Lighting" }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    value: y,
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
              (I === "camera_move" || I === "change_angle") && /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#cbd5e1", display: "flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "运镜预设" : "Motion" }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    value: D,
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
            (M || m) && /* @__PURE__ */ e.jsx(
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
                children: M || m
              }
            ),
            w.length > 0 && /* @__PURE__ */ e.jsxs("div", { "data-testid": "editing-room-takes-list", style: { fontSize: 11.5, color: "#94a3b8" }, children: [
              /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600, color: "#cbd5e1", marginBottom: 4 }, children: a === "zh-CN" ? `候选 Takes (${w.length})` : `Takes (${w.length})` }),
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: w.slice(-4).map((H) => /* @__PURE__ */ e.jsxs(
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
                  onClick: l,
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
                  onClick: () => void E(),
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
const ts = [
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
function as({
  candidateId: n,
  paletteHex: a
}) {
  const t = a[0] || "#38BDF8", o = a[1] || "#6366F1", b = a[2] || "#F59E0B";
  return n === "anamorphic_aperture_blade" ? /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 1024 1024", width: "84", height: "84", "aria-hidden": "true", children: [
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
    /* @__PURE__ */ e.jsx("path", { d: "M 702 404 L 702 580 L 588 552 L 588 376 Z", fill: o, fillOpacity: "0.24", stroke: o, strokeWidth: "4" }),
    /* @__PURE__ */ e.jsx("path", { d: "M 322 620 L 322 444 L 436 472 L 436 648 Z", fill: t, fillOpacity: "0.22", stroke: t, strokeWidth: "4" }),
    /* @__PURE__ */ e.jsx("circle", { cx: "512", cy: "512", r: "108", fill: "#0B111E", stroke: t, strokeWidth: "8" }),
    /* @__PURE__ */ e.jsx("path", { d: "M 472 444 L 588 512 L 472 580 Z", fill: t }),
    /* @__PURE__ */ e.jsx("circle", { cx: "716", cy: "308", r: "22", fill: b })
  ] }) : n === "akina_apex_monogram" ? /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 1024 1024", width: "84", height: "84", "aria-hidden": "true", children: [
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
        fill: o,
        fillOpacity: "0.88"
      }
    ),
    /* @__PURE__ */ e.jsx("path", { d: "M 442 426 L 614 512 L 442 598 Z", fill: b }),
    /* @__PURE__ */ e.jsx("rect", { x: "220", y: "498", width: "28", height: "28", rx: "6", fill: t }),
    /* @__PURE__ */ e.jsx("rect", { x: "776", y: "498", width: "28", height: "28", rx: "6", fill: b })
  ] });
}
function Js({
  open: n,
  locale: a,
  project: t,
  boundProjectPath: o = null,
  hostAdapter: b,
  initialTab: m = "brandkit",
  onClose: l,
  onApplyUpdatedProject: x,
  onRefreshResources: I
}) {
  const [N, _] = s.useState(m), [z, u] = s.useState(!1), [U, y] = s.useState(null), [O, D] = s.useState([]), [P, M] = s.useState(""), [k, R] = s.useState(""), [K, i] = s.useState("create-identity"), [V, w] = s.useState("akina_studio"), [E, H] = s.useState("Inter"), [A, g] = s.useState("anamorphic_aperture_blade"), [F, B] = s.useState([]), [se, ne] = s.useState({}), [q, ie] = s.useState(() => t.name || "Akina Cinema Cut"), [pe, X] = s.useState("4K Safe-Zone Edition"), [re, oe] = s.useState("1080p"), [fe, ke] = s.useState(3), [Se, he] = s.useState(["16:9", "9:16"]), [de, T] = s.useState([]), [Q, Re] = s.useState({}), [ve, be] = s.useState(""), [we, j] = s.useState(!0), [J, le] = s.useState(null), Ne = t.visualBible?.palette?.length ? t.visualBible.palette : ["#38BDF8", "#6366F1", "#F59E0B", "#0A0D14"];
  if (s.useEffect(() => {
    n && (_(m), y(null));
  }, [n, m]), s.useEffect(() => {
    if (!n) return;
    const c = (p) => {
      p.key === "Escape" && l();
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [n, l]), s.useEffect(() => {
    !n || !b || (N === "memory" && b.manageCreativeMemory && b.manageCreativeMemory({ action: "list" }).then((c) => {
      c.ok && Array.isArray(c.items) && D(c.items);
    }).catch(() => {
    }), N === "brandkit" && b.manageBrandkit && o && b.manageBrandkit({ action: "get_status", projectPath: o }).then((c) => {
      c.ok && Array.isArray(c.slots) && (B(c.slots), typeof c.brandkitId == "string" && w(c.brandkitId));
    }).catch(() => {
    }));
  }, [n, N, b, o]), !n) return null;
  const Me = (c) => {
    he((p) => p.includes(c) ? p.length > 1 ? p.filter((W) => W !== c) : p : [...p, c]);
  }, Oe = async () => {
    if (!b?.manageCreativeMemory) {
      y(a === "zh-CN" ? "当前为离线预览模式（无桌面宿主连接）。" : "Offline preview mode.");
      return;
    }
    u(!0);
    try {
      const c = await b.manageCreativeMemory({ action: "list" });
      c.ok && Array.isArray(c.items) && (D(c.items), y(String(c.summaryZh || "已刷新共享记忆库。")));
    } finally {
      u(!1);
    }
  }, Ie = async () => {
    const c = P.trim();
    if (!c) {
      y("请输入角色名称。");
      return;
    }
    const p = c.toLowerCase().replace(/[^a-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || `soul_${Date.now()}`;
    if (!b?.manageCreativeMemory) {
      D((W) => [
        ...W,
        {
          entityType: "soul_character",
          id: p,
          record: { characterId: p, displayName: c, styleNotes: k.trim() }
        }
      ]), M(""), R(""), y(`已在本地预览暂存 Soul 角色 "${c}"。`);
      return;
    }
    u(!0);
    try {
      const W = await b.manageCreativeMemory({
        action: "upsert_soul_character",
        id: p,
        payload: {
          characterId: p,
          displayName: c,
          description: k.trim() || c,
          styleNotes: k.trim() || "Optical rim light, anti-plastic natural skin",
          referenceAssetPaths: [],
          colorAnchors: Ne.slice(0, 3)
        }
      });
      y(String(W.summaryZh || W.messageZh || "已保存共享角色。")), W.ok && (M(""), R(""), await Oe());
    } finally {
      u(!1);
    }
  }, Ee = async (c) => {
    if (!b?.manageCreativeMemory) {
      y(`预览模式：已标记继承 ${c.id}。`);
      return;
    }
    u(!0);
    try {
      const p = await b.manageCreativeMemory({
        action: "inherit_into_project",
        entityType: c.entityType,
        id: c.id,
        projectPath: o
      });
      p.ok && p.updatedProject && (x?.(p.updatedProject, `继承共享记忆 (${c.id})`), I?.()), y(String(p.summaryZh || p.messageZh || "继承完成。"));
    } finally {
      u(!1);
    }
  }, xe = async () => {
    if (!b?.manageBrandkit) {
      y("已就绪 3 套 Akina 矢量标识候选预览。");
      return;
    }
    u(!0);
    try {
      const c = await b.manageBrandkit({
        action: "generate_svg_logo_candidates",
        projectPath: o,
        brandkitId: V,
        paletteHex: Ne,
        persistToSharedMemory: !0
      });
      if (c.ok && Array.isArray(c.candidates)) {
        const p = {};
        for (const W of c.candidates)
          W.candidateId && W.svgMarkup && (p[W.candidateId] = W.svgMarkup);
        ne(p);
      }
      y(String(c.summaryZh || c.messageZh || "已生成 3 套 Logo 候选。"));
    } finally {
      u(!1);
    }
  }, G = async () => {
    if (!b?.manageBrandkit) {
      y(`预览模式：已选中标识方案 ${A}（${K}）。`);
      return;
    }
    u(!0);
    try {
      const c = se[A], p = await b.manageBrandkit({
        action: "init_or_update",
        projectPath: o,
        mode: K,
        brandkitId: V,
        paletteHex: Ne,
        typography: { headingFont: E, bodyFont: E, scale: "editorial_1.25", maxWeights: 2 },
        ...c ? { logoSvg: c } : {},
        persistToSharedMemory: !0
      });
      p.ok && Array.isArray(p.slots) && B(p.slots), p.ok && p.updatedProject && (x?.(p.updatedProject, `应用 BrandKit (${V})`), I?.()), y(String(p.summaryZh || p.messageZh || "BrandKit 更新完成。"));
    } finally {
      u(!1);
    }
  }, ee = async () => {
    if (!q.trim()) {
      y("请输入封面主标题。");
      return;
    }
    if (!b?.generateCoverVariants) {
      y("当前为离线预览模式，请在桌面端生成真实 4K/1080p PNG 封面。");
      return;
    }
    u(!0);
    try {
      const c = await b.generateCoverVariants({
        projectPath: o,
        timelineId: t.activeTimelineId,
        variantCount: fe,
        aspectRatios: [...Se],
        resolution: re,
        titleText: q.trim(),
        subtitleText: pe.trim() || void 0,
        brandkitId: V,
        safeZoneCheck: !0
      });
      if (c.ok && Array.isArray(c.variants)) {
        const p = c.variants;
        if (T(p), b.resolveMediaPlaybackUrl) {
          const W = {};
          for (const ce of p)
            try {
              const Te = await b.resolveMediaPlaybackUrl(ce.filePath);
              typeof Te == "string" && Te && (W[ce.filePath] = Te);
            } catch {
            }
          Re(W);
        }
      }
      c.ok && c.updatedProject && (x?.(c.updatedProject, `生成 ${re} 封面`), I?.()), y(String(c.summaryZh || c.messageZh || "封面生成完成。"));
    } finally {
      u(!1);
    }
  }, Ce = async () => {
    const c = ve.trim();
    if (!c) {
      y("请输入要导入的产品链接（仅限 HTTPS）。");
      return;
    }
    if (!b?.importProductUrl) {
      y("当前为离线预览模式，请在桌面端运行 SSRF 安全链接导品。");
      return;
    }
    u(!0);
    try {
      const p = await b.importProductUrl({
        url: c,
        projectPath: o,
        persistSku: !0,
        createTimelines: we,
        timelineModes: ["tv_spot", "product_showcase", "ugc_review", "explainer"]
      });
      if (p.ok) {
        const W = p.extracted ?? {};
        le({
          title: String(W.title || p.skuId || "SKU"),
          skuId: String(p.skuId || ""),
          hooks: Array.isArray(W.sellingHooks) ? W.sellingHooks : [],
          timelines: Array.isArray(p.createdTimelines) ? p.createdTimelines : []
        }), p.updatedProject && (x?.(p.updatedProject, `链接导品 (${String(p.skuId || "SKU")})`), I?.());
      }
      y(String(p.summaryZh || p.messageZh || "链接导品已完成。"));
    } finally {
      u(!1);
    }
  }, Ae = [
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
      onClick: l,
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
                  onClick: l,
                  children: a === "zh-CN" ? "关闭" : "Close"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: Ae.map((c) => {
              const p = N === c.id;
              return /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  "data-testid": `brandkit-tab-${c.id}`,
                  "aria-pressed": p,
                  onClick: () => _(c.id),
                  style: {
                    padding: "6px 12px",
                    borderRadius: 8,
                    border: p ? "1px solid #38BDF8" : "1px solid rgba(51, 65, 85, 0.85)",
                    background: p ? "rgba(56, 189, 248, 0.16)" : "rgba(15, 23, 42, 0.72)",
                    color: p ? "#F8FAFC" : "#CBD5E1",
                    fontSize: 12.5,
                    fontWeight: p ? 700 : 500,
                    cursor: "pointer"
                  },
                  children: a === "zh-CN" ? c.labelZh : c.labelEn
                },
                c.id
              );
            }) }),
            U && /* @__PURE__ */ e.jsx(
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
                children: U
              }
            ),
            N === "memory" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-memory", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "memory-soul-name-input",
                    value: P,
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
                    value: k,
                    onChange: (c) => R(c.target.value),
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
                    onClick: () => void Ie(),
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
                    onClick: () => void Oe(),
                    children: a === "zh-CN" ? "刷新" : "Refresh"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: O.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, color: "#94A3B8", padding: "12px 0" }, children: a === "zh-CN" ? "共享创意记忆库暂无条目，可上方新增角色或通过「链接导品」存入 SKU。" : "No shared creative memory items yet." }) : O.map((c) => {
                const p = String(c.record.displayName || c.record.name || c.record.brandkitId || c.id);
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
                        /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12.5, fontWeight: 600 }, children: p }),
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
                          onClick: () => void Ee(c),
                          children: a === "zh-CN" ? "一键继承到本工程" : "Inherit"
                        }
                      )
                    ]
                  },
                  `${c.entityType}:${c.id}`
                );
              }) })
            ] }),
            N === "brandkit" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-brandkit", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", alignItems: "center", gap: 6 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "构建模式" : "Mode" }),
                  /* @__PURE__ */ e.jsxs(
                    "select",
                    {
                      "data-testid": "brandkit-mode-select",
                      value: K,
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
                      value: V,
                      onChange: (c) => w(c.target.value),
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
                      value: E,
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
                  children: ts.map((c) => {
                    const p = A === c.candidateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-testid": `brandkit-logo-candidate-${c.candidateId}`,
                        "aria-pressed": p,
                        onClick: () => g(c.candidateId),
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 8,
                          padding: 12,
                          borderRadius: 10,
                          border: p ? "1.5px solid #38BDF8" : "1px solid rgba(51, 65, 85, 0.85)",
                          background: p ? "rgba(56, 189, 248, 0.14)" : "rgba(15, 23, 42, 0.82)",
                          color: "#F8FAFC",
                          cursor: "pointer",
                          textAlign: "center"
                        },
                        children: [
                          /* @__PURE__ */ e.jsx(as, { candidateId: c.candidateId, paletteHex: Ne }),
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
                    onClick: () => void xe(),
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
                    onClick: () => void G(),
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
            N === "covers" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-covers", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", flexDirection: "column", gap: 4 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "封面主标题" : "Title" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      "data-testid": "cover-title-input",
                      value: q,
                      onChange: (c) => ie(c.target.value),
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
                      value: pe,
                      onChange: (c) => X(c.target.value),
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
                    const p = Se.includes(c);
                    return /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        "data-testid": `cover-ratio-${c}`,
                        "aria-pressed": p,
                        onClick: () => Me(c),
                        style: {
                          padding: "3px 8px",
                          borderRadius: 6,
                          border: p ? "1px solid #38BDF8" : "1px solid rgba(51, 65, 85, 0.8)",
                          background: p ? "rgba(56, 189, 248, 0.16)" : "transparent",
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
                      value: re,
                      onChange: (c) => oe(c.target.value),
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
                      value: fe,
                      onChange: (c) => ke(Number(c.target.value)),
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
                    onClick: () => void ee(),
                    style: { marginLeft: "auto" },
                    children: a === "zh-CN" ? "生成真实关键帧封面" : "Generate Covers"
                  }
                )
              ] }),
              de.length > 0 && /* @__PURE__ */ e.jsx(
                "div",
                {
                  "data-testid": "cover-workshop-gallery",
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
                    gap: 8
                  },
                  children: de.map((c) => {
                    const p = Q[c.filePath];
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
                          p ? /* @__PURE__ */ e.jsx(
                            "img",
                            {
                              src: p,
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
            N === "url" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-url", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "url-importer-input",
                    value: ve,
                    onChange: (c) => be(c.target.value),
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
                    onClick: () => void Ce(),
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
                    checked: we,
                    onChange: (c) => j(c.target.checked)
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "同步创建 #1217 多模式 Campaign 时间轴（tv_spot / product_showcase / ugc_review / explainer，保留 tl_main 不变）" : "Scaffold #1217 multi-mode campaign timelines (tl_main untouched)" })
              ] }),
              J && /* @__PURE__ */ e.jsxs(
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
                      J.title,
                      " (",
                      J.skuId,
                      ")"
                    ] }),
                    J.hooks.length > 0 && /* @__PURE__ */ e.jsxs("div", { style: { color: "#CBD5E1" }, children: [
                      a === "zh-CN" ? "卖点提取：" : "Hooks: ",
                      J.hooks.join(" · ")
                    ] }),
                    J.timelines.length > 0 && /* @__PURE__ */ e.jsxs("div", { style: { color: "#38BDF8" }, children: [
                      a === "zh-CN" ? "已生成时间轴：" : "Timelines: ",
                      J.timelines.map((c) => c.name).join(" / ")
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
const ss = [
  { id: "tiktok", label: "TikTok" },
  { id: "instagram_reels", label: "Reels" },
  { id: "youtube_shorts", label: "Shorts" },
  { id: "youtube_16_9", label: "YT 16:9" }
];
function ns(n) {
  const a = Math.max(0, Math.min(1, n));
  return a < 0.35 ? `rgba(56, 189, 248, ${(0.14 + a * 0.8).toFixed(2)})` : a < 0.7 ? `rgba(245, 158, 11, ${(0.36 + a * 0.45).toFixed(2)})` : `rgba(239, 68, 68, ${(0.55 + a * 0.38).toFixed(2)})`;
}
function en({
  open: n,
  locale: a,
  project: t,
  boundProjectPath: o = null,
  hostAdapter: b,
  report: m,
  overlayOpen: l = !1,
  onToggleOverlay: x,
  onReportUpdated: I,
  onApplyUpdatedProject: N,
  onClose: _
}) {
  const [z, u] = s.useState("tiktok"), [U, y] = s.useState(!1), [O, D] = s.useState(null);
  s.useEffect(() => {
    if (!n) return;
    D(null);
    const A = (g) => {
      g.key === "Escape" && _();
    };
    return window.addEventListener("keydown", A), () => window.removeEventListener("keydown", A);
  }, [n, _]);
  const P = m?.retentionCurve ?? [], M = s.useMemo(() => {
    if (P.length === 0) return "";
    const A = Math.max(1, P.length - 1);
    return P.map((g, F) => {
      const B = F / A * 300, se = 74 - Math.max(0, Math.min(100, g.expectedRetentionPct)) / 100 * 66;
      return `${F === 0 ? "M" : "L"}${B.toFixed(1)},${se.toFixed(1)}`;
    }).join(" ");
  }, [P]);
  if (!n) return null;
  const k = m?.dualBrainGate, R = k?.brainA_cinematicAesthetic, K = k?.brainB_viralityAndAttention, i = k?.releaseVerdict ?? "BLOCKED_DUAL_BRAIN_GATE", V = m?.safeZoneCollisions ?? [], w = V.filter((A) => A.platform === z), E = m?.attentionHeatmap, H = async () => {
    if (!b?.evaluateViralityAndAttention) {
      D(a === "zh-CN" ? "当前桌面适配器未绑定双脑评估 IPC。" : "Dual-Brain IPC unavailable.");
      return;
    }
    y(!0), D(null);
    try {
      const A = await b.evaluateViralityAndAttention({
        ...o ? { projectPath: o } : {},
        timelineId: t.activeTimelineId,
        targetPlatforms: ["tiktok", "instagram_reels", "youtube_shorts", "youtube_16_9"],
        analysisMode: "local_zero_cost",
        hookFloor: 85,
        aestheticFloor: 90,
        exportHeatmapArtifact: !!o
      });
      if (A.ok) {
        const g = A;
        I?.(g), g.updatedProject && N?.(g.updatedProject, "Dual-Brain Virality Gate"), D(
          typeof g.summaryZh == "string" ? g.summaryZh : a === "zh-CN" ? "已完成双脑预检。" : "Dual-Brain Gate complete."
        );
      } else
        D(typeof A.messageZh == "string" ? A.messageZh : "Evaluation failed.");
    } catch (A) {
      D(A instanceof Error ? A.message : String(A));
    } finally {
      y(!1);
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
          onClick: (A) => A.stopPropagation(),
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
                      background: k?.passed ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)",
                      color: k?.passed ? "#6ee7b7" : "#fca5a5",
                      border: `1px solid ${k?.passed ? "rgba(16, 185, 129, 0.55)" : "rgba(239, 68, 68, 0.55)"}`
                    },
                    children: m ? i : a === "zh-CN" ? "待评估" : "PENDING"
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
                    children: l ? a === "zh-CN" ? "隐藏画布叠层" : "Hide Stage Overlay" : a === "zh-CN" ? "显示画布叠层" : "Show Stage Overlay"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "dual-brain-run-btn",
                    disabled: U,
                    onClick: () => void H(),
                    children: U ? a === "zh-CN" ? "评估中…" : "Evaluating…" : a === "zh-CN" ? "运行双脑预检 ($0.00)" : "Run Dual-Brain Gate ($0.00)"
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
              ss.map((A) => /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  "data-testid": `virality-platform-${A.id}`,
                  className: `btn btn-compact ${z === A.id ? "btn-primary" : "btn-secondary"}`,
                  onClick: () => u(A.id),
                  children: [
                    A.label,
                    V.some((g) => g.platform === A.id && g.severity === "blocking") ? " !" : ""
                  ]
                },
                A.id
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
                      /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, fontWeight: 700, color: R?.passed ? "#6ee7b7" : "#fca5a5" }, children: R ? `${R.score} / ${R.floor} (${R.gradeTier})` : "—" })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 11.5, color: "#cbd5e1" }, children: [
                      a === "zh-CN" ? `硬性否决: ${R?.hardVetoes ?? 0}` : `Hard Vetoes: ${R?.hardVetoes ?? 0}`,
                      R?.violationCodes?.length ? ` · ${R.violationCodes.join(", ")}` : ""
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
                      /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, fontWeight: 700, color: K?.passed ? "#6ee7b7" : "#fca5a5" }, children: K ? `${K.hookScore} / ${K.hookFloor}` : "—" })
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#cbd5e1" }, children: a === "zh-CN" ? `阻塞碰撞: ${K?.blockingSafeZoneCollisions ?? 0} · 均值留存: ${m?.retentionSummary?.averageRetentionPct ?? "—"}%` : `Blocking Collisions: ${K?.blockingSafeZoneCollisions ?? 0} · Avg Retention: ${m?.retentionSummary?.averageRetentionPct ?? "—"}%` })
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
                    P.length > 0 ? /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 300 84", width: "100%", height: "84", style: { display: "block" }, children: [
                      /* @__PURE__ */ e.jsx("line", { x1: "0", y1: "74", x2: "300", y2: "74", stroke: "#25324d", strokeWidth: "1" }),
                      /* @__PURE__ */ e.jsx("path", { d: M, fill: "none", stroke: "#38bdf8", strokeWidth: "2.2" }),
                      P.map((A, g) => {
                        const F = Math.max(1, P.length - 1), B = g / F * 300, se = 74 - A.expectedRetentionPct / 100 * 66, ne = A.dropRiskLevel === "high" ? "#ef4444" : A.dropRiskLevel === "medium" ? "#f59e0b" : "#10b981";
                        return /* @__PURE__ */ e.jsx("circle", { cx: B, cy: se, r: "3", fill: ne }, A.second);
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
                    E && E.values.length > 0 ? /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: `repeat(${E.gridWidth}, 1fr)`,
                          gap: 1,
                          background: "#070b14",
                          padding: 3,
                          borderRadius: 6
                        },
                        children: E.values.flatMap(
                          (A, g) => A.map((F, B) => /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              style: { height: 8, background: ns(F), borderRadius: 1 }
                            },
                            `${g}-${B}`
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
                  /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 }, children: a === "zh-CN" ? `平台安全区碰撞明细 (${z}: ${w.length} 项)` : `Safe-Zone Collisions (${z}: ${w.length})` }),
                  w.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#6ee7b7" }, children: a === "zh-CN" ? "0 处安全区阻塞碰撞。" : "0 safe-zone collisions detected." }) : /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: w.map((A, g) => /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      "data-testid": `virality-collision-${A.clipId}`,
                      style: {
                        fontSize: 11.5,
                        padding: "6px 8px",
                        borderRadius: 6,
                        background: A.severity === "blocking" ? "rgba(239, 68, 68, 0.14)" : "rgba(245, 158, 11, 0.14)",
                        border: `1px solid ${A.severity === "blocking" ? "rgba(239, 68, 68, 0.4)" : "rgba(245, 158, 11, 0.4)"}`
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { children: [
                          /* @__PURE__ */ e.jsx("strong", { children: A.clipId }),
                          " · ",
                          A.zoneId,
                          " · ",
                          A.startSec,
                          "s–",
                          A.endSec,
                          "s ·",
                          " ",
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            A.overlapAreaPct,
                            "% (",
                            A.severity,
                            ")"
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { style: { color: "#cbd5e1", marginTop: 2 }, children: A.fixSuggestion })
                      ]
                    },
                    `${A.clipId}-${A.zoneId}-${g}`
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
const gt = {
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
function Zt(n, a) {
  const t = a && Object.hasOwn(Mt, a) ? Mt[a] : void 0;
  return n === void 0 || n > 100 || !t ? "报价未知" : `$${n}/${t}`;
}
const is = [void 0, "video", "image", "audio", "3d"], it = { limit: 5, includePricing: !0 }, os = Object.entries(ra).map(([n, a]) => `$${a.toFixed(2)}/s ${n}`).join(" · ");
function Ht({ endpointId: n }) {
  const a = vt(n);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: os }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        la,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function rs(n, a) {
  const t = a.endpointId;
  if (n.enabledModelIds.includes(t))
    return {
      enabledModelIds: n.enabledModelIds.filter((m) => m !== t),
      customFalEndpoints: n.customFalEndpoints.filter((m) => m.modelId !== t)
    };
  const o = Ft.some((m) => m.modelId === t) || n.customFalEndpoints.some((m) => m.modelId === t), b = {
    modelId: t,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: da(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...n.enabledModelIds, t],
    customFalEndpoints: o ? n.customFalEndpoints : [...n.customFalEndpoints, b]
  };
}
function ls({ search: n, modelPool: a, updateModelPool: t }) {
  const [o, b] = s.useState(""), [m, l] = s.useState(it), [x, I] = s.useState(() => ({
    result: ct(it),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: N } = x, [_, z] = s.useState(!1);
  return s.useEffect(() => {
    let u = !0;
    const U = n ?? ct;
    return z(!0), Promise.resolve().then(() => U(m)).catch(() => ct(m)).then((y) => {
      u && (I((O) => {
        const D = !!m.cursor && O.result.source === y.source, P = new Set(D ? O.visitedCursors : []);
        m.cursor && P.add(m.cursor);
        const M = new Map(D ? O.result.models.map((R) => [R.endpointId, R]) : []);
        for (const R of y.models.slice(0, m.limit ?? 10)) M.set(R.endpointId, R);
        const k = y.hasMore && y.nextCursor && !P.has(y.nextCursor) ? y.nextCursor : null;
        return {
          result: { ...y, models: [...M.values()], nextCursor: k, hasMore: k !== null },
          visitedCursors: P
        };
      }), z(!1));
    }), () => {
      u = !1;
    };
  }, [m, n]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (u) => {
      u.preventDefault(), l({ ...it, q: o.trim(), modality: m.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: is.map((u) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${m.modality === u ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": m.modality === u,
          onClick: () => l({ ...it, q: o.trim(), modality: u }),
          children: u ? gt[u] : "全部"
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
          value: o,
          onChange: (u) => b(u.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: _ ? "正在搜索…" : N.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      N.models.map((u) => {
        const U = a.enabledModelIds.includes(u.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${u.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: u.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: u.endpointId, children: u.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: gt[u.modality] }),
            u.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: u.licenseType }),
            !vt(u.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Zt(u.unitPriceUsd, u.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Ht, { endpointId: u.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(rs(a, u)),
              children: U ? "移出" : "加入并启用"
            }
          )
        ] }) }, u.endpointId);
      }),
      !_ && N.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    N.hasMore && N.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: _,
        onClick: () => l({ ...m, cursor: N.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function ds(n) {
  return n.ready ? "已就绪" : n.skillInstalled ? "仅 Skill 已装" : n.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function cs({ probe: n, copyText: a }) {
  const [t, o] = s.useState(0), [b, m] = s.useState(), [l, x] = s.useState();
  s.useEffect(() => {
    if (!n) return;
    let N = !0;
    return m(void 0), Promise.resolve().then(() => n()).then(
      (_) => {
        N && m(_.engines);
      },
      () => {
        N && m(null);
      }
    ), () => {
      N = !1;
    };
  }, [n, t]), s.useEffect(() => {
    if (!l) return;
    const N = setTimeout(() => x(void 0), 2e3);
    return () => clearTimeout(N);
  }, [l]);
  const I = async (N) => {
    let _ = !1;
    try {
      a ? _ = await a(N) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(N), _ = !0);
    } catch {
    }
    x({ copied: _ });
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
          disabled: b === void 0,
          onClick: () => o((N) => N + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !n && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    n && b === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    ca.map((N) => {
      const _ = n ? b?.find(({ engineId: z }) => z === N.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: N.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: N.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          n && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${_?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: _ ? ds(_) : b === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: N.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: N.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${N.engineId}`,
              "aria-label": `复制 ${N.displayName} 安装命令`,
              onClick: () => void I(N.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, N.engineId);
    }),
    !b?.some(({ ready: N }) => N) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ua }),
    l && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${l.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: l.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const $t = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], bt = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, xt = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", us = 6e4, Tt = /* @__PURE__ */ new Set([
  "fal",
  "runway",
  "flux",
  "kling"
]);
function ms(n, a) {
  if (n === "veo")
    return {
      text: "暂不支持 API 查余额",
      tone: "muted",
      hintZh: a?.lastBalance?.hintZh
    };
  if (n === "comfyui")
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
function ps(n) {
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
function tn({
  open: n,
  locale: a,
  modelPoolConfig: t = ma,
  budgetGuard: o = Dt,
  costLedger: b = [],
  cycleSpentUsd: m,
  currentRunSpentUsd: l = 0,
  initialVaultRecords: x,
  initialEncryptionAvailable: I = !1,
  onClose: N,
  onUpdateModelPool: _,
  onUpdateBudgetGuard: z,
  onListVaultSecrets: u,
  onSearchFalModels: U,
  onProbeExternalCodeVideoEngines: y,
  onCopyText: O,
  onUpsertVaultSecret: D,
  onDeleteVaultSecret: P,
  onVerifyVaultSecret: M,
  onFetchVaultProviderBalance: k,
  onVaultRecordsChange: R,
  onOpenOrcaDiagnostics: K
}) {
  const [i, V] = s.useState("fal"), [w, E] = s.useState(x ?? []), [H, A] = s.useState(
    I
  ), [g, F] = s.useState(""), [B, se] = s.useState(!1), [ne, q] = s.useState({}), [ie, pe] = s.useState(!1), [X, re] = s.useState(null), oe = s.useRef(/* @__PURE__ */ new Set()), fe = s.useRef(w);
  fe.current = w;
  const ke = s.useRef({}), Se = s.useRef(
    /* @__PURE__ */ new Set()
  ), he = s.useRef(!0), de = s.useRef(R);
  de.current = R;
  const T = !!(u && D), Q = T && H;
  s.useEffect(() => (he.current = !0, () => {
    he.current = !1, Se.current.clear();
  }), []);
  const Re = (h) => {
    const Y = (ke.current[h] ?? 0) + 1;
    return ke.current[h] = Y, Y;
  }, ve = (h, Y) => {
    q((ae) => {
      if (!!ae[h] === Y) return ae;
      if (!Y) {
        const me = { ...ae };
        return delete me[h], me;
      }
      return { ...ae, [h]: !0 };
    });
  }, [be, we] = s.useState(!1), [j, J] = s.useState(""), [le, Ne] = s.useState(""), [Me, Oe] = s.useState(
    "video"
  ), [Ie, Ee] = s.useState("0.28"), [xe, G] = s.useState(
    null
  ), [ee, Ce] = s.useState(
    o.runCostCapUsd.toFixed(2)
  ), [Ae, c] = s.useState(
    o.projectCostCapUsd.toFixed(2)
  ), [p, W] = s.useState(
    o.cycleCostCapUsd.toFixed(2)
  ), [ce, Te] = s.useState(
    o.cyclePeriod
  ), [$e, Ze] = s.useState(null), [je, _e] = s.useState(
    t.allowAllProviderModels === !1
  ), Pe = t.allowAllProviderModels !== !1;
  s.useEffect(() => {
    _e(!Pe);
  }, [Pe]), s.useEffect(() => {
    Ce(o.runCostCapUsd.toFixed(2)), c(o.projectCostCapUsd.toFixed(2)), W(o.cycleCostCapUsd.toFixed(2)), Te(o.cyclePeriod);
  }, [
    o.runCostCapUsd,
    o.projectCostCapUsd,
    o.cycleCostCapUsd,
    o.cyclePeriod
  ]), s.useEffect(() => {
    if (!n) {
      pe(!1), oe.current.clear(), Se.current.clear();
      for (const Y of $t)
        Re(Y.id);
      q({});
      return;
    }
    if (!u) {
      pe(!0);
      return;
    }
    let h = !0;
    return pe(!1), u().then((Y) => {
      h && (A(Y.encryptionAvailable), E(Y.records), de.current?.(Y.records));
    }).catch(() => {
    }).finally(() => {
      h && pe(!0);
    }), () => {
      h = !1;
    };
  }, [n, u]);
  const ze = (h, Y) => {
    E((ae) => {
      const me = ae.find((v) => v.providerId === h), De = Y(me), d = De ? [...ae.filter((v) => v.providerId !== h), De] : ae.filter((v) => v.providerId !== h);
      return queueMicrotask(() => {
        de.current?.(d);
      }), d;
    });
  }, C = w.find(
    (h) => h.providerId === i
  ), ge = C?.verifyStatus ?? "", Ve = C?.lastVerifiedAtIso ?? "";
  s.useEffect(() => {
    if (!n || !ie || !k || !Tt.has(i) || Se.current.has(i)) return;
    const h = fe.current.find(
      (v) => v.providerId === i
    );
    if (!h || h.verifyStatus !== "ok") return;
    const Y = h.lastBalance?.checkedAtIso ? Date.parse(h.lastBalance.checkedAtIso) : Number.NaN;
    if (!!h.lastBalance && Number.isFinite(Y) && Date.now() - Y <= us) return;
    const me = `${i}:${h.lastVerifiedAtIso ?? ""}`;
    if (oe.current.has(me)) return;
    oe.current.add(me);
    const De = i, d = Re(De);
    ve(De, !0), Promise.resolve().then(() => k(De)).then((v) => {
      if (!he.current || ke.current[De] !== d)
        return;
      const Z = v.lastBalance ?? v.balance;
      ze(De, (ye) => v.record ? v.record : ye ? { ...ye, lastBalance: Z } : null);
    }).catch(() => {
    }).finally(() => {
      he.current && ke.current[De] === d && ve(De, !1);
    });
  }, [
    n,
    ie,
    i,
    ge,
    Ve,
    k
  ]);
  const Ke = s.useMemo(
    () => pa(
      t.customFalEndpoints,
      Ft
    ),
    [t.customFalEndpoints]
  ), f = s.useMemo(
    () => ha(b),
    [b]
  ), L = Math.max(m ?? 0, f), S = s.useMemo(
    () => ba({
      budgetGuard: o,
      runSpentUsd: l,
      projectSpentUsd: f,
      cycleSpentUsd: L
    }),
    [o, l, f, L]
  );
  if (!n) return null;
  const te = w.find((h) => h.providerId === i) ?? null, ue = async () => {
    if (!u) return;
    const h = await u();
    A(h.encryptionAvailable), E(h.records), de.current?.(h.records);
  }, Le = async (h = i) => {
    if (!k || Se.current.has(h)) return;
    Se.current.add(h);
    const Y = fe.current.find(
      (me) => me.providerId === h
    );
    Y && oe.current.add(
      `${h}:${Y.lastVerifiedAtIso ?? ""}`
    );
    const ae = Re(h);
    ve(h, !0);
    try {
      const me = await k(h);
      if (!he.current || ke.current[h] !== ae)
        return;
      const De = me.lastBalance ?? me.balance;
      ze(h, (d) => me.record ? me.record : d ? { ...d, lastBalance: De } : null);
    } catch {
    } finally {
      Se.current.delete(h), he.current && ke.current[h] === ae && ve(h, !1);
    }
  }, Be = async () => {
    if (!Q || !D) return;
    const h = g.trim();
    if (!h) {
      re("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    se(!0), re(null);
    try {
      const Y = await D({
        providerId: i,
        rawApiKey: h
      });
      F(""), re(Y.messageZh), Y.ok && Y.record ? ze(Y.record.providerId, () => Y.record) : await ue();
    } finally {
      se(!1);
    }
  }, Ge = async () => {
    if (!M) {
      re("当前预览环境未连接连通性测试通道。");
      return;
    }
    se(!0), re(null);
    try {
      const h = await M(i);
      re(h.messageZh);
      const Y = h.record?.lastBalance ?? h.lastBalance;
      if (h.record) {
        const ae = Y ? { ...h.record, lastBalance: Y } : h.record;
        ze(ae.providerId, () => ae);
      } else
        await ue();
      h.ok && !Y && k && Tt.has(i) && await Le(i);
    } finally {
      se(!1);
    }
  }, qe = async () => {
    if (P) {
      se(!0), re(null);
      try {
        await P(i), ze(i, () => null), F(""), re(`已清除 ${i} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        se(!1);
      }
    }
  }, He = (h) => {
    const ae = t.enabledModelIds.includes(h) ? t.enabledModelIds.filter((me) => me !== h) : [...t.enabledModelIds, h];
    _({ enabledModelIds: ae });
  }, Ue = () => {
    G(null);
    const h = j.trim().toLowerCase();
    if (!xa(h)) {
      G(
        `端点 ID 格式需为 ${xt}。`
      );
      return;
    }
    const Y = Number(Ie);
    if (!Number.isFinite(Y) || Y < 0 || Y > 100) {
      G("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const ae = ga.parse({
      modelId: h,
      displayName: le.trim() || `自定义 · ${h}`,
      modality: Me,
      isCustomEndpoint: !0,
      supportsImageToVideo: Me === "video",
      estimatedUnitCostUsd: Y,
      typicalLatencySec: Me === "video" ? 30 : 6,
      strengthTags: Me === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), me = [
      ...t.customFalEndpoints.filter(
        (d) => d.modelId !== ae.modelId
      ),
      ae
    ], De = t.enabledModelIds.includes(ae.modelId) ? t.enabledModelIds : [...t.enabledModelIds, ae.modelId];
    _({
      customFalEndpoints: me,
      enabledModelIds: De
    }), J(""), Ne(""), we(!1);
  }, Fe = (h) => {
    _(h === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : h === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ye = () => {
    const h = Number(ee), Y = Number(Ae), ae = Number(p), me = va.safeParse({
      ...o,
      runCostCapUsd: h,
      projectCostCapUsd: Y,
      cycleCostCapUsd: ae,
      cyclePeriod: ce,
      autoFallbackToAskOnCap: !0
    });
    if (!me.success) {
      Ze({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    z(me.data), Ze({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${me.data.runCostCapUsd.toFixed(2)} / 工程 $${me.data.projectCostCapUsd.toFixed(2)} / ${bt[me.data.cyclePeriod]} $${me.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Xe = t.defaultDispatchMode === "single" ? "single" : t.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Qe = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: S.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: S.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${bt[S.cyclePeriod]}）`,
      usage: S.cycle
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
              onClick: N,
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
                      className: `ovs-vault-hw-badge ${Q ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: T ? H ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                T && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: $t.map((h) => {
                    const Y = w.find((ae) => ae.providerId === h.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": i === h.id,
                        "data-testid": `vault-provider-tab-${h.id}`,
                        className: `ovs-provider-tab ${i === h.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          V(h.id), F(""), re(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: h.labelZh }),
                          Y && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      h.id
                    );
                  }) }),
                  (() => {
                    const h = ms(
                      i,
                      te
                    ), Y = !!ne[i], ae = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${h.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: h.hintZh,
                          children: Y ? "查询余额中…" : h.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !k || B || Y,
                          onClick: () => void Le(),
                          children: "刷新余额"
                        }
                      )
                    ] });
                    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      te ? /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-vault-stored-row",
                          "data-testid": `vault-stored-record-${te.providerId}`,
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                              /* @__PURE__ */ e.jsx(
                                "code",
                                {
                                  className: "ovs-masked-key-preview",
                                  "data-testid": "vault-masked-preview",
                                  children: te.maskedPreview
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: te.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-status-cluster", children: [
                              (() => {
                                const me = ps(
                                  te.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${me.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: me.text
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
                          i,
                          " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                        ] }),
                        ae
                      ] }),
                      te?.lastBalance?.status === "permission_required" && h.hintZh && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-vault-balance-hint",
                          "data-testid": "vault-balance-hint",
                          children: h.hintZh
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
                        value: g,
                        disabled: !Q || B,
                        onChange: (h) => F(h.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !Q || B,
                        onClick: () => void Be(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !M || B,
                        onClick: () => void Ge(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !P || B || !te,
                        onClick: () => void qe(),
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
                          "aria-pressed": Pe,
                          className: `ovs-mode-pill ${Pe ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => _({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !Pe,
                          className: `ovs-mode-pill ${Pe ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => _({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                Pe && /* @__PURE__ */ e.jsx(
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
                        onChange: (h) => _({
                          preferMotionGraphicForGraphics: h.target.checked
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
                      ].map((h) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${h.id}`,
                          className: `ovs-mode-pill ${Xe === h.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Fe(h.id),
                          children: h.label
                        },
                        h.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "details",
                  {
                    className: "ovs-model-catalog-details",
                    "data-testid": "model-pool-catalog-details",
                    open: je,
                    onToggle: (h) => _e(h.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        Ke.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Ke.map((h) => {
                        const Y = vt(h.modelId), ae = t.enabledModelIds.includes(
                          h.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${ae ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${h.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: ae,
                                  onChange: () => He(h.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: h.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    gt[h.modality],
                                    h.isCustomEndpoint ? " · 自定义" : ""
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                                  /* @__PURE__ */ e.jsx(
                                    "code",
                                    {
                                      className: "ovs-model-endpoint-id",
                                      title: h.modelId,
                                      children: h.modelId
                                    }
                                  ),
                                  !Y && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Zt(
                                      h.unitPriceUsd ?? h.estimatedUnitCostUsd ?? void 0,
                                      h.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    h.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Ht, { endpointId: h.modelId })
                              ] })
                            ]
                          },
                          h.modelId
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
                      "aria-label": `添加自定义模型：${xt}`,
                      onClick: () => {
                        we((h) => !h), G(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Pe ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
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
                          placeholder: xt,
                          value: j,
                          onChange: (h) => J(h.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: le,
                          onChange: (h) => Ne(h.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: Me,
                          onChange: (h) => Oe(h.target.value),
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
                          value: Ie,
                          onChange: (h) => Ee(h.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Ue,
                          children: "确认添加"
                        }
                      ),
                      xe && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: xe })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            ls,
            {
              search: U,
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
                      children: ["daily", "weekly", "monthly"].map((h) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${h}`,
                          className: `ovs-mode-pill ${ce === h ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Te(h),
                          children: bt[h]
                        },
                        h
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
                        value: ee,
                        onChange: (h) => Ce(h.target.value)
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
                        value: Ae,
                        onChange: (h) => c(h.target.value)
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
                        value: p,
                        onChange: (h) => W(h.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Ye,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                $e && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: $e.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: $e.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Qe.map(({ key: h, labelZh: Y, usage: ae }) => {
                  const me = Math.min(100, Math.round(ae.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${h}`,
                      "data-tone": ae.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: Y }),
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
                            style: { width: `${me}%` }
                          }
                        ) })
                      ]
                    },
                    h
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(cs, { probe: y, copyText: O }),
          K && /* @__PURE__ */ e.jsxs(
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
                    onClick: K,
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
function an({
  open: n,
  locale: a,
  discoveredBots: t,
  defaultResponderBotId: o,
  probeDurationMs: b,
  refreshing: m = !1,
  statusMessage: l = null,
  statusTone: x = "info",
  handoffPromptText: I = null,
  autoExpandPrompt: N = !1,
  hostOffline: _ = !1,
  mcpInstallFailedBotIds: z,
  onClose: u,
  onRefresh: U,
  onAuthorizeBot: y,
  onEnsureBotVideoStudioMcp: O,
  onSetDefaultLead: D,
  onProposeNewBot: P,
  onCopyPrompt: M,
  onOpenRoleSoulEditor: k
}) {
  const [R, K] = s.useState(!1), [i, V] = s.useState(!1), [w, E] = s.useState(N), [H, A] = s.useState(N);
  N && !H ? (A(!0), E(!0)) : !N && H && A(!1);
  const [g, F] = s.useState("idle"), [B, se] = s.useState("VideoDirectorBot"), [ne, q] = s.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  ), ie = s.useRef(/* @__PURE__ */ new Set()), [pe, X] = s.useState(
    () => /* @__PURE__ */ new Set()
  ), [re, oe] = s.useState(null);
  s.useEffect(() => {
    oe(null);
  }, [l, n]);
  const fe = z instanceof Set ? z : new Set(z ?? []), ke = (j) => {
    if (ie.current.has(j.botId))
      return;
    const J = j.isRemoteHost && j.server?.serverTargetKind === "server" && j.server.on ? j.server.on : "local";
    if (!O) {
      y(j.botId, "bind", !0);
      return;
    }
    oe(null), ie.current.add(j.botId), X(new Set(ie.current)), Promise.resolve(O(j.botId, J)).catch((le) => {
      oe(
        le instanceof Error && le.message ? le.message : "重装 MCP 失败"
      );
    }).finally(() => {
      ie.current.delete(j.botId), X(new Set(ie.current));
    });
  };
  if (s.useEffect(() => {
    F("idle");
  }, [I]), !n) return null;
  const Se = Array.isArray(t) ? t : [], he = Se.filter((j) => j.origin === "orca_real_bot"), de = he.filter(
    (j) => j.linkState === "linked_ready" || j.linkState === "needs_mcp_setup"
  ), T = he.filter(
    (j) => j.linkState === "capable_unbound"
  ), Q = he.filter(
    (j) => j.linkState === "unrelated_hidden"
  ), Re = Se.filter(
    (j) => j.origin === "builtin_local_perspective"
  ), ve = (j) => {
    j.preventDefault();
    const J = B.trim(), le = ne.trim();
    !J || !le || (F("idle"), P(J, le));
  }, be = async () => {
    if (!I || !M) return;
    let j = !1;
    try {
      j = !!await M(I);
    } catch {
      j = !1;
    }
    j ? F("copied") : (F("failed"), E(!0));
  }, we = (j) => {
    const J = j.hostLabel ?? (j.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${j.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${j.botId}`,
        children: J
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
                disabled: m,
                onClick: U,
                children: m ? "刷新中…" : "刷新发现"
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
        (re ?? l) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${re ? "error" : x}`,
            role: (re ? "error" : x) === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": re ? "error" : x,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: re ?? l }),
              I && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": w,
                    onClick: () => E((j) => !j),
                    children: w ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                w && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: I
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
                        be();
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: de.length })
                ] }),
                de.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: Re.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: de.map((j) => {
                  const J = j.botId === o, le = fe.has(j.botId), Ne = _ || j.linkState === "needs_mcp_setup" || le, Me = pe.has(j.botId), Oe = j.linkState === "linked_ready" && !j.paused && !Ne;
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
                              className: `aio-status-dot ${Oe ? "dot-ok" : j.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
                              we(j),
                              J && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              j.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              !Ne && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-signal-tag",
                                  "data-testid": `manage-bot-mcp-ready-${j.botId}`,
                                  children: "视频工具 MCP 已自动就绪"
                                }
                              ),
                              Ne && /* @__PURE__ */ e.jsx(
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
                          j.linkState === "linked_ready" && !J && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${j.botId}`,
                              onClick: () => D(j.botId),
                              children: "设为默认"
                            }
                          ),
                          Ne && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-reinstall-mcp-${j.botId}`,
                              disabled: Me,
                              onClick: () => ke(j),
                              children: Me ? "重装中…" : "重装 MCP"
                            }
                          ),
                          k && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${j.botId}`,
                              onClick: () => k(j.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${j.botId}`,
                              onClick: () => y(j.botId, "unbind"),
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
                            we(j),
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
                          onClick: () => y(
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
                    "aria-expanded": R,
                    onClick: () => K((j) => !j),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        Q.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: R ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                R && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: Q.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Q.map((j) => /* @__PURE__ */ e.jsxs(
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
                                we(j),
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
                              onClick: () => y(j.botId, "bind", !0),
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
            onSubmit: ve,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: B,
                    onChange: (j) => se(j.target.value)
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
                    onClick: () => V(!1),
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
              onClick: () => V(!0),
              children: "新建专属 Bot（复制指令并打开 Orca）"
            }
          ),
          k && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-headless-client-team-btn",
              onClick: () => k(void 0, "create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }) })
      ] })
    }
  );
}
const hs = Object.freeze([]), Lt = Object.freeze({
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
function bs(n) {
  return n.hasVideoStudioMcp || n.installedOvsSkills.length > 0 || !!n.soulCapabilityTag || n.linkState === "linked_ready" || n.linkState === "capable_unbound" || n.linkState === "needs_mcp_setup";
}
function xs(n) {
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
function tt(n, a, t) {
  if (a.length === 0) return "";
  if (t && a.includes(t))
    return t;
  const o = new Set(a), b = n.filter((m) => o.has(m.botId));
  return b.find((m) => m.hasVideoStudioMcp)?.botId ?? b[0]?.botId ?? a[0] ?? "";
}
function ot(n) {
  return n.filter((a) => !a.isRemoteHost && bs(a)).map((a) => a.botId);
}
function sn({
  open: n,
  initialTab: a = "import-group",
  locale: t,
  provisioningMode: o,
  existingGroups: b,
  discoveredBots: m = hs,
  loadingGroups: l = !1,
  busy: x = !1,
  provisioningResult: I = null,
  statusMessage: N = null,
  statusTone: _ = "info",
  errorMessage: z = null,
  autoExpandPrompt: u = !1,
  onClose: U,
  onRefreshGroups: y,
  onImportGroup: O,
  onProvisionTemplate: D,
  onRefreshTemplateStatus: P,
  onCopyGuidedSetup: M
}) {
  const k = s.useMemo(
    () => b.filter((d) => d.groupKind !== "custom_bots"),
    [b]
  ), R = s.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const v of m)
      v.origin === "orca_real_bot" && !d.has(v.botId) && d.set(v.botId, xs(v));
    for (const v of b)
      for (const Z of v.members)
        d.has(Z.botId) || d.set(Z.botId, Z);
    return Array.from(d.values());
  }, [m, b]), K = k.length > 0, i = k.find((d) => d.isVideoStudioCapable !== !1) ?? k[0] ?? null, [V, w] = s.useState(a), [E, H] = s.useState(
    () => K ? "orca-group" : "custom-bots"
  ), [A, g] = s.useState(!1), [F, B] = s.useState("all"), [se, ne] = s.useState(
    () => i?.groupId ?? ""
  ), [q, ie] = s.useState(
    () => K && i ? i.members.map((d) => d.botId) : ot(R)
  ), [pe, X] = s.useState(() => {
    const d = K && i ? i.members.map((Z) => Z.botId) : ot(R), v = K && i ? i.members : R;
    return tt(v, d, "");
  }), [re, oe] = s.useState(!1), [fe, ke] = s.useState(""), [Se, he] = s.useState("ai-ad-4bot-crew"), de = s.useMemo(
    () => at.find(
      (d) => d.templateId === Se
    ) ?? at[0],
    [Se]
  ), [T, Q] = s.useState(
    de.defaultGroupName
  ), [Re, ve] = s.useState(""), [be, we] = s.useState(
    () => de.members.map((d) => d.roleKey)
  ), [j, J] = s.useState(
    () => Object.fromEntries(
      de.members.map((d) => [d.roleKey, d.defaultName])
    )
  ), [le, Ne] = s.useState(
    () => de.members.find((d) => d.isDefaultLead)?.roleKey ?? de.members[0].roleKey
  ), [Me, Oe] = s.useState(!1), [Ie, Ee] = s.useState(u), [xe, G] = s.useState(u);
  u && !xe ? (G(!0), Ee(!0)) : !u && xe && G(!1);
  const [ee, Ce] = s.useState(
    "idle"
  );
  s.useEffect(() => {
    n && (w(a), g(!1));
  }, [n, a]);
  const Ae = s.useMemo(() => {
    const d = k.map((Z) => `${Z.groupId}:${Z.members.map((ye) => ye.botId).join(",")}`).join("|"), v = R.map((Z) => Z.botId).join(",");
    return `${d}::${v}`;
  }, [k, R]);
  s.useEffect(() => {
    if (!A) {
      const d = k.length > 0 ? "orca-group" : "custom-bots";
      if (H(d), d === "orca-group") {
        const v = k.find((Z) => Z.groupId === se) ?? k.find((Z) => Z.isVideoStudioCapable !== !1) ?? k[0];
        if (v) {
          ne(v.groupId);
          const Z = v.members.map((ye) => ye.botId);
          ie(Z), X(
            (ye) => tt(v.members, Z, ye)
          );
        }
      } else {
        const v = ot(R);
        ie(v), X(
          (Z) => tt(R, v, Z)
        );
      }
    }
  }, [Ae, A]);
  const c = (d) => {
    const v = at.find(
      (Z) => Z.templateId === d
    );
    v && (he(v.templateId), Q(v.defaultGroupName), we(v.members.map((Z) => Z.roleKey)), J(
      Object.fromEntries(v.members.map((Z) => [Z.roleKey, Z.defaultName]))
    ), Ne(
      v.members.find((Z) => Z.isDefaultLead)?.roleKey ?? v.members[0].roleKey
    ), Ce("idle"));
  }, p = (d) => {
    we((v) => {
      if (v.includes(d)) {
        if (v.length <= 1) return v;
        const Z = v.filter((ye) => ye !== d);
        return le === d && Z[0] && Ne(Z[0]), Z;
      }
      return [...v, d];
    });
  };
  if (!n) return null;
  const W = k.filter(
    (d) => d.isVideoStudioCapable !== !1
  ), ce = k.filter(
    (d) => d.isVideoStudioCapable === !1
  ), Te = fe.trim().toLowerCase(), $e = Te ? ce.map((d) => ({
    ...d,
    members: d.members.filter(
      (v) => v.displayName.toLowerCase().includes(Te) || v.specialtySummary.toLowerCase().includes(Te)
    )
  })).filter(
    (d) => d.name.toLowerCase().includes(Te) || d.members.length > 0
  ) : ce, Ze = W.length > 0 ? re ? [...W, ...$e] : W : re ? $e : [], je = Ze.find((d) => d.groupId === se) ?? Ze[0] ?? null, _e = (d) => {
    if (g(!0), H(d), d === "custom-bots") {
      const v = ot(R);
      ie(v), X(tt(R, v, ""));
    } else if (je) {
      const v = je.members.map((Z) => Z.botId);
      ie(v), X(tt(je.members, v, ""));
    }
  }, Pe = (d) => {
    ne(d.groupId);
    const v = d.members.map((Z) => Z.botId);
    ie(v), X(tt(d.members, v, ""));
  }, ze = E === "orca-group" ? je?.members ?? [] : R, C = E === "custom-bots" && F === "local" ? R.filter((d) => !d.isRemoteHost) : ze, ge = new Set(q), Ve = ze.filter(
    (d) => ge.has(d.botId)
  ), Ke = Ve.length, f = ze.length, L = ze.some((d) => !d.isRemoteHost), S = ze.some((d) => d.isRemoteHost === !0), te = L && S, ue = (d) => {
    ie((v) => {
      const Z = v.includes(d), ye = Z ? v.filter((r) => r !== d) : [...v, d];
      return Z && pe === d ? X(tt(ze, ye, "")) : !Z && !pe && X(d), ye;
    });
  }, Le = (d) => {
    ie((v) => v.includes(d) ? v : [...v, d]), X(d);
  }, Be = () => {
    const d = C.map((v) => v.botId);
    ie((v) => {
      const Z = Array.from(/* @__PURE__ */ new Set([...v, ...d]));
      return X(
        (ye) => tt(ze, Z, ye)
      ), Z;
    });
  }, Ge = () => {
    ie([]), X("");
  }, qe = () => {
    const d = ze.filter((v) => !v.isRemoteHost).map((v) => v.botId);
    ie(d), X(
      (v) => tt(ze, d, v)
    );
  }, He = () => {
    if (Ke === 0) return;
    const d = Ve.map((Z) => Z.botId), v = pe && d.includes(pe) ? pe : d[0] ?? null;
    if (E === "orca-group" && je) {
      O({
        groupId: je.groupId,
        groupName: je.name,
        memberBotIds: d,
        defaultResponderBotId: v
      });
      return;
    }
    O({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: d,
      defaultResponderBotId: v
    });
  }, Ue = () => {
    const d = {};
    for (const Z of be) {
      const ye = (j[Z] ?? "").trim();
      ye && (d[Z] = ye);
    }
    const v = Re.trim();
    Ce("idle"), D({
      templateId: de.templateId,
      groupName: T.trim() || de.defaultGroupName,
      selectedRoleKeys: [...be],
      memberNameOverrides: d,
      defaultLeadRoleKey: le,
      ...v ? { worktreeSelector: v } : {}
    });
  }, Fe = () => {
    const d = de.members.filter((v) => be.includes(v.roleKey)).map((v) => ({
      roleKey: v.roleKey,
      requestedName: (j[v.roleKey] ?? v.defaultName).trim(),
      isDefaultLead: v.roleKey === le
    }));
    P({
      templateId: de.templateId,
      groupName: T.trim() || de.defaultGroupName,
      memberRequests: d
    });
  }, Ye = I?.botPromptText ?? I?.guidedGroupSetupPayload?.starterPromptZh ?? null, Xe = async () => {
    if (!Ye || !M) return;
    let d = !1;
    try {
      d = !!await M(Ye);
    } catch {
      d = !1;
    }
    d ? Ce("copied") : (Ce("failed"), Ee(!0));
  }, Qe = I?.memberStatuses ?? [], h = Qe.filter(
    (d) => d.state === "ready_linked" || d.state === "created_missing_mcp"
  ).length, Y = Qe.length, ae = k.length === 0 && R.length === 0, me = x ? "正在接入本工程…" : E === "orca-group" && je ? `导入「${je.name}」（${Ke} 位成员）` : `接入已选 ${Ke} 位 Bot`, De = (d) => /* @__PURE__ */ e.jsxs(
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
                onClick: Be,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: Ge,
                children: "清空"
              }
            ),
            te && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: qe,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Ke,
            " / ",
            f,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: C.map((v) => {
          const Z = ge.has(v.botId), ye = Z && v.botId === pe, r = v.hostLabel ?? (v.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${Z ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${v.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${v.botId}`,
                      "aria-label": `选择 ${v.displayName}`,
                      checked: Z,
                      onChange: () => ue(v.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${v.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: v.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${v.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${v.botId}`,
                          children: r
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${v.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: v.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: v.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ye ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${v.botId}`,
                    "aria-pressed": ye,
                    onClick: () => Le(v.botId),
                    children: ye ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            v.botId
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
      "data-provisioning-mode": o,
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
              onClick: U,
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
              "aria-selected": V === "import-group",
              className: `ovs-wizard-tab-btn ${V === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => w("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": V === "create-template",
              className: `ovs-wizard-tab-btn ${V === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => w("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        N && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${_}`,
            role: _ === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": _,
            children: N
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
        V === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${E === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": E === "orca-group",
                          onClick: () => _e("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${E === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": E === "custom-bots",
                          onClick: () => _e("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  E === "orca-group" && ce.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    re && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: fe,
                        onChange: (d) => ke(d.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": re,
                        onClick: () => oe((d) => !d),
                        children: re ? "收起其他项目群组" : `展开其他项目群组 (${ce.length})`
                      }
                    )
                  ] }),
                  E === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            onClick: () => B("local"),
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
                            onClick: () => B("all"),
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
                      disabled: l,
                      onClick: y,
                      children: l ? "刷新中…" : "刷新发现"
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
                        onClick: () => w("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : E === "orca-group" ? Ze.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      R.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => _e("custom-bots"),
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
                    children: Ze.map((d) => {
                      const v = je?.groupId === d.groupId, Z = d.hostLabel ?? (d.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${v ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${d.groupId}`,
                          "aria-pressed": v,
                          onClick: () => Pe(d),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: d.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${d.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${d.groupId}`,
                                    children: Z
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  d.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: d.members.map((ye) => ye.displayName).join(" · ") })
                          ]
                        },
                        d.groupId
                      );
                    })
                  }
                ),
                je && De(`成员勾选：${je.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: x || !je || Ke === 0,
                    onClick: He,
                    children: me
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                De("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: x || Ke === 0,
                    onClick: He,
                    children: me
                  }
                ) })
              ] })
            ]
          }
        ),
        V === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: at.map((d) => {
                    const v = d.templateId === de.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${v ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${d.templateId}`,
                        "aria-pressed": v,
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
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: d.members.map((Z) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: Z.isDefaultLead ? `★ ${Z.defaultName}` : Z.defaultName }, Z.roleKey)) })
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
                  "aria-expanded": Me,
                  onClick: () => Oe((d) => !d),
                  children: Me ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              Me && /* @__PURE__ */ e.jsxs(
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
                            onChange: (d) => Q(d.target.value),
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
                            value: Re,
                            onChange: (d) => ve(d.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: de.members.map((d) => {
                      const v = be.includes(d.roleKey), Z = d.roleKey === le;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${v ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${d.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${d.roleKey}`,
                                checked: v,
                                onChange: () => p(d.roleKey)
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
                                    disabled: !v,
                                    value: j[d.roleKey] ?? d.defaultName,
                                    onChange: (ye) => J((r) => ({
                                      ...r,
                                      [d.roleKey]: ye.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !v,
                                    className: `ovs-crown-btn ${Z ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${d.roleKey}`,
                                    onClick: () => Ne(d.roleKey),
                                    children: Z ? "★ 默认" : "☆"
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
                    disabled: x || be.length === 0,
                    onClick: Ue,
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
                    onClick: Fe,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              Qe.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            h,
                            " / ",
                            Y
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Qe.map((d) => {
                      const v = Lt[d.state] ?? Lt.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${d.roleKey}`,
                          "data-approval-state": d.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: d.isDefaultLead ? `★ ${d.displayName}` : d.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${v.cls}`, children: v.label })
                          ]
                        },
                        d.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Ye && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": Ie,
                    onClick: () => Ee((d) => !d),
                    children: Ie ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Ie && /* @__PURE__ */ e.jsxs(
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
                          children: Ye
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: ee === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": ee,
                          onClick: () => {
                            Xe();
                          },
                          children: ee === "copied" ? "已重新复制 ✓" : ee === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function nn({
  open: n,
  locale: a,
  initialTab: t = "soul",
  bots: o,
  activeBotId: b = null,
  environmentId: m = "local",
  initialSoulState: l = null,
  onClose: x,
  onReadLocalBotSoul: I,
  onSaveLocalBotSoul: N,
  onMutateBotTools: _,
  onCreateClientHostedTeam: z
}) {
  const [u, U] = s.useState(t), [y, O] = s.useState(
    b ?? o[0]?.botId ?? ""
  ), [D, P] = s.useState(
    l
  ), [M, k] = s.useState(
    l?.editableBody ?? ""
  ), [R, K] = s.useState(
    l?.installedSkills ?? []
  ), [i, V] = s.useState(
    l?.hasVideoStudioMcp ?? !1
  ), [w, E] = s.useState(!1), [H, A] = s.useState(null), [g, F] = s.useState(null), [B, se] = s.useState("OVS 创作团队"), [ne, q] = s.useState("ovs-creative-team"), [ie, pe] = s.useState("video-director"), [X, re] = s.useState("分镜导演"), [oe, fe] = s.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (s.useEffect(() => {
    U(t);
  }, [t]), s.useEffect(() => {
    b && O(b);
  }, [b]), s.useEffect(() => {
    if (!(!n || u !== "soul" || !y || !I)) {
      if (l && l.botId === y) {
        P(l), k(l.editableBody), K(l.installedSkills), V(l.hasVideoStudioMcp);
        return;
      }
      E(!0), F(null), I({ botId: y, environmentId: m }).then((T) => {
        P(T), k(T.editableBody), K(T.installedSkills), V(T.hasVideoStudioMcp), !T.ok && T.error && F(T.error);
      }).catch((T) => {
        F(T instanceof Error ? T.message : String(T));
      }).finally(() => E(!1));
    }
  }, [n, u, y, m, I, l]), !n) return null;
  const ke = st(M), Se = async (T) => {
    if (T.preventDefault(), F(null), A(null), ke) {
      F(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (nt(M) || Ct(M)) {
      F(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!D || !N)) {
      E(!0);
      try {
        const Q = await N({
          botId: D.botId,
          editableBody: M,
          expectedRedLinesSha256: D.redLinesSha256,
          enabledSkills: R
        });
        Q.ok ? A(Q.messageZh) : F(Q.messageZh);
      } catch (Q) {
        F(Q instanceof Error ? Q.message : String(Q));
      } finally {
        E(!1);
      }
    }
  }, he = async () => {
    if (!(!y || !_)) {
      E(!0), F(null), A(null);
      try {
        const Q = await _({
          environmentId: m,
          botId: y,
          action: i ? "rm" : "add",
          toolName: "video-studio"
        });
        Q.ok ? (V(Q.hasVideoStudioMcp), A(Q.messageZh)) : F(Q.messageZh);
      } catch (T) {
        F(T instanceof Error ? T.message : String(T));
      } finally {
        E(!1);
      }
    }
  }, de = async (T) => {
    if (T.preventDefault(), F(null), A(null), st(B) || st(X) || st(oe)) {
      F("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (nt(B) || nt(X) || nt(oe) || Ct(oe)) {
      F("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (z) {
      E(!0);
      try {
        const Q = await z({
          teamId: ne.trim(),
          teamName: B.trim(),
          environmentId: m,
          roles: [
            {
              roleSlug: ie.trim(),
              displayName: X.trim(),
              purpose: oe.trim(),
              skills: Nt.map((Re) => Re.skillId)
            }
          ]
        });
        Q.ok ? A(Q.messageZh) : F(Q.error ?? Q.messageZh);
      } catch (Q) {
        F(Q instanceof Error ? Q.message : String(Q));
      } finally {
        E(!1);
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
              onClick: () => U("soul"),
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
              onClick: () => U("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        H && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: H }),
        g && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: g }),
        u === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (T) => void Se(T), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: y,
                onChange: (T) => O(T.target.value),
                children: o.map((T) => /* @__PURE__ */ e.jsxs("option", { value: T.botId, children: [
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
                disabled: w || !_,
                onClick: () => void he(),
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
                value: M,
                onChange: (T) => k(T.target.value)
              }
            )
          ] }),
          ke && /* @__PURE__ */ e.jsx(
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
              /* @__PURE__ */ e.jsx("code", { children: D?.redLinesSha256.slice(0, 12) || "—" })
            ] }),
            /* @__PURE__ */ e.jsx("pre", { className: "ovs-guided-prompt-pre", children: D?.lockedRedLines || "（当前 SOUL.md 未声明 ## Red Lines 区块）" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-skills-grid", "data-testid": "soul-skills-toggles", children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Video Studio 技能开关" }),
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: Nt.map((T) => {
              const Q = R.includes(T.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: Q,
                    onChange: (Re) => {
                      K(
                        (ve) => Re.target.checked ? [.../* @__PURE__ */ new Set([...ve, T.skillId])] : ve.filter((be) => be !== T.skillId)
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
              disabled: w || ke || !D?.ok,
              children: w ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (T) => void de(T), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: B,
                onChange: (T) => se(T.target.value)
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
                value: ie,
                onChange: (T) => pe(T.target.value)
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
                value: X,
                onChange: (T) => re(T.target.value)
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
                value: oe,
                onChange: (T) => fe(T.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: w || !z,
              children: w ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function gs(n) {
  return fa[n === "director-bot" || n === "visual-grade-bot" || n === "audio-beat-bot" || n === "edit-export-bot" ? n : "director-bot"];
}
function on({
  open: n,
  locale: a,
  pendingPatches: t,
  pendingNeedsMeCards: o,
  activeExecutionPlan: b,
  conflictSessions: m,
  autoApprovePolicy: l,
  conflictAuditLog: x,
  rolledBackAuditIds: I,
  activeComparePatchId: N,
  activeCompareCandidateId: _,
  pendingNeedsMeDecisionIds: z,
  onClose: u,
  onAcceptPatch: U,
  onRejectPatch: y,
  onToggleComparePatch: O,
  onSelectNeedsMeOption: D,
  onFreeformNeedsMeReply: P,
  onToggleSplitCompareCandidate: M,
  onToggleAutoApprovePolicy: k,
  onRollbackConflictAudit: R
}) {
  if (!n) return null;
  const K = new Set(I), i = [...x].reverse().find((V) => !K.has(V.auditId));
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
        o.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: o.map((V) => {
              const w = V.conflictId ? m.find((E) => E.conflictId === V.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Ia,
                {
                  locale: a,
                  card: V,
                  activePlan: b,
                  conflictSession: w,
                  autoApprovePolicy: l,
                  conflictAuditLog: x,
                  rolledBackAuditIds: I,
                  activeCompareCandidateId: _,
                  actionPending: !!z?.has(V.decisionId),
                  onSelectOption: D,
                  onFreeformReply: P,
                  onToggleSplitComparePatch: M,
                  onToggleAutoApprovePolicy: k,
                  onRollbackConflictAudit: R
                },
                V.decisionId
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
                  onClick: () => R(i.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        t.length === 0 && o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: t.map((V) => {
          const w = gs(V.authorBotId), E = N === V.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${V.patchId}`,
              style: { borderLeftColor: w.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${w.colorHex}26`,
                        color: w.colorHex,
                        borderColor: `${w.colorHex}66`
                      },
                      children: w.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: V.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${V.patchId}`,
                      onClick: () => U(V.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${E ? "aio-btn-active" : ""}`,
                      onClick: () => O(V.patchId),
                      children: E ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => y(V.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            V.patchId
          );
        }) })
      ]
    }
  );
}
const Je = 24, vs = 24, fs = 480, ys = 4, rt = /* @__PURE__ */ new Set(), js = /^ovs-media:\/\/local\/[a-f0-9]{48}$/;
function Ot(n) {
  return typeof n == "string" && js.test(n);
}
const Ns = [
  { id: "all", labelZh: "全部", labelEn: "All" },
  { id: "video", labelZh: "视频", labelEn: "Video" },
  { id: "image", labelZh: "图片", labelEn: "Image" },
  { id: "audio", labelZh: "音频", labelEn: "Audio" },
  { id: "3d_motion", labelZh: "3D / 动效", labelEn: "3D / Motion" },
  { id: "render", labelZh: "渲染成片", labelEn: "Renders" },
  { id: "reference", labelZh: "参考资产", labelEn: "References" }
];
function Pt(n, a) {
  switch (n) {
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
function Cs(n, a) {
  switch (a) {
    case "all":
      return !0;
    case "video":
      return n.item.mediaKind === "video";
    case "image":
      return n.item.mediaKind === "image";
    case "audio":
      return n.item.mediaKind === "audio";
    case "3d_motion":
      return n.is3dMotion;
    case "render":
      return n.isRender;
    case "reference":
      return n.isRefCategory;
  }
}
function ks(n) {
  return n === void 0 || !Number.isFinite(n) ? "" : n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(1)} KB` : `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
function Ss(n) {
  if (n === void 0 || !Number.isFinite(n) || n <= 0) return "";
  if (n < 60) return `${n.toFixed(1)}s`;
  const a = Math.floor(n / 60), t = Math.round(n % 60);
  return `${a}:${String(t).padStart(2, "0")}`;
}
const ws = s.memo(function({
  entry: a,
  locale: t,
  videoAttachActive: o,
  hasAddToTimeline: b,
  hasSetReference: m,
  hasRevealInFinder: l,
  onPreview: x,
  onAddToTimeline: I,
  onSetAsReferenceAsset: N,
  onRevealInFinder: _,
  registerVideoViewportNode: z,
  onVideoLoadSettled: u,
  onVideoLoadErrored: U
}) {
  const { item: y, safeUrl: O, isRef: D, sourceLabel: P, metaText: M, timelineBadgeText: k } = a, R = s.useRef(null), K = s.useRef(o);
  s.useEffect(() => {
    const w = K.current;
    K.current = o, w && !o && R.current && (R.current.removeAttribute("src"), typeof R.current.load == "function" && R.current.load());
  }, [o]);
  const i = s.useCallback(
    (w) => {
      y.mediaKind === "video" && O && z(y.id, w);
    },
    [y.id, y.mediaKind, O, z]
  ), V = y.mediaKind === "video" && O && o ? O : void 0;
  return /* @__PURE__ */ e.jsxs(
    "article",
    {
      className: "ovs-reslib-card",
      "data-testid": "resource-library-card",
      "data-resource-id": y.id,
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            ref: i,
            className: "ovs-reslib-preview",
            "data-testid": "resource-card-preview",
            role: "button",
            tabIndex: 0,
            onClick: () => x(y),
            onKeyDown: (w) => {
              (w.key === "Enter" || w.key === " ") && (w.preventDefault(), x(y));
            },
            children: [
              y.mediaKind === "video" && O ? /* @__PURE__ */ e.jsx(
                "video",
                {
                  ref: R,
                  className: "ovs-reslib-thumb-media",
                  src: V,
                  muted: !0,
                  playsInline: !0,
                  preload: V ? "metadata" : "none",
                  onLoadedMetadata: () => u(y.id),
                  onLoadedData: () => u(y.id),
                  onError: () => U(y.id),
                  onMouseEnter: (w) => {
                    w.currentTarget.getAttribute("src") && w.currentTarget.play().catch(() => {
                    });
                  },
                  onMouseLeave: (w) => {
                    w.currentTarget.pause();
                  }
                }
              ) : y.mediaKind === "image" && O ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-reslib-thumb-media",
                  src: O,
                  alt: y.name,
                  loading: "lazy",
                  decoding: "async"
                }
              ) : y.mediaKind === "audio" && O ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-reslib-audio-preview",
                  onClick: (w) => w.stopPropagation(),
                  children: [
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-audio-icon", "aria-hidden": "true", children: "♪" }),
                    /* @__PURE__ */ e.jsx(
                      "audio",
                      {
                        className: "ovs-reslib-audio-player",
                        controls: !0,
                        preload: "none",
                        src: O
                      }
                    )
                  ]
                }
              ) : y.brandHexColors?.length ? /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-palette-swatches", children: y.brandHexColors.slice(0, 5).map((w) => /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "ovs-reslib-swatch",
                  style: { backgroundColor: w },
                  title: w
                },
                w
              )) }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: y.mediaKind === "3d" ? "3D" : y.mediaKind.toUpperCase() }) }),
              y.isRenderOutput && /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-corner-pill", children: t === "zh-CN" ? "成片" : "Render" })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-card-body", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-title", title: y.name, children: y.name }),
          M.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-meta", children: M }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-badges", children: [
            /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "ovs-reslib-badge ovs-reslib-badge-source",
                "data-testid": "resource-source-badge",
                children: P
              }
            ),
            D && /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "ovs-reslib-badge ovs-reslib-badge-ref",
                "data-testid": "resource-ref-badge",
                children: t === "zh-CN" ? "参考资产" : "Reference"
              }
            ),
            k.length > 0 && /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "ovs-reslib-badge ovs-reslib-badge-timeline",
                "data-testid": "resource-timeline-badge",
                children: k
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
                disabled: !b || y.mediaKind !== "video" && y.mediaKind !== "image" && y.mediaKind !== "audio",
                onClick: (w) => I(y, w),
                children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "resource-action-set-reference",
                disabled: !m,
                onClick: (w) => N(y, w),
                children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "resource-action-reveal",
                disabled: !l || !y.canReveal || !y.filePath,
                onClick: (w) => _(y, w),
                children: t === "zh-CN" ? "在 Finder 中显示" : "Reveal in Finder"
              }
            )
          ] })
        ] })
      ]
    }
  );
}), rn = s.memo(function({
  open: a,
  scopeKey: t,
  locale: o,
  items: b,
  loading: m = !1,
  truncated: l = !1,
  errorMessage: x = null,
  assetReferenceUris: I,
  onToggleOpen: N,
  onClose: _,
  onRefresh: z,
  onImportMedia: u,
  onAddToTimeline: U,
  onSetAsReferenceAsset: y,
  onRevealInFinder: O
}) {
  if (typeof globalThis < "u") {
    const f = globalThis;
    f.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ = (f.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ ?? 0) + 1;
  }
  const [D, P] = s.useState(!1), [M, k] = s.useState("all"), [R, K] = s.useState(""), [i, V] = s.useState("latest"), w = `${t ?? ""}::${M}::${R}::${i}`, E = s.useRef(w);
  E.current = w;
  const H = s.useRef(t);
  H.current = t;
  const [A, g] = s.useState(() => ({
    key: w,
    count: Je
  })), F = A.key === w ? A.count : Je, [B, se] = s.useState(
    null
  ), [ne, q] = s.useState(null), [ie, pe] = s.useState(
    () => typeof IntersectionObserver > "u"
  ), [X, re] = s.useState(() => ({
    scopeKey: t,
    ids: rt
  })), oe = X.scopeKey === t ? X.ids : rt, fe = s.useRef(null), ke = s.useRef(null), Se = s.useRef(null), he = s.useRef(null), de = s.useRef(null), T = s.useRef(a);
  T.current = a;
  const Q = s.useRef(null), Re = s.useRef(null), ve = s.useRef(/* @__PURE__ */ new Map()), be = s.useRef(/* @__PURE__ */ new Map()), we = s.useRef(/* @__PURE__ */ new Set()), j = s.useRef([]), J = s.useRef(/* @__PURE__ */ new Set()), le = s.useRef(/* @__PURE__ */ new Set()), Ne = s.useRef(o);
  Ne.current = o;
  const Me = s.useRef(U);
  Me.current = U;
  const Oe = s.useRef(y);
  Oe.current = y;
  const Ie = s.useRef(O);
  Ie.current = O, s.useEffect(() => {
    if (!a) {
      se(null), g({
        key: E.current,
        count: Je
      });
      return;
    }
    if (B) {
      const f = b.find((L) => L.id === B.id);
      f ? f !== B && se(f) : se(null);
    }
  }, [a, b, B]), s.useEffect(() => {
    if (!ne) return;
    const f = setTimeout(() => q(null), 2600);
    return () => clearTimeout(f);
  }, [ne]), s.useEffect(() => {
    if (!a || D || B || typeof document > "u")
      return;
    const f = (L) => {
      const S = L.target;
      S && (fe.current?.contains(S) || ke.current?.contains(S) || Se.current?.contains(S) || _());
    };
    return document.addEventListener("pointerdown", f, !0), document.addEventListener("mousedown", f, !0), () => {
      document.removeEventListener("pointerdown", f, !0), document.removeEventListener("mousedown", f, !0);
    };
  }, [a, D, B, _]), s.useEffect(() => {
    if (!a || typeof window > "u") return;
    const f = (L) => {
      L.key === "Escape" && (L.preventDefault(), L.stopPropagation(), B ? se(null) : _());
    };
    return window.addEventListener("keydown", f, !0), () => window.removeEventListener("keydown", f, !0);
  }, [a, B, _]);
  const Ee = s.useMemo(
    () => new Intl.Collator(o, { numeric: !0, sensitivity: "base" }),
    [o]
  ), xe = s.useMemo(() => {
    const f = new Array(b.length);
    for (let L = 0; L < b.length; L += 1) {
      const S = b[L], te = Ot(S.playbackUrl) ? S.playbackUrl : null, ue = !!(I?.has(S.uri) || I?.has(S.filePath)), Le = S.isReferenceAsset || ue, Be = Le || S.category === "reference", Ge = S.category === "3d_motion" || S.mediaKind === "3d" || S.mediaKind === "motion" || S.sourceTag === "blender" || S.sourceTag === "hyperframes", qe = S.isRenderOutput || S.category === "render", He = Pt(S.sourceTag, o), Fe = [
        Ss(S.durationSec),
        S.width && S.height ? `${S.width}×${S.height}` : "",
        ks(S.sizeBytes)
      ].filter(Boolean).join(" · "), Ye = S.usedInTimelineNames.length > 0 ? S.usedInTimelineNames.join(" · ") : "", Xe = [
        S.name,
        S.uri,
        S.filePath,
        He,
        S.assetReferenceKind ?? "",
        ...S.usedInTimelineNames
      ].join(" ").toLowerCase();
      f[L] = {
        item: S,
        safeUrl: te,
        isRef: Le,
        isRefCategory: Be,
        is3dMotion: Ge,
        isRender: qe,
        sourceLabel: He,
        metaText: Fe,
        timelineBadgeText: Ye,
        searchHaystack: Xe
      };
    }
    return f.sort((L, S) => {
      if (i === "name")
        return Ee.compare(L.item.name, S.item.name);
      if (i === "type") {
        const te = Ee.compare(L.item.mediaKind, S.item.mediaKind);
        return te !== 0 ? te : Ee.compare(L.item.name, S.item.name);
      }
      return S.item.modifiedAtMs !== L.item.modifiedAtMs ? S.item.modifiedAtMs - L.item.modifiedAtMs : Ee.compare(L.item.name, S.item.name);
    }), f;
  }, [b, i, Ee, o, I]), G = s.useMemo(
    () => R.trim().toLowerCase(),
    [R]
  ), ee = s.useMemo(() => {
    if (M === "all" && !G)
      return xe;
    const f = [];
    for (let L = 0; L < xe.length; L += 1) {
      const S = xe[L];
      Cs(S, M) && (G && !S.searchHaystack.includes(G) || f.push(S));
    }
    return f;
  }, [xe, M, G]), Ce = s.useRef(ee.length);
  Ce.current = ee.length;
  const Ae = s.useMemo(
    () => ee.length <= F ? ee : ee.slice(0, F),
    [ee, F]
  );
  s.useEffect(() => {
    g(
      (f) => f.key === w && f.count === Je ? f : { key: w, count: Je }
    ), he.current && (he.current.scrollTop = 0);
  }, [w]);
  const c = s.useCallback(() => {
    const f = Ce.current, L = E.current;
    g((S) => {
      const te = S.key === L ? S.count : Je;
      return te >= f ? S.key === L ? S : { key: L, count: Je } : {
        key: L,
        count: Math.min(te + vs, f)
      };
    });
  }, []);
  s.useEffect(() => {
    if (!a) return;
    const f = he.current;
    if (!f) return;
    const L = () => {
      f.scrollHeight > 0 && f.scrollHeight - f.scrollTop - f.clientHeight <= fs && c();
    };
    return f.addEventListener("scroll", L, { passive: !0 }), () => {
      f.removeEventListener("scroll", L);
    };
  }, [a, c]), s.useEffect(() => {
    if (!a || F >= ee.length || typeof IntersectionObserver > "u") return;
    const f = he.current, L = de.current;
    if (!f || !L) return;
    const S = new IntersectionObserver(
      (te) => {
        for (const ue of te)
          if (ue.isIntersecting) {
            c();
            break;
          }
      },
      { root: f, rootMargin: "0px 0px 480px 0px" }
    );
    return S.observe(L), () => S.disconnect();
  }, [a, F, ee.length, c]), s.useEffect(() => {
    if (!a) {
      pe(typeof IntersectionObserver > "u");
      return;
    }
    const f = typeof IntersectionObserver > "u" || (he.current?.clientHeight ?? 0) === 0 && ee.length <= 12;
    pe(f);
  }, [a, ee.length]);
  const p = s.useCallback(() => {
    const f = H.current, L = /* @__PURE__ */ new Set();
    for (const S of le.current) L.add(S);
    for (const S of J.current) L.add(S);
    re((S) => {
      if (S.scopeKey === f && S.ids.size === L.size) {
        let te = !0;
        for (const ue of L)
          if (!S.ids.has(ue)) {
            te = !1;
            break;
          }
        if (te) return S;
      }
      return { scopeKey: f, ids: L };
    });
  }, []), W = s.useRef(t);
  s.useEffect(() => {
    W.current !== t && (W.current = t, se(null), we.current.clear(), j.current.length = 0, J.current.clear(), le.current.clear(), re(
      (f) => f.scopeKey === t && f.ids.size === 0 ? f : { scopeKey: t, ids: rt }
    ));
  }, [t]);
  const ce = s.useCallback(() => {
    const f = J.current, L = le.current, S = j.current;
    let te = !1;
    for (; f.size < ys && S.length > 0; ) {
      const ue = S.shift();
      !we.current.has(ue) || f.has(ue) || L.has(ue) || !be.current.has(ue) || (f.add(ue), te = !0);
    }
    te && p();
  }, [p]);
  s.useEffect(() => {
    if (!a || ie || typeof IntersectionObserver > "u")
      return;
    const f = he.current;
    if (!f) return;
    const L = new IntersectionObserver(
      (te) => {
        for (const ue of te) {
          const Le = ve.current.get(ue.target);
          if (Le)
            if (ue.isIntersecting)
              we.current.add(Le), !le.current.has(Le) && !J.current.has(Le) && !j.current.includes(Le) && j.current.push(Le);
            else {
              we.current.delete(Le);
              const Be = j.current, Ge = Be.indexOf(Le);
              Ge !== -1 && Be.splice(Ge, 1);
            }
        }
        ce();
      },
      { root: f, rootMargin: "160px 0px" }
    ), S = new IntersectionObserver(
      (te) => {
        let ue = !1;
        for (const Le of te) {
          const Be = ve.current.get(Le.target);
          if (Be && !Le.isIntersecting) {
            we.current.delete(Be);
            const Ge = j.current, qe = Ge.indexOf(Be);
            qe !== -1 && Ge.splice(qe, 1), J.current.delete(Be) && (ue = !0), le.current.delete(Be) && (ue = !0);
          }
        }
        ue && p(), ce();
      },
      { root: f, rootMargin: "600px 0px" }
    );
    Q.current = L, Re.current = S;
    for (const te of be.current.values())
      L.observe(te), S.observe(te);
    return () => {
      L.disconnect(), S.disconnect(), Q.current = null, Re.current = null, we.current.clear(), j.current.length = 0, J.current.clear(), le.current.clear();
      const te = H.current;
      re(
        (ue) => ue.scopeKey === te && ue.ids.size === 0 ? ue : { scopeKey: te, ids: rt }
      );
    };
  }, [a, ie, t, ce, p]);
  const Te = s.useCallback(
    (f, L) => {
      const S = be.current.get(f);
      if (L) {
        if (S === L) return;
        S && (Q.current?.unobserve(S), Re.current?.unobserve(S), ve.current.delete(S)), be.current.set(f, L), ve.current.set(L, f), Q.current?.observe(L), Re.current?.observe(L);
        return;
      }
      S && (Q.current?.unobserve(S), Re.current?.unobserve(S), ve.current.delete(S), be.current.delete(f)), we.current.delete(f);
      const te = j.current, ue = te.indexOf(f);
      ue !== -1 && te.splice(ue, 1);
      const Le = J.current.delete(f), Be = le.current.delete(f);
      (Le || Be) && T.current && (p(), ce());
    },
    [ce, p]
  ), $e = s.useCallback(
    (f) => {
      J.current.delete(f) && (be.current.has(f) && le.current.add(f), ce());
    },
    [ce]
  ), Ze = s.useCallback(
    (f) => {
      const L = J.current.delete(f), S = le.current.delete(f);
      (L || S) && (p(), ce());
    },
    [ce, p]
  ), je = s.useCallback((f) => {
    se(f);
  }, []), _e = s.useCallback(
    async (f, L) => {
      L?.stopPropagation();
      const S = Me.current;
      if (!S) return;
      const te = await S(f), ue = Ne.current;
      q(
        te ? ue === "zh-CN" ? `已将「${f.name}」添加到时间轴` : `Added "${f.name}" to timeline` : ue === "zh-CN" ? `无法添加到时间轴：${f.name}` : `Could not add "${f.name}"`
      );
    },
    []
  ), Pe = s.useCallback(
    async (f, L) => {
      L?.stopPropagation();
      const S = Oe.current;
      if (!S) return;
      const te = await S(f), ue = Ne.current;
      q(
        te ? ue === "zh-CN" ? `已设为参考资产：${f.name}` : `Saved "${f.name}" as reference asset` : ue === "zh-CN" ? `设置参考资产失败：${f.name}` : `Failed to set reference "${f.name}"`
      );
    },
    []
  ), ze = s.useCallback(
    async (f, L) => {
      L?.stopPropagation();
      const S = Ie.current;
      !S || !f.canReveal || !f.filePath || await S(f);
    },
    []
  ), C = B && Ot(B.playbackUrl) ? B.playbackUrl : null, ge = !!U, Ve = !!y, Ke = !!O;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        ref: ke,
        type: "button",
        className: `ovs-reslib-floating-toggle ${a ? "ovs-reslib-floating-toggle-open" : ""}`,
        "data-testid": "resource-library-toggle",
        "aria-expanded": a,
        "aria-label": o === "zh-CN" ? "项目资源库 (Cmd+Shift+L)" : "Resource Library (Cmd+Shift+L)",
        title: o === "zh-CN" ? "项目资源库 (Cmd+Shift+L)" : "Resource Library (Cmd+Shift+L)",
        onClick: N,
        children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-toggle-label", children: o === "zh-CN" ? "资源库" : "Resources" }),
          /* @__PURE__ */ e.jsx(
            "span",
            {
              className: "ovs-reslib-count-badge",
              "data-testid": "resource-library-count",
              children: b.length
            }
          )
        ]
      }
    ),
    a && /* @__PURE__ */ e.jsxs(
      "aside",
      {
        ref: fe,
        className: "ovs-reslib-drawer",
        "data-testid": "resource-library-drawer",
        "data-overlay-open": "true",
        "data-pinned": String(D),
        role: "dialog",
        "aria-label": o === "zh-CN" ? "项目资源库" : "Project Resource Library",
        children: [
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-header", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-title-group", children: [
              /* @__PURE__ */ e.jsx("h2", { className: "ovs-reslib-title", children: o === "zh-CN" ? "项目资源库" : "Resource Library" }),
              /* @__PURE__ */ e.jsxs("span", { className: "ovs-reslib-header-count", children: [
                ee.length,
                "/",
                b.length,
                l ? "+" : ""
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-header-actions", children: [
              u && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact ovs-reslib-header-btn",
                  "data-testid": "resource-library-import",
                  onClick: u,
                  children: o === "zh-CN" ? "导入本地素材" : "Import Media"
                }
              ),
              z && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact ovs-reslib-header-btn",
                  "data-testid": "resource-library-refresh",
                  disabled: m,
                  onClick: z,
                  children: m ? o === "zh-CN" ? "刷新中…" : "Refreshing…" : o === "zh-CN" ? "刷新" : "Refresh"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ovs-reslib-pin-btn ${D ? "ovs-reslib-pin-active" : ""}`,
                  "data-testid": "resource-library-pin",
                  "aria-pressed": D,
                  title: D ? o === "zh-CN" ? "已固定（点击外部不关闭）" : "Pinned (stays open on outside click)" : o === "zh-CN" ? "固定面板" : "Pin drawer",
                  onClick: () => P((f) => !f),
                  children: D ? o === "zh-CN" ? "已固定" : "Pinned" : o === "zh-CN" ? "固定" : "Pin"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "resource-library-close",
                  "aria-label": o === "zh-CN" ? "关闭资源库" : "Close Resource Library",
                  onClick: _,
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
                placeholder: o === "zh-CN" ? "搜索名称、来源或时间轴…" : "Search name, source, timeline…",
                value: R,
                onChange: (f) => {
                  const L = f.target.value;
                  K(L), g({
                    key: `${t ?? ""}::${M}::${L}::${i}`,
                    count: Je
                  });
                }
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "select",
              {
                className: "ovs-reslib-sort-select",
                "data-testid": "resource-library-sort",
                "aria-label": o === "zh-CN" ? "排序方式" : "Sort resources",
                value: i,
                onChange: (f) => {
                  const L = f.target.value;
                  V(L), g({
                    key: `${t ?? ""}::${M}::${R}::${L}`,
                    count: Je
                  });
                },
                children: [
                  /* @__PURE__ */ e.jsx("option", { value: "latest", children: o === "zh-CN" ? "最新生成" : "Latest" }),
                  /* @__PURE__ */ e.jsx("option", { value: "name", children: o === "zh-CN" ? "名称" : "Name" }),
                  /* @__PURE__ */ e.jsx("option", { value: "type", children: o === "zh-CN" ? "类型" : "Type" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-reslib-categories",
              role: "tablist",
              "aria-label": o === "zh-CN" ? "资源分类" : "Resource categories",
              children: Ns.map((f) => {
                const L = M === f.id;
                return /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": L,
                    className: `ovs-reslib-cat-pill ${L ? "ovs-reslib-cat-pill-active" : ""}`,
                    "data-testid": `resource-category-${f.id}`,
                    onClick: () => {
                      k(f.id), g({
                        key: `${t ?? ""}::${f.id}::${R}::${i}`,
                        count: Je
                      });
                    },
                    children: o === "zh-CN" ? f.labelZh : f.labelEn
                  },
                  f.id
                );
              })
            }
          ),
          (ne || x) && /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-reslib-banner ${x ? "ovs-reslib-banner-error" : ""}`,
              "data-testid": "resource-library-status",
              children: x ?? ne
            }
          ),
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: he,
              className: "ovs-reslib-grid",
              "data-testid": "resource-library-grid",
              children: ee.length === 0 ? /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-reslib-empty",
                  "data-testid": "resource-library-empty",
                  children: m ? o === "zh-CN" ? "正在扫描项目资源…" : "Indexing project resources…" : o === "zh-CN" ? "暂无匹配素材，可点击「导入本地素材」或通过 AI 生成。" : "No matching resources found."
                }
              ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                Ae.map((f) => /* @__PURE__ */ e.jsx(
                  ws,
                  {
                    entry: f,
                    locale: o,
                    videoAttachActive: ie || oe.has(f.item.id),
                    hasAddToTimeline: ge,
                    hasSetReference: Ve,
                    hasRevealInFinder: Ke,
                    onPreview: je,
                    onAddToTimeline: _e,
                    onSetAsReferenceAsset: Pe,
                    onRevealInFinder: ze,
                    registerVideoViewportNode: Te,
                    onVideoLoadSettled: $e,
                    onVideoLoadErrored: Ze
                  },
                  f.item.id
                )),
                F < ee.length && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    ref: de,
                    className: "ovs-reslib-sentinel",
                    "aria-hidden": "true",
                    style: { gridColumn: "1 / -1", height: 1, pointerEvents: "none" }
                  }
                )
              ] })
            }
          )
        ]
      }
    ),
    a && B && /* @__PURE__ */ e.jsx(
      "div",
      {
        ref: Se,
        className: "ovs-reslib-lightbox-backdrop",
        "data-testid": "resource-library-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": B.name,
        onClick: () => se(null),
        children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-reslib-lightbox-card",
            onClick: (f) => f.stopPropagation(),
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-head", children: [
                /* @__PURE__ */ e.jsxs("div", { children: [
                  /* @__PURE__ */ e.jsx("h3", { className: "ovs-reslib-lightbox-title", children: B.name }),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-sub", children: [
                    Pt(B.sourceTag, o),
                    B.usedInTimelineNames.length > 0 ? ` · ${B.usedInTimelineNames.join(" · ")}` : ""
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-close",
                    "aria-label": o === "zh-CN" ? "关闭预览" : "Close Lightbox",
                    onClick: () => se(null),
                    children: "✕"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-lightbox-stage", children: B.mediaKind === "video" && C ? /* @__PURE__ */ e.jsx(
                "video",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: C,
                  controls: !0,
                  autoPlay: !0,
                  muted: !0
                }
              ) : B.mediaKind === "image" && C ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: C,
                  alt: B.name
                }
              ) : B.mediaKind === "audio" && C ? /* @__PURE__ */ e.jsx(
                "audio",
                {
                  className: "ovs-reslib-lightbox-audio",
                  src: C,
                  controls: !0,
                  autoPlay: !0
                }
              ) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: B.uri }) }) }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-foot", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "resource-lightbox-add-timeline",
                    disabled: !U || B.mediaKind !== "video" && B.mediaKind !== "image" && B.mediaKind !== "audio",
                    onClick: () => void _e(B),
                    children: o === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-set-reference",
                    disabled: !y,
                    onClick: () => void Pe(B),
                    children: o === "zh-CN" ? "设为参考资产" : "Set as Reference"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-reveal",
                    disabled: !O || !B.canReveal || !B.filePath,
                    onClick: () => void ze(B),
                    children: o === "zh-CN" ? "在 Finder 中显示" : "Reveal in Finder"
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
  Fs as A,
  Js as B,
  Bs as C,
  Os as D,
  Xs as E,
  qs as G,
  Ls as I,
  Hs as M,
  Gs as O,
  on as P,
  rn as R,
  Ys as S,
  nn as T,
  en as V,
  Et as W,
  Vs as a,
  Zs as b,
  Us as c,
  Ps as d,
  $s as e,
  Ts as f,
  Ds as g,
  Ks as h,
  Qs as i,
  tn as j,
  an as k,
  sn as l,
  Ws as m,
  Ms as n,
  zs as s
};
