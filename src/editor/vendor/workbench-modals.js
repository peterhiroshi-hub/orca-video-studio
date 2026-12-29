/* Bundled offline from IcestoneTech/video-studio-core@05c44cdc15fa2df7a07e8c8513712ed9c85c3050 (@ovs/workbench-ui) */
import { AestheticEvaluationReportSchema as Ut, ah as Vt, SIM_RETRIEVAL_TOP_K as Ht, ai as Zt, aj as Kt, ak as Gt, a1 as vt, al as it, a9 as zt, MATH_EXPLAINER_TEMPLATES as gt, am as qt, x as Wt, getMathExplainerTemplate as ft, an as Yt, ao as Xt, getProjectTimelines as Qt, getActiveTimelineId as Jt, y as ea, B as ot, ap as ta, aq as xt, ar as aa, as as rt, at as Pt, au as sa, av as na, aw as ia, af as oa, ag as ra, a5 as la, ax as da, ay as ca, az as ua, aA as ma, aB as et, containsPlaintextApiCredential as tt, DEFAULT_BUILTIN_OVS_SKILLS as jt, hasRedLinesHeading as at, hasUnclosedCodeFence as Nt, _ as pa } from "./core-schema.js";
import { g as ha, G as lt, u as ba, c as xa, f as va, b as ga, a as fa, S as ja, N as Na } from "./workbench-components.js";
import { r as i, j as e } from "./react-vendor.js";
import { o as Dt, s as Oe, a as yt, d as ya, n as Ca } from "./zod-vendor.js";
import { o as dt, M as Ct, P as kt, j as St, l as ka, n as Sa } from "./ovs-engines.js";
const wt = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], wa = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, Ia = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function _a(s) {
  return Vt(s) || wa.test(s);
}
const Ea = Dt({
  timecode: Oe().trim().min(1).max(40).optional(),
  label: Oe().trim().min(1).max(240)
}).strict(), Ma = Dt({
  title: Oe().trim().min(1).max(160),
  lutLabel: Oe().trim().min(1).max(120).optional(),
  lutId: Oe().trim().min(1).max(80).optional(),
  bpm: Ca().finite().positive().max(300).optional(),
  pacing: Oe().trim().min(1).max(120).optional(),
  budgetLabel: Oe().trim().min(1).max(80).optional(),
  hook0to3s: Oe().trim().min(1).max(400),
  midBeats: yt(ya([Oe().trim().min(1).max(240), Ea])).max(12).optional(),
  ctaEndcard: Oe().trim().min(1).max(240).optional(),
  activeSimPreferences: yt(Oe().trim().min(1).max(160)).max(5).optional(),
  scopeTag: Oe().trim().min(1).max(80).optional()
}).strict();
function Ra(s) {
  let n;
  try {
    n = JSON.parse(s);
  } catch {
    return null;
  }
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const t = n, l = t.budgetLabel ?? (typeof t.budgetUsd == "number" && Number.isFinite(t.budgetUsd) ? `$${t.budgetUsd.toFixed(2)}` : typeof t.budget == "number" && Number.isFinite(t.budget) ? `$${t.budget.toFixed(2)}` : t.budget), x = {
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
  }, d = Ma.safeParse(x);
  return d.success ? d.data : null;
}
function Ta(s) {
  if (typeof s != "string") return;
  const n = s.trim();
  return Ia.test(n) ? n : void 0;
}
function ct(s, n) {
  if (typeof s != "string") return;
  const t = s.trim();
  return t.length > 0 && t.length <= n ? t : void 0;
}
function $a(s) {
  let n;
  try {
    n = JSON.parse(s);
  } catch {
    return null;
  }
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const t = n, l = ct(
    t.contactSheetPngPath,
    4096
  ), x = Ta(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), d = ct(t.videoPath, 4096), r = ct(t.scopeTag, 80);
  let g = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    g = t.report;
  else {
    const {
      contactSheetPngPath: f,
      contactSheetPreviewDataUrl: C,
      previewDataUrl: _,
      videoPath: u,
      scopeTag: A,
      ...T
    } = t;
    g = T;
  }
  const S = Ut.safeParse(g);
  return S.success ? {
    report: S.data,
    ...l ? { contactSheetPngPath: l } : {},
    ...x ? { contactSheetPreviewDataUrl: x } : {},
    ...d ? { videoPath: d } : {},
    ...r ? { scopeTag: r } : {}
  } : null;
}
const Aa = /^\s*```ovs-treatment\s*$/, Oa = /^\s*```ovs-aesthetic-report\s*$/, za = /^\s*```\s*$/;
function gs(s) {
  const n = s.split(/\r\n?|\n/), t = [];
  let l = [];
  const x = () => {
    const r = l.join(`
`);
    l = [], r.trim().length > 0 && t.push({ kind: "markdown", text: r });
  };
  let d = 0;
  for (; d < n.length; ) {
    const r = n[d], g = Aa.test(r), S = !g && Oa.test(r);
    if (!g && !S) {
      l.push(r), d += 1;
      continue;
    }
    const f = d, C = [];
    d += 1;
    let _ = !1;
    for (; d < n.length; ) {
      if (za.test(n[d])) {
        _ = !0, d += 1;
        break;
      }
      C.push(n[d]), d += 1;
    }
    if (!_) {
      l.push(...n.slice(f, d));
      continue;
    }
    const u = C.join(`
`);
    if (g) {
      const A = Ra(u);
      if (A) {
        x(), t.push({
          kind: "treatment",
          rawBlock: u,
          data: A
        });
        continue;
      }
    } else {
      const A = $a(u);
      if (A) {
        x(), t.push({
          kind: "aesthetic-report",
          rawBlock: u,
          data: A
        });
        continue;
      }
    }
    l.push(...n.slice(f, d));
  }
  return x(), t;
}
function fs(s) {
  const n = s.filter((l) => l.status === "ADOPTED").slice(0, Ht);
  return n.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${n.map(
    (l) => `- [${l.scopeTag}] ${l.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function js(s) {
  return Zt(s);
}
function Ns(s, n) {
  return Kt(s, n);
}
const It = Object.freeze([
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
]), ys = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Cs = Object.freeze([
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
function ks(s, n = 120, t = 48e3) {
  const l = Math.max(1, Math.min(30, s)), x = Math.max(60, Math.min(200, n)), d = Math.round(l * t), r = new Float32Array(d), g = Math.round(60 / x * t), S = Math.round(0.025 * t);
  for (let f = 0; f < d; f += g) {
    const C = Math.min(d, f + S);
    for (let _ = f; _ < C; _ += 1) {
      const u = 1 - (_ - f) / S, A = (_ - f) / t;
      r[_] = 0.85 * u * Math.sin(2 * Math.PI * 120 * A);
    }
  }
  return r;
}
function Pa(s) {
  const n = Date.parse(s);
  if (!Number.isFinite(n)) return "";
  try {
    return new Date(n).toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return s.slice(0, 16);
  }
}
function Ss({
  open: s,
  locale: n,
  boundProjectPath: t,
  projects: l,
  loading: x,
  statusMessage: d,
  onClose: r,
  onOpenNativeDialog: g,
  onNewProject: S,
  onSaveProject: f,
  onOpenKnownProject: C
}) {
  const _ = i.useRef(null);
  return i.useEffect(() => {
    if (!s || typeof window > "u" || typeof document > "u") return;
    const u = (T) => {
      T.key === "Escape" && (T.preventDefault(), T.stopPropagation(), r());
    }, A = (T) => {
      const $ = T.target;
      $ && (_.current?.contains($) || $ instanceof Element && $.closest('[data-testid="topbar-open-project-menu-btn"]') || r());
    };
    return window.addEventListener("keydown", u), document.addEventListener("mousedown", A), () => {
      window.removeEventListener("keydown", u), document.removeEventListener("mousedown", A);
    };
  }, [s, r]), s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: _,
      className: "aio-popover aio-project-switcher-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "打开或切换工程" : "Open or Switch Project",
      "data-testid": "project-switcher-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "工程文件与项目切换" : "Projects" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: n === "zh-CN" ? "快速打开本地项目或新建工程" : "Open existing projects or create new" })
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
          g && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "project-menu-open-btn",
              onClick: () => {
                r(), g();
              },
              children: n === "zh-CN" ? "从本地打开已有工程… (Cmd+O)" : "Open Project… (Cmd+O)"
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-sub-actions", children: [
            S && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-new-btn",
                onClick: () => {
                  r(), S();
                },
                children: n === "zh-CN" ? "新建空白工程" : "New Project"
              }
            ),
            f && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-save-btn",
                onClick: () => {
                  f();
                },
                children: n === "zh-CN" ? "保存工程" : "Save"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-section", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-heading", children: [
            /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? "已有本地项目" : "Local Projects" }),
            x && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "扫描中…" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-project-local-list", "data-testid": "project-menu-local-list", children: l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text aio-project-empty", children: x ? "正在读取本地项目…" : "暂无本地项目" }) : l.map((u) => {
            const A = !!(t && u.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${A ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: u.filePath,
                onClick: () => {
                  r(), C?.(u.filePath);
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-project-local-name", children: u.name }),
                    A && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前" })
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
function ws({
  open: s,
  report: n,
  defaultScopeTag: t = "current-style",
  onClose: l,
  onSubmitTasteCorrection: x
}) {
  const [d, r] = i.useState(""), [g, S] = i.useState(
    "current_style"
  ), [f, C] = i.useState(!1), [_, u] = i.useState(null), [A, T] = i.useState(null);
  if (!s) return null;
  const $ = g === "global" ? "global" : t.trim() || "current-style", L = (R) => {
    const y = !!_;
    u(null), T(null), r((w) => {
      const U = w.trim();
      if (y || !U || wt.includes(U))
        return R;
      const E = `${U}；${R}`;
      return E.length <= 140 ? E : R;
    });
  }, N = async (R) => {
    R.preventDefault(), u(null), T(null);
    const y = d.trim();
    if (!y) {
      u("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (y.length > 140) {
      u("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (_a(y)) {
      u("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    C(!0);
    try {
      const w = await x({
        directive: y,
        scopeMode: g,
        scopeTag: $,
        report: n
      });
      if (w && !w.ok) {
        u("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      T("已沉淀到团队品味经验并派发局部返修"), r("");
    } catch (w) {
      u(
        w instanceof Error ? w.message : "提交品味纠偏失败，请检查输入。"
      );
    } finally {
      C(!1);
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: wt.map((R) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${d.trim() === R ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${R}`,
            onClick: () => L(R),
            children: R
          },
          R
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (R) => void N(R), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: d,
              disabled: f,
              onChange: (R) => {
                r(R.target.value), _ && u(null), A && T(null);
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
                  checked: g === "current_style",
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
                  checked: g === "global",
                  onChange: () => S("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          _ && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: _ }),
          A && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: A }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-submit-row", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "taste-correction-submit",
              disabled: f,
              children: f ? "正在沉淀并派发…" : "沉淀经验并立即返修"
            }
          ) })
        ] })
      ]
    }
  );
}
const Da = [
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
], La = [
  "fal",
  "runway",
  "flux",
  "kling",
  "veo",
  "comfyui"
];
function Fa(s) {
  for (const n of La) {
    const t = s.find((l) => l.providerId === n);
    if (t?.lastBalance && (t.lastBalance.status === "available" || t.lastBalance.status === "permission_required"))
      return t;
  }
  return null;
}
function Ba(s, n) {
  if (n.status === "available" && n.unit === "usd" && n.amount !== void 0) {
    const t = n.amount < 0 ? "-" : "";
    return `${s} 账户余额：${t}$${Math.abs(n.amount).toFixed(2)}`;
  }
  return `${s} 账户余额：${n.formattedLabel}`;
}
function Is({
  open: s,
  locale: n,
  permissionMode: t,
  budgetGuard: l,
  projectSpentUsd: x,
  costLedger: d,
  vaultRecords: r = [],
  onRefreshProviderBalance: g,
  onChangePermissionMode: S,
  onUpdateBudgetCap: f,
  onOpenModelSettings: C
}) {
  const [_, u] = i.useState(
    () => l.projectCostCapUsd.toFixed(2)
  ), [A, T] = i.useState(
    () => l.runCostCapUsd.toFixed(2)
  ), [$, L] = i.useState(null), [N, R] = i.useState(!1), y = i.useRef(!1), w = i.useRef(0), U = i.useRef(!0);
  if (i.useEffect(() => (U.current = !0, () => {
    U.current = !1, y.current = !1, w.current += 1;
  }), []), i.useEffect(() => {
    u(l.projectCostCapUsd.toFixed(2)), T(l.runCostCapUsd.toFixed(2)), L(null), s || (y.current = !1, w.current += 1, R(!1));
  }, [s, l.projectCostCapUsd, l.runCostCapUsd]), !s) return null;
  const E = Gt(l), k = Math.max(0.01, l.projectCostCapUsd), P = E ? 0 : Math.min(100, Math.round(x / k * 100)), O = `$${x.toFixed(2)}/$${Number.isInteger(l.projectCostCapUsd) ? l.projectCostCapUsd.toFixed(0) : l.projectCostCapUsd.toFixed(2)}`, D = () => {
    if (!f) return;
    const j = _.trim(), F = A.trim(), Q = j === "" ? Number.NaN : Number(j), oe = F === "" ? Number.NaN : Number(F);
    if (!Number.isFinite(Q) || !Number.isFinite(oe) || Q < 0 || Q > 1e5 || oe < 0 || oe > 100) {
      L(
        n === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let re = it(oe, "runCostCapUsd"), K = it(Q, "projectCostCapUsd");
    const Y = l.projectCostCapUsd <= 0 || l.runCostCapUsd <= 0, p = K < l.projectCostCapUsd - 1e-12, M = Math.abs(re - l.runCostCapUsd) <= 1e-12;
    Y && K > l.projectCostCapUsd + 1e-12 && K > 0 && M && re <= 0 ? re = it(
      Math.min(zt.runCostCapUsd, K),
      "runCostCapUsd"
    ) : re > K + 1e-12 && (p && M ? re = K : K = re), L(null), u(K.toFixed(2)), T(re.toFixed(2)), f(re, K);
  }, H = Fa(r);
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-cost-ledger-panel ovs-composer-upward-popover ovs-guardrail-popover",
      "data-testid": "cost-ledger-panel",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "执行护栏与费用预算" : "Guardrail & Budget",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
          /* @__PURE__ */ e.jsxs("strong", { children: [
            "🛡 ",
            n === "zh-CN" ? "执行护栏与费用预算" : "Execution Guardrail & Budget"
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: E ? n === "zh-CN" ? `单次上限 $0.00 · 工程 ${O}（$0 纯本地）` : `Run $0.00 · Project ${O} ($0 Local)` : `单次上限 $${l.runCostCapUsd.toFixed(2)} · 工程 ${O}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Da.map((j) => {
          const F = t === j.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": F,
              className: `aio-chip-btn ${F ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${j.mode}`,
              title: j.descZh,
              onMouseDown: (Q) => Q.preventDefault(),
              onClick: () => S?.(j.mode),
              children: n === "zh-CN" ? j.labelZh : j.labelEn
            },
            j.mode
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
        H && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: H.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Ba(
                H.providerId,
                H.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: N || !g,
                  onMouseDown: (j) => j.preventDefault(),
                  onClick: () => {
                    if (!g || y.current) return;
                    y.current = !0;
                    const j = ++w.current;
                    R(!0), (async () => {
                      try {
                        await g(H.providerId);
                      } catch {
                      } finally {
                        w.current === j && (y.current = !1, U.current && R(!1));
                      }
                    })();
                  },
                  children: N ? "刷新中" : "刷新"
                }
              )
            ]
          }
        ),
        f && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${E ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (j) => j.preventDefault(),
                onClick: () => {
                  L(null), f(0, 0);
                },
                children: n === "zh-CN" ? "$0 纯本地" : "$0 Local"
              }
            ),
            [
              { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
              { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
              { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
            ].map((j) => /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${!E && Math.abs(l.runCostCapUsd - j.run) <= 1e-6 && Math.abs(l.projectCostCapUsd - j.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (F) => F.preventDefault(),
                onClick: () => {
                  L(null), f(j.run, j.proj);
                },
                children: j.label
              },
              j.label
            )),
            C && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (j) => j.preventDefault(),
                onClick: C,
                children: "模型与密钥设置"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-custom-row", "data-testid": "guardrail-custom-cap-form", children: [
            /* @__PURE__ */ e.jsxs("label", { className: "ovs-guardrail-custom-field", children: [
              /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? "工程总预算 ($)" : "Project ($)" }),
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
                  onChange: (j) => {
                    u(j.target.value), $ && L(null);
                  },
                  onKeyDown: (j) => {
                    j.key === "Enter" && (j.preventDefault(), j.stopPropagation(), D());
                  }
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("label", { className: "ovs-guardrail-custom-field", children: [
              /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? "单次上限 ($)" : "Run ($)" }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "number",
                  min: 0,
                  max: 100,
                  step: "0.1",
                  inputMode: "decimal",
                  "data-testid": "guardrail-custom-run-cap-input",
                  value: A,
                  onChange: (j) => {
                    T(j.target.value), $ && L(null);
                  },
                  onKeyDown: (j) => {
                    j.key === "Enter" && (j.preventDefault(), j.stopPropagation(), D());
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
                onMouseDown: (j) => j.preventDefault(),
                onClick: D,
                children: n === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          $ && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: $ })
        ] }),
        d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: d.slice(-6).map((j) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            vt(j.stepId),
            " ·",
            " ",
            vt(j.providerId)
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
            "$",
            (j.actualCostUsd ?? j.estimatedCostUsd).toFixed(2)
          ] })
        ] }, j.entryId)) })
      ]
    }
  );
}
const Ua = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function _s({
  open: s,
  locale: n,
  orcaConnected: t,
  loadingEngines: l = !1,
  loadingModels: x = !1,
  engines: d,
  models: r,
  selectedAgentId: g,
  selectedModelId: S,
  selectedEffort: f,
  hasActiveSession: C,
  onSelectEngine: _,
  onSelectModel: u,
  onSelectEffort: A
}) {
  if (!s) return null;
  const T = !t || d.length === 0, $ = r.find((N) => N.modelId === S) ?? r.find((N) => N.isDefault) ?? r[0] ?? null, L = !!($ && $.effortsKnown !== !1 && $.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: T ? /* @__PURE__ */ e.jsxs(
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: n === "zh-CN" ? "已安装引擎" : "ENGINES" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: d.map((N) => {
          const R = N.agentId === g;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": R,
              className: `aio-chip-btn ${R ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${N.agentId}`,
              onMouseDown: (y) => y.preventDefault(),
              onClick: () => _(N.agentId),
              children: N.displayName
            },
            N.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: n === "zh-CN" ? "可用模型" : "MODELS" }),
        x ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : r.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: r.map((N) => {
          const R = N.modelId === $?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": R,
              className: `ovs-harness-menu-item ${R ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${N.modelId}`,
              onMouseDown: (y) => y.preventDefault(),
              onClick: () => u(
                N.modelId,
                N.defaultEffort ?? N.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  R ? "✓ " : "",
                  N.label
                ] }),
                N.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            N.modelId
          );
        }) }),
        L && $ && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: n === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: $.efforts.map((N) => {
            const R = (f ?? $.defaultEffort) === N;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${R ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${N}`,
                onMouseDown: (y) => y.preventDefault(),
                onClick: () => A(N),
                children: Ua[N]
              },
              N
            );
          }) })
        ] }),
        C && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function Es({
  open: s,
  locale: n,
  onPickAttachment: t,
  onTriggerMention: l,
  onTriggerSlash: x,
  onTriggerSkills: d
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-plus-menu-popover",
      "data-testid": "composer-plus-menu-popover",
      role: "menu",
      "aria-label": n === "zh-CN" ? "创作工具菜单" : "Composer Actions",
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
                n === "zh-CN" ? "添加附件" : "Attachment"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? "视频 / 音频 / 图片" : "Media & files" })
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
                n === "zh-CN" ? "点名成员" : "Mention Member"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? "指定成员或 @everyone" : "Target member" })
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
                n === "zh-CN" ? "快捷指令" : "Slash Command"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? "规划 / 调色 / 卡点" : "Workflows" })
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
                n === "zh-CN" ? "创作技能" : "Creative Skill"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? "预设视频编排技能" : "Installed skills" })
            ] })
          }
        )
      ]
    }
  ) : null;
}
function Ms({
  open: s,
  locale: n,
  members: t,
  defaultResponderBotId: l,
  mentionOnly: x,
  onSelectResponder: d,
  onSelectMentionOnly: r
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-replies-popover",
      "data-testid": "composer-replies-popover",
      role: "listbox",
      "aria-label": n === "zh-CN" ? "选择默认回复成员" : "Default Responder",
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: n === "zh-CN" ? "默认接单成员" : "DEFAULT RESPONDER" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((g) => {
          const S = !x && g.botId === l;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": S,
              className: `ovs-harness-menu-item ${S ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${g.botId}`,
              onMouseDown: (f) => f.preventDefault(),
              onClick: () => d(g.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  S ? "✓ " : "",
                  g.displayName
                ] }),
                /* @__PURE__ */ e.jsx("span", { children: g.paused ? "已暂停" : g.isRemoteHost ? g.hostLabel ?? "远端" : "本机" })
              ] })
            },
            g.botId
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
            onMouseDown: (g) => g.preventDefault(),
            onClick: r,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                x ? "✓ " : "",
                n === "zh-CN" ? "仅 @ 点名触发" : "Mentions only"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? "未 @ 时不自动派单" : "No auto-lead" })
            ] })
          }
        )
      ]
    }
  ) : null;
}
function Rs({
  open: s,
  locale: n,
  memberName: t,
  environments: l,
  activeEnvironmentId: x,
  sessions: d,
  activeSessionId: r,
  loading: g = !1,
  onClose: S,
  onSelectEnvironment: f,
  onSelectSession: C,
  onCreateNewSession: _,
  onRenameSession: u
}) {
  const [A, T] = i.useState(null), [$, L] = i.useState("");
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-session-popover",
      "data-testid": "member-session-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "对话会话切换与主机环境" : "Sessions & Host",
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
                onMouseDown: (N) => N.preventDefault(),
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
                onMouseDown: (N) => N.preventDefault(),
                onClick: S,
                children: "×"
              }
            )
          ] })
        ] }),
        l.length > 0 && f && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: l.map((N) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${N.id === x ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${N.id}`,
              disabled: !N.reachable,
              onMouseDown: (R) => R.preventDefault(),
              onClick: () => f(N.id),
              children: [
                "🖥 ",
                N.label
              ]
            },
            N.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        g ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: d.map((N) => {
          const R = N.sessionId === r, y = N.isGroupReadonlyProxy || N.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${R ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${N.sessionId}`,
              children: A === N.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${N.sessionId}`,
                    value: $,
                    onChange: (w) => L(w.target.value),
                    onKeyDown: (w) => {
                      if (w.key === "Enter") {
                        w.preventDefault();
                        const U = $.trim();
                        U && u(N.sessionId, U), T(null);
                      } else w.key === "Escape" && (w.preventDefault(), T(null));
                    },
                    autoFocus: !0
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": `session-rename-save-${N.sessionId}`,
                    onClick: () => {
                      const w = $.trim();
                      w && u(N.sessionId, w), T(null);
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
                    "aria-selected": R,
                    disabled: y,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${N.sessionId}`,
                    onMouseDown: (w) => w.preventDefault(),
                    onClick: () => C(N.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        R ? "✓ " : "",
                        N.title
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-badges", children: [
                        N.isHome && /* @__PURE__ */ e.jsx("small", { children: "Home" }),
                        N.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "群只读" }),
                        N.modelId && /* @__PURE__ */ e.jsx("small", { children: N.modelId })
                      ] })
                    ]
                  }
                ),
                !y && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${N.sessionId}`,
                    "aria-label": `重命名 ${N.title}`,
                    onMouseDown: (w) => w.preventDefault(),
                    onClick: () => {
                      T(N.sessionId), L(N.title);
                    },
                    children: "重命名"
                  }
                )
              ] })
            },
            N.sessionId
          );
        }) })
      ]
    }
  ) : null;
}
const Ts = i.memo(function({
  generationCard: n,
  locale: t,
  open: l,
  connectedMemberCount: x = 0,
  project: d,
  activeClip: r,
  activeGraph: g,
  luts: S,
  onToggleOpen: f,
  onUpdateColorGrade: C,
  onUpdateLut3d: _,
  onUpdateAudioMix: u,
  onSnapCutsToBeats: A,
  onApplyMotionTemplate: T,
  onSetClipTransition: $,
  onApplyCommercialMotion: L,
  onClearCommercialMotion: N,
  onApplyMotion3D: R,
  onClearMotion3D: y,
  onApplyProgrammaticMotion: w,
  onClearProgrammaticMotion: U,
  manimProbe: E = null,
  onApplyMathExplainer: k,
  onClearMathExplainer: P,
  onUpdateSubtitleCue: O,
  onUpdateVisualBible: D,
  onPatchMotionParam: H
}) {
  const [j, F] = i.useState(
    It[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [Q, oe] = i.useState("in"), [re, K] = i.useState("circleopen"), [Y, p] = i.useState(0.6), [M, Z] = i.useState("kinetic_title"), [B, J] = i.useState(
    dt[0].defaultParams.title
  ), [q, ce] = i.useState(
    dt[0].defaultParams.subtitle
  ), [ue, se] = i.useState(320), [I, X] = i.useState("#38BDF8"), de = Ct[0], [me, he] = i.useState(de.id), [Se, v] = i.useState(
    de.defaultScene.headline
  ), [te, le] = i.useState(
    de.defaultScene.subtitle
  ), [fe, ie] = i.useState(
    de.defaultScene.accentColor
  ), [ve, we] = i.useState(
    de.defaultScene.cameraOrbitDeg
  ), [ae, ee] = i.useState(
    de.defaultPostprocessing
  ), je = kt[0], [be, Ne] = i.useState(je.id), [_e, Ee] = i.useState(
    je.defaultParams.title
  ), [z, h] = i.useState(
    je.defaultParams.subtitle
  ), [G, xe] = i.useState(je.defaultParams.bpm), [Me, Re] = i.useState(
    je.defaultParams.accentColor
  ), pe = gt[0], [Te, ye] = i.useState(pe.id), [Ce, Be] = i.useState(
    pe.defaultScene.title
  ), [qe, We] = i.useState(
    pe.defaultScene.subtitle
  ), [$e, Ue] = i.useState(
    pe.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [He, Le] = i.useState(
    pe.defaultScene.accentColor
  ), Ae = (a) => {
    ye(a);
    const b = ft(a);
    Be(b.defaultScene.title), We(b.defaultScene.subtitle), Ue(
      b.defaultScene.equations[0] ?? b.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Le(b.defaultScene.accentColor);
  }, Ye = (a) => {
    he(a);
    const b = St(a);
    v(b.defaultScene.headline), le(b.defaultScene.subtitle), ie(b.defaultScene.accentColor), we(b.defaultScene.cameraOrbitDeg), ee(b.defaultPostprocessing);
  }, Xe = (a) => {
    Ne(a);
    const b = Sa(a);
    Ee(b.defaultParams.title), h(b.defaultParams.subtitle), xe(b.defaultParams.bpm), Re(b.defaultParams.accentColor);
  }, Qe = (a) => {
    Z(a);
    const b = ka(a);
    J(b.defaultParams.title), ce(b.defaultParams.subtitle), se(b.defaultParams.kpiValue), X(b.defaultParams.accentColor);
  }, Pe = g?.nodes.find((a) => a.kind === "color_grade"), Ie = g?.nodes.find((a) => a.kind === "lut_3d"), ke = Pe && Pe.kind === "color_grade" ? Pe.params : qt, Je = ha(S), Ve = d.audioMixSpec, De = Ve && Ve.targetLufs <= -15 ? -16 : -14, Ze = Ve?.ducking.enabled ?? !0, ze = Ve?.ducking.attenuationDb ?? -8, c = d.tracks.find((a) => a.kind === "subtitle"), V = c?.clips[0] ?? null, W = V?.subtitleCues[0] ?? null, ge = (Array.isArray(r?.metadata?.inspectParams) ? r.metadata.inspectParams : Array.isArray(r?.metadata?.motionInspectParams) ? r.metadata.motionInspectParams : []).filter(
    (a) => !!(a && typeof a == "object" && typeof a.name == "string")
  ), o = typeof r?.metadata?.motionSourceFilePath == "string" ? r.metadata.motionSourceFilePath : void 0, m = (a) => {
    !g || !Pe || Pe.kind !== "color_grade" || C(g.id, Pe.id, {
      ...ke,
      ...a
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
            onClick: f,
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
              n,
              r?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((a) => typeof r.metadata?.[a] == "string" ? /* @__PURE__ */ e.jsx("p", { children: r.metadata[a] }, a) : null)
              ] }),
              r && ge.length > 0 && /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", "data-testid": "inspector-motion-params", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "可调动效参数" : "Motion Parameters" }),
                ge.map((a) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a.label ?? a.name,
                    typeof a.value == "number" ? ` (${a.value})` : ""
                  ] }),
                  Array.isArray(a.options) && a.options.length > 0 ? /* @__PURE__ */ e.jsx(
                    "select",
                    {
                      className: "aio-text-input",
                      "data-testid": `inspector-motion-param-${a.name}`,
                      value: String(a.value),
                      onChange: (b) => H?.(r.id, a.name, b.target.value, o),
                      children: a.options.map((b) => /* @__PURE__ */ e.jsx("option", { value: b, children: b }, b))
                    }
                  ) : a.type === "color" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "color",
                      className: "aio-color-input",
                      "data-testid": `inspector-motion-param-${a.name}`,
                      value: String(a.value),
                      onChange: (b) => H?.(r.id, a.name, b.target.value, o)
                    }
                  ) : a.type === "boolean" || typeof a.value == "boolean" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      "data-testid": `inspector-motion-param-${a.name}`,
                      checked: !!a.value,
                      onChange: (b) => H?.(r.id, a.name, b.target.checked, o)
                    }
                  ) : a.type === "number" || typeof a.value == "number" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: a.min ?? 0,
                      max: a.max ?? 200,
                      step: a.step ?? 1,
                      value: Number(a.value),
                      "data-testid": `inspector-motion-param-${a.name}`,
                      onChange: (b) => H?.(r.id, a.name, Number(b.target.value), o)
                    }
                  ) : /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      "data-testid": `inspector-motion-param-${a.name}`,
                      value: String(a.value),
                      onChange: (b) => H?.(r.id, a.name, b.target.value, o)
                    }
                  )
                ] }, a.name))
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group ovs-visual-bible-card", "data-testid": "visual-bible-card", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-visual-bible-head", children: [
                  /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "视觉圣经 (Visual Bible)" : "Visual Bible" }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-compact ${d.visualBible?.locked ? "btn-primary" : "btn-secondary"}`,
                      "data-testid": "visual-bible-lock-toggle",
                      onClick: () => D?.({
                        ...d.visualBible ?? {},
                        locked: !d.visualBible?.locked
                      }),
                      children: d.visualBible?.locked ? t === "zh-CN" ? "已锁定" : "Locked" : t === "zh-CN" ? "锁定风格" : "Lock"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-visual-bible-meta", children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: "LUT:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("strong", { children: d.visualBible?.filmGrainAndLut ?? (Ie?.kind === "lut_3d" && Ie.params.lutId ? Ie.params.lutId : "未指定") })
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
                d.visualBible?.palette && d.visualBible.palette.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-visual-bible-swatches", children: d.visualBible.palette.map((a, b) => /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "ovs-visual-bible-swatch",
                    title: a,
                    style: { background: a }
                  },
                  `${a}_${b}`
                )) })
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    ke.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: ke.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (a) => m({ exposure: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    ke.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: ke.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (a) => m({ contrast: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    ke.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: ke.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (a) => m({ saturation: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    ke.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: ke.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (a) => m({ temperature: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    ke.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: ke.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (a) => {
                        const b = Number(a.target.value);
                        m({ lift: [b, b, b] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    ke.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: ke.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (a) => {
                        const b = Number(a.target.value);
                        m({ gamma: [b, b, b] });
                      }
                    }
                  )
                ] }),
                Ie && Ie.kind === "lut_3d" && g && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Ie.params.lutId ?? "__none__",
                        onChange: (a) => _(
                          g.id,
                          Ie.id,
                          a.target.value === "__none__" ? null : a.target.value,
                          Ie.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Je.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.id, children: a.title }, a.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Ie.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Ie.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (a) => _(
                          g.id,
                          Ie.id,
                          Ie.params.lutId,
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
                      onClick: () => u(-14, Ze, ze),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${De === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-16, Ze, ze),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Ze,
                      onChange: (a) => u(
                        De,
                        a.target.checked,
                        ze
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    ze,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: A,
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
                            className: `btn btn-secondary btn-compact ${Q === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => oe("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${Q === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => oe("out"),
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
                            value: re,
                            onChange: (a) => K(
                              a.target.value
                            ),
                            children: Wt.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.presetId, children: t === "zh-CN" ? `${a.displayNameZh} (${a.presetId})` : a.displayNameEn }, a.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          Y.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: Y,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (a) => p(Number(a.target.value))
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
                              r && $?.(r.id, Q, {
                                id: `tr_${r.id}_${Q}`,
                                presetId: re,
                                durationSec: Y,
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
                            disabled: !r || !(Q === "in" ? r.transitionIn : r.transitionOut),
                            onClick: () => {
                              r && $?.(r.id, Q, null);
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
                          children: dt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${M === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${a.id}`,
                              onClick: () => Qe(a.id),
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
                            onChange: (a) => J(a.target.value)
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
                            value: q,
                            onChange: (a) => ce(a.target.value)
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
                              value: ue,
                              onChange: (a) => se(Math.max(0, Number(a.target.value) || 0))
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
                              value: I,
                              onChange: (a) => X(a.target.value)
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
                              r && L?.(r.id, M, {
                                title: B.trim() || "ORCA VIDEO STUDIO",
                                subtitle: q,
                                kpiValue: ue,
                                accentColor: I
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
                              r && N?.(r.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ct.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${me === a.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: Se,
                                onChange: (a) => v(a.target.value)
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
                                  value: te,
                                  onChange: (a) => le(a.target.value)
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
                                  onChange: (a) => ie(a.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              ve,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: ve,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (a) => we(Number(a.target.value))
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
                                  checked: ae.bloom.enabled,
                                  onChange: (a) => ee((b) => ({
                                    ...b,
                                    bloom: { ...b.bloom, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                ae.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ae.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: ae.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (a) => ee((b) => ({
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
                                  checked: ae.glitch.enabled,
                                  onChange: (a) => ee((b) => ({
                                    ...b,
                                    glitch: { ...b.glitch, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(ae.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            ae.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ae.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (a) => ee((b) => ({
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
                                  checked: ae.noise.enabled,
                                  onChange: (a) => ee((b) => ({
                                    ...b,
                                    noise: { ...b.noise, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(ae.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            ae.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: ae.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (a) => ee((b) => ({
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
                                  checked: ae.depthOfField.enabled,
                                  onChange: (a) => ee((b) => ({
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
                                ae.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            ae.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: ae.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (a) => ee((b) => ({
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
                                  checked: ae.vignette.enabled,
                                  onChange: (a) => ee((b) => ({
                                    ...b,
                                    vignette: { ...b.vignette, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(ae.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            ae.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ae.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (a) => ee((b) => ({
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
                                  checked: ae.godRays.enabled,
                                  onChange: (a) => ee((b) => ({
                                    ...b,
                                    godRays: { ...b.godRays, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                ae.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ae.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: ae.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (a) => ee((b) => ({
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
                                disabled: !r,
                                onClick: () => {
                                  if (!r) return;
                                  const a = St(me);
                                  R?.(r.id, {
                                    ...a.defaultScene,
                                    presetId: me,
                                    headline: Se.trim() || "ORCA STUDIO 3D",
                                    subtitle: te,
                                    accentColor: fe,
                                    cameraOrbitDeg: ve,
                                    postprocessing: ae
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
                                  r && y?.(r.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: kt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${be === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${a.id}`,
                              onClick: () => Xe(a.id),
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
                                value: _e,
                                onChange: (a) => Ee(a.target.value)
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
                                  value: G,
                                  onChange: (a) => xe(Math.max(40, Math.min(240, Number(a.target.value) || 120)))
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
                                  onChange: (a) => Re(a.target.value)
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
                                  r && w?.(r.id, be, {
                                    title: _e.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: z,
                                    bpm: G,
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
                                disabled: !r || !r.metadata?.programmaticMotion,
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: gt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Te === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${a.id}`,
                              onClick: () => Ae(a.id),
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
                                value: Ce,
                                onChange: (a) => Be(a.target.value)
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
                                  value: $e,
                                  onChange: (a) => Ue(a.target.value)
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
                                  value: He,
                                  onChange: (a) => Le(a.target.value)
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
                                  const a = ft(Te), b = $e.trim(), Ke = b ? [b, ...a.defaultScene.equations.slice(1)] : [...a.defaultScene.equations];
                                  k?.(r.id, {
                                    ...a.defaultScene,
                                    templateId: Te,
                                    title: Ce.trim() || a.defaultScene.title,
                                    subtitle: qe,
                                    equations: Ke,
                                    accentColor: He,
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
                          value: j,
                          onChange: (a) => F(a.target.value),
                          children: It.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.id, children: a.name }, a.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !r,
                          onClick: () => {
                            r && T(r.id, j);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    c && V && W && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: W.text,
                          onChange: (a) => O(c.id, V.id, {
                            ...W,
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
}), Va = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function $s({
  open: s,
  locale: n,
  projectName: t,
  orcaHostProbe: l,
  orcaConnection: x,
  orcaGroupTitle: d,
  discoveredBots: r,
  boundProjectPath: g,
  probing: S,
  onClose: f,
  onRecheckHost: C,
  onOpenOrcaApp: _,
  onImportTeam: u,
  onBindAndWatchProject: A,
  onCopyText: T
}) {
  const [$, L] = i.useState(null), [N, R] = i.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!s) return null;
  const y = l?.status ?? "not_installed", w = l?.installPluginCommand ?? Yt, U = g ?? x?.boundProjectPath ?? null, E = x?.liveSyncPhase ?? (U ? "watching" : "unbound"), k = r.filter((j) => j.origin === "orca_real_bot"), P = k.filter((j) => j.signals.explicitProjectBinding || j.linkState === "linked_ready"), O = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void _().then(L),
      children: "在 Orca 中打开"
    }
  ), D = async () => {
    const j = await T(w);
    L(
      j ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${w}`
    );
  }, H = async () => {
    let j = U;
    if (j || (j = await A()), !j) return;
    const F = j, Q = Xt({
      projectFilePath: F,
      projectName: t,
      userIntentZh: N.trim() || "请四位 Bot 协同优化当前视频工程"
    }), oe = await T(Q);
    L(
      oe ? `已复制多 Bot 协作指令（已嵌入工程路径：${F}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": y,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: l?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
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
        y === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
                onClick: () => void D(),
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
              onClick: C,
              children: S ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        y === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            O,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: S,
                onClick: C,
                children: S ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        y === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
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
                onClick: () => void D(),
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
              onClick: C,
              children: S ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        y === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: P.length > 0 ? Va[E] ?? E : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${k.length} 位本机/远端真实 Bot` }),
          d?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: n === "zh-CN" ? `已绑定 Orca 协作群「${d}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${d}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          P.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: P.map((j) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: j.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: j.isRemoteHost ? `远端 · ${j.hostLabel ?? j.server?.name ?? j.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: j.paused ? "暂停" : j.linkState === "linked_ready" && l?.runtimeReachable ? "在线" : "待命" })
          ] }, j.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: U ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: N,
                onChange: (j) => R(j.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            O,
            P.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: u, children: "导入 Orca 团队" }),
            !U && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  A().then((j) => {
                    j && L(`已绑定并开启 Live Sync：${j}`);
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
        $ && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: $ })
      ]
    }
  );
}
const Ha = {
  not_connected: "尚未关联远程仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已与云端同步",
  dirty_changes: "有本地改动待同步",
  syncing: "正在同步版本…",
  error: "同步遇到问题"
}, Lt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Za(s, n) {
  const t = s instanceof Error ? s.message : typeof s == "string" ? s : s != null ? String(s) : "", l = `${n ?? ""} ${t}`.replace(/`/g, "").trim(), x = l.toUpperCase(), d = l.toLowerCase();
  if (x.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (x.includes("UNTRUSTED_REPO_PATH") || x.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (x.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (x.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (x.includes("AUTH_REQUIRED") || d.includes("not logged into any github hosts") || d.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (x.includes("REMOTE_CONFLICT") || d.includes("non-fast-forward") || d.includes("fetch first") || d.includes("updates were rejected") || d.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (x.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (x.includes("INVALID_BRANCH_NAME"))
    return d.includes("directly from") || d.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (x.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (x.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先开启本地版本历史或关联远程仓库。";
  if (x.includes("ETIMEDOUT") || x.includes("ECONNREFUSED") || d.includes("timed out") || d.includes("timeout") || d.includes("could not resolve host") || d.includes("failed to connect") || d.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (x.includes("GH_COMMAND_FAILED") || x.includes("GIT_COMMAND_FAILED"))
    return d.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先选择或新建远程仓库。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const r = t.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !r || Lt.test(r) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : r;
}
function Ge(s, n) {
  const t = n.repoSlug.trim(), l = n.commitMessage.trim(), x = n.branchName.trim();
  switch (s) {
    case "init_backup":
      return {
        ...l ? { commitMessage: l } : {},
        ...t ? { repoFullName: t } : {}
      };
    case "connect_repo":
      return {
        ...t ? { repoFullName: t } : {},
        ...l ? { commitMessage: l } : {}
      };
    case "commit_version":
      return {
        ...l ? { commitMessage: l } : {}
      };
    case "create_variant_branch":
      return {
        branchName: x || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: l || "剪辑方案评审 PR"
      };
  }
}
function _t(s) {
  const n = s.trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9_.-]+$/.test(n))
    return !1;
  const [t, l] = n.split("/");
  return !t || !l ? !1 : t !== "." && t !== ".." && l !== "." && l !== ".." && !n.includes("..");
}
function Et(s) {
  return (s ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "orca-video-project";
}
function Mt(s) {
  const n = Date.parse(s);
  if (!Number.isFinite(n)) return "";
  try {
    return new Date(n).toLocaleString("zh-CN", {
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
  locale: n,
  githubBinding: t,
  boundProjectPath: l,
  projectId: x,
  projectName: d,
  activeTimelineName: r,
  accountContext: g,
  accountLoading: S = !1,
  versionHistory: f,
  historyLoading: C = !1,
  autoCheckpointEnabled: _ = !0,
  busy: u,
  statusMessage: A,
  onClose: T,
  onBindProject: $,
  onRefreshContext: L,
  onCopyText: N,
  onOpenExternalUrl: R,
  onToggleAutoCheckpoint: y,
  onRollbackVersion: w,
  onRunAction: U
}) {
  const E = r ? `更新「${r}」时间轴` : "保存当前剪辑版本", [k, P] = i.useState(t?.repoFullName ?? ""), [O, D] = i.useState(""), [H, j] = i.useState("all"), [F, Q] = i.useState(!1), [oe, re] = i.useState("variant/warm-cut"), [K, Y] = i.useState(E), [p, M] = i.useState(!1), [Z, B] = i.useState("existing"), [J, q] = i.useState(""), [ce, ue] = i.useState(() => Et(d)), [se, I] = i.useState(!1), [X, de] = i.useState(null), me = i.useRef(t?.repoFullName), he = `${x ?? ""}\0${l ?? ""}`, Se = i.useRef(he), v = i.useRef(!1);
  i.useEffect(() => {
    Se.current !== he && (Se.current = he, me.current = null, P(""), D(""), j("all"), Q(!1), ue(Et(d)), de(null), M(!1), B("existing"));
  }, [he, d]), i.useEffect(() => {
    s && !v.current && (L?.(), de(null)), v.current = s;
  }, [s, L]), i.useEffect(() => {
    p || Y(E);
  }, [p, E]), i.useEffect(() => {
    const h = t?.repoFullName;
    h && h !== me.current && (me.current = h, P((G) => G.trim().length === 0 ? h : G));
  }, [t?.repoFullName, he]);
  const te = i.useMemo(() => {
    const h = [];
    g?.login && h.push(g.login);
    for (const G of g?.orgs ?? [])
      G && !h.includes(G) && h.push(G);
    for (const G of g?.repos ?? []) {
      const xe = G.nameWithOwner.split("/")[0]?.trim();
      xe && !h.includes(xe) && h.push(xe);
    }
    return h;
  }, [g?.login, g?.orgs, g?.repos]);
  i.useEffect(() => {
    !J && te[0] && q(te[0]);
  }, [J, te]), i.useEffect(() => {
    H !== "all" && !te.includes(H) && j("all");
  }, [te, H]);
  const le = g?.repos ?? [], fe = i.useMemo(() => {
    const h = O.trim().toLowerCase();
    return le.filter((G) => H !== "all" && (G.nameWithOwner.split("/")[0] ?? "") !== H ? !1 : h ? G.nameWithOwner.toLowerCase().includes(h) || (G.description?.toLowerCase().includes(h) ?? !1) : !0).slice(0, 50);
  }, [le, O, H]);
  if (!s) return null;
  const ie = t?.status ?? "not_connected", ve = !!t?.repoFullName, we = ve && (ie === "bound_clean" || ie === "dirty_changes" || ie === "syncing" || ie === "error"), ae = !!(f?.isGitRepo || t?.lastCommitSha), ee = k.trim(), je = _t(ee), be = t?.pendingChangeSummary ?? [], Ne = {
    repoSlug: k,
    commitMessage: K,
    branchName: oe
  }, _e = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, Ee = A ? Lt.test(A) ? Za(A) : A.replace(/`/g, "") : null, z = (h) => {
    R && R(h);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": ie,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !ve && ie === "bound_clean" ? "本地 Git 版本历史已启用" : !ve && ie === "dirty_changes" ? "有本地改动待快照" : Ha[ie] ?? ie })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: T,
              children: "×"
            }
          )
        ] }),
        ie === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                    onClick: () => N?.("gh auth login"),
                    children: "复制登录命令"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-recheck-auth-btn",
                    disabled: u || S,
                    onClick: () => L?.(),
                    children: "重新检测登录状态"
                  }
                )
              ] })
            ]
          }
        ),
        l && ie !== "auth_required" && !we && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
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
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地快照" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: t.lastCommitSha.slice(0, 10) })
          ] })
        ] }),
        !l && ie !== "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-onboarding-card aio-github-guide",
            "data-testid": "github-two-step-guide",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第一步：保存独立工程目录" }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "将工程保存到专属文件夹，自动配置 .gitignore 排除大型媒体文件并开启实时同步。" }),
                $ && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: u,
                    onClick: () => void $(),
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
        !we && ie !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
          (S || g == null) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-loading", children: [
            /* @__PURE__ */ e.jsx(lt, {}),
            /* @__PURE__ */ e.jsx("span", { children: "正在读取 GitHub 账号与仓库列表…" })
          ] }),
          g?.status === "authenticated" && g.login && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-badge", children: [
            /* @__PURE__ */ e.jsx(lt, {}),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "已登录：",
              g.login
            ] }),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "已加载 ",
              le.length,
              " 个仓库"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-refresh-repos",
                disabled: u || S,
                onClick: () => L?.(),
                children: "刷新仓库"
              }
            )
          ] }),
          !S && g != null && (g.status !== "authenticated" || !!g.messageZh) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-error", "data-testid": "github-account-error-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: g.messageZh?.replace(/`/g, "") || "GitHub 账号或仓库列表加载失败，请点击重试。" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-retry-repos",
                disabled: u || S,
                onClick: () => L?.(),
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
                "aria-selected": Z === "existing",
                className: `aio-tool-btn ${Z === "existing" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-existing",
                onClick: () => B("existing"),
                children: "关联已有仓库"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": Z === "new_private",
                className: `aio-tool-btn ${Z === "new_private" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-new-private",
                onClick: () => B("new_private"),
                children: "一键新建私有仓库"
              }
            )
          ] }),
          Z === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            le.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              te.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-owner-filters", "data-testid": "github-owner-filters", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${H === "all" ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": "github-owner-filter-all",
                    onClick: () => j("all"),
                    children: "全部"
                  }
                ),
                te.map((h) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${H === h ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": `github-owner-filter-${h}`,
                    onClick: () => j(h),
                    children: h
                  },
                  h
                ))
              ] }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-repo-input",
                  placeholder: "搜索并筛选已有仓库…",
                  value: O,
                  onChange: (h) => {
                    const G = h.target.value;
                    D(G), _t(G) && P(G.trim());
                  }
                }
              ),
              fe.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: fe.map((h) => {
                const G = ee === h.nameWithOwner;
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-repo-item ${G ? "aio-github-repo-item-selected" : ""}`,
                    "data-testid": `github-repo-item-${h.nameWithOwner}`,
                    onClick: () => P(h.nameWithOwner),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-github-repo-main", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-name", children: [
                          G ? "✓ " : "",
                          h.nameWithOwner
                        ] }),
                        h.description && /* @__PURE__ */ e.jsx("span", { className: "aio-github-repo-desc", title: h.description, children: h.description })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "badge", children: h.isPrivate ? "私有" : "公开" }),
                        h.updatedAt && /* @__PURE__ */ e.jsx("span", { children: Mt(h.updatedAt) })
                      ] })
                    ]
                  },
                  h.nameWithOwner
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
                  onClick: () => Q((h) => !h),
                  children: F ? "收起手动输入" : "找不到目标仓库？手动输入 owner/repo"
                }
              ),
              F && /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-manual-repo-input",
                  placeholder: "输入 owner/repo（例如 IcestoneTech/brand-promo）",
                  value: k,
                  onChange: (h) => P(h.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-github-selected-preview", "data-testid": "github-selected-repo-preview", children: je ? /* @__PURE__ */ e.jsxs("span", { children: [
              "已选仓库：",
              /* @__PURE__ */ e.jsx("code", { children: ee })
            ] }) : /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: le.length > 0 ? "请在上方列表点击选择仓库" : "请先重试加载仓库，或展开手动输入 owner/repo" }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: u || !je,
                  onClick: () => U(
                    "connect_repo",
                    Ge("connect_repo", Ne)
                  ),
                  children: "关联并同步"
                }
              ),
              !ae && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-init-backup",
                  disabled: u,
                  onClick: () => U(
                    "init_backup",
                    Ge("init_backup", Ne)
                  ),
                  children: "仅初始化本地备份"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", "data-testid": "github-new-private-panel", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-new-repo-row", children: [
              te.length > 0 ? /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  value: J || te[0],
                  onChange: (h) => q(h.target.value),
                  children: te.map((h) => /* @__PURE__ */ e.jsx("option", { value: h, children: h }, h))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: "owner / 组织名",
                  value: J,
                  onChange: (h) => q(h.target.value)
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
                  value: ce,
                  onChange: (h) => ue(h.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-connect-repo",
                disabled: u || !ce.trim(),
                onClick: () => {
                  const h = (J || te[0] || "").trim(), G = ce.trim(), xe = h ? `${h}/${G}` : G;
                  U("connect_repo", {
                    repoFullName: xe,
                    visibility: "private",
                    commitMessage: K.trim() || E
                  });
                },
                children: "一键新建私有仓库并同步"
              }
            )
          ] })
        ] }),
        we && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connected-panel", "data-testid": "github-connected-card", children: [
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
                /* @__PURE__ */ e.jsx(lt, {}),
                _e ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-link-btn",
                    "data-testid": "github-repo-url",
                    onClick: () => z(_e),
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
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "同步状态" }),
              /* @__PURE__ */ e.jsx("span", { "data-testid": "github-dirty-count", children: be.length > 0 ? ve ? `${be.length} 处改动待同步` : `${be.length} 处本地改动` : ve ? "已与云端同步" : "本地 Git 版本历史已启用" })
            ] }),
            t?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
              /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: t.lastCommitSha.slice(0, 10) })
            ] }),
            t?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-link-btn",
                  "data-testid": "github-pr-url",
                  onClick: () => z(t.openPrUrl),
                  children: t.openPrUrl
                }
              )
            ] })
          ] }),
          be.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-diff-preview", "data-testid": "github-diff-preview", children: [
            be.slice(0, 4).map((h) => /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "• ",
              h
            ] }, h)),
            be.length > 4 && /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "…其余 ",
              be.length - 4,
              " 项"
            ] })
          ] }),
          be.length > 0 || ie === "dirty_changes" || ie === "error" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                "aria-label": "提交说明",
                value: K,
                onChange: (h) => {
                  M(!0), Y(h.target.value);
                }
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-commit-version",
                disabled: u,
                onClick: () => U(
                  "commit_version",
                  Ge("commit_version", Ne)
                ),
                children: u ? "正在同步…" : "同步到 GitHub"
              }
            )
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-clean-row", "data-testid": "github-clean-state", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前已是最新版本" }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              _e && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-view-remote-btn",
                  onClick: () => z(_e),
                  children: "在 GitHub 查看"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-refresh-status-btn",
                  disabled: u,
                  onClick: () => L?.(),
                  children: "刷新状态"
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
                "aria-expanded": se,
                onClick: () => I((h) => !h),
                children: /* @__PURE__ */ e.jsxs("span", { children: [
                  "分支与评审 / 高级 Git ",
                  se ? "▴" : "▾"
                ] })
              }
            ),
            se && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-advanced-body", "data-testid": "github-advanced-drawer", children: [
              /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                /* @__PURE__ */ e.jsx("span", { children: "变体分支名" }),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "github-branch-input",
                    value: oe,
                    onChange: (h) => re(h.target.value)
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
                    onClick: () => U(
                      "create_variant_branch",
                      Ge("create_variant_branch", Ne)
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
                    onClick: () => U(
                      "open_review_pr",
                      Ge("open_review_pr", Ne)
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
                    onClick: () => U(
                      "init_backup",
                      Ge("init_backup", Ne)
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
                      value: k,
                      onChange: (h) => P(h.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "github-action-connect-repo",
                      disabled: u,
                      onClick: () => U(
                        "connect_repo",
                        Ge("connect_repo", Ne)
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
            /* @__PURE__ */ e.jsx("strong", { children: "版本历史与一键回滚" }),
            y && /* @__PURE__ */ e.jsxs("label", { className: "aio-github-checkpoint-toggle", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  "data-testid": "github-auto-checkpoint-toggle",
                  checked: _,
                  onChange: (h) => y(h.target.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "Agent 改片前自动存 Git 快照" })
            ] })
          ] }),
          f?.isGitRepo ? f.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "暂无提交记录" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: f.commits.map((h) => {
            const G = X === h.sha;
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: `aio-github-history-item ${h.isHead ? "aio-github-history-item-head" : ""}`,
                "data-testid": `github-history-item-${h.shortSha}`,
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-github-history-subject", title: h.subject, children: h.subject }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-badges", children: [
                      h.isHead && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前版本" }),
                      h.isAutoCheckpoint && /* @__PURE__ */ e.jsx("span", { className: "badge badge-tech", children: "Agent 自动快照" }),
                      h.isRollback && /* @__PURE__ */ e.jsx("span", { className: "badge", children: "回滚" })
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-meta", children: [
                    /* @__PURE__ */ e.jsx("code", { children: h.shortSha }),
                    /* @__PURE__ */ e.jsx("span", { children: Mt(h.committedAtIso) }),
                    !h.isHead && w && !G && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${h.shortSha}`,
                        disabled: u,
                        onClick: () => de(h.sha),
                        children: "回滚到此版本"
                      }
                    )
                  ] }),
                  G && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${h.shortSha}`, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "确认回滚？当前改动会先自动存为保护快照，不会丢失任何音视频素材" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `github-rollback-confirm-${h.shortSha}`,
                          disabled: u,
                          onClick: () => {
                            de(null), w?.(h.sha);
                          },
                          children: "确认回滚"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `github-rollback-cancel-${h.shortSha}`,
                          onClick: () => de(null),
                          children: "取消"
                        }
                      )
                    ] })
                  ] })
                ]
              },
              h.sha
            );
          }) }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-empty", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: C ? "正在读取版本历史…" : "开启本地 Git 版本历史后，Agent 每次改片前将自动保存可随时无损回滚的快照。" }),
            l && !C && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-enable-local-history-btn",
                disabled: u,
                onClick: () => U("init_backup", {
                  commitMessage: "初始化本地 Git 版本历史"
                }),
                children: "开启本地 Git 版本历史"
              }
            )
          ] })
        ] }),
        Ee && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: Ee
          }
        )
      ]
    }
  );
}
function Os({
  open: s,
  locale: n,
  revision: t,
  invariantsValid: l,
  boundProjectPath: x,
  diagnostics: d,
  statusNote: r,
  onClose: g,
  onOpenProjectFile: S,
  onNewProject: f,
  onSaveProjectFile: C,
  onSaveProjectFileAs: _,
  onOpenModelSettings: u
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-system-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "工程文件与运行状态" : "Project & Diagnostics",
      "data-testid": "system-status-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "工程文件与本地运行状态" : "Project & Diagnostics" }),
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
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          f && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: f,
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
          C && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: C,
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
          u && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                g(), u();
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
const Ka = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], ut = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Ga(s, n = "timeline") {
  const t = s.normalize("NFC").replace(/\.\.+/g, "-").replace(/[\\/:*?"<>|\u0000-\u001f\s]+/g, "-").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 48);
  return t || n.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "timeline";
}
function zs({
  project: s,
  open: n,
  initialFormat: t = "otio",
  manifests: l = s.exportManifests,
  outputDir: x = ".work/renders",
  overlayAssets: d,
  captureOverlayAssets: r,
  provider: g,
  onClose: S,
  onPlanExport: f,
  hostAdapter: C
}) {
  const [_, u] = i.useState(t), [A, T] = i.useState(!0), [$, L] = i.useState(!0), [N, R] = i.useState(
    "relative"
  ), [y, w] = i.useState("h264_videotoolbox"), [U, E] = i.useState(!1), [k, P] = i.useState("mp4"), [O, D] = i.useState(null), [H, j] = i.useState(!1), [F, Q] = i.useState(!1), [oe, re] = i.useState(""), [K, Y] = i.useState(), p = i.useRef(), M = _ === "local-render", Z = !!C?.runLocalFfmpegExport, B = M ? C?.runLocalFfmpegExport : void 0, J = ba(s, n && B ? C?.resolveMediaPlaybackUrl : void 0), [q, ce] = i.useState(), ue = q === s.revision;
  i.useEffect(() => {
    ce(void 0), Y(void 0);
  }, [n, s.id, M]);
  const se = J.pending || J.empty || !!J.missing.length && !ue, I = y === "prores_ks" ? "mov" : k, X = Qt(s), de = Jt(s), me = X.find((z) => z.id === de) ?? X[0], he = xa(me), Se = va(s.settings.width, s.settings.height), v = X.length > 1 ? `-${Ga(me.name, me.id)}` : "", te = i.useMemo(() => ({
    videoCodec: y,
    container: I,
    audioCodec: y === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${s.revision}${v}.${I}`
  }), [I, s.revision, v, y]), le = y === "prores_ks" && U, fe = i.useMemo(
    () => ga(s, _, {
      otio: { includeTakeCandidates: A },
      fcpxml: { includeSubtitles: $, mediaPathMode: N },
      localRender: te,
      alphaMode: le ? "straight" : "none",
      outputDir: x,
      overlayAssets: d,
      // Only the main process can supply authorized media and temporary stills.
      provider: B ? null : g
    }),
    [
      s,
      _,
      B,
      A,
      $,
      N,
      te,
      le,
      x,
      d,
      g
    ]
  ), [ie, ve] = i.useState(
    null
  ), [we, ae] = i.useState(!1);
  i.useEffect(() => {
    if (!n || B || _ !== "local-render" || !r || d) {
      ve(null), ae(!1);
      return;
    }
    let z = !1;
    const h = typeof AbortController < "u" ? new AbortController() : null;
    return ve(null), ae(!0), fa(s, _, {
      otio: { includeTakeCandidates: A },
      fcpxml: { includeSubtitles: $, mediaPathMode: N },
      localRender: te,
      alphaMode: le ? "straight" : "none",
      outputDir: x,
      captureOverlayAssets: r,
      ...h ? { signal: h.signal } : {},
      provider: g
    }).then((G) => {
      z || h?.signal.aborted || ve(G);
    }).catch(() => {
      z || h?.signal.aborted || ve(null);
    }).finally(() => {
      z || h?.signal.aborted || ae(!1);
    }), () => {
      z = !0, h?.abort();
    };
  }, [
    n,
    s,
    _,
    A,
    $,
    N,
    te,
    B,
    le,
    x,
    d,
    r,
    g
  ]);
  const ee = ie ?? fe, je = i.useMemo(() => M ? Z && ee.mode === "stage-a-preview" ? [] : ee.warnings.filter(
    (z) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(z)
  ) : ee.warnings, [Z, M, ee.mode, ee.warnings]), be = i.useMemo(() => {
    const { videoTracks: z, video: h, audio: G, anyAudioSolo: xe, clipVolumeDb: Me } = ea(s.tracks), Re = G.some((ye) => ye.mediaRef.kind !== "missing" && (Me[ye.id] ?? 0) > -120), Te = !(xe && !z[0]?.solo) && h.some(
      (ye) => ye.mediaRef.kind !== "missing" && ye.mediaRef.metadata?.hasAudio === !0 && (Me[ye.id] ?? 0) > -120
    );
    return Re || Te;
  }, [s.tracks]);
  i.useEffect(() => C?.onLocalFfmpegExportProgress?.(({ jobId: z, percent: h }) => {
    p.current?.id === z && Number.isFinite(h) && D((G) => G === null ? null : Math.max(G, Math.min(h, 100)));
  }), [C]);
  const Ne = async () => {
    if (!(!f || F)) {
      Q(!0), re("");
      try {
        M ? (await f(_, {
          localRender: te,
          alphaMode: le ? "straight" : "none",
          outputDir: x,
          overlayAssets: d
        }), re("已生成离线导出方案。")) : await f(_);
      } catch {
        re("无法保存导出方案，请重试。");
      } finally {
        Q(!1);
      }
    }
  }, _e = () => {
    p.current && (j(!0), p.current.abort.abort(), C?.cancelLocalFfmpegExport?.(p.current.id).catch(() => {
    }));
  }, Ee = async () => {
    if (!B || p.current || se) return;
    const z = crypto.randomUUID(), h = new AbortController();
    p.current = { id: z, abort: h }, D(0), Y(void 0);
    try {
      const G = {
        ...te,
        container: I,
        videoCodec: y,
        outputFileName: te.outputFileName,
        audioCodec: te.audioCodec,
        width: s.settings.width,
        height: s.settings.height,
        fps: s.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, xe = d ?? await r?.(s, G, { outputDir: x, signal: h.signal });
      h.signal.throwIfAborted(), Y(await B({
        jobId: z,
        project: s,
        spec: G,
        overlayAssets: xe,
        includeSubtitles: $,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: ue && !!J.missing.length,
        alphaMode: le ? "straight" : "none"
      }));
    } catch (G) {
      Y(h.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: G instanceof Error ? G.message : "导出失败。" });
    } finally {
      p.current = void 0, D(null), j(!1);
    }
  };
  return n ? /* @__PURE__ */ e.jsx(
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
                      me.name,
                      " · ",
                      Se,
                      " ·",
                      " ",
                      s.settings.width,
                      " × ",
                      s.settings.height,
                      " ·",
                      " ",
                      s.settings.fps,
                      " 帧/秒 · ",
                      he.toFixed(1),
                      "s · 版本 ",
                      s.revision,
                      " ·",
                      " ",
                      l.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    we && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${B && se ? "" : ee.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: B && se ? J.pending ? "检查素材" : "待绑定素材" : ee.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    S && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: S,
                        disabled: O !== null,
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
                children: ja.map((z) => {
                  const h = z.format === _;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": h,
                      className: `btn ${h ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        u(z.format), re("");
                      },
                      disabled: O !== null || F,
                      children: z.format === "local-render" ? "MP4 / MOV" : z.label
                    },
                    z.format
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
                        checked: A,
                        onChange: (z) => T(z.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  B && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: $,
                          disabled: O !== null,
                          onChange: (z) => L(z.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    J.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !J.pending && !!J.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        J.missing.map((z) => z.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: ue,
                            disabled: O !== null,
                            onChange: (z) => ce(z.target.checked ? s.revision : void 0)
                          }
                        ),
                        " ",
                        J.draftLabel
                      ] })
                    ] })
                  ] }),
                  _ === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: $,
                          onChange: (z) => L(z.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ut,
                          value: N,
                          onChange: (z) => R(
                            z.target.value === "absolute" ? "absolute" : "relative"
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
                  M && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ut,
                          value: I,
                          disabled: y === "prores_ks" || O !== null,
                          onChange: (z) => P(z.target.value === "mov" ? "mov" : "mp4"),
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
                          style: ut,
                          value: y,
                          disabled: O !== null,
                          onChange: (z) => w(
                            z.target.value
                          ),
                          children: Ka.map((z) => /* @__PURE__ */ e.jsx("option", { value: z.value, children: z.label }, z.value))
                        }
                      )
                    ] }),
                    y === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: U,
                          disabled: O !== null,
                          onChange: (z) => E(z.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !M && ee.metrics.map((z) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                z.label,
                ": ",
                z.value
              ] }, z.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                ee.fileName
              ] })
            ] }),
            (M && !Z || je.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  M && !Z && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  je.map((z, h) => /* @__PURE__ */ e.jsx("div", { children: z }, h))
                ]
              }
            ),
            M && !be && /* @__PURE__ */ e.jsx(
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
                children: M ? "导出参数无效，请检查项目和所选格式。" : ee.validationIssues.map((z, h) => /* @__PURE__ */ e.jsx("div", { children: z }, h))
              }
            ),
            !M && /* @__PURE__ */ e.jsx(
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
            B && O !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: O, max: 100 }),
              " ",
              O,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: H, onClick: _e, children: H ? "正在取消…" : "取消导出" })
            ] }),
            B && K && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: K.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: `badge ${K.audioSilent || !K.hasAudio ? "" : "badge-ok"}`,
                  "data-testid": "export-audio-status-badge",
                  style: K.audioSilent || !K.hasAudio ? { background: "rgba(251, 191, 36, 0.16)", color: "var(--accent-amber, #fbbf24)" } : void 0,
                  children: K.audioSilent || !K.hasAudio ? "静音导出" : typeof K.audioMeanVolumeDb == "number" && Number.isFinite(K.audioMeanVolumeDb) ? `有声 · ${K.audioMeanVolumeDb.toFixed(1)} dB` : "有声"
                }
              ) }),
              K.audioWarning && /* @__PURE__ */ e.jsx("p", { style: { margin: "6px 0 0", fontSize: 12, color: "var(--accent-amber, #fbbf24)" }, children: K.audioWarning }),
              /* @__PURE__ */ e.jsx("p", { children: K.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (K.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                K.durationSeconds.toFixed(2),
                " 秒 · ",
                K.width,
                " × ",
                K.height
              ] }),
              C?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                C?.revealExportedFile?.(K.outputPath).catch((z) => {
                  Y({ ok: !1, code: "REVEAL_FAILED", message: z instanceof Error ? z.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              K.audioSilent && /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "badge",
                  "data-testid": "export-audio-status-badge",
                  style: { background: "rgba(248, 113, 113, 0.16)", color: "var(--accent-danger, #f87171)", marginRight: 8 },
                  children: "导出拦截 · 音轨静音"
                }
              ),
              K.message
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: oe ? /* @__PURE__ */ e.jsx("span", { role: "status", children: oe }) : M ? Z ? "桌面端视频导出" : "离线导出方案" : `${ee.title} (${ee.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: B ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: se || !ee.validationValid || O !== null,
                      onClick: () => void Ee(),
                      children: [
                        "导出 ",
                        I.toUpperCase()
                      ]
                    }
                  ) : f && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ee.validationValid || F || we,
                      onClick: () => void Ne(),
                      children: M ? "生成离线导出方案" : `生成 ${_.toUpperCase()} 导出方案`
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
const qa = [
  { id: "prompt_brush", labelZh: "涂抹局部重绘", labelEn: "Prompt Brush", hintZh: "局部区域提示词修补/替换" },
  { id: "relight", labelZh: "局部重打光", labelEn: "Relight", hintZh: "暖色轮廓光 / 冷调摄影棚 / 黑白电影" },
  { id: "camera_move", labelZh: "运镜推进", labelEn: "Camera Move", hintZh: "推进 / 横移 / 仰摇，音频保持 1.0x" },
  { id: "change_angle", labelZh: "切换机位", labelEn: "Change Angle", hintZh: "确定性视角偏移构图" },
  { id: "clean_plate_bg", labelZh: "净板去杂物", labelEn: "Clean Plate", hintZh: "清理前景干扰物并保留原片" },
  { id: "swap_subject", labelZh: "替换主体", labelEn: "Swap Subject", hintZh: "局部替换主体元素并生成新 Take" }
];
function Ps({
  open: s,
  locale: n,
  activeClip: t,
  playhead: l,
  applying: x = !1,
  statusMessage: d,
  onClose: r,
  onApplySurgicalEdit: g
}) {
  const [S, f] = i.useState("relight"), [C, _] = i.useState(""), [u, A] = i.useState("local_ffmpeg"), [T, $] = i.useState("warm_rim"), [L, N] = i.useState("push_in"), [R, y] = i.useState(null);
  if (i.useEffect(() => {
    if (!s) return;
    y(null);
    const D = (H) => {
      H.key === "Escape" && r();
    };
    return window.addEventListener("keydown", D), () => window.removeEventListener("keydown", D);
  }, [s, r]), !s) return null;
  const w = Math.max(1, l.rate || 24), U = t ? ot(t.timelineStart) : 0, E = t ? ot(t.sourceRange.duration) : 0, k = Math.max(
    0,
    Math.min(E, ot(l) - U)
  ), P = t?.takes ?? [], O = async () => {
    if (!t) {
      y(n === "zh-CN" ? "请先在时间轴选择一个视频片段。" : "Select a video clip first.");
      return;
    }
    const D = C.trim();
    if (!D) {
      y(n === "zh-CN" ? "请输入局部改片提示词。" : "Enter a surgical edit prompt.");
      return;
    }
    y(null), await g?.({
      clipId: t.id,
      timestampSec: Number((Math.round(k * w) / w).toFixed(3)),
      mode: S,
      prompt: D,
      provider: u,
      ...S === "relight" ? { lightingPreset: T } : {},
      ...S === "camera_move" || S === "change_angle" ? { cameraMotionPreset: L } : {}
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
          "aria-label": n === "zh-CN" ? "局部改片工作台" : "Editing Room",
          onClick: (D) => D.stopPropagation(),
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
                /* @__PURE__ */ e.jsx("h3", { style: { margin: 0, fontSize: 15, fontWeight: 700 }, children: n === "zh-CN" ? "局部改片工作台 · Editing Room" : "Surgical Editing Room" }),
                /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, color: "#94a3b8", marginTop: 2 }, children: t ? `${t.name} · @ ${k.toFixed(2)}s · ${n === "zh-CN" ? "无损附加 Take（原片 0 改动）" : "Non-destructive Take"}` : n === "zh-CN" ? "未选中片段" : "No clip selected" })
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "editing-room-close-btn",
                  onClick: r,
                  children: n === "zh-CN" ? "关闭" : "Close"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6 }, children: qa.map((D) => {
              const H = S === D.id;
              return /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  "data-testid": `editing-room-mode-${D.id}`,
                  "aria-pressed": H,
                  onClick: () => f(D.id),
                  style: {
                    textAlign: "left",
                    padding: "7px 9px",
                    borderRadius: 8,
                    border: H ? "1px solid #38bdf8" : "1px solid rgba(51, 65, 85, 0.8)",
                    background: H ? "rgba(56, 189, 248, 0.16)" : "rgba(15, 23, 42, 0.7)",
                    color: H ? "#f8fafc" : "#cbd5e1",
                    cursor: "pointer",
                    fontSize: 12
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600 }, children: n === "zh-CN" ? D.labelZh : D.labelEn }),
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 10.5, color: "#94a3b8", marginTop: 2 }, children: D.hintZh })
                  ]
                },
                D.id
              );
            }) }),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#cbd5e1", display: "flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? "执行引擎" : "Engine" }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "data-testid": "editing-room-provider-select",
                    value: u,
                    onChange: (D) => A(D.target.value),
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
              S === "relight" && /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#cbd5e1", display: "flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? "布光预设" : "Lighting" }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    value: T,
                    onChange: (D) => $(D.target.value),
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
              (S === "camera_move" || S === "change_angle") && /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#cbd5e1", display: "flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? "运镜预设" : "Motion" }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    value: L,
                    onChange: (D) => N(D.target.value),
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
                value: C,
                onChange: (D) => _(D.target.value),
                placeholder: n === "zh-CN" ? "描述要局部修改的画面内容（例如：给主体右侧补暖色轮廓光 / 平滑推进特写）" : "Describe surgical edit...",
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
            (R || d) && /* @__PURE__ */ e.jsx(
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
                children: R || d
              }
            ),
            P.length > 0 && /* @__PURE__ */ e.jsxs("div", { "data-testid": "editing-room-takes-list", style: { fontSize: 11.5, color: "#94a3b8" }, children: [
              /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600, color: "#cbd5e1", marginBottom: 4 }, children: n === "zh-CN" ? `候选 Takes (${P.length})` : `Takes (${P.length})` }),
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: P.slice(-4).map((D) => /* @__PURE__ */ e.jsxs(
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
                    /* @__PURE__ */ e.jsx("span", { children: D.label }),
                    /* @__PURE__ */ e.jsx("span", { children: D.status })
                  ]
                },
                D.id
              )) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 }, children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  onClick: r,
                  children: n === "zh-CN" ? "取消" : "Cancel"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "editing-room-apply-btn",
                  disabled: x || !t,
                  onClick: () => void O(),
                  children: x ? n === "zh-CN" ? "生成中…" : "Applying…" : n === "zh-CN" ? "生成局部改片 Take ($0.00)" : "Apply Surgical Take"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
const bt = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, Rt = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Ft(s, n) {
  const t = n && Object.hasOwn(Rt, n) ? Rt[n] : void 0;
  return s === void 0 || s > 100 || !t ? "报价未知" : `$${s}/${t}`;
}
const Wa = [void 0, "video", "image", "audio", "3d"], st = { limit: 5, includePricing: !0 }, Ya = Object.entries(ta).map(([s, n]) => `$${n.toFixed(2)}/s ${s}`).join(" · ");
function Bt({ endpointId: s }) {
  const n = xt(s);
  return n ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Ya }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      n !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        aa,
        "s 长镜头"
      ] }),
      (n === "reference-to-video" || n === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Xa(s, n) {
  const t = n.endpointId;
  if (s.enabledModelIds.includes(t))
    return {
      enabledModelIds: s.enabledModelIds.filter((d) => d !== t),
      customFalEndpoints: s.customFalEndpoints.filter((d) => d.modelId !== t)
    };
  const l = Pt.some((d) => d.modelId === t) || s.customFalEndpoints.some((d) => d.modelId === t), x = {
    modelId: t,
    displayName: n.displayName,
    modality: n.modality,
    category: n.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: n.category === "image-to-video",
    ...n.unitPriceUsd !== void 0 ? { unitPriceUsd: n.unitPriceUsd } : {},
    pricingUnit: n.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: sa(n.unitPriceUsd, n.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: n.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...s.enabledModelIds, t],
    customFalEndpoints: l ? s.customFalEndpoints : [...s.customFalEndpoints, x]
  };
}
function Qa({ search: s, modelPool: n, updateModelPool: t }) {
  const [l, x] = i.useState(""), [d, r] = i.useState(st), [g, S] = i.useState(() => ({
    result: rt(st),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: f } = g, [C, _] = i.useState(!1);
  return i.useEffect(() => {
    let u = !0;
    const A = s ?? rt;
    return _(!0), Promise.resolve().then(() => A(d)).catch(() => rt(d)).then((T) => {
      u && (S(($) => {
        const L = !!d.cursor && $.result.source === T.source, N = new Set(L ? $.visitedCursors : []);
        d.cursor && N.add(d.cursor);
        const R = new Map(L ? $.result.models.map((w) => [w.endpointId, w]) : []);
        for (const w of T.models.slice(0, d.limit ?? 10)) R.set(w.endpointId, w);
        const y = T.hasMore && T.nextCursor && !N.has(T.nextCursor) ? T.nextCursor : null;
        return {
          result: { ...T, models: [...R.values()], nextCursor: y, hasMore: y !== null },
          visitedCursors: N
        };
      }), _(!1));
    }), () => {
      u = !1;
    };
  }, [d, s]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (u) => {
      u.preventDefault(), r({ ...st, q: l.trim(), modality: d.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Wa.map((u) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${d.modality === u ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": d.modality === u,
          onClick: () => r({ ...st, q: l.trim(), modality: u }),
          children: u ? bt[u] : "全部"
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
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: C ? "正在搜索…" : f.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      f.models.map((u) => {
        const A = n.enabledModelIds.includes(u.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${u.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: u.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: u.endpointId, children: u.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: bt[u.modality] }),
            u.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: u.licenseType }),
            !xt(u.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Ft(u.unitPriceUsd, u.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Bt, { endpointId: u.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(Xa(n, u)),
              children: A ? "移出" : "加入并启用"
            }
          )
        ] }) }, u.endpointId);
      }),
      !C && f.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    f.hasMore && f.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: C,
        onClick: () => r({ ...d, cursor: f.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function Ja(s) {
  return s.ready ? "已就绪" : s.skillInstalled ? "仅 Skill 已装" : s.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function es({ probe: s, copyText: n }) {
  const [t, l] = i.useState(0), [x, d] = i.useState(), [r, g] = i.useState();
  i.useEffect(() => {
    if (!s) return;
    let f = !0;
    return d(void 0), Promise.resolve().then(() => s()).then(
      (C) => {
        f && d(C.engines);
      },
      () => {
        f && d(null);
      }
    ), () => {
      f = !1;
    };
  }, [s, t]), i.useEffect(() => {
    if (!r) return;
    const f = setTimeout(() => g(void 0), 2e3);
    return () => clearTimeout(f);
  }, [r]);
  const S = async (f) => {
    let C = !1;
    try {
      n ? C = await n(f) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(f), C = !0);
    } catch {
    }
    g({ copied: C });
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
          disabled: x === void 0,
          onClick: () => l((f) => f + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !s && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    s && x === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    na.map((f) => {
      const C = s ? x?.find(({ engineId: _ }) => _ === f.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: f.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: f.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          s && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${C?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: C ? Ja(C) : x === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: f.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: f.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${f.engineId}`,
              "aria-label": `复制 ${f.displayName} 安装命令`,
              onClick: () => void S(f.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, f.engineId);
    }),
    !x?.some(({ ready: f }) => f) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ia }),
    r && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${r.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: r.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const Tt = [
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
}, pt = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", ts = 6e4, $t = /* @__PURE__ */ new Set([
  "fal",
  "runway",
  "flux",
  "kling"
]);
function as(s, n) {
  if (s === "veo")
    return {
      text: "暂不支持 API 查余额",
      tone: "muted",
      hintZh: n?.lastBalance?.hintZh
    };
  if (s === "comfyui")
    return {
      text: "本地免费 ($0.00)",
      tone: "ok",
      hintZh: n?.lastBalance?.hintZh
    };
  const t = n?.lastBalance;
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
function ss(s) {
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
function Ds({
  open: s,
  locale: n,
  modelPoolConfig: t = oa,
  budgetGuard: l = zt,
  costLedger: x = [],
  cycleSpentUsd: d,
  currentRunSpentUsd: r = 0,
  initialVaultRecords: g,
  initialEncryptionAvailable: S = !1,
  onClose: f,
  onUpdateModelPool: C,
  onUpdateBudgetGuard: _,
  onListVaultSecrets: u,
  onSearchFalModels: A,
  onProbeExternalCodeVideoEngines: T,
  onCopyText: $,
  onUpsertVaultSecret: L,
  onDeleteVaultSecret: N,
  onVerifyVaultSecret: R,
  onFetchVaultProviderBalance: y,
  onVaultRecordsChange: w,
  onOpenOrcaDiagnostics: U
}) {
  const [E, k] = i.useState("fal"), [P, O] = i.useState(g ?? []), [D, H] = i.useState(
    S
  ), [j, F] = i.useState(""), [Q, oe] = i.useState(!1), [re, K] = i.useState({}), [Y, p] = i.useState(!1), [M, Z] = i.useState(null), B = i.useRef(/* @__PURE__ */ new Set()), J = i.useRef(P);
  J.current = P;
  const q = i.useRef({}), ce = i.useRef(
    /* @__PURE__ */ new Set()
  ), ue = i.useRef(!0), se = i.useRef(w);
  se.current = w;
  const I = !!(u && L), X = I && D;
  i.useEffect(() => (ue.current = !0, () => {
    ue.current = !1, ce.current.clear();
  }), []);
  const de = (c) => {
    const V = (q.current[c] ?? 0) + 1;
    return q.current[c] = V, V;
  }, me = (c, V) => {
    K((W) => {
      if (!!W[c] === V) return W;
      if (!V) {
        const ne = { ...W };
        return delete ne[c], ne;
      }
      return { ...W, [c]: !0 };
    });
  }, [he, Se] = i.useState(!1), [v, te] = i.useState(""), [le, fe] = i.useState(""), [ie, ve] = i.useState(
    "video"
  ), [we, ae] = i.useState("0.28"), [ee, je] = i.useState(
    null
  ), [be, Ne] = i.useState(
    l.runCostCapUsd.toFixed(2)
  ), [_e, Ee] = i.useState(
    l.projectCostCapUsd.toFixed(2)
  ), [z, h] = i.useState(
    l.cycleCostCapUsd.toFixed(2)
  ), [G, xe] = i.useState(
    l.cyclePeriod
  ), [Me, Re] = i.useState(null), [pe, Te] = i.useState(
    t.allowAllProviderModels === !1
  ), ye = t.allowAllProviderModels !== !1;
  i.useEffect(() => {
    Te(!ye);
  }, [ye]), i.useEffect(() => {
    Ne(l.runCostCapUsd.toFixed(2)), Ee(l.projectCostCapUsd.toFixed(2)), h(l.cycleCostCapUsd.toFixed(2)), xe(l.cyclePeriod);
  }, [
    l.runCostCapUsd,
    l.projectCostCapUsd,
    l.cycleCostCapUsd,
    l.cyclePeriod
  ]), i.useEffect(() => {
    if (!s) {
      p(!1), B.current.clear(), ce.current.clear();
      for (const V of Tt)
        de(V.id);
      K({});
      return;
    }
    if (!u) {
      p(!0);
      return;
    }
    let c = !0;
    return p(!1), u().then((V) => {
      c && (H(V.encryptionAvailable), O(V.records), se.current?.(V.records));
    }).catch(() => {
    }).finally(() => {
      c && p(!0);
    }), () => {
      c = !1;
    };
  }, [s, u]);
  const Ce = (c, V) => {
    O((W) => {
      const ne = W.find((m) => m.providerId === c), ge = V(ne), o = ge ? [...W.filter((m) => m.providerId !== c), ge] : W.filter((m) => m.providerId !== c);
      return queueMicrotask(() => {
        se.current?.(o);
      }), o;
    });
  }, Be = P.find(
    (c) => c.providerId === E
  ), qe = Be?.verifyStatus ?? "", We = Be?.lastVerifiedAtIso ?? "";
  i.useEffect(() => {
    if (!s || !Y || !y || !$t.has(E) || ce.current.has(E)) return;
    const c = J.current.find(
      (m) => m.providerId === E
    );
    if (!c || c.verifyStatus !== "ok") return;
    const V = c.lastBalance?.checkedAtIso ? Date.parse(c.lastBalance.checkedAtIso) : Number.NaN;
    if (!!c.lastBalance && Number.isFinite(V) && Date.now() - V <= ts) return;
    const ne = `${E}:${c.lastVerifiedAtIso ?? ""}`;
    if (B.current.has(ne)) return;
    B.current.add(ne);
    const ge = E, o = de(ge);
    me(ge, !0), Promise.resolve().then(() => y(ge)).then((m) => {
      if (!ue.current || q.current[ge] !== o)
        return;
      const a = m.lastBalance ?? m.balance;
      Ce(ge, (b) => m.record ? m.record : b ? { ...b, lastBalance: a } : null);
    }).catch(() => {
    }).finally(() => {
      ue.current && q.current[ge] === o && me(ge, !1);
    });
  }, [
    s,
    Y,
    E,
    qe,
    We,
    y
  ]);
  const $e = i.useMemo(
    () => ra(
      t.customFalEndpoints,
      Pt
    ),
    [t.customFalEndpoints]
  ), Ue = i.useMemo(
    () => la(x),
    [x]
  ), He = Math.max(d ?? 0, Ue), Le = i.useMemo(
    () => da({
      budgetGuard: l,
      runSpentUsd: r,
      projectSpentUsd: Ue,
      cycleSpentUsd: He
    }),
    [l, r, Ue, He]
  );
  if (!s) return null;
  const Ae = P.find((c) => c.providerId === E) ?? null, Ye = async () => {
    if (!u) return;
    const c = await u();
    H(c.encryptionAvailable), O(c.records), se.current?.(c.records);
  }, Xe = async (c = E) => {
    if (!y || ce.current.has(c)) return;
    ce.current.add(c);
    const V = J.current.find(
      (ne) => ne.providerId === c
    );
    V && B.current.add(
      `${c}:${V.lastVerifiedAtIso ?? ""}`
    );
    const W = de(c);
    me(c, !0);
    try {
      const ne = await y(c);
      if (!ue.current || q.current[c] !== W)
        return;
      const ge = ne.lastBalance ?? ne.balance;
      Ce(c, (o) => ne.record ? ne.record : o ? { ...o, lastBalance: ge } : null);
    } catch {
    } finally {
      ce.current.delete(c), ue.current && q.current[c] === W && me(c, !1);
    }
  }, Qe = async () => {
    if (!X || !L) return;
    const c = j.trim();
    if (!c) {
      Z("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    oe(!0), Z(null);
    try {
      const V = await L({
        providerId: E,
        rawApiKey: c
      });
      F(""), Z(V.messageZh), V.ok && V.record ? Ce(V.record.providerId, () => V.record) : await Ye();
    } finally {
      oe(!1);
    }
  }, Pe = async () => {
    if (!R) {
      Z("当前预览环境未连接连通性测试通道。");
      return;
    }
    oe(!0), Z(null);
    try {
      const c = await R(E);
      Z(c.messageZh);
      const V = c.record?.lastBalance ?? c.lastBalance;
      if (c.record) {
        const W = V ? { ...c.record, lastBalance: V } : c.record;
        Ce(W.providerId, () => W);
      } else
        await Ye();
      c.ok && !V && y && $t.has(E) && await Xe(E);
    } finally {
      oe(!1);
    }
  }, Ie = async () => {
    if (N) {
      oe(!0), Z(null);
      try {
        await N(E), Ce(E, () => null), F(""), Z(`已清除 ${E} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        oe(!1);
      }
    }
  }, ke = (c) => {
    const W = t.enabledModelIds.includes(c) ? t.enabledModelIds.filter((ne) => ne !== c) : [...t.enabledModelIds, c];
    C({ enabledModelIds: W });
  }, Je = () => {
    je(null);
    const c = v.trim().toLowerCase();
    if (!ca(c)) {
      je(
        `端点 ID 格式需为 ${pt}。`
      );
      return;
    }
    const V = Number(we);
    if (!Number.isFinite(V) || V < 0 || V > 100) {
      je("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const W = ua.parse({
      modelId: c,
      displayName: le.trim() || `自定义 · ${c}`,
      modality: ie,
      isCustomEndpoint: !0,
      supportsImageToVideo: ie === "video",
      estimatedUnitCostUsd: V,
      typicalLatencySec: ie === "video" ? 30 : 6,
      strengthTags: ie === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), ne = [
      ...t.customFalEndpoints.filter(
        (o) => o.modelId !== W.modelId
      ),
      W
    ], ge = t.enabledModelIds.includes(W.modelId) ? t.enabledModelIds : [...t.enabledModelIds, W.modelId];
    C({
      customFalEndpoints: ne,
      enabledModelIds: ge
    }), te(""), fe(""), Se(!1);
  }, Ve = (c) => {
    C(c === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : c === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, De = () => {
    const c = Number(be), V = Number(_e), W = Number(z), ne = ma.safeParse({
      ...l,
      runCostCapUsd: c,
      projectCostCapUsd: V,
      cycleCostCapUsd: W,
      cyclePeriod: G,
      autoFallbackToAskOnCap: !0
    });
    if (!ne.success) {
      Re({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    _(ne.data), Re({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${ne.data.runCostCapUsd.toFixed(2)} / 工程 $${ne.data.projectCostCapUsd.toFixed(2)} / ${mt[ne.data.cyclePeriod]} $${ne.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ze = t.defaultDispatchMode === "single" ? "single" : t.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", ze = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Le.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Le.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${mt[Le.cyclePeriod]}）`,
      usage: Le.cycle
    }
  ];
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": n === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings",
      "data-testid": "model-gateway-settings-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: n === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings" }),
            /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "按镜头语义 $0.00 本地动效优先 · 三档消费额度实时熔断" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-model-settings-btn",
              "aria-label": "关闭模型与密钥设置",
              onClick: f,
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
                      children: I ? D ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                I && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Tt.map((c) => {
                    const V = P.find((W) => W.providerId === c.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": E === c.id,
                        "data-testid": `vault-provider-tab-${c.id}`,
                        className: `ovs-provider-tab ${E === c.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          k(c.id), F(""), Z(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: c.labelZh }),
                          V && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      c.id
                    );
                  }) }),
                  (() => {
                    const c = as(
                      E,
                      Ae
                    ), V = !!re[E], W = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${c.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: c.hintZh,
                          children: V ? "查询余额中…" : c.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !y || Q || V,
                          onClick: () => void Xe(),
                          children: "刷新余额"
                        }
                      )
                    ] });
                    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      Ae ? /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-vault-stored-row",
                          "data-testid": `vault-stored-record-${Ae.providerId}`,
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                              /* @__PURE__ */ e.jsx(
                                "code",
                                {
                                  className: "ovs-masked-key-preview",
                                  "data-testid": "vault-masked-preview",
                                  children: Ae.maskedPreview
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: Ae.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-status-cluster", children: [
                              (() => {
                                const ne = ss(
                                  Ae.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${ne.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: ne.text
                                  }
                                );
                              })(),
                              W
                            ] })
                          ]
                        }
                      ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-row ovs-vault-empty-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "ovs-vault-empty-hint", children: [
                          "当前未配置 ",
                          E,
                          " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                        ] }),
                        W
                      ] }),
                      Ae?.lastBalance?.status === "permission_required" && c.hintZh && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-vault-balance-hint",
                          "data-testid": "vault-balance-hint",
                          children: c.hintZh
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
                        value: j,
                        disabled: !X || Q,
                        onChange: (c) => F(c.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !X || Q,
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
                        disabled: !R || Q,
                        onClick: () => void Pe(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !N || Q || !Ae,
                        onClick: () => void Ie(),
                        children: "清除"
                      }
                    )
                  ] }),
                  M && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: M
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
                          onClick: () => C({ allowAllProviderModels: !0 }),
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
                          onClick: () => C({ allowAllProviderModels: !1 }),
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
                        onChange: (c) => C({
                          preferMotionGraphicForGraphics: c.target.checked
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
                      ].map((c) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${c.id}`,
                          className: `ovs-mode-pill ${Ze === c.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ve(c.id),
                          children: c.label
                        },
                        c.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "details",
                  {
                    className: "ovs-model-catalog-details",
                    "data-testid": "model-pool-catalog-details",
                    open: pe,
                    onToggle: (c) => Te(c.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        $e.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: $e.map((c) => {
                        const V = xt(c.modelId), W = t.enabledModelIds.includes(
                          c.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${W ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${c.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: W,
                                  onChange: () => ke(c.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: c.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    bt[c.modality],
                                    c.isCustomEndpoint ? " · 自定义" : ""
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                                  /* @__PURE__ */ e.jsx(
                                    "code",
                                    {
                                      className: "ovs-model-endpoint-id",
                                      title: c.modelId,
                                      children: c.modelId
                                    }
                                  ),
                                  !V && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Ft(
                                      c.unitPriceUsd ?? c.estimatedUnitCostUsd ?? void 0,
                                      c.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    c.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Bt, { endpointId: c.modelId })
                              ] })
                            ]
                          },
                          c.modelId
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
                      "aria-label": `添加自定义模型：${pt}`,
                      onClick: () => {
                        Se((c) => !c), je(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ye ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
                ] }),
                he && /* @__PURE__ */ e.jsxs(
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
                          placeholder: pt,
                          value: v,
                          onChange: (c) => te(c.target.value)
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
                          onChange: (c) => fe(c.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: ie,
                          onChange: (c) => ve(c.target.value),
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
                          value: we,
                          onChange: (c) => ae(c.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Je,
                          children: "确认添加"
                        }
                      ),
                      ee && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: ee })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Qa,
            {
              search: A,
              modelPool: t,
              updateModelPool: C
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
                      children: ["daily", "weekly", "monthly"].map((c) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${c}`,
                          className: `ovs-mode-pill ${G === c ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => xe(c),
                          children: mt[c]
                        },
                        c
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
                        value: be,
                        onChange: (c) => Ne(c.target.value)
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
                        value: _e,
                        onChange: (c) => Ee(c.target.value)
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
                        value: z,
                        onChange: (c) => h(c.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: De,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Me && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Me.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Me.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: ze.map(({ key: c, labelZh: V, usage: W }) => {
                  const ne = Math.min(100, Math.round(W.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${c}`,
                      "data-tone": W.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: V }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            W.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            W.capUsd.toFixed(2),
                            " · 剩余 $",
                            W.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${W.tone}`,
                            style: { width: `${ne}%` }
                          }
                        ) })
                      ]
                    },
                    c
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(es, { probe: T, copyText: $ }),
          U && /* @__PURE__ */ e.jsxs(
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
                    onClick: U,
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
function Ls({
  open: s,
  locale: n,
  discoveredBots: t,
  defaultResponderBotId: l,
  probeDurationMs: x,
  refreshing: d = !1,
  statusMessage: r = null,
  statusTone: g = "info",
  handoffPromptText: S = null,
  autoExpandPrompt: f = !1,
  hostOffline: C = !1,
  mcpInstallFailedBotIds: _,
  onClose: u,
  onRefresh: A,
  onAuthorizeBot: T,
  onEnsureBotVideoStudioMcp: $,
  onSetDefaultLead: L,
  onProposeNewBot: N,
  onCopyPrompt: R,
  onOpenRoleSoulEditor: y
}) {
  const [w, U] = i.useState(!1), [E, k] = i.useState(!1), [P, O] = i.useState(f), [D, H] = i.useState(f);
  f && !D ? (H(!0), O(!0)) : !f && D && H(!1);
  const [j, F] = i.useState("idle"), [Q, oe] = i.useState("VideoDirectorBot"), [re, K] = i.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  ), Y = i.useRef(/* @__PURE__ */ new Set()), [p, M] = i.useState(
    () => /* @__PURE__ */ new Set()
  ), [Z, B] = i.useState(null);
  i.useEffect(() => {
    B(null);
  }, [r, s]);
  const J = _ instanceof Set ? _ : new Set(_ ?? []), q = (v) => {
    if (Y.current.has(v.botId))
      return;
    const te = v.isRemoteHost && v.server?.serverTargetKind === "server" && v.server.on ? v.server.on : "local";
    if (!$) {
      T(v.botId, "bind", !0);
      return;
    }
    B(null), Y.current.add(v.botId), M(new Set(Y.current)), Promise.resolve($(v.botId, te)).catch((le) => {
      B(
        le instanceof Error && le.message ? le.message : "重装 MCP 失败"
      );
    }).finally(() => {
      Y.current.delete(v.botId), M(new Set(Y.current));
    });
  };
  if (i.useEffect(() => {
    F("idle");
  }, [S]), !s) return null;
  const ce = Array.isArray(t) ? t : [], ue = ce.filter((v) => v.origin === "orca_real_bot"), se = ue.filter(
    (v) => v.linkState === "linked_ready" || v.linkState === "needs_mcp_setup"
  ), I = ue.filter(
    (v) => v.linkState === "capable_unbound"
  ), X = ue.filter(
    (v) => v.linkState === "unrelated_hidden"
  ), de = ce.filter(
    (v) => v.origin === "builtin_local_perspective"
  ), me = (v) => {
    v.preventDefault();
    const te = Q.trim(), le = re.trim();
    !te || !le || (F("idle"), N(te, le));
  }, he = async () => {
    if (!S || !R) return;
    let v = !1;
    try {
      v = !!await R(S);
    } catch {
      v = !1;
    }
    v ? F("copied") : (F("failed"), O(!0));
  }, Se = (v) => {
    const te = v.hostLabel ?? (v.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${v.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${v.botId}`,
        children: te
      }
    );
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": n === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: n === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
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
                disabled: d,
                onClick: A,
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
        (Z ?? r) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${Z ? "error" : g}`,
            role: (Z ? "error" : g) === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": Z ? "error" : g,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: Z ?? r }),
              S && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": P,
                    onClick: () => O((v) => !v),
                    children: P ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                P && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: S
                    }
                  ),
                  R && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: j === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": j,
                      onClick: () => {
                        he();
                      },
                      children: j === "copied" ? "已重新复制 ✓" : j === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                se.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: de.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: se.map((v) => {
                  const te = v.botId === l, le = J.has(v.botId), fe = C || v.linkState === "needs_mcp_setup" || le, ie = p.has(v.botId), ve = v.linkState === "linked_ready" && !v.paused && !fe;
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
                              className: `aio-status-dot ${ve ? "dot-ok" : v.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: v.displayName }),
                              Se(v),
                              te && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              v.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              !fe && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-signal-tag",
                                  "data-testid": `manage-bot-mcp-ready-${v.botId}`,
                                  children: "视频工具 MCP 已自动就绪"
                                }
                              ),
                              fe && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-state-badge ovs-state-error",
                                  "data-testid": `manage-bot-mcp-failed-${v.botId}`,
                                  children: C ? "主机离线 · MCP 待重装" : "MCP 安装未就绪"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: v.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          v.linkState === "linked_ready" && !te && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${v.botId}`,
                              onClick: () => L(v.botId),
                              children: "设为默认"
                            }
                          ),
                          fe && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-reinstall-mcp-${v.botId}`,
                              disabled: ie,
                              onClick: () => q(v),
                              children: ie ? "重装中…" : "重装 MCP"
                            }
                          ),
                          y && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${v.botId}`,
                              onClick: () => y(v.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${v.botId}`,
                              onClick: () => T(v.botId, "unbind"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: I.length })
                ] }),
                I.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: I.map((v) => /* @__PURE__ */ e.jsxs(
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
                            Se(v),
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
                          onClick: () => T(
                            v.botId,
                            "bind",
                            !0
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
                    "aria-expanded": w,
                    onClick: () => U((v) => !v),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        X.length,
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
                    children: X.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : X.map((v) => /* @__PURE__ */ e.jsxs(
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
                                Se(v),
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
                              onClick: () => T(v.botId, "bind", !0),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: E ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: me,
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
                    onChange: (v) => oe(v.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: re,
                    onChange: (v) => K(v.target.value)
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
          y && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-headless-client-team-btn",
              onClick: () => y(void 0, "create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }) })
      ] })
    }
  );
}
const ns = Object.freeze([]), At = Object.freeze({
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
function is(s) {
  return s.hasVideoStudioMcp || s.installedOvsSkills.length > 0 || !!s.soulCapabilityTag || s.linkState === "linked_ready" || s.linkState === "capable_unbound" || s.linkState === "needs_mcp_setup";
}
function os(s) {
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
function Fe(s, n, t) {
  if (n.length === 0) return "";
  if (t && n.includes(t))
    return t;
  const l = new Set(n), x = s.filter((d) => l.has(d.botId));
  return x.find((d) => d.hasVideoStudioMcp)?.botId ?? x[0]?.botId ?? n[0] ?? "";
}
function nt(s) {
  return s.filter((n) => !n.isRemoteHost && is(n)).map((n) => n.botId);
}
function Fs({
  open: s,
  initialTab: n = "import-group",
  locale: t,
  provisioningMode: l,
  existingGroups: x,
  discoveredBots: d = ns,
  loadingGroups: r = !1,
  busy: g = !1,
  provisioningResult: S = null,
  statusMessage: f = null,
  statusTone: C = "info",
  errorMessage: _ = null,
  autoExpandPrompt: u = !1,
  onClose: A,
  onRefreshGroups: T,
  onImportGroup: $,
  onProvisionTemplate: L,
  onRefreshTemplateStatus: N,
  onCopyGuidedSetup: R
}) {
  const y = i.useMemo(
    () => x.filter((o) => o.groupKind !== "custom_bots"),
    [x]
  ), w = i.useMemo(() => {
    const o = /* @__PURE__ */ new Map();
    for (const m of d)
      m.origin === "orca_real_bot" && !o.has(m.botId) && o.set(m.botId, os(m));
    for (const m of x)
      for (const a of m.members)
        o.has(a.botId) || o.set(a.botId, a);
    return Array.from(o.values());
  }, [d, x]), U = y.length > 0, E = y.find((o) => o.isVideoStudioCapable !== !1) ?? y[0] ?? null, [k, P] = i.useState(n), [O, D] = i.useState(
    () => U ? "orca-group" : "custom-bots"
  ), [H, j] = i.useState(!1), [F, Q] = i.useState("all"), [oe, re] = i.useState(
    () => E?.groupId ?? ""
  ), [K, Y] = i.useState(
    () => U && E ? E.members.map((o) => o.botId) : nt(w)
  ), [p, M] = i.useState(() => {
    const o = U && E ? E.members.map((a) => a.botId) : nt(w), m = U && E ? E.members : w;
    return Fe(m, o, "");
  }), [Z, B] = i.useState(!1), [J, q] = i.useState(""), [ce, ue] = i.useState("ai-ad-4bot-crew"), se = i.useMemo(
    () => et.find(
      (o) => o.templateId === ce
    ) ?? et[0],
    [ce]
  ), [I, X] = i.useState(
    se.defaultGroupName
  ), [de, me] = i.useState(""), [he, Se] = i.useState(
    () => se.members.map((o) => o.roleKey)
  ), [v, te] = i.useState(
    () => Object.fromEntries(
      se.members.map((o) => [o.roleKey, o.defaultName])
    )
  ), [le, fe] = i.useState(
    () => se.members.find((o) => o.isDefaultLead)?.roleKey ?? se.members[0].roleKey
  ), [ie, ve] = i.useState(!1), [we, ae] = i.useState(u), [ee, je] = i.useState(u);
  u && !ee ? (je(!0), ae(!0)) : !u && ee && je(!1);
  const [be, Ne] = i.useState(
    "idle"
  );
  i.useEffect(() => {
    s && (P(n), j(!1));
  }, [s, n]);
  const _e = i.useMemo(() => {
    const o = y.map((a) => `${a.groupId}:${a.members.map((b) => b.botId).join(",")}`).join("|"), m = w.map((a) => a.botId).join(",");
    return `${o}::${m}`;
  }, [y, w]);
  i.useEffect(() => {
    if (!H) {
      const o = y.length > 0 ? "orca-group" : "custom-bots";
      if (D(o), o === "orca-group") {
        const m = y.find((a) => a.groupId === oe) ?? y.find((a) => a.isVideoStudioCapable !== !1) ?? y[0];
        if (m) {
          re(m.groupId);
          const a = m.members.map((b) => b.botId);
          Y(a), M(
            (b) => Fe(m.members, a, b)
          );
        }
      } else {
        const m = nt(w);
        Y(m), M(
          (a) => Fe(w, m, a)
        );
      }
    }
  }, [_e, H]);
  const Ee = (o) => {
    const m = et.find(
      (a) => a.templateId === o
    );
    m && (ue(m.templateId), X(m.defaultGroupName), Se(m.members.map((a) => a.roleKey)), te(
      Object.fromEntries(m.members.map((a) => [a.roleKey, a.defaultName]))
    ), fe(
      m.members.find((a) => a.isDefaultLead)?.roleKey ?? m.members[0].roleKey
    ), Ne("idle"));
  }, z = (o) => {
    Se((m) => {
      if (m.includes(o)) {
        if (m.length <= 1) return m;
        const a = m.filter((b) => b !== o);
        return le === o && a[0] && fe(a[0]), a;
      }
      return [...m, o];
    });
  };
  if (!s) return null;
  const h = y.filter(
    (o) => o.isVideoStudioCapable !== !1
  ), G = y.filter(
    (o) => o.isVideoStudioCapable === !1
  ), xe = J.trim().toLowerCase(), Me = xe ? G.map((o) => ({
    ...o,
    members: o.members.filter(
      (m) => m.displayName.toLowerCase().includes(xe) || m.specialtySummary.toLowerCase().includes(xe)
    )
  })).filter(
    (o) => o.name.toLowerCase().includes(xe) || o.members.length > 0
  ) : G, Re = h.length > 0 ? Z ? [...h, ...Me] : h : Z ? Me : [], pe = Re.find((o) => o.groupId === oe) ?? Re[0] ?? null, Te = (o) => {
    if (j(!0), D(o), o === "custom-bots") {
      const m = nt(w);
      Y(m), M(Fe(w, m, ""));
    } else if (pe) {
      const m = pe.members.map((a) => a.botId);
      Y(m), M(Fe(pe.members, m, ""));
    }
  }, ye = (o) => {
    re(o.groupId);
    const m = o.members.map((a) => a.botId);
    Y(m), M(Fe(o.members, m, ""));
  }, Ce = O === "orca-group" ? pe?.members ?? [] : w, Be = O === "custom-bots" && F === "local" ? w.filter((o) => !o.isRemoteHost) : Ce, qe = new Set(K), We = Ce.filter(
    (o) => qe.has(o.botId)
  ), $e = We.length, Ue = Ce.length, He = Ce.some((o) => !o.isRemoteHost), Le = Ce.some((o) => o.isRemoteHost === !0), Ae = He && Le, Ye = (o) => {
    Y((m) => {
      const a = m.includes(o), b = a ? m.filter((Ke) => Ke !== o) : [...m, o];
      return a && p === o ? M(Fe(Ce, b, "")) : !a && !p && M(o), b;
    });
  }, Xe = (o) => {
    Y((m) => m.includes(o) ? m : [...m, o]), M(o);
  }, Qe = () => {
    const o = Be.map((m) => m.botId);
    Y((m) => {
      const a = Array.from(/* @__PURE__ */ new Set([...m, ...o]));
      return M(
        (b) => Fe(Ce, a, b)
      ), a;
    });
  }, Pe = () => {
    Y([]), M("");
  }, Ie = () => {
    const o = Ce.filter((m) => !m.isRemoteHost).map((m) => m.botId);
    Y(o), M(
      (m) => Fe(Ce, o, m)
    );
  }, ke = () => {
    if ($e === 0) return;
    const o = We.map((a) => a.botId), m = p && o.includes(p) ? p : o[0] ?? null;
    if (O === "orca-group" && pe) {
      $({
        groupId: pe.groupId,
        groupName: pe.name,
        memberBotIds: o,
        defaultResponderBotId: m
      });
      return;
    }
    $({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: o,
      defaultResponderBotId: m
    });
  }, Je = () => {
    const o = {};
    for (const a of he) {
      const b = (v[a] ?? "").trim();
      b && (o[a] = b);
    }
    const m = de.trim();
    Ne("idle"), L({
      templateId: se.templateId,
      groupName: I.trim() || se.defaultGroupName,
      selectedRoleKeys: [...he],
      memberNameOverrides: o,
      defaultLeadRoleKey: le,
      ...m ? { worktreeSelector: m } : {}
    });
  }, Ve = () => {
    const o = se.members.filter((m) => he.includes(m.roleKey)).map((m) => ({
      roleKey: m.roleKey,
      requestedName: (v[m.roleKey] ?? m.defaultName).trim(),
      isDefaultLead: m.roleKey === le
    }));
    N({
      templateId: se.templateId,
      groupName: I.trim() || se.defaultGroupName,
      memberRequests: o
    });
  }, De = S?.botPromptText ?? S?.guidedGroupSetupPayload?.starterPromptZh ?? null, Ze = async () => {
    if (!De || !R) return;
    let o = !1;
    try {
      o = !!await R(De);
    } catch {
      o = !1;
    }
    o ? Ne("copied") : (Ne("failed"), ae(!0));
  }, ze = S?.memberStatuses ?? [], c = ze.filter(
    (o) => o.state === "ready_linked" || o.state === "created_missing_mcp"
  ).length, V = ze.length, W = y.length === 0 && w.length === 0, ne = g ? "正在接入本工程…" : O === "orca-group" && pe ? `导入「${pe.name}」（${$e} 位成员）` : `接入已选 ${$e} 位 Bot`, ge = (o) => /* @__PURE__ */ e.jsxs(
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
                onClick: Pe,
                children: "清空"
              }
            ),
            Ae && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: Ie,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            $e,
            " / ",
            Ue,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Be.map((m) => {
          const a = qe.has(m.botId), b = a && m.botId === p, Ke = m.hostLabel ?? (m.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${a ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${m.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${m.botId}`,
                      "aria-label": `选择 ${m.displayName}`,
                      checked: a,
                      onChange: () => Ye(m.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${m.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: m.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${m.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${m.botId}`,
                          children: Ke
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${m.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: m.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${b ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${m.botId}`,
                    "aria-pressed": b,
                    onClick: () => Xe(m.botId),
                    children: b ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            m.botId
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
              onClick: A,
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
        f && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${C}`,
            role: C === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": C,
            children: f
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
                          className: `ovs-import-mode-btn ${O === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": O === "orca-group",
                          onClick: () => Te("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${O === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": O === "custom-bots",
                          onClick: () => Te("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  O === "orca-group" && G.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    Z && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: J,
                        onChange: (o) => q(o.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": Z,
                        onClick: () => B((o) => !o),
                        children: Z ? "收起其他项目群组" : `展开其他项目群组 (${G.length})`
                      }
                    )
                  ] }),
                  O === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                      onClick: T,
                      children: r ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              W ? /* @__PURE__ */ e.jsxs(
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
              ) : O === "orca-group" ? Re.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => Te("custom-bots"),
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
                    children: Re.map((o) => {
                      const m = pe?.groupId === o.groupId, a = o.hostLabel ?? (o.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${m ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${o.groupId}`,
                          "aria-pressed": m,
                          onClick: () => ye(o),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: o.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${o.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${o.groupId}`,
                                    children: a
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  o.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: o.members.map((b) => b.displayName).join(" · ") })
                          ]
                        },
                        o.groupId
                      );
                    })
                  }
                ),
                pe && ge(`成员勾选：${pe.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: g || !pe || $e === 0,
                    onClick: ke,
                    children: ne
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                ge("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: g || $e === 0,
                    onClick: ke,
                    children: ne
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
                  children: et.map((o) => {
                    const m = o.templateId === se.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${m ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${o.templateId}`,
                        "aria-pressed": m,
                        onClick: () => Ee(o.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: o.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              o.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: o.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: o.members.map((a) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: a.isDefaultLead ? `★ ${a.defaultName}` : a.defaultName }, a.roleKey)) })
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
                  "aria-expanded": ie,
                  onClick: () => ve((o) => !o),
                  children: ie ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              ie && /* @__PURE__ */ e.jsxs(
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
                            value: I,
                            onChange: (o) => X(o.target.value),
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
                            onChange: (o) => me(o.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: se.members.map((o) => {
                      const m = he.includes(o.roleKey), a = o.roleKey === le;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${m ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${o.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${o.roleKey}`,
                                checked: m,
                                onChange: () => z(o.roleKey)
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
                                    disabled: !m,
                                    value: v[o.roleKey] ?? o.defaultName,
                                    onChange: (b) => te((Ke) => ({
                                      ...Ke,
                                      [o.roleKey]: b.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !m,
                                    className: `ovs-crown-btn ${a ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${o.roleKey}`,
                                    onClick: () => fe(o.roleKey),
                                    children: a ? "★ 默认" : "☆"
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
                    disabled: g || he.length === 0,
                    onClick: Je,
                    children: g ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: g,
                    onClick: Ve,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              ze.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            c,
                            " / ",
                            V
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: ze.map((o) => {
                      const m = At[o.state] ?? At.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${o.roleKey}`,
                          "data-approval-state": o.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: o.isDefaultLead ? `★ ${o.displayName}` : o.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${m.cls}`, children: m.label })
                          ]
                        },
                        o.roleKey
                      );
                    }) })
                  ]
                }
              ),
              De && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": we,
                    onClick: () => ae((o) => !o),
                    children: we ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                we && /* @__PURE__ */ e.jsxs(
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
                          children: De
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: be === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": be,
                          onClick: () => {
                            Ze();
                          },
                          children: be === "copied" ? "已重新复制 ✓" : be === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Bs({
  open: s,
  locale: n,
  initialTab: t = "soul",
  bots: l,
  activeBotId: x = null,
  environmentId: d = "local",
  initialSoulState: r = null,
  onClose: g,
  onReadLocalBotSoul: S,
  onSaveLocalBotSoul: f,
  onMutateBotTools: C,
  onCreateClientHostedTeam: _
}) {
  const [u, A] = i.useState(t), [T, $] = i.useState(
    x ?? l[0]?.botId ?? ""
  ), [L, N] = i.useState(
    r
  ), [R, y] = i.useState(
    r?.editableBody ?? ""
  ), [w, U] = i.useState(
    r?.installedSkills ?? []
  ), [E, k] = i.useState(
    r?.hasVideoStudioMcp ?? !1
  ), [P, O] = i.useState(!1), [D, H] = i.useState(null), [j, F] = i.useState(null), [Q, oe] = i.useState("OVS 创作团队"), [re, K] = i.useState("ovs-creative-team"), [Y, p] = i.useState("video-director"), [M, Z] = i.useState("分镜导演"), [B, J] = i.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (i.useEffect(() => {
    A(t);
  }, [t]), i.useEffect(() => {
    x && $(x);
  }, [x]), i.useEffect(() => {
    if (!(!s || u !== "soul" || !T || !S)) {
      if (r && r.botId === T) {
        N(r), y(r.editableBody), U(r.installedSkills), k(r.hasVideoStudioMcp);
        return;
      }
      O(!0), F(null), S({ botId: T, environmentId: d }).then((I) => {
        N(I), y(I.editableBody), U(I.installedSkills), k(I.hasVideoStudioMcp), !I.ok && I.error && F(I.error);
      }).catch((I) => {
        F(I instanceof Error ? I.message : String(I));
      }).finally(() => O(!1));
    }
  }, [s, u, T, d, S, r]), !s) return null;
  const q = tt(R), ce = async (I) => {
    if (I.preventDefault(), F(null), H(null), q) {
      F(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (at(R) || Nt(R)) {
      F(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!L || !f)) {
      O(!0);
      try {
        const X = await f({
          botId: L.botId,
          editableBody: R,
          expectedRedLinesSha256: L.redLinesSha256,
          enabledSkills: w
        });
        X.ok ? H(X.messageZh) : F(X.messageZh);
      } catch (X) {
        F(X instanceof Error ? X.message : String(X));
      } finally {
        O(!1);
      }
    }
  }, ue = async () => {
    if (!(!T || !C)) {
      O(!0), F(null), H(null);
      try {
        const X = await C({
          environmentId: d,
          botId: T,
          action: E ? "rm" : "add",
          toolName: "video-studio"
        });
        X.ok ? (k(X.hasVideoStudioMcp), H(X.messageZh)) : F(X.messageZh);
      } catch (I) {
        F(I instanceof Error ? I.message : String(I));
      } finally {
        O(!1);
      }
    }
  }, se = async (I) => {
    if (I.preventDefault(), F(null), H(null), tt(Q) || tt(M) || tt(B)) {
      F("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (at(Q) || at(M) || at(B) || Nt(B)) {
      F("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (_) {
      O(!0);
      try {
        const X = await _({
          teamId: re.trim(),
          teamName: Q.trim(),
          environmentId: d,
          roles: [
            {
              roleSlug: Y.trim(),
              displayName: M.trim(),
              purpose: B.trim(),
              skills: jt.map((de) => de.skillId)
            }
          ]
        });
        X.ok ? H(X.messageZh) : F(X.error ?? X.messageZh);
      } catch (X) {
        F(X instanceof Error ? X.message : String(X));
      } finally {
        O(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": n === "zh-CN" ? "成员角色 SOUL 与技能管理" : "Role SOUL & Team Hosting",
      "data-testid": "team-role-soul-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: n === "zh-CN" ? "成员角色 SOUL、技能与托管团队" : "Role SOUL, Skills & Team Hosting" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接管理本地成员 SOUL.md、视频技能挂载与客户端托管团队目录（无需切回 Orca 窗口）" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-role-soul-modal-btn",
              "aria-label": "关闭",
              onClick: g,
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
              onClick: () => A("soul"),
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
              onClick: () => A("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        D && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: D }),
        j && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: j }),
        u === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (I) => void ce(I), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: T,
                onChange: (I) => $(I.target.value),
                children: l.map((I) => /* @__PURE__ */ e.jsxs("option", { value: I.botId, children: [
                  I.displayName,
                  " (",
                  I.botId,
                  ")"
                ] }, I.botId))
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
                disabled: P || !C,
                onClick: () => void ue(),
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
                value: R,
                onChange: (I) => y(I.target.value)
              }
            )
          ] }),
          q && /* @__PURE__ */ e.jsx(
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
              /* @__PURE__ */ e.jsx("code", { children: L?.redLinesSha256.slice(0, 12) || "—" })
            ] }),
            /* @__PURE__ */ e.jsx("pre", { className: "ovs-guided-prompt-pre", children: L?.lockedRedLines || "（当前 SOUL.md 未声明 ## Red Lines 区块）" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-skills-grid", "data-testid": "soul-skills-toggles", children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Video Studio 技能开关" }),
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: jt.map((I) => {
              const X = w.includes(I.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: X,
                    onChange: (de) => {
                      U(
                        (me) => de.target.checked ? [.../* @__PURE__ */ new Set([...me, I.skillId])] : me.filter((he) => he !== I.skillId)
                      );
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: I.name })
              ] }, I.skillId);
            }) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "soul-save-btn",
              disabled: P || q || !L?.ok,
              children: P ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (I) => void se(I), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: Q,
                onChange: (I) => oe(I.target.value)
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
                value: re,
                onChange: (I) => K(I.target.value)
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
                value: Y,
                onChange: (I) => p(I.target.value)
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
                value: M,
                onChange: (I) => Z(I.target.value)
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
                value: B,
                onChange: (I) => J(I.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: P || !_,
              children: P ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function rs(s) {
  return pa[s === "director-bot" || s === "visual-grade-bot" || s === "audio-beat-bot" || s === "edit-export-bot" ? s : "director-bot"];
}
function Us({
  open: s,
  locale: n,
  pendingPatches: t,
  pendingNeedsMeCards: l,
  activeExecutionPlan: x,
  conflictSessions: d,
  autoApprovePolicy: r,
  conflictAuditLog: g,
  rolledBackAuditIds: S,
  activeComparePatchId: f,
  activeCompareCandidateId: C,
  pendingNeedsMeDecisionIds: _,
  onClose: u,
  onAcceptPatch: A,
  onRejectPatch: T,
  onToggleComparePatch: $,
  onSelectNeedsMeOption: L,
  onFreeformNeedsMeReply: N,
  onToggleSplitCompareCandidate: R,
  onToggleAutoApprovePolicy: y,
  onRollbackConflictAudit: w
}) {
  if (!s) return null;
  const U = new Set(S), E = [...g].reverse().find((k) => !U.has(k.auditId));
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover ovs-plugin-proposals-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "待采纳提案与待确认事项" : "Proposals & Needs Me",
      "data-testid": "plugin-proposals-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "待采纳提案 / Needs Me" : "Proposals / Needs Me" }),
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
              const P = k.conflictId ? d.find((O) => O.conflictId === k.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Na,
                {
                  locale: n,
                  card: k,
                  activePlan: x,
                  conflictSession: P,
                  autoApprovePolicy: r,
                  conflictAuditLog: g,
                  rolledBackAuditIds: S,
                  activeCompareCandidateId: C,
                  actionPending: !!_?.has(k.decisionId),
                  onSelectOption: L,
                  onFreeformReply: N,
                  onToggleSplitComparePatch: R,
                  onToggleAutoApprovePolicy: y,
                  onRollbackConflictAudit: w
                },
                k.decisionId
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
                  onClick: () => w(E.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        t.length === 0 && l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: t.map((k) => {
          const P = rs(k.authorBotId), O = f === k.patchId;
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
                      onClick: () => A(k.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${O ? "aio-btn-active" : ""}`,
                      onClick: () => $(k.patchId),
                      children: O ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => T(k.patchId),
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
const ls = /^ovs-media:\/\/local\/[a-f0-9]{48}$/;
function Ot(s) {
  return typeof s == "string" && ls.test(s);
}
const ds = [
  { id: "all", labelZh: "全部", labelEn: "All" },
  { id: "video", labelZh: "视频", labelEn: "Video" },
  { id: "image", labelZh: "图片", labelEn: "Image" },
  { id: "audio", labelZh: "音频", labelEn: "Audio" },
  { id: "3d_motion", labelZh: "3D / 动效", labelEn: "3D / Motion" },
  { id: "render", labelZh: "渲染成片", labelEn: "Renders" },
  { id: "reference", labelZh: "参考资产", labelEn: "References" }
];
function ht(s, n) {
  switch (s) {
    case "ai_generated":
      return n === "zh-CN" ? "AI 生成" : "AI Generated";
    case "blender":
      return "Blender";
    case "hyperframes":
      return "HyperFrames";
    case "voiceover":
      return n === "zh-CN" ? "配音" : "Voiceover";
    case "local_import":
      return n === "zh-CN" ? "本地导入" : "Local Import";
    case "render_export":
      return n === "zh-CN" ? "渲染导出" : "Render";
    case "reference_asset":
      return n === "zh-CN" ? "参考资产" : "Reference";
  }
}
function cs(s, n, t) {
  return n === "all" ? !0 : n === "video" ? s.mediaKind === "video" : n === "image" ? s.mediaKind === "image" : n === "audio" ? s.mediaKind === "audio" : n === "3d_motion" ? s.category === "3d_motion" || s.mediaKind === "3d" || s.mediaKind === "motion" || s.sourceTag === "blender" || s.sourceTag === "hyperframes" : n === "render" ? s.isRenderOutput || s.category === "render" : n === "reference" ? s.isReferenceAsset || s.category === "reference" || !!(t?.has(s.uri) || t?.has(s.filePath)) : !0;
}
function us(s) {
  return s === void 0 || !Number.isFinite(s) ? "" : s < 1024 ? `${s} B` : s < 1024 * 1024 ? `${(s / 1024).toFixed(1)} KB` : `${(s / (1024 * 1024)).toFixed(1)} MB`;
}
function ms(s) {
  if (s === void 0 || !Number.isFinite(s) || s <= 0) return "";
  if (s < 60) return `${s.toFixed(1)}s`;
  const n = Math.floor(s / 60), t = Math.round(s % 60);
  return `${n}:${String(t).padStart(2, "0")}`;
}
const Vs = i.memo(function({
  open: n,
  locale: t,
  items: l,
  loading: x = !1,
  truncated: d = !1,
  errorMessage: r = null,
  assetReferenceUris: g,
  onToggleOpen: S,
  onClose: f,
  onRefresh: C,
  onImportMedia: _,
  onAddToTimeline: u,
  onSetAsReferenceAsset: A,
  onRevealInFinder: T
}) {
  if (typeof globalThis < "u") {
    const p = globalThis;
    p.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ = (p.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ ?? 0) + 1;
  }
  const [$, L] = i.useState(!1), [N, R] = i.useState("all"), [y, w] = i.useState(""), [U, E] = i.useState("latest"), [k, P] = i.useState(
    null
  ), [O, D] = i.useState(null), H = i.useRef(null), j = i.useRef(null), F = i.useRef(null);
  i.useEffect(() => {
    if (!n) {
      P(null);
      return;
    }
    if (k) {
      const p = l.find((M) => M.id === k.id);
      p ? p !== k && P(p) : P(null);
    }
  }, [n, l, k]), i.useEffect(() => {
    if (!O) return;
    const p = setTimeout(() => D(null), 2600);
    return () => clearTimeout(p);
  }, [O]), i.useEffect(() => {
    if (!n || $ || k || typeof document > "u")
      return;
    const p = (M) => {
      const Z = M.target;
      Z && (H.current?.contains(Z) || j.current?.contains(Z) || F.current?.contains(Z) || f());
    };
    return document.addEventListener("pointerdown", p, !0), document.addEventListener("mousedown", p, !0), () => {
      document.removeEventListener("pointerdown", p, !0), document.removeEventListener("mousedown", p, !0);
    };
  }, [n, $, k, f]), i.useEffect(() => {
    if (!n || typeof window > "u") return;
    const p = (M) => {
      M.key === "Escape" && (M.preventDefault(), M.stopPropagation(), k ? P(null) : f());
    };
    return window.addEventListener("keydown", p, !0), () => window.removeEventListener("keydown", p, !0);
  }, [n, k, f]);
  const Q = i.useMemo(() => {
    const p = y.trim().toLowerCase(), Z = [...l.filter((B) => {
      if (!cs(B, N, g))
        return !1;
      if (!p) return !0;
      const J = ht(B.sourceTag, t).toLowerCase();
      return [
        B.name,
        B.uri,
        B.filePath,
        J,
        B.assetReferenceKind ?? "",
        ...B.usedInTimelineNames
      ].join(" ").toLowerCase().includes(p);
    })];
    return Z.sort((B, J) => {
      if (U === "name")
        return B.name.localeCompare(J.name, t);
      if (U === "type") {
        const q = B.mediaKind.localeCompare(J.mediaKind);
        return q !== 0 ? q : B.name.localeCompare(J.name, t);
      }
      return J.modifiedAtMs !== B.modifiedAtMs ? J.modifiedAtMs - B.modifiedAtMs : B.name.localeCompare(J.name, t);
    }), Z;
  }, [l, N, g, y, U, t]), oe = i.useCallback(
    async (p, M) => {
      if (M?.stopPropagation(), !u) return;
      const Z = await u(p);
      D(
        Z ? t === "zh-CN" ? `已将「${p.name}」添加到时间轴` : `Added "${p.name}" to timeline` : t === "zh-CN" ? `无法添加到时间轴：${p.name}` : `Could not add "${p.name}"`
      );
    },
    [u, t]
  ), re = i.useCallback(
    async (p, M) => {
      if (M?.stopPropagation(), !A) return;
      const Z = await A(p);
      D(
        Z ? t === "zh-CN" ? `已设为参考资产：${p.name}` : `Saved "${p.name}" as reference asset` : t === "zh-CN" ? `设置参考资产失败：${p.name}` : `Failed to set reference "${p.name}"`
      );
    },
    [A, t]
  ), K = i.useCallback(
    async (p, M) => {
      M?.stopPropagation(), !(!T || !p.canReveal || !p.filePath) && await T(p);
    },
    [T]
  ), Y = k && Ot(k.playbackUrl) ? k.playbackUrl : null;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        ref: j,
        type: "button",
        className: `ovs-reslib-floating-toggle ${n ? "ovs-reslib-floating-toggle-open" : ""}`,
        "data-testid": "resource-library-toggle",
        "aria-expanded": n,
        "aria-label": t === "zh-CN" ? "项目资源库 (Cmd+Shift+L)" : "Resource Library (Cmd+Shift+L)",
        title: t === "zh-CN" ? "项目资源库 (Cmd+Shift+L)" : "Resource Library (Cmd+Shift+L)",
        onClick: S,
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
    n && /* @__PURE__ */ e.jsxs(
      "aside",
      {
        ref: H,
        className: "ovs-reslib-drawer",
        "data-testid": "resource-library-drawer",
        "data-overlay-open": "true",
        "data-pinned": String($),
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
                d ? "+" : ""
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-header-actions", children: [
              _ && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact ovs-reslib-header-btn",
                  "data-testid": "resource-library-import",
                  onClick: _,
                  children: t === "zh-CN" ? "导入本地素材" : "Import Media"
                }
              ),
              C && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact ovs-reslib-header-btn",
                  "data-testid": "resource-library-refresh",
                  disabled: x,
                  onClick: C,
                  children: x ? t === "zh-CN" ? "刷新中…" : "Refreshing…" : t === "zh-CN" ? "刷新" : "Refresh"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ovs-reslib-pin-btn ${$ ? "ovs-reslib-pin-active" : ""}`,
                  "data-testid": "resource-library-pin",
                  "aria-pressed": $,
                  title: $ ? t === "zh-CN" ? "已固定（点击外部不关闭）" : "Pinned (stays open on outside click)" : t === "zh-CN" ? "固定面板" : "Pin drawer",
                  onClick: () => L((p) => !p),
                  children: $ ? t === "zh-CN" ? "已固定" : "Pinned" : t === "zh-CN" ? "固定" : "Pin"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "resource-library-close",
                  "aria-label": t === "zh-CN" ? "关闭资源库" : "Close Resource Library",
                  onClick: f,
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
                value: y,
                onChange: (p) => w(p.target.value)
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "select",
              {
                className: "ovs-reslib-sort-select",
                "data-testid": "resource-library-sort",
                "aria-label": t === "zh-CN" ? "排序方式" : "Sort resources",
                value: U,
                onChange: (p) => E(p.target.value),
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
              children: ds.map((p) => {
                const M = N === p.id;
                return /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": M,
                    className: `ovs-reslib-cat-pill ${M ? "ovs-reslib-cat-pill-active" : ""}`,
                    "data-testid": `resource-category-${p.id}`,
                    onClick: () => R(p.id),
                    children: t === "zh-CN" ? p.labelZh : p.labelEn
                  },
                  p.id
                );
              })
            }
          ),
          (O || r) && /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-reslib-banner ${r ? "ovs-reslib-banner-error" : ""}`,
              "data-testid": "resource-library-status",
              children: r ?? O
            }
          ),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-grid", "data-testid": "resource-library-grid", children: Q.length === 0 ? /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-reslib-empty",
              "data-testid": "resource-library-empty",
              children: x ? t === "zh-CN" ? "正在扫描项目资源…" : "Indexing project resources…" : t === "zh-CN" ? "暂无匹配素材，可点击「导入本地素材」或通过 AI 生成。" : "No matching resources found."
            }
          ) : Q.map((p) => {
            const M = Ot(p.playbackUrl) ? p.playbackUrl : null, Z = p.isReferenceAsset || !!(g?.has(p.uri) || g?.has(p.filePath)), B = ht(p.sourceTag, t), J = [
              ms(p.durationSec),
              p.width && p.height ? `${p.width}×${p.height}` : "",
              us(p.sizeBytes)
            ].filter(Boolean);
            return /* @__PURE__ */ e.jsxs(
              "article",
              {
                className: "ovs-reslib-card",
                "data-testid": "resource-library-card",
                "data-resource-id": p.id,
                children: [
                  /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-reslib-preview",
                      "data-testid": "resource-card-preview",
                      role: "button",
                      tabIndex: 0,
                      onClick: () => P(p),
                      onKeyDown: (q) => {
                        (q.key === "Enter" || q.key === " ") && (q.preventDefault(), P(p));
                      },
                      children: [
                        p.mediaKind === "video" && M ? /* @__PURE__ */ e.jsx(
                          "video",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: M,
                            muted: !0,
                            playsInline: !0,
                            preload: "metadata",
                            onMouseEnter: (q) => {
                              q.currentTarget.play().catch(() => {
                              });
                            },
                            onMouseLeave: (q) => {
                              q.currentTarget.pause();
                            }
                          }
                        ) : p.mediaKind === "image" && M ? /* @__PURE__ */ e.jsx(
                          "img",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: M,
                            alt: p.name,
                            loading: "lazy"
                          }
                        ) : p.mediaKind === "audio" && M ? /* @__PURE__ */ e.jsxs(
                          "div",
                          {
                            className: "ovs-reslib-audio-preview",
                            onClick: (q) => q.stopPropagation(),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-audio-icon", "aria-hidden": "true", children: "♪" }),
                              /* @__PURE__ */ e.jsx(
                                "audio",
                                {
                                  className: "ovs-reslib-audio-player",
                                  controls: !0,
                                  preload: "metadata",
                                  src: M
                                }
                              )
                            ]
                          }
                        ) : p.brandHexColors?.length ? /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-palette-swatches", children: p.brandHexColors.slice(0, 5).map((q) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "ovs-reslib-swatch",
                            style: { backgroundColor: q },
                            title: q
                          },
                          q
                        )) }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: p.mediaKind === "3d" ? "3D" : p.mediaKind.toUpperCase() }) }),
                        p.isRenderOutput && /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-corner-pill", children: t === "zh-CN" ? "成片" : "Render" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-card-body", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-title", title: p.name, children: p.name }),
                    J.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-meta", children: J.join(" · ") }),
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-badges", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-source",
                          "data-testid": "resource-source-badge",
                          children: B
                        }
                      ),
                      Z && /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-ref",
                          "data-testid": "resource-ref-badge",
                          children: t === "zh-CN" ? "参考资产" : "Reference"
                        }
                      ),
                      p.usedInTimelineNames.length > 0 && /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-timeline",
                          "data-testid": "resource-timeline-badge",
                          children: p.usedInTimelineNames.join(" · ")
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
                          disabled: !u || p.mediaKind !== "video" && p.mediaKind !== "image" && p.mediaKind !== "audio",
                          onClick: (q) => void oe(p, q),
                          children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-set-reference",
                          disabled: !A,
                          onClick: (q) => void re(p, q),
                          children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-reveal",
                          disabled: !T || !p.canReveal || !p.filePath,
                          onClick: (q) => void K(p, q),
                          children: t === "zh-CN" ? "在 Finder 中显示" : "Reveal in Finder"
                        }
                      )
                    ] })
                  ] })
                ]
              },
              p.id
            );
          }) })
        ]
      }
    ),
    n && k && /* @__PURE__ */ e.jsx(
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
            onClick: (p) => p.stopPropagation(),
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-head", children: [
                /* @__PURE__ */ e.jsxs("div", { children: [
                  /* @__PURE__ */ e.jsx("h3", { className: "ovs-reslib-lightbox-title", children: k.name }),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-sub", children: [
                    ht(k.sourceTag, t),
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
              /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-lightbox-stage", children: k.mediaKind === "video" && Y ? /* @__PURE__ */ e.jsx(
                "video",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: Y,
                  controls: !0,
                  autoPlay: !0,
                  muted: !0
                }
              ) : k.mediaKind === "image" && Y ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: Y,
                  alt: k.name
                }
              ) : k.mediaKind === "audio" && Y ? /* @__PURE__ */ e.jsx(
                "audio",
                {
                  className: "ovs-reslib-lightbox-audio",
                  src: Y,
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
                    onClick: () => void oe(k),
                    children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-set-reference",
                    disabled: !A,
                    onClick: () => void re(k),
                    children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-reveal",
                    disabled: !T || !k.canReveal || !k.filePath,
                    onClick: () => void K(k),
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
  ws as A,
  Is as C,
  Cs as D,
  zs as E,
  As as G,
  ys as I,
  Rs as M,
  $s as O,
  Us as P,
  Vs as R,
  Os as S,
  Bs as T,
  It as W,
  Es as a,
  Ms as b,
  _s as c,
  ks as d,
  js as e,
  Ns as f,
  Ss as g,
  Ts as h,
  Ps as i,
  Ds as j,
  Ls as k,
  Fs as l,
  Za as m,
  fs as n,
  gs as s
};
