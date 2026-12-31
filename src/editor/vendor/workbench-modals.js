/* Bundled offline from IcestoneTech/video-studio-core@ab7c70970dbef4d90a68ebcf34ae83ac0dc6039b (@ovs/workbench-ui) */
import { AestheticEvaluationReportSchema as Gt, ag as Wt, SIM_RETRIEVAL_TOP_K as qt, ah as Yt, ai as Xt, aj as Qt, a0 as vt, ak as ot, a8 as Dt, MATH_EXPLAINER_TEMPLATES as ft, al as Jt, w as ea, getMathExplainerTemplate as yt, am as ta, an as aa, getProjectTimelines as sa, getActiveTimelineId as na, x as ia, z as rt, ao as oa, ap as gt, aq as ra, ar as lt, as as Ft, at as la, au as da, av as ca, ae as ua, af as ma, a4 as pa, aw as ha, ax as ba, ay as xa, az as ga, aA as tt, containsPlaintextApiCredential as at, DEFAULT_BUILTIN_OVS_SKILLS as jt, hasRedLinesHeading as st, hasUnclosedCodeFence as Nt, Z as va } from "./core-schema.js";
import { g as fa, G as dt, u as ya, c as ja, f as Na, b as Ca, a as ka, S as Sa, N as wa } from "./workbench-components.js";
import { r as s, j as e } from "./react-vendor.js";
import { o as Bt, s as Be, a as Ct, d as Ia, n as _a } from "./zod-vendor.js";
import { o as ct, M as kt, P as St, j as wt, l as Ea, n as Ra } from "./ovs-engines.js";
const It = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], Aa = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, za = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function Ma(n) {
  return Wt(n) || Aa.test(n);
}
const Ta = Bt({
  timecode: Be().trim().min(1).max(40).optional(),
  label: Be().trim().min(1).max(240)
}).strict(), $a = Bt({
  title: Be().trim().min(1).max(160),
  lutLabel: Be().trim().min(1).max(120).optional(),
  lutId: Be().trim().min(1).max(80).optional(),
  bpm: _a().finite().positive().max(300).optional(),
  pacing: Be().trim().min(1).max(120).optional(),
  budgetLabel: Be().trim().min(1).max(80).optional(),
  hook0to3s: Be().trim().min(1).max(400),
  midBeats: Ct(Ia([Be().trim().min(1).max(240), Ta])).max(12).optional(),
  ctaEndcard: Be().trim().min(1).max(240).optional(),
  activeSimPreferences: Ct(Be().trim().min(1).max(160)).max(5).optional(),
  scopeTag: Be().trim().min(1).max(80).optional()
}).strict();
function La(n) {
  let a;
  try {
    a = JSON.parse(n);
  } catch {
    return null;
  }
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const t = a, l = t.budgetLabel ?? (typeof t.budgetUsd == "number" && Number.isFinite(t.budgetUsd) ? `$${t.budgetUsd.toFixed(2)}` : typeof t.budget == "number" && Number.isFinite(t.budget) ? `$${t.budget.toFixed(2)}` : t.budget), x = {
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
  }, m = $a.safeParse(x);
  return m.success ? m.data : null;
}
function Oa(n) {
  if (typeof n != "string") return;
  const a = n.trim();
  return za.test(a) ? a : void 0;
}
function ut(n, a) {
  if (typeof n != "string") return;
  const t = n.trim();
  return t.length > 0 && t.length <= a ? t : void 0;
}
function Pa(n) {
  let a;
  try {
    a = JSON.parse(n);
  } catch {
    return null;
  }
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const t = a, l = ut(
    t.contactSheetPngPath,
    4096
  ), x = Oa(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), m = ut(t.videoPath, 4096), r = ut(t.scopeTag, 80);
  let v = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    v = t.report;
  else {
    const {
      contactSheetPngPath: C,
      contactSheetPreviewDataUrl: R,
      previewDataUrl: A,
      videoPath: u,
      scopeTag: F,
      ...N
    } = t;
    v = N;
  }
  const _ = Gt.safeParse(v);
  return _.success ? {
    report: _.data,
    ...l ? { contactSheetPngPath: l } : {},
    ...x ? { contactSheetPreviewDataUrl: x } : {},
    ...m ? { videoPath: m } : {},
    ...r ? { scopeTag: r } : {}
  } : null;
}
const Da = /^\s*```ovs-treatment\s*$/, Fa = /^\s*```ovs-aesthetic-report\s*$/, Ba = /^\s*```\s*$/;
function Rs(n) {
  const a = n.split(/\r\n?|\n/), t = [];
  let l = [];
  const x = () => {
    const r = l.join(`
`);
    l = [], r.trim().length > 0 && t.push({ kind: "markdown", text: r });
  };
  let m = 0;
  for (; m < a.length; ) {
    const r = a[m], v = Da.test(r), _ = !v && Fa.test(r);
    if (!v && !_) {
      l.push(r), m += 1;
      continue;
    }
    const C = m, R = [];
    m += 1;
    let A = !1;
    for (; m < a.length; ) {
      if (Ba.test(a[m])) {
        A = !0, m += 1;
        break;
      }
      R.push(a[m]), m += 1;
    }
    if (!A) {
      l.push(...a.slice(C, m));
      continue;
    }
    const u = R.join(`
`);
    if (v) {
      const F = La(u);
      if (F) {
        x(), t.push({
          kind: "treatment",
          rawBlock: u,
          data: F
        });
        continue;
      }
    } else {
      const F = Pa(u);
      if (F) {
        x(), t.push({
          kind: "aesthetic-report",
          rawBlock: u,
          data: F
        });
        continue;
      }
    }
    l.push(...a.slice(C, m));
  }
  return x(), t;
}
function As(n) {
  const a = n.filter((l) => l.status === "ADOPTED").slice(0, qt);
  return a.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${a.map(
    (l) => `- [${l.scopeTag}] ${l.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function zs(n) {
  return Yt(n);
}
function Ms(n, a) {
  return Xt(n, a);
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
]), Ts = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), $s = Object.freeze([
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
function Ls(n, a = 120, t = 48e3) {
  const l = Math.max(1, Math.min(30, n)), x = Math.max(60, Math.min(200, a)), m = Math.round(l * t), r = new Float32Array(m), v = Math.round(60 / x * t), _ = Math.round(0.025 * t);
  for (let C = 0; C < m; C += v) {
    const R = Math.min(m, C + _);
    for (let A = C; A < R; A += 1) {
      const u = 1 - (A - C) / _, F = (A - C) / t;
      r[A] = 0.85 * u * Math.sin(2 * Math.PI * 120 * F);
    }
  }
  return r;
}
function Ua(n) {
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
function Os({
  open: n,
  locale: a,
  boundProjectPath: t,
  projects: l,
  loading: x,
  statusMessage: m,
  onClose: r,
  onOpenNativeDialog: v,
  onNewProject: _,
  onSaveProject: C,
  onOpenKnownProject: R
}) {
  const A = s.useRef(null);
  return s.useEffect(() => {
    if (!n || typeof window > "u" || typeof document > "u") return;
    const u = (N) => {
      N.key === "Escape" && (N.preventDefault(), N.stopPropagation(), r());
    }, F = (N) => {
      const L = N.target;
      L && (A.current?.contains(L) || L instanceof Element && L.closest('[data-testid="topbar-open-project-menu-btn"]') || r());
    };
    return window.addEventListener("keydown", u), document.addEventListener("mousedown", F), () => {
      window.removeEventListener("keydown", u), document.removeEventListener("mousedown", F);
    };
  }, [n, r]), n ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: A,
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
          v && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "project-menu-open-btn",
              onClick: () => {
                r(), v();
              },
              children: a === "zh-CN" ? "从本地打开已有工程… (Cmd+O)" : "Open Project… (Cmd+O)"
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-sub-actions", children: [
            _ && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-new-btn",
                onClick: () => {
                  r(), _();
                },
                children: a === "zh-CN" ? "新建空白工程" : "New Project"
              }
            ),
            C && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-save-btn",
                onClick: () => {
                  C();
                },
                children: a === "zh-CN" ? "保存工程" : "Save"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-section", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-heading", children: [
            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "已有本地项目" : "Local Projects" }),
            x && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "扫描中…" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-project-local-list", "data-testid": "project-menu-local-list", children: l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text aio-project-empty", children: x ? "正在读取本地项目…" : "暂无本地项目" }) : l.map((u) => {
            const F = !!(t && u.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${F ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: u.filePath,
                onClick: () => {
                  r(), R?.(u.filePath);
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-project-local-name", children: u.name }),
                    F && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-meta", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      u.timelineCount,
                      " 条时间轴"
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { children: Ua(u.updatedAtIso) })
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
function Ps({
  open: n,
  report: a,
  defaultScopeTag: t = "current-style",
  onClose: l,
  onSubmitTasteCorrection: x
}) {
  const [m, r] = s.useState(""), [v, _] = s.useState(
    "current_style"
  ), [C, R] = s.useState(!1), [A, u] = s.useState(null), [F, N] = s.useState(null);
  if (!n) return null;
  const L = v === "global" ? "global" : t.trim() || "current-style", V = (O) => {
    const w = !!A;
    u(null), N(null), r((z) => {
      const H = z.trim();
      if (w || !H || It.includes(H))
        return O;
      const i = `${H}；${O}`;
      return i.length <= 140 ? i : O;
    });
  }, $ = async (O) => {
    O.preventDefault(), u(null), N(null);
    const w = m.trim();
    if (!w) {
      u("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (w.length > 140) {
      u("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (Ma(w)) {
      u("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    R(!0);
    try {
      const z = await x({
        directive: w,
        scopeMode: v,
        scopeTag: L,
        report: a
      });
      if (z && !z.ok) {
        u("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      N("已沉淀到团队品味经验并派发局部返修"), r("");
    } catch (z) {
      u(
        z instanceof Error ? z.message : "提交品味纠偏失败，请检查输入。"
      );
    } finally {
      R(!1);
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: It.map((O) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${m.trim() === O ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${O}`,
            onClick: () => V(O),
            children: O
          },
          O
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (O) => void $(O), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: m,
              disabled: C,
              onChange: (O) => {
                r(O.target.value), A && u(null), F && N(null);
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
                  checked: v === "current_style",
                  onChange: () => _("current_style")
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
                  checked: v === "global",
                  onChange: () => _("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          A && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: A }),
          F && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: F }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-submit-row", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "taste-correction-submit",
              disabled: C,
              children: C ? "正在沉淀并派发…" : "沉淀经验并立即返修"
            }
          ) })
        ] })
      ]
    }
  );
}
const Va = [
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
], Za = [
  "fal",
  "runway",
  "flux",
  "kling",
  "veo",
  "comfyui"
];
function Ha(n) {
  for (const a of Za) {
    const t = n.find((l) => l.providerId === a);
    if (t?.lastBalance && (t.lastBalance.status === "available" || t.lastBalance.status === "permission_required"))
      return t;
  }
  return null;
}
function Ka(n, a) {
  if (a.status === "available" && a.unit === "usd" && a.amount !== void 0) {
    const t = a.amount < 0 ? "-" : "";
    return `${n} 账户余额：${t}$${Math.abs(a.amount).toFixed(2)}`;
  }
  return `${n} 账户余额：${a.formattedLabel}`;
}
function Ds({
  open: n,
  locale: a,
  permissionMode: t,
  budgetGuard: l,
  projectSpentUsd: x,
  costLedger: m,
  vaultRecords: r = [],
  onRefreshProviderBalance: v,
  onChangePermissionMode: _,
  onUpdateBudgetCap: C,
  onOpenModelSettings: R
}) {
  const [A, u] = s.useState(
    () => l.projectCostCapUsd.toFixed(2)
  ), [F, N] = s.useState(
    () => l.runCostCapUsd.toFixed(2)
  ), [L, V] = s.useState(null), [$, O] = s.useState(!1), w = s.useRef(!1), z = s.useRef(0), H = s.useRef(!0);
  if (s.useEffect(() => (H.current = !0, () => {
    H.current = !1, w.current = !1, z.current += 1;
  }), []), s.useEffect(() => {
    u(l.projectCostCapUsd.toFixed(2)), N(l.runCostCapUsd.toFixed(2)), V(null), n || (w.current = !1, z.current += 1, O(!1));
  }, [n, l.projectCostCapUsd, l.runCostCapUsd]), !n) return null;
  const i = Qt(l), D = Math.max(0.01, l.projectCostCapUsd), I = i ? 0 : Math.min(100, Math.round(x / D * 100)), j = `$${x.toFixed(2)}/$${Number.isInteger(l.projectCostCapUsd) ? l.projectCostCapUsd.toFixed(0) : l.projectCostCapUsd.toFixed(2)}`, U = () => {
    if (!C) return;
    const f = A.trim(), B = F.trim(), ee = f === "" ? Number.NaN : Number(f), ue = B === "" ? Number.NaN : Number(B);
    if (!Number.isFinite(ee) || !Number.isFinite(ue) || ee < 0 || ee > 1e5 || ue < 0 || ue > 100) {
      V(
        a === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let oe = ot(ue, "runCostCapUsd"), J = ot(ee, "projectCostCapUsd");
    const ie = l.projectCostCapUsd <= 0 || l.runCostCapUsd <= 0, me = J < l.projectCostCapUsd - 1e-12, W = Math.abs(oe - l.runCostCapUsd) <= 1e-12;
    ie && J > l.projectCostCapUsd + 1e-12 && J > 0 && W && oe <= 0 ? oe = ot(
      Math.min(Dt.runCostCapUsd, J),
      "runCostCapUsd"
    ) : oe > J + 1e-12 && (me && W ? oe = J : J = oe), V(null), u(J.toFixed(2)), N(oe.toFixed(2)), C(oe, J);
  }, E = Ha(r);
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
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: i ? a === "zh-CN" ? `单次上限 $0.00 · 工程 ${j}（$0 纯本地）` : `Run $0.00 · Project ${j} ($0 Local)` : `单次上限 $${l.runCostCapUsd.toFixed(2)} · 工程 ${j}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Va.map((f) => {
          const B = t === f.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": B,
              className: `aio-chip-btn ${B ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${f.mode}`,
              title: f.descZh,
              onMouseDown: (ee) => ee.preventDefault(),
              onClick: () => _?.(f.mode),
              children: a === "zh-CN" ? f.labelZh : f.labelEn
            },
            f.mode
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-progress", "aria-label": "预算进度", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-progress-bar", children: /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-guardrail-progress-fill",
              style: { width: `${I}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            I,
            "%"
          ] })
        ] }),
        E && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: E.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Ka(
                E.providerId,
                E.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: $ || !v,
                  onMouseDown: (f) => f.preventDefault(),
                  onClick: () => {
                    if (!v || w.current) return;
                    w.current = !0;
                    const f = ++z.current;
                    O(!0), (async () => {
                      try {
                        await v(E.providerId);
                      } catch {
                      } finally {
                        z.current === f && (w.current = !1, H.current && O(!1));
                      }
                    })();
                  },
                  children: $ ? "刷新中" : "刷新"
                }
              )
            ]
          }
        ),
        C && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${i ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (f) => f.preventDefault(),
                onClick: () => {
                  V(null), C(0, 0);
                },
                children: a === "zh-CN" ? "$0 纯本地" : "$0 Local"
              }
            ),
            [
              { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
              { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
              { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
            ].map((f) => /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${!i && Math.abs(l.runCostCapUsd - f.run) <= 1e-6 && Math.abs(l.projectCostCapUsd - f.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (B) => B.preventDefault(),
                onClick: () => {
                  V(null), C(f.run, f.proj);
                },
                children: f.label
              },
              f.label
            )),
            R && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (f) => f.preventDefault(),
                onClick: R,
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
                  value: A,
                  onChange: (f) => {
                    u(f.target.value), L && V(null);
                  },
                  onKeyDown: (f) => {
                    f.key === "Enter" && (f.preventDefault(), f.stopPropagation(), U());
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
                  value: F,
                  onChange: (f) => {
                    N(f.target.value), L && V(null);
                  },
                  onKeyDown: (f) => {
                    f.key === "Enter" && (f.preventDefault(), f.stopPropagation(), U());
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
                onMouseDown: (f) => f.preventDefault(),
                onClick: U,
                children: a === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          L && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: L })
        ] }),
        m.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: m.slice(-6).map((f) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            vt(f.stepId),
            " ·",
            " ",
            vt(f.providerId)
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
            "$",
            (f.actualCostUsd ?? f.estimatedCostUsd).toFixed(2)
          ] })
        ] }, f.entryId)) })
      ]
    }
  );
}
const Ga = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function Fs({
  open: n,
  locale: a,
  orcaConnected: t,
  loadingEngines: l = !1,
  loadingModels: x = !1,
  engines: m,
  models: r,
  selectedAgentId: v,
  selectedModelId: _,
  selectedEffort: C,
  hasActiveSession: R,
  onSelectEngine: A,
  onSelectModel: u,
  onSelectEffort: F
}) {
  if (!n) return null;
  const N = !t || m.length === 0, L = r.find(($) => $.modelId === _) ?? r.find(($) => $.isDefault) ?? r[0] ?? null, V = !!(L && L.effortsKnown !== !1 && L.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: N ? /* @__PURE__ */ e.jsxs(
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: m.map(($) => {
          const O = $.agentId === v;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": O,
              className: `aio-chip-btn ${O ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${$.agentId}`,
              onMouseDown: (w) => w.preventDefault(),
              onClick: () => A($.agentId),
              children: $.displayName
            },
            $.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "可用模型" : "MODELS" }),
        x ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : r.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: r.map(($) => {
          const O = $.modelId === L?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": O,
              className: `ovs-harness-menu-item ${O ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${$.modelId}`,
              onMouseDown: (w) => w.preventDefault(),
              onClick: () => u(
                $.modelId,
                $.defaultEffort ?? $.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  O ? "✓ " : "",
                  $.label
                ] }),
                $.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            $.modelId
          );
        }) }),
        V && L && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: L.efforts.map(($) => {
            const O = (C ?? L.defaultEffort) === $;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${O ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${$}`,
                onMouseDown: (w) => w.preventDefault(),
                onClick: () => F($),
                children: Ga[$]
              },
              $
            );
          }) })
        ] }),
        R && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function Bs({
  open: n,
  locale: a,
  onPickAttachment: t,
  onTriggerMention: l,
  onTriggerSlash: x,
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
            onClick: x,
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
function Us({
  open: n,
  locale: a,
  members: t,
  defaultResponderBotId: l,
  mentionOnly: x,
  onSelectResponder: m,
  onSelectMentionOnly: r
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((v) => {
          const _ = !x && v.botId === l;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": _,
              className: `ovs-harness-menu-item ${_ ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${v.botId}`,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => m(v.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  _ ? "✓ " : "",
                  v.displayName
                ] }),
                /* @__PURE__ */ e.jsx("span", { children: v.paused ? "已暂停" : v.isRemoteHost ? v.hostLabel ?? "远端" : "本机" })
              ] })
            },
            v.botId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-header-menu-divider" }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "option",
            "aria-selected": x,
            className: `ovs-harness-menu-item ${x ? "ovs-menu-item-selected" : ""}`,
            "data-testid": "replies-mention-only-btn",
            onMouseDown: (v) => v.preventDefault(),
            onClick: r,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                x ? "✓ " : "",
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
function Vs({
  open: n,
  locale: a,
  memberName: t,
  members: l = [],
  selectedMemberId: x = null,
  onSelectMember: m,
  environments: r,
  activeEnvironmentId: v,
  sessions: _,
  activeSessionId: C,
  loading: R = !1,
  onClose: A,
  onSelectEnvironment: u,
  onSelectSession: F,
  onInspectSession: N,
  onCreateNewSession: L,
  onRenameSession: V
}) {
  const [$, O] = s.useState(null), [w, z] = s.useState("");
  if (!n) return null;
  const H = l.find((i) => i.botId === x)?.displayName ?? t;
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
            H,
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
                onClick: L,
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
                onClick: A,
                children: "×"
              }
            )
          ] })
        ] }),
        l.length > 1 && m && /* @__PURE__ */ e.jsx("div", { className: "ovs-session-member-tabs", "data-testid": "session-member-tabs", children: l.map((i) => {
          const D = i.botId === x;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${D ? "aio-btn-active" : ""}`,
              "data-testid": `session-member-tab-${i.botId}`,
              onMouseDown: (I) => I.preventDefault(),
              onClick: () => {
                O(null), m(i.botId);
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
              className: `aio-chip-btn ${i.id === v ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${i.id}`,
              disabled: !i.reachable,
              onMouseDown: (D) => D.preventDefault(),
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
        R ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : _.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: _.map((i) => {
          const D = i.sessionId === C, I = i.isGroupReadonlyProxy || i.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${D ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${i.sessionId}`,
              children: $ === i.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${i.sessionId}`,
                    value: w,
                    onChange: (j) => z(j.target.value),
                    onKeyDown: (j) => {
                      if (j.key === "Enter") {
                        j.preventDefault();
                        const U = w.trim();
                        U && V(i.sessionId, U), O(null);
                      } else j.key === "Escape" && (j.preventDefault(), O(null));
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
                      const j = w.trim();
                      j && V(i.sessionId, j), O(null);
                    },
                    children: "保存"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: () => O(null),
                    children: "取消"
                  }
                )
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    "aria-selected": D,
                    disabled: I,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${i.sessionId}`,
                    onMouseDown: (j) => j.preventDefault(),
                    onClick: () => F(i.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        D ? "✓ " : "",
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
                N && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-inspect-${i.sessionId}`,
                    "aria-label": `查看 ${i.title}`,
                    onMouseDown: (j) => j.preventDefault(),
                    onClick: () => N(i.sessionId),
                    children: "查看"
                  }
                ),
                !I && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${i.sessionId}`,
                    "aria-label": `重命名 ${i.title}`,
                    onMouseDown: (j) => j.preventDefault(),
                    onClick: () => {
                      O(i.sessionId), z(i.title);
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
const Zs = s.memo(function({
  generationCard: a,
  locale: t,
  open: l,
  connectedMemberCount: x = 0,
  project: m,
  activeClip: r,
  activeGraph: v,
  luts: _,
  onToggleOpen: C,
  onUpdateColorGrade: R,
  onUpdateLut3d: A,
  onUpdateAudioMix: u,
  onSnapCutsToBeats: F,
  onApplyMotionTemplate: N,
  onSetClipTransition: L,
  onApplyCommercialMotion: V,
  onClearCommercialMotion: $,
  onApplyMotion3D: O,
  onClearMotion3D: w,
  onApplyProgrammaticMotion: z,
  onClearProgrammaticMotion: H,
  manimProbe: i = null,
  onApplyMathExplainer: D,
  onClearMathExplainer: I,
  onUpdateSubtitleCue: j,
  onUpdateVisualBible: U,
  onOpenBrandKitModal: E,
  onOpenViralityModal: f,
  onPatchMotionParam: B
}) {
  const [ee, ue] = s.useState(
    _t[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [oe, J] = s.useState("in"), [ie, me] = s.useState("circleopen"), [W, re] = s.useState(0.6), [ae, pe] = s.useState("kinetic_title"), [ge, ve] = s.useState(
    ct[0].defaultParams.title
  ), [fe, se] = s.useState(
    ct[0].defaultParams.subtitle
  ), [M, q] = s.useState(320), [Ce, je] = s.useState("#38BDF8"), ke = kt[0], [Ae, S] = s.useState(ke.id), [ne, de] = s.useState(
    ke.defaultScene.headline
  ), [Ne, he] = s.useState(
    ke.defaultScene.subtitle
  ), [ze, _e] = s.useState(
    ke.defaultScene.accentColor
  ), [Se, le] = s.useState(
    ke.defaultScene.cameraOrbitDeg
  ), [K, xe] = s.useState(
    ke.defaultPostprocessing
  ), Ie = St[0], [Ee, c] = s.useState(Ie.id), [h, G] = s.useState(
    Ie.defaultParams.title
  ), [be, Me] = s.useState(
    Ie.defaultParams.subtitle
  ), [Re, Oe] = s.useState(Ie.defaultParams.bpm), [b, P] = s.useState(
    Ie.defaultParams.accentColor
  ), k = ft[0], [Y, g] = s.useState(k.id), [X, we] = s.useState(
    k.defaultScene.title
  ), [$e, Fe] = s.useState(
    k.defaultScene.subtitle
  ), [Ve, Ze] = s.useState(
    k.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [De, Ke] = s.useState(
    k.defaultScene.accentColor
  ), qe = (o) => {
    g(o);
    const T = yt(o);
    we(T.defaultScene.title), Fe(T.defaultScene.subtitle), Ze(
      T.defaultScene.equations[0] ?? T.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Ke(T.defaultScene.accentColor);
  }, Qe = (o) => {
    S(o);
    const T = wt(o);
    de(T.defaultScene.headline), he(T.defaultScene.subtitle), _e(T.defaultScene.accentColor), le(T.defaultScene.cameraOrbitDeg), xe(T.defaultPostprocessing);
  }, Je = (o) => {
    c(o);
    const T = Ra(o);
    G(T.defaultParams.title), Me(T.defaultParams.subtitle), Oe(T.defaultParams.bpm), P(T.defaultParams.accentColor);
  }, et = (o) => {
    pe(o);
    const T = Ea(o);
    ve(T.defaultParams.title), se(T.defaultParams.subtitle), q(T.defaultParams.kpiValue), je(T.defaultParams.accentColor);
  }, Ue = v?.nodes.find((o) => o.kind === "color_grade"), Pe = v?.nodes.find((o) => o.kind === "lut_3d"), Le = Ue && Ue.kind === "color_grade" ? Ue.params : Jt, Ye = fa(_), Xe = m.audioMixSpec, He = Xe && Xe.targetLufs <= -15 ? -16 : -14, p = Xe?.ducking.enabled ?? !0, Q = Xe?.ducking.attenuationDb ?? -8, te = m.tracks.find((o) => o.kind === "subtitle"), ce = te?.clips[0] ?? null, Te = ce?.subtitleCues[0] ?? null, y = (Array.isArray(r?.metadata?.inspectParams) ? r.metadata.inspectParams : Array.isArray(r?.metadata?.motionInspectParams) ? r.metadata.motionInspectParams : []).filter(
    (o) => !!(o && typeof o == "object" && typeof o.name == "string")
  ), Z = typeof r?.metadata?.motionSourceFilePath == "string" ? r.metadata.motionSourceFilePath : void 0, ye = (o) => {
    !v || !Ue || Ue.kind !== "color_grade" || R(v.id, Ue.id, {
      ...Le,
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
            onClick: C,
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? x > 0 ? `已绑定 ${x} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : x > 0 ? `${x} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              a,
              r?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((o) => typeof r.metadata?.[o] == "string" ? /* @__PURE__ */ e.jsx("p", { children: r.metadata[o] }, o) : null)
              ] }),
              r && y.length > 0 && /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", "data-testid": "inspector-motion-params", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "可调动效参数" : "Motion Parameters" }),
                y.map((o) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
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
                      onChange: (T) => B?.(r.id, o.name, T.target.value, Z),
                      children: o.options.map((T) => /* @__PURE__ */ e.jsx("option", { value: T, children: T }, T))
                    }
                  ) : o.type === "color" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "color",
                      className: "aio-color-input",
                      "data-testid": `inspector-motion-param-${o.name}`,
                      value: String(o.value),
                      onChange: (T) => B?.(r.id, o.name, T.target.value, Z)
                    }
                  ) : o.type === "boolean" || typeof o.value == "boolean" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      "data-testid": `inspector-motion-param-${o.name}`,
                      checked: !!o.value,
                      onChange: (T) => B?.(r.id, o.name, T.target.checked, Z)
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
                      onChange: (T) => B?.(r.id, o.name, Number(T.target.value), Z)
                    }
                  ) : /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      "data-testid": `inspector-motion-param-${o.name}`,
                      value: String(o.value),
                      onChange: (T) => B?.(r.id, o.name, T.target.value, Z)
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
                        onClick: f,
                        children: t === "zh-CN" ? "双脑预检" : "Dual-Brain Gate"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "inspector-brandkit-cover-btn",
                        onClick: E,
                        children: t === "zh-CN" ? "品牌与封面" : "Brand & Covers"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `btn btn-compact ${m.visualBible?.locked ? "btn-primary" : "btn-secondary"}`,
                        "data-testid": "visual-bible-lock-toggle",
                        onClick: () => U?.({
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
                    /* @__PURE__ */ e.jsx("strong", { children: m.visualBible?.filmGrainAndLut ?? (Pe?.kind === "lut_3d" && Pe.params.lutId ? Pe.params.lutId : "未指定") })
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
                m.visualBible?.palette && m.visualBible.palette.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-visual-bible-swatches", children: m.visualBible.palette.map((o, T) => /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "ovs-visual-bible-swatch",
                    title: o,
                    style: { background: o }
                  },
                  `${o}_${T}`
                )) })
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    Le.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Le.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (o) => ye({ exposure: Number(o.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Le.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Le.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (o) => ye({ contrast: Number(o.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Le.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Le.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (o) => ye({ saturation: Number(o.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Le.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Le.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (o) => ye({ temperature: Number(o.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Le.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Le.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (o) => {
                        const T = Number(o.target.value);
                        ye({ lift: [T, T, T] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Le.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Le.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (o) => {
                        const T = Number(o.target.value);
                        ye({ gamma: [T, T, T] });
                      }
                    }
                  )
                ] }),
                Pe && Pe.kind === "lut_3d" && v && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Pe.params.lutId ?? "__none__",
                        onChange: (o) => A(
                          v.id,
                          Pe.id,
                          o.target.value === "__none__" ? null : o.target.value,
                          Pe.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Ye.map((o) => /* @__PURE__ */ e.jsx("option", { value: o.id, children: o.title }, o.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Pe.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Pe.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (o) => A(
                          v.id,
                          Pe.id,
                          Pe.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${He === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-14, p, Q),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${He === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-16, p, Q),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: p,
                      onChange: (o) => u(
                        He,
                        o.target.checked,
                        Q
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Q,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: F,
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
                            className: `btn btn-secondary btn-compact ${oe === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => J("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${oe === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => J("out"),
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
                            onChange: (o) => me(
                              o.target.value
                            ),
                            children: ea.map((o) => /* @__PURE__ */ e.jsx("option", { value: o.presetId, children: t === "zh-CN" ? `${o.displayNameZh} (${o.presetId})` : o.displayNameEn }, o.presetId))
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
                            onChange: (o) => re(Number(o.target.value))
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
                              r && L?.(r.id, oe, {
                                id: `tr_${r.id}_${oe}`,
                                presetId: ie,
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
                            disabled: !r || !(oe === "in" ? r.transitionIn : r.transitionOut),
                            onClick: () => {
                              r && L?.(r.id, oe, null);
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
                              className: `aio-pro-motion-chip ${ae === o.id ? "aio-pro-motion-chip-active" : ""}`,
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
                            value: ge,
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
                            onChange: (o) => se(o.target.value)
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
                              value: M,
                              onChange: (o) => q(Math.max(0, Number(o.target.value) || 0))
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
                              value: Ce,
                              onChange: (o) => je(o.target.value)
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
                              r && V?.(r.id, ae, {
                                title: ge.trim() || "ORCA VIDEO STUDIO",
                                subtitle: fe,
                                kpiValue: M,
                                accentColor: Ce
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
                              r && $?.(r.id);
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
                              className: `aio-pro-motion-chip ${Ae === o.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: ne,
                                onChange: (o) => de(o.target.value)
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
                                  value: ze,
                                  onChange: (o) => _e(o.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              Se,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: Se,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (o) => le(Number(o.target.value))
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
                                  onChange: (o) => xe((T) => ({
                                    ...T,
                                    bloom: { ...T.bloom, enabled: o.target.checked }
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
                                onChange: (o) => xe((T) => ({
                                  ...T,
                                  bloom: { ...T.bloom, intensity: Number(o.target.value) }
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
                                  onChange: (o) => xe((T) => ({
                                    ...T,
                                    glitch: { ...T.glitch, enabled: o.target.checked }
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
                                onChange: (o) => xe((T) => ({
                                  ...T,
                                  glitch: { ...T.glitch, intensity: Number(o.target.value) }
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
                                  onChange: (o) => xe((T) => ({
                                    ...T,
                                    noise: { ...T.noise, enabled: o.target.checked }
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
                                onChange: (o) => xe((T) => ({
                                  ...T,
                                  noise: { ...T.noise, opacity: Number(o.target.value) }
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
                                  onChange: (o) => xe((T) => ({
                                    ...T,
                                    depthOfField: {
                                      ...T.depthOfField,
                                      enabled: o.target.checked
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
                                onChange: (o) => xe((T) => ({
                                  ...T,
                                  depthOfField: {
                                    ...T.depthOfField,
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
                                  checked: K.vignette.enabled,
                                  onChange: (o) => xe((T) => ({
                                    ...T,
                                    vignette: { ...T.vignette, enabled: o.target.checked }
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
                                onChange: (o) => xe((T) => ({
                                  ...T,
                                  vignette: { ...T.vignette, darkness: Number(o.target.value) }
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
                                  onChange: (o) => xe((T) => ({
                                    ...T,
                                    godRays: { ...T.godRays, enabled: o.target.checked }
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
                                onChange: (o) => xe((T) => ({
                                  ...T,
                                  godRays: { ...T.godRays, exposure: Number(o.target.value) }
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
                                  const o = wt(Ae);
                                  O?.(r.id, {
                                    ...o.defaultScene,
                                    presetId: Ae,
                                    headline: ne.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ne,
                                    accentColor: ze,
                                    cameraOrbitDeg: Se,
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
                                  r && w?.(r.id);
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
                              className: `aio-pro-motion-chip ${Ee === o.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                  value: Re,
                                  onChange: (o) => Oe(Math.max(40, Math.min(240, Number(o.target.value) || 120)))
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
                                  value: b,
                                  onChange: (o) => P(o.target.value)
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
                                  r && z?.(r.id, Ee, {
                                    title: h.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: be,
                                    bpm: Re,
                                    accentColor: b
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
                                  r && H?.(r.id);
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
                              className: `aio-pro-motion-chip ${Y === o.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${o.id}`,
                              onClick: () => qe(o.id),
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
                                value: X,
                                onChange: (o) => we(o.target.value)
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
                                  value: Ve,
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
                                  onChange: (o) => Ke(o.target.value)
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
                                  const o = yt(Y), T = Ve.trim(), Kt = T ? [T, ...o.defaultScene.equations.slice(1)] : [...o.defaultScene.equations];
                                  D?.(r.id, {
                                    ...o.defaultScene,
                                    templateId: Y,
                                    title: X.trim() || o.defaultScene.title,
                                    subtitle: $e,
                                    equations: Kt,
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
                                  r && I?.(r.id);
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
                          value: ee,
                          onChange: (o) => ue(o.target.value),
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
                            r && N(r.id, ee);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    te && ce && Te && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Te.text,
                          onChange: (o) => j(te.id, ce.id, {
                            ...Te,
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
}), Wa = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Hs({
  open: n,
  locale: a,
  projectName: t,
  orcaHostProbe: l,
  orcaConnection: x,
  orcaGroupTitle: m,
  discoveredBots: r,
  boundProjectPath: v,
  probing: _,
  onClose: C,
  onRecheckHost: R,
  onOpenOrcaApp: A,
  onImportTeam: u,
  onBindAndWatchProject: F,
  onCopyText: N
}) {
  const [L, V] = s.useState(null), [$, O] = s.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!n) return null;
  const w = l?.status ?? "not_installed", z = l?.installPluginCommand ?? ta, H = v ?? x?.boundProjectPath ?? null, i = x?.liveSyncPhase ?? (H ? "watching" : "unbound"), D = r.filter((f) => f.origin === "orca_real_bot"), I = D.filter((f) => f.signals.explicitProjectBinding || f.linkState === "linked_ready"), j = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void A().then(V),
      children: "在 Orca 中打开"
    }
  ), U = async () => {
    const f = await N(z);
    V(
      f ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${z}`
    );
  }, E = async () => {
    let f = H;
    if (f || (f = await F()), !f) return;
    const B = f, ee = aa({
      projectFilePath: B,
      projectName: t,
      userIntentZh: $.trim() || "请四位 Bot 协同优化当前视频工程"
    }), ue = await N(ee);
    V(
      ue ? `已复制多 Bot 协作指令（已嵌入工程路径：${B}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": w,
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
              onClick: C,
              children: "×"
            }
          )
        ] }),
        w === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: z }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void U(),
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
              disabled: _,
              onClick: R,
              children: _ ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        w === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            j,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: _,
                onClick: R,
                children: _ ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        w === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: z }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void U(),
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
              disabled: _,
              onClick: R,
              children: _ ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        w === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: I.length > 0 ? Wa[i] ?? i : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${D.length} 位本机/远端真实 Bot` }),
          m?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: a === "zh-CN" ? `已绑定 Orca 协作群「${m}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${m}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          I.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: I.map((f) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: f.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: f.isRemoteHost ? `远端 · ${f.hostLabel ?? f.server?.name ?? f.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: f.paused ? "暂停" : f.linkState === "linked_ready" && l?.runtimeReachable ? "在线" : "待命" })
          ] }, f.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: H ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: $,
                onChange: (f) => O(f.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            j,
            I.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: u, children: "导入 Orca 团队" }),
            !H && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  F().then((f) => {
                    f && V(`已绑定并开启 Live Sync：${f}`);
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
                onClick: () => void E(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        L && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: L })
      ]
    }
  );
}
const qa = {
  not_connected: "尚未连接云端备份仓库",
  auth_required: "请先完成本机 GitHub 登录",
  bound_clean: "已与云端保持同步",
  dirty_changes: "有本机修改待同步",
  syncing: "正在智能同步…",
  error: "同步遇到问题"
}, Ya = {
  not_connected: "Cloud repo not connected",
  auth_required: "GitHub sign-in required",
  bound_clean: "Synced with cloud",
  dirty_changes: "Local edits pending sync",
  syncing: "Syncing…",
  error: "Sync needs attention"
}, Ut = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|INVALID_REMOTE_PROJECT|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ks(n, a) {
  return Vt(n, a, "zh-CN");
}
function Vt(n, a, t = "zh-CN") {
  const l = t === "zh-CN", x = n instanceof Error ? n.message : typeof n == "string" ? n : n != null ? String(n) : "", m = `${a ?? ""} ${x}`.replace(/`/g, "").trim(), r = m.toUpperCase(), v = m.toLowerCase();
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
  if (r.includes("AUTH_REQUIRED") || v.includes("not logged into any github hosts") || v.includes("github cli not authenticated"))
    return l ? "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。" : "Local GitHub CLI authentication is required. Run gh auth login in your terminal and retry; Workbench never collects plaintext tokens.";
  if (r.includes("REMOTE_CONFLICT") || v.includes("non-fast-forward") || v.includes("fetch first") || v.includes("updates were rejected") || v.includes("failed to push some refs"))
    return l ? "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。" : "Remote repository has conflicting commits and push was safely aborted (force-push is forbidden). Pull and smart-merge first, or create a variant branch.";
  if (r.includes("INVALID_REPO_SLUG"))
    return l ? "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。" : "Invalid repository slug. Enter a standard owner/repo (e.g. IcestoneTech/brand-promo-project).";
  if (r.includes("INVALID_BRANCH_NAME"))
    return v.includes("directly from") || v.includes("create a variant branch") ? l ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "Cannot open a review PR directly from the main branch. Create a variant branch first." : l ? "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。" : "Invalid branch name. Use letters, numbers, slashes, or hyphens (e.g. variant/warm-cut), without spaces or a leading hyphen.";
  if (r.includes("NOTHING_TO_COMMIT"))
    return l ? "当前工程与上次提交完全一致，暂时没有需要提交的新改动。" : "No new lightweight project changes to commit since the last snapshot.";
  if (r.includes("NOT_A_GIT_REPO"))
    return l ? "当前工程目录尚未初始化 Git 仓库，请先开启本地版本历史或关联远程仓库。" : "This project folder is not a Git repository yet. Enable local version history or connect a remote repository first.";
  if (r.includes("ETIMEDOUT") || r.includes("ECONNREFUSED") || v.includes("timed out") || v.includes("timeout") || v.includes("could not resolve host") || v.includes("failed to connect") || v.includes("network"))
    return l ? "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。" : "GitHub connection timed out or is unreachable. Check your network or proxy settings and retry.";
  if (r.includes("GH_COMMAND_FAILED") || r.includes("GIT_COMMAND_FAILED"))
    return v.includes("尚未绑定 github 远程仓库") ? l ? "尚未绑定 GitHub 远程仓库，请先选择或新建远程仓库。" : "No GitHub remote repository is connected yet. Select or create a repository first." : l ? "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。" : "GitHub sync did not complete. Verify gh auth login and repository write permissions, then retry.";
  const _ = x.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !_ || Ut.test(_) ? l ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : "GitHub sync did not complete. Save an isolated project folder, verify gh auth login, and retry." : _;
}
function Ge(n, a, t = "zh-CN") {
  const l = a.repoSlug.trim(), x = a.commitMessage.trim(), m = a.branchName.trim(), r = {
    ...a.conflictPreference ? { conflictPreference: a.conflictPreference } : {},
    ...a.keepConflictCopyTimeline !== void 0 ? { keepConflictCopyTimeline: a.keepConflictCopyTimeline } : {}
  };
  switch (n) {
    case "init_backup":
      return {
        ...x ? { commitMessage: x } : {},
        ...l ? { repoFullName: l } : {}
      };
    case "connect_repo":
      return {
        ...l ? { repoFullName: l } : {},
        ...x ? { commitMessage: x } : {},
        ...r
      };
    case "commit_version":
    case "sync_smart":
      return {
        ...x ? { commitMessage: x } : {},
        ...r
      };
    case "pull_remote":
      return {
        ...r
      };
    case "create_variant_branch":
      return {
        branchName: m || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: x || (t === "zh-CN" ? "剪辑方案评审 PR" : "Editing variant review PR")
      };
  }
}
function Et(n) {
  const a = n.trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9_.-]+$/.test(a))
    return !1;
  const [t, l] = a.split("/");
  return !t || !l ? !1 : t !== "." && t !== ".." && l !== "." && l !== ".." && !a.includes("..");
}
function Rt(n) {
  return (n ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "orca-video-project";
}
function At(n, a = !0) {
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
function Gs({
  open: n,
  locale: a,
  githubBinding: t,
  boundProjectPath: l,
  projectId: x,
  projectName: m,
  activeTimelineName: r,
  accountContext: v,
  accountLoading: _ = !1,
  versionHistory: C,
  historyLoading: R = !1,
  autoCheckpointEnabled: A = !0,
  busy: u,
  statusMessage: F,
  onClose: N,
  onBindProject: L,
  onRefreshContext: V,
  onCopyText: $,
  onOpenExternalUrl: O,
  onToggleAutoCheckpoint: w,
  onRollbackVersion: z,
  onRunAction: H
}) {
  const i = a === "zh-CN", D = r ? i ? `更新「${r}」时间轴` : `Update "${r}" timeline` : i ? "保存当前剪辑版本" : "Save current editing version", [I, j] = s.useState(t?.repoFullName ?? ""), [U, E] = s.useState(""), [f, B] = s.useState("all"), [ee, ue] = s.useState(!1), [oe, J] = s.useState("variant/warm-cut"), [ie, me] = s.useState(D), [W, re] = s.useState(!1), [ae, pe] = s.useState("existing"), [ge, ve] = s.useState(""), [fe, se] = s.useState(() => Rt(m)), [M, q] = s.useState(!1), [Ce, je] = s.useState(null), [ke, Ae] = s.useState("prefer_local"), [S, ne] = s.useState(!1), de = s.useRef(t?.repoFullName), Ne = `${x ?? ""}\0${l ?? ""}`, he = s.useRef(Ne), ze = s.useRef(!1);
  s.useEffect(() => {
    he.current !== Ne && (he.current = Ne, de.current = null, j(""), E(""), B("all"), ue(!1), se(Rt(m)), je(null), re(!1), pe("existing"));
  }, [Ne, m]), s.useEffect(() => {
    n && !ze.current && (V?.({ fetchRemote: !0 }), je(null)), ze.current = n;
  }, [n, V]), s.useEffect(() => {
    W || me(D);
  }, [W, D]), s.useEffect(() => {
    const g = t?.repoFullName;
    g && g !== de.current && (de.current = g, j((X) => X.trim().length === 0 ? g : X));
  }, [t?.repoFullName, Ne]);
  const _e = s.useMemo(() => {
    const g = [];
    v?.login && g.push(v.login);
    for (const X of v?.orgs ?? [])
      X && !g.includes(X) && g.push(X);
    for (const X of v?.repos ?? []) {
      const we = X.nameWithOwner.split("/")[0]?.trim();
      we && !g.includes(we) && g.push(we);
    }
    return g;
  }, [v?.login, v?.orgs, v?.repos]);
  s.useEffect(() => {
    !ge && _e[0] && ve(_e[0]);
  }, [ge, _e]), s.useEffect(() => {
    f !== "all" && !_e.includes(f) && B("all");
  }, [_e, f]);
  const Se = v?.repos ?? [], le = s.useMemo(() => {
    const g = U.trim().toLowerCase();
    return Se.filter((X) => f !== "all" && (X.nameWithOwner.split("/")[0] ?? "") !== f ? !1 : g ? X.nameWithOwner.toLowerCase().includes(g) || (X.description?.toLowerCase().includes(g) ?? !1) : !0).slice(0, 50);
  }, [Se, U, f]);
  if (!n) return null;
  const K = t?.status ?? "not_connected", xe = !!t?.repoFullName, Ie = t?.aheadCount ?? 0, Ee = t?.behindCount ?? 0, c = !!t?.diverged, h = xe && (K === "bound_clean" || K === "dirty_changes" || K === "syncing" || K === "error"), G = !!(C?.isGitRepo || t?.lastCommitSha), be = I.trim(), Me = Et(be), Re = t?.pendingChangeSummary ?? [], Oe = Re.length > 0 || K === "dirty_changes" || K === "error" || c || Ie > 0, b = {
    repoSlug: I,
    commitMessage: ie,
    branchName: oe,
    conflictPreference: ke,
    keepConflictCopyTimeline: S
  }, P = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, k = F ? Ut.test(F) ? Vt(F, void 0, a) : F.replace(/`/g, "") : null, Y = (g) => {
    O && O(g);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": i ? "云端备份与多人同步" : "Cloud Backup & Team Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": K,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: i ? "云端备份与多人同步" : "Cloud Backup & Team Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !xe && K === "bound_clean" ? i ? "本机版本历史已开启" : "Local version history enabled" : !xe && K === "dirty_changes" ? i ? "有本机修改待保存备份" : "Local edits ready to back up" : c ? i ? "本机与云端均有新修改，需智能合并" : "Local & cloud both edited — smart merge ready" : Ee > 0 && K === "bound_clean" ? i ? `云端有 ${Ee} 个新版本可拉取` : `${Ee} cloud update(s) ready to pull` : K === "dirty_changes" && Ie > 0 && Re.length === 0 ? i ? `有 ${Ie} 个本机版本待上传` : `${Ie} local version(s) pending upload` : i ? qa[K] ?? K : Ya[K] ?? K })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": i ? "关闭" : "Close",
              onClick: N,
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
                    onClick: () => $?.("gh auth login"),
                    children: i ? "复制登录命令" : "Copy Login Command"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-recheck-auth-btn",
                    disabled: u || _,
                    onClick: () => V?.({ fetchRemote: !0 }),
                    children: i ? "重新检测登录状态" : "Recheck Sign-In Status"
                  }
                )
              ] })
            ]
          }
        ),
        l && K !== "auth_required" && !h && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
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
        !l && K !== "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-onboarding-card aio-github-guide",
            "data-testid": "github-two-step-guide",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: i ? "第一步：保存独立工程目录" : "Step 1: Save Isolated Project Folder" }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: i ? "将工程保存到专属文件夹，自动配置 .gitignore 排除大型媒体文件并开启实时同步。" : "Save your project into a dedicated folder to auto-configure .gitignore (excluding large media) and enable live sync." }),
                L && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: u,
                    onClick: () => void L(),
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
        !h && K !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
          (_ || v == null) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-loading", children: [
            /* @__PURE__ */ e.jsx(dt, {}),
            /* @__PURE__ */ e.jsx("span", { children: i ? "正在读取 GitHub 账号与仓库列表…" : "Loading GitHub account and repositories…" })
          ] }),
          v?.status === "authenticated" && v.login && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-badge", children: [
            /* @__PURE__ */ e.jsx(dt, {}),
            /* @__PURE__ */ e.jsx("span", { children: i ? `已登录：${v.login}` : `Signed in: ${v.login}` }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: i ? `已加载 ${Se.length} 个仓库` : `${Se.length} repo(s) loaded` }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-refresh-repos",
                disabled: u || _,
                onClick: () => V?.(),
                children: i ? "刷新仓库" : "Refresh Repos"
              }
            )
          ] }),
          !_ && v != null && (v.status !== "authenticated" || !!v.messageZh) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-error", "data-testid": "github-account-error-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: v.messageZh && (i || !/[\u4e00-\u9fff]/.test(v.messageZh)) ? v.messageZh.replace(/`/g, "") : i ? "GitHub 账号或仓库列表加载失败，请点击重试。" : "Failed to load GitHub account or repositories. Please retry." }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-retry-repos",
                disabled: u || _,
                onClick: () => V?.(),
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
                    "aria-selected": ae === "existing",
                    className: `aio-tool-btn ${ae === "existing" ? "aio-tool-active" : ""}`,
                    "data-testid": "github-tab-existing",
                    onClick: () => pe("existing"),
                    children: i ? "关联已有仓库" : "Connect Existing Repo"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": ae === "new_private",
                    className: `aio-tool-btn ${ae === "new_private" ? "aio-tool-active" : ""}`,
                    "data-testid": "github-tab-new-private",
                    onClick: () => pe("new_private"),
                    children: i ? "一键新建私有仓库" : "Create Private Repo"
                  }
                )
              ]
            }
          ),
          ae === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            Se.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              _e.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-owner-filters", "data-testid": "github-owner-filters", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${f === "all" ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": "github-owner-filter-all",
                    onClick: () => B("all"),
                    children: i ? "全部" : "All"
                  }
                ),
                _e.map((g) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${f === g ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": `github-owner-filter-${g}`,
                    onClick: () => B(g),
                    children: g
                  },
                  g
                ))
              ] }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-repo-input",
                  placeholder: i ? "搜索并筛选已有仓库…" : "Search and filter existing repos…",
                  value: U,
                  onChange: (g) => {
                    const X = g.target.value;
                    E(X), Et(X) && j(X.trim());
                  }
                }
              ),
              le.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: le.map((g) => {
                const X = be === g.nameWithOwner;
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-repo-item ${X ? "aio-github-repo-item-selected" : ""}`,
                    "data-testid": `github-repo-item-${g.nameWithOwner}`,
                    onClick: () => j(g.nameWithOwner),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-github-repo-main", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-name", children: [
                          X ? "✓ " : "",
                          g.nameWithOwner
                        ] }),
                        g.description && /* @__PURE__ */ e.jsx("span", { className: "aio-github-repo-desc", title: g.description, children: g.description })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "badge", children: g.isPrivate ? i ? "私有" : "Private" : i ? "公开" : "Public" }),
                        g.updatedAt && /* @__PURE__ */ e.jsx("span", { children: At(g.updatedAt, i) })
                      ] })
                    ]
                  },
                  g.nameWithOwner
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
                  onClick: () => ue((g) => !g),
                  children: ee ? i ? "收起手动输入" : "Hide manual input" : i ? "找不到目标仓库？手动输入 owner/repo" : "Can't find your repo? Enter owner/repo manually"
                }
              ),
              ee && /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-manual-repo-input",
                  placeholder: i ? "输入 owner/repo（例如 IcestoneTech/brand-promo）" : "Enter owner/repo (e.g. IcestoneTech/brand-promo)",
                  value: I,
                  onChange: (g) => j(g.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-github-selected-preview", "data-testid": "github-selected-repo-preview", children: Me ? /* @__PURE__ */ e.jsxs("span", { children: [
              i ? "已选仓库：" : "Selected repo: ",
              /* @__PURE__ */ e.jsx("code", { children: be })
            ] }) : /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Se.length > 0 ? i ? "请在上方列表点击选择仓库" : "Select a repository from the list above" : i ? "请先重试加载仓库，或展开手动输入 owner/repo" : "Retry loading repositories, or enter owner/repo manually" }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: u || !Me,
                  onClick: () => H(
                    "connect_repo",
                    Ge("connect_repo", b, a)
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
                  onClick: () => H(
                    "init_backup",
                    Ge("init_backup", b, a)
                  ),
                  children: i ? "仅初始化本地备份" : "Init Local Backup Only"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", "data-testid": "github-new-private-panel", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-new-repo-row", children: [
              _e.length > 0 ? /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  value: ge || _e[0],
                  onChange: (g) => ve(g.target.value),
                  children: _e.map((g) => /* @__PURE__ */ e.jsx("option", { value: g, children: g }, g))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: i ? "owner / 组织名" : "owner / org",
                  value: ge,
                  onChange: (g) => ve(g.target.value)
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
                  onChange: (g) => se(g.target.value)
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
                  const g = (ge || _e[0] || "").trim(), X = fe.trim(), we = g ? `${g}/${X}` : X;
                  H("connect_repo", {
                    repoFullName: we,
                    visibility: "private",
                    commitMessage: ie.trim() || D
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
                P ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-link-btn",
                    "data-testid": "github-repo-url",
                    onClick: () => Y(P),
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
              /* @__PURE__ */ e.jsx("span", { "data-testid": "github-dirty-count", children: c ? i ? "本机与云端均有新修改（支持智能合并）" : "Local & cloud diverged (smart merge ready)" : Re.length > 0 ? i ? `${Re.length} 处修改待同步` : `${Re.length} edit(s) pending sync` : Ie > 0 && Ee > 0 ? i ? `本机待上传 ${Ie} 版 / 云端有 ${Ee} 版更新` : `${Ie} ahead / ${Ee} behind` : Ie > 0 ? i ? `${Ie} 个本机版本待上传云端` : `${Ie} local version(s) ready to upload` : Ee > 0 ? i ? `云端有 ${Ee} 个更新可拉取` : `${Ee} cloud update(s) available` : xe ? i ? "已与云端保持同步" : "Synced with cloud" : i ? "本机版本历史已开启" : "Local version history enabled" })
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
                  onClick: () => Y(t.openPrUrl),
                  children: t.openPrUrl
                }
              )
            ] })
          ] }),
          Re.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-diff-preview", "data-testid": "github-diff-preview", children: [
            Re.slice(0, 4).map((g) => /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "• ",
              g
            ] }, g)),
            Re.length > 4 && /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: i ? `…其余 ${Re.length - 4} 项` : `…and ${Re.length - 4} more` })
          ] }),
          (c || K === "error") && /* @__PURE__ */ e.jsxs(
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
                      className: `btn btn-compact ${ke === "prefer_local" ? "btn-primary" : "btn-secondary"}`,
                      "data-testid": "github-conflict-prefer-local",
                      "aria-pressed": ke === "prefer_local",
                      onClick: () => Ae("prefer_local"),
                      children: i ? "同一镜头以本机修改为准" : "Keep Local Shot Edit"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-compact ${ke === "prefer_remote" ? "btn-primary" : "btn-secondary"}`,
                      "data-testid": "github-conflict-prefer-remote",
                      "aria-pressed": ke === "prefer_remote",
                      onClick: () => Ae("prefer_remote"),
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
                      checked: S,
                      onChange: (g) => ne(g.target.checked)
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { children: i ? "同时将另一版保留为备份时间轴标签" : "Also keep the other version as a backup timeline tab" })
                ] })
              ]
            }
          ),
          Oe ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                "aria-label": i ? "版本说明" : "Version note",
                value: ie,
                onChange: (g) => {
                  re(!0), me(g.target.value);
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
                    const g = c ? "sync_smart" : "commit_version";
                    H(
                      g,
                      Ge(g, b)
                    );
                  },
                  children: u ? i ? "正在同步…" : "Syncing…" : c ? i ? "一键智能合并并同步" : "Smart Merge & Sync" : i ? "一键智能同步" : "Smart Sync Now"
                }
              ),
              xe && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-pull-remote",
                  disabled: u,
                  onClick: () => H(
                    "pull_remote",
                    Ge("pull_remote", b)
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
                  onClick: () => V?.({ fetchRemote: !0 }),
                  children: i ? "检查云端更新" : "Check Cloud Updates"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-clean-row", "data-testid": "github-clean-state", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Ee > 0 ? i ? `云端有 ${Ee} 个新版本` : `${Ee} cloud update(s) ready` : i ? "当前已是最新版本" : "Already up to date" }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              xe && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-pull-remote",
                  disabled: u,
                  onClick: () => H(
                    "pull_remote",
                    Ge("pull_remote", b)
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
                  onClick: () => V?.({ fetchRemote: !0 }),
                  children: i ? "检查云端更新" : "Check Cloud Updates"
                }
              ),
              P && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-view-remote-btn",
                  onClick: () => Y(P),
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
                "aria-expanded": M,
                onClick: () => q((g) => !g),
                children: /* @__PURE__ */ e.jsxs("span", { children: [
                  i ? "团队多方案与高级选项" : "Team Variants & Advanced Options",
                  " ",
                  M ? "▴" : "▾"
                ] })
              }
            ),
            M && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-advanced-body", "data-testid": "github-advanced-drawer", children: [
              /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                /* @__PURE__ */ e.jsx("span", { children: i ? "变体分支名" : "Variant Branch" }),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "github-branch-input",
                    value: oe,
                    onChange: (g) => J(g.target.value)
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
                    onClick: () => H(
                      "create_variant_branch",
                      Ge("create_variant_branch", b, a)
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
                    onClick: () => H(
                      "open_review_pr",
                      Ge("open_review_pr", b, a)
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
                    onClick: () => H(
                      "init_backup",
                      Ge("init_backup", b, a)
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
                      value: I,
                      onChange: (g) => j(g.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "github-action-connect-repo",
                      disabled: u,
                      onClick: () => H(
                        "connect_repo",
                        Ge("connect_repo", b, a)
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
            w && /* @__PURE__ */ e.jsxs("label", { className: "aio-github-checkpoint-toggle", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  "data-testid": "github-auto-checkpoint-toggle",
                  checked: A,
                  onChange: (g) => w(g.target.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: i ? "AI 改片前自动保存历史备份" : "Auto-backup before AI edits" })
            ] })
          ] }),
          C?.isGitRepo ? C.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: i ? "暂无历史版本记录" : "No saved versions yet" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: C.commits.map((g) => {
            const X = Ce === g.sha;
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: `aio-github-history-item ${g.isHead ? "aio-github-history-item-head" : ""}`,
                "data-testid": `github-history-item-${g.shortSha}`,
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-github-history-subject", title: g.subject, children: g.subject }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-badges", children: [
                      g.isHead && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: i ? "当前版本" : "Current" }),
                      g.isAutoCheckpoint && /* @__PURE__ */ e.jsx("span", { className: "badge badge-tech", children: i ? "Agent 自动快照" : "Agent Auto-Snapshot" }),
                      g.isRollback && /* @__PURE__ */ e.jsx("span", { className: "badge", children: i ? "回滚" : "Rollback" })
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-meta", children: [
                    /* @__PURE__ */ e.jsx("code", { children: g.shortSha }),
                    /* @__PURE__ */ e.jsx("span", { children: At(g.committedAtIso, i) }),
                    !g.isHead && z && !X && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${g.shortSha}`,
                        disabled: u,
                        onClick: () => je(g.sha),
                        children: i ? "恢复到此版本" : "Restore This Version"
                      }
                    )
                  ] }),
                  X && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${g.shortSha}`, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: i ? "确认恢复到此版本？当前改动会先自动存为保护快照，不会丢失任何音视频素材" : "Restore this version? Your current edits are automatically saved as a protective snapshot first, preserving all media assets." }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `github-rollback-confirm-${g.shortSha}`,
                          disabled: u,
                          onClick: () => {
                            je(null), z?.(g.sha);
                          },
                          children: i ? "确认恢复" : "Confirm Restore"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `github-rollback-cancel-${g.shortSha}`,
                          onClick: () => je(null),
                          children: i ? "取消" : "Cancel"
                        }
                      )
                    ] })
                  ] })
                ]
              },
              g.sha
            );
          }) }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-empty", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: R ? i ? "正在读取历史版本…" : "Loading version history…" : i ? "开启本机版本历史后，AI 每次改片前将自动保存可随时恢复的历史备份。" : "Enable local version history to auto-save recoverable backups before AI edits." }),
            l && !R && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-enable-local-history-btn",
                disabled: u,
                onClick: () => H("init_backup", {
                  commitMessage: i ? "初始化本机版本历史" : "Initialize local version history"
                }),
                children: i ? "开启本机版本历史" : "Enable Local Version History"
              }
            )
          ] })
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
function Ws({
  open: n,
  locale: a,
  revision: t,
  invariantsValid: l,
  boundProjectPath: x,
  diagnostics: m,
  statusNote: r,
  onClose: v,
  onOpenProjectFile: _,
  onNewProject: C,
  onSaveProjectFile: R,
  onSaveProjectFileAs: A,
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
              onClick: v,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          C && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: C,
              children: "新建工程"
            }
          ),
          _ && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: _,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          R && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: R,
              children: "保存工程"
            }
          ),
          A && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: A,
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
                v(), u();
              },
              children: "模型与密钥设置"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: x ?? "未保存到磁盘" })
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
        r && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: r })
      ]
    }
  ) : null;
}
const Xa = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], mt = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Qa(n, a = "timeline") {
  const t = n.normalize("NFC").replace(/\.\.+/g, "-").replace(/[\\/:*?"<>|\u0000-\u001f\s]+/g, "-").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 48);
  return t || a.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "timeline";
}
function qs({
  project: n,
  open: a,
  initialFormat: t = "otio",
  manifests: l = n.exportManifests,
  outputDir: x = ".work/renders",
  overlayAssets: m,
  captureOverlayAssets: r,
  provider: v,
  onClose: _,
  onPlanExport: C,
  hostAdapter: R
}) {
  const [A, u] = s.useState(t), [F, N] = s.useState(!0), [L, V] = s.useState(!0), [$, O] = s.useState(
    "relative"
  ), [w, z] = s.useState("h264_videotoolbox"), [H, i] = s.useState(!1), [D, I] = s.useState("mp4"), [j, U] = s.useState(null), [E, f] = s.useState(!1), [B, ee] = s.useState(!1), [ue, oe] = s.useState(""), [J, ie] = s.useState(), me = s.useRef(), W = A === "local-render", re = !!R?.runLocalFfmpegExport, ae = W ? R?.runLocalFfmpegExport : void 0, pe = ya(n, a && ae ? R?.resolveMediaPlaybackUrl : void 0), [ge, ve] = s.useState(), fe = ge === n.revision;
  s.useEffect(() => {
    ve(void 0), ie(void 0);
  }, [a, n.id, W]);
  const se = pe.pending || pe.empty || !!pe.missing.length && !fe, M = w === "prores_ks" ? "mov" : D, q = sa(n), Ce = na(n), je = q.find((h) => h.id === Ce) ?? q[0], ke = ja(je), Ae = Na(n.settings.width, n.settings.height), S = q.length > 1 ? `-${Qa(je.name, je.id)}` : "", ne = s.useMemo(() => ({
    videoCodec: w,
    container: M,
    audioCodec: w === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${n.revision}${S}.${M}`
  }), [M, n.revision, S, w]), de = w === "prores_ks" && H, Ne = s.useMemo(
    () => Ca(n, A, {
      otio: { includeTakeCandidates: F },
      fcpxml: { includeSubtitles: L, mediaPathMode: $ },
      localRender: ne,
      alphaMode: de ? "straight" : "none",
      outputDir: x,
      overlayAssets: m,
      // Only the main process can supply authorized media and temporary stills.
      provider: ae ? null : v
    }),
    [
      n,
      A,
      ae,
      F,
      L,
      $,
      ne,
      de,
      x,
      m,
      v
    ]
  ), [he, ze] = s.useState(
    null
  ), [_e, Se] = s.useState(!1);
  s.useEffect(() => {
    if (!a || ae || A !== "local-render" || !r || m) {
      ze(null), Se(!1);
      return;
    }
    let h = !1;
    const G = typeof AbortController < "u" ? new AbortController() : null;
    return ze(null), Se(!0), ka(n, A, {
      otio: { includeTakeCandidates: F },
      fcpxml: { includeSubtitles: L, mediaPathMode: $ },
      localRender: ne,
      alphaMode: de ? "straight" : "none",
      outputDir: x,
      captureOverlayAssets: r,
      ...G ? { signal: G.signal } : {},
      provider: v
    }).then((be) => {
      h || G?.signal.aborted || ze(be);
    }).catch(() => {
      h || G?.signal.aborted || ze(null);
    }).finally(() => {
      h || G?.signal.aborted || Se(!1);
    }), () => {
      h = !0, G?.abort();
    };
  }, [
    a,
    n,
    A,
    F,
    L,
    $,
    ne,
    ae,
    de,
    x,
    m,
    r,
    v
  ]);
  const le = he ?? Ne, K = s.useMemo(() => W ? re && le.mode === "stage-a-preview" ? [] : le.warnings.filter(
    (h) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(h)
  ) : le.warnings, [re, W, le.mode, le.warnings]), xe = s.useMemo(() => {
    const { videoTracks: h, video: G, audio: be, anyAudioSolo: Me, clipVolumeDb: Re } = ia(n.tracks), Oe = be.some((k) => k.mediaRef.kind !== "missing" && (Re[k.id] ?? 0) > -120), P = !(Me && !h[0]?.solo) && G.some(
      (k) => k.mediaRef.kind !== "missing" && k.mediaRef.metadata?.hasAudio === !0 && (Re[k.id] ?? 0) > -120
    );
    return Oe || P;
  }, [n.tracks]);
  s.useEffect(() => R?.onLocalFfmpegExportProgress?.(({ jobId: h, percent: G }) => {
    me.current?.id === h && Number.isFinite(G) && U((be) => be === null ? null : Math.max(be, Math.min(G, 100)));
  }), [R]);
  const Ie = async () => {
    if (!(!C || B)) {
      ee(!0), oe("");
      try {
        W ? (await C(A, {
          localRender: ne,
          alphaMode: de ? "straight" : "none",
          outputDir: x,
          overlayAssets: m
        }), oe("已生成离线导出方案。")) : await C(A);
      } catch {
        oe("无法保存导出方案，请重试。");
      } finally {
        ee(!1);
      }
    }
  }, Ee = () => {
    me.current && (f(!0), me.current.abort.abort(), R?.cancelLocalFfmpegExport?.(me.current.id).catch(() => {
    }));
  }, c = async () => {
    if (!ae || me.current || se) return;
    const h = crypto.randomUUID(), G = new AbortController();
    me.current = { id: h, abort: G }, U(0), ie(void 0);
    try {
      const be = {
        ...ne,
        container: M,
        videoCodec: w,
        outputFileName: ne.outputFileName,
        audioCodec: ne.audioCodec,
        width: n.settings.width,
        height: n.settings.height,
        fps: n.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, Me = m ?? await r?.(n, be, { outputDir: x, signal: G.signal });
      G.signal.throwIfAborted(), ie(await ae({
        jobId: h,
        project: n,
        spec: be,
        overlayAssets: Me,
        includeSubtitles: L,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: fe && !!pe.missing.length,
        alphaMode: de ? "straight" : "none"
      }));
    } catch (be) {
      ie(G.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: be instanceof Error ? be.message : "导出失败。" });
    } finally {
      me.current = void 0, U(null), f(!1);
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
                      je.name,
                      " · ",
                      Ae,
                      " ·",
                      " ",
                      n.settings.width,
                      " × ",
                      n.settings.height,
                      " ·",
                      " ",
                      n.settings.fps,
                      " 帧/秒 · ",
                      ke.toFixed(1),
                      "s · 版本 ",
                      n.revision,
                      " ·",
                      " ",
                      l.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    _e && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${ae && se ? "" : le.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: ae && se ? pe.pending ? "检查素材" : "待绑定素材" : le.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    _ && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: _,
                        disabled: j !== null,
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
                children: Sa.map((h) => {
                  const G = h.format === A;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": G,
                      className: `btn ${G ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        u(h.format), oe("");
                      },
                      disabled: j !== null || B,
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
                  A === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: F,
                        onChange: (h) => N(h.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  ae && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: L,
                          disabled: j !== null,
                          onChange: (h) => V(h.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    pe.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !pe.pending && !!pe.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        pe.missing.map((h) => h.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: fe,
                            disabled: j !== null,
                            onChange: (h) => ve(h.target.checked ? n.revision : void 0)
                          }
                        ),
                        " ",
                        pe.draftLabel
                      ] })
                    ] })
                  ] }),
                  A === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: L,
                          onChange: (h) => V(h.target.checked)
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
                          value: $,
                          onChange: (h) => O(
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
                  W && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: mt,
                          value: M,
                          disabled: w === "prores_ks" || j !== null,
                          onChange: (h) => I(h.target.value === "mov" ? "mov" : "mp4"),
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
                          value: w,
                          disabled: j !== null,
                          onChange: (h) => z(
                            h.target.value
                          ),
                          children: Xa.map((h) => /* @__PURE__ */ e.jsx("option", { value: h.value, children: h.label }, h.value))
                        }
                      )
                    ] }),
                    w === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: H,
                          disabled: j !== null,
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
              !W && le.metrics.map((h) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                h.label,
                ": ",
                h.value
              ] }, h.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                le.fileName
              ] })
            ] }),
            (W && !re || K.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  W && !re && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  K.map((h, G) => /* @__PURE__ */ e.jsx("div", { children: h }, G))
                ]
              }
            ),
            W && !xe && /* @__PURE__ */ e.jsx(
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
            le.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: W ? "导出参数无效，请检查项目和所选格式。" : le.validationIssues.map((h, G) => /* @__PURE__ */ e.jsx("div", { children: h }, G))
              }
            ),
            !W && /* @__PURE__ */ e.jsx(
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
                children: le.content
              }
            ),
            ae && j !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: j, max: 100 }),
              " ",
              j,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: E, onClick: Ee, children: E ? "正在取消…" : "取消导出" })
            ] }),
            ae && J && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: J.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: `badge ${J.audioSilent || !J.hasAudio ? "" : "badge-ok"}`,
                  "data-testid": "export-audio-status-badge",
                  style: J.audioSilent || !J.hasAudio ? { background: "rgba(251, 191, 36, 0.16)", color: "var(--accent-amber, #fbbf24)" } : void 0,
                  children: J.audioSilent || !J.hasAudio ? "静音导出" : typeof J.audioMeanVolumeDb == "number" && Number.isFinite(J.audioMeanVolumeDb) ? `有声 · ${J.audioMeanVolumeDb.toFixed(1)} dB` : "有声"
                }
              ) }),
              J.audioWarning && /* @__PURE__ */ e.jsx("p", { style: { margin: "6px 0 0", fontSize: 12, color: "var(--accent-amber, #fbbf24)" }, children: J.audioWarning }),
              /* @__PURE__ */ e.jsx("p", { children: J.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (J.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                J.durationSeconds.toFixed(2),
                " 秒 · ",
                J.width,
                " × ",
                J.height
              ] }),
              R?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                R?.revealExportedFile?.(J.outputPath).catch((h) => {
                  ie({ ok: !1, code: "REVEAL_FAILED", message: h instanceof Error ? h.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              J.audioSilent && /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "badge",
                  "data-testid": "export-audio-status-badge",
                  style: { background: "rgba(248, 113, 113, 0.16)", color: "var(--accent-danger, #f87171)", marginRight: 8 },
                  children: "导出拦截 · 音轨静音"
                }
              ),
              J.message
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: ue ? /* @__PURE__ */ e.jsx("span", { role: "status", children: ue }) : W ? re ? "桌面端视频导出" : "离线导出方案" : `${le.title} (${le.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: ae ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: se || !le.validationValid || j !== null,
                      onClick: () => void c(),
                      children: [
                        "导出 ",
                        M.toUpperCase()
                      ]
                    }
                  ) : C && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !le.validationValid || B || _e,
                      onClick: () => void Ie(),
                      children: W ? "生成离线导出方案" : `生成 ${A.toUpperCase()} 导出方案`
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
const Ja = [
  { id: "prompt_brush", labelZh: "涂抹局部重绘", labelEn: "Prompt Brush", hintZh: "局部区域提示词修补/替换" },
  { id: "relight", labelZh: "局部重打光", labelEn: "Relight", hintZh: "暖色轮廓光 / 冷调摄影棚 / 黑白电影" },
  { id: "camera_move", labelZh: "运镜推进", labelEn: "Camera Move", hintZh: "推进 / 横移 / 仰摇，音频保持 1.0x" },
  { id: "change_angle", labelZh: "切换机位", labelEn: "Change Angle", hintZh: "确定性视角偏移构图" },
  { id: "clean_plate_bg", labelZh: "净板去杂物", labelEn: "Clean Plate", hintZh: "清理前景干扰物并保留原片" },
  { id: "swap_subject", labelZh: "替换主体", labelEn: "Swap Subject", hintZh: "局部替换主体元素并生成新 Take" }
];
function Ys({
  open: n,
  locale: a,
  activeClip: t,
  playhead: l,
  applying: x = !1,
  statusMessage: m,
  onClose: r,
  onApplySurgicalEdit: v
}) {
  const [_, C] = s.useState("relight"), [R, A] = s.useState(""), [u, F] = s.useState("local_ffmpeg"), [N, L] = s.useState("warm_rim"), [V, $] = s.useState("push_in"), [O, w] = s.useState(null);
  if (s.useEffect(() => {
    if (!n) return;
    w(null);
    const U = (E) => {
      E.key === "Escape" && r();
    };
    return window.addEventListener("keydown", U), () => window.removeEventListener("keydown", U);
  }, [n, r]), !n) return null;
  const z = Math.max(1, l.rate || 24), H = t ? rt(t.timelineStart) : 0, i = t ? rt(t.sourceRange.duration) : 0, D = Math.max(
    0,
    Math.min(i, rt(l) - H)
  ), I = t?.takes ?? [], j = async () => {
    if (!t) {
      w(a === "zh-CN" ? "请先在时间轴选择一个视频片段。" : "Select a video clip first.");
      return;
    }
    const U = R.trim();
    if (!U) {
      w(a === "zh-CN" ? "请输入局部改片提示词。" : "Enter a surgical edit prompt.");
      return;
    }
    w(null), await v?.({
      clipId: t.id,
      timestampSec: Number((Math.round(D * z) / z).toFixed(3)),
      mode: _,
      prompt: U,
      provider: u,
      ..._ === "relight" ? { lightingPreset: N } : {},
      ..._ === "camera_move" || _ === "change_angle" ? { cameraMotionPreset: V } : {}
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
          onClick: (U) => U.stopPropagation(),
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
                /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, color: "#94a3b8", marginTop: 2 }, children: t ? `${t.name} · @ ${D.toFixed(2)}s · ${a === "zh-CN" ? "无损附加 Take（原片 0 改动）" : "Non-destructive Take"}` : a === "zh-CN" ? "未选中片段" : "No clip selected" })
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
            /* @__PURE__ */ e.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6 }, children: Ja.map((U) => {
              const E = _ === U.id;
              return /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  "data-testid": `editing-room-mode-${U.id}`,
                  "aria-pressed": E,
                  onClick: () => C(U.id),
                  style: {
                    textAlign: "left",
                    padding: "7px 9px",
                    borderRadius: 8,
                    border: E ? "1px solid #38bdf8" : "1px solid rgba(51, 65, 85, 0.8)",
                    background: E ? "rgba(56, 189, 248, 0.16)" : "rgba(15, 23, 42, 0.7)",
                    color: E ? "#f8fafc" : "#cbd5e1",
                    cursor: "pointer",
                    fontSize: 12
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600 }, children: a === "zh-CN" ? U.labelZh : U.labelEn }),
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 10.5, color: "#94a3b8", marginTop: 2 }, children: U.hintZh })
                  ]
                },
                U.id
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
                    onChange: (U) => F(U.target.value),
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
              _ === "relight" && /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#cbd5e1", display: "flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "布光预设" : "Lighting" }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    value: N,
                    onChange: (U) => L(U.target.value),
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
              (_ === "camera_move" || _ === "change_angle") && /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#cbd5e1", display: "flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "运镜预设" : "Motion" }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    value: V,
                    onChange: (U) => $(U.target.value),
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
                value: R,
                onChange: (U) => A(U.target.value),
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
            (O || m) && /* @__PURE__ */ e.jsx(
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
                children: O || m
              }
            ),
            I.length > 0 && /* @__PURE__ */ e.jsxs("div", { "data-testid": "editing-room-takes-list", style: { fontSize: 11.5, color: "#94a3b8" }, children: [
              /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600, color: "#cbd5e1", marginBottom: 4 }, children: a === "zh-CN" ? `候选 Takes (${I.length})` : `Takes (${I.length})` }),
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: I.slice(-4).map((U) => /* @__PURE__ */ e.jsxs(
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
                    /* @__PURE__ */ e.jsx("span", { children: U.label }),
                    /* @__PURE__ */ e.jsx("span", { children: U.status })
                  ]
                },
                U.id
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
                  disabled: x || !t,
                  onClick: () => void j(),
                  children: x ? a === "zh-CN" ? "生成中…" : "Applying…" : a === "zh-CN" ? "生成局部改片 Take ($0.00)" : "Apply Surgical Take"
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
function ts({
  candidateId: n,
  paletteHex: a
}) {
  const t = a[0] || "#38BDF8", l = a[1] || "#6366F1", x = a[2] || "#F59E0B";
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
    /* @__PURE__ */ e.jsx("path", { d: "M 702 404 L 702 580 L 588 552 L 588 376 Z", fill: l, fillOpacity: "0.24", stroke: l, strokeWidth: "4" }),
    /* @__PURE__ */ e.jsx("path", { d: "M 322 620 L 322 444 L 436 472 L 436 648 Z", fill: t, fillOpacity: "0.22", stroke: t, strokeWidth: "4" }),
    /* @__PURE__ */ e.jsx("circle", { cx: "512", cy: "512", r: "108", fill: "#0B111E", stroke: t, strokeWidth: "8" }),
    /* @__PURE__ */ e.jsx("path", { d: "M 472 444 L 588 512 L 472 580 Z", fill: t }),
    /* @__PURE__ */ e.jsx("circle", { cx: "716", cy: "308", r: "22", fill: x })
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
    /* @__PURE__ */ e.jsx("path", { d: "M 412 572 L 612 572 L 586 636 L 438 636 Z", fill: x }),
    /* @__PURE__ */ e.jsx("path", { d: "M 474 446 L 568 504 L 474 562 Z", fill: "#0A0D14" }),
    /* @__PURE__ */ e.jsx("circle", { cx: "512", cy: "214", r: "18", fill: x })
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
    /* @__PURE__ */ e.jsx("path", { d: "M 442 426 L 614 512 L 442 598 Z", fill: x }),
    /* @__PURE__ */ e.jsx("rect", { x: "220", y: "498", width: "28", height: "28", rx: "6", fill: t }),
    /* @__PURE__ */ e.jsx("rect", { x: "776", y: "498", width: "28", height: "28", rx: "6", fill: x })
  ] });
}
function Xs({
  open: n,
  locale: a,
  project: t,
  boundProjectPath: l = null,
  hostAdapter: x,
  initialTab: m = "brandkit",
  onClose: r,
  onApplyUpdatedProject: v,
  onRefreshResources: _
}) {
  const [C, R] = s.useState(m), [A, u] = s.useState(!1), [F, N] = s.useState(null), [L, V] = s.useState([]), [$, O] = s.useState(""), [w, z] = s.useState(""), [H, i] = s.useState("create-identity"), [D, I] = s.useState("akina_studio"), [j, U] = s.useState("Inter"), [E, f] = s.useState("anamorphic_aperture_blade"), [B, ee] = s.useState([]), [ue, oe] = s.useState({}), [J, ie] = s.useState(() => t.name || "Akina Cinema Cut"), [me, W] = s.useState("4K Safe-Zone Edition"), [re, ae] = s.useState("1080p"), [pe, ge] = s.useState(3), [ve, fe] = s.useState(["16:9", "9:16"]), [se, M] = s.useState([]), [q, Ce] = s.useState({}), [je, ke] = s.useState(""), [Ae, S] = s.useState(!0), [ne, de] = s.useState(null), Ne = t.visualBible?.palette?.length ? t.visualBible.palette : ["#38BDF8", "#6366F1", "#F59E0B", "#0A0D14"];
  if (s.useEffect(() => {
    n && (R(m), N(null));
  }, [n, m]), s.useEffect(() => {
    if (!n) return;
    const c = (h) => {
      h.key === "Escape" && r();
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [n, r]), s.useEffect(() => {
    !n || !x || (C === "memory" && x.manageCreativeMemory && x.manageCreativeMemory({ action: "list" }).then((c) => {
      c.ok && Array.isArray(c.items) && V(c.items);
    }).catch(() => {
    }), C === "brandkit" && x.manageBrandkit && l && x.manageBrandkit({ action: "get_status", projectPath: l }).then((c) => {
      c.ok && Array.isArray(c.slots) && (ee(c.slots), typeof c.brandkitId == "string" && I(c.brandkitId));
    }).catch(() => {
    }));
  }, [n, C, x, l]), !n) return null;
  const he = (c) => {
    fe((h) => h.includes(c) ? h.length > 1 ? h.filter((G) => G !== c) : h : [...h, c]);
  }, ze = async () => {
    if (!x?.manageCreativeMemory) {
      N(a === "zh-CN" ? "当前为离线预览模式（无桌面宿主连接）。" : "Offline preview mode.");
      return;
    }
    u(!0);
    try {
      const c = await x.manageCreativeMemory({ action: "list" });
      c.ok && Array.isArray(c.items) && (V(c.items), N(String(c.summaryZh || "已刷新共享记忆库。")));
    } finally {
      u(!1);
    }
  }, _e = async () => {
    const c = $.trim();
    if (!c) {
      N("请输入角色名称。");
      return;
    }
    const h = c.toLowerCase().replace(/[^a-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || `soul_${Date.now()}`;
    if (!x?.manageCreativeMemory) {
      V((G) => [
        ...G,
        {
          entityType: "soul_character",
          id: h,
          record: { characterId: h, displayName: c, styleNotes: w.trim() }
        }
      ]), O(""), z(""), N(`已在本地预览暂存 Soul 角色 "${c}"。`);
      return;
    }
    u(!0);
    try {
      const G = await x.manageCreativeMemory({
        action: "upsert_soul_character",
        id: h,
        payload: {
          characterId: h,
          displayName: c,
          description: w.trim() || c,
          styleNotes: w.trim() || "Optical rim light, anti-plastic natural skin",
          referenceAssetPaths: [],
          colorAnchors: Ne.slice(0, 3)
        }
      });
      N(String(G.summaryZh || G.messageZh || "已保存共享角色。")), G.ok && (O(""), z(""), await ze());
    } finally {
      u(!1);
    }
  }, Se = async (c) => {
    if (!x?.manageCreativeMemory) {
      N(`预览模式：已标记继承 ${c.id}。`);
      return;
    }
    u(!0);
    try {
      const h = await x.manageCreativeMemory({
        action: "inherit_into_project",
        entityType: c.entityType,
        id: c.id,
        projectPath: l
      });
      h.ok && h.updatedProject && (v?.(h.updatedProject, `继承共享记忆 (${c.id})`), _?.()), N(String(h.summaryZh || h.messageZh || "继承完成。"));
    } finally {
      u(!1);
    }
  }, le = async () => {
    if (!x?.manageBrandkit) {
      N("已就绪 3 套 Akina 矢量标识候选预览。");
      return;
    }
    u(!0);
    try {
      const c = await x.manageBrandkit({
        action: "generate_svg_logo_candidates",
        projectPath: l,
        brandkitId: D,
        paletteHex: Ne,
        persistToSharedMemory: !0
      });
      if (c.ok && Array.isArray(c.candidates)) {
        const h = {};
        for (const G of c.candidates)
          G.candidateId && G.svgMarkup && (h[G.candidateId] = G.svgMarkup);
        oe(h);
      }
      N(String(c.summaryZh || c.messageZh || "已生成 3 套 Logo 候选。"));
    } finally {
      u(!1);
    }
  }, K = async () => {
    if (!x?.manageBrandkit) {
      N(`预览模式：已选中标识方案 ${E}（${H}）。`);
      return;
    }
    u(!0);
    try {
      const c = ue[E], h = await x.manageBrandkit({
        action: "init_or_update",
        projectPath: l,
        mode: H,
        brandkitId: D,
        paletteHex: Ne,
        typography: { headingFont: j, bodyFont: j, scale: "editorial_1.25", maxWeights: 2 },
        ...c ? { logoSvg: c } : {},
        persistToSharedMemory: !0
      });
      h.ok && Array.isArray(h.slots) && ee(h.slots), h.ok && h.updatedProject && (v?.(h.updatedProject, `应用 BrandKit (${D})`), _?.()), N(String(h.summaryZh || h.messageZh || "BrandKit 更新完成。"));
    } finally {
      u(!1);
    }
  }, xe = async () => {
    if (!J.trim()) {
      N("请输入封面主标题。");
      return;
    }
    if (!x?.generateCoverVariants) {
      N("当前为离线预览模式，请在桌面端生成真实 4K/1080p PNG 封面。");
      return;
    }
    u(!0);
    try {
      const c = await x.generateCoverVariants({
        projectPath: l,
        timelineId: t.activeTimelineId,
        variantCount: pe,
        aspectRatios: [...ve],
        resolution: re,
        titleText: J.trim(),
        subtitleText: me.trim() || void 0,
        brandkitId: D,
        safeZoneCheck: !0
      });
      if (c.ok && Array.isArray(c.variants)) {
        const h = c.variants;
        if (M(h), x.resolveMediaPlaybackUrl) {
          const G = {};
          for (const be of h)
            try {
              const Me = await x.resolveMediaPlaybackUrl(be.filePath);
              typeof Me == "string" && Me && (G[be.filePath] = Me);
            } catch {
            }
          Ce(G);
        }
      }
      c.ok && c.updatedProject && (v?.(c.updatedProject, `生成 ${re} 封面`), _?.()), N(String(c.summaryZh || c.messageZh || "封面生成完成。"));
    } finally {
      u(!1);
    }
  }, Ie = async () => {
    const c = je.trim();
    if (!c) {
      N("请输入要导入的产品链接（仅限 HTTPS）。");
      return;
    }
    if (!x?.importProductUrl) {
      N("当前为离线预览模式，请在桌面端运行 SSRF 安全链接导品。");
      return;
    }
    u(!0);
    try {
      const h = await x.importProductUrl({
        url: c,
        projectPath: l,
        persistSku: !0,
        createTimelines: Ae,
        timelineModes: ["tv_spot", "product_showcase", "ugc_review", "explainer"]
      });
      if (h.ok) {
        const G = h.extracted ?? {};
        de({
          title: String(G.title || h.skuId || "SKU"),
          skuId: String(h.skuId || ""),
          hooks: Array.isArray(G.sellingHooks) ? G.sellingHooks : [],
          timelines: Array.isArray(h.createdTimelines) ? h.createdTimelines : []
        }), h.updatedProject && (v?.(h.updatedProject, `链接导品 (${String(h.skuId || "SKU")})`), _?.());
      }
      N(String(h.summaryZh || h.messageZh || "链接导品已完成。"));
    } finally {
      u(!1);
    }
  }, Ee = [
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
            /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: Ee.map((c) => {
              const h = C === c.id;
              return /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  "data-testid": `brandkit-tab-${c.id}`,
                  "aria-pressed": h,
                  onClick: () => R(c.id),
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
            F && /* @__PURE__ */ e.jsx(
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
                children: F
              }
            ),
            C === "memory" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-memory", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "memory-soul-name-input",
                    value: $,
                    onChange: (c) => O(c.target.value),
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
                    value: w,
                    onChange: (c) => z(c.target.value),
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
                    disabled: A,
                    onClick: () => void _e(),
                    children: a === "zh-CN" ? "存入共享库" : "Save Soul"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "memory-refresh-btn",
                    disabled: A,
                    onClick: () => void ze(),
                    children: a === "zh-CN" ? "刷新" : "Refresh"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: L.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, color: "#94A3B8", padding: "12px 0" }, children: a === "zh-CN" ? "共享创意记忆库暂无条目，可上方新增角色或通过「链接导品」存入 SKU。" : "No shared creative memory items yet." }) : L.map((c) => {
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
                          disabled: A,
                          onClick: () => void Se(c),
                          children: a === "zh-CN" ? "一键继承到本工程" : "Inherit"
                        }
                      )
                    ]
                  },
                  `${c.entityType}:${c.id}`
                );
              }) })
            ] }),
            C === "brandkit" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-brandkit", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", alignItems: "center", gap: 6 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "构建模式" : "Mode" }),
                  /* @__PURE__ */ e.jsxs(
                    "select",
                    {
                      "data-testid": "brandkit-mode-select",
                      value: H,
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
                      value: D,
                      onChange: (c) => I(c.target.value),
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
                      value: j,
                      onChange: (c) => U(c.target.value),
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
                  children: es.map((c) => {
                    const h = E === c.candidateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-testid": `brandkit-logo-candidate-${c.candidateId}`,
                        "aria-pressed": h,
                        onClick: () => f(c.candidateId),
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
                          /* @__PURE__ */ e.jsx(ts, { candidateId: c.candidateId, paletteHex: Ne }),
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
                    disabled: A,
                    onClick: () => void le(),
                    children: a === "zh-CN" ? "导出 3 套 SVG 候选" : "Export 3 SVG Candidates"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "brandkit-apply-btn",
                    disabled: A,
                    onClick: () => void K(),
                    children: a === "zh-CN" ? "应用 BrandKit DAG" : "Apply BrandKit DAG"
                  }
                )
              ] }),
              B.length > 0 && /* @__PURE__ */ e.jsx(
                "div",
                {
                  "data-testid": "brandkit-dag-slots",
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: 6,
                    fontSize: 11
                  },
                  children: B.map((c) => /* @__PURE__ */ e.jsxs(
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
            C === "covers" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-covers", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", flexDirection: "column", gap: 4 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "封面主标题" : "Title" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      "data-testid": "cover-title-input",
                      value: J,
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
                      value: me,
                      onChange: (c) => W(c.target.value),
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
                        onClick: () => he(c),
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
                      value: re,
                      onChange: (c) => ae(c.target.value),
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
                      value: pe,
                      onChange: (c) => ge(Number(c.target.value)),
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
                    disabled: A,
                    onClick: () => void xe(),
                    style: { marginLeft: "auto" },
                    children: a === "zh-CN" ? "生成真实关键帧封面" : "Generate Covers"
                  }
                )
              ] }),
              se.length > 0 && /* @__PURE__ */ e.jsx(
                "div",
                {
                  "data-testid": "cover-workshop-gallery",
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
                    gap: 8
                  },
                  children: se.map((c) => {
                    const h = q[c.filePath];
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
            C === "url" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-url", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "url-importer-input",
                    value: je,
                    onChange: (c) => ke(c.target.value),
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
                    disabled: A,
                    onClick: () => void Ie(),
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
                    checked: Ae,
                    onChange: (c) => S(c.target.checked)
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "同步创建 #1217 多模式 Campaign 时间轴（tv_spot / product_showcase / ugc_review / explainer，保留 tl_main 不变）" : "Scaffold #1217 multi-mode campaign timelines (tl_main untouched)" })
              ] }),
              ne && /* @__PURE__ */ e.jsxs(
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
                      ne.title,
                      " (",
                      ne.skuId,
                      ")"
                    ] }),
                    ne.hooks.length > 0 && /* @__PURE__ */ e.jsxs("div", { style: { color: "#CBD5E1" }, children: [
                      a === "zh-CN" ? "卖点提取：" : "Hooks: ",
                      ne.hooks.join(" · ")
                    ] }),
                    ne.timelines.length > 0 && /* @__PURE__ */ e.jsxs("div", { style: { color: "#38BDF8" }, children: [
                      a === "zh-CN" ? "已生成时间轴：" : "Timelines: ",
                      ne.timelines.map((c) => c.name).join(" / ")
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
const as = [
  { id: "tiktok", label: "TikTok" },
  { id: "instagram_reels", label: "Reels" },
  { id: "youtube_shorts", label: "Shorts" },
  { id: "youtube_16_9", label: "YT 16:9" }
];
function ss(n) {
  const a = Math.max(0, Math.min(1, n));
  return a < 0.35 ? `rgba(56, 189, 248, ${(0.14 + a * 0.8).toFixed(2)})` : a < 0.7 ? `rgba(245, 158, 11, ${(0.36 + a * 0.45).toFixed(2)})` : `rgba(239, 68, 68, ${(0.55 + a * 0.38).toFixed(2)})`;
}
function Qs({
  open: n,
  locale: a,
  project: t,
  boundProjectPath: l = null,
  hostAdapter: x,
  report: m,
  overlayOpen: r = !1,
  onToggleOverlay: v,
  onReportUpdated: _,
  onApplyUpdatedProject: C,
  onClose: R
}) {
  const [A, u] = s.useState("tiktok"), [F, N] = s.useState(!1), [L, V] = s.useState(null);
  s.useEffect(() => {
    if (!n) return;
    V(null);
    const E = (f) => {
      f.key === "Escape" && R();
    };
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, [n, R]);
  const $ = m?.retentionCurve ?? [], O = s.useMemo(() => {
    if ($.length === 0) return "";
    const E = Math.max(1, $.length - 1);
    return $.map((f, B) => {
      const ee = B / E * 300, ue = 74 - Math.max(0, Math.min(100, f.expectedRetentionPct)) / 100 * 66;
      return `${B === 0 ? "M" : "L"}${ee.toFixed(1)},${ue.toFixed(1)}`;
    }).join(" ");
  }, [$]);
  if (!n) return null;
  const w = m?.dualBrainGate, z = w?.brainA_cinematicAesthetic, H = w?.brainB_viralityAndAttention, i = w?.releaseVerdict ?? "BLOCKED_DUAL_BRAIN_GATE", D = m?.safeZoneCollisions ?? [], I = D.filter((E) => E.platform === A), j = m?.attentionHeatmap, U = async () => {
    if (!x?.evaluateViralityAndAttention) {
      V(a === "zh-CN" ? "当前桌面适配器未绑定双脑评估 IPC。" : "Dual-Brain IPC unavailable.");
      return;
    }
    N(!0), V(null);
    try {
      const E = await x.evaluateViralityAndAttention({
        ...l ? { projectPath: l } : {},
        timelineId: t.activeTimelineId,
        targetPlatforms: ["tiktok", "instagram_reels", "youtube_shorts", "youtube_16_9"],
        analysisMode: "local_zero_cost",
        hookFloor: 85,
        aestheticFloor: 90,
        exportHeatmapArtifact: !!l
      });
      if (E.ok) {
        const f = E;
        _?.(f), f.updatedProject && C?.(f.updatedProject, "Dual-Brain Virality Gate"), V(
          typeof f.summaryZh == "string" ? f.summaryZh : a === "zh-CN" ? "已完成双脑预检。" : "Dual-Brain Gate complete."
        );
      } else
        V(typeof E.messageZh == "string" ? E.messageZh : "Evaluation failed.");
    } catch (E) {
      V(E instanceof Error ? E.message : String(E));
    } finally {
      N(!1);
    }
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "aio-modal-backdrop",
      "data-testid": "virality-modal-backdrop",
      onClick: R,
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
          onClick: (E) => E.stopPropagation(),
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
                      background: w?.passed ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)",
                      color: w?.passed ? "#6ee7b7" : "#fca5a5",
                      border: `1px solid ${w?.passed ? "rgba(16, 185, 129, 0.55)" : "rgba(239, 68, 68, 0.55)"}`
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
                    onClick: v,
                    children: r ? a === "zh-CN" ? "隐藏画布叠层" : "Hide Stage Overlay" : a === "zh-CN" ? "显示画布叠层" : "Show Stage Overlay"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "dual-brain-run-btn",
                    disabled: F,
                    onClick: () => void U(),
                    children: F ? a === "zh-CN" ? "评估中…" : "Evaluating…" : a === "zh-CN" ? "运行双脑预检 ($0.00)" : "Run Dual-Brain Gate ($0.00)"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "virality-modal-close-btn",
                    onClick: R,
                    children: a === "zh-CN" ? "关闭" : "Close"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "#94a3b8" }, children: a === "zh-CN" ? "目标平台安全区：" : "Platform Safe-Zone:" }),
              as.map((E) => /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  "data-testid": `virality-platform-${E.id}`,
                  className: `btn btn-compact ${A === E.id ? "btn-primary" : "btn-secondary"}`,
                  onClick: () => u(E.id),
                  children: [
                    E.label,
                    D.some((f) => f.platform === E.id && f.severity === "blocking") ? " !" : ""
                  ]
                },
                E.id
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
                      /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, fontWeight: 700, color: z?.passed ? "#6ee7b7" : "#fca5a5" }, children: z ? `${z.score} / ${z.floor} (${z.gradeTier})` : "—" })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 11.5, color: "#cbd5e1" }, children: [
                      a === "zh-CN" ? `硬性否决: ${z?.hardVetoes ?? 0}` : `Hard Vetoes: ${z?.hardVetoes ?? 0}`,
                      z?.violationCodes?.length ? ` · ${z.violationCodes.join(", ")}` : ""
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
                      /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, fontWeight: 700, color: H?.passed ? "#6ee7b7" : "#fca5a5" }, children: H ? `${H.hookScore} / ${H.hookFloor}` : "—" })
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#cbd5e1" }, children: a === "zh-CN" ? `阻塞碰撞: ${H?.blockingSafeZoneCollisions ?? 0} · 均值留存: ${m?.retentionSummary?.averageRetentionPct ?? "—"}%` : `Blocking Collisions: ${H?.blockingSafeZoneCollisions ?? 0} · Avg Retention: ${m?.retentionSummary?.averageRetentionPct ?? "—"}%` })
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
                    $.length > 0 ? /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 300 84", width: "100%", height: "84", style: { display: "block" }, children: [
                      /* @__PURE__ */ e.jsx("line", { x1: "0", y1: "74", x2: "300", y2: "74", stroke: "#25324d", strokeWidth: "1" }),
                      /* @__PURE__ */ e.jsx("path", { d: O, fill: "none", stroke: "#38bdf8", strokeWidth: "2.2" }),
                      $.map((E, f) => {
                        const B = Math.max(1, $.length - 1), ee = f / B * 300, ue = 74 - E.expectedRetentionPct / 100 * 66, oe = E.dropRiskLevel === "high" ? "#ef4444" : E.dropRiskLevel === "medium" ? "#f59e0b" : "#10b981";
                        return /* @__PURE__ */ e.jsx("circle", { cx: ee, cy: ue, r: "3", fill: oe }, E.second);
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
                    j && j.values.length > 0 ? /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: `repeat(${j.gridWidth}, 1fr)`,
                          gap: 1,
                          background: "#070b14",
                          padding: 3,
                          borderRadius: 6
                        },
                        children: j.values.flatMap(
                          (E, f) => E.map((B, ee) => /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              style: { height: 8, background: ss(B), borderRadius: 1 }
                            },
                            `${f}-${ee}`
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
                  /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 }, children: a === "zh-CN" ? `平台安全区碰撞明细 (${A}: ${I.length} 项)` : `Safe-Zone Collisions (${A}: ${I.length})` }),
                  I.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#6ee7b7" }, children: a === "zh-CN" ? "0 处安全区阻塞碰撞。" : "0 safe-zone collisions detected." }) : /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: I.map((E, f) => /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      "data-testid": `virality-collision-${E.clipId}`,
                      style: {
                        fontSize: 11.5,
                        padding: "6px 8px",
                        borderRadius: 6,
                        background: E.severity === "blocking" ? "rgba(239, 68, 68, 0.14)" : "rgba(245, 158, 11, 0.14)",
                        border: `1px solid ${E.severity === "blocking" ? "rgba(239, 68, 68, 0.4)" : "rgba(245, 158, 11, 0.4)"}`
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { children: [
                          /* @__PURE__ */ e.jsx("strong", { children: E.clipId }),
                          " · ",
                          E.zoneId,
                          " · ",
                          E.startSec,
                          "s–",
                          E.endSec,
                          "s ·",
                          " ",
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            E.overlapAreaPct,
                            "% (",
                            E.severity,
                            ")"
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { style: { color: "#cbd5e1", marginTop: 2 }, children: E.fixSuggestion })
                      ]
                    },
                    `${E.clipId}-${E.zoneId}-${f}`
                  )) })
                ]
              }
            ),
            L && /* @__PURE__ */ e.jsx("div", { "data-testid": "virality-status-msg", style: { fontSize: 12, color: "#7dd3fc" }, children: L })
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
}, zt = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Zt(n, a) {
  const t = a && Object.hasOwn(zt, a) ? zt[a] : void 0;
  return n === void 0 || n > 100 || !t ? "报价未知" : `$${n}/${t}`;
}
const ns = [void 0, "video", "image", "audio", "3d"], nt = { limit: 5, includePricing: !0 }, is = Object.entries(oa).map(([n, a]) => `$${a.toFixed(2)}/s ${n}`).join(" · ");
function Ht({ endpointId: n }) {
  const a = gt(n);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: is }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        ra,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function os(n, a) {
  const t = a.endpointId;
  if (n.enabledModelIds.includes(t))
    return {
      enabledModelIds: n.enabledModelIds.filter((m) => m !== t),
      customFalEndpoints: n.customFalEndpoints.filter((m) => m.modelId !== t)
    };
  const l = Ft.some((m) => m.modelId === t) || n.customFalEndpoints.some((m) => m.modelId === t), x = {
    modelId: t,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: la(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...n.enabledModelIds, t],
    customFalEndpoints: l ? n.customFalEndpoints : [...n.customFalEndpoints, x]
  };
}
function rs({ search: n, modelPool: a, updateModelPool: t }) {
  const [l, x] = s.useState(""), [m, r] = s.useState(nt), [v, _] = s.useState(() => ({
    result: lt(nt),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: C } = v, [R, A] = s.useState(!1);
  return s.useEffect(() => {
    let u = !0;
    const F = n ?? lt;
    return A(!0), Promise.resolve().then(() => F(m)).catch(() => lt(m)).then((N) => {
      u && (_((L) => {
        const V = !!m.cursor && L.result.source === N.source, $ = new Set(V ? L.visitedCursors : []);
        m.cursor && $.add(m.cursor);
        const O = new Map(V ? L.result.models.map((z) => [z.endpointId, z]) : []);
        for (const z of N.models.slice(0, m.limit ?? 10)) O.set(z.endpointId, z);
        const w = N.hasMore && N.nextCursor && !$.has(N.nextCursor) ? N.nextCursor : null;
        return {
          result: { ...N, models: [...O.values()], nextCursor: w, hasMore: w !== null },
          visitedCursors: $
        };
      }), A(!1));
    }), () => {
      u = !1;
    };
  }, [m, n]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (u) => {
      u.preventDefault(), r({ ...nt, q: l.trim(), modality: m.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: ns.map((u) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${m.modality === u ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": m.modality === u,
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
          onChange: (u) => x(u.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: R ? "正在搜索…" : C.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      C.models.map((u) => {
        const F = a.enabledModelIds.includes(u.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${u.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: u.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: u.endpointId, children: u.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: xt[u.modality] }),
            u.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: u.licenseType }),
            !gt(u.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Zt(u.unitPriceUsd, u.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Ht, { endpointId: u.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(os(a, u)),
              children: F ? "移出" : "加入并启用"
            }
          )
        ] }) }, u.endpointId);
      }),
      !R && C.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    C.hasMore && C.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: R,
        onClick: () => r({ ...m, cursor: C.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function ls(n) {
  return n.ready ? "已就绪" : n.skillInstalled ? "仅 Skill 已装" : n.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function ds({ probe: n, copyText: a }) {
  const [t, l] = s.useState(0), [x, m] = s.useState(), [r, v] = s.useState();
  s.useEffect(() => {
    if (!n) return;
    let C = !0;
    return m(void 0), Promise.resolve().then(() => n()).then(
      (R) => {
        C && m(R.engines);
      },
      () => {
        C && m(null);
      }
    ), () => {
      C = !1;
    };
  }, [n, t]), s.useEffect(() => {
    if (!r) return;
    const C = setTimeout(() => v(void 0), 2e3);
    return () => clearTimeout(C);
  }, [r]);
  const _ = async (C) => {
    let R = !1;
    try {
      a ? R = await a(C) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(C), R = !0);
    } catch {
    }
    v({ copied: R });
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
          disabled: x === void 0,
          onClick: () => l((C) => C + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !n && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    n && x === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    da.map((C) => {
      const R = n ? x?.find(({ engineId: A }) => A === C.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: C.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: C.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          n && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${R?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: R ? ls(R) : x === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: C.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: C.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${C.engineId}`,
              "aria-label": `复制 ${C.displayName} 安装命令`,
              onClick: () => void _(C.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, C.engineId);
    }),
    !x?.some(({ ready: C }) => C) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ca }),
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
], pt = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, ht = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", cs = 6e4, Tt = /* @__PURE__ */ new Set([
  "fal",
  "runway",
  "flux",
  "kling"
]);
function us(n, a) {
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
function ms(n) {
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
function Js({
  open: n,
  locale: a,
  modelPoolConfig: t = ua,
  budgetGuard: l = Dt,
  costLedger: x = [],
  cycleSpentUsd: m,
  currentRunSpentUsd: r = 0,
  initialVaultRecords: v,
  initialEncryptionAvailable: _ = !1,
  onClose: C,
  onUpdateModelPool: R,
  onUpdateBudgetGuard: A,
  onListVaultSecrets: u,
  onSearchFalModels: F,
  onProbeExternalCodeVideoEngines: N,
  onCopyText: L,
  onUpsertVaultSecret: V,
  onDeleteVaultSecret: $,
  onVerifyVaultSecret: O,
  onFetchVaultProviderBalance: w,
  onVaultRecordsChange: z,
  onOpenOrcaDiagnostics: H
}) {
  const [i, D] = s.useState("fal"), [I, j] = s.useState(v ?? []), [U, E] = s.useState(
    _
  ), [f, B] = s.useState(""), [ee, ue] = s.useState(!1), [oe, J] = s.useState({}), [ie, me] = s.useState(!1), [W, re] = s.useState(null), ae = s.useRef(/* @__PURE__ */ new Set()), pe = s.useRef(I);
  pe.current = I;
  const ge = s.useRef({}), ve = s.useRef(
    /* @__PURE__ */ new Set()
  ), fe = s.useRef(!0), se = s.useRef(z);
  se.current = z;
  const M = !!(u && V), q = M && U;
  s.useEffect(() => (fe.current = !0, () => {
    fe.current = !1, ve.current.clear();
  }), []);
  const Ce = (p) => {
    const Q = (ge.current[p] ?? 0) + 1;
    return ge.current[p] = Q, Q;
  }, je = (p, Q) => {
    J((te) => {
      if (!!te[p] === Q) return te;
      if (!Q) {
        const ce = { ...te };
        return delete ce[p], ce;
      }
      return { ...te, [p]: !0 };
    });
  }, [ke, Ae] = s.useState(!1), [S, ne] = s.useState(""), [de, Ne] = s.useState(""), [he, ze] = s.useState(
    "video"
  ), [_e, Se] = s.useState("0.28"), [le, K] = s.useState(
    null
  ), [xe, Ie] = s.useState(
    l.runCostCapUsd.toFixed(2)
  ), [Ee, c] = s.useState(
    l.projectCostCapUsd.toFixed(2)
  ), [h, G] = s.useState(
    l.cycleCostCapUsd.toFixed(2)
  ), [be, Me] = s.useState(
    l.cyclePeriod
  ), [Re, Oe] = s.useState(null), [b, P] = s.useState(
    t.allowAllProviderModels === !1
  ), k = t.allowAllProviderModels !== !1;
  s.useEffect(() => {
    P(!k);
  }, [k]), s.useEffect(() => {
    Ie(l.runCostCapUsd.toFixed(2)), c(l.projectCostCapUsd.toFixed(2)), G(l.cycleCostCapUsd.toFixed(2)), Me(l.cyclePeriod);
  }, [
    l.runCostCapUsd,
    l.projectCostCapUsd,
    l.cycleCostCapUsd,
    l.cyclePeriod
  ]), s.useEffect(() => {
    if (!n) {
      me(!1), ae.current.clear(), ve.current.clear();
      for (const Q of Mt)
        Ce(Q.id);
      J({});
      return;
    }
    if (!u) {
      me(!0);
      return;
    }
    let p = !0;
    return me(!1), u().then((Q) => {
      p && (E(Q.encryptionAvailable), j(Q.records), se.current?.(Q.records));
    }).catch(() => {
    }).finally(() => {
      p && me(!0);
    }), () => {
      p = !1;
    };
  }, [n, u]);
  const Y = (p, Q) => {
    j((te) => {
      const ce = te.find((y) => y.providerId === p), Te = Q(ce), d = Te ? [...te.filter((y) => y.providerId !== p), Te] : te.filter((y) => y.providerId !== p);
      return queueMicrotask(() => {
        se.current?.(d);
      }), d;
    });
  }, g = I.find(
    (p) => p.providerId === i
  ), X = g?.verifyStatus ?? "", we = g?.lastVerifiedAtIso ?? "";
  s.useEffect(() => {
    if (!n || !ie || !w || !Tt.has(i) || ve.current.has(i)) return;
    const p = pe.current.find(
      (y) => y.providerId === i
    );
    if (!p || p.verifyStatus !== "ok") return;
    const Q = p.lastBalance?.checkedAtIso ? Date.parse(p.lastBalance.checkedAtIso) : Number.NaN;
    if (!!p.lastBalance && Number.isFinite(Q) && Date.now() - Q <= cs) return;
    const ce = `${i}:${p.lastVerifiedAtIso ?? ""}`;
    if (ae.current.has(ce)) return;
    ae.current.add(ce);
    const Te = i, d = Ce(Te);
    je(Te, !0), Promise.resolve().then(() => w(Te)).then((y) => {
      if (!fe.current || ge.current[Te] !== d)
        return;
      const Z = y.lastBalance ?? y.balance;
      Y(Te, (ye) => y.record ? y.record : ye ? { ...ye, lastBalance: Z } : null);
    }).catch(() => {
    }).finally(() => {
      fe.current && ge.current[Te] === d && je(Te, !1);
    });
  }, [
    n,
    ie,
    i,
    X,
    we,
    w
  ]);
  const $e = s.useMemo(
    () => ma(
      t.customFalEndpoints,
      Ft
    ),
    [t.customFalEndpoints]
  ), Fe = s.useMemo(
    () => pa(x),
    [x]
  ), Ve = Math.max(m ?? 0, Fe), Ze = s.useMemo(
    () => ha({
      budgetGuard: l,
      runSpentUsd: r,
      projectSpentUsd: Fe,
      cycleSpentUsd: Ve
    }),
    [l, r, Fe, Ve]
  );
  if (!n) return null;
  const De = I.find((p) => p.providerId === i) ?? null, Ke = async () => {
    if (!u) return;
    const p = await u();
    E(p.encryptionAvailable), j(p.records), se.current?.(p.records);
  }, qe = async (p = i) => {
    if (!w || ve.current.has(p)) return;
    ve.current.add(p);
    const Q = pe.current.find(
      (ce) => ce.providerId === p
    );
    Q && ae.current.add(
      `${p}:${Q.lastVerifiedAtIso ?? ""}`
    );
    const te = Ce(p);
    je(p, !0);
    try {
      const ce = await w(p);
      if (!fe.current || ge.current[p] !== te)
        return;
      const Te = ce.lastBalance ?? ce.balance;
      Y(p, (d) => ce.record ? ce.record : d ? { ...d, lastBalance: Te } : null);
    } catch {
    } finally {
      ve.current.delete(p), fe.current && ge.current[p] === te && je(p, !1);
    }
  }, Qe = async () => {
    if (!q || !V) return;
    const p = f.trim();
    if (!p) {
      re("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    ue(!0), re(null);
    try {
      const Q = await V({
        providerId: i,
        rawApiKey: p
      });
      B(""), re(Q.messageZh), Q.ok && Q.record ? Y(Q.record.providerId, () => Q.record) : await Ke();
    } finally {
      ue(!1);
    }
  }, Je = async () => {
    if (!O) {
      re("当前预览环境未连接连通性测试通道。");
      return;
    }
    ue(!0), re(null);
    try {
      const p = await O(i);
      re(p.messageZh);
      const Q = p.record?.lastBalance ?? p.lastBalance;
      if (p.record) {
        const te = Q ? { ...p.record, lastBalance: Q } : p.record;
        Y(te.providerId, () => te);
      } else
        await Ke();
      p.ok && !Q && w && Tt.has(i) && await qe(i);
    } finally {
      ue(!1);
    }
  }, et = async () => {
    if ($) {
      ue(!0), re(null);
      try {
        await $(i), Y(i, () => null), B(""), re(`已清除 ${i} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        ue(!1);
      }
    }
  }, Ue = (p) => {
    const te = t.enabledModelIds.includes(p) ? t.enabledModelIds.filter((ce) => ce !== p) : [...t.enabledModelIds, p];
    R({ enabledModelIds: te });
  }, Pe = () => {
    K(null);
    const p = S.trim().toLowerCase();
    if (!ba(p)) {
      K(
        `端点 ID 格式需为 ${ht}。`
      );
      return;
    }
    const Q = Number(_e);
    if (!Number.isFinite(Q) || Q < 0 || Q > 100) {
      K("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const te = xa.parse({
      modelId: p,
      displayName: de.trim() || `自定义 · ${p}`,
      modality: he,
      isCustomEndpoint: !0,
      supportsImageToVideo: he === "video",
      estimatedUnitCostUsd: Q,
      typicalLatencySec: he === "video" ? 30 : 6,
      strengthTags: he === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), ce = [
      ...t.customFalEndpoints.filter(
        (d) => d.modelId !== te.modelId
      ),
      te
    ], Te = t.enabledModelIds.includes(te.modelId) ? t.enabledModelIds : [...t.enabledModelIds, te.modelId];
    R({
      customFalEndpoints: ce,
      enabledModelIds: Te
    }), ne(""), Ne(""), Ae(!1);
  }, Le = (p) => {
    R(p === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : p === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ye = () => {
    const p = Number(xe), Q = Number(Ee), te = Number(h), ce = ga.safeParse({
      ...l,
      runCostCapUsd: p,
      projectCostCapUsd: Q,
      cycleCostCapUsd: te,
      cyclePeriod: be,
      autoFallbackToAskOnCap: !0
    });
    if (!ce.success) {
      Oe({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    A(ce.data), Oe({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${ce.data.runCostCapUsd.toFixed(2)} / 工程 $${ce.data.projectCostCapUsd.toFixed(2)} / ${pt[ce.data.cyclePeriod]} $${ce.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Xe = t.defaultDispatchMode === "single" ? "single" : t.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", He = [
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
              onClick: C,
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
                      className: `ovs-vault-hw-badge ${q ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: M ? U ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                M && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Mt.map((p) => {
                    const Q = I.find((te) => te.providerId === p.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": i === p.id,
                        "data-testid": `vault-provider-tab-${p.id}`,
                        className: `ovs-provider-tab ${i === p.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          D(p.id), B(""), re(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: p.labelZh }),
                          Q && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      p.id
                    );
                  }) }),
                  (() => {
                    const p = us(
                      i,
                      De
                    ), Q = !!oe[i], te = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${p.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: p.hintZh,
                          children: Q ? "查询余额中…" : p.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !w || ee || Q,
                          onClick: () => void qe(),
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
                                const ce = ms(
                                  De.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${ce.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: ce.text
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
                      De?.lastBalance?.status === "permission_required" && p.hintZh && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-vault-balance-hint",
                          "data-testid": "vault-balance-hint",
                          children: p.hintZh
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
                        value: f,
                        disabled: !q || ee,
                        onChange: (p) => B(p.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !q || ee,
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
                        disabled: !O || ee,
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
                        disabled: !$ || ee || !De,
                        onClick: () => void et(),
                        children: "清除"
                      }
                    )
                  ] }),
                  W && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: W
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
                          "aria-pressed": k,
                          className: `ovs-mode-pill ${k ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => R({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !k,
                          className: `ovs-mode-pill ${k ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => R({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                k && /* @__PURE__ */ e.jsx(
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
                        onChange: (p) => R({
                          preferMotionGraphicForGraphics: p.target.checked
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
                      ].map((p) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${p.id}`,
                          className: `ovs-mode-pill ${Xe === p.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Le(p.id),
                          children: p.label
                        },
                        p.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "details",
                  {
                    className: "ovs-model-catalog-details",
                    "data-testid": "model-pool-catalog-details",
                    open: b,
                    onToggle: (p) => P(p.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        $e.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: $e.map((p) => {
                        const Q = gt(p.modelId), te = t.enabledModelIds.includes(
                          p.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${te ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${p.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: te,
                                  onChange: () => Ue(p.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: p.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    xt[p.modality],
                                    p.isCustomEndpoint ? " · 自定义" : ""
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                                  /* @__PURE__ */ e.jsx(
                                    "code",
                                    {
                                      className: "ovs-model-endpoint-id",
                                      title: p.modelId,
                                      children: p.modelId
                                    }
                                  ),
                                  !Q && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Zt(
                                      p.unitPriceUsd ?? p.estimatedUnitCostUsd ?? void 0,
                                      p.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    p.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Ht, { endpointId: p.modelId })
                              ] })
                            ]
                          },
                          p.modelId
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
                        Ae((p) => !p), K(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: k ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
                ] }),
                ke && /* @__PURE__ */ e.jsxs(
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
                          value: S,
                          onChange: (p) => ne(p.target.value)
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
                          onChange: (p) => Ne(p.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: he,
                          onChange: (p) => ze(p.target.value),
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
                          value: _e,
                          onChange: (p) => Se(p.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Pe,
                          children: "确认添加"
                        }
                      ),
                      le && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: le })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            rs,
            {
              search: F,
              modelPool: t,
              updateModelPool: R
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
                      children: ["daily", "weekly", "monthly"].map((p) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${p}`,
                          className: `ovs-mode-pill ${be === p ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Me(p),
                          children: pt[p]
                        },
                        p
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
                        value: xe,
                        onChange: (p) => Ie(p.target.value)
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
                        value: Ee,
                        onChange: (p) => c(p.target.value)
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
                        onChange: (p) => G(p.target.value)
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
                Re && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Re.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Re.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: He.map(({ key: p, labelZh: Q, usage: te }) => {
                  const ce = Math.min(100, Math.round(te.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${p}`,
                      "data-tone": te.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: Q }),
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
                            style: { width: `${ce}%` }
                          }
                        ) })
                      ]
                    },
                    p
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(ds, { probe: N, copyText: L }),
          H && /* @__PURE__ */ e.jsxs(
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
                    onClick: H,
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
function en({
  open: n,
  locale: a,
  discoveredBots: t,
  defaultResponderBotId: l,
  probeDurationMs: x,
  refreshing: m = !1,
  statusMessage: r = null,
  statusTone: v = "info",
  handoffPromptText: _ = null,
  autoExpandPrompt: C = !1,
  hostOffline: R = !1,
  mcpInstallFailedBotIds: A,
  onClose: u,
  onRefresh: F,
  onAuthorizeBot: N,
  onEnsureBotVideoStudioMcp: L,
  onSetDefaultLead: V,
  onProposeNewBot: $,
  onCopyPrompt: O,
  onOpenRoleSoulEditor: w
}) {
  const [z, H] = s.useState(!1), [i, D] = s.useState(!1), [I, j] = s.useState(C), [U, E] = s.useState(C);
  C && !U ? (E(!0), j(!0)) : !C && U && E(!1);
  const [f, B] = s.useState("idle"), [ee, ue] = s.useState("VideoDirectorBot"), [oe, J] = s.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  ), ie = s.useRef(/* @__PURE__ */ new Set()), [me, W] = s.useState(
    () => /* @__PURE__ */ new Set()
  ), [re, ae] = s.useState(null);
  s.useEffect(() => {
    ae(null);
  }, [r, n]);
  const pe = A instanceof Set ? A : new Set(A ?? []), ge = (S) => {
    if (ie.current.has(S.botId))
      return;
    const ne = S.isRemoteHost && S.server?.serverTargetKind === "server" && S.server.on ? S.server.on : "local";
    if (!L) {
      N(S.botId, "bind", !0);
      return;
    }
    ae(null), ie.current.add(S.botId), W(new Set(ie.current)), Promise.resolve(L(S.botId, ne)).catch((de) => {
      ae(
        de instanceof Error && de.message ? de.message : "重装 MCP 失败"
      );
    }).finally(() => {
      ie.current.delete(S.botId), W(new Set(ie.current));
    });
  };
  if (s.useEffect(() => {
    B("idle");
  }, [_]), !n) return null;
  const ve = Array.isArray(t) ? t : [], fe = ve.filter((S) => S.origin === "orca_real_bot"), se = fe.filter(
    (S) => S.linkState === "linked_ready" || S.linkState === "needs_mcp_setup"
  ), M = fe.filter(
    (S) => S.linkState === "capable_unbound"
  ), q = fe.filter(
    (S) => S.linkState === "unrelated_hidden"
  ), Ce = ve.filter(
    (S) => S.origin === "builtin_local_perspective"
  ), je = (S) => {
    S.preventDefault();
    const ne = ee.trim(), de = oe.trim();
    !ne || !de || (B("idle"), $(ne, de));
  }, ke = async () => {
    if (!_ || !O) return;
    let S = !1;
    try {
      S = !!await O(_);
    } catch {
      S = !1;
    }
    S ? B("copied") : (B("failed"), j(!0));
  }, Ae = (S) => {
    const ne = S.hostLabel ?? (S.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${S.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${S.botId}`,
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
      "aria-label": a === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: a === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "自动发现本机及已配对主机上的视频协作 Bot，其他项目 Bot 默认折叠隔离" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-drawer-head-actions", children: [
            x !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(x),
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
                onClick: F,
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
        (re ?? r) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${re ? "error" : v}`,
            role: (re ? "error" : v) === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": re ? "error" : v,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: re ?? r }),
              _ && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": I,
                    onClick: () => j((S) => !S),
                    children: I ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                I && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: _
                    }
                  ),
                  O && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: f === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": f,
                      onClick: () => {
                        ke();
                      },
                      children: f === "copied" ? "已重新复制 ✓" : f === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: se.length })
                ] }),
                se.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: Ce.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: se.map((S) => {
                  const ne = S.botId === l, de = pe.has(S.botId), Ne = R || S.linkState === "needs_mcp_setup" || de, he = me.has(S.botId), ze = S.linkState === "linked_ready" && !S.paused && !Ne;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${S.botId}`,
                      "data-link-state": S.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ze ? "dot-ok" : S.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                              Ae(S),
                              ne && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              S.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              !Ne && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-signal-tag",
                                  "data-testid": `manage-bot-mcp-ready-${S.botId}`,
                                  children: "视频工具 MCP 已自动就绪"
                                }
                              ),
                              Ne && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-state-badge ovs-state-error",
                                  "data-testid": `manage-bot-mcp-failed-${S.botId}`,
                                  children: R ? "主机离线 · MCP 待重装" : "MCP 安装未就绪"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          S.linkState === "linked_ready" && !ne && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${S.botId}`,
                              onClick: () => V(S.botId),
                              children: "设为默认"
                            }
                          ),
                          Ne && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-reinstall-mcp-${S.botId}`,
                              disabled: he,
                              onClick: () => ge(S),
                              children: he ? "重装中…" : "重装 MCP"
                            }
                          ),
                          w && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${S.botId}`,
                              onClick: () => w(S.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${S.botId}`,
                              onClick: () => N(S.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    S.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: M.length })
                ] }),
                M.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: M.map((S) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${S.botId}`,
                    "data-link-state": S.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                            Ae(S),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: S.signals.hasVideoStudioMcp ? "视频工具已就绪" : S.signals.installedOvsSkills.length > 0 ? `含 ${S.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${S.botId}`,
                          onClick: () => N(
                            S.botId,
                            "bind",
                            !0
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  S.botId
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
                    "aria-expanded": z,
                    onClick: () => H((S) => !S),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        q.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: z ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                z && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: q.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : q.map((S) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${S.botId}`,
                        "data-link-state": S.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                                Ae(S),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${S.botId}`,
                              onClick: () => N(S.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      S.botId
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
            onSubmit: je,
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
                    onChange: (S) => ue(S.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: oe,
                    onChange: (S) => J(S.target.value)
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
                    onClick: () => D(!1),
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
              onClick: () => D(!0),
              children: "新建专属 Bot（复制指令并打开 Orca）"
            }
          ),
          w && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-headless-client-team-btn",
              onClick: () => w(void 0, "create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }) })
      ] })
    }
  );
}
const ps = Object.freeze([]), $t = Object.freeze({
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
function hs(n) {
  return n.hasVideoStudioMcp || n.installedOvsSkills.length > 0 || !!n.soulCapabilityTag || n.linkState === "linked_ready" || n.linkState === "capable_unbound" || n.linkState === "needs_mcp_setup";
}
function bs(n) {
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
function We(n, a, t) {
  if (a.length === 0) return "";
  if (t && a.includes(t))
    return t;
  const l = new Set(a), x = n.filter((m) => l.has(m.botId));
  return x.find((m) => m.hasVideoStudioMcp)?.botId ?? x[0]?.botId ?? a[0] ?? "";
}
function it(n) {
  return n.filter((a) => !a.isRemoteHost && hs(a)).map((a) => a.botId);
}
function tn({
  open: n,
  initialTab: a = "import-group",
  locale: t,
  provisioningMode: l,
  existingGroups: x,
  discoveredBots: m = ps,
  loadingGroups: r = !1,
  busy: v = !1,
  provisioningResult: _ = null,
  statusMessage: C = null,
  statusTone: R = "info",
  errorMessage: A = null,
  autoExpandPrompt: u = !1,
  onClose: F,
  onRefreshGroups: N,
  onImportGroup: L,
  onProvisionTemplate: V,
  onRefreshTemplateStatus: $,
  onCopyGuidedSetup: O
}) {
  const w = s.useMemo(
    () => x.filter((d) => d.groupKind !== "custom_bots"),
    [x]
  ), z = s.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const y of m)
      y.origin === "orca_real_bot" && !d.has(y.botId) && d.set(y.botId, bs(y));
    for (const y of x)
      for (const Z of y.members)
        d.has(Z.botId) || d.set(Z.botId, Z);
    return Array.from(d.values());
  }, [m, x]), H = w.length > 0, i = w.find((d) => d.isVideoStudioCapable !== !1) ?? w[0] ?? null, [D, I] = s.useState(a), [j, U] = s.useState(
    () => H ? "orca-group" : "custom-bots"
  ), [E, f] = s.useState(!1), [B, ee] = s.useState("all"), [ue, oe] = s.useState(
    () => i?.groupId ?? ""
  ), [J, ie] = s.useState(
    () => H && i ? i.members.map((d) => d.botId) : it(z)
  ), [me, W] = s.useState(() => {
    const d = H && i ? i.members.map((Z) => Z.botId) : it(z), y = H && i ? i.members : z;
    return We(y, d, "");
  }), [re, ae] = s.useState(!1), [pe, ge] = s.useState(""), [ve, fe] = s.useState("ai-ad-4bot-crew"), se = s.useMemo(
    () => tt.find(
      (d) => d.templateId === ve
    ) ?? tt[0],
    [ve]
  ), [M, q] = s.useState(
    se.defaultGroupName
  ), [Ce, je] = s.useState(""), [ke, Ae] = s.useState(
    () => se.members.map((d) => d.roleKey)
  ), [S, ne] = s.useState(
    () => Object.fromEntries(
      se.members.map((d) => [d.roleKey, d.defaultName])
    )
  ), [de, Ne] = s.useState(
    () => se.members.find((d) => d.isDefaultLead)?.roleKey ?? se.members[0].roleKey
  ), [he, ze] = s.useState(!1), [_e, Se] = s.useState(u), [le, K] = s.useState(u);
  u && !le ? (K(!0), Se(!0)) : !u && le && K(!1);
  const [xe, Ie] = s.useState(
    "idle"
  );
  s.useEffect(() => {
    n && (I(a), f(!1));
  }, [n, a]);
  const Ee = s.useMemo(() => {
    const d = w.map((Z) => `${Z.groupId}:${Z.members.map((ye) => ye.botId).join(",")}`).join("|"), y = z.map((Z) => Z.botId).join(",");
    return `${d}::${y}`;
  }, [w, z]);
  s.useEffect(() => {
    if (!E) {
      const d = w.length > 0 ? "orca-group" : "custom-bots";
      if (U(d), d === "orca-group") {
        const y = w.find((Z) => Z.groupId === ue) ?? w.find((Z) => Z.isVideoStudioCapable !== !1) ?? w[0];
        if (y) {
          oe(y.groupId);
          const Z = y.members.map((ye) => ye.botId);
          ie(Z), W(
            (ye) => We(y.members, Z, ye)
          );
        }
      } else {
        const y = it(z);
        ie(y), W(
          (Z) => We(z, y, Z)
        );
      }
    }
  }, [Ee, E]);
  const c = (d) => {
    const y = tt.find(
      (Z) => Z.templateId === d
    );
    y && (fe(y.templateId), q(y.defaultGroupName), Ae(y.members.map((Z) => Z.roleKey)), ne(
      Object.fromEntries(y.members.map((Z) => [Z.roleKey, Z.defaultName]))
    ), Ne(
      y.members.find((Z) => Z.isDefaultLead)?.roleKey ?? y.members[0].roleKey
    ), Ie("idle"));
  }, h = (d) => {
    Ae((y) => {
      if (y.includes(d)) {
        if (y.length <= 1) return y;
        const Z = y.filter((ye) => ye !== d);
        return de === d && Z[0] && Ne(Z[0]), Z;
      }
      return [...y, d];
    });
  };
  if (!n) return null;
  const G = w.filter(
    (d) => d.isVideoStudioCapable !== !1
  ), be = w.filter(
    (d) => d.isVideoStudioCapable === !1
  ), Me = pe.trim().toLowerCase(), Re = Me ? be.map((d) => ({
    ...d,
    members: d.members.filter(
      (y) => y.displayName.toLowerCase().includes(Me) || y.specialtySummary.toLowerCase().includes(Me)
    )
  })).filter(
    (d) => d.name.toLowerCase().includes(Me) || d.members.length > 0
  ) : be, Oe = G.length > 0 ? re ? [...G, ...Re] : G : re ? Re : [], b = Oe.find((d) => d.groupId === ue) ?? Oe[0] ?? null, P = (d) => {
    if (f(!0), U(d), d === "custom-bots") {
      const y = it(z);
      ie(y), W(We(z, y, ""));
    } else if (b) {
      const y = b.members.map((Z) => Z.botId);
      ie(y), W(We(b.members, y, ""));
    }
  }, k = (d) => {
    oe(d.groupId);
    const y = d.members.map((Z) => Z.botId);
    ie(y), W(We(d.members, y, ""));
  }, Y = j === "orca-group" ? b?.members ?? [] : z, g = j === "custom-bots" && B === "local" ? z.filter((d) => !d.isRemoteHost) : Y, X = new Set(J), we = Y.filter(
    (d) => X.has(d.botId)
  ), $e = we.length, Fe = Y.length, Ve = Y.some((d) => !d.isRemoteHost), Ze = Y.some((d) => d.isRemoteHost === !0), De = Ve && Ze, Ke = (d) => {
    ie((y) => {
      const Z = y.includes(d), ye = Z ? y.filter((o) => o !== d) : [...y, d];
      return Z && me === d ? W(We(Y, ye, "")) : !Z && !me && W(d), ye;
    });
  }, qe = (d) => {
    ie((y) => y.includes(d) ? y : [...y, d]), W(d);
  }, Qe = () => {
    const d = g.map((y) => y.botId);
    ie((y) => {
      const Z = Array.from(/* @__PURE__ */ new Set([...y, ...d]));
      return W(
        (ye) => We(Y, Z, ye)
      ), Z;
    });
  }, Je = () => {
    ie([]), W("");
  }, et = () => {
    const d = Y.filter((y) => !y.isRemoteHost).map((y) => y.botId);
    ie(d), W(
      (y) => We(Y, d, y)
    );
  }, Ue = () => {
    if ($e === 0) return;
    const d = we.map((Z) => Z.botId), y = me && d.includes(me) ? me : d[0] ?? null;
    if (j === "orca-group" && b) {
      L({
        groupId: b.groupId,
        groupName: b.name,
        memberBotIds: d,
        defaultResponderBotId: y
      });
      return;
    }
    L({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: d,
      defaultResponderBotId: y
    });
  }, Pe = () => {
    const d = {};
    for (const Z of ke) {
      const ye = (S[Z] ?? "").trim();
      ye && (d[Z] = ye);
    }
    const y = Ce.trim();
    Ie("idle"), V({
      templateId: se.templateId,
      groupName: M.trim() || se.defaultGroupName,
      selectedRoleKeys: [...ke],
      memberNameOverrides: d,
      defaultLeadRoleKey: de,
      ...y ? { worktreeSelector: y } : {}
    });
  }, Le = () => {
    const d = se.members.filter((y) => ke.includes(y.roleKey)).map((y) => ({
      roleKey: y.roleKey,
      requestedName: (S[y.roleKey] ?? y.defaultName).trim(),
      isDefaultLead: y.roleKey === de
    }));
    $({
      templateId: se.templateId,
      groupName: M.trim() || se.defaultGroupName,
      memberRequests: d
    });
  }, Ye = _?.botPromptText ?? _?.guidedGroupSetupPayload?.starterPromptZh ?? null, Xe = async () => {
    if (!Ye || !O) return;
    let d = !1;
    try {
      d = !!await O(Ye);
    } catch {
      d = !1;
    }
    d ? Ie("copied") : (Ie("failed"), Se(!0));
  }, He = _?.memberStatuses ?? [], p = He.filter(
    (d) => d.state === "ready_linked" || d.state === "created_missing_mcp"
  ).length, Q = He.length, te = w.length === 0 && z.length === 0, ce = v ? "正在接入本工程…" : j === "orca-group" && b ? `导入「${b.name}」（${$e} 位成员）` : `接入已选 ${$e} 位 Bot`, Te = (d) => /* @__PURE__ */ e.jsxs(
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
            $e,
            " / ",
            Fe,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: g.map((y) => {
          const Z = X.has(y.botId), ye = Z && y.botId === me, o = y.hostLabel ?? (y.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${Z ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${y.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${y.botId}`,
                      "aria-label": `选择 ${y.displayName}`,
                      checked: Z,
                      onChange: () => Ke(y.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${y.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: y.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${y.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${y.botId}`,
                          children: o
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${y.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: y.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: y.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ye ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${y.botId}`,
                    "aria-pressed": ye,
                    onClick: () => qe(y.botId),
                    children: ye ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            y.botId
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
              onClick: F,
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
              "aria-selected": D === "import-group",
              className: `ovs-wizard-tab-btn ${D === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => I("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": D === "create-template",
              className: `ovs-wizard-tab-btn ${D === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => I("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        C && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${R}`,
            role: R === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": R,
            children: C
          }
        ),
        A && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: A
          }
        ),
        D === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${j === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": j === "orca-group",
                          onClick: () => P("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${j === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": j === "custom-bots",
                          onClick: () => P("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  j === "orca-group" && be.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    re && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: pe,
                        onChange: (d) => ge(d.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": re,
                        onClick: () => ae((d) => !d),
                        children: re ? "收起其他项目群组" : `展开其他项目群组 (${be.length})`
                      }
                    )
                  ] }),
                  j === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${B === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": B === "local",
                            onClick: () => ee("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${B === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": B === "all",
                            onClick: () => ee("all"),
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
                      onClick: N,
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
                        onClick: () => I("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : j === "orca-group" ? Oe.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      z.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => P("custom-bots"),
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
                    children: Oe.map((d) => {
                      const y = b?.groupId === d.groupId, Z = d.hostLabel ?? (d.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${y ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${d.groupId}`,
                          "aria-pressed": y,
                          onClick: () => k(d),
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
                b && Te(`成员勾选：${b.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: v || !b || $e === 0,
                    onClick: Ue,
                    children: ce
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                Te("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: v || $e === 0,
                    onClick: Ue,
                    children: ce
                  }
                ) })
              ] })
            ]
          }
        ),
        D === "create-template" && /* @__PURE__ */ e.jsxs(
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
                    const y = d.templateId === se.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${y ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${d.templateId}`,
                        "aria-pressed": y,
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
                  "aria-expanded": he,
                  onClick: () => ze((d) => !d),
                  children: he ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              he && /* @__PURE__ */ e.jsxs(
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
                            value: M,
                            onChange: (d) => q(d.target.value),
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
                            value: Ce,
                            onChange: (d) => je(d.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: se.members.map((d) => {
                      const y = ke.includes(d.roleKey), Z = d.roleKey === de;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${y ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${d.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${d.roleKey}`,
                                checked: y,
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
                                    disabled: !y,
                                    value: S[d.roleKey] ?? d.defaultName,
                                    onChange: (ye) => ne((o) => ({
                                      ...o,
                                      [d.roleKey]: ye.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !y,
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
                    disabled: v || ke.length === 0,
                    onClick: Pe,
                    children: v ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: v,
                    onClick: Le,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              He.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            p,
                            " / ",
                            Q
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: He.map((d) => {
                      const y = $t[d.state] ?? $t.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${d.roleKey}`,
                          "data-approval-state": d.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: d.isDefaultLead ? `★ ${d.displayName}` : d.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${y.cls}`, children: y.label })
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
                    "aria-expanded": _e,
                    onClick: () => Se((d) => !d),
                    children: _e ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                _e && /* @__PURE__ */ e.jsxs(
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
                          className: xe === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": xe,
                          onClick: () => {
                            Xe();
                          },
                          children: xe === "copied" ? "已重新复制 ✓" : xe === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function an({
  open: n,
  locale: a,
  initialTab: t = "soul",
  bots: l,
  activeBotId: x = null,
  environmentId: m = "local",
  initialSoulState: r = null,
  onClose: v,
  onReadLocalBotSoul: _,
  onSaveLocalBotSoul: C,
  onMutateBotTools: R,
  onCreateClientHostedTeam: A
}) {
  const [u, F] = s.useState(t), [N, L] = s.useState(
    x ?? l[0]?.botId ?? ""
  ), [V, $] = s.useState(
    r
  ), [O, w] = s.useState(
    r?.editableBody ?? ""
  ), [z, H] = s.useState(
    r?.installedSkills ?? []
  ), [i, D] = s.useState(
    r?.hasVideoStudioMcp ?? !1
  ), [I, j] = s.useState(!1), [U, E] = s.useState(null), [f, B] = s.useState(null), [ee, ue] = s.useState("OVS 创作团队"), [oe, J] = s.useState("ovs-creative-team"), [ie, me] = s.useState("video-director"), [W, re] = s.useState("分镜导演"), [ae, pe] = s.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (s.useEffect(() => {
    F(t);
  }, [t]), s.useEffect(() => {
    x && L(x);
  }, [x]), s.useEffect(() => {
    if (!(!n || u !== "soul" || !N || !_)) {
      if (r && r.botId === N) {
        $(r), w(r.editableBody), H(r.installedSkills), D(r.hasVideoStudioMcp);
        return;
      }
      j(!0), B(null), _({ botId: N, environmentId: m }).then((M) => {
        $(M), w(M.editableBody), H(M.installedSkills), D(M.hasVideoStudioMcp), !M.ok && M.error && B(M.error);
      }).catch((M) => {
        B(M instanceof Error ? M.message : String(M));
      }).finally(() => j(!1));
    }
  }, [n, u, N, m, _, r]), !n) return null;
  const ge = at(O), ve = async (M) => {
    if (M.preventDefault(), B(null), E(null), ge) {
      B(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (st(O) || Nt(O)) {
      B(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!V || !C)) {
      j(!0);
      try {
        const q = await C({
          botId: V.botId,
          editableBody: O,
          expectedRedLinesSha256: V.redLinesSha256,
          enabledSkills: z
        });
        q.ok ? E(q.messageZh) : B(q.messageZh);
      } catch (q) {
        B(q instanceof Error ? q.message : String(q));
      } finally {
        j(!1);
      }
    }
  }, fe = async () => {
    if (!(!N || !R)) {
      j(!0), B(null), E(null);
      try {
        const q = await R({
          environmentId: m,
          botId: N,
          action: i ? "rm" : "add",
          toolName: "video-studio"
        });
        q.ok ? (D(q.hasVideoStudioMcp), E(q.messageZh)) : B(q.messageZh);
      } catch (M) {
        B(M instanceof Error ? M.message : String(M));
      } finally {
        j(!1);
      }
    }
  }, se = async (M) => {
    if (M.preventDefault(), B(null), E(null), at(ee) || at(W) || at(ae)) {
      B("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (st(ee) || st(W) || st(ae) || Nt(ae)) {
      B("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (A) {
      j(!0);
      try {
        const q = await A({
          teamId: oe.trim(),
          teamName: ee.trim(),
          environmentId: m,
          roles: [
            {
              roleSlug: ie.trim(),
              displayName: W.trim(),
              purpose: ae.trim(),
              skills: jt.map((Ce) => Ce.skillId)
            }
          ]
        });
        q.ok ? E(q.messageZh) : B(q.error ?? q.messageZh);
      } catch (q) {
        B(q instanceof Error ? q.message : String(q));
      } finally {
        j(!1);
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
              onClick: v,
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
              onClick: () => F("soul"),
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
              onClick: () => F("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        U && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: U }),
        f && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: f }),
        u === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (M) => void ve(M), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: N,
                onChange: (M) => L(M.target.value),
                children: l.map((M) => /* @__PURE__ */ e.jsxs("option", { value: M.botId, children: [
                  M.displayName,
                  " (",
                  M.botId,
                  ")"
                ] }, M.botId))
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
                disabled: I || !R,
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
                value: O,
                onChange: (M) => w(M.target.value)
              }
            )
          ] }),
          ge && /* @__PURE__ */ e.jsx(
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
              /* @__PURE__ */ e.jsx("code", { children: V?.redLinesSha256.slice(0, 12) || "—" })
            ] }),
            /* @__PURE__ */ e.jsx("pre", { className: "ovs-guided-prompt-pre", children: V?.lockedRedLines || "（当前 SOUL.md 未声明 ## Red Lines 区块）" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-skills-grid", "data-testid": "soul-skills-toggles", children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Video Studio 技能开关" }),
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: jt.map((M) => {
              const q = z.includes(M.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: q,
                    onChange: (Ce) => {
                      H(
                        (je) => Ce.target.checked ? [.../* @__PURE__ */ new Set([...je, M.skillId])] : je.filter((ke) => ke !== M.skillId)
                      );
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: M.name })
              ] }, M.skillId);
            }) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "soul-save-btn",
              disabled: I || ge || !V?.ok,
              children: I ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (M) => void se(M), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: ee,
                onChange: (M) => ue(M.target.value)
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
                onChange: (M) => J(M.target.value)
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
                onChange: (M) => me(M.target.value)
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
                value: W,
                onChange: (M) => re(M.target.value)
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
                value: ae,
                onChange: (M) => pe(M.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: I || !A,
              children: I ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function xs(n) {
  return va[n === "director-bot" || n === "visual-grade-bot" || n === "audio-beat-bot" || n === "edit-export-bot" ? n : "director-bot"];
}
function sn({
  open: n,
  locale: a,
  pendingPatches: t,
  pendingNeedsMeCards: l,
  activeExecutionPlan: x,
  conflictSessions: m,
  autoApprovePolicy: r,
  conflictAuditLog: v,
  rolledBackAuditIds: _,
  activeComparePatchId: C,
  activeCompareCandidateId: R,
  pendingNeedsMeDecisionIds: A,
  onClose: u,
  onAcceptPatch: F,
  onRejectPatch: N,
  onToggleComparePatch: L,
  onSelectNeedsMeOption: V,
  onFreeformNeedsMeReply: $,
  onToggleSplitCompareCandidate: O,
  onToggleAutoApprovePolicy: w,
  onRollbackConflictAudit: z
}) {
  if (!n) return null;
  const H = new Set(_), i = [...v].reverse().find((D) => !H.has(D.auditId));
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
            children: l.map((D) => {
              const I = D.conflictId ? m.find((j) => j.conflictId === D.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                wa,
                {
                  locale: a,
                  card: D,
                  activePlan: x,
                  conflictSession: I,
                  autoApprovePolicy: r,
                  conflictAuditLog: v,
                  rolledBackAuditIds: _,
                  activeCompareCandidateId: R,
                  actionPending: !!A?.has(D.decisionId),
                  onSelectOption: V,
                  onFreeformReply: $,
                  onToggleSplitComparePatch: O,
                  onToggleAutoApprovePolicy: w,
                  onRollbackConflictAudit: z
                },
                D.decisionId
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
                  onClick: () => z(i.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        t.length === 0 && l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: t.map((D) => {
          const I = xs(D.authorBotId), j = C === D.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${D.patchId}`,
              style: { borderLeftColor: I.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${I.colorHex}26`,
                        color: I.colorHex,
                        borderColor: `${I.colorHex}66`
                      },
                      children: I.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: D.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${D.patchId}`,
                      onClick: () => F(D.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${j ? "aio-btn-active" : ""}`,
                      onClick: () => L(D.patchId),
                      children: j ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => N(D.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            D.patchId
          );
        }) })
      ]
    }
  );
}
const bt = 24, Lt = 24, gs = 480, vs = 4, fs = /^ovs-media:\/\/local\/[a-f0-9]{48}$/;
function Ot(n) {
  return typeof n == "string" && fs.test(n);
}
const ys = [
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
function js(n, a) {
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
function Ns(n) {
  return n === void 0 || !Number.isFinite(n) ? "" : n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(1)} KB` : `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
function Cs(n) {
  if (n === void 0 || !Number.isFinite(n) || n <= 0) return "";
  if (n < 60) return `${n.toFixed(1)}s`;
  const a = Math.floor(n / 60), t = Math.round(n % 60);
  return `${a}:${String(t).padStart(2, "0")}`;
}
const ks = s.memo(function({
  entry: a,
  locale: t,
  videoAttachActive: l,
  hasAddToTimeline: x,
  hasSetReference: m,
  hasRevealInFinder: r,
  onPreview: v,
  onAddToTimeline: _,
  onSetAsReferenceAsset: C,
  onRevealInFinder: R,
  registerVideoViewportNode: A,
  onVideoLoadSettled: u,
  onVideoLoadErrored: F
}) {
  const { item: N, safeUrl: L, isRef: V, sourceLabel: $, metaText: O, timelineBadgeText: w } = a, z = s.useRef(null), H = s.useRef(l);
  s.useEffect(() => {
    const I = H.current;
    H.current = l, I && !l && z.current && (z.current.removeAttribute("src"), typeof z.current.load == "function" && z.current.load());
  }, [l]);
  const i = s.useCallback(
    (I) => {
      N.mediaKind === "video" && L && A(N.id, I);
    },
    [N.id, N.mediaKind, L, A]
  ), D = N.mediaKind === "video" && L && l ? L : void 0;
  return /* @__PURE__ */ e.jsxs(
    "article",
    {
      className: "ovs-reslib-card",
      "data-testid": "resource-library-card",
      "data-resource-id": N.id,
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            ref: i,
            className: "ovs-reslib-preview",
            "data-testid": "resource-card-preview",
            role: "button",
            tabIndex: 0,
            onClick: () => v(N),
            onKeyDown: (I) => {
              (I.key === "Enter" || I.key === " ") && (I.preventDefault(), v(N));
            },
            children: [
              N.mediaKind === "video" && L ? /* @__PURE__ */ e.jsx(
                "video",
                {
                  ref: z,
                  className: "ovs-reslib-thumb-media",
                  src: D,
                  muted: !0,
                  playsInline: !0,
                  preload: D ? "metadata" : "none",
                  onLoadedMetadata: () => u(N.id),
                  onLoadedData: () => u(N.id),
                  onError: () => F(N.id),
                  onMouseEnter: (I) => {
                    I.currentTarget.getAttribute("src") && I.currentTarget.play().catch(() => {
                    });
                  },
                  onMouseLeave: (I) => {
                    I.currentTarget.pause();
                  }
                }
              ) : N.mediaKind === "image" && L ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-reslib-thumb-media",
                  src: L,
                  alt: N.name,
                  loading: "lazy",
                  decoding: "async"
                }
              ) : N.mediaKind === "audio" && L ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-reslib-audio-preview",
                  onClick: (I) => I.stopPropagation(),
                  children: [
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-audio-icon", "aria-hidden": "true", children: "♪" }),
                    /* @__PURE__ */ e.jsx(
                      "audio",
                      {
                        className: "ovs-reslib-audio-player",
                        controls: !0,
                        preload: "none",
                        src: L
                      }
                    )
                  ]
                }
              ) : N.brandHexColors?.length ? /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-palette-swatches", children: N.brandHexColors.slice(0, 5).map((I) => /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "ovs-reslib-swatch",
                  style: { backgroundColor: I },
                  title: I
                },
                I
              )) }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: N.mediaKind === "3d" ? "3D" : N.mediaKind.toUpperCase() }) }),
              N.isRenderOutput && /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-corner-pill", children: t === "zh-CN" ? "成片" : "Render" })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-card-body", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-title", title: N.name, children: N.name }),
          O.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-meta", children: O }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-badges", children: [
            /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "ovs-reslib-badge ovs-reslib-badge-source",
                "data-testid": "resource-source-badge",
                children: $
              }
            ),
            V && /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "ovs-reslib-badge ovs-reslib-badge-ref",
                "data-testid": "resource-ref-badge",
                children: t === "zh-CN" ? "参考资产" : "Reference"
              }
            ),
            w.length > 0 && /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "ovs-reslib-badge ovs-reslib-badge-timeline",
                "data-testid": "resource-timeline-badge",
                children: w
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
                disabled: !x || N.mediaKind !== "video" && N.mediaKind !== "image" && N.mediaKind !== "audio",
                onClick: (I) => _(N, I),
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
                onClick: (I) => C(N, I),
                children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "resource-action-reveal",
                disabled: !r || !N.canReveal || !N.filePath,
                onClick: (I) => R(N, I),
                children: t === "zh-CN" ? "在 Finder 中显示" : "Reveal in Finder"
              }
            )
          ] })
        ] })
      ]
    }
  );
}), nn = s.memo(function({
  open: a,
  locale: t,
  items: l,
  loading: x = !1,
  truncated: m = !1,
  errorMessage: r = null,
  assetReferenceUris: v,
  onToggleOpen: _,
  onClose: C,
  onRefresh: R,
  onImportMedia: A,
  onAddToTimeline: u,
  onSetAsReferenceAsset: F,
  onRevealInFinder: N
}) {
  if (typeof globalThis < "u") {
    const b = globalThis;
    b.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ = (b.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ ?? 0) + 1;
  }
  const [L, V] = s.useState(!1), [$, O] = s.useState("all"), [w, z] = s.useState(""), [H, i] = s.useState("latest"), [D, I] = s.useState(bt), [j, U] = s.useState(
    null
  ), [E, f] = s.useState(null), [B, ee] = s.useState(
    () => typeof IntersectionObserver > "u"
  ), [ue, oe] = s.useState(
    () => /* @__PURE__ */ new Set()
  ), J = s.useRef(null), ie = s.useRef(null), me = s.useRef(null), W = s.useRef(null), re = s.useRef(null), ae = s.useRef(a);
  ae.current = a;
  const pe = s.useRef(null), ge = s.useRef(null), ve = s.useRef(/* @__PURE__ */ new Map()), fe = s.useRef(/* @__PURE__ */ new Map()), se = s.useRef(/* @__PURE__ */ new Set()), M = s.useRef([]), q = s.useRef(/* @__PURE__ */ new Set()), Ce = s.useRef(/* @__PURE__ */ new Set()), je = s.useRef(t);
  je.current = t;
  const ke = s.useRef(u);
  ke.current = u;
  const Ae = s.useRef(F);
  Ae.current = F;
  const S = s.useRef(N);
  S.current = N, s.useEffect(() => {
    if (!a) {
      U(null), I(bt);
      return;
    }
    if (j) {
      const b = l.find((P) => P.id === j.id);
      b ? b !== j && U(b) : U(null);
    }
  }, [a, l, j]), s.useEffect(() => {
    if (!E) return;
    const b = setTimeout(() => f(null), 2600);
    return () => clearTimeout(b);
  }, [E]), s.useEffect(() => {
    if (!a || L || j || typeof document > "u")
      return;
    const b = (P) => {
      const k = P.target;
      k && (J.current?.contains(k) || ie.current?.contains(k) || me.current?.contains(k) || C());
    };
    return document.addEventListener("pointerdown", b, !0), document.addEventListener("mousedown", b, !0), () => {
      document.removeEventListener("pointerdown", b, !0), document.removeEventListener("mousedown", b, !0);
    };
  }, [a, L, j, C]), s.useEffect(() => {
    if (!a || typeof window > "u") return;
    const b = (P) => {
      P.key === "Escape" && (P.preventDefault(), P.stopPropagation(), j ? U(null) : C());
    };
    return window.addEventListener("keydown", b, !0), () => window.removeEventListener("keydown", b, !0);
  }, [a, j, C]);
  const ne = s.useMemo(
    () => new Intl.Collator(t, { numeric: !0, sensitivity: "base" }),
    [t]
  ), de = s.useMemo(() => {
    const b = new Array(l.length);
    for (let P = 0; P < l.length; P += 1) {
      const k = l[P], Y = Ot(k.playbackUrl) ? k.playbackUrl : null, g = !!(v?.has(k.uri) || v?.has(k.filePath)), X = k.isReferenceAsset || g, we = X || k.category === "reference", $e = k.category === "3d_motion" || k.mediaKind === "3d" || k.mediaKind === "motion" || k.sourceTag === "blender" || k.sourceTag === "hyperframes", Fe = k.isRenderOutput || k.category === "render", Ve = Pt(k.sourceTag, t), De = [
        Cs(k.durationSec),
        k.width && k.height ? `${k.width}×${k.height}` : "",
        Ns(k.sizeBytes)
      ].filter(Boolean).join(" · "), Ke = k.usedInTimelineNames.length > 0 ? k.usedInTimelineNames.join(" · ") : "", qe = [
        k.name,
        k.uri,
        k.filePath,
        Ve,
        k.assetReferenceKind ?? "",
        ...k.usedInTimelineNames
      ].join(" ").toLowerCase();
      b[P] = {
        item: k,
        safeUrl: Y,
        isRef: X,
        isRefCategory: we,
        is3dMotion: $e,
        isRender: Fe,
        sourceLabel: Ve,
        metaText: De,
        timelineBadgeText: Ke,
        searchHaystack: qe
      };
    }
    return b.sort((P, k) => {
      if (H === "name")
        return ne.compare(P.item.name, k.item.name);
      if (H === "type") {
        const Y = ne.compare(P.item.mediaKind, k.item.mediaKind);
        return Y !== 0 ? Y : ne.compare(P.item.name, k.item.name);
      }
      return k.item.modifiedAtMs !== P.item.modifiedAtMs ? k.item.modifiedAtMs - P.item.modifiedAtMs : ne.compare(P.item.name, k.item.name);
    }), b;
  }, [l, H, ne, t, v]), Ne = s.useMemo(
    () => w.trim().toLowerCase(),
    [w]
  ), he = s.useMemo(() => {
    if ($ === "all" && !Ne)
      return de;
    const b = [];
    for (let P = 0; P < de.length; P += 1) {
      const k = de[P];
      js(k, $) && (Ne && !k.searchHaystack.includes(Ne) || b.push(k));
    }
    return b;
  }, [de, $, Ne]), ze = s.useRef(he.length);
  ze.current = he.length;
  const _e = s.useMemo(
    () => he.length <= D ? he : he.slice(0, D),
    [he, D]
  );
  s.useEffect(() => {
    I(bt), W.current && (W.current.scrollTop = 0);
  }, [$, w, H]), s.useEffect(() => {
    if (!a) return;
    const b = W.current;
    if (!b) return;
    const P = () => {
      const Y = ze.current;
      I(
        (g) => g < Y ? Math.min(g + Lt, Y) : g
      );
    }, k = () => {
      b.scrollHeight > 0 && b.scrollHeight - b.scrollTop - b.clientHeight <= gs && P();
    };
    return b.addEventListener("scroll", k, { passive: !0 }), () => {
      b.removeEventListener("scroll", k);
    };
  }, [a]), s.useEffect(() => {
    if (!a || D >= he.length || typeof IntersectionObserver > "u") return;
    const b = W.current, P = re.current;
    if (!b || !P) return;
    const k = new IntersectionObserver(
      (Y) => {
        for (const g of Y)
          if (g.isIntersecting) {
            const X = ze.current;
            I(
              (we) => we < X ? Math.min(we + Lt, X) : we
            );
            break;
          }
      },
      { root: b, rootMargin: "0px 0px 480px 0px" }
    );
    return k.observe(P), () => k.disconnect();
  }, [a, D, he.length]), s.useEffect(() => {
    if (!a) {
      ee(typeof IntersectionObserver > "u");
      return;
    }
    const b = typeof IntersectionObserver > "u" || (W.current?.clientHeight ?? 0) === 0 && he.length <= 12;
    ee(b);
  }, [a, he.length]);
  const Se = s.useCallback(() => {
    const b = /* @__PURE__ */ new Set();
    for (const P of Ce.current) b.add(P);
    for (const P of q.current) b.add(P);
    oe((P) => {
      if (P.size === b.size) {
        let k = !0;
        for (const Y of b)
          if (!P.has(Y)) {
            k = !1;
            break;
          }
        if (k) return P;
      }
      return b;
    });
  }, []), le = s.useCallback(() => {
    const b = q.current, P = Ce.current, k = M.current;
    let Y = !1;
    for (; b.size < vs && k.length > 0; ) {
      const g = k.shift();
      !se.current.has(g) || b.has(g) || P.has(g) || !fe.current.has(g) || (b.add(g), Y = !0);
    }
    Y && Se();
  }, [Se]);
  s.useEffect(() => {
    if (!a || B || typeof IntersectionObserver > "u")
      return;
    const b = W.current;
    if (!b) return;
    const P = new IntersectionObserver(
      (Y) => {
        for (const g of Y) {
          const X = ve.current.get(g.target);
          if (X)
            if (g.isIntersecting)
              se.current.add(X), !Ce.current.has(X) && !q.current.has(X) && !M.current.includes(X) && M.current.push(X);
            else {
              se.current.delete(X);
              const we = M.current, $e = we.indexOf(X);
              $e !== -1 && we.splice($e, 1);
            }
        }
        le();
      },
      { root: b, rootMargin: "160px 0px" }
    ), k = new IntersectionObserver(
      (Y) => {
        let g = !1;
        for (const X of Y) {
          const we = ve.current.get(X.target);
          if (we && !X.isIntersecting) {
            se.current.delete(we);
            const $e = M.current, Fe = $e.indexOf(we);
            Fe !== -1 && $e.splice(Fe, 1), q.current.delete(we) && (g = !0), Ce.current.delete(we) && (g = !0);
          }
        }
        g && Se(), le();
      },
      { root: b, rootMargin: "600px 0px" }
    );
    pe.current = P, ge.current = k;
    for (const Y of fe.current.values())
      P.observe(Y), k.observe(Y);
    return () => {
      P.disconnect(), k.disconnect(), pe.current = null, ge.current = null, se.current.clear(), M.current.length = 0, q.current.clear(), Ce.current.clear(), oe((Y) => Y.size === 0 ? Y : /* @__PURE__ */ new Set());
    };
  }, [a, B, le, Se]);
  const K = s.useCallback(
    (b, P) => {
      const k = fe.current.get(b);
      if (P) {
        if (k === P) return;
        k && (pe.current?.unobserve(k), ge.current?.unobserve(k), ve.current.delete(k)), fe.current.set(b, P), ve.current.set(P, b), pe.current?.observe(P), ge.current?.observe(P);
        return;
      }
      k && (pe.current?.unobserve(k), ge.current?.unobserve(k), ve.current.delete(k), fe.current.delete(b)), se.current.delete(b);
      const Y = M.current, g = Y.indexOf(b);
      g !== -1 && Y.splice(g, 1);
      const X = q.current.delete(b), we = Ce.current.delete(b);
      (X || we) && ae.current && (Se(), le());
    },
    [le, Se]
  ), xe = s.useCallback(
    (b) => {
      const P = q.current.delete(b);
      Ce.current.has(b) || Ce.current.add(b), P && le();
    },
    [le]
  ), Ie = s.useCallback(
    (b) => {
      const P = q.current.delete(b), k = Ce.current.delete(b);
      (P || k) && (Se(), le());
    },
    [le, Se]
  ), Ee = s.useCallback((b) => {
    U(b);
  }, []), c = s.useCallback(
    async (b, P) => {
      P?.stopPropagation();
      const k = ke.current;
      if (!k) return;
      const Y = await k(b), g = je.current;
      f(
        Y ? g === "zh-CN" ? `已将「${b.name}」添加到时间轴` : `Added "${b.name}" to timeline` : g === "zh-CN" ? `无法添加到时间轴：${b.name}` : `Could not add "${b.name}"`
      );
    },
    []
  ), h = s.useCallback(
    async (b, P) => {
      P?.stopPropagation();
      const k = Ae.current;
      if (!k) return;
      const Y = await k(b), g = je.current;
      f(
        Y ? g === "zh-CN" ? `已设为参考资产：${b.name}` : `Saved "${b.name}" as reference asset` : g === "zh-CN" ? `设置参考资产失败：${b.name}` : `Failed to set reference "${b.name}"`
      );
    },
    []
  ), G = s.useCallback(
    async (b, P) => {
      P?.stopPropagation();
      const k = S.current;
      !k || !b.canReveal || !b.filePath || await k(b);
    },
    []
  ), be = j && Ot(j.playbackUrl) ? j.playbackUrl : null, Me = !!u, Re = !!F, Oe = !!N;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        ref: ie,
        type: "button",
        className: `ovs-reslib-floating-toggle ${a ? "ovs-reslib-floating-toggle-open" : ""}`,
        "data-testid": "resource-library-toggle",
        "aria-expanded": a,
        "aria-label": t === "zh-CN" ? "项目资源库 (Cmd+Shift+L)" : "Resource Library (Cmd+Shift+L)",
        title: t === "zh-CN" ? "项目资源库 (Cmd+Shift+L)" : "Resource Library (Cmd+Shift+L)",
        onClick: _,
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
        ref: J,
        className: "ovs-reslib-drawer",
        "data-testid": "resource-library-drawer",
        "data-overlay-open": "true",
        "data-pinned": String(L),
        role: "dialog",
        "aria-label": t === "zh-CN" ? "项目资源库" : "Project Resource Library",
        children: [
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-header", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-title-group", children: [
              /* @__PURE__ */ e.jsx("h2", { className: "ovs-reslib-title", children: t === "zh-CN" ? "项目资源库" : "Resource Library" }),
              /* @__PURE__ */ e.jsxs("span", { className: "ovs-reslib-header-count", children: [
                he.length,
                "/",
                l.length,
                m ? "+" : ""
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-header-actions", children: [
              A && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact ovs-reslib-header-btn",
                  "data-testid": "resource-library-import",
                  onClick: A,
                  children: t === "zh-CN" ? "导入本地素材" : "Import Media"
                }
              ),
              R && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact ovs-reslib-header-btn",
                  "data-testid": "resource-library-refresh",
                  disabled: x,
                  onClick: R,
                  children: x ? t === "zh-CN" ? "刷新中…" : "Refreshing…" : t === "zh-CN" ? "刷新" : "Refresh"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ovs-reslib-pin-btn ${L ? "ovs-reslib-pin-active" : ""}`,
                  "data-testid": "resource-library-pin",
                  "aria-pressed": L,
                  title: L ? t === "zh-CN" ? "已固定（点击外部不关闭）" : "Pinned (stays open on outside click)" : t === "zh-CN" ? "固定面板" : "Pin drawer",
                  onClick: () => V((b) => !b),
                  children: L ? t === "zh-CN" ? "已固定" : "Pinned" : t === "zh-CN" ? "固定" : "Pin"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "resource-library-close",
                  "aria-label": t === "zh-CN" ? "关闭资源库" : "Close Resource Library",
                  onClick: C,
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
                value: w,
                onChange: (b) => z(b.target.value)
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "select",
              {
                className: "ovs-reslib-sort-select",
                "data-testid": "resource-library-sort",
                "aria-label": t === "zh-CN" ? "排序方式" : "Sort resources",
                value: H,
                onChange: (b) => i(b.target.value),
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
              children: ys.map((b) => {
                const P = $ === b.id;
                return /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": P,
                    className: `ovs-reslib-cat-pill ${P ? "ovs-reslib-cat-pill-active" : ""}`,
                    "data-testid": `resource-category-${b.id}`,
                    onClick: () => O(b.id),
                    children: t === "zh-CN" ? b.labelZh : b.labelEn
                  },
                  b.id
                );
              })
            }
          ),
          (E || r) && /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-reslib-banner ${r ? "ovs-reslib-banner-error" : ""}`,
              "data-testid": "resource-library-status",
              children: r ?? E
            }
          ),
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: W,
              className: "ovs-reslib-grid",
              "data-testid": "resource-library-grid",
              children: he.length === 0 ? /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-reslib-empty",
                  "data-testid": "resource-library-empty",
                  children: x ? t === "zh-CN" ? "正在扫描项目资源…" : "Indexing project resources…" : t === "zh-CN" ? "暂无匹配素材，可点击「导入本地素材」或通过 AI 生成。" : "No matching resources found."
                }
              ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                _e.map((b) => /* @__PURE__ */ e.jsx(
                  ks,
                  {
                    entry: b,
                    locale: t,
                    videoAttachActive: B || ue.has(b.item.id),
                    hasAddToTimeline: Me,
                    hasSetReference: Re,
                    hasRevealInFinder: Oe,
                    onPreview: Ee,
                    onAddToTimeline: c,
                    onSetAsReferenceAsset: h,
                    onRevealInFinder: G,
                    registerVideoViewportNode: K,
                    onVideoLoadSettled: xe,
                    onVideoLoadErrored: Ie
                  },
                  b.item.id
                )),
                D < he.length && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    ref: re,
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
    a && j && /* @__PURE__ */ e.jsx(
      "div",
      {
        ref: me,
        className: "ovs-reslib-lightbox-backdrop",
        "data-testid": "resource-library-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": j.name,
        onClick: () => U(null),
        children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-reslib-lightbox-card",
            onClick: (b) => b.stopPropagation(),
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-head", children: [
                /* @__PURE__ */ e.jsxs("div", { children: [
                  /* @__PURE__ */ e.jsx("h3", { className: "ovs-reslib-lightbox-title", children: j.name }),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-sub", children: [
                    Pt(j.sourceTag, t),
                    j.usedInTimelineNames.length > 0 ? ` · ${j.usedInTimelineNames.join(" · ")}` : ""
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-close",
                    "aria-label": t === "zh-CN" ? "关闭预览" : "Close Lightbox",
                    onClick: () => U(null),
                    children: "✕"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-lightbox-stage", children: j.mediaKind === "video" && be ? /* @__PURE__ */ e.jsx(
                "video",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: be,
                  controls: !0,
                  autoPlay: !0,
                  muted: !0
                }
              ) : j.mediaKind === "image" && be ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: be,
                  alt: j.name
                }
              ) : j.mediaKind === "audio" && be ? /* @__PURE__ */ e.jsx(
                "audio",
                {
                  className: "ovs-reslib-lightbox-audio",
                  src: be,
                  controls: !0,
                  autoPlay: !0
                }
              ) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: j.uri }) }) }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-foot", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "resource-lightbox-add-timeline",
                    disabled: !u || j.mediaKind !== "video" && j.mediaKind !== "image" && j.mediaKind !== "audio",
                    onClick: () => void c(j),
                    children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-set-reference",
                    disabled: !F,
                    onClick: () => void h(j),
                    children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-reveal",
                    disabled: !N || !j.canReveal || !j.filePath,
                    onClick: () => void G(j),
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
  Ps as A,
  Xs as B,
  Ds as C,
  $s as D,
  qs as E,
  Gs as G,
  Ts as I,
  Vs as M,
  Hs as O,
  sn as P,
  nn as R,
  Ws as S,
  an as T,
  Qs as V,
  _t as W,
  Bs as a,
  Us as b,
  Fs as c,
  Ls as d,
  zs as e,
  Ms as f,
  Os as g,
  Zs as h,
  Ys as i,
  Js as j,
  en as k,
  tn as l,
  Ks as m,
  As as n,
  Rs as s
};
