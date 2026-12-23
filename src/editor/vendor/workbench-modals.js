/* Bundled offline from IcestoneTech/video-studio-core@45ac8712bf31d6fe3e3f92213d36ce46f5129443 (@ovs/workbench-ui) */
import { aj as Pt, ak as Lt, al as Ft, am as zt, an as Bt, ao as Ut, a1 as ht, ap as it, ab as Tt, MATH_EXPLAINER_TEMPLATES as bt, aq as Vt, x as Ht, getMathExplainerTemplate as xt, ar as Gt, as as Zt, getProjectTimelines as Kt, getActiveTimelineId as qt, y as Wt, at as Yt, au as pt, av as Xt, aw as ot, ax as Ot, ay as Qt, az as Jt, aA as ea, ah as ta, ai as aa, a7 as sa, aB as na, aC as ia, aD as oa, aE as la, aF as et, containsPlaintextApiCredential as tt, DEFAULT_BUILTIN_OVS_SKILLS as vt, hasRedLinesHeading as at, hasUnclosedCodeFence as gt, _ as ra } from "./core-schema.js";
import { g as da, G as jt, u as ca, c as ua, f as ma, b as pa, a as ha, S as ba, N as xa } from "./workbench-components.js";
import { r as n, j as e } from "./react-vendor.js";
import { o as At, s as Oe, a as Nt, d as va, n as ga } from "./zod-vendor.js";
import { o as lt, M as ft, P as yt, j as Ct, l as ja, n as Na } from "./ovs-engines.js";
const kt = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], fa = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, ya = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function Ca(a) {
  return Lt(a) || fa.test(a);
}
const ka = At({
  timecode: Oe().trim().min(1).max(40).optional(),
  label: Oe().trim().min(1).max(240)
}).strict(), Sa = At({
  title: Oe().trim().min(1).max(160),
  lutLabel: Oe().trim().min(1).max(120).optional(),
  lutId: Oe().trim().min(1).max(80).optional(),
  bpm: ga().finite().positive().max(300).optional(),
  pacing: Oe().trim().min(1).max(120).optional(),
  budgetLabel: Oe().trim().min(1).max(80).optional(),
  hook0to3s: Oe().trim().min(1).max(400),
  midBeats: Nt(va([Oe().trim().min(1).max(240), ka])).max(12).optional(),
  ctaEndcard: Oe().trim().min(1).max(240).optional(),
  activeSimPreferences: Nt(Oe().trim().min(1).max(160)).max(5).optional(),
  scopeTag: Oe().trim().min(1).max(80).optional()
}).strict();
function wa(a) {
  let i;
  try {
    i = JSON.parse(a);
  } catch {
    return null;
  }
  if (!i || typeof i != "object" || Array.isArray(i))
    return null;
  const t = i, d = t.budgetLabel ?? (typeof t.budgetUsd == "number" && Number.isFinite(t.budgetUsd) ? `$${t.budgetUsd.toFixed(2)}` : typeof t.budget == "number" && Number.isFinite(t.budget) ? `$${t.budget.toFixed(2)}` : t.budget), x = {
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
  }, c = Sa.safeParse(x);
  return c.success ? c.data : null;
}
function Ia(a) {
  if (typeof a != "string") return;
  const i = a.trim();
  return ya.test(i) ? i : void 0;
}
function rt(a, i) {
  if (typeof a != "string") return;
  const t = a.trim();
  return t.length > 0 && t.length <= i ? t : void 0;
}
function _a(a) {
  let i;
  try {
    i = JSON.parse(a);
  } catch {
    return null;
  }
  if (!i || typeof i != "object" || Array.isArray(i))
    return null;
  const t = i, d = rt(
    t.contactSheetPngPath,
    4096
  ), x = Ia(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), c = rt(t.videoPath, 4096), l = rt(t.scopeTag, 80);
  let y = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    y = t.report;
  else {
    const {
      contactSheetPngPath: j,
      contactSheetPreviewDataUrl: S,
      previewDataUrl: f,
      videoPath: p,
      scopeTag: D,
      ...T
    } = t;
    y = T;
  }
  const I = Pt.safeParse(y);
  return I.success ? {
    report: I.data,
    ...d ? { contactSheetPngPath: d } : {},
    ...x ? { contactSheetPreviewDataUrl: x } : {},
    ...c ? { videoPath: c } : {},
    ...l ? { scopeTag: l } : {}
  } : null;
}
const Ea = /^\s*```ovs-treatment\s*$/, Ma = /^\s*```ovs-aesthetic-report\s*$/, Ta = /^\s*```\s*$/;
function rs(a) {
  const i = a.split(/\r\n?|\n/), t = [];
  let d = [];
  const x = () => {
    const l = d.join(`
`);
    d = [], l.trim().length > 0 && t.push({ kind: "markdown", text: l });
  };
  let c = 0;
  for (; c < i.length; ) {
    const l = i[c], y = Ea.test(l), I = !y && Ma.test(l);
    if (!y && !I) {
      d.push(l), c += 1;
      continue;
    }
    const j = c, S = [];
    c += 1;
    let f = !1;
    for (; c < i.length; ) {
      if (Ta.test(i[c])) {
        f = !0, c += 1;
        break;
      }
      S.push(i[c]), c += 1;
    }
    if (!f) {
      d.push(...i.slice(j, c));
      continue;
    }
    const p = S.join(`
`);
    if (y) {
      const D = wa(p);
      if (D) {
        x(), t.push({
          kind: "treatment",
          rawBlock: p,
          data: D
        });
        continue;
      }
    } else {
      const D = _a(p);
      if (D) {
        x(), t.push({
          kind: "aesthetic-report",
          rawBlock: p,
          data: D
        });
        continue;
      }
    }
    d.push(...i.slice(j, c));
  }
  return x(), t;
}
function ds(a) {
  const i = a.filter((d) => d.status === "ADOPTED").slice(0, Ft);
  return i.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${i.map(
    (d) => `- [${d.scopeTag}] ${d.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function cs(a) {
  return zt(a);
}
function us(a, i) {
  return Bt(a, i);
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
]), ms = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), ps = Object.freeze([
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
function hs(a, i = 120, t = 48e3) {
  const d = Math.max(1, Math.min(30, a)), x = Math.max(60, Math.min(200, i)), c = Math.round(d * t), l = new Float32Array(c), y = Math.round(60 / x * t), I = Math.round(0.025 * t);
  for (let j = 0; j < c; j += y) {
    const S = Math.min(c, j + I);
    for (let f = j; f < S; f += 1) {
      const p = 1 - (f - j) / I, D = (f - j) / t;
      l[f] = 0.85 * p * Math.sin(2 * Math.PI * 120 * D);
    }
  }
  return l;
}
function Oa(a) {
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
function bs({
  open: a,
  locale: i,
  boundProjectPath: t,
  projects: d,
  loading: x,
  statusMessage: c,
  onClose: l,
  onOpenNativeDialog: y,
  onNewProject: I,
  onSaveProject: j,
  onOpenKnownProject: S
}) {
  const f = n.useRef(null);
  return n.useEffect(() => {
    if (!a || typeof window > "u" || typeof document > "u") return;
    const p = (T) => {
      T.key === "Escape" && (T.preventDefault(), T.stopPropagation(), l());
    }, D = (T) => {
      const O = T.target;
      O && (f.current?.contains(O) || O instanceof Element && O.closest('[data-testid="topbar-open-project-menu-btn"]') || l());
    };
    return window.addEventListener("keydown", p), document.addEventListener("mousedown", D), () => {
      window.removeEventListener("keydown", p), document.removeEventListener("mousedown", D);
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
          y && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "project-menu-open-btn",
              onClick: () => {
                l(), y();
              },
              children: i === "zh-CN" ? "从本地打开已有工程… (Cmd+O)" : "Open Project… (Cmd+O)"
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
            x && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "扫描中…" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-project-local-list", "data-testid": "project-menu-local-list", children: d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text aio-project-empty", children: x ? "正在读取本地项目…" : "暂无本地项目" }) : d.map((p) => {
            const D = !!(t && p.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${D ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: p.filePath,
                onClick: () => {
                  l(), S?.(p.filePath);
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-project-local-name", children: p.name }),
                    D && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-meta", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      p.timelineCount,
                      " 条时间轴"
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { children: Oa(p.updatedAtIso) })
                  ] })
                ]
              },
              p.filePath
            );
          }) })
        ] }),
        c && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-status", role: "status", children: c })
      ]
    }
  ) : null;
}
function xs({
  open: a,
  report: i,
  defaultScopeTag: t = "current-style",
  onClose: d,
  onSubmitTasteCorrection: x
}) {
  const [c, l] = n.useState(""), [y, I] = n.useState(
    "current_style"
  ), [j, S] = n.useState(!1), [f, p] = n.useState(null), [D, T] = n.useState(null);
  if (!a) return null;
  const O = y === "global" ? "global" : t.trim() || "current-style", z = (_) => {
    const k = !!f;
    p(null), T(null), l((C) => {
      const V = C.trim();
      if (k || !V || kt.includes(V))
        return _;
      const w = `${V}；${_}`;
      return w.length <= 140 ? w : _;
    });
  }, v = async (_) => {
    _.preventDefault(), p(null), T(null);
    const k = c.trim();
    if (!k) {
      p("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (k.length > 140) {
      p("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (Ca(k)) {
      p("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    S(!0);
    try {
      const C = await x({
        directive: k,
        scopeMode: y,
        scopeTag: O,
        report: i
      });
      if (C && !C.ok) {
        p("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      T("已沉淀到团队品味经验并派发局部返修"), l("");
    } catch (C) {
      p(
        C instanceof Error ? C.message : "提交品味纠偏失败，请检查输入。"
      );
    } finally {
      S(!1);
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: kt.map((_) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${c.trim() === _ ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${_}`,
            onClick: () => z(_),
            children: _
          },
          _
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (_) => void v(_), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: c,
              disabled: j,
              onChange: (_) => {
                l(_.target.value), f && p(null), D && T(null);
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
                  checked: y === "global",
                  onChange: () => I("global")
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
const Aa = [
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
], $a = [
  "fal",
  "runway",
  "flux",
  "kling",
  "veo",
  "comfyui"
];
function Da(a) {
  for (const i of $a) {
    const t = a.find((d) => d.providerId === i);
    if (t?.lastBalance && (t.lastBalance.status === "available" || t.lastBalance.status === "permission_required"))
      return t;
  }
  return null;
}
function Ra(a, i) {
  if (i.status === "available" && i.unit === "usd" && i.amount !== void 0) {
    const t = i.amount < 0 ? "-" : "";
    return `${a} 账户余额：${t}$${Math.abs(i.amount).toFixed(2)}`;
  }
  return `${a} 账户余额：${i.formattedLabel}`;
}
function vs({
  open: a,
  locale: i,
  permissionMode: t,
  budgetGuard: d,
  projectSpentUsd: x,
  costLedger: c,
  vaultRecords: l = [],
  onRefreshProviderBalance: y,
  onChangePermissionMode: I,
  onUpdateBudgetCap: j,
  onOpenModelSettings: S
}) {
  const [f, p] = n.useState(
    () => d.projectCostCapUsd.toFixed(2)
  ), [D, T] = n.useState(
    () => d.runCostCapUsd.toFixed(2)
  ), [O, z] = n.useState(null), [v, _] = n.useState(!1), k = n.useRef(!1), C = n.useRef(0), V = n.useRef(!0);
  if (n.useEffect(() => (V.current = !0, () => {
    V.current = !1, k.current = !1, C.current += 1;
  }), []), n.useEffect(() => {
    p(d.projectCostCapUsd.toFixed(2)), T(d.runCostCapUsd.toFixed(2)), z(null), a || (k.current = !1, C.current += 1, _(!1));
  }, [a, d.projectCostCapUsd, d.runCostCapUsd]), !a) return null;
  const w = Ut(d), P = Math.max(0.01, d.projectCostCapUsd), U = w ? 0 : Math.min(100, Math.round(x / P * 100)), A = `$${x.toFixed(2)}/$${Number.isInteger(d.projectCostCapUsd) ? d.projectCostCapUsd.toFixed(0) : d.projectCostCapUsd.toFixed(2)}`, ae = () => {
    if (!j) return;
    const b = f.trim(), R = D.trim(), H = b === "" ? Number.NaN : Number(b), ie = R === "" ? Number.NaN : Number(R);
    if (!Number.isFinite(H) || !Number.isFinite(ie) || H < 0 || H > 1e5 || ie < 0 || ie > 100) {
      z(
        i === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let Z = it(ie, "runCostCapUsd"), B = it(H, "projectCostCapUsd");
    const G = d.projectCostCapUsd <= 0 || d.runCostCapUsd <= 0, se = B < d.projectCostCapUsd - 1e-12, L = Math.abs(Z - d.runCostCapUsd) <= 1e-12;
    G && B > d.projectCostCapUsd + 1e-12 && B > 0 && L && Z <= 0 ? Z = it(
      Math.min(Tt.runCostCapUsd, B),
      "runCostCapUsd"
    ) : Z > B + 1e-12 && (se && L ? Z = B : B = Z), z(null), p(B.toFixed(2)), T(Z.toFixed(2)), j(Z, B);
  }, Q = Da(l);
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Aa.map((b) => {
          const R = t === b.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": R,
              className: `aio-chip-btn ${R ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${b.mode}`,
              title: b.descZh,
              onMouseDown: (H) => H.preventDefault(),
              onClick: () => I?.(b.mode),
              children: i === "zh-CN" ? b.labelZh : b.labelEn
            },
            b.mode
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
        Q && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: Q.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Ra(
                Q.providerId,
                Q.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: v || !y,
                  onMouseDown: (b) => b.preventDefault(),
                  onClick: () => {
                    if (!y || k.current) return;
                    k.current = !0;
                    const b = ++C.current;
                    _(!0), (async () => {
                      try {
                        await y(Q.providerId);
                      } catch {
                      } finally {
                        C.current === b && (k.current = !1, V.current && _(!1));
                      }
                    })();
                  },
                  children: v ? "刷新中" : "刷新"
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
                onMouseDown: (b) => b.preventDefault(),
                onClick: () => {
                  z(null), j(0, 0);
                },
                children: i === "zh-CN" ? "$0 纯本地" : "$0 Local"
              }
            ),
            [
              { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
              { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
              { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
            ].map((b) => /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${!w && Math.abs(d.runCostCapUsd - b.run) <= 1e-6 && Math.abs(d.projectCostCapUsd - b.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (R) => R.preventDefault(),
                onClick: () => {
                  z(null), j(b.run, b.proj);
                },
                children: b.label
              },
              b.label
            )),
            S && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (b) => b.preventDefault(),
                onClick: S,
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
                  onChange: (b) => {
                    p(b.target.value), O && z(null);
                  },
                  onKeyDown: (b) => {
                    b.key === "Enter" && (b.preventDefault(), b.stopPropagation(), ae());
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
                  onChange: (b) => {
                    T(b.target.value), O && z(null);
                  },
                  onKeyDown: (b) => {
                    b.key === "Enter" && (b.preventDefault(), b.stopPropagation(), ae());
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
                onMouseDown: (b) => b.preventDefault(),
                onClick: ae,
                children: i === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          O && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: O })
        ] }),
        c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: c.slice(-6).map((b) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            ht(b.stepId),
            " ·",
            " ",
            ht(b.providerId)
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
            "$",
            (b.actualCostUsd ?? b.estimatedCostUsd).toFixed(2)
          ] })
        ] }, b.entryId)) })
      ]
    }
  );
}
const Pa = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function gs({
  open: a,
  locale: i,
  orcaConnected: t,
  loadingEngines: d = !1,
  loadingModels: x = !1,
  engines: c,
  models: l,
  selectedAgentId: y,
  selectedModelId: I,
  selectedEffort: j,
  hasActiveSession: S,
  onSelectEngine: f,
  onSelectModel: p,
  onSelectEffort: D
}) {
  if (!a) return null;
  const T = !t || c.length === 0, O = l.find((v) => v.modelId === I) ?? l.find((v) => v.isDefault) ?? l[0] ?? null, z = !!(O && O.effortsKnown !== !1 && O.efforts.length > 0);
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: c.map((v) => {
          const _ = v.agentId === y;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": _,
              className: `aio-chip-btn ${_ ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${v.agentId}`,
              onMouseDown: (k) => k.preventDefault(),
              onClick: () => f(v.agentId),
              children: v.displayName
            },
            v.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "可用模型" : "MODELS" }),
        x ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: l.map((v) => {
          const _ = v.modelId === O?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": _,
              className: `ovs-harness-menu-item ${_ ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${v.modelId}`,
              onMouseDown: (k) => k.preventDefault(),
              onClick: () => p(
                v.modelId,
                v.defaultEffort ?? v.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  _ ? "✓ " : "",
                  v.label
                ] }),
                v.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            v.modelId
          );
        }) }),
        z && O && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: O.efforts.map((v) => {
            const _ = (j ?? O.defaultEffort) === v;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${_ ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${v}`,
                onMouseDown: (k) => k.preventDefault(),
                onClick: () => D(v),
                children: Pa[v]
              },
              v
            );
          }) })
        ] }),
        S && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function js({
  open: a,
  locale: i,
  onPickAttachment: t,
  onTriggerMention: d,
  onTriggerSlash: x,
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
            onClick: x,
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
function Ns({
  open: a,
  locale: i,
  members: t,
  defaultResponderBotId: d,
  mentionOnly: x,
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((y) => {
          const I = !x && y.botId === d;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": I,
              className: `ovs-harness-menu-item ${I ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${y.botId}`,
              onMouseDown: (j) => j.preventDefault(),
              onClick: () => c(y.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  I ? "✓ " : "",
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
            "aria-selected": x,
            className: `ovs-harness-menu-item ${x ? "ovs-menu-item-selected" : ""}`,
            "data-testid": "replies-mention-only-btn",
            onMouseDown: (y) => y.preventDefault(),
            onClick: l,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                x ? "✓ " : "",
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
function fs({
  open: a,
  locale: i,
  memberName: t,
  environments: d,
  activeEnvironmentId: x,
  sessions: c,
  activeSessionId: l,
  loading: y = !1,
  onClose: I,
  onSelectEnvironment: j,
  onSelectSession: S,
  onCreateNewSession: f,
  onRenameSession: p
}) {
  const [D, T] = n.useState(null), [O, z] = n.useState("");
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
                onMouseDown: (v) => v.preventDefault(),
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
                onMouseDown: (v) => v.preventDefault(),
                onClick: I,
                children: "×"
              }
            )
          ] })
        ] }),
        d.length > 0 && j && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: d.map((v) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${v.id === x ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${v.id}`,
              disabled: !v.reachable,
              onMouseDown: (_) => _.preventDefault(),
              onClick: () => j(v.id),
              children: [
                "🖥 ",
                v.label
              ]
            },
            v.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        y ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: c.map((v) => {
          const _ = v.sessionId === l, k = v.isGroupReadonlyProxy || v.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${_ ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${v.sessionId}`,
              children: D === v.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${v.sessionId}`,
                    value: O,
                    onChange: (C) => z(C.target.value),
                    onKeyDown: (C) => {
                      if (C.key === "Enter") {
                        C.preventDefault();
                        const V = O.trim();
                        V && p(v.sessionId, V), T(null);
                      } else C.key === "Escape" && (C.preventDefault(), T(null));
                    },
                    autoFocus: !0
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": `session-rename-save-${v.sessionId}`,
                    onClick: () => {
                      const C = O.trim();
                      C && p(v.sessionId, C), T(null);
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
                    "aria-selected": _,
                    disabled: k,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${v.sessionId}`,
                    onMouseDown: (C) => C.preventDefault(),
                    onClick: () => S(v.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        _ ? "✓ " : "",
                        v.title
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-badges", children: [
                        v.isHome && /* @__PURE__ */ e.jsx("small", { children: "Home" }),
                        v.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "群只读" }),
                        v.modelId && /* @__PURE__ */ e.jsx("small", { children: v.modelId })
                      ] })
                    ]
                  }
                ),
                !k && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${v.sessionId}`,
                    "aria-label": `重命名 ${v.title}`,
                    onMouseDown: (C) => C.preventDefault(),
                    onClick: () => {
                      T(v.sessionId), z(v.title);
                    },
                    children: "重命名"
                  }
                )
              ] })
            },
            v.sessionId
          );
        }) })
      ]
    }
  ) : null;
}
const ys = n.memo(function({
  generationCard: i,
  locale: t,
  open: d,
  connectedMemberCount: x = 0,
  project: c,
  activeClip: l,
  activeGraph: y,
  luts: I,
  onToggleOpen: j,
  onUpdateColorGrade: S,
  onUpdateLut3d: f,
  onUpdateAudioMix: p,
  onSnapCutsToBeats: D,
  onApplyMotionTemplate: T,
  onSetClipTransition: O,
  onApplyCommercialMotion: z,
  onClearCommercialMotion: v,
  onApplyMotion3D: _,
  onClearMotion3D: k,
  onApplyProgrammaticMotion: C,
  onClearProgrammaticMotion: V,
  manimProbe: w = null,
  onApplyMathExplainer: P,
  onClearMathExplainer: U,
  onUpdateSubtitleCue: A
}) {
  const [ae, Q] = n.useState(
    St[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [b, R] = n.useState("in"), [H, ie] = n.useState("circleopen"), [Z, B] = n.useState(0.6), [G, se] = n.useState("kinetic_title"), [L, J] = n.useState(
    lt[0].defaultParams.title
  ), [W, ee] = n.useState(
    lt[0].defaultParams.subtitle
  ), [ce, ue] = n.useState(320), [ne, K] = n.useState("#38BDF8"), N = ft[0], [F, he] = n.useState(N.id), [te, m] = n.useState(
    N.defaultScene.headline
  ), [re, be] = n.useState(
    N.defaultScene.subtitle
  ), [oe, g] = n.useState(
    N.defaultScene.accentColor
  ), [Y, ve] = n.useState(
    N.defaultScene.cameraOrbitDeg
  ), [q, me] = n.useState(
    N.defaultPostprocessing
  ), ye = yt[0], [de, Ie] = n.useState(ye.id), [_e, Ee] = n.useState(
    ye.defaultParams.title
  ), [Fe, ze] = n.useState(
    ye.defaultParams.subtitle
  ), [M, X] = n.useState(ye.defaultParams.bpm), [pe, ke] = n.useState(
    ye.defaultParams.accentColor
  ), Ce = bt[0], [Se, je] = n.useState(Ce.id), [Ae, xe] = n.useState(
    Ce.defaultScene.title
  ), [Ne, Ve] = n.useState(
    Ce.defaultScene.subtitle
  ), [He, Ge] = n.useState(
    Ce.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Me, Be] = n.useState(
    Ce.defaultScene.accentColor
  ), Ye = (s) => {
    je(s);
    const h = xt(s);
    xe(h.defaultScene.title), Ve(h.defaultScene.subtitle), Ge(
      h.defaultScene.equations[0] ?? h.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Be(h.defaultScene.accentColor);
  }, Ue = (s) => {
    he(s);
    const h = Ct(s);
    m(h.defaultScene.headline), be(h.defaultScene.subtitle), g(h.defaultScene.accentColor), ve(h.defaultScene.cameraOrbitDeg), me(h.defaultPostprocessing);
  }, Te = (s) => {
    Ie(s);
    const h = Na(s);
    Ee(h.defaultParams.title), ze(h.defaultParams.subtitle), X(h.defaultParams.bpm), ke(h.defaultParams.accentColor);
  }, Xe = (s) => {
    se(s);
    const h = ja(s);
    J(h.defaultParams.title), ee(h.defaultParams.subtitle), ue(h.defaultParams.kpiValue), K(h.defaultParams.accentColor);
  }, $e = y?.nodes.find((s) => s.kind === "color_grade"), we = y?.nodes.find((s) => s.kind === "lut_3d"), fe = $e && $e.kind === "color_grade" ? $e.params : Vt, Qe = da(I), Pe = c.audioMixSpec, Ze = Pe && Pe.targetLufs <= -15 ? -16 : -14, Ke = Pe?.ducking.enabled ?? !0, De = Pe?.ducking.attenuationDb ?? -8, qe = c.tracks.find((s) => s.kind === "subtitle"), Re = qe?.clips[0] ?? null, r = Re?.subtitleCues[0] ?? null, $ = (s) => {
    !y || !$e || $e.kind !== "color_grade" || S(y.id, $e.id, {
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? x > 0 ? `已绑定 ${x} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : x > 0 ? `${x} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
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
                        const h = Number(s.target.value);
                        $({ lift: [h, h, h] });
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
                        const h = Number(s.target.value);
                        $({ gamma: [h, h, h] });
                      }
                    }
                  )
                ] }),
                we && we.kind === "lut_3d" && y && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: we.params.lutId ?? "__none__",
                        onChange: (s) => f(
                          y.id,
                          we.id,
                          s.target.value === "__none__" ? null : s.target.value,
                          we.params.intensity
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
                      Math.round(we.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: we.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (s) => f(
                          y.id,
                          we.id,
                          we.params.lutId,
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
                      onClick: () => p(-14, Ke, De),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ze === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => p(-16, Ke, De),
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
                      onChange: (s) => p(
                        Ze,
                        s.target.checked,
                        De
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    De,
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
                            className: `btn btn-secondary btn-compact ${b === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => R("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${b === "out" ? "aio-btn-active" : ""}`,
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
                            value: H,
                            onChange: (s) => ie(
                              s.target.value
                            ),
                            children: Ht.map((s) => /* @__PURE__ */ e.jsx("option", { value: s.presetId, children: t === "zh-CN" ? `${s.displayNameZh} (${s.presetId})` : s.displayNameEn }, s.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          Z.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: Z,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (s) => B(Number(s.target.value))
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
                              l && O?.(l.id, b, {
                                id: `tr_${l.id}_${b}`,
                                presetId: H,
                                durationSec: Z,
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
                            disabled: !l || !(b === "in" ? l.transitionIn : l.transitionOut),
                            onClick: () => {
                              l && O?.(l.id, b, null);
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
                          children: lt.map((s) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${G === s.id ? "aio-pro-motion-chip-active" : ""}`,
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
                            value: L,
                            onChange: (s) => J(s.target.value)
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
                            value: W,
                            onChange: (s) => ee(s.target.value)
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
                              value: ce,
                              onChange: (s) => ue(Math.max(0, Number(s.target.value) || 0))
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
                              onChange: (s) => K(s.target.value)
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
                              l && z?.(l.id, G, {
                                title: L.trim() || "ORCA VIDEO STUDIO",
                                subtitle: W,
                                kpiValue: ce,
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
                            disabled: !l || !l.metadata?.commercialMotion,
                            onClick: () => {
                              l && v?.(l.id);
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
                              className: `aio-pro-motion-chip ${F === s.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: te,
                                onChange: (s) => m(s.target.value)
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
                                  value: re,
                                  onChange: (s) => be(s.target.value)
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
                                  value: oe,
                                  onChange: (s) => g(s.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              Y,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: Y,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (s) => ve(Number(s.target.value))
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
                                  checked: q.bloom.enabled,
                                  onChange: (s) => me((h) => ({
                                    ...h,
                                    bloom: { ...h.bloom, enabled: s.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                q.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            q.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: q.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (s) => me((h) => ({
                                  ...h,
                                  bloom: { ...h.bloom, intensity: Number(s.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: q.glitch.enabled,
                                  onChange: (s) => me((h) => ({
                                    ...h,
                                    glitch: { ...h.glitch, enabled: s.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(q.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            q.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: q.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (s) => me((h) => ({
                                  ...h,
                                  glitch: { ...h.glitch, intensity: Number(s.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: q.noise.enabled,
                                  onChange: (s) => me((h) => ({
                                    ...h,
                                    noise: { ...h.noise, enabled: s.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(q.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            q.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: q.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (s) => me((h) => ({
                                  ...h,
                                  noise: { ...h.noise, opacity: Number(s.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: q.depthOfField.enabled,
                                  onChange: (s) => me((h) => ({
                                    ...h,
                                    depthOfField: {
                                      ...h.depthOfField,
                                      enabled: s.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                q.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            q.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: q.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (s) => me((h) => ({
                                  ...h,
                                  depthOfField: {
                                    ...h.depthOfField,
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
                                  checked: q.vignette.enabled,
                                  onChange: (s) => me((h) => ({
                                    ...h,
                                    vignette: { ...h.vignette, enabled: s.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(q.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            q.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: q.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (s) => me((h) => ({
                                  ...h,
                                  vignette: { ...h.vignette, darkness: Number(s.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: q.godRays.enabled,
                                  onChange: (s) => me((h) => ({
                                    ...h,
                                    godRays: { ...h.godRays, enabled: s.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                q.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            q.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: q.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (s) => me((h) => ({
                                  ...h,
                                  godRays: { ...h.godRays, exposure: Number(s.target.value) }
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
                                  const s = Ct(F);
                                  _?.(l.id, {
                                    ...s.defaultScene,
                                    presetId: F,
                                    headline: te.trim() || "ORCA STUDIO 3D",
                                    subtitle: re,
                                    accentColor: oe,
                                    cameraOrbitDeg: Y,
                                    postprocessing: q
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: yt.map((s) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${de === s.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${s.id}`,
                              onClick: () => Te(s.id),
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
                                value: _e,
                                onChange: (s) => Ee(s.target.value)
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
                                  value: M,
                                  onChange: (s) => X(Math.max(40, Math.min(240, Number(s.target.value) || 120)))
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
                                  onChange: (s) => ke(s.target.value)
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
                                  l && C?.(l.id, de, {
                                    title: _e.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: Fe,
                                    bpm: M,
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
                                  l && V?.(l.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: bt.map((s) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Se === s.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: Ae,
                                onChange: (s) => xe(s.target.value)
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
                                  value: Me,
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
                                  const s = xt(Se), h = He.trim(), ge = h ? [h, ...s.defaultScene.equations.slice(1)] : [...s.defaultScene.equations];
                                  P?.(l.id, {
                                    ...s.defaultScene,
                                    templateId: Se,
                                    title: Ae.trim() || s.defaultScene.title,
                                    subtitle: Ne,
                                    equations: ge,
                                    accentColor: Me,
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
                                  l && U?.(l.id);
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
                          value: ae,
                          onChange: (s) => Q(s.target.value),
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
                            l && T(l.id, ae);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    qe && Re && r && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: r.text,
                          onChange: (s) => A(qe.id, Re.id, {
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
}), La = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Cs({
  open: a,
  locale: i,
  projectName: t,
  orcaHostProbe: d,
  orcaConnection: x,
  orcaGroupTitle: c,
  discoveredBots: l,
  boundProjectPath: y,
  probing: I,
  onClose: j,
  onRecheckHost: S,
  onOpenOrcaApp: f,
  onImportTeam: p,
  onBindAndWatchProject: D,
  onCopyText: T
}) {
  const [O, z] = n.useState(null), [v, _] = n.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!a) return null;
  const k = d?.status ?? "not_installed", C = d?.installPluginCommand ?? Gt, V = y ?? x?.boundProjectPath ?? null, w = x?.liveSyncPhase ?? (V ? "watching" : "unbound"), P = l.filter((b) => b.origin === "orca_real_bot"), U = P.filter((b) => b.signals.explicitProjectBinding || b.linkState === "linked_ready"), A = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void f().then(z),
      children: "在 Orca 中打开"
    }
  ), ae = async () => {
    const b = await T(C);
    z(
      b ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${C}`
    );
  }, Q = async () => {
    let b = V;
    if (b || (b = await D()), !b) return;
    const R = b, H = Zt({
      projectFilePath: R,
      projectName: t,
      userIntentZh: v.trim() || "请四位 Bot 协同优化当前视频工程"
    }), ie = await T(H);
    z(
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
      "data-orca-readiness": k,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: C }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void ae(),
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
              onClick: S,
              children: I ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        k === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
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
                disabled: I,
                onClick: S,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: C }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void ae(),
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
              onClick: S,
              children: I ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        k === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: U.length > 0 ? La[w] ?? w : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${P.length} 位本机/远端真实 Bot` }),
          c?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: i === "zh-CN" ? `已绑定 Orca 协作群「${c}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${c}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          U.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: U.map((b) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: b.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: b.isRemoteHost ? `远端 · ${b.hostLabel ?? b.server?.name ?? b.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: b.paused ? "暂停" : b.linkState === "linked_ready" && d?.runtimeReachable ? "在线" : "待命" })
          ] }, b.botId)) }),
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
                value: v,
                onChange: (b) => _(b.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            A,
            U.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: p, children: "导入 Orca 团队" }),
            !V && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  D().then((b) => {
                    b && z(`已绑定并开启 Live Sync：${b}`);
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
                onClick: () => void Q(),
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
const Fa = {
  not_connected: "尚未关联远程仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已与云端同步",
  dirty_changes: "有本地改动待同步",
  syncing: "正在同步版本…",
  error: "同步遇到问题"
}, $t = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function za(a, i) {
  const t = a instanceof Error ? a.message : typeof a == "string" ? a : a != null ? String(a) : "", d = `${i ?? ""} ${t}`.replace(/`/g, "").trim(), x = d.toUpperCase(), c = d.toLowerCase();
  if (x.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (x.includes("UNTRUSTED_REPO_PATH") || x.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (x.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (x.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (x.includes("AUTH_REQUIRED") || c.includes("not logged into any github hosts") || c.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (x.includes("REMOTE_CONFLICT") || c.includes("non-fast-forward") || c.includes("fetch first") || c.includes("updates were rejected") || c.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (x.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (x.includes("INVALID_BRANCH_NAME"))
    return c.includes("directly from") || c.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (x.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (x.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先开启本地版本历史或关联远程仓库。";
  if (x.includes("ETIMEDOUT") || x.includes("ECONNREFUSED") || c.includes("timed out") || c.includes("timeout") || c.includes("could not resolve host") || c.includes("failed to connect") || c.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (x.includes("GH_COMMAND_FAILED") || x.includes("GIT_COMMAND_FAILED"))
    return c.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先选择或新建远程仓库。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const l = t.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !l || $t.test(l) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : l;
}
function We(a, i) {
  const t = i.repoSlug.trim(), d = i.commitMessage.trim(), x = i.branchName.trim();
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
        branchName: x || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: d || "剪辑方案评审 PR"
      };
  }
}
function Ba(a) {
  return (a ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "orca-video-project";
}
function wt(a) {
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
function ks({
  open: a,
  locale: i,
  githubBinding: t,
  boundProjectPath: d,
  projectName: x,
  activeTimelineName: c,
  accountContext: l,
  accountLoading: y = !1,
  versionHistory: I,
  historyLoading: j = !1,
  autoCheckpointEnabled: S = !0,
  busy: f,
  statusMessage: p,
  onClose: D,
  onBindProject: T,
  onRefreshContext: O,
  onCopyText: z,
  onOpenExternalUrl: v,
  onToggleAutoCheckpoint: _,
  onRollbackVersion: k,
  onRunAction: C
}) {
  const V = c ? `更新「${c}」时间轴` : "保存当前剪辑版本", [w, P] = n.useState(t?.repoFullName ?? ""), [U, A] = n.useState("variant/warm-cut"), [ae, Q] = n.useState(V), [b, R] = n.useState(!1), [H, ie] = n.useState("existing"), [Z, B] = n.useState(""), [G, se] = n.useState(() => Ba(x)), [L, J] = n.useState(!1), [W, ee] = n.useState(null), ce = n.useRef(t?.repoFullName), ue = n.useRef(!1);
  n.useEffect(() => {
    a && !ue.current && (O?.(), ee(null)), ue.current = a;
  }, [a, O]), n.useEffect(() => {
    b || Q(V);
  }, [b, V]), n.useEffect(() => {
    const g = t?.repoFullName;
    g && g !== ce.current && (ce.current = g, P((Y) => Y.trim().length === 0 ? g : Y));
  }, [t?.repoFullName]);
  const ne = n.useMemo(() => {
    const g = [];
    l?.login && g.push(l.login);
    for (const Y of l?.orgs ?? [])
      Y && !g.includes(Y) && g.push(Y);
    return g;
  }, [l?.login, l?.orgs]);
  n.useEffect(() => {
    !Z && ne[0] && B(ne[0]);
  }, [Z, ne]);
  const K = n.useMemo(() => {
    const g = l?.repos ?? [], Y = w.trim().toLowerCase();
    return Y ? g.filter(
      (ve) => ve.nameWithOwner.toLowerCase().includes(Y) || (ve.description?.toLowerCase().includes(Y) ?? !1)
    ).slice(0, 12) : g.slice(0, 12);
  }, [l?.repos, w]);
  if (!a) return null;
  const N = t?.status ?? "not_connected", F = !!t?.repoFullName, he = F && (N === "bound_clean" || N === "dirty_changes" || N === "syncing" || N === "error"), te = t?.pendingChangeSummary ?? [], m = {
    repoSlug: w,
    commitMessage: ae,
    branchName: U
  }, re = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, be = p ? $t.test(p) ? za(p) : p.replace(/`/g, "") : null, oe = (g) => {
    v && v(g);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": N,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: i === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !F && N === "bound_clean" ? "本地 Git 版本历史已启用" : !F && N === "dirty_changes" ? "有本地改动待快照" : Fa[N] ?? N })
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
        N === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                    onClick: () => z?.("gh auth login"),
                    children: "复制登录命令"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-recheck-auth-btn",
                    disabled: f || y,
                    onClick: () => O?.(),
                    children: "重新检测登录状态"
                  }
                )
              ] })
            ]
          }
        ),
        d && N !== "auth_required" && !he && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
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
        !d && N !== "auth_required" && /* @__PURE__ */ e.jsxs(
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
        !he && N !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
          l?.status === "authenticated" && l.login && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-badge", children: [
            /* @__PURE__ */ e.jsx(jt, {}),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "已登录：",
              l.login
            ] }),
            y && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "刷新仓库中…" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-tool-segmented", role: "tablist", "aria-label": "关联方式", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": H === "existing",
                className: `aio-tool-btn ${H === "existing" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-existing",
                onClick: () => ie("existing"),
                children: "关联已有仓库"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": H === "new_private",
                className: `aio-tool-btn ${H === "new_private" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-new-private",
                onClick: () => ie("new_private"),
                children: "一键新建私有仓库"
              }
            )
          ] }),
          H === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-repo-input",
                placeholder: "搜索仓库或输入 owner/repo（例如 IcestoneTech/brand-promo）",
                value: w,
                onChange: (g) => P(g.target.value)
              }
            ),
            K.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: K.map((g) => {
              const Y = w.trim() === g.nameWithOwner;
              return /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  className: `aio-github-repo-item ${Y ? "aio-github-repo-item-selected" : ""}`,
                  "data-testid": `github-repo-item-${g.nameWithOwner}`,
                  onClick: () => P(g.nameWithOwner),
                  children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-github-repo-name", children: g.nameWithOwner }),
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-meta", children: [
                      /* @__PURE__ */ e.jsx("span", { className: "badge", children: g.isPrivate ? "私有" : "公开" }),
                      g.updatedAt && /* @__PURE__ */ e.jsx("span", { children: wt(g.updatedAt) })
                    ] })
                  ]
                },
                g.nameWithOwner
              );
            }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: f,
                  onClick: () => C(
                    "connect_repo",
                    We("connect_repo", m)
                  ),
                  children: "关联并同步"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-init-backup",
                  disabled: f,
                  onClick: () => C(
                    "init_backup",
                    We("init_backup", m)
                  ),
                  children: "仅初始化本地备份"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", "data-testid": "github-new-private-panel", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-new-repo-row", children: [
              ne.length > 0 ? /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  value: Z || ne[0],
                  onChange: (g) => B(g.target.value),
                  children: ne.map((g) => /* @__PURE__ */ e.jsx("option", { value: g, children: g }, g))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: "owner / 组织名",
                  value: Z,
                  onChange: (g) => B(g.target.value)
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
                  value: G,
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
                disabled: f || !G.trim(),
                onClick: () => {
                  const g = (Z || ne[0] || "").trim(), Y = G.trim(), ve = g ? `${g}/${Y}` : Y;
                  C("connect_repo", {
                    repoFullName: ve,
                    visibility: "private",
                    commitMessage: ae.trim() || V
                  });
                },
                children: "一键新建私有仓库并同步"
              }
            )
          ] })
        ] }),
        he && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connected-panel", "data-testid": "github-connected-card", children: [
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
                /* @__PURE__ */ e.jsx(jt, {}),
                re ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-link-btn",
                    "data-testid": "github-repo-url",
                    onClick: () => oe(re),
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
              /* @__PURE__ */ e.jsx("span", { "data-testid": "github-dirty-count", children: te.length > 0 ? F ? `${te.length} 处改动待同步` : `${te.length} 处本地改动` : F ? "已与云端同步" : "本地 Git 版本历史已启用" })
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
                  onClick: () => oe(t.openPrUrl),
                  children: t.openPrUrl
                }
              )
            ] })
          ] }),
          te.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-diff-preview", "data-testid": "github-diff-preview", children: [
            te.slice(0, 4).map((g) => /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "• ",
              g
            ] }, g)),
            te.length > 4 && /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "…其余 ",
              te.length - 4,
              " 项"
            ] })
          ] }),
          te.length > 0 || N === "dirty_changes" || N === "error" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                "aria-label": "提交说明",
                value: ae,
                onChange: (g) => {
                  R(!0), Q(g.target.value);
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
                onClick: () => C(
                  "commit_version",
                  We("commit_version", m)
                ),
                children: f ? "正在同步…" : "同步到 GitHub"
              }
            )
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-clean-row", "data-testid": "github-clean-state", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前已是最新版本" }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              re && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-view-remote-btn",
                  onClick: () => oe(re),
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
                "aria-expanded": L,
                onClick: () => J((g) => !g),
                children: /* @__PURE__ */ e.jsxs("span", { children: [
                  "分支与评审 / 高级 Git ",
                  L ? "▴" : "▾"
                ] })
              }
            ),
            L && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-advanced-body", "data-testid": "github-advanced-drawer", children: [
              /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                /* @__PURE__ */ e.jsx("span", { children: "变体分支名" }),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "github-branch-input",
                    value: U,
                    onChange: (g) => A(g.target.value)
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
                    onClick: () => C(
                      "create_variant_branch",
                      We("create_variant_branch", m)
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
                    onClick: () => C(
                      "open_review_pr",
                      We("open_review_pr", m)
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
                    onClick: () => C(
                      "init_backup",
                      We("init_backup", m)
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
                      onChange: (g) => P(g.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "github-action-connect-repo",
                      disabled: f,
                      onClick: () => C(
                        "connect_repo",
                        We("connect_repo", m)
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
            _ && /* @__PURE__ */ e.jsxs("label", { className: "aio-github-checkpoint-toggle", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  "data-testid": "github-auto-checkpoint-toggle",
                  checked: S,
                  onChange: (g) => _(g.target.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "Agent 改片前自动存 Git 快照" })
            ] })
          ] }),
          I?.isGitRepo ? I.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "暂无提交记录" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: I.commits.map((g) => {
            const Y = W === g.sha;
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
                    /* @__PURE__ */ e.jsx("span", { children: wt(g.committedAtIso) }),
                    !g.isHead && k && !Y && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${g.shortSha}`,
                        disabled: f,
                        onClick: () => ee(g.sha),
                        children: "回滚到此版本"
                      }
                    )
                  ] }),
                  Y && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${g.shortSha}`, children: [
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
                            ee(null), k?.(g.sha);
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
                          onClick: () => ee(null),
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
                onClick: () => C("init_backup", {
                  commitMessage: "初始化本地 Git 版本历史"
                }),
                children: "开启本地 Git 版本历史"
              }
            )
          ] })
        ] }),
        be && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: be
          }
        )
      ]
    }
  );
}
function Ss({
  open: a,
  locale: i,
  revision: t,
  invariantsValid: d,
  boundProjectPath: x,
  diagnostics: c,
  statusNote: l,
  onClose: y,
  onOpenProjectFile: I,
  onNewProject: j,
  onSaveProjectFile: S,
  onSaveProjectFileAs: f,
  onOpenModelSettings: p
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
              onClick: y,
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
          S && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: S,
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
          p && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                y(), p();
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
const Ua = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], dt = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Va(a, i = "timeline") {
  const t = a.normalize("NFC").replace(/\.\.+/g, "-").replace(/[\\/:*?"<>|\u0000-\u001f\s]+/g, "-").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 48);
  return t || i.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "timeline";
}
function ws({
  project: a,
  open: i,
  initialFormat: t = "otio",
  manifests: d = a.exportManifests,
  outputDir: x = ".work/renders",
  overlayAssets: c,
  captureOverlayAssets: l,
  provider: y,
  onClose: I,
  onPlanExport: j,
  hostAdapter: S
}) {
  const [f, p] = n.useState(t), [D, T] = n.useState(!0), [O, z] = n.useState(!0), [v, _] = n.useState(
    "relative"
  ), [k, C] = n.useState("h264_videotoolbox"), [V, w] = n.useState(!1), [P, U] = n.useState("mp4"), [A, ae] = n.useState(null), [Q, b] = n.useState(!1), [R, H] = n.useState(!1), [ie, Z] = n.useState(""), [B, G] = n.useState(), se = n.useRef(), L = f === "local-render", J = !!S?.runLocalFfmpegExport, W = L ? S?.runLocalFfmpegExport : void 0, ee = ca(a, i && W ? S?.resolveMediaPlaybackUrl : void 0), [ce, ue] = n.useState(), ne = ce === a.revision;
  n.useEffect(() => {
    ue(void 0), G(void 0);
  }, [i, a.id, L]);
  const K = ee.pending || ee.empty || !!ee.missing.length && !ne, N = k === "prores_ks" ? "mov" : P, F = Kt(a), he = qt(a), te = F.find((M) => M.id === he) ?? F[0], m = ua(te), re = ma(a.settings.width, a.settings.height), be = F.length > 1 ? `-${Va(te.name, te.id)}` : "", oe = n.useMemo(() => ({
    videoCodec: k,
    container: N,
    audioCodec: k === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${a.revision}${be}.${N}`
  }), [N, a.revision, be, k]), g = k === "prores_ks" && V, Y = n.useMemo(
    () => pa(a, f, {
      otio: { includeTakeCandidates: D },
      fcpxml: { includeSubtitles: O, mediaPathMode: v },
      localRender: oe,
      alphaMode: g ? "straight" : "none",
      outputDir: x,
      overlayAssets: c,
      // Only the main process can supply authorized media and temporary stills.
      provider: W ? null : y
    }),
    [
      a,
      f,
      W,
      D,
      O,
      v,
      oe,
      g,
      x,
      c,
      y
    ]
  ), [ve, q] = n.useState(
    null
  ), [me, ye] = n.useState(!1);
  n.useEffect(() => {
    if (!i || W || f !== "local-render" || !l || c) {
      q(null), ye(!1);
      return;
    }
    let M = !1;
    const X = typeof AbortController < "u" ? new AbortController() : null;
    return q(null), ye(!0), ha(a, f, {
      otio: { includeTakeCandidates: D },
      fcpxml: { includeSubtitles: O, mediaPathMode: v },
      localRender: oe,
      alphaMode: g ? "straight" : "none",
      outputDir: x,
      captureOverlayAssets: l,
      ...X ? { signal: X.signal } : {},
      provider: y
    }).then((pe) => {
      M || X?.signal.aborted || q(pe);
    }).catch(() => {
      M || X?.signal.aborted || q(null);
    }).finally(() => {
      M || X?.signal.aborted || ye(!1);
    }), () => {
      M = !0, X?.abort();
    };
  }, [
    i,
    a,
    f,
    D,
    O,
    v,
    oe,
    W,
    g,
    x,
    c,
    l,
    y
  ]);
  const de = ve ?? Y, Ie = n.useMemo(() => L ? J && de.mode === "stage-a-preview" ? [] : de.warnings.filter(
    (M) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(M)
  ) : de.warnings, [J, L, de.mode, de.warnings]), _e = n.useMemo(() => {
    const { videoTracks: M, video: X, audio: pe, anyAudioSolo: ke, clipVolumeDb: Ce } = Wt(a.tracks), Se = pe.some((xe) => xe.mediaRef.kind !== "missing" && (Ce[xe.id] ?? 0) > -120), Ae = !(ke && !M[0]?.solo) && X.some(
      (xe) => xe.mediaRef.kind !== "missing" && xe.mediaRef.metadata?.hasAudio === !0 && (Ce[xe.id] ?? 0) > -120
    );
    return Se || Ae;
  }, [a.tracks]);
  n.useEffect(() => S?.onLocalFfmpegExportProgress?.(({ jobId: M, percent: X }) => {
    se.current?.id === M && Number.isFinite(X) && ae((pe) => pe === null ? null : Math.max(pe, Math.min(X, 100)));
  }), [S]);
  const Ee = async () => {
    if (!(!j || R)) {
      H(!0), Z("");
      try {
        L ? (await j(f, {
          localRender: oe,
          alphaMode: g ? "straight" : "none",
          outputDir: x,
          overlayAssets: c
        }), Z("已生成离线导出方案。")) : await j(f);
      } catch {
        Z("无法保存导出方案，请重试。");
      } finally {
        H(!1);
      }
    }
  }, Fe = () => {
    se.current && (b(!0), se.current.abort.abort(), S?.cancelLocalFfmpegExport?.(se.current.id).catch(() => {
    }));
  }, ze = async () => {
    if (!W || se.current || K) return;
    const M = crypto.randomUUID(), X = new AbortController();
    se.current = { id: M, abort: X }, ae(0), G(void 0);
    try {
      const pe = {
        ...oe,
        container: N,
        videoCodec: k,
        outputFileName: oe.outputFileName,
        audioCodec: oe.audioCodec,
        width: a.settings.width,
        height: a.settings.height,
        fps: a.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, ke = c ?? await l?.(a, pe, { outputDir: x, signal: X.signal });
      X.signal.throwIfAborted(), G(await W({
        jobId: M,
        project: a,
        spec: pe,
        overlayAssets: ke,
        includeSubtitles: O,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: ne && !!ee.missing.length,
        alphaMode: g ? "straight" : "none"
      }));
    } catch (pe) {
      G(X.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: pe instanceof Error ? pe.message : "导出失败。" });
    } finally {
      se.current = void 0, ae(null), b(!1);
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
                      te.name,
                      " · ",
                      re,
                      " ·",
                      " ",
                      a.settings.width,
                      " × ",
                      a.settings.height,
                      " ·",
                      " ",
                      a.settings.fps,
                      " 帧/秒 · ",
                      m.toFixed(1),
                      "s · 版本 ",
                      a.revision,
                      " ·",
                      " ",
                      d.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    me && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${W && K ? "" : de.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: W && K ? ee.pending ? "检查素材" : "待绑定素材" : de.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    I && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: I,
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
                children: ba.map((M) => {
                  const X = M.format === f;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": X,
                      className: `btn ${X ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        p(M.format), Z("");
                      },
                      disabled: A !== null || R,
                      children: M.format === "local-render" ? "MP4 / MOV" : M.label
                    },
                    M.format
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
                        onChange: (M) => T(M.target.checked)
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
                          disabled: A !== null,
                          onChange: (M) => z(M.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    ee.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !ee.pending && !!ee.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        ee.missing.map((M) => M.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: ne,
                            disabled: A !== null,
                            onChange: (M) => ue(M.target.checked ? a.revision : void 0)
                          }
                        ),
                        " ",
                        ee.draftLabel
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
                          onChange: (M) => z(M.target.checked)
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
                          value: v,
                          onChange: (M) => _(
                            M.target.value === "absolute" ? "absolute" : "relative"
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
                          style: dt,
                          value: N,
                          disabled: k === "prores_ks" || A !== null,
                          onChange: (M) => U(M.target.value === "mov" ? "mov" : "mp4"),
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
                          value: k,
                          disabled: A !== null,
                          onChange: (M) => C(
                            M.target.value
                          ),
                          children: Ua.map((M) => /* @__PURE__ */ e.jsx("option", { value: M.value, children: M.label }, M.value))
                        }
                      )
                    ] }),
                    k === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: V,
                          disabled: A !== null,
                          onChange: (M) => w(M.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !L && de.metrics.map((M) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                M.label,
                ": ",
                M.value
              ] }, M.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                de.fileName
              ] })
            ] }),
            (L && !J || Ie.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  L && !J && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  Ie.map((M, X) => /* @__PURE__ */ e.jsx("div", { children: M }, X))
                ]
              }
            ),
            L && !_e && /* @__PURE__ */ e.jsx(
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
            de.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: L ? "导出参数无效，请检查项目和所选格式。" : de.validationIssues.map((M, X) => /* @__PURE__ */ e.jsx("div", { children: M }, X))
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
                children: de.content
              }
            ),
            W && A !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: A, max: 100 }),
              " ",
              A,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: Q, onClick: Fe, children: Q ? "正在取消…" : "取消导出" })
            ] }),
            W && B && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: B.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: `badge ${B.audioSilent || !B.hasAudio ? "" : "badge-ok"}`,
                  "data-testid": "export-audio-status-badge",
                  style: B.audioSilent || !B.hasAudio ? { background: "rgba(251, 191, 36, 0.16)", color: "var(--accent-amber, #fbbf24)" } : void 0,
                  children: B.audioSilent || !B.hasAudio ? "静音导出" : typeof B.audioMeanVolumeDb == "number" && Number.isFinite(B.audioMeanVolumeDb) ? `有声 · ${B.audioMeanVolumeDb.toFixed(1)} dB` : "有声"
                }
              ) }),
              B.audioWarning && /* @__PURE__ */ e.jsx("p", { style: { margin: "6px 0 0", fontSize: 12, color: "var(--accent-amber, #fbbf24)" }, children: B.audioWarning }),
              /* @__PURE__ */ e.jsx("p", { children: B.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (B.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                B.durationSeconds.toFixed(2),
                " 秒 · ",
                B.width,
                " × ",
                B.height
              ] }),
              S?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                S?.revealExportedFile?.(B.outputPath).catch((M) => {
                  G({ ok: !1, code: "REVEAL_FAILED", message: M instanceof Error ? M.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              B.audioSilent && /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "badge",
                  "data-testid": "export-audio-status-badge",
                  style: { background: "rgba(248, 113, 113, 0.16)", color: "var(--accent-danger, #f87171)", marginRight: 8 },
                  children: "导出拦截 · 音轨静音"
                }
              ),
              B.message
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: ie ? /* @__PURE__ */ e.jsx("span", { role: "status", children: ie }) : L ? J ? "桌面端视频导出" : "离线导出方案" : `${de.title} (${de.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: W ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: K || !de.validationValid || A !== null,
                      onClick: () => void ze(),
                      children: [
                        "导出 ",
                        N.toUpperCase()
                      ]
                    }
                  ) : j && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !de.validationValid || R || me,
                      onClick: () => void Ee(),
                      children: L ? "生成离线导出方案" : `生成 ${f.toUpperCase()} 导出方案`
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
}, It = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Dt(a, i) {
  const t = i && Object.hasOwn(It, i) ? It[i] : void 0;
  return a === void 0 || a > 100 || !t ? "报价未知" : `$${a}/${t}`;
}
const Ha = [void 0, "video", "image", "audio", "3d"], st = { limit: 5, includePricing: !0 }, Ga = Object.entries(Yt).map(([a, i]) => `$${i.toFixed(2)}/s ${a}`).join(" · ");
function Rt({ endpointId: a }) {
  const i = pt(a);
  return i ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Ga }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      i !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Xt,
        "s 长镜头"
      ] }),
      (i === "reference-to-video" || i === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Za(a, i) {
  const t = i.endpointId;
  if (a.enabledModelIds.includes(t))
    return {
      enabledModelIds: a.enabledModelIds.filter((c) => c !== t),
      customFalEndpoints: a.customFalEndpoints.filter((c) => c.modelId !== t)
    };
  const d = Ot.some((c) => c.modelId === t) || a.customFalEndpoints.some((c) => c.modelId === t), x = {
    modelId: t,
    displayName: i.displayName,
    modality: i.modality,
    category: i.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: i.category === "image-to-video",
    ...i.unitPriceUsd !== void 0 ? { unitPriceUsd: i.unitPriceUsd } : {},
    pricingUnit: i.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Qt(i.unitPriceUsd, i.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: i.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...a.enabledModelIds, t],
    customFalEndpoints: d ? a.customFalEndpoints : [...a.customFalEndpoints, x]
  };
}
function Ka({ search: a, modelPool: i, updateModelPool: t }) {
  const [d, x] = n.useState(""), [c, l] = n.useState(st), [y, I] = n.useState(() => ({
    result: ot(st),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: j } = y, [S, f] = n.useState(!1);
  return n.useEffect(() => {
    let p = !0;
    const D = a ?? ot;
    return f(!0), Promise.resolve().then(() => D(c)).catch(() => ot(c)).then((T) => {
      p && (I((O) => {
        const z = !!c.cursor && O.result.source === T.source, v = new Set(z ? O.visitedCursors : []);
        c.cursor && v.add(c.cursor);
        const _ = new Map(z ? O.result.models.map((C) => [C.endpointId, C]) : []);
        for (const C of T.models.slice(0, c.limit ?? 10)) _.set(C.endpointId, C);
        const k = T.hasMore && T.nextCursor && !v.has(T.nextCursor) ? T.nextCursor : null;
        return {
          result: { ...T, models: [..._.values()], nextCursor: k, hasMore: k !== null },
          visitedCursors: v
        };
      }), f(!1));
    }), () => {
      p = !1;
    };
  }, [c, a]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (p) => {
      p.preventDefault(), l({ ...st, q: d.trim(), modality: c.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Ha.map((p) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${c.modality === p ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": c.modality === p,
          onClick: () => l({ ...st, q: d.trim(), modality: p }),
          children: p ? mt[p] : "全部"
        },
        p ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: d,
          onChange: (p) => x(p.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: S ? "正在搜索…" : j.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      j.models.map((p) => {
        const D = i.enabledModelIds.includes(p.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${p.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: p.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: p.endpointId, children: p.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: mt[p.modality] }),
            p.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: p.licenseType }),
            !pt(p.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Dt(p.unitPriceUsd, p.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Rt, { endpointId: p.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(Za(i, p)),
              children: D ? "移出" : "加入并启用"
            }
          )
        ] }) }, p.endpointId);
      }),
      !S && j.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    j.hasMore && j.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: S,
        onClick: () => l({ ...c, cursor: j.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function qa(a) {
  return a.ready ? "已就绪" : a.skillInstalled ? "仅 Skill 已装" : a.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Wa({ probe: a, copyText: i }) {
  const [t, d] = n.useState(0), [x, c] = n.useState(), [l, y] = n.useState();
  n.useEffect(() => {
    if (!a) return;
    let j = !0;
    return c(void 0), Promise.resolve().then(() => a()).then(
      (S) => {
        j && c(S.engines);
      },
      () => {
        j && c(null);
      }
    ), () => {
      j = !1;
    };
  }, [a, t]), n.useEffect(() => {
    if (!l) return;
    const j = setTimeout(() => y(void 0), 2e3);
    return () => clearTimeout(j);
  }, [l]);
  const I = async (j) => {
    let S = !1;
    try {
      i ? S = await i(j) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(j), S = !0);
    } catch {
    }
    y({ copied: S });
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
          disabled: x === void 0,
          onClick: () => d((j) => j + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !a && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    a && x === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    Jt.map((j) => {
      const S = a ? x?.find(({ engineId: f }) => f === j.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: j.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          a && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${S?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: S ? qa(S) : x === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void I(j.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, j.engineId);
    }),
    !x?.some(({ ready: j }) => j) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ea }),
    l && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${l.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: l.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const _t = [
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
}, ut = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", Ya = 6e4, Et = /* @__PURE__ */ new Set([
  "fal",
  "runway",
  "flux",
  "kling"
]);
function Xa(a, i) {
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
function Qa(a) {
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
function Is({
  open: a,
  locale: i,
  modelPoolConfig: t = ta,
  budgetGuard: d = Tt,
  costLedger: x = [],
  cycleSpentUsd: c,
  currentRunSpentUsd: l = 0,
  initialVaultRecords: y,
  initialEncryptionAvailable: I = !1,
  onClose: j,
  onUpdateModelPool: S,
  onUpdateBudgetGuard: f,
  onListVaultSecrets: p,
  onSearchFalModels: D,
  onProbeExternalCodeVideoEngines: T,
  onCopyText: O,
  onUpsertVaultSecret: z,
  onDeleteVaultSecret: v,
  onVerifyVaultSecret: _,
  onFetchVaultProviderBalance: k,
  onVaultRecordsChange: C,
  onOpenOrcaDiagnostics: V
}) {
  const [w, P] = n.useState("fal"), [U, A] = n.useState(y ?? []), [ae, Q] = n.useState(
    I
  ), [b, R] = n.useState(""), [H, ie] = n.useState(!1), [Z, B] = n.useState({}), [G, se] = n.useState(!1), [L, J] = n.useState(null), W = n.useRef(/* @__PURE__ */ new Set()), ee = n.useRef(U);
  ee.current = U;
  const ce = n.useRef({}), ue = n.useRef(
    /* @__PURE__ */ new Set()
  ), ne = n.useRef(!0), K = n.useRef(C);
  K.current = C;
  const N = !!(p && z), F = N && ae;
  n.useEffect(() => (ne.current = !0, () => {
    ne.current = !1, ue.current.clear();
  }), []);
  const he = (r) => {
    const $ = (ce.current[r] ?? 0) + 1;
    return ce.current[r] = $, $;
  }, te = (r, $) => {
    B((s) => {
      if (!!s[r] === $) return s;
      if (!$) {
        const h = { ...s };
        return delete h[r], h;
      }
      return { ...s, [r]: !0 };
    });
  }, [m, re] = n.useState(!1), [be, oe] = n.useState(""), [g, Y] = n.useState(""), [ve, q] = n.useState(
    "video"
  ), [me, ye] = n.useState("0.28"), [de, Ie] = n.useState(
    null
  ), [_e, Ee] = n.useState(
    d.runCostCapUsd.toFixed(2)
  ), [Fe, ze] = n.useState(
    d.projectCostCapUsd.toFixed(2)
  ), [M, X] = n.useState(
    d.cycleCostCapUsd.toFixed(2)
  ), [pe, ke] = n.useState(
    d.cyclePeriod
  ), [Ce, Se] = n.useState(null), [je, Ae] = n.useState(
    t.allowAllProviderModels === !1
  ), xe = t.allowAllProviderModels !== !1;
  n.useEffect(() => {
    Ae(!xe);
  }, [xe]), n.useEffect(() => {
    Ee(d.runCostCapUsd.toFixed(2)), ze(d.projectCostCapUsd.toFixed(2)), X(d.cycleCostCapUsd.toFixed(2)), ke(d.cyclePeriod);
  }, [
    d.runCostCapUsd,
    d.projectCostCapUsd,
    d.cycleCostCapUsd,
    d.cyclePeriod
  ]), n.useEffect(() => {
    if (!a) {
      se(!1), W.current.clear(), ue.current.clear();
      for (const $ of _t)
        he($.id);
      B({});
      return;
    }
    if (!p) {
      se(!0);
      return;
    }
    let r = !0;
    return se(!1), p().then(($) => {
      r && (Q($.encryptionAvailable), A($.records), K.current?.($.records));
    }).catch(() => {
    }).finally(() => {
      r && se(!0);
    }), () => {
      r = !1;
    };
  }, [a, p]);
  const Ne = (r, $) => {
    A((s) => {
      const h = s.find((u) => u.providerId === r), ge = $(h), o = ge ? [...s.filter((u) => u.providerId !== r), ge] : s.filter((u) => u.providerId !== r);
      return queueMicrotask(() => {
        K.current?.(o);
      }), o;
    });
  }, Ve = U.find(
    (r) => r.providerId === w
  ), He = Ve?.verifyStatus ?? "", Ge = Ve?.lastVerifiedAtIso ?? "";
  n.useEffect(() => {
    if (!a || !G || !k || !Et.has(w) || ue.current.has(w)) return;
    const r = ee.current.find(
      (u) => u.providerId === w
    );
    if (!r || r.verifyStatus !== "ok") return;
    const $ = r.lastBalance?.checkedAtIso ? Date.parse(r.lastBalance.checkedAtIso) : Number.NaN;
    if (!!r.lastBalance && Number.isFinite($) && Date.now() - $ <= Ya) return;
    const h = `${w}:${r.lastVerifiedAtIso ?? ""}`;
    if (W.current.has(h)) return;
    W.current.add(h);
    const ge = w, o = he(ge);
    te(ge, !0), Promise.resolve().then(() => k(ge)).then((u) => {
      if (!ne.current || ce.current[ge] !== o)
        return;
      const E = u.lastBalance ?? u.balance;
      Ne(ge, (le) => u.record ? u.record : le ? { ...le, lastBalance: E } : null);
    }).catch(() => {
    }).finally(() => {
      ne.current && ce.current[ge] === o && te(ge, !1);
    });
  }, [
    a,
    G,
    w,
    He,
    Ge,
    k
  ]);
  const Me = n.useMemo(
    () => aa(
      t.customFalEndpoints,
      Ot
    ),
    [t.customFalEndpoints]
  ), Be = n.useMemo(
    () => sa(x),
    [x]
  ), Ye = Math.max(c ?? 0, Be), Ue = n.useMemo(
    () => na({
      budgetGuard: d,
      runSpentUsd: l,
      projectSpentUsd: Be,
      cycleSpentUsd: Ye
    }),
    [d, l, Be, Ye]
  );
  if (!a) return null;
  const Te = U.find((r) => r.providerId === w) ?? null, Xe = async () => {
    if (!p) return;
    const r = await p();
    Q(r.encryptionAvailable), A(r.records), K.current?.(r.records);
  }, $e = async (r = w) => {
    if (!k || ue.current.has(r)) return;
    ue.current.add(r);
    const $ = ee.current.find(
      (h) => h.providerId === r
    );
    $ && W.current.add(
      `${r}:${$.lastVerifiedAtIso ?? ""}`
    );
    const s = he(r);
    te(r, !0);
    try {
      const h = await k(r);
      if (!ne.current || ce.current[r] !== s)
        return;
      const ge = h.lastBalance ?? h.balance;
      Ne(r, (o) => h.record ? h.record : o ? { ...o, lastBalance: ge } : null);
    } catch {
    } finally {
      ue.current.delete(r), ne.current && ce.current[r] === s && te(r, !1);
    }
  }, we = async () => {
    if (!F || !z) return;
    const r = b.trim();
    if (!r) {
      J("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    ie(!0), J(null);
    try {
      const $ = await z({
        providerId: w,
        rawApiKey: r
      });
      R(""), J($.messageZh), $.ok && $.record ? Ne($.record.providerId, () => $.record) : await Xe();
    } finally {
      ie(!1);
    }
  }, fe = async () => {
    if (!_) {
      J("当前预览环境未连接连通性测试通道。");
      return;
    }
    ie(!0), J(null);
    try {
      const r = await _(w);
      J(r.messageZh);
      const $ = r.record?.lastBalance ?? r.lastBalance;
      if (r.record) {
        const s = $ ? { ...r.record, lastBalance: $ } : r.record;
        Ne(s.providerId, () => s);
      } else
        await Xe();
      r.ok && !$ && k && Et.has(w) && await $e(w);
    } finally {
      ie(!1);
    }
  }, Qe = async () => {
    if (v) {
      ie(!0), J(null);
      try {
        await v(w), Ne(w, () => null), R(""), J(`已清除 ${w} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        ie(!1);
      }
    }
  }, Pe = (r) => {
    const s = t.enabledModelIds.includes(r) ? t.enabledModelIds.filter((h) => h !== r) : [...t.enabledModelIds, r];
    S({ enabledModelIds: s });
  }, Ze = () => {
    Ie(null);
    const r = be.trim().toLowerCase();
    if (!ia(r)) {
      Ie(
        `端点 ID 格式需为 ${ut}。`
      );
      return;
    }
    const $ = Number(me);
    if (!Number.isFinite($) || $ < 0 || $ > 100) {
      Ie("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const s = oa.parse({
      modelId: r,
      displayName: g.trim() || `自定义 · ${r}`,
      modality: ve,
      isCustomEndpoint: !0,
      supportsImageToVideo: ve === "video",
      estimatedUnitCostUsd: $,
      typicalLatencySec: ve === "video" ? 30 : 6,
      strengthTags: ve === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), h = [
      ...t.customFalEndpoints.filter(
        (o) => o.modelId !== s.modelId
      ),
      s
    ], ge = t.enabledModelIds.includes(s.modelId) ? t.enabledModelIds : [...t.enabledModelIds, s.modelId];
    S({
      customFalEndpoints: h,
      enabledModelIds: ge
    }), oe(""), Y(""), re(!1);
  }, Ke = (r) => {
    S(r === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : r === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, De = () => {
    const r = Number(_e), $ = Number(Fe), s = Number(M), h = la.safeParse({
      ...d,
      runCostCapUsd: r,
      projectCostCapUsd: $,
      cycleCostCapUsd: s,
      cyclePeriod: pe,
      autoFallbackToAskOnCap: !0
    });
    if (!h.success) {
      Se({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    f(h.data), Se({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${h.data.runCostCapUsd.toFixed(2)} / 工程 $${h.data.projectCostCapUsd.toFixed(2)} / ${ct[h.data.cyclePeriod]} $${h.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, qe = t.defaultDispatchMode === "single" ? "single" : t.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Re = [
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
                      className: `ovs-vault-hw-badge ${F ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: N ? ae ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                N && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: _t.map((r) => {
                    const $ = U.find((s) => s.providerId === r.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": w === r.id,
                        "data-testid": `vault-provider-tab-${r.id}`,
                        className: `ovs-provider-tab ${w === r.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          P(r.id), R(""), J(null);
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
                    const r = Xa(
                      w,
                      Te
                    ), $ = !!Z[w], s = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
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
                          disabled: !k || H || $,
                          onClick: () => void $e(),
                          children: "刷新余额"
                        }
                      )
                    ] });
                    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      Te ? /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-vault-stored-row",
                          "data-testid": `vault-stored-record-${Te.providerId}`,
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                              /* @__PURE__ */ e.jsx(
                                "code",
                                {
                                  className: "ovs-masked-key-preview",
                                  "data-testid": "vault-masked-preview",
                                  children: Te.maskedPreview
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: Te.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-status-cluster", children: [
                              (() => {
                                const h = Qa(
                                  Te.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${h.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: h.text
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
                      Te?.lastBalance?.status === "permission_required" && r.hintZh && /* @__PURE__ */ e.jsx(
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
                        value: b,
                        disabled: !F || H,
                        onChange: (r) => R(r.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !F || H,
                        onClick: () => void we(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !_ || H,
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
                        disabled: !v || H || !Te,
                        onClick: () => void Qe(),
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
                          "aria-pressed": xe,
                          className: `ovs-mode-pill ${xe ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => S({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !xe,
                          className: `ovs-mode-pill ${xe ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => S({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                xe && /* @__PURE__ */ e.jsx(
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
                        onChange: (r) => S({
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
                    open: je,
                    onToggle: (r) => Ae(r.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        Me.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Me.map((r) => {
                        const $ = pt(r.modelId), s = t.enabledModelIds.includes(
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
                                  onChange: () => Pe(r.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: r.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    mt[r.modality],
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
                                    Dt(
                                      r.unitPriceUsd ?? r.estimatedUnitCostUsd ?? void 0,
                                      r.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    r.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Rt, { endpointId: r.modelId })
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
                      "aria-label": `添加自定义模型：${ut}`,
                      onClick: () => {
                        re((r) => !r), Ie(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: xe ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
                ] }),
                m && /* @__PURE__ */ e.jsxs(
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
                          value: be,
                          onChange: (r) => oe(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: g,
                          onChange: (r) => Y(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: ve,
                          onChange: (r) => q(r.target.value),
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
                          value: me,
                          onChange: (r) => ye(r.target.value)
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
                      de && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: de })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Ka,
            {
              search: D,
              modelPool: t,
              updateModelPool: S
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
                          onClick: () => ke(r),
                          children: ct[r]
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
                        value: _e,
                        onChange: (r) => Ee(r.target.value)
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
                        value: Fe,
                        onChange: (r) => ze(r.target.value)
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
                        value: M,
                        onChange: (r) => X(r.target.value)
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
                Ce && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Ce.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Ce.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Re.map(({ key: r, labelZh: $, usage: s }) => {
                  const h = Math.min(100, Math.round(s.ratio * 100));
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
                            style: { width: `${h}%` }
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
          /* @__PURE__ */ e.jsx(Wa, { probe: T, copyText: O }),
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
function _s({
  open: a,
  locale: i,
  discoveredBots: t,
  defaultResponderBotId: d,
  probeDurationMs: x,
  refreshing: c = !1,
  statusMessage: l = null,
  statusTone: y = "info",
  handoffPromptText: I = null,
  autoExpandPrompt: j = !1,
  hostOffline: S = !1,
  mcpInstallFailedBotIds: f,
  onClose: p,
  onRefresh: D,
  onAuthorizeBot: T,
  onEnsureBotVideoStudioMcp: O,
  onSetDefaultLead: z,
  onProposeNewBot: v,
  onCopyPrompt: _,
  onOpenRoleSoulEditor: k
}) {
  const [C, V] = n.useState(!1), [w, P] = n.useState(!1), [U, A] = n.useState(j), [ae, Q] = n.useState(j);
  j && !ae ? (Q(!0), A(!0)) : !j && ae && Q(!1);
  const [b, R] = n.useState("idle"), [H, ie] = n.useState("VideoDirectorBot"), [Z, B] = n.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  ), G = n.useRef(/* @__PURE__ */ new Set()), [se, L] = n.useState(
    () => /* @__PURE__ */ new Set()
  ), J = f instanceof Set ? f : new Set(f ?? []), W = (m) => {
    if (G.current.has(m.botId))
      return;
    const re = m.isRemoteHost && m.server?.serverTargetKind === "server" && m.server.on ? m.server.on : "local";
    if (!O) {
      T(m.botId, "bind", !0);
      return;
    }
    G.current.add(m.botId), L(new Set(G.current)), Promise.resolve(O(m.botId, re)).finally(
      () => {
        G.current.delete(m.botId), L(new Set(G.current));
      }
    );
  };
  if (n.useEffect(() => {
    R("idle");
  }, [I]), !a) return null;
  const ee = Array.isArray(t) ? t : [], ce = ee.filter((m) => m.origin === "orca_real_bot"), ue = ce.filter(
    (m) => m.linkState === "linked_ready" || m.linkState === "needs_mcp_setup"
  ), ne = ce.filter(
    (m) => m.linkState === "capable_unbound"
  ), K = ce.filter(
    (m) => m.linkState === "unrelated_hidden"
  ), N = ee.filter(
    (m) => m.origin === "builtin_local_perspective"
  ), F = (m) => {
    m.preventDefault();
    const re = H.trim(), be = Z.trim();
    !re || !be || (R("idle"), v(re, be));
  }, he = async () => {
    if (!I || !_) return;
    let m = !1;
    try {
      m = !!await _(I);
    } catch {
      m = !1;
    }
    m ? R("copied") : (R("failed"), A(!0));
  }, te = (m) => {
    const re = m.hostLabel ?? (m.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${m.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${m.botId}`,
        children: re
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
                disabled: c,
                onClick: D,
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
                onClick: p,
                children: "×"
              }
            )
          ] })
        ] }),
        l && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${y}`,
            role: y === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": y,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: l }),
              I && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": U,
                    onClick: () => A((m) => !m),
                    children: U ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                U && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: I
                    }
                  ),
                  _ && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: b === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": b,
                      onClick: () => {
                        he();
                      },
                      children: b === "copied" ? "已重新复制 ✓" : b === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: ue.length })
                ] }),
                ue.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: N.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ue.map((m) => {
                  const re = m.botId === d, be = J.has(m.botId), oe = S || m.linkState === "needs_mcp_setup" || be, g = se.has(m.botId), Y = m.linkState === "linked_ready" && !m.paused && !oe;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${m.botId}`,
                      "data-link-state": m.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Y ? "dot-ok" : m.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: m.displayName }),
                              te(m),
                              re && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              m.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              !oe && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-signal-tag",
                                  "data-testid": `manage-bot-mcp-ready-${m.botId}`,
                                  children: "视频工具 MCP 已自动就绪"
                                }
                              ),
                              oe && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-state-badge ovs-state-error",
                                  "data-testid": `manage-bot-mcp-failed-${m.botId}`,
                                  children: S ? "主机离线 · MCP 待重装" : "MCP 安装未就绪"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          m.linkState === "linked_ready" && !re && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${m.botId}`,
                              onClick: () => z(m.botId),
                              children: "设为默认"
                            }
                          ),
                          oe && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-reinstall-mcp-${m.botId}`,
                              disabled: g,
                              onClick: () => W(m),
                              children: g ? "重装中…" : "重装 MCP"
                            }
                          ),
                          k && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${m.botId}`,
                              onClick: () => k(m.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${m.botId}`,
                              onClick: () => T(m.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    m.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: ne.length })
                ] }),
                ne.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ne.map((m) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${m.botId}`,
                    "data-link-state": m.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: m.displayName }),
                            te(m),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: m.signals.hasVideoStudioMcp ? "视频工具已就绪" : m.signals.installedOvsSkills.length > 0 ? `含 ${m.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${m.botId}`,
                          onClick: () => T(
                            m.botId,
                            "bind",
                            !m.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  m.botId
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
                    "aria-expanded": C,
                    onClick: () => V((m) => !m),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        K.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: C ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                C && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: K.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : K.map((m) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${m.botId}`,
                        "data-link-state": m.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: m.displayName }),
                                te(m),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${m.botId}`,
                              onClick: () => T(m.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      m.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: w ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: F,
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
                    onChange: (m) => ie(m.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: Z,
                    onChange: (m) => B(m.target.value)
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
                    onClick: () => P(!1),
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
              onClick: () => P(!0),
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
const Ja = Object.freeze([]), Mt = Object.freeze({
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
function es(a) {
  return a.hasVideoStudioMcp || a.installedOvsSkills.length > 0 || !!a.soulCapabilityTag || a.linkState === "linked_ready" || a.linkState === "capable_unbound" || a.linkState === "needs_mcp_setup";
}
function ts(a) {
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
  const d = new Set(i), x = a.filter((c) => d.has(c.botId));
  return x.find((c) => c.hasVideoStudioMcp)?.botId ?? x[0]?.botId ?? i[0] ?? "";
}
function nt(a) {
  return a.filter((i) => !i.isRemoteHost && es(i)).map((i) => i.botId);
}
function Es({
  open: a,
  initialTab: i = "import-group",
  locale: t,
  provisioningMode: d,
  existingGroups: x,
  discoveredBots: c = Ja,
  loadingGroups: l = !1,
  busy: y = !1,
  provisioningResult: I = null,
  statusMessage: j = null,
  statusTone: S = "info",
  errorMessage: f = null,
  autoExpandPrompt: p = !1,
  onClose: D,
  onRefreshGroups: T,
  onImportGroup: O,
  onProvisionTemplate: z,
  onRefreshTemplateStatus: v,
  onCopyGuidedSetup: _
}) {
  const k = n.useMemo(
    () => x.filter((o) => o.groupKind !== "custom_bots"),
    [x]
  ), C = n.useMemo(() => {
    const o = /* @__PURE__ */ new Map();
    for (const u of c)
      u.origin === "orca_real_bot" && !o.has(u.botId) && o.set(u.botId, ts(u));
    for (const u of x)
      for (const E of u.members)
        o.has(E.botId) || o.set(E.botId, E);
    return Array.from(o.values());
  }, [c, x]), V = k.length > 0, w = k.find((o) => o.isVideoStudioCapable !== !1) ?? k[0] ?? null, [P, U] = n.useState(i), [A, ae] = n.useState(
    () => V ? "orca-group" : "custom-bots"
  ), [Q, b] = n.useState(!1), [R, H] = n.useState("all"), [ie, Z] = n.useState(
    () => w?.groupId ?? ""
  ), [B, G] = n.useState(
    () => V && w ? w.members.map((o) => o.botId) : nt(C)
  ), [se, L] = n.useState(() => {
    const o = V && w ? w.members.map((E) => E.botId) : nt(C), u = V && w ? w.members : C;
    return Le(u, o, "");
  }), [J, W] = n.useState(!1), [ee, ce] = n.useState(""), [ue, ne] = n.useState("ai-ad-4bot-crew"), K = n.useMemo(
    () => et.find(
      (o) => o.templateId === ue
    ) ?? et[0],
    [ue]
  ), [N, F] = n.useState(
    K.defaultGroupName
  ), [he, te] = n.useState(""), [m, re] = n.useState(
    () => K.members.map((o) => o.roleKey)
  ), [be, oe] = n.useState(
    () => Object.fromEntries(
      K.members.map((o) => [o.roleKey, o.defaultName])
    )
  ), [g, Y] = n.useState(
    () => K.members.find((o) => o.isDefaultLead)?.roleKey ?? K.members[0].roleKey
  ), [ve, q] = n.useState(!1), [me, ye] = n.useState(p), [de, Ie] = n.useState(p);
  p && !de ? (Ie(!0), ye(!0)) : !p && de && Ie(!1);
  const [_e, Ee] = n.useState(
    "idle"
  );
  n.useEffect(() => {
    a && (U(i), b(!1));
  }, [a, i]);
  const Fe = n.useMemo(() => {
    const o = k.map((E) => `${E.groupId}:${E.members.map((le) => le.botId).join(",")}`).join("|"), u = C.map((E) => E.botId).join(",");
    return `${o}::${u}`;
  }, [k, C]);
  n.useEffect(() => {
    if (!Q) {
      const o = k.length > 0 ? "orca-group" : "custom-bots";
      if (ae(o), o === "orca-group") {
        const u = k.find((E) => E.groupId === ie) ?? k.find((E) => E.isVideoStudioCapable !== !1) ?? k[0];
        if (u) {
          Z(u.groupId);
          const E = u.members.map((le) => le.botId);
          G(E), L(
            (le) => Le(u.members, E, le)
          );
        }
      } else {
        const u = nt(C);
        G(u), L(
          (E) => Le(C, u, E)
        );
      }
    }
  }, [Fe, Q]);
  const ze = (o) => {
    const u = et.find(
      (E) => E.templateId === o
    );
    u && (ne(u.templateId), F(u.defaultGroupName), re(u.members.map((E) => E.roleKey)), oe(
      Object.fromEntries(u.members.map((E) => [E.roleKey, E.defaultName]))
    ), Y(
      u.members.find((E) => E.isDefaultLead)?.roleKey ?? u.members[0].roleKey
    ), Ee("idle"));
  }, M = (o) => {
    re((u) => {
      if (u.includes(o)) {
        if (u.length <= 1) return u;
        const E = u.filter((le) => le !== o);
        return g === o && E[0] && Y(E[0]), E;
      }
      return [...u, o];
    });
  };
  if (!a) return null;
  const X = k.filter(
    (o) => o.isVideoStudioCapable !== !1
  ), pe = k.filter(
    (o) => o.isVideoStudioCapable === !1
  ), ke = ee.trim().toLowerCase(), Ce = ke ? pe.map((o) => ({
    ...o,
    members: o.members.filter(
      (u) => u.displayName.toLowerCase().includes(ke) || u.specialtySummary.toLowerCase().includes(ke)
    )
  })).filter(
    (o) => o.name.toLowerCase().includes(ke) || o.members.length > 0
  ) : pe, Se = X.length > 0 ? J ? [...X, ...Ce] : X : J ? Ce : [], je = Se.find((o) => o.groupId === ie) ?? Se[0] ?? null, Ae = (o) => {
    if (b(!0), ae(o), o === "custom-bots") {
      const u = nt(C);
      G(u), L(Le(C, u, ""));
    } else if (je) {
      const u = je.members.map((E) => E.botId);
      G(u), L(Le(je.members, u, ""));
    }
  }, xe = (o) => {
    Z(o.groupId);
    const u = o.members.map((E) => E.botId);
    G(u), L(Le(o.members, u, ""));
  }, Ne = A === "orca-group" ? je?.members ?? [] : C, Ve = A === "custom-bots" && R === "local" ? C.filter((o) => !o.isRemoteHost) : Ne, He = new Set(B), Ge = Ne.filter(
    (o) => He.has(o.botId)
  ), Me = Ge.length, Be = Ne.length, Ye = Ne.some((o) => !o.isRemoteHost), Ue = Ne.some((o) => o.isRemoteHost === !0), Te = Ye && Ue, Xe = (o) => {
    G((u) => {
      const E = u.includes(o), le = E ? u.filter((Je) => Je !== o) : [...u, o];
      return E && se === o ? L(Le(Ne, le, "")) : !E && !se && L(o), le;
    });
  }, $e = (o) => {
    G((u) => u.includes(o) ? u : [...u, o]), L(o);
  }, we = () => {
    const o = Ve.map((u) => u.botId);
    G((u) => {
      const E = Array.from(/* @__PURE__ */ new Set([...u, ...o]));
      return L(
        (le) => Le(Ne, E, le)
      ), E;
    });
  }, fe = () => {
    G([]), L("");
  }, Qe = () => {
    const o = Ne.filter((u) => !u.isRemoteHost).map((u) => u.botId);
    G(o), L(
      (u) => Le(Ne, o, u)
    );
  }, Pe = () => {
    if (Me === 0) return;
    const o = Ge.map((E) => E.botId), u = se && o.includes(se) ? se : o[0] ?? null;
    if (A === "orca-group" && je) {
      O({
        groupId: je.groupId,
        groupName: je.name,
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
    for (const E of m) {
      const le = (be[E] ?? "").trim();
      le && (o[E] = le);
    }
    const u = he.trim();
    Ee("idle"), z({
      templateId: K.templateId,
      groupName: N.trim() || K.defaultGroupName,
      selectedRoleKeys: [...m],
      memberNameOverrides: o,
      defaultLeadRoleKey: g,
      ...u ? { worktreeSelector: u } : {}
    });
  }, Ke = () => {
    const o = K.members.filter((u) => m.includes(u.roleKey)).map((u) => ({
      roleKey: u.roleKey,
      requestedName: (be[u.roleKey] ?? u.defaultName).trim(),
      isDefaultLead: u.roleKey === g
    }));
    v({
      templateId: K.templateId,
      groupName: N.trim() || K.defaultGroupName,
      memberRequests: o
    });
  }, De = I?.botPromptText ?? I?.guidedGroupSetupPayload?.starterPromptZh ?? null, qe = async () => {
    if (!De || !_) return;
    let o = !1;
    try {
      o = !!await _(De);
    } catch {
      o = !1;
    }
    o ? Ee("copied") : (Ee("failed"), ye(!0));
  }, Re = I?.memberStatuses ?? [], r = Re.filter(
    (o) => o.state === "ready_linked" || o.state === "created_missing_mcp"
  ).length, $ = Re.length, s = k.length === 0 && C.length === 0, h = y ? "正在接入本工程…" : A === "orca-group" && je ? `导入「${je.name}」（${Me} 位成员）` : `接入已选 ${Me} 位 Bot`, ge = (o) => /* @__PURE__ */ e.jsxs(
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
                onClick: we,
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
            Te && /* @__PURE__ */ e.jsx(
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
            Me,
            " / ",
            Be,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ve.map((u) => {
          const E = He.has(u.botId), le = E && u.botId === se, Je = u.hostLabel ?? (u.isRemoteHost ? "远端主机" : "本机");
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
                    className: `ovs-crown-btn ${le ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${u.botId}`,
                    "aria-pressed": le,
                    onClick: () => $e(u.botId),
                    children: le ? "★ 默认负责人" : "☆ 设为默认"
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
              "aria-selected": P === "import-group",
              className: `ovs-wizard-tab-btn ${P === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": P === "create-template",
              className: `ovs-wizard-tab-btn ${P === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => U("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        j && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${S}`,
            role: S === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": S,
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
        P === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          onClick: () => Ae("orca-group"),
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
                          onClick: () => Ae("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  A === "orca-group" && pe.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    J && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: ee,
                        onChange: (o) => ce(o.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": J,
                        onClick: () => W((o) => !o),
                        children: J ? "收起其他项目群组" : `展开其他项目群组 (${pe.length})`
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
                            onClick: () => H("local"),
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
                            onClick: () => H("all"),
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
                        onClick: () => U("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : A === "orca-group" ? Se.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                    children: Se.map((o) => {
                      const u = je?.groupId === o.groupId, E = o.hostLabel ?? (o.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${u ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${o.groupId}`,
                          "aria-pressed": u,
                          onClick: () => xe(o),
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
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: o.members.map((le) => le.displayName).join(" · ") })
                          ]
                        },
                        o.groupId
                      );
                    })
                  }
                ),
                je && ge(`成员勾选：${je.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: y || !je || Me === 0,
                    onClick: Pe,
                    children: h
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
                    disabled: y || Me === 0,
                    onClick: Pe,
                    children: h
                  }
                ) })
              ] })
            ]
          }
        ),
        P === "create-template" && /* @__PURE__ */ e.jsxs(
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
                    const u = o.templateId === K.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${u ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${o.templateId}`,
                        "aria-pressed": u,
                        onClick: () => ze(o.templateId),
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
                  "aria-expanded": ve,
                  onClick: () => q((o) => !o),
                  children: ve ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              ve && /* @__PURE__ */ e.jsxs(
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
                            value: N,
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
                            value: he,
                            onChange: (o) => te(o.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: K.members.map((o) => {
                      const u = m.includes(o.roleKey), E = o.roleKey === g;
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
                                onChange: () => M(o.roleKey)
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
                                    value: be[o.roleKey] ?? o.defaultName,
                                    onChange: (le) => oe((Je) => ({
                                      ...Je,
                                      [o.roleKey]: le.target.value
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
                                    onClick: () => Y(o.roleKey),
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
                    disabled: y || m.length === 0,
                    onClick: Ze,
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
                    onClick: Ke,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              Re.length > 0 && /* @__PURE__ */ e.jsxs(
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
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Re.map((o) => {
                      const u = Mt[o.state] ?? Mt.awaiting_bot_chat_handoff;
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
              De && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": me,
                    onClick: () => ye((o) => !o),
                    children: me ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                me && /* @__PURE__ */ e.jsxs(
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
                          className: _e === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": _e,
                          onClick: () => {
                            qe();
                          },
                          children: _e === "copied" ? "已重新复制 ✓" : _e === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Ms({
  open: a,
  locale: i,
  initialTab: t = "soul",
  bots: d,
  activeBotId: x = null,
  environmentId: c = "local",
  initialSoulState: l = null,
  onClose: y,
  onReadLocalBotSoul: I,
  onSaveLocalBotSoul: j,
  onMutateBotTools: S,
  onCreateClientHostedTeam: f
}) {
  const [p, D] = n.useState(t), [T, O] = n.useState(
    x ?? d[0]?.botId ?? ""
  ), [z, v] = n.useState(
    l
  ), [_, k] = n.useState(
    l?.editableBody ?? ""
  ), [C, V] = n.useState(
    l?.installedSkills ?? []
  ), [w, P] = n.useState(
    l?.hasVideoStudioMcp ?? !1
  ), [U, A] = n.useState(!1), [ae, Q] = n.useState(null), [b, R] = n.useState(null), [H, ie] = n.useState("OVS 创作团队"), [Z, B] = n.useState("ovs-creative-team"), [G, se] = n.useState("video-director"), [L, J] = n.useState("分镜导演"), [W, ee] = n.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (n.useEffect(() => {
    D(t);
  }, [t]), n.useEffect(() => {
    x && O(x);
  }, [x]), n.useEffect(() => {
    if (!(!a || p !== "soul" || !T || !I)) {
      if (l && l.botId === T) {
        v(l), k(l.editableBody), V(l.installedSkills), P(l.hasVideoStudioMcp);
        return;
      }
      A(!0), R(null), I({ botId: T, environmentId: c }).then((N) => {
        v(N), k(N.editableBody), V(N.installedSkills), P(N.hasVideoStudioMcp), !N.ok && N.error && R(N.error);
      }).catch((N) => {
        R(N instanceof Error ? N.message : String(N));
      }).finally(() => A(!1));
    }
  }, [a, p, T, c, I, l]), !a) return null;
  const ce = tt(_), ue = async (N) => {
    if (N.preventDefault(), R(null), Q(null), ce) {
      R(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (at(_) || gt(_)) {
      R(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!z || !j)) {
      A(!0);
      try {
        const F = await j({
          botId: z.botId,
          editableBody: _,
          expectedRedLinesSha256: z.redLinesSha256,
          enabledSkills: C
        });
        F.ok ? Q(F.messageZh) : R(F.messageZh);
      } catch (F) {
        R(F instanceof Error ? F.message : String(F));
      } finally {
        A(!1);
      }
    }
  }, ne = async () => {
    if (!(!T || !S)) {
      A(!0), R(null), Q(null);
      try {
        const F = await S({
          environmentId: c,
          botId: T,
          action: w ? "rm" : "add",
          toolName: "video-studio"
        });
        F.ok ? (P(F.hasVideoStudioMcp), Q(F.messageZh)) : R(F.messageZh);
      } catch (N) {
        R(N instanceof Error ? N.message : String(N));
      } finally {
        A(!1);
      }
    }
  }, K = async (N) => {
    if (N.preventDefault(), R(null), Q(null), tt(H) || tt(L) || tt(W)) {
      R("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (at(H) || at(L) || at(W) || gt(W)) {
      R("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (f) {
      A(!0);
      try {
        const F = await f({
          teamId: Z.trim(),
          teamName: H.trim(),
          environmentId: c,
          roles: [
            {
              roleSlug: G.trim(),
              displayName: L.trim(),
              purpose: W.trim(),
              skills: vt.map((he) => he.skillId)
            }
          ]
        });
        F.ok ? Q(F.messageZh) : R(F.error ?? F.messageZh);
      } catch (F) {
        R(F instanceof Error ? F.message : String(F));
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
              "aria-selected": p === "soul",
              className: `ovs-import-mode-btn ${p === "soul" ? "ovs-import-mode-active" : ""}`,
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
              "aria-selected": p === "create_team",
              className: `ovs-import-mode-btn ${p === "create_team" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-create-team",
              onClick: () => D("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        ae && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: ae }),
        b && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: b }),
        p === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (N) => void ue(N), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: T,
                onChange: (N) => O(N.target.value),
                children: d.map((N) => /* @__PURE__ */ e.jsxs("option", { value: N.botId, children: [
                  N.displayName,
                  " (",
                  N.botId,
                  ")"
                ] }, N.botId))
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
                disabled: U || !S,
                onClick: () => void ne(),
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
                value: _,
                onChange: (N) => k(N.target.value)
              }
            )
          ] }),
          ce && /* @__PURE__ */ e.jsx(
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
              /* @__PURE__ */ e.jsx("code", { children: z?.redLinesSha256.slice(0, 12) || "—" })
            ] }),
            /* @__PURE__ */ e.jsx("pre", { className: "ovs-guided-prompt-pre", children: z?.lockedRedLines || "（当前 SOUL.md 未声明 ## Red Lines 区块）" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-skills-grid", "data-testid": "soul-skills-toggles", children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Video Studio 技能开关" }),
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: vt.map((N) => {
              const F = C.includes(N.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: F,
                    onChange: (he) => {
                      V(
                        (te) => he.target.checked ? [.../* @__PURE__ */ new Set([...te, N.skillId])] : te.filter((m) => m !== N.skillId)
                      );
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: N.name })
              ] }, N.skillId);
            }) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "soul-save-btn",
              disabled: U || ce || !z?.ok,
              children: U ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (N) => void K(N), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: H,
                onChange: (N) => ie(N.target.value)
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
                value: Z,
                onChange: (N) => B(N.target.value)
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
                value: G,
                onChange: (N) => se(N.target.value)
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
                onChange: (N) => J(N.target.value)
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
                onChange: (N) => ee(N.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: U || !f,
              children: U ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function as(a) {
  return ra[a === "director-bot" || a === "visual-grade-bot" || a === "audio-beat-bot" || a === "edit-export-bot" ? a : "director-bot"];
}
function Ts({
  open: a,
  locale: i,
  pendingPatches: t,
  pendingNeedsMeCards: d,
  activeExecutionPlan: x,
  conflictSessions: c,
  autoApprovePolicy: l,
  conflictAuditLog: y,
  rolledBackAuditIds: I,
  activeComparePatchId: j,
  activeCompareCandidateId: S,
  pendingNeedsMeDecisionIds: f,
  onClose: p,
  onAcceptPatch: D,
  onRejectPatch: T,
  onToggleComparePatch: O,
  onSelectNeedsMeOption: z,
  onFreeformNeedsMeReply: v,
  onToggleSplitCompareCandidate: _,
  onToggleAutoApprovePolicy: k,
  onRollbackConflictAudit: C
}) {
  if (!a) return null;
  const V = new Set(I), w = [...y].reverse().find((P) => !V.has(P.auditId));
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
              onClick: p,
              children: "×"
            }
          )
        ] }),
        d.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: d.map((P) => {
              const U = P.conflictId ? c.find((A) => A.conflictId === P.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                xa,
                {
                  locale: i,
                  card: P,
                  activePlan: x,
                  conflictSession: U,
                  autoApprovePolicy: l,
                  conflictAuditLog: y,
                  rolledBackAuditIds: I,
                  activeCompareCandidateId: S,
                  actionPending: !!f?.has(P.decisionId),
                  onSelectOption: z,
                  onFreeformReply: v,
                  onToggleSplitComparePatch: _,
                  onToggleAutoApprovePolicy: k,
                  onRollbackConflictAudit: C
                },
                P.decisionId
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
                  onClick: () => C(w.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        t.length === 0 && d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: t.map((P) => {
          const U = as(P.authorBotId), A = j === P.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${P.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: P.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${P.patchId}`,
                      onClick: () => D(P.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${A ? "aio-btn-active" : ""}`,
                      onClick: () => O(P.patchId),
                      children: A ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => T(P.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            P.patchId
          );
        }) })
      ]
    }
  );
}
export {
  xs as A,
  vs as C,
  ps as D,
  ws as E,
  ks as G,
  ms as I,
  fs as M,
  Cs as O,
  Ts as P,
  Ss as S,
  Ms as T,
  St as W,
  js as a,
  Ns as b,
  gs as c,
  hs as d,
  cs as e,
  us as f,
  bs as g,
  ys as h,
  Is as i,
  _s as j,
  Es as k,
  za as l,
  ds as m,
  rs as s
};
