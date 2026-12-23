/* Bundled offline from IcestoneTech/video-studio-core@888d62c1889c0704397b6d97116b5248d9995cbc (@ovs/workbench-ui) */
import { aj as Ft, ak as zt, al as Lt, am as Bt, an as Ut, ao as Vt, a1 as bt, ap as it, ab as Tt, MATH_EXPLAINER_TEMPLATES as xt, aq as Ht, x as Gt, getMathExplainerTemplate as vt, ar as Zt, as as Kt, getProjectTimelines as qt, getActiveTimelineId as Wt, y as Yt, at as Xt, au as ht, av as Qt, aw as ot, ax as At, ay as Jt, az as ea, aA as ta, ah as aa, ai as sa, a7 as na, aB as ia, aC as oa, aD as la, aE as ra, aF as et, containsPlaintextApiCredential as tt, DEFAULT_BUILTIN_OVS_SKILLS as gt, hasRedLinesHeading as at, hasUnclosedCodeFence as jt, _ as da } from "./core-schema.js";
import { g as ca, G as lt, u as ua, c as ma, f as pa, b as ha, a as ba, S as xa, N as va } from "./workbench-components.js";
import { r as n, j as e } from "./react-vendor.js";
import { o as $t, s as $e, a as Nt, d as ga, n as ja } from "./zod-vendor.js";
import { o as rt, M as ft, P as yt, j as Ct, l as Na, n as fa } from "./ovs-engines.js";
const kt = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], ya = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, Ca = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function ka(a) {
  return zt(a) || ya.test(a);
}
const Sa = $t({
  timecode: $e().trim().min(1).max(40).optional(),
  label: $e().trim().min(1).max(240)
}).strict(), wa = $t({
  title: $e().trim().min(1).max(160),
  lutLabel: $e().trim().min(1).max(120).optional(),
  lutId: $e().trim().min(1).max(80).optional(),
  bpm: ja().finite().positive().max(300).optional(),
  pacing: $e().trim().min(1).max(120).optional(),
  budgetLabel: $e().trim().min(1).max(80).optional(),
  hook0to3s: $e().trim().min(1).max(400),
  midBeats: Nt(ga([$e().trim().min(1).max(240), Sa])).max(12).optional(),
  ctaEndcard: $e().trim().min(1).max(240).optional(),
  activeSimPreferences: Nt($e().trim().min(1).max(160)).max(5).optional(),
  scopeTag: $e().trim().min(1).max(80).optional()
}).strict();
function Ia(a) {
  let i;
  try {
    i = JSON.parse(a);
  } catch {
    return null;
  }
  if (!i || typeof i != "object" || Array.isArray(i))
    return null;
  const t = i, d = t.budgetLabel ?? (typeof t.budgetUsd == "number" && Number.isFinite(t.budgetUsd) ? `$${t.budgetUsd.toFixed(2)}` : typeof t.budget == "number" && Number.isFinite(t.budget) ? `$${t.budget.toFixed(2)}` : t.budget), h = {
    title: t.title,
    ...t.lutLabel !== void 0 || t.cinematicLut !== void 0 ? { lutLabel: t.lutLabel ?? t.cinematicLut } : {},
    ...t.lutId !== void 0 ? { lutId: t.lutId } : {},
    ...t.bpm !== void 0 ? { bpm: t.bpm } : {},
    ...t.pacing !== void 0 ? { pacing: t.pacing } : {},
    ...d !== void 0 ? { budgetLabel: d } : {},
    hook0to3s: t.hook0to3s ?? t.hook,
    ...t.midBeats !== void 0 || t.beats !== void 0 ? { midBeats: t.midBeats ?? t.beats } : {},
    ...t.ctaEndcard !== void 0 ? { ctaEndcard: t.ctaEndcard } : {},
    ...t.activeSimPreferences !== void 0 || t.rememberedPreferences !== void 0 ? {
      activeSimPreferences: t.activeSimPreferences ?? t.rememberedPreferences
    } : {},
    ...t.scopeTag !== void 0 ? { scopeTag: t.scopeTag } : {}
  }, c = wa.safeParse(h);
  return c.success ? c.data : null;
}
function _a(a) {
  if (typeof a != "string") return;
  const i = a.trim();
  return Ca.test(i) ? i : void 0;
}
function dt(a, i) {
  if (typeof a != "string") return;
  const t = a.trim();
  return t.length > 0 && t.length <= i ? t : void 0;
}
function Ea(a) {
  let i;
  try {
    i = JSON.parse(a);
  } catch {
    return null;
  }
  if (!i || typeof i != "object" || Array.isArray(i))
    return null;
  const t = i, d = dt(
    t.contactSheetPngPath,
    4096
  ), h = _a(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), c = dt(t.videoPath, 4096), l = dt(t.scopeTag, 80);
  let N = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    N = t.report;
  else {
    const {
      contactSheetPngPath: j,
      contactSheetPreviewDataUrl: k,
      previewDataUrl: f,
      videoPath: m,
      scopeTag: D,
      ...T
    } = t;
    N = T;
  }
  const _ = Ft.safeParse(N);
  return _.success ? {
    report: _.data,
    ...d ? { contactSheetPngPath: d } : {},
    ...h ? { contactSheetPreviewDataUrl: h } : {},
    ...c ? { videoPath: c } : {},
    ...l ? { scopeTag: l } : {}
  } : null;
}
const Ma = /^\s*```ovs-treatment\s*$/, Oa = /^\s*```ovs-aesthetic-report\s*$/, Ta = /^\s*```\s*$/;
function ds(a) {
  const i = a.split(/\r\n?|\n/), t = [];
  let d = [];
  const h = () => {
    const l = d.join(`
`);
    d = [], l.trim().length > 0 && t.push({ kind: "markdown", text: l });
  };
  let c = 0;
  for (; c < i.length; ) {
    const l = i[c], N = Ma.test(l), _ = !N && Oa.test(l);
    if (!N && !_) {
      d.push(l), c += 1;
      continue;
    }
    const j = c, k = [];
    c += 1;
    let f = !1;
    for (; c < i.length; ) {
      if (Ta.test(i[c])) {
        f = !0, c += 1;
        break;
      }
      k.push(i[c]), c += 1;
    }
    if (!f) {
      d.push(...i.slice(j, c));
      continue;
    }
    const m = k.join(`
`);
    if (N) {
      const D = Ia(m);
      if (D) {
        h(), t.push({
          kind: "treatment",
          rawBlock: m,
          data: D
        });
        continue;
      }
    } else {
      const D = Ea(m);
      if (D) {
        h(), t.push({
          kind: "aesthetic-report",
          rawBlock: m,
          data: D
        });
        continue;
      }
    }
    d.push(...i.slice(j, c));
  }
  return h(), t;
}
function cs(a) {
  const i = a.filter((d) => d.status === "ADOPTED").slice(0, Lt);
  return i.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${i.map(
    (d) => `- [${d.scopeTag}] ${d.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function us(a) {
  return Bt(a);
}
function ms(a, i) {
  return Ut(a, i);
}
const St = Object.freeze([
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
]), ps = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), hs = Object.freeze([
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
function bs(a, i = 120, t = 48e3) {
  const d = Math.max(1, Math.min(30, a)), h = Math.max(60, Math.min(200, i)), c = Math.round(d * t), l = new Float32Array(c), N = Math.round(60 / h * t), _ = Math.round(0.025 * t);
  for (let j = 0; j < c; j += N) {
    const k = Math.min(c, j + _);
    for (let f = j; f < k; f += 1) {
      const m = 1 - (f - j) / _, D = (f - j) / t;
      l[f] = 0.85 * m * Math.sin(2 * Math.PI * 120 * D);
    }
  }
  return l;
}
function Aa(a) {
  const i = Date.parse(a);
  if (!Number.isFinite(i)) return "";
  try {
    return new Date(i).toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return a.slice(0, 16);
  }
}
function xs({
  open: a,
  locale: i,
  boundProjectPath: t,
  projects: d,
  loading: h,
  statusMessage: c,
  onClose: l,
  onOpenNativeDialog: N,
  onNewProject: _,
  onSaveProject: j,
  onOpenKnownProject: k
}) {
  const f = n.useRef(null);
  return n.useEffect(() => {
    if (!a || typeof window > "u" || typeof document > "u") return;
    const m = (T) => {
      T.key === "Escape" && (T.preventDefault(), T.stopPropagation(), l());
    }, D = (T) => {
      const O = T.target;
      O && (f.current?.contains(O) || O instanceof Element && O.closest('[data-testid="topbar-open-project-menu-btn"]') || l());
    };
    return window.addEventListener("keydown", m), document.addEventListener("mousedown", D), () => {
      window.removeEventListener("keydown", m), document.removeEventListener("mousedown", D);
    };
  }, [a, l]), a ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: f,
      className: "aio-popover aio-project-switcher-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "打开或切换工程" : "Open or Switch Project",
      "data-testid": "project-switcher-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: i === "zh-CN" ? "工程文件与项目切换" : "Projects" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: i === "zh-CN" ? "快速打开本地项目或新建工程" : "Open existing projects or create new" })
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
          N && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "project-menu-open-btn",
              onClick: () => {
                l(), N();
              },
              children: i === "zh-CN" ? "从本地打开已有工程… (Cmd+O)" : "Open Project… (Cmd+O)"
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
                  l(), _();
                },
                children: i === "zh-CN" ? "新建空白工程" : "New Project"
              }
            ),
            j && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-save-btn",
                onClick: () => {
                  j();
                },
                children: i === "zh-CN" ? "保存工程" : "Save"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-section", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-heading", children: [
            /* @__PURE__ */ e.jsx("span", { children: i === "zh-CN" ? "已有本地项目" : "Local Projects" }),
            h && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "扫描中…" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-project-local-list", "data-testid": "project-menu-local-list", children: d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text aio-project-empty", children: h ? "正在读取本地项目…" : "暂无本地项目" }) : d.map((m) => {
            const D = !!(t && m.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${D ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: m.filePath,
                onClick: () => {
                  l(), k?.(m.filePath);
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-project-local-name", children: m.name }),
                    D && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-meta", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      m.timelineCount,
                      " 条时间轴"
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { children: Aa(m.updatedAtIso) })
                  ] })
                ]
              },
              m.filePath
            );
          }) })
        ] }),
        c && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-status", role: "status", children: c })
      ]
    }
  ) : null;
}
function vs({
  open: a,
  report: i,
  defaultScopeTag: t = "current-style",
  onClose: d,
  onSubmitTasteCorrection: h
}) {
  const [c, l] = n.useState(""), [N, _] = n.useState(
    "current_style"
  ), [j, k] = n.useState(!1), [f, m] = n.useState(null), [D, T] = n.useState(null);
  if (!a) return null;
  const O = N === "global" ? "global" : t.trim() || "current-style", P = (M) => {
    const C = !!f;
    m(null), T(null), l((y) => {
      const U = y.trim();
      if (C || !U || kt.includes(U))
        return M;
      const w = `${U}；${M}`;
      return w.length <= 140 ? w : M;
    });
  }, x = async (M) => {
    M.preventDefault(), m(null), T(null);
    const C = c.trim();
    if (!C) {
      m("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (C.length > 140) {
      m("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (ka(C)) {
      m("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    k(!0);
    try {
      const y = await h({
        directive: C,
        scopeMode: N,
        scopeTag: O,
        report: i
      });
      if (y && !y.ok) {
        m("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      T("已沉淀到团队品味经验并派发局部返修"), l("");
    } catch (y) {
      m(
        y instanceof Error ? y.message : "提交品味纠偏失败，请检查输入。"
      );
    } finally {
      k(!1);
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: kt.map((M) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${c.trim() === M ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${M}`,
            onClick: () => P(M),
            children: M
          },
          M
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (M) => void x(M), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: c,
              disabled: j,
              onChange: (M) => {
                l(M.target.value), f && m(null), D && T(null);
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
                  checked: N === "global",
                  onChange: () => _("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          f && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: f }),
          D && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: D }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-submit-row", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "taste-correction-submit",
              disabled: j,
              children: j ? "正在沉淀并派发…" : "沉淀经验并立即返修"
            }
          ) })
        ] })
      ]
    }
  );
}
const $a = [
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
], Da = [
  "fal",
  "runway",
  "flux",
  "kling",
  "veo",
  "comfyui"
];
function Ra(a) {
  for (const i of Da) {
    const t = a.find((d) => d.providerId === i);
    if (t?.lastBalance && (t.lastBalance.status === "available" || t.lastBalance.status === "permission_required"))
      return t;
  }
  return null;
}
function Pa(a, i) {
  if (i.status === "available" && i.unit === "usd" && i.amount !== void 0) {
    const t = i.amount < 0 ? "-" : "";
    return `${a} 账户余额：${t}$${Math.abs(i.amount).toFixed(2)}`;
  }
  return `${a} 账户余额：${i.formattedLabel}`;
}
function gs({
  open: a,
  locale: i,
  permissionMode: t,
  budgetGuard: d,
  projectSpentUsd: h,
  costLedger: c,
  vaultRecords: l = [],
  onRefreshProviderBalance: N,
  onChangePermissionMode: _,
  onUpdateBudgetCap: j,
  onOpenModelSettings: k
}) {
  const [f, m] = n.useState(
    () => d.projectCostCapUsd.toFixed(2)
  ), [D, T] = n.useState(
    () => d.runCostCapUsd.toFixed(2)
  ), [O, P] = n.useState(null), [x, M] = n.useState(!1), C = n.useRef(!1), y = n.useRef(0), U = n.useRef(!0);
  if (n.useEffect(() => (U.current = !0, () => {
    U.current = !1, C.current = !1, y.current += 1;
  }), []), n.useEffect(() => {
    m(d.projectCostCapUsd.toFixed(2)), T(d.runCostCapUsd.toFixed(2)), P(null), a || (C.current = !1, y.current += 1, M(!1));
  }, [a, d.projectCostCapUsd, d.runCostCapUsd]), !a) return null;
  const w = Vt(d), F = Math.max(0.01, d.projectCostCapUsd), V = w ? 0 : Math.min(100, Math.round(h / F * 100)), A = `$${h.toFixed(2)}/$${Number.isInteger(d.projectCostCapUsd) ? d.projectCostCapUsd.toFixed(0) : d.projectCostCapUsd.toFixed(2)}`, Z = () => {
    if (!j) return;
    const v = f.trim(), R = D.trim(), W = v === "" ? Number.NaN : Number(v), ie = R === "" ? Number.NaN : Number(R);
    if (!Number.isFinite(W) || !Number.isFinite(ie) || W < 0 || W > 1e5 || ie < 0 || ie > 100) {
      P(
        i === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let Y = it(ie, "runCostCapUsd"), L = it(W, "projectCostCapUsd");
    const K = d.projectCostCapUsd <= 0 || d.runCostCapUsd <= 0, te = L < d.projectCostCapUsd - 1e-12, z = Math.abs(Y - d.runCostCapUsd) <= 1e-12;
    K && L > d.projectCostCapUsd + 1e-12 && L > 0 && z && Y <= 0 ? Y = it(
      Math.min(Tt.runCostCapUsd, L),
      "runCostCapUsd"
    ) : Y > L + 1e-12 && (te && z ? Y = L : L = Y), P(null), m(L.toFixed(2)), T(Y.toFixed(2)), j(Y, L);
  }, ee = Ra(l);
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-cost-ledger-panel ovs-composer-upward-popover ovs-guardrail-popover",
      "data-testid": "cost-ledger-panel",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "执行护栏与费用预算" : "Guardrail & Budget",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
          /* @__PURE__ */ e.jsxs("strong", { children: [
            "🛡 ",
            i === "zh-CN" ? "执行护栏与费用预算" : "Execution Guardrail & Budget"
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: w ? i === "zh-CN" ? `单次上限 $0.00 · 工程 ${A}（$0 纯本地）` : `Run $0.00 · Project ${A} ($0 Local)` : `单次上限 $${d.runCostCapUsd.toFixed(2)} · 工程 ${A}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: $a.map((v) => {
          const R = t === v.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": R,
              className: `aio-chip-btn ${R ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${v.mode}`,
              title: v.descZh,
              onMouseDown: (W) => W.preventDefault(),
              onClick: () => _?.(v.mode),
              children: i === "zh-CN" ? v.labelZh : v.labelEn
            },
            v.mode
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-progress", "aria-label": "预算进度", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-progress-bar", children: /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-guardrail-progress-fill",
              style: { width: `${V}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            V,
            "%"
          ] })
        ] }),
        ee && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: ee.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Pa(
                ee.providerId,
                ee.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: x || !N,
                  onMouseDown: (v) => v.preventDefault(),
                  onClick: () => {
                    if (!N || C.current) return;
                    C.current = !0;
                    const v = ++y.current;
                    M(!0), (async () => {
                      try {
                        await N(ee.providerId);
                      } catch {
                      } finally {
                        y.current === v && (C.current = !1, U.current && M(!1));
                      }
                    })();
                  },
                  children: x ? "刷新中" : "刷新"
                }
              )
            ]
          }
        ),
        j && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${w ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (v) => v.preventDefault(),
                onClick: () => {
                  P(null), j(0, 0);
                },
                children: i === "zh-CN" ? "$0 纯本地" : "$0 Local"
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
                className: `aio-chip-btn ${!w && Math.abs(d.runCostCapUsd - v.run) <= 1e-6 && Math.abs(d.projectCostCapUsd - v.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (R) => R.preventDefault(),
                onClick: () => {
                  P(null), j(v.run, v.proj);
                },
                children: v.label
              },
              v.label
            )),
            k && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (v) => v.preventDefault(),
                onClick: k,
                children: "模型与密钥设置"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-custom-row", "data-testid": "guardrail-custom-cap-form", children: [
            /* @__PURE__ */ e.jsxs("label", { className: "ovs-guardrail-custom-field", children: [
              /* @__PURE__ */ e.jsx("span", { children: i === "zh-CN" ? "工程总预算 ($)" : "Project ($)" }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "number",
                  min: 0,
                  max: 1e5,
                  step: "0.5",
                  inputMode: "decimal",
                  "data-testid": "guardrail-custom-project-cap-input",
                  value: f,
                  onChange: (v) => {
                    m(v.target.value), O && P(null);
                  },
                  onKeyDown: (v) => {
                    v.key === "Enter" && (v.preventDefault(), v.stopPropagation(), Z());
                  }
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("label", { className: "ovs-guardrail-custom-field", children: [
              /* @__PURE__ */ e.jsx("span", { children: i === "zh-CN" ? "单次上限 ($)" : "Run ($)" }),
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
                    T(v.target.value), O && P(null);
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
                children: i === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          O && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: O })
        ] }),
        c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: c.slice(-6).map((v) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            bt(v.stepId),
            " ·",
            " ",
            bt(v.providerId)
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
const Fa = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function js({
  open: a,
  locale: i,
  orcaConnected: t,
  loadingEngines: d = !1,
  loadingModels: h = !1,
  engines: c,
  models: l,
  selectedAgentId: N,
  selectedModelId: _,
  selectedEffort: j,
  hasActiveSession: k,
  onSelectEngine: f,
  onSelectModel: m,
  onSelectEffort: D
}) {
  if (!a) return null;
  const T = !t || c.length === 0, O = l.find((x) => x.modelId === _) ?? l.find((x) => x.isDefault) ?? l[0] ?? null, P = !!(O && O.effortsKnown !== !1 && O.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "已安装引擎" : "ENGINES" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: c.map((x) => {
          const M = x.agentId === N;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": M,
              className: `aio-chip-btn ${M ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${x.agentId}`,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => f(x.agentId),
              children: x.displayName
            },
            x.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "可用模型" : "MODELS" }),
        h ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: l.map((x) => {
          const M = x.modelId === O?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": M,
              className: `ovs-harness-menu-item ${M ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${x.modelId}`,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => m(
                x.modelId,
                x.defaultEffort ?? x.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  M ? "✓ " : "",
                  x.label
                ] }),
                x.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            x.modelId
          );
        }) }),
        P && O && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: O.efforts.map((x) => {
            const M = (j ?? O.defaultEffort) === x;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${M ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${x}`,
                onMouseDown: (C) => C.preventDefault(),
                onClick: () => D(x),
                children: Fa[x]
              },
              x
            );
          }) })
        ] }),
        k && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function Ns({
  open: a,
  locale: i,
  onPickAttachment: t,
  onTriggerMention: d,
  onTriggerSlash: h,
  onTriggerSkills: c
}) {
  return a ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-plus-menu-popover",
      "data-testid": "composer-plus-menu-popover",
      role: "menu",
      "aria-label": i === "zh-CN" ? "创作工具菜单" : "Composer Actions",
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
                i === "zh-CN" ? "添加附件" : "Attachment"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: i === "zh-CN" ? "视频 / 音频 / 图片" : "Media & files" })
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
            onClick: d,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "@ ",
                i === "zh-CN" ? "点名成员" : "Mention Member"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: i === "zh-CN" ? "指定成员或 @everyone" : "Target member" })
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
            onClick: h,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "/ ",
                i === "zh-CN" ? "快捷指令" : "Slash Command"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: i === "zh-CN" ? "规划 / 调色 / 卡点" : "Workflows" })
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
            onClick: c,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "✦ ",
                i === "zh-CN" ? "创作技能" : "Creative Skill"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: i === "zh-CN" ? "预设视频编排技能" : "Installed skills" })
            ] })
          }
        )
      ]
    }
  ) : null;
}
function fs({
  open: a,
  locale: i,
  members: t,
  defaultResponderBotId: d,
  mentionOnly: h,
  onSelectResponder: c,
  onSelectMentionOnly: l
}) {
  return a ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-replies-popover",
      "data-testid": "composer-replies-popover",
      role: "listbox",
      "aria-label": i === "zh-CN" ? "选择默认回复成员" : "Default Responder",
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "默认接单成员" : "DEFAULT RESPONDER" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((N) => {
          const _ = !h && N.botId === d;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": _,
              className: `ovs-harness-menu-item ${_ ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${N.botId}`,
              onMouseDown: (j) => j.preventDefault(),
              onClick: () => c(N.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  _ ? "✓ " : "",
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
            "aria-selected": h,
            className: `ovs-harness-menu-item ${h ? "ovs-menu-item-selected" : ""}`,
            "data-testid": "replies-mention-only-btn",
            onMouseDown: (N) => N.preventDefault(),
            onClick: l,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                h ? "✓ " : "",
                i === "zh-CN" ? "仅 @ 点名触发" : "Mentions only"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: i === "zh-CN" ? "未 @ 时不自动派单" : "No auto-lead" })
            ] })
          }
        )
      ]
    }
  ) : null;
}
function ys({
  open: a,
  locale: i,
  memberName: t,
  environments: d,
  activeEnvironmentId: h,
  sessions: c,
  activeSessionId: l,
  loading: N = !1,
  onClose: _,
  onSelectEnvironment: j,
  onSelectSession: k,
  onCreateNewSession: f,
  onRenameSession: m
}) {
  const [D, T] = n.useState(null), [O, P] = n.useState("");
  return a ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-session-popover",
      "data-testid": "member-session-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "对话会话切换与主机环境" : "Sessions & Host",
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
                onMouseDown: (x) => x.preventDefault(),
                onClick: f,
                children: "+ 新建对话"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "aria-label": "关闭",
                onMouseDown: (x) => x.preventDefault(),
                onClick: _,
                children: "×"
              }
            )
          ] })
        ] }),
        d.length > 0 && j && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: d.map((x) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${x.id === h ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${x.id}`,
              disabled: !x.reachable,
              onMouseDown: (M) => M.preventDefault(),
              onClick: () => j(x.id),
              children: [
                "🖥 ",
                x.label
              ]
            },
            x.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        N ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: c.map((x) => {
          const M = x.sessionId === l, C = x.isGroupReadonlyProxy || x.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${M ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${x.sessionId}`,
              children: D === x.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${x.sessionId}`,
                    value: O,
                    onChange: (y) => P(y.target.value),
                    onKeyDown: (y) => {
                      if (y.key === "Enter") {
                        y.preventDefault();
                        const U = O.trim();
                        U && m(x.sessionId, U), T(null);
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
                    "data-testid": `session-rename-save-${x.sessionId}`,
                    onClick: () => {
                      const y = O.trim();
                      y && m(x.sessionId, y), T(null);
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
                    "aria-selected": M,
                    disabled: C,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${x.sessionId}`,
                    onMouseDown: (y) => y.preventDefault(),
                    onClick: () => k(x.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        M ? "✓ " : "",
                        x.title
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-badges", children: [
                        x.isHome && /* @__PURE__ */ e.jsx("small", { children: "Home" }),
                        x.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "群只读" }),
                        x.modelId && /* @__PURE__ */ e.jsx("small", { children: x.modelId })
                      ] })
                    ]
                  }
                ),
                !C && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${x.sessionId}`,
                    "aria-label": `重命名 ${x.title}`,
                    onMouseDown: (y) => y.preventDefault(),
                    onClick: () => {
                      T(x.sessionId), P(x.title);
                    },
                    children: "重命名"
                  }
                )
              ] })
            },
            x.sessionId
          );
        }) })
      ]
    }
  ) : null;
}
const Cs = n.memo(function({
  generationCard: i,
  locale: t,
  open: d,
  connectedMemberCount: h = 0,
  project: c,
  activeClip: l,
  activeGraph: N,
  luts: _,
  onToggleOpen: j,
  onUpdateColorGrade: k,
  onUpdateLut3d: f,
  onUpdateAudioMix: m,
  onSnapCutsToBeats: D,
  onApplyMotionTemplate: T,
  onSetClipTransition: O,
  onApplyCommercialMotion: P,
  onClearCommercialMotion: x,
  onApplyMotion3D: M,
  onClearMotion3D: C,
  onApplyProgrammaticMotion: y,
  onClearProgrammaticMotion: U,
  manimProbe: w = null,
  onApplyMathExplainer: F,
  onClearMathExplainer: V,
  onUpdateSubtitleCue: A
}) {
  const [Z, ee] = n.useState(
    St[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [v, R] = n.useState("in"), [W, ie] = n.useState("circleopen"), [Y, L] = n.useState(0.6), [K, te] = n.useState("kinetic_title"), [z, ae] = n.useState(
    rt[0].defaultParams.title
  ), [G, se] = n.useState(
    rt[0].defaultParams.subtitle
  ), [b, oe] = n.useState(320), [le, ne] = n.useState("#38BDF8"), S = ft[0], [B, ge] = n.useState(S.id), [he, re] = n.useState(
    S.defaultScene.headline
  ), [ye, we] = n.useState(
    S.defaultScene.subtitle
  ), [X, me] = n.useState(
    S.defaultScene.accentColor
  ), [Ce, ke] = n.useState(
    S.defaultScene.cameraOrbitDeg
  ), [H, de] = n.useState(
    S.defaultPostprocessing
  ), ue = yt[0], [Q, je] = n.useState(ue.id), [Ie, Se] = n.useState(
    ue.defaultParams.title
  ), [g, q] = n.useState(
    ue.defaultParams.subtitle
  ), [I, J] = n.useState(ue.defaultParams.bpm), [pe, Ee] = n.useState(
    ue.defaultParams.accentColor
  ), _e = xt[0], [Me, ve] = n.useState(_e.id), [De, be] = n.useState(
    _e.defaultScene.title
  ), [Ne, Ve] = n.useState(
    _e.defaultScene.subtitle
  ), [He, Ge] = n.useState(
    _e.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Te, Be] = n.useState(
    _e.defaultScene.accentColor
  ), Ye = (s) => {
    ve(s);
    const p = vt(s);
    be(p.defaultScene.title), Ve(p.defaultScene.subtitle), Ge(
      p.defaultScene.equations[0] ?? p.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Be(p.defaultScene.accentColor);
  }, Ue = (s) => {
    ge(s);
    const p = Ct(s);
    re(p.defaultScene.headline), we(p.defaultScene.subtitle), me(p.defaultScene.accentColor), ke(p.defaultScene.cameraOrbitDeg), de(p.defaultPostprocessing);
  }, Ae = (s) => {
    je(s);
    const p = fa(s);
    Se(p.defaultParams.title), q(p.defaultParams.subtitle), J(p.defaultParams.bpm), Ee(p.defaultParams.accentColor);
  }, Xe = (s) => {
    te(s);
    const p = Na(s);
    ae(p.defaultParams.title), se(p.defaultParams.subtitle), oe(p.defaultParams.kpiValue), ne(p.defaultParams.accentColor);
  }, Re = N?.nodes.find((s) => s.kind === "color_grade"), Oe = N?.nodes.find((s) => s.kind === "lut_3d"), fe = Re && Re.kind === "color_grade" ? Re.params : Ht, Qe = ca(_), ze = c.audioMixSpec, Ze = ze && ze.targetLufs <= -15 ? -16 : -14, Ke = ze?.ducking.enabled ?? !0, Pe = ze?.ducking.attenuationDb ?? -8, qe = c.tracks.find((s) => s.kind === "subtitle"), Fe = qe?.clips[0] ?? null, r = Fe?.subtitleCues[0] ?? null, $ = (s) => {
    !N || !Re || Re.kind !== "color_grade" || k(N.id, Re.id, {
      ...fe,
      ...s
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${d ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": d,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: j,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: d ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: t === "zh-CN" ? "Pro 检查器" : "Pro Inspector" })
            ]
          }
        ),
        d && /* @__PURE__ */ e.jsxs(
          "div",
          {
            id: "ovs-pro-inspector-body",
            className: "aio-pro-body",
            "data-testid": "pro-inspector-body",
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? h > 0 ? `已绑定 ${h} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : h > 0 ? `${h} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              i,
              l?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((s) => typeof l.metadata?.[s] == "string" ? /* @__PURE__ */ e.jsx("p", { children: l.metadata[s] }, s) : null)
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    fe.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: fe.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (s) => $({ exposure: Number(s.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    fe.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: fe.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (s) => $({ contrast: Number(s.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    fe.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: fe.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (s) => $({ saturation: Number(s.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    fe.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: fe.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (s) => $({ temperature: Number(s.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    fe.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: fe.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (s) => {
                        const p = Number(s.target.value);
                        $({ lift: [p, p, p] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    fe.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: fe.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (s) => {
                        const p = Number(s.target.value);
                        $({ gamma: [p, p, p] });
                      }
                    }
                  )
                ] }),
                Oe && Oe.kind === "lut_3d" && N && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Oe.params.lutId ?? "__none__",
                        onChange: (s) => f(
                          N.id,
                          Oe.id,
                          s.target.value === "__none__" ? null : s.target.value,
                          Oe.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Qe.map((s) => /* @__PURE__ */ e.jsx("option", { value: s.id, children: s.title }, s.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Oe.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Oe.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (s) => f(
                          N.id,
                          Oe.id,
                          Oe.params.lutId,
                          Number(s.target.value)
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
                      className: `btn btn-secondary btn-compact ${Ze === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => m(-14, Ke, Pe),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ze === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => m(-16, Ke, Pe),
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
                      onChange: (s) => m(
                        Ze,
                        s.target.checked,
                        Pe
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Pe,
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
                            className: `btn btn-secondary btn-compact ${v === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => R("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${v === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => R("out"),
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
                            value: W,
                            onChange: (s) => ie(
                              s.target.value
                            ),
                            children: Gt.map((s) => /* @__PURE__ */ e.jsx("option", { value: s.presetId, children: t === "zh-CN" ? `${s.displayNameZh} (${s.presetId})` : s.displayNameEn }, s.presetId))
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
                            onChange: (s) => L(Number(s.target.value))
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
                              l && O?.(l.id, v, {
                                id: `tr_${l.id}_${v}`,
                                presetId: W,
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
                            disabled: !l || !(v === "in" ? l.transitionIn : l.transitionOut),
                            onClick: () => {
                              l && O?.(l.id, v, null);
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
                          children: rt.map((s) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${K === s.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${s.id}`,
                              onClick: () => Xe(s.id),
                              children: t === "zh-CN" ? s.nameZh : s.nameEn
                            },
                            s.id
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
                            value: z,
                            onChange: (s) => ae(s.target.value)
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
                            value: G,
                            onChange: (s) => se(s.target.value)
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
                              value: b,
                              onChange: (s) => oe(Math.max(0, Number(s.target.value) || 0))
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
                              value: le,
                              onChange: (s) => ne(s.target.value)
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
                              l && P?.(l.id, K, {
                                title: z.trim() || "ORCA VIDEO STUDIO",
                                subtitle: G,
                                kpiValue: b,
                                accentColor: le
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
                              l && x?.(l.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ft.map((s) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${B === s.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${s.id}`,
                              onClick: () => Ue(s.id),
                              children: t === "zh-CN" ? s.title : s.titleEn
                            },
                            s.id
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
                                onChange: (s) => re(s.target.value)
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
                                  onChange: (s) => we(s.target.value)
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
                                  value: X,
                                  onChange: (s) => me(s.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              Ce,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: Ce,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (s) => ke(Number(s.target.value))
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
                                  onChange: (s) => de((p) => ({
                                    ...p,
                                    bloom: { ...p.bloom, enabled: s.target.checked }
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
                                onChange: (s) => de((p) => ({
                                  ...p,
                                  bloom: { ...p.bloom, intensity: Number(s.target.value) }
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
                                  onChange: (s) => de((p) => ({
                                    ...p,
                                    glitch: { ...p.glitch, enabled: s.target.checked }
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
                                onChange: (s) => de((p) => ({
                                  ...p,
                                  glitch: { ...p.glitch, intensity: Number(s.target.value) }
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
                                  onChange: (s) => de((p) => ({
                                    ...p,
                                    noise: { ...p.noise, enabled: s.target.checked }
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
                                onChange: (s) => de((p) => ({
                                  ...p,
                                  noise: { ...p.noise, opacity: Number(s.target.value) }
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
                                  onChange: (s) => de((p) => ({
                                    ...p,
                                    depthOfField: {
                                      ...p.depthOfField,
                                      enabled: s.target.checked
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
                                onChange: (s) => de((p) => ({
                                  ...p,
                                  depthOfField: {
                                    ...p.depthOfField,
                                    bokehScale: Number(s.target.value)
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
                                  onChange: (s) => de((p) => ({
                                    ...p,
                                    vignette: { ...p.vignette, enabled: s.target.checked }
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
                                onChange: (s) => de((p) => ({
                                  ...p,
                                  vignette: { ...p.vignette, darkness: Number(s.target.value) }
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
                                  onChange: (s) => de((p) => ({
                                    ...p,
                                    godRays: { ...p.godRays, enabled: s.target.checked }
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
                                onChange: (s) => de((p) => ({
                                  ...p,
                                  godRays: { ...p.godRays, exposure: Number(s.target.value) }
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
                                  const s = Ct(B);
                                  M?.(l.id, {
                                    ...s.defaultScene,
                                    presetId: B,
                                    headline: he.trim() || "ORCA STUDIO 3D",
                                    subtitle: ye,
                                    accentColor: X,
                                    cameraOrbitDeg: Ce,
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
                                disabled: !l || !l.motion3D,
                                onClick: () => {
                                  l && C?.(l.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: yt.map((s) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Q === s.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${s.id}`,
                              onClick: () => Ae(s.id),
                              children: t === "zh-CN" ? s.title : s.titleEn
                            },
                            s.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: Ie,
                                onChange: (s) => Se(s.target.value)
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
                                  value: I,
                                  onChange: (s) => J(Math.max(40, Math.min(240, Number(s.target.value) || 120)))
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
                                  value: pe,
                                  onChange: (s) => Ee(s.target.value)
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
                                  l && y?.(l.id, Q, {
                                    title: Ie.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: g,
                                    bpm: I,
                                    accentColor: pe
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
                                  l && U?.(l.id);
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
                              className: `aio-manim-readiness-badge ${w?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": w?.healthy ? "true" : "false",
                              title: w?.healthy ? `Manim ${w.version ?? ""} (${w.binaryPath ?? "manim"})` : w?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: w?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: xt.map((s) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Me === s.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${s.id}`,
                              onClick: () => Ye(s.id),
                              children: t === "zh-CN" ? s.title : s.titleEn
                            },
                            s.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "主标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-math-explainer-title",
                                value: De,
                                onChange: (s) => be(s.target.value)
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
                                  onChange: (s) => Ge(s.target.value)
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
                                  value: Te,
                                  onChange: (s) => Be(s.target.value)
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
                                  const s = vt(Me), p = He.trim(), xe = p ? [p, ...s.defaultScene.equations.slice(1)] : [...s.defaultScene.equations];
                                  F?.(l.id, {
                                    ...s.defaultScene,
                                    templateId: Me,
                                    title: De.trim() || s.defaultScene.title,
                                    subtitle: Ne,
                                    equations: xe,
                                    accentColor: Te,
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
                                  l && V?.(l.id);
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
                          value: Z,
                          onChange: (s) => ee(s.target.value),
                          children: St.map((s) => /* @__PURE__ */ e.jsx("option", { value: s.id, children: s.name }, s.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !l,
                          onClick: () => {
                            l && T(l.id, Z);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    qe && Fe && r && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: r.text,
                          onChange: (s) => A(qe.id, Fe.id, {
                            ...r,
                            text: s.target.value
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
}), za = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function ks({
  open: a,
  locale: i,
  projectName: t,
  orcaHostProbe: d,
  orcaConnection: h,
  orcaGroupTitle: c,
  discoveredBots: l,
  boundProjectPath: N,
  probing: _,
  onClose: j,
  onRecheckHost: k,
  onOpenOrcaApp: f,
  onImportTeam: m,
  onBindAndWatchProject: D,
  onCopyText: T
}) {
  const [O, P] = n.useState(null), [x, M] = n.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!a) return null;
  const C = d?.status ?? "not_installed", y = d?.installPluginCommand ?? Zt, U = N ?? h?.boundProjectPath ?? null, w = h?.liveSyncPhase ?? (U ? "watching" : "unbound"), F = l.filter((v) => v.origin === "orca_real_bot"), V = F.filter((v) => v.signals.explicitProjectBinding || v.linkState === "linked_ready"), A = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void f().then(P),
      children: "在 Orca 中打开"
    }
  ), Z = async () => {
    const v = await T(y);
    P(
      v ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${y}`
    );
  }, ee = async () => {
    let v = U;
    if (v || (v = await D()), !v) return;
    const R = v, W = Kt({
      projectFilePath: R,
      projectName: t,
      userIntentZh: x.trim() || "请四位 Bot 协同优化当前视频工程"
    }), ie = await T(W);
    P(
      ie ? `已复制多 Bot 协作指令（已嵌入工程路径：${R}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": C,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: i === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: d?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: y }),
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
              disabled: _,
              onClick: k,
              children: _ ? "检测中…" : "安装好后重新检测"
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
                disabled: _,
                onClick: k,
                children: _ ? "检测中…" : "重新检测"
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: y }),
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
              disabled: _,
              onClick: k,
              children: _ ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        C === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: V.length > 0 ? za[w] ?? w : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${F.length} 位本机/远端真实 Bot` }),
          c?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: i === "zh-CN" ? `已绑定 Orca 协作群「${c}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${c}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          V.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: V.map((v) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: v.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: v.isRemoteHost ? `远端 · ${v.hostLabel ?? v.server?.name ?? v.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: v.paused ? "暂停" : v.linkState === "linked_ready" && d?.runtimeReachable ? "在线" : "待命" })
          ] }, v.botId)) }),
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
                value: x,
                onChange: (v) => M(v.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            A,
            V.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: m, children: "导入 Orca 团队" }),
            !U && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  D().then((v) => {
                    v && P(`已绑定并开启 Live Sync：${v}`);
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
                onClick: () => void ee(),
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
const La = {
  not_connected: "尚未关联远程仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已与云端同步",
  dirty_changes: "有本地改动待同步",
  syncing: "正在同步版本…",
  error: "同步遇到问题"
}, Dt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ba(a, i) {
  const t = a instanceof Error ? a.message : typeof a == "string" ? a : a != null ? String(a) : "", d = `${i ?? ""} ${t}`.replace(/`/g, "").trim(), h = d.toUpperCase(), c = d.toLowerCase();
  if (h.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (h.includes("UNTRUSTED_REPO_PATH") || h.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (h.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (h.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (h.includes("AUTH_REQUIRED") || c.includes("not logged into any github hosts") || c.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (h.includes("REMOTE_CONFLICT") || c.includes("non-fast-forward") || c.includes("fetch first") || c.includes("updates were rejected") || c.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (h.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (h.includes("INVALID_BRANCH_NAME"))
    return c.includes("directly from") || c.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (h.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (h.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先开启本地版本历史或关联远程仓库。";
  if (h.includes("ETIMEDOUT") || h.includes("ECONNREFUSED") || c.includes("timed out") || c.includes("timeout") || c.includes("could not resolve host") || c.includes("failed to connect") || c.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (h.includes("GH_COMMAND_FAILED") || h.includes("GIT_COMMAND_FAILED"))
    return c.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先选择或新建远程仓库。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const l = t.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !l || Dt.test(l) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : l;
}
function We(a, i) {
  const t = i.repoSlug.trim(), d = i.commitMessage.trim(), h = i.branchName.trim();
  switch (a) {
    case "init_backup":
      return {
        ...d ? { commitMessage: d } : {},
        ...t ? { repoFullName: t } : {}
      };
    case "connect_repo":
      return {
        ...t ? { repoFullName: t } : {},
        ...d ? { commitMessage: d } : {}
      };
    case "commit_version":
      return {
        ...d ? { commitMessage: d } : {}
      };
    case "create_variant_branch":
      return {
        branchName: h || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: d || "剪辑方案评审 PR"
      };
  }
}
function wt(a) {
  const i = a.trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9_.-]+$/.test(i))
    return !1;
  const [t, d] = i.split("/");
  return !t || !d ? !1 : t !== "." && t !== ".." && d !== "." && d !== ".." && !i.includes("..");
}
function Ua(a) {
  return (a ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "orca-video-project";
}
function It(a) {
  const i = Date.parse(a);
  if (!Number.isFinite(i)) return "";
  try {
    return new Date(i).toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return a.slice(0, 16);
  }
}
function Ss({
  open: a,
  locale: i,
  githubBinding: t,
  boundProjectPath: d,
  projectName: h,
  activeTimelineName: c,
  accountContext: l,
  accountLoading: N = !1,
  versionHistory: _,
  historyLoading: j = !1,
  autoCheckpointEnabled: k = !0,
  busy: f,
  statusMessage: m,
  onClose: D,
  onBindProject: T,
  onRefreshContext: O,
  onCopyText: P,
  onOpenExternalUrl: x,
  onToggleAutoCheckpoint: M,
  onRollbackVersion: C,
  onRunAction: y
}) {
  const U = c ? `更新「${c}」时间轴` : "保存当前剪辑版本", [w, F] = n.useState(t?.repoFullName ?? ""), [V, A] = n.useState(""), [Z, ee] = n.useState("all"), [v, R] = n.useState(!1), [W, ie] = n.useState("variant/warm-cut"), [Y, L] = n.useState(U), [K, te] = n.useState(!1), [z, ae] = n.useState("existing"), [G, se] = n.useState(""), [b, oe] = n.useState(() => Ua(h)), [le, ne] = n.useState(!1), [S, B] = n.useState(null), ge = n.useRef(t?.repoFullName), he = n.useRef(!1);
  n.useEffect(() => {
    a && !he.current && (O?.(), B(null)), he.current = a;
  }, [a, O]), n.useEffect(() => {
    K || L(U);
  }, [K, U]), n.useEffect(() => {
    const g = t?.repoFullName;
    g && g !== ge.current && (ge.current = g, F((q) => q.trim().length === 0 ? g : q));
  }, [t?.repoFullName]);
  const re = n.useMemo(() => {
    const g = [];
    l?.login && g.push(l.login);
    for (const q of l?.orgs ?? [])
      q && !g.includes(q) && g.push(q);
    for (const q of l?.repos ?? []) {
      const I = q.nameWithOwner.split("/")[0]?.trim();
      I && !g.includes(I) && g.push(I);
    }
    return g;
  }, [l?.login, l?.orgs, l?.repos]);
  n.useEffect(() => {
    !G && re[0] && se(re[0]);
  }, [G, re]), n.useEffect(() => {
    Z !== "all" && !re.includes(Z) && ee("all");
  }, [re, Z]);
  const ye = l?.repos ?? [], we = n.useMemo(() => {
    const g = V.trim().toLowerCase();
    return ye.filter((q) => Z !== "all" && (q.nameWithOwner.split("/")[0] ?? "") !== Z ? !1 : g ? q.nameWithOwner.toLowerCase().includes(g) || (q.description?.toLowerCase().includes(g) ?? !1) : !0).slice(0, 50);
  }, [ye, V, Z]);
  if (!a) return null;
  const X = t?.status ?? "not_connected", me = !!t?.repoFullName, Ce = me && (X === "bound_clean" || X === "dirty_changes" || X === "syncing" || X === "error"), ke = !!(_?.isGitRepo || t?.lastCommitSha), H = w.trim(), de = wt(H), ue = t?.pendingChangeSummary ?? [], Q = {
    repoSlug: w,
    commitMessage: Y,
    branchName: W
  }, je = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, Ie = m ? Dt.test(m) ? Ba(m) : m.replace(/`/g, "") : null, Se = (g) => {
    x && x(g);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": X,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: i === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !me && X === "bound_clean" ? "本地 Git 版本历史已启用" : !me && X === "dirty_changes" ? "有本地改动待快照" : La[X] ?? X })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: D,
              children: "×"
            }
          )
        ] }),
        X === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                    onClick: () => P?.("gh auth login"),
                    children: "复制登录命令"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-recheck-auth-btn",
                    disabled: f || N,
                    onClick: () => O?.(),
                    children: "重新检测登录状态"
                  }
                )
              ] })
            ]
          }
        ),
        d && X !== "auth_required" && !Ce && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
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
          t?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地快照" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: t.lastCommitSha.slice(0, 10) })
          ] })
        ] }),
        !d && X !== "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-onboarding-card aio-github-guide",
            "data-testid": "github-two-step-guide",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第一步：保存独立工程目录" }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "将工程保存到专属文件夹，自动配置 .gitignore 排除大型媒体文件并开启实时同步。" }),
                T && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: f,
                    onClick: () => void T(),
                    children: f ? "正在打开保存框…" : "保存独立工程目录"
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
        !Ce && X !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
          (N || l == null) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-loading", children: [
            /* @__PURE__ */ e.jsx(lt, {}),
            /* @__PURE__ */ e.jsx("span", { children: "正在读取 GitHub 账号与仓库列表…" })
          ] }),
          l?.status === "authenticated" && l.login && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-badge", children: [
            /* @__PURE__ */ e.jsx(lt, {}),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "已登录：",
              l.login
            ] }),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "已加载 ",
              ye.length,
              " 个仓库"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-refresh-repos",
                disabled: f || N,
                onClick: () => O?.(),
                children: "刷新仓库"
              }
            )
          ] }),
          !N && l != null && (l.status !== "authenticated" || !!l.messageZh) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-error", "data-testid": "github-account-error-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: l.messageZh?.replace(/`/g, "") || "GitHub 账号或仓库列表加载失败，请点击重试。" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-retry-repos",
                disabled: f || N,
                onClick: () => O?.(),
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
                "aria-selected": z === "existing",
                className: `aio-tool-btn ${z === "existing" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-existing",
                onClick: () => ae("existing"),
                children: "关联已有仓库"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": z === "new_private",
                className: `aio-tool-btn ${z === "new_private" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-new-private",
                onClick: () => ae("new_private"),
                children: "一键新建私有仓库"
              }
            )
          ] }),
          z === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            ye.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              re.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-owner-filters", "data-testid": "github-owner-filters", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${Z === "all" ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": "github-owner-filter-all",
                    onClick: () => ee("all"),
                    children: "全部"
                  }
                ),
                re.map((g) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${Z === g ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": `github-owner-filter-${g}`,
                    onClick: () => ee(g),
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
                  placeholder: "搜索并筛选已有仓库…",
                  value: V,
                  onChange: (g) => {
                    const q = g.target.value;
                    A(q), wt(q) && F(q.trim());
                  }
                }
              ),
              we.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: we.map((g) => {
                const q = H === g.nameWithOwner;
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-repo-item ${q ? "aio-github-repo-item-selected" : ""}`,
                    "data-testid": `github-repo-item-${g.nameWithOwner}`,
                    onClick: () => F(g.nameWithOwner),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-github-repo-main", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-name", children: [
                          q ? "✓ " : "",
                          g.nameWithOwner
                        ] }),
                        g.description && /* @__PURE__ */ e.jsx("span", { className: "aio-github-repo-desc", title: g.description, children: g.description })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "badge", children: g.isPrivate ? "私有" : "公开" }),
                        g.updatedAt && /* @__PURE__ */ e.jsx("span", { children: It(g.updatedAt) })
                      ] })
                    ]
                  },
                  g.nameWithOwner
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
                  onClick: () => R((g) => !g),
                  children: v ? "收起手动输入" : "找不到目标仓库？手动输入 owner/repo"
                }
              ),
              v && /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-manual-repo-input",
                  placeholder: "输入 owner/repo（例如 IcestoneTech/brand-promo）",
                  value: w,
                  onChange: (g) => F(g.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-github-selected-preview", "data-testid": "github-selected-repo-preview", children: de ? /* @__PURE__ */ e.jsxs("span", { children: [
              "已选仓库：",
              /* @__PURE__ */ e.jsx("code", { children: H })
            ] }) : /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ye.length > 0 ? "请在上方列表点击选择仓库" : "请先重试加载仓库，或展开手动输入 owner/repo" }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: f || !de,
                  onClick: () => y(
                    "connect_repo",
                    We("connect_repo", Q)
                  ),
                  children: "关联并同步"
                }
              ),
              !ke && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-init-backup",
                  disabled: f,
                  onClick: () => y(
                    "init_backup",
                    We("init_backup", Q)
                  ),
                  children: "仅初始化本地备份"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", "data-testid": "github-new-private-panel", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-new-repo-row", children: [
              re.length > 0 ? /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  value: G || re[0],
                  onChange: (g) => se(g.target.value),
                  children: re.map((g) => /* @__PURE__ */ e.jsx("option", { value: g, children: g }, g))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: "owner / 组织名",
                  value: G,
                  onChange: (g) => se(g.target.value)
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
                  value: b,
                  onChange: (g) => oe(g.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-connect-repo",
                disabled: f || !b.trim(),
                onClick: () => {
                  const g = (G || re[0] || "").trim(), q = b.trim(), I = g ? `${g}/${q}` : q;
                  y("connect_repo", {
                    repoFullName: I,
                    visibility: "private",
                    commitMessage: Y.trim() || U
                  });
                },
                children: "一键新建私有仓库并同步"
              }
            )
          ] })
        ] }),
        Ce && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connected-panel", "data-testid": "github-connected-card", children: [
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
              /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-link-wrap", "data-testid": "github-repo-slug", children: [
                /* @__PURE__ */ e.jsx(lt, {}),
                je ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-link-btn",
                    "data-testid": "github-repo-url",
                    onClick: () => Se(je),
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
              /* @__PURE__ */ e.jsx("span", { "data-testid": "github-dirty-count", children: ue.length > 0 ? me ? `${ue.length} 处改动待同步` : `${ue.length} 处本地改动` : me ? "已与云端同步" : "本地 Git 版本历史已启用" })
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
                  onClick: () => Se(t.openPrUrl),
                  children: t.openPrUrl
                }
              )
            ] })
          ] }),
          ue.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-diff-preview", "data-testid": "github-diff-preview", children: [
            ue.slice(0, 4).map((g) => /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "• ",
              g
            ] }, g)),
            ue.length > 4 && /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "…其余 ",
              ue.length - 4,
              " 项"
            ] })
          ] }),
          ue.length > 0 || X === "dirty_changes" || X === "error" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                "aria-label": "提交说明",
                value: Y,
                onChange: (g) => {
                  te(!0), L(g.target.value);
                }
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-commit-version",
                disabled: f,
                onClick: () => y(
                  "commit_version",
                  We("commit_version", Q)
                ),
                children: f ? "正在同步…" : "同步到 GitHub"
              }
            )
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-clean-row", "data-testid": "github-clean-state", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前已是最新版本" }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              je && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-view-remote-btn",
                  onClick: () => Se(je),
                  children: "在 GitHub 查看"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-refresh-status-btn",
                  disabled: f,
                  onClick: () => O?.(),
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
                "aria-expanded": le,
                onClick: () => ne((g) => !g),
                children: /* @__PURE__ */ e.jsxs("span", { children: [
                  "分支与评审 / 高级 Git ",
                  le ? "▴" : "▾"
                ] })
              }
            ),
            le && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-advanced-body", "data-testid": "github-advanced-drawer", children: [
              /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                /* @__PURE__ */ e.jsx("span", { children: "变体分支名" }),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "github-branch-input",
                    value: W,
                    onChange: (g) => ie(g.target.value)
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
                    disabled: f,
                    onClick: () => y(
                      "create_variant_branch",
                      We("create_variant_branch", Q)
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
                    disabled: f,
                    onClick: () => y(
                      "open_review_pr",
                      We("open_review_pr", Q)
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
                    disabled: f,
                    onClick: () => y(
                      "init_backup",
                      We("init_backup", Q)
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
                      value: w,
                      onChange: (g) => F(g.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "github-action-connect-repo",
                      disabled: f,
                      onClick: () => y(
                        "connect_repo",
                        We("connect_repo", Q)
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
            M && /* @__PURE__ */ e.jsxs("label", { className: "aio-github-checkpoint-toggle", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  "data-testid": "github-auto-checkpoint-toggle",
                  checked: k,
                  onChange: (g) => M(g.target.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "Agent 改片前自动存 Git 快照" })
            ] })
          ] }),
          _?.isGitRepo ? _.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "暂无提交记录" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: _.commits.map((g) => {
            const q = S === g.sha;
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: `aio-github-history-item ${g.isHead ? "aio-github-history-item-head" : ""}`,
                "data-testid": `github-history-item-${g.shortSha}`,
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-github-history-subject", title: g.subject, children: g.subject }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-badges", children: [
                      g.isHead && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前版本" }),
                      g.isAutoCheckpoint && /* @__PURE__ */ e.jsx("span", { className: "badge badge-tech", children: "Agent 自动快照" }),
                      g.isRollback && /* @__PURE__ */ e.jsx("span", { className: "badge", children: "回滚" })
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-meta", children: [
                    /* @__PURE__ */ e.jsx("code", { children: g.shortSha }),
                    /* @__PURE__ */ e.jsx("span", { children: It(g.committedAtIso) }),
                    !g.isHead && C && !q && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${g.shortSha}`,
                        disabled: f,
                        onClick: () => B(g.sha),
                        children: "回滚到此版本"
                      }
                    )
                  ] }),
                  q && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${g.shortSha}`, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "确认回滚？当前改动会先自动存为保护快照，不会丢失任何音视频素材" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `github-rollback-confirm-${g.shortSha}`,
                          disabled: f,
                          onClick: () => {
                            B(null), C?.(g.sha);
                          },
                          children: "确认回滚"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `github-rollback-cancel-${g.shortSha}`,
                          onClick: () => B(null),
                          children: "取消"
                        }
                      )
                    ] })
                  ] })
                ]
              },
              g.sha
            );
          }) }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-empty", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: j ? "正在读取版本历史…" : "开启本地 Git 版本历史后，Agent 每次改片前将自动保存可随时无损回滚的快照。" }),
            d && !j && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-enable-local-history-btn",
                disabled: f,
                onClick: () => y("init_backup", {
                  commitMessage: "初始化本地 Git 版本历史"
                }),
                children: "开启本地 Git 版本历史"
              }
            )
          ] })
        ] }),
        Ie && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: Ie
          }
        )
      ]
    }
  );
}
function ws({
  open: a,
  locale: i,
  revision: t,
  invariantsValid: d,
  boundProjectPath: h,
  diagnostics: c,
  statusNote: l,
  onClose: N,
  onOpenProjectFile: _,
  onNewProject: j,
  onSaveProjectFile: k,
  onSaveProjectFileAs: f,
  onOpenModelSettings: m
}) {
  return a ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-system-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "工程文件与运行状态" : "Project & Diagnostics",
      "data-testid": "system-status-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: i === "zh-CN" ? "工程文件与本地运行状态" : "Project & Diagnostics" }),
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
          j && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: j,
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
          k && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: k,
              children: "保存工程"
            }
          ),
          f && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: f,
              children: "另存为"
            }
          ),
          m && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                N(), m();
              },
              children: "模型与密钥设置"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: h ?? "未保存到磁盘" })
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
            /* @__PURE__ */ e.jsx("span", { children: d ? "正常" : "需要修复" })
          ] }),
          c && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: c.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: c.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                c.platform,
                " / ",
                c.arch
              ] })
            ] })
          ] })
        ] }),
        l && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: l })
      ]
    }
  ) : null;
}
const Va = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], ct = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Ha(a, i = "timeline") {
  const t = a.normalize("NFC").replace(/\.\.+/g, "-").replace(/[\\/:*?"<>|\u0000-\u001f\s]+/g, "-").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 48);
  return t || i.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "timeline";
}
function Is({
  project: a,
  open: i,
  initialFormat: t = "otio",
  manifests: d = a.exportManifests,
  outputDir: h = ".work/renders",
  overlayAssets: c,
  captureOverlayAssets: l,
  provider: N,
  onClose: _,
  onPlanExport: j,
  hostAdapter: k
}) {
  const [f, m] = n.useState(t), [D, T] = n.useState(!0), [O, P] = n.useState(!0), [x, M] = n.useState(
    "relative"
  ), [C, y] = n.useState("h264_videotoolbox"), [U, w] = n.useState(!1), [F, V] = n.useState("mp4"), [A, Z] = n.useState(null), [ee, v] = n.useState(!1), [R, W] = n.useState(!1), [ie, Y] = n.useState(""), [L, K] = n.useState(), te = n.useRef(), z = f === "local-render", ae = !!k?.runLocalFfmpegExport, G = z ? k?.runLocalFfmpegExport : void 0, se = ua(a, i && G ? k?.resolveMediaPlaybackUrl : void 0), [b, oe] = n.useState(), le = b === a.revision;
  n.useEffect(() => {
    oe(void 0), K(void 0);
  }, [i, a.id, z]);
  const ne = se.pending || se.empty || !!se.missing.length && !le, S = C === "prores_ks" ? "mov" : F, B = qt(a), ge = Wt(a), he = B.find((I) => I.id === ge) ?? B[0], re = ma(he), ye = pa(a.settings.width, a.settings.height), we = B.length > 1 ? `-${Ha(he.name, he.id)}` : "", X = n.useMemo(() => ({
    videoCodec: C,
    container: S,
    audioCodec: C === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${a.revision}${we}.${S}`
  }), [S, a.revision, we, C]), me = C === "prores_ks" && U, Ce = n.useMemo(
    () => ha(a, f, {
      otio: { includeTakeCandidates: D },
      fcpxml: { includeSubtitles: O, mediaPathMode: x },
      localRender: X,
      alphaMode: me ? "straight" : "none",
      outputDir: h,
      overlayAssets: c,
      // Only the main process can supply authorized media and temporary stills.
      provider: G ? null : N
    }),
    [
      a,
      f,
      G,
      D,
      O,
      x,
      X,
      me,
      h,
      c,
      N
    ]
  ), [ke, H] = n.useState(
    null
  ), [de, ue] = n.useState(!1);
  n.useEffect(() => {
    if (!i || G || f !== "local-render" || !l || c) {
      H(null), ue(!1);
      return;
    }
    let I = !1;
    const J = typeof AbortController < "u" ? new AbortController() : null;
    return H(null), ue(!0), ba(a, f, {
      otio: { includeTakeCandidates: D },
      fcpxml: { includeSubtitles: O, mediaPathMode: x },
      localRender: X,
      alphaMode: me ? "straight" : "none",
      outputDir: h,
      captureOverlayAssets: l,
      ...J ? { signal: J.signal } : {},
      provider: N
    }).then((pe) => {
      I || J?.signal.aborted || H(pe);
    }).catch(() => {
      I || J?.signal.aborted || H(null);
    }).finally(() => {
      I || J?.signal.aborted || ue(!1);
    }), () => {
      I = !0, J?.abort();
    };
  }, [
    i,
    a,
    f,
    D,
    O,
    x,
    X,
    G,
    me,
    h,
    c,
    l,
    N
  ]);
  const Q = ke ?? Ce, je = n.useMemo(() => z ? ae && Q.mode === "stage-a-preview" ? [] : Q.warnings.filter(
    (I) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(I)
  ) : Q.warnings, [ae, z, Q.mode, Q.warnings]), Ie = n.useMemo(() => {
    const { videoTracks: I, video: J, audio: pe, anyAudioSolo: Ee, clipVolumeDb: _e } = Yt(a.tracks), Me = pe.some((be) => be.mediaRef.kind !== "missing" && (_e[be.id] ?? 0) > -120), De = !(Ee && !I[0]?.solo) && J.some(
      (be) => be.mediaRef.kind !== "missing" && be.mediaRef.metadata?.hasAudio === !0 && (_e[be.id] ?? 0) > -120
    );
    return Me || De;
  }, [a.tracks]);
  n.useEffect(() => k?.onLocalFfmpegExportProgress?.(({ jobId: I, percent: J }) => {
    te.current?.id === I && Number.isFinite(J) && Z((pe) => pe === null ? null : Math.max(pe, Math.min(J, 100)));
  }), [k]);
  const Se = async () => {
    if (!(!j || R)) {
      W(!0), Y("");
      try {
        z ? (await j(f, {
          localRender: X,
          alphaMode: me ? "straight" : "none",
          outputDir: h,
          overlayAssets: c
        }), Y("已生成离线导出方案。")) : await j(f);
      } catch {
        Y("无法保存导出方案，请重试。");
      } finally {
        W(!1);
      }
    }
  }, g = () => {
    te.current && (v(!0), te.current.abort.abort(), k?.cancelLocalFfmpegExport?.(te.current.id).catch(() => {
    }));
  }, q = async () => {
    if (!G || te.current || ne) return;
    const I = crypto.randomUUID(), J = new AbortController();
    te.current = { id: I, abort: J }, Z(0), K(void 0);
    try {
      const pe = {
        ...X,
        container: S,
        videoCodec: C,
        outputFileName: X.outputFileName,
        audioCodec: X.audioCodec,
        width: a.settings.width,
        height: a.settings.height,
        fps: a.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, Ee = c ?? await l?.(a, pe, { outputDir: h, signal: J.signal });
      J.signal.throwIfAborted(), K(await G({
        jobId: I,
        project: a,
        spec: pe,
        overlayAssets: Ee,
        includeSubtitles: O,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: le && !!se.missing.length,
        alphaMode: me ? "straight" : "none"
      }));
    } catch (pe) {
      K(J.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: pe instanceof Error ? pe.message : "导出失败。" });
    } finally {
      te.current = void 0, Z(null), v(!1);
    }
  };
  return i ? /* @__PURE__ */ e.jsx(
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
                      a.name
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, "data-testid": "export-active-timeline-spec", children: [
                      "时间轴：",
                      he.name,
                      " · ",
                      ye,
                      " ·",
                      " ",
                      a.settings.width,
                      " × ",
                      a.settings.height,
                      " ·",
                      " ",
                      a.settings.fps,
                      " 帧/秒 · ",
                      re.toFixed(1),
                      "s · 版本 ",
                      a.revision,
                      " ·",
                      " ",
                      d.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    de && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${G && ne ? "" : Q.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: G && ne ? se.pending ? "检查素材" : "待绑定素材" : Q.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    _ && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: _,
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
                children: xa.map((I) => {
                  const J = I.format === f;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": J,
                      className: `btn ${J ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        m(I.format), Y("");
                      },
                      disabled: A !== null || R,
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
                  f === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: D,
                        onChange: (I) => T(I.target.checked)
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
                          checked: O,
                          disabled: A !== null,
                          onChange: (I) => P(I.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    se.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !se.pending && !!se.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        se.missing.map((I) => I.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: le,
                            disabled: A !== null,
                            onChange: (I) => oe(I.target.checked ? a.revision : void 0)
                          }
                        ),
                        " ",
                        se.draftLabel
                      ] })
                    ] })
                  ] }),
                  f === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
                          style: ct,
                          value: x,
                          onChange: (I) => M(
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
                          style: ct,
                          value: S,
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
                          style: ct,
                          value: C,
                          disabled: A !== null,
                          onChange: (I) => y(
                            I.target.value
                          ),
                          children: Va.map((I) => /* @__PURE__ */ e.jsx("option", { value: I.value, children: I.label }, I.value))
                        }
                      )
                    ] }),
                    C === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: U,
                          disabled: A !== null,
                          onChange: (I) => w(I.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !z && Q.metrics.map((I) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                I.label,
                ": ",
                I.value
              ] }, I.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                Q.fileName
              ] })
            ] }),
            (z && !ae || je.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  z && !ae && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  je.map((I, J) => /* @__PURE__ */ e.jsx("div", { children: I }, J))
                ]
              }
            ),
            z && !Ie && /* @__PURE__ */ e.jsx(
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
            Q.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: z ? "导出参数无效，请检查项目和所选格式。" : Q.validationIssues.map((I, J) => /* @__PURE__ */ e.jsx("div", { children: I }, J))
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
                children: Q.content
              }
            ),
            G && A !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: A, max: 100 }),
              " ",
              A,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: ee, onClick: g, children: ee ? "正在取消…" : "取消导出" })
            ] }),
            G && L && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: L.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: `badge ${L.audioSilent || !L.hasAudio ? "" : "badge-ok"}`,
                  "data-testid": "export-audio-status-badge",
                  style: L.audioSilent || !L.hasAudio ? { background: "rgba(251, 191, 36, 0.16)", color: "var(--accent-amber, #fbbf24)" } : void 0,
                  children: L.audioSilent || !L.hasAudio ? "静音导出" : typeof L.audioMeanVolumeDb == "number" && Number.isFinite(L.audioMeanVolumeDb) ? `有声 · ${L.audioMeanVolumeDb.toFixed(1)} dB` : "有声"
                }
              ) }),
              L.audioWarning && /* @__PURE__ */ e.jsx("p", { style: { margin: "6px 0 0", fontSize: 12, color: "var(--accent-amber, #fbbf24)" }, children: L.audioWarning }),
              /* @__PURE__ */ e.jsx("p", { children: L.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (L.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                L.durationSeconds.toFixed(2),
                " 秒 · ",
                L.width,
                " × ",
                L.height
              ] }),
              k?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                k?.revealExportedFile?.(L.outputPath).catch((I) => {
                  K({ ok: !1, code: "REVEAL_FAILED", message: I instanceof Error ? I.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              L.audioSilent && /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "badge",
                  "data-testid": "export-audio-status-badge",
                  style: { background: "rgba(248, 113, 113, 0.16)", color: "var(--accent-danger, #f87171)", marginRight: 8 },
                  children: "导出拦截 · 音轨静音"
                }
              ),
              L.message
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: ie ? /* @__PURE__ */ e.jsx("span", { role: "status", children: ie }) : z ? ae ? "桌面端视频导出" : "离线导出方案" : `${Q.title} (${Q.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: G ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: ne || !Q.validationValid || A !== null,
                      onClick: () => void q(),
                      children: [
                        "导出 ",
                        S.toUpperCase()
                      ]
                    }
                  ) : j && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !Q.validationValid || R || de,
                      onClick: () => void Se(),
                      children: z ? "生成离线导出方案" : `生成 ${f.toUpperCase()} 导出方案`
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
const pt = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, _t = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Rt(a, i) {
  const t = i && Object.hasOwn(_t, i) ? _t[i] : void 0;
  return a === void 0 || a > 100 || !t ? "报价未知" : `$${a}/${t}`;
}
const Ga = [void 0, "video", "image", "audio", "3d"], st = { limit: 5, includePricing: !0 }, Za = Object.entries(Xt).map(([a, i]) => `$${i.toFixed(2)}/s ${a}`).join(" · ");
function Pt({ endpointId: a }) {
  const i = ht(a);
  return i ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Za }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      i !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Qt,
        "s 长镜头"
      ] }),
      (i === "reference-to-video" || i === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Ka(a, i) {
  const t = i.endpointId;
  if (a.enabledModelIds.includes(t))
    return {
      enabledModelIds: a.enabledModelIds.filter((c) => c !== t),
      customFalEndpoints: a.customFalEndpoints.filter((c) => c.modelId !== t)
    };
  const d = At.some((c) => c.modelId === t) || a.customFalEndpoints.some((c) => c.modelId === t), h = {
    modelId: t,
    displayName: i.displayName,
    modality: i.modality,
    category: i.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: i.category === "image-to-video",
    ...i.unitPriceUsd !== void 0 ? { unitPriceUsd: i.unitPriceUsd } : {},
    pricingUnit: i.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Jt(i.unitPriceUsd, i.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: i.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...a.enabledModelIds, t],
    customFalEndpoints: d ? a.customFalEndpoints : [...a.customFalEndpoints, h]
  };
}
function qa({ search: a, modelPool: i, updateModelPool: t }) {
  const [d, h] = n.useState(""), [c, l] = n.useState(st), [N, _] = n.useState(() => ({
    result: ot(st),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: j } = N, [k, f] = n.useState(!1);
  return n.useEffect(() => {
    let m = !0;
    const D = a ?? ot;
    return f(!0), Promise.resolve().then(() => D(c)).catch(() => ot(c)).then((T) => {
      m && (_((O) => {
        const P = !!c.cursor && O.result.source === T.source, x = new Set(P ? O.visitedCursors : []);
        c.cursor && x.add(c.cursor);
        const M = new Map(P ? O.result.models.map((y) => [y.endpointId, y]) : []);
        for (const y of T.models.slice(0, c.limit ?? 10)) M.set(y.endpointId, y);
        const C = T.hasMore && T.nextCursor && !x.has(T.nextCursor) ? T.nextCursor : null;
        return {
          result: { ...T, models: [...M.values()], nextCursor: C, hasMore: C !== null },
          visitedCursors: x
        };
      }), f(!1));
    }), () => {
      m = !1;
    };
  }, [c, a]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (m) => {
      m.preventDefault(), l({ ...st, q: d.trim(), modality: c.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Ga.map((m) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${c.modality === m ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": c.modality === m,
          onClick: () => l({ ...st, q: d.trim(), modality: m }),
          children: m ? pt[m] : "全部"
        },
        m ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: d,
          onChange: (m) => h(m.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: k ? "正在搜索…" : j.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      j.models.map((m) => {
        const D = i.enabledModelIds.includes(m.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${m.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: m.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: m.endpointId, children: m.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: pt[m.modality] }),
            m.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: m.licenseType }),
            !ht(m.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Rt(m.unitPriceUsd, m.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Pt, { endpointId: m.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(Ka(i, m)),
              children: D ? "移出" : "加入并启用"
            }
          )
        ] }) }, m.endpointId);
      }),
      !k && j.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    j.hasMore && j.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: k,
        onClick: () => l({ ...c, cursor: j.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function Wa(a) {
  return a.ready ? "已就绪" : a.skillInstalled ? "仅 Skill 已装" : a.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Ya({ probe: a, copyText: i }) {
  const [t, d] = n.useState(0), [h, c] = n.useState(), [l, N] = n.useState();
  n.useEffect(() => {
    if (!a) return;
    let j = !0;
    return c(void 0), Promise.resolve().then(() => a()).then(
      (k) => {
        j && c(k.engines);
      },
      () => {
        j && c(null);
      }
    ), () => {
      j = !1;
    };
  }, [a, t]), n.useEffect(() => {
    if (!l) return;
    const j = setTimeout(() => N(void 0), 2e3);
    return () => clearTimeout(j);
  }, [l]);
  const _ = async (j) => {
    let k = !1;
    try {
      i ? k = await i(j) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(j), k = !0);
    } catch {
    }
    N({ copied: k });
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section ovs-external-engines", "data-testid": "settings-section-external-engines", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
      /* @__PURE__ */ e.jsx("h4", { children: "4. 外部代码视频引擎（全局共享 Skill · 可选外挂）" }),
      a && /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "btn btn-secondary btn-compact",
          "data-testid": "external-engines-reprobe-btn",
          disabled: h === void 0,
          onClick: () => d((j) => j + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !a && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    a && h === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    ea.map((j) => {
      const k = a ? h?.find(({ engineId: f }) => f === j.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: j.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          a && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${k?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: k ? Wa(k) : h === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: j.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: j.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${j.engineId}`,
              "aria-label": `复制 ${j.displayName} 安装命令`,
              onClick: () => void _(j.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, j.engineId);
    }),
    !h?.some(({ ready: j }) => j) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ta }),
    l && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${l.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: l.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const Et = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], ut = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, mt = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", Xa = 6e4, Mt = /* @__PURE__ */ new Set([
  "fal",
  "runway",
  "flux",
  "kling"
]);
function Qa(a, i) {
  if (a === "veo")
    return {
      text: "暂不支持 API 查余额",
      tone: "muted",
      hintZh: i?.lastBalance?.hintZh
    };
  if (a === "comfyui")
    return {
      text: "本地免费 ($0.00)",
      tone: "ok",
      hintZh: i?.lastBalance?.hintZh
    };
  const t = i?.lastBalance;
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
function Ja(a) {
  switch (a) {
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
function _s({
  open: a,
  locale: i,
  modelPoolConfig: t = aa,
  budgetGuard: d = Tt,
  costLedger: h = [],
  cycleSpentUsd: c,
  currentRunSpentUsd: l = 0,
  initialVaultRecords: N,
  initialEncryptionAvailable: _ = !1,
  onClose: j,
  onUpdateModelPool: k,
  onUpdateBudgetGuard: f,
  onListVaultSecrets: m,
  onSearchFalModels: D,
  onProbeExternalCodeVideoEngines: T,
  onCopyText: O,
  onUpsertVaultSecret: P,
  onDeleteVaultSecret: x,
  onVerifyVaultSecret: M,
  onFetchVaultProviderBalance: C,
  onVaultRecordsChange: y,
  onOpenOrcaDiagnostics: U
}) {
  const [w, F] = n.useState("fal"), [V, A] = n.useState(N ?? []), [Z, ee] = n.useState(
    _
  ), [v, R] = n.useState(""), [W, ie] = n.useState(!1), [Y, L] = n.useState({}), [K, te] = n.useState(!1), [z, ae] = n.useState(null), G = n.useRef(/* @__PURE__ */ new Set()), se = n.useRef(V);
  se.current = V;
  const b = n.useRef({}), oe = n.useRef(
    /* @__PURE__ */ new Set()
  ), le = n.useRef(!0), ne = n.useRef(y);
  ne.current = y;
  const S = !!(m && P), B = S && Z;
  n.useEffect(() => (le.current = !0, () => {
    le.current = !1, oe.current.clear();
  }), []);
  const ge = (r) => {
    const $ = (b.current[r] ?? 0) + 1;
    return b.current[r] = $, $;
  }, he = (r, $) => {
    L((s) => {
      if (!!s[r] === $) return s;
      if (!$) {
        const p = { ...s };
        return delete p[r], p;
      }
      return { ...s, [r]: !0 };
    });
  }, [re, ye] = n.useState(!1), [we, X] = n.useState(""), [me, Ce] = n.useState(""), [ke, H] = n.useState(
    "video"
  ), [de, ue] = n.useState("0.28"), [Q, je] = n.useState(
    null
  ), [Ie, Se] = n.useState(
    d.runCostCapUsd.toFixed(2)
  ), [g, q] = n.useState(
    d.projectCostCapUsd.toFixed(2)
  ), [I, J] = n.useState(
    d.cycleCostCapUsd.toFixed(2)
  ), [pe, Ee] = n.useState(
    d.cyclePeriod
  ), [_e, Me] = n.useState(null), [ve, De] = n.useState(
    t.allowAllProviderModels === !1
  ), be = t.allowAllProviderModels !== !1;
  n.useEffect(() => {
    De(!be);
  }, [be]), n.useEffect(() => {
    Se(d.runCostCapUsd.toFixed(2)), q(d.projectCostCapUsd.toFixed(2)), J(d.cycleCostCapUsd.toFixed(2)), Ee(d.cyclePeriod);
  }, [
    d.runCostCapUsd,
    d.projectCostCapUsd,
    d.cycleCostCapUsd,
    d.cyclePeriod
  ]), n.useEffect(() => {
    if (!a) {
      te(!1), G.current.clear(), oe.current.clear();
      for (const $ of Et)
        ge($.id);
      L({});
      return;
    }
    if (!m) {
      te(!0);
      return;
    }
    let r = !0;
    return te(!1), m().then(($) => {
      r && (ee($.encryptionAvailable), A($.records), ne.current?.($.records));
    }).catch(() => {
    }).finally(() => {
      r && te(!0);
    }), () => {
      r = !1;
    };
  }, [a, m]);
  const Ne = (r, $) => {
    A((s) => {
      const p = s.find((u) => u.providerId === r), xe = $(p), o = xe ? [...s.filter((u) => u.providerId !== r), xe] : s.filter((u) => u.providerId !== r);
      return queueMicrotask(() => {
        ne.current?.(o);
      }), o;
    });
  }, Ve = V.find(
    (r) => r.providerId === w
  ), He = Ve?.verifyStatus ?? "", Ge = Ve?.lastVerifiedAtIso ?? "";
  n.useEffect(() => {
    if (!a || !K || !C || !Mt.has(w) || oe.current.has(w)) return;
    const r = se.current.find(
      (u) => u.providerId === w
    );
    if (!r || r.verifyStatus !== "ok") return;
    const $ = r.lastBalance?.checkedAtIso ? Date.parse(r.lastBalance.checkedAtIso) : Number.NaN;
    if (!!r.lastBalance && Number.isFinite($) && Date.now() - $ <= Xa) return;
    const p = `${w}:${r.lastVerifiedAtIso ?? ""}`;
    if (G.current.has(p)) return;
    G.current.add(p);
    const xe = w, o = ge(xe);
    he(xe, !0), Promise.resolve().then(() => C(xe)).then((u) => {
      if (!le.current || b.current[xe] !== o)
        return;
      const E = u.lastBalance ?? u.balance;
      Ne(xe, (ce) => u.record ? u.record : ce ? { ...ce, lastBalance: E } : null);
    }).catch(() => {
    }).finally(() => {
      le.current && b.current[xe] === o && he(xe, !1);
    });
  }, [
    a,
    K,
    w,
    He,
    Ge,
    C
  ]);
  const Te = n.useMemo(
    () => sa(
      t.customFalEndpoints,
      At
    ),
    [t.customFalEndpoints]
  ), Be = n.useMemo(
    () => na(h),
    [h]
  ), Ye = Math.max(c ?? 0, Be), Ue = n.useMemo(
    () => ia({
      budgetGuard: d,
      runSpentUsd: l,
      projectSpentUsd: Be,
      cycleSpentUsd: Ye
    }),
    [d, l, Be, Ye]
  );
  if (!a) return null;
  const Ae = V.find((r) => r.providerId === w) ?? null, Xe = async () => {
    if (!m) return;
    const r = await m();
    ee(r.encryptionAvailable), A(r.records), ne.current?.(r.records);
  }, Re = async (r = w) => {
    if (!C || oe.current.has(r)) return;
    oe.current.add(r);
    const $ = se.current.find(
      (p) => p.providerId === r
    );
    $ && G.current.add(
      `${r}:${$.lastVerifiedAtIso ?? ""}`
    );
    const s = ge(r);
    he(r, !0);
    try {
      const p = await C(r);
      if (!le.current || b.current[r] !== s)
        return;
      const xe = p.lastBalance ?? p.balance;
      Ne(r, (o) => p.record ? p.record : o ? { ...o, lastBalance: xe } : null);
    } catch {
    } finally {
      oe.current.delete(r), le.current && b.current[r] === s && he(r, !1);
    }
  }, Oe = async () => {
    if (!B || !P) return;
    const r = v.trim();
    if (!r) {
      ae("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    ie(!0), ae(null);
    try {
      const $ = await P({
        providerId: w,
        rawApiKey: r
      });
      R(""), ae($.messageZh), $.ok && $.record ? Ne($.record.providerId, () => $.record) : await Xe();
    } finally {
      ie(!1);
    }
  }, fe = async () => {
    if (!M) {
      ae("当前预览环境未连接连通性测试通道。");
      return;
    }
    ie(!0), ae(null);
    try {
      const r = await M(w);
      ae(r.messageZh);
      const $ = r.record?.lastBalance ?? r.lastBalance;
      if (r.record) {
        const s = $ ? { ...r.record, lastBalance: $ } : r.record;
        Ne(s.providerId, () => s);
      } else
        await Xe();
      r.ok && !$ && C && Mt.has(w) && await Re(w);
    } finally {
      ie(!1);
    }
  }, Qe = async () => {
    if (x) {
      ie(!0), ae(null);
      try {
        await x(w), Ne(w, () => null), R(""), ae(`已清除 ${w} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        ie(!1);
      }
    }
  }, ze = (r) => {
    const s = t.enabledModelIds.includes(r) ? t.enabledModelIds.filter((p) => p !== r) : [...t.enabledModelIds, r];
    k({ enabledModelIds: s });
  }, Ze = () => {
    je(null);
    const r = we.trim().toLowerCase();
    if (!oa(r)) {
      je(
        `端点 ID 格式需为 ${mt}。`
      );
      return;
    }
    const $ = Number(de);
    if (!Number.isFinite($) || $ < 0 || $ > 100) {
      je("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const s = la.parse({
      modelId: r,
      displayName: me.trim() || `自定义 · ${r}`,
      modality: ke,
      isCustomEndpoint: !0,
      supportsImageToVideo: ke === "video",
      estimatedUnitCostUsd: $,
      typicalLatencySec: ke === "video" ? 30 : 6,
      strengthTags: ke === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), p = [
      ...t.customFalEndpoints.filter(
        (o) => o.modelId !== s.modelId
      ),
      s
    ], xe = t.enabledModelIds.includes(s.modelId) ? t.enabledModelIds : [...t.enabledModelIds, s.modelId];
    k({
      customFalEndpoints: p,
      enabledModelIds: xe
    }), X(""), Ce(""), ye(!1);
  }, Ke = (r) => {
    k(r === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : r === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Pe = () => {
    const r = Number(Ie), $ = Number(g), s = Number(I), p = ra.safeParse({
      ...d,
      runCostCapUsd: r,
      projectCostCapUsd: $,
      cycleCostCapUsd: s,
      cyclePeriod: pe,
      autoFallbackToAskOnCap: !0
    });
    if (!p.success) {
      Me({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    f(p.data), Me({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${p.data.runCostCapUsd.toFixed(2)} / 工程 $${p.data.projectCostCapUsd.toFixed(2)} / ${ut[p.data.cyclePeriod]} $${p.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, qe = t.defaultDispatchMode === "single" ? "single" : t.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Fe = [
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
      labelZh: `周期累计额度（${ut[Ue.cyclePeriod]}）`,
      usage: Ue.cycle
    }
  ];
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": i === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings",
      "data-testid": "model-gateway-settings-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: i === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings" }),
            /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "按镜头语义 $0.00 本地动效优先 · 三档消费额度实时熔断" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-model-settings-btn",
              "aria-label": "关闭模型与密钥设置",
              onClick: j,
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
                      className: `ovs-vault-hw-badge ${B ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: S ? Z ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                S && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Et.map((r) => {
                    const $ = V.find((s) => s.providerId === r.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": w === r.id,
                        "data-testid": `vault-provider-tab-${r.id}`,
                        className: `ovs-provider-tab ${w === r.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          F(r.id), R(""), ae(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: r.labelZh }),
                          $ && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      r.id
                    );
                  }) }),
                  (() => {
                    const r = Qa(
                      w,
                      Ae
                    ), $ = !!Y[w], s = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${r.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: r.hintZh,
                          children: $ ? "查询余额中…" : r.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !C || W || $,
                          onClick: () => void Re(),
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
                                const p = Ja(
                                  Ae.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${p.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: p.text
                                  }
                                );
                              })(),
                              s
                            ] })
                          ]
                        }
                      ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-row ovs-vault-empty-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "ovs-vault-empty-hint", children: [
                          "当前未配置 ",
                          w,
                          " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                        ] }),
                        s
                      ] }),
                      Ae?.lastBalance?.status === "permission_required" && r.hintZh && /* @__PURE__ */ e.jsx(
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
                        placeholder: w === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${w} API Key（硬件加密，永不写入工程文件）`,
                        value: v,
                        disabled: !B || W,
                        onChange: (r) => R(r.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !B || W,
                        onClick: () => void Oe(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !M || W,
                        onClick: () => void fe(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !x || W || !Ae,
                        onClick: () => void Qe(),
                        children: "清除"
                      }
                    )
                  ] }),
                  z && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: z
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
                          "aria-pressed": be,
                          className: `ovs-mode-pill ${be ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => k({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !be,
                          className: `ovs-mode-pill ${be ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => k({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                be && /* @__PURE__ */ e.jsx(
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
                        onChange: (r) => k({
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
                          className: `ovs-mode-pill ${qe === r.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ke(r.id),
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
                    open: ve,
                    onToggle: (r) => De(r.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        Te.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Te.map((r) => {
                        const $ = ht(r.modelId), s = t.enabledModelIds.includes(
                          r.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${s ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${r.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: s,
                                  onChange: () => ze(r.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: r.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    pt[r.modality],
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
                                  !$ && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Rt(
                                      r.unitPriceUsd ?? r.estimatedUnitCostUsd ?? void 0,
                                      r.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    r.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Pt, { endpointId: r.modelId })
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
                      "aria-label": `添加自定义模型：${mt}`,
                      onClick: () => {
                        ye((r) => !r), je(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: be ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
                ] }),
                re && /* @__PURE__ */ e.jsxs(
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
                          placeholder: mt,
                          value: we,
                          onChange: (r) => X(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: me,
                          onChange: (r) => Ce(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: ke,
                          onChange: (r) => H(r.target.value),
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
                          onChange: (r) => ue(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Ze,
                          children: "确认添加"
                        }
                      ),
                      Q && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: Q })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            qa,
            {
              search: D,
              modelPool: t,
              updateModelPool: k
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
                          className: `ovs-mode-pill ${pe === r ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ee(r),
                          children: ut[r]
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
                        value: Ie,
                        onChange: (r) => Se(r.target.value)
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
                        value: g,
                        onChange: (r) => q(r.target.value)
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
                        value: I,
                        onChange: (r) => J(r.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Pe,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                _e && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: _e.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: _e.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Fe.map(({ key: r, labelZh: $, usage: s }) => {
                  const p = Math.min(100, Math.round(s.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${r}`,
                      "data-tone": s.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: $ }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            s.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            s.capUsd.toFixed(2),
                            " · 剩余 $",
                            s.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${s.tone}`,
                            style: { width: `${p}%` }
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
          /* @__PURE__ */ e.jsx(Ya, { probe: T, copyText: O }),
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
function Es({
  open: a,
  locale: i,
  discoveredBots: t,
  defaultResponderBotId: d,
  probeDurationMs: h,
  refreshing: c = !1,
  statusMessage: l = null,
  statusTone: N = "info",
  handoffPromptText: _ = null,
  autoExpandPrompt: j = !1,
  onClose: k,
  onRefresh: f,
  onAuthorizeBot: m,
  onSetDefaultLead: D,
  onProposeNewBot: T,
  onCopyPrompt: O,
  onOpenRoleSoulEditor: P
}) {
  const [x, M] = n.useState(!1), [C, y] = n.useState(!1), [U, w] = n.useState(j), [F, V] = n.useState(j);
  j && !F ? (V(!0), w(!0)) : !j && F && V(!1);
  const [A, Z] = n.useState("idle"), [ee, v] = n.useState("VideoDirectorBot"), [R, W] = n.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (n.useEffect(() => {
    Z("idle");
  }, [_]), !a) return null;
  const ie = Array.isArray(t) ? t : [], Y = ie.filter((b) => b.origin === "orca_real_bot"), L = Y.filter(
    (b) => b.linkState === "linked_ready" || b.linkState === "needs_mcp_setup"
  ), K = Y.filter(
    (b) => b.linkState === "capable_unbound"
  ), te = Y.filter(
    (b) => b.linkState === "unrelated_hidden"
  ), z = ie.filter(
    (b) => b.origin === "builtin_local_perspective"
  ), ae = (b) => {
    b.preventDefault();
    const oe = ee.trim(), le = R.trim();
    !oe || !le || (Z("idle"), T(oe, le));
  }, G = async () => {
    if (!_ || !O) return;
    let b = !1;
    try {
      b = !!await O(_);
    } catch {
      b = !1;
    }
    b ? Z("copied") : (Z("failed"), w(!0));
  }, se = (b) => {
    const oe = b.hostLabel ?? (b.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${b.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${b.botId}`,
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
      "aria-label": i === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: i === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "自动发现本机及已配对主机上的视频协作 Bot，其他项目 Bot 默认折叠隔离" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-drawer-head-actions", children: [
            h !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(h),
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
                disabled: c,
                onClick: f,
                children: c ? "刷新中…" : "刷新发现"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "data-testid": "close-manage-bots-drawer-btn",
                "aria-label": "关闭",
                onClick: k,
                children: "×"
              }
            )
          ] })
        ] }),
        l && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${N}`,
            role: N === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": N,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: l }),
              _ && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": U,
                    onClick: () => w((b) => !b),
                    children: U ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                U && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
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
                      className: A === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": A,
                      onClick: () => {
                        G();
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: L.length })
                ] }),
                L.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: z.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: L.map((b) => {
                  const oe = b.botId === d, le = b.linkState === "linked_ready" && !b.paused;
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
                              className: `aio-status-dot ${le ? "dot-ok" : b.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: b.displayName }),
                              se(b),
                              oe && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              b.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              b.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: b.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          b.linkState === "linked_ready" && !oe && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${b.botId}`,
                              onClick: () => D(b.botId),
                              children: "设为默认"
                            }
                          ),
                          b.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${b.botId}`,
                              onClick: () => m(b.botId, "bind", !0),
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
                              onClick: () => m(b.botId, "unbind"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: K.length })
                ] }),
                K.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: K.map((b) => /* @__PURE__ */ e.jsxs(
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
                            se(b),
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
                          onClick: () => m(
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
                    "aria-expanded": x,
                    onClick: () => M((b) => !b),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        te.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: x ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                x && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: te.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : te.map((b) => /* @__PURE__ */ e.jsxs(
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
                                se(b),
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
                              onClick: () => m(b.botId, "bind", !0),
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
                    value: ee,
                    onChange: (b) => v(b.target.value)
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
                    onChange: (b) => W(b.target.value)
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
const es = Object.freeze([]), Ot = Object.freeze({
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
function ts(a) {
  return a.hasVideoStudioMcp || a.installedOvsSkills.length > 0 || !!a.soulCapabilityTag || a.linkState === "linked_ready" || a.linkState === "capable_unbound" || a.linkState === "needs_mcp_setup";
}
function as(a) {
  return {
    botId: a.botId,
    displayName: a.displayName,
    agent: a.agent,
    specialtySummary: a.specialtySummary,
    hasVideoStudioMcp: a.signals.hasVideoStudioMcp,
    installedOvsSkills: [...a.signals.installedOvsSkills],
    soulCapabilityTag: a.signals.soulCapabilityTag,
    paused: a.paused,
    linkState: a.linkState,
    ...a.hostLabel !== void 0 ? { hostLabel: a.hostLabel } : {},
    ...a.isRemoteHost !== void 0 ? { isRemoteHost: a.isRemoteHost } : {},
    ...a.server !== void 0 ? { server: a.server } : {},
    ...a.chatsCount !== void 0 ? { chatsCount: a.chatsCount } : {},
    ...a.hasHomeChat !== void 0 ? { hasHomeChat: a.hasHomeChat } : {}
  };
}
function Le(a, i, t) {
  if (i.length === 0) return "";
  if (t && i.includes(t))
    return t;
  const d = new Set(i), h = a.filter((c) => d.has(c.botId));
  return h.find((c) => c.hasVideoStudioMcp)?.botId ?? h[0]?.botId ?? i[0] ?? "";
}
function nt(a) {
  return a.filter((i) => !i.isRemoteHost && ts(i)).map((i) => i.botId);
}
function Ms({
  open: a,
  initialTab: i = "import-group",
  locale: t,
  provisioningMode: d,
  existingGroups: h,
  discoveredBots: c = es,
  loadingGroups: l = !1,
  busy: N = !1,
  provisioningResult: _ = null,
  statusMessage: j = null,
  statusTone: k = "info",
  errorMessage: f = null,
  autoExpandPrompt: m = !1,
  onClose: D,
  onRefreshGroups: T,
  onImportGroup: O,
  onProvisionTemplate: P,
  onRefreshTemplateStatus: x,
  onCopyGuidedSetup: M
}) {
  const C = n.useMemo(
    () => h.filter((o) => o.groupKind !== "custom_bots"),
    [h]
  ), y = n.useMemo(() => {
    const o = /* @__PURE__ */ new Map();
    for (const u of c)
      u.origin === "orca_real_bot" && !o.has(u.botId) && o.set(u.botId, as(u));
    for (const u of h)
      for (const E of u.members)
        o.has(E.botId) || o.set(E.botId, E);
    return Array.from(o.values());
  }, [c, h]), U = C.length > 0, w = C.find((o) => o.isVideoStudioCapable !== !1) ?? C[0] ?? null, [F, V] = n.useState(i), [A, Z] = n.useState(
    () => U ? "orca-group" : "custom-bots"
  ), [ee, v] = n.useState(!1), [R, W] = n.useState("all"), [ie, Y] = n.useState(
    () => w?.groupId ?? ""
  ), [L, K] = n.useState(
    () => U && w ? w.members.map((o) => o.botId) : nt(y)
  ), [te, z] = n.useState(() => {
    const o = U && w ? w.members.map((E) => E.botId) : nt(y), u = U && w ? w.members : y;
    return Le(u, o, "");
  }), [ae, G] = n.useState(!1), [se, b] = n.useState(""), [oe, le] = n.useState("ai-ad-4bot-crew"), ne = n.useMemo(
    () => et.find(
      (o) => o.templateId === oe
    ) ?? et[0],
    [oe]
  ), [S, B] = n.useState(
    ne.defaultGroupName
  ), [ge, he] = n.useState(""), [re, ye] = n.useState(
    () => ne.members.map((o) => o.roleKey)
  ), [we, X] = n.useState(
    () => Object.fromEntries(
      ne.members.map((o) => [o.roleKey, o.defaultName])
    )
  ), [me, Ce] = n.useState(
    () => ne.members.find((o) => o.isDefaultLead)?.roleKey ?? ne.members[0].roleKey
  ), [ke, H] = n.useState(!1), [de, ue] = n.useState(m), [Q, je] = n.useState(m);
  m && !Q ? (je(!0), ue(!0)) : !m && Q && je(!1);
  const [Ie, Se] = n.useState(
    "idle"
  );
  n.useEffect(() => {
    a && (V(i), v(!1));
  }, [a, i]);
  const g = n.useMemo(() => {
    const o = C.map((E) => `${E.groupId}:${E.members.map((ce) => ce.botId).join(",")}`).join("|"), u = y.map((E) => E.botId).join(",");
    return `${o}::${u}`;
  }, [C, y]);
  n.useEffect(() => {
    if (!ee) {
      const o = C.length > 0 ? "orca-group" : "custom-bots";
      if (Z(o), o === "orca-group") {
        const u = C.find((E) => E.groupId === ie) ?? C.find((E) => E.isVideoStudioCapable !== !1) ?? C[0];
        if (u) {
          Y(u.groupId);
          const E = u.members.map((ce) => ce.botId);
          K(E), z(
            (ce) => Le(u.members, E, ce)
          );
        }
      } else {
        const u = nt(y);
        K(u), z(
          (E) => Le(y, u, E)
        );
      }
    }
  }, [g, ee]);
  const q = (o) => {
    const u = et.find(
      (E) => E.templateId === o
    );
    u && (le(u.templateId), B(u.defaultGroupName), ye(u.members.map((E) => E.roleKey)), X(
      Object.fromEntries(u.members.map((E) => [E.roleKey, E.defaultName]))
    ), Ce(
      u.members.find((E) => E.isDefaultLead)?.roleKey ?? u.members[0].roleKey
    ), Se("idle"));
  }, I = (o) => {
    ye((u) => {
      if (u.includes(o)) {
        if (u.length <= 1) return u;
        const E = u.filter((ce) => ce !== o);
        return me === o && E[0] && Ce(E[0]), E;
      }
      return [...u, o];
    });
  };
  if (!a) return null;
  const J = C.filter(
    (o) => o.isVideoStudioCapable !== !1
  ), pe = C.filter(
    (o) => o.isVideoStudioCapable === !1
  ), Ee = se.trim().toLowerCase(), _e = Ee ? pe.map((o) => ({
    ...o,
    members: o.members.filter(
      (u) => u.displayName.toLowerCase().includes(Ee) || u.specialtySummary.toLowerCase().includes(Ee)
    )
  })).filter(
    (o) => o.name.toLowerCase().includes(Ee) || o.members.length > 0
  ) : pe, Me = J.length > 0 ? ae ? [...J, ..._e] : J : ae ? _e : [], ve = Me.find((o) => o.groupId === ie) ?? Me[0] ?? null, De = (o) => {
    if (v(!0), Z(o), o === "custom-bots") {
      const u = nt(y);
      K(u), z(Le(y, u, ""));
    } else if (ve) {
      const u = ve.members.map((E) => E.botId);
      K(u), z(Le(ve.members, u, ""));
    }
  }, be = (o) => {
    Y(o.groupId);
    const u = o.members.map((E) => E.botId);
    K(u), z(Le(o.members, u, ""));
  }, Ne = A === "orca-group" ? ve?.members ?? [] : y, Ve = A === "custom-bots" && R === "local" ? y.filter((o) => !o.isRemoteHost) : Ne, He = new Set(L), Ge = Ne.filter(
    (o) => He.has(o.botId)
  ), Te = Ge.length, Be = Ne.length, Ye = Ne.some((o) => !o.isRemoteHost), Ue = Ne.some((o) => o.isRemoteHost === !0), Ae = Ye && Ue, Xe = (o) => {
    K((u) => {
      const E = u.includes(o), ce = E ? u.filter((Je) => Je !== o) : [...u, o];
      return E && te === o ? z(Le(Ne, ce, "")) : !E && !te && z(o), ce;
    });
  }, Re = (o) => {
    K((u) => u.includes(o) ? u : [...u, o]), z(o);
  }, Oe = () => {
    const o = Ve.map((u) => u.botId);
    K((u) => {
      const E = Array.from(/* @__PURE__ */ new Set([...u, ...o]));
      return z(
        (ce) => Le(Ne, E, ce)
      ), E;
    });
  }, fe = () => {
    K([]), z("");
  }, Qe = () => {
    const o = Ne.filter((u) => !u.isRemoteHost).map((u) => u.botId);
    K(o), z(
      (u) => Le(Ne, o, u)
    );
  }, ze = () => {
    if (Te === 0) return;
    const o = Ge.map((E) => E.botId), u = te && o.includes(te) ? te : o[0] ?? null;
    if (A === "orca-group" && ve) {
      O({
        groupId: ve.groupId,
        groupName: ve.name,
        memberBotIds: o,
        defaultResponderBotId: u
      });
      return;
    }
    O({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: o,
      defaultResponderBotId: u
    });
  }, Ze = () => {
    const o = {};
    for (const E of re) {
      const ce = (we[E] ?? "").trim();
      ce && (o[E] = ce);
    }
    const u = ge.trim();
    Se("idle"), P({
      templateId: ne.templateId,
      groupName: S.trim() || ne.defaultGroupName,
      selectedRoleKeys: [...re],
      memberNameOverrides: o,
      defaultLeadRoleKey: me,
      ...u ? { worktreeSelector: u } : {}
    });
  }, Ke = () => {
    const o = ne.members.filter((u) => re.includes(u.roleKey)).map((u) => ({
      roleKey: u.roleKey,
      requestedName: (we[u.roleKey] ?? u.defaultName).trim(),
      isDefaultLead: u.roleKey === me
    }));
    x({
      templateId: ne.templateId,
      groupName: S.trim() || ne.defaultGroupName,
      memberRequests: o
    });
  }, Pe = _?.botPromptText ?? _?.guidedGroupSetupPayload?.starterPromptZh ?? null, qe = async () => {
    if (!Pe || !M) return;
    let o = !1;
    try {
      o = !!await M(Pe);
    } catch {
      o = !1;
    }
    o ? Se("copied") : (Se("failed"), ue(!0));
  }, Fe = _?.memberStatuses ?? [], r = Fe.filter(
    (o) => o.state === "ready_linked" || o.state === "created_missing_mcp"
  ).length, $ = Fe.length, s = C.length === 0 && y.length === 0, p = N ? "正在接入本工程…" : A === "orca-group" && ve ? `导入「${ve.name}」（${Te} 位成员）` : `接入已选 ${Te} 位 Bot`, xe = (o) => /* @__PURE__ */ e.jsxs(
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
                onClick: Oe,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: fe,
                children: "清空"
              }
            ),
            Ae && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: Qe,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Te,
            " / ",
            Be,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ve.map((u) => {
          const E = He.has(u.botId), ce = E && u.botId === te, Je = u.hostLabel ?? (u.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${E ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${u.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${u.botId}`,
                      "aria-label": `选择 ${u.displayName}`,
                      checked: E,
                      onChange: () => Xe(u.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${u.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: u.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${u.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${u.botId}`,
                          children: Je
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${u.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: u.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: u.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ce ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${u.botId}`,
                    "aria-pressed": ce,
                    onClick: () => Re(u.botId),
                    children: ce ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            u.botId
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
      "data-provisioning-mode": d,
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
              "aria-selected": F === "import-group",
              className: `ovs-wizard-tab-btn ${F === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": F === "create-template",
              className: `ovs-wizard-tab-btn ${F === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => V("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        j && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${k}`,
            role: k === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": k,
            children: j
          }
        ),
        f && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: f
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
                          className: `ovs-import-mode-btn ${A === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": A === "orca-group",
                          onClick: () => De("orca-group"),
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
                          onClick: () => De("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  A === "orca-group" && pe.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    ae && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: se,
                        onChange: (o) => b(o.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": ae,
                        onClick: () => G((o) => !o),
                        children: ae ? "收起其他项目群组" : `展开其他项目群组 (${pe.length})`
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
                            className: `ovs-import-mode-btn ${R === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": R === "local",
                            onClick: () => W("local"),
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
                            onClick: () => W("all"),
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
                      onClick: T,
                      children: l ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              s ? /* @__PURE__ */ e.jsxs(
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
                      y.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => De("custom-bots"),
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
                      const u = ve?.groupId === o.groupId, E = o.hostLabel ?? (o.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${u ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${o.groupId}`,
                          "aria-pressed": u,
                          onClick: () => be(o),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: o.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${o.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${o.groupId}`,
                                    children: E
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  o.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: o.members.map((ce) => ce.displayName).join(" · ") })
                          ]
                        },
                        o.groupId
                      );
                    })
                  }
                ),
                ve && xe(`成员勾选：${ve.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: N || !ve || Te === 0,
                    onClick: ze,
                    children: p
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                xe("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: N || Te === 0,
                    onClick: ze,
                    children: p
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
                  children: et.map((o) => {
                    const u = o.templateId === ne.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${u ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${o.templateId}`,
                        "aria-pressed": u,
                        onClick: () => q(o.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: o.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              o.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: o.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: o.members.map((E) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: E.isDefaultLead ? `★ ${E.defaultName}` : E.defaultName }, E.roleKey)) })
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
                  "aria-expanded": ke,
                  onClick: () => H((o) => !o),
                  children: ke ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              ke && /* @__PURE__ */ e.jsxs(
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
                            value: S,
                            onChange: (o) => B(o.target.value),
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
                            value: ge,
                            onChange: (o) => he(o.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ne.members.map((o) => {
                      const u = re.includes(o.roleKey), E = o.roleKey === me;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${u ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${o.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${o.roleKey}`,
                                checked: u,
                                onChange: () => I(o.roleKey)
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
                                    disabled: !u,
                                    value: we[o.roleKey] ?? o.defaultName,
                                    onChange: (ce) => X((Je) => ({
                                      ...Je,
                                      [o.roleKey]: ce.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !u,
                                    className: `ovs-crown-btn ${E ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${o.roleKey}`,
                                    onClick: () => Ce(o.roleKey),
                                    children: E ? "★ 默认" : "☆"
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
                    disabled: N || re.length === 0,
                    onClick: Ze,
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
                    onClick: Ke,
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
                            r,
                            " / ",
                            $
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Fe.map((o) => {
                      const u = Ot[o.state] ?? Ot.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${o.roleKey}`,
                          "data-approval-state": o.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: o.isDefaultLead ? `★ ${o.displayName}` : o.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${u.cls}`, children: u.label })
                          ]
                        },
                        o.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Pe && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": de,
                    onClick: () => ue((o) => !o),
                    children: de ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                de && /* @__PURE__ */ e.jsxs(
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
                          children: Pe
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: Ie === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": Ie,
                          onClick: () => {
                            qe();
                          },
                          children: Ie === "copied" ? "已重新复制 ✓" : Ie === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Os({
  open: a,
  locale: i,
  initialTab: t = "soul",
  bots: d,
  activeBotId: h = null,
  environmentId: c = "local",
  initialSoulState: l = null,
  onClose: N,
  onReadLocalBotSoul: _,
  onSaveLocalBotSoul: j,
  onMutateBotTools: k,
  onCreateClientHostedTeam: f
}) {
  const [m, D] = n.useState(t), [T, O] = n.useState(
    h ?? d[0]?.botId ?? ""
  ), [P, x] = n.useState(
    l
  ), [M, C] = n.useState(
    l?.editableBody ?? ""
  ), [y, U] = n.useState(
    l?.installedSkills ?? []
  ), [w, F] = n.useState(
    l?.hasVideoStudioMcp ?? !1
  ), [V, A] = n.useState(!1), [Z, ee] = n.useState(null), [v, R] = n.useState(null), [W, ie] = n.useState("OVS 创作团队"), [Y, L] = n.useState("ovs-creative-team"), [K, te] = n.useState("video-director"), [z, ae] = n.useState("分镜导演"), [G, se] = n.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (n.useEffect(() => {
    D(t);
  }, [t]), n.useEffect(() => {
    h && O(h);
  }, [h]), n.useEffect(() => {
    if (!(!a || m !== "soul" || !T || !_)) {
      if (l && l.botId === T) {
        x(l), C(l.editableBody), U(l.installedSkills), F(l.hasVideoStudioMcp);
        return;
      }
      A(!0), R(null), _({ botId: T, environmentId: c }).then((S) => {
        x(S), C(S.editableBody), U(S.installedSkills), F(S.hasVideoStudioMcp), !S.ok && S.error && R(S.error);
      }).catch((S) => {
        R(S instanceof Error ? S.message : String(S));
      }).finally(() => A(!1));
    }
  }, [a, m, T, c, _, l]), !a) return null;
  const b = tt(M), oe = async (S) => {
    if (S.preventDefault(), R(null), ee(null), b) {
      R(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (at(M) || jt(M)) {
      R(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!P || !j)) {
      A(!0);
      try {
        const B = await j({
          botId: P.botId,
          editableBody: M,
          expectedRedLinesSha256: P.redLinesSha256,
          enabledSkills: y
        });
        B.ok ? ee(B.messageZh) : R(B.messageZh);
      } catch (B) {
        R(B instanceof Error ? B.message : String(B));
      } finally {
        A(!1);
      }
    }
  }, le = async () => {
    if (!(!T || !k)) {
      A(!0), R(null), ee(null);
      try {
        const B = await k({
          environmentId: c,
          botId: T,
          action: w ? "rm" : "add",
          toolName: "video-studio"
        });
        B.ok ? (F(B.hasVideoStudioMcp), ee(B.messageZh)) : R(B.messageZh);
      } catch (S) {
        R(S instanceof Error ? S.message : String(S));
      } finally {
        A(!1);
      }
    }
  }, ne = async (S) => {
    if (S.preventDefault(), R(null), ee(null), tt(W) || tt(z) || tt(G)) {
      R("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (at(W) || at(z) || at(G) || jt(G)) {
      R("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (f) {
      A(!0);
      try {
        const B = await f({
          teamId: Y.trim(),
          teamName: W.trim(),
          environmentId: c,
          roles: [
            {
              roleSlug: K.trim(),
              displayName: z.trim(),
              purpose: G.trim(),
              skills: gt.map((ge) => ge.skillId)
            }
          ]
        });
        B.ok ? ee(B.messageZh) : R(B.error ?? B.messageZh);
      } catch (B) {
        R(B instanceof Error ? B.message : String(B));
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
      "aria-label": i === "zh-CN" ? "成员角色 SOUL 与技能管理" : "Role SOUL & Team Hosting",
      "data-testid": "team-role-soul-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: i === "zh-CN" ? "成员角色 SOUL、技能与托管团队" : "Role SOUL, Skills & Team Hosting" }),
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
              "aria-selected": m === "soul",
              className: `ovs-import-mode-btn ${m === "soul" ? "ovs-import-mode-active" : ""}`,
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
              "aria-selected": m === "create_team",
              className: `ovs-import-mode-btn ${m === "create_team" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-create-team",
              onClick: () => D("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        Z && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: Z }),
        v && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: v }),
        m === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (S) => void oe(S), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: T,
                onChange: (S) => O(S.target.value),
                children: d.map((S) => /* @__PURE__ */ e.jsxs("option", { value: S.botId, children: [
                  S.displayName,
                  " (",
                  S.botId,
                  ")"
                ] }, S.botId))
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-mcp-row", children: [
            /* @__PURE__ */ e.jsxs("span", { children: [
              "视频工具（video-studio MCP）：",
              w ? "已挂载" : "未挂载"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "soul-toggle-mcp-btn",
                disabled: V || !k,
                onClick: () => void le(),
                children: w ? "移除 video-studio 工具" : "一键挂载 video-studio 工具"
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
                onChange: (S) => C(S.target.value)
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
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: gt.map((S) => {
              const B = y.includes(S.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: B,
                    onChange: (ge) => {
                      U(
                        (he) => ge.target.checked ? [.../* @__PURE__ */ new Set([...he, S.skillId])] : he.filter((re) => re !== S.skillId)
                      );
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: S.name })
              ] }, S.skillId);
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
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (S) => void ne(S), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: W,
                onChange: (S) => ie(S.target.value)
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
                value: Y,
                onChange: (S) => L(S.target.value)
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
                value: K,
                onChange: (S) => te(S.target.value)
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
                onChange: (S) => ae(S.target.value)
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
                onChange: (S) => se(S.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: V || !f,
              children: V ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function ss(a) {
  return da[a === "director-bot" || a === "visual-grade-bot" || a === "audio-beat-bot" || a === "edit-export-bot" ? a : "director-bot"];
}
function Ts({
  open: a,
  locale: i,
  pendingPatches: t,
  pendingNeedsMeCards: d,
  activeExecutionPlan: h,
  conflictSessions: c,
  autoApprovePolicy: l,
  conflictAuditLog: N,
  rolledBackAuditIds: _,
  activeComparePatchId: j,
  activeCompareCandidateId: k,
  pendingNeedsMeDecisionIds: f,
  onClose: m,
  onAcceptPatch: D,
  onRejectPatch: T,
  onToggleComparePatch: O,
  onSelectNeedsMeOption: P,
  onFreeformNeedsMeReply: x,
  onToggleSplitCompareCandidate: M,
  onToggleAutoApprovePolicy: C,
  onRollbackConflictAudit: y
}) {
  if (!a) return null;
  const U = new Set(_), w = [...N].reverse().find((F) => !U.has(F.auditId));
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover ovs-plugin-proposals-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "待采纳提案与待确认事项" : "Proposals & Needs Me",
      "data-testid": "plugin-proposals-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: i === "zh-CN" ? "待采纳提案 / Needs Me" : "Proposals / Needs Me" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: "来自 Orca 协作群聊的提案与待决策项，可一键分屏对比、采纳或回滚" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              "data-testid": "close-plugin-proposals-btn",
              onClick: m,
              children: "×"
            }
          )
        ] }),
        d.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: d.map((F) => {
              const V = F.conflictId ? c.find((A) => A.conflictId === F.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                va,
                {
                  locale: i,
                  card: F,
                  activePlan: h,
                  conflictSession: V,
                  autoApprovePolicy: l,
                  conflictAuditLog: N,
                  rolledBackAuditIds: _,
                  activeCompareCandidateId: k,
                  actionPending: !!f?.has(F.decisionId),
                  onSelectOption: P,
                  onFreeformReply: x,
                  onToggleSplitComparePatch: M,
                  onToggleAutoApprovePolicy: C,
                  onRollbackConflictAudit: y
                },
                F.decisionId
              );
            })
          }
        ),
        w && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                w.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => y(w.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        t.length === 0 && d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: t.map((F) => {
          const V = ss(F.authorBotId), A = j === F.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${F.patchId}`,
              style: { borderLeftColor: V.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${V.colorHex}26`,
                        color: V.colorHex,
                        borderColor: `${V.colorHex}66`
                      },
                      children: V.displayNameZh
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
                      className: `btn btn-secondary btn-compact ${A ? "aio-btn-active" : ""}`,
                      onClick: () => O(F.patchId),
                      children: A ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => T(F.patchId),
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
  vs as A,
  gs as C,
  hs as D,
  Is as E,
  Ss as G,
  ps as I,
  ys as M,
  ks as O,
  Ts as P,
  ws as S,
  Os as T,
  St as W,
  Ns as a,
  fs as b,
  js as c,
  bs as d,
  us as e,
  ms as f,
  xs as g,
  Cs as h,
  _s as i,
  Es as j,
  Ms as k,
  Ba as l,
  cs as m,
  ds as s
};
