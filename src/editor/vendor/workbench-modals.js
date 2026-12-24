/* Bundled offline from IcestoneTech/video-studio-core@14d7b6911b82eefa63ad43d89b2c0048de8ee8be (@ovs/workbench-ui) */
import { aj as zt, ak as Lt, al as Bt, am as Ut, an as Vt, ao as Ht, a1 as bt, ap as it, ab as At, MATH_EXPLAINER_TEMPLATES as xt, aq as Gt, x as Zt, getMathExplainerTemplate as vt, ar as Kt, as as qt, getProjectTimelines as Wt, getActiveTimelineId as Yt, y as Xt, at as Qt, au as ht, av as Jt, aw as ot, ax as $t, ay as ea, az as ta, aA as aa, ah as sa, ai as na, a7 as ia, aB as oa, aC as la, aD as ra, aE as da, aF as et, containsPlaintextApiCredential as tt, DEFAULT_BUILTIN_OVS_SKILLS as gt, hasRedLinesHeading as at, hasUnclosedCodeFence as jt, _ as ca } from "./core-schema.js";
import { g as ua, G as lt, u as ma, c as pa, f as ha, b as ba, a as xa, S as va, N as ga } from "./workbench-components.js";
import { r as n, j as e } from "./react-vendor.js";
import { o as Rt, s as Ae, a as Nt, d as ja, n as Na } from "./zod-vendor.js";
import { o as rt, M as ft, P as yt, j as Ct, l as fa, n as ya } from "./ovs-engines.js";
const kt = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], Ca = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, ka = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function Sa(a) {
  return Lt(a) || Ca.test(a);
}
const wa = Rt({
  timecode: Ae().trim().min(1).max(40).optional(),
  label: Ae().trim().min(1).max(240)
}).strict(), Ia = Rt({
  title: Ae().trim().min(1).max(160),
  lutLabel: Ae().trim().min(1).max(120).optional(),
  lutId: Ae().trim().min(1).max(80).optional(),
  bpm: Na().finite().positive().max(300).optional(),
  pacing: Ae().trim().min(1).max(120).optional(),
  budgetLabel: Ae().trim().min(1).max(80).optional(),
  hook0to3s: Ae().trim().min(1).max(400),
  midBeats: Nt(ja([Ae().trim().min(1).max(240), wa])).max(12).optional(),
  ctaEndcard: Ae().trim().min(1).max(240).optional(),
  activeSimPreferences: Nt(Ae().trim().min(1).max(160)).max(5).optional(),
  scopeTag: Ae().trim().min(1).max(80).optional()
}).strict();
function _a(a) {
  let i;
  try {
    i = JSON.parse(a);
  } catch {
    return null;
  }
  if (!i || typeof i != "object" || Array.isArray(i))
    return null;
  const t = i, d = t.budgetLabel ?? (typeof t.budgetUsd == "number" && Number.isFinite(t.budgetUsd) ? `$${t.budgetUsd.toFixed(2)}` : typeof t.budget == "number" && Number.isFinite(t.budget) ? `$${t.budget.toFixed(2)}` : t.budget), v = {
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
  }, c = Ia.safeParse(v);
  return c.success ? c.data : null;
}
function Ea(a) {
  if (typeof a != "string") return;
  const i = a.trim();
  return ka.test(i) ? i : void 0;
}
function dt(a, i) {
  if (typeof a != "string") return;
  const t = a.trim();
  return t.length > 0 && t.length <= i ? t : void 0;
}
function Ma(a) {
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
  ), v = Ea(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), c = dt(t.videoPath, 4096), l = dt(t.scopeTag, 80);
  let g = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    g = t.report;
  else {
    const {
      contactSheetPngPath: j,
      contactSheetPreviewDataUrl: C,
      previewDataUrl: w,
      videoPath: p,
      scopeTag: A,
      ...O
    } = t;
    g = O;
  }
  const S = zt.safeParse(g);
  return S.success ? {
    report: S.data,
    ...d ? { contactSheetPngPath: d } : {},
    ...v ? { contactSheetPreviewDataUrl: v } : {},
    ...c ? { videoPath: c } : {},
    ...l ? { scopeTag: l } : {}
  } : null;
}
const Oa = /^\s*```ovs-treatment\s*$/, Ta = /^\s*```ovs-aesthetic-report\s*$/, Aa = /^\s*```\s*$/;
function ds(a) {
  const i = a.split(/\r\n?|\n/), t = [];
  let d = [];
  const v = () => {
    const l = d.join(`
`);
    d = [], l.trim().length > 0 && t.push({ kind: "markdown", text: l });
  };
  let c = 0;
  for (; c < i.length; ) {
    const l = i[c], g = Oa.test(l), S = !g && Ta.test(l);
    if (!g && !S) {
      d.push(l), c += 1;
      continue;
    }
    const j = c, C = [];
    c += 1;
    let w = !1;
    for (; c < i.length; ) {
      if (Aa.test(i[c])) {
        w = !0, c += 1;
        break;
      }
      C.push(i[c]), c += 1;
    }
    if (!w) {
      d.push(...i.slice(j, c));
      continue;
    }
    const p = C.join(`
`);
    if (g) {
      const A = _a(p);
      if (A) {
        v(), t.push({
          kind: "treatment",
          rawBlock: p,
          data: A
        });
        continue;
      }
    } else {
      const A = Ma(p);
      if (A) {
        v(), t.push({
          kind: "aesthetic-report",
          rawBlock: p,
          data: A
        });
        continue;
      }
    }
    d.push(...i.slice(j, c));
  }
  return v(), t;
}
function cs(a) {
  const i = a.filter((d) => d.status === "ADOPTED").slice(0, Bt);
  return i.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${i.map(
    (d) => `- [${d.scopeTag}] ${d.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function us(a) {
  return Ut(a);
}
function ms(a, i) {
  return Vt(a, i);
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
  const d = Math.max(1, Math.min(30, a)), v = Math.max(60, Math.min(200, i)), c = Math.round(d * t), l = new Float32Array(c), g = Math.round(60 / v * t), S = Math.round(0.025 * t);
  for (let j = 0; j < c; j += g) {
    const C = Math.min(c, j + S);
    for (let w = j; w < C; w += 1) {
      const p = 1 - (w - j) / S, A = (w - j) / t;
      l[w] = 0.85 * p * Math.sin(2 * Math.PI * 120 * A);
    }
  }
  return l;
}
function $a(a) {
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
  loading: v,
  statusMessage: c,
  onClose: l,
  onOpenNativeDialog: g,
  onNewProject: S,
  onSaveProject: j,
  onOpenKnownProject: C
}) {
  const w = n.useRef(null);
  return n.useEffect(() => {
    if (!a || typeof window > "u" || typeof document > "u") return;
    const p = (O) => {
      O.key === "Escape" && (O.preventDefault(), O.stopPropagation(), l());
    }, A = (O) => {
      const $ = O.target;
      $ && (w.current?.contains($) || $ instanceof Element && $.closest('[data-testid="topbar-open-project-menu-btn"]') || l());
    };
    return window.addEventListener("keydown", p), document.addEventListener("mousedown", A), () => {
      window.removeEventListener("keydown", p), document.removeEventListener("mousedown", A);
    };
  }, [a, l]), a ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: w,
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
          g && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "project-menu-open-btn",
              onClick: () => {
                l(), g();
              },
              children: i === "zh-CN" ? "从本地打开已有工程… (Cmd+O)" : "Open Project… (Cmd+O)"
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
                  l(), S();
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
            v && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "扫描中…" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-project-local-list", "data-testid": "project-menu-local-list", children: d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text aio-project-empty", children: v ? "正在读取本地项目…" : "暂无本地项目" }) : d.map((p) => {
            const A = !!(t && p.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${A ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: p.filePath,
                onClick: () => {
                  l(), C?.(p.filePath);
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-project-local-name", children: p.name }),
                    A && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-meta", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      p.timelineCount,
                      " 条时间轴"
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { children: $a(p.updatedAtIso) })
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
function vs({
  open: a,
  report: i,
  defaultScopeTag: t = "current-style",
  onClose: d,
  onSubmitTasteCorrection: v
}) {
  const [c, l] = n.useState(""), [g, S] = n.useState(
    "current_style"
  ), [j, C] = n.useState(!1), [w, p] = n.useState(null), [A, O] = n.useState(null);
  if (!a) return null;
  const $ = g === "global" ? "global" : t.trim() || "current-style", P = (E) => {
    const f = !!w;
    p(null), O(null), l((k) => {
      const B = k.trim();
      if (f || !B || kt.includes(B))
        return E;
      const I = `${B}；${E}`;
      return I.length <= 140 ? I : E;
    });
  }, N = async (E) => {
    E.preventDefault(), p(null), O(null);
    const f = c.trim();
    if (!f) {
      p("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (f.length > 140) {
      p("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (Sa(f)) {
      p("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    C(!0);
    try {
      const k = await v({
        directive: f,
        scopeMode: g,
        scopeTag: $,
        report: i
      });
      if (k && !k.ok) {
        p("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      O("已沉淀到团队品味经验并派发局部返修"), l("");
    } catch (k) {
      p(
        k instanceof Error ? k.message : "提交品味纠偏失败，请检查输入。"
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
              onClick: d,
              children: "✕"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: kt.map((E) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${c.trim() === E ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${E}`,
            onClick: () => P(E),
            children: E
          },
          E
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (E) => void N(E), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: c,
              disabled: j,
              onChange: (E) => {
                l(E.target.value), w && p(null), A && O(null);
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
          w && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: w }),
          A && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: A }),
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
const Ra = [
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
function Pa(a) {
  for (const i of Da) {
    const t = a.find((d) => d.providerId === i);
    if (t?.lastBalance && (t.lastBalance.status === "available" || t.lastBalance.status === "permission_required"))
      return t;
  }
  return null;
}
function Fa(a, i) {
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
  projectSpentUsd: v,
  costLedger: c,
  vaultRecords: l = [],
  onRefreshProviderBalance: g,
  onChangePermissionMode: S,
  onUpdateBudgetCap: j,
  onOpenModelSettings: C
}) {
  const [w, p] = n.useState(
    () => d.projectCostCapUsd.toFixed(2)
  ), [A, O] = n.useState(
    () => d.runCostCapUsd.toFixed(2)
  ), [$, P] = n.useState(null), [N, E] = n.useState(!1), f = n.useRef(!1), k = n.useRef(0), B = n.useRef(!0);
  if (n.useEffect(() => (B.current = !0, () => {
    B.current = !1, f.current = !1, k.current += 1;
  }), []), n.useEffect(() => {
    p(d.projectCostCapUsd.toFixed(2)), O(d.runCostCapUsd.toFixed(2)), P(null), a || (f.current = !1, k.current += 1, E(!1));
  }, [a, d.projectCostCapUsd, d.runCostCapUsd]), !a) return null;
  const I = Ht(d), z = Math.max(0.01, d.projectCostCapUsd), L = I ? 0 : Math.min(100, Math.round(v / z * 100)), T = `$${v.toFixed(2)}/$${Number.isInteger(d.projectCostCapUsd) ? d.projectCostCapUsd.toFixed(0) : d.projectCostCapUsd.toFixed(2)}`, ie = () => {
    if (!j) return;
    const x = w.trim(), D = A.trim(), Q = x === "" ? Number.NaN : Number(x), oe = D === "" ? Number.NaN : Number(D);
    if (!Number.isFinite(Q) || !Number.isFinite(oe) || Q < 0 || Q > 1e5 || oe < 0 || oe > 100) {
      P(
        i === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let te = it(oe, "runCostCapUsd"), U = it(Q, "projectCostCapUsd");
    const Y = d.projectCostCapUsd <= 0 || d.runCostCapUsd <= 0, ae = U < d.projectCostCapUsd - 1e-12, V = Math.abs(te - d.runCostCapUsd) <= 1e-12;
    Y && U > d.projectCostCapUsd + 1e-12 && U > 0 && V && te <= 0 ? te = it(
      Math.min(At.runCostCapUsd, U),
      "runCostCapUsd"
    ) : te > U + 1e-12 && (ae && V ? te = U : U = te), P(null), p(U.toFixed(2)), O(te.toFixed(2)), j(te, U);
  }, q = Pa(l);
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
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: I ? i === "zh-CN" ? `单次上限 $0.00 · 工程 ${T}（$0 纯本地）` : `Run $0.00 · Project ${T} ($0 Local)` : `单次上限 $${d.runCostCapUsd.toFixed(2)} · 工程 ${T}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Ra.map((x) => {
          const D = t === x.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": D,
              className: `aio-chip-btn ${D ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${x.mode}`,
              title: x.descZh,
              onMouseDown: (Q) => Q.preventDefault(),
              onClick: () => S?.(x.mode),
              children: i === "zh-CN" ? x.labelZh : x.labelEn
            },
            x.mode
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-progress", "aria-label": "预算进度", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-progress-bar", children: /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-guardrail-progress-fill",
              style: { width: `${L}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            L,
            "%"
          ] })
        ] }),
        q && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: q.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Fa(
                q.providerId,
                q.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: N || !g,
                  onMouseDown: (x) => x.preventDefault(),
                  onClick: () => {
                    if (!g || f.current) return;
                    f.current = !0;
                    const x = ++k.current;
                    E(!0), (async () => {
                      try {
                        await g(q.providerId);
                      } catch {
                      } finally {
                        k.current === x && (f.current = !1, B.current && E(!1));
                      }
                    })();
                  },
                  children: N ? "刷新中" : "刷新"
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
                className: `aio-chip-btn ${I ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (x) => x.preventDefault(),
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
            ].map((x) => /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${!I && Math.abs(d.runCostCapUsd - x.run) <= 1e-6 && Math.abs(d.projectCostCapUsd - x.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (D) => D.preventDefault(),
                onClick: () => {
                  P(null), j(x.run, x.proj);
                },
                children: x.label
              },
              x.label
            )),
            C && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (x) => x.preventDefault(),
                onClick: C,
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
                  value: w,
                  onChange: (x) => {
                    p(x.target.value), $ && P(null);
                  },
                  onKeyDown: (x) => {
                    x.key === "Enter" && (x.preventDefault(), x.stopPropagation(), ie());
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
                  value: A,
                  onChange: (x) => {
                    O(x.target.value), $ && P(null);
                  },
                  onKeyDown: (x) => {
                    x.key === "Enter" && (x.preventDefault(), x.stopPropagation(), ie());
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
                onMouseDown: (x) => x.preventDefault(),
                onClick: ie,
                children: i === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          $ && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: $ })
        ] }),
        c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: c.slice(-6).map((x) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            bt(x.stepId),
            " ·",
            " ",
            bt(x.providerId)
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
            "$",
            (x.actualCostUsd ?? x.estimatedCostUsd).toFixed(2)
          ] })
        ] }, x.entryId)) })
      ]
    }
  );
}
const za = {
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
  loadingModels: v = !1,
  engines: c,
  models: l,
  selectedAgentId: g,
  selectedModelId: S,
  selectedEffort: j,
  hasActiveSession: C,
  onSelectEngine: w,
  onSelectModel: p,
  onSelectEffort: A
}) {
  if (!a) return null;
  const O = !t || c.length === 0, $ = l.find((N) => N.modelId === S) ?? l.find((N) => N.isDefault) ?? l[0] ?? null, P = !!($ && $.effortsKnown !== !1 && $.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: O ? /* @__PURE__ */ e.jsxs(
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: c.map((N) => {
          const E = N.agentId === g;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": E,
              className: `aio-chip-btn ${E ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${N.agentId}`,
              onMouseDown: (f) => f.preventDefault(),
              onClick: () => w(N.agentId),
              children: N.displayName
            },
            N.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "可用模型" : "MODELS" }),
        v ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: l.map((N) => {
          const E = N.modelId === $?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": E,
              className: `ovs-harness-menu-item ${E ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${N.modelId}`,
              onMouseDown: (f) => f.preventDefault(),
              onClick: () => p(
                N.modelId,
                N.defaultEffort ?? N.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  E ? "✓ " : "",
                  N.label
                ] }),
                N.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            N.modelId
          );
        }) }),
        P && $ && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: $.efforts.map((N) => {
            const E = (j ?? $.defaultEffort) === N;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${E ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${N}`,
                onMouseDown: (f) => f.preventDefault(),
                onClick: () => A(N),
                children: za[N]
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
function Ns({
  open: a,
  locale: i,
  onPickAttachment: t,
  onTriggerMention: d,
  onTriggerSlash: v,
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
            onClick: v,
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
  mentionOnly: v,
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((g) => {
          const S = !v && g.botId === d;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": S,
              className: `ovs-harness-menu-item ${S ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${g.botId}`,
              onMouseDown: (j) => j.preventDefault(),
              onClick: () => c(g.botId),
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
            "aria-selected": v,
            className: `ovs-harness-menu-item ${v ? "ovs-menu-item-selected" : ""}`,
            "data-testid": "replies-mention-only-btn",
            onMouseDown: (g) => g.preventDefault(),
            onClick: l,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                v ? "✓ " : "",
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
  activeEnvironmentId: v,
  sessions: c,
  activeSessionId: l,
  loading: g = !1,
  onClose: S,
  onSelectEnvironment: j,
  onSelectSession: C,
  onCreateNewSession: w,
  onRenameSession: p
}) {
  const [A, O] = n.useState(null), [$, P] = n.useState("");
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
                onMouseDown: (N) => N.preventDefault(),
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
                onMouseDown: (N) => N.preventDefault(),
                onClick: S,
                children: "×"
              }
            )
          ] })
        ] }),
        d.length > 0 && j && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: d.map((N) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${N.id === v ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${N.id}`,
              disabled: !N.reachable,
              onMouseDown: (E) => E.preventDefault(),
              onClick: () => j(N.id),
              children: [
                "🖥 ",
                N.label
              ]
            },
            N.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        g ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: c.map((N) => {
          const E = N.sessionId === l, f = N.isGroupReadonlyProxy || N.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${E ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${N.sessionId}`,
              children: A === N.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${N.sessionId}`,
                    value: $,
                    onChange: (k) => P(k.target.value),
                    onKeyDown: (k) => {
                      if (k.key === "Enter") {
                        k.preventDefault();
                        const B = $.trim();
                        B && p(N.sessionId, B), O(null);
                      } else k.key === "Escape" && (k.preventDefault(), O(null));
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
                      const k = $.trim();
                      k && p(N.sessionId, k), O(null);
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
                    "aria-selected": E,
                    disabled: f,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${N.sessionId}`,
                    onMouseDown: (k) => k.preventDefault(),
                    onClick: () => C(N.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        E ? "✓ " : "",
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
                !f && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${N.sessionId}`,
                    "aria-label": `重命名 ${N.title}`,
                    onMouseDown: (k) => k.preventDefault(),
                    onClick: () => {
                      O(N.sessionId), P(N.title);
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
const Cs = n.memo(function({
  generationCard: i,
  locale: t,
  open: d,
  connectedMemberCount: v = 0,
  project: c,
  activeClip: l,
  activeGraph: g,
  luts: S,
  onToggleOpen: j,
  onUpdateColorGrade: C,
  onUpdateLut3d: w,
  onUpdateAudioMix: p,
  onSnapCutsToBeats: A,
  onApplyMotionTemplate: O,
  onSetClipTransition: $,
  onApplyCommercialMotion: P,
  onClearCommercialMotion: N,
  onApplyMotion3D: E,
  onClearMotion3D: f,
  onApplyProgrammaticMotion: k,
  onClearProgrammaticMotion: B,
  manimProbe: I = null,
  onApplyMathExplainer: z,
  onClearMathExplainer: L,
  onUpdateSubtitleCue: T
}) {
  const [ie, q] = n.useState(
    St[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [x, D] = n.useState("in"), [Q, oe] = n.useState("circleopen"), [te, U] = n.useState(0.6), [Y, ae] = n.useState("kinetic_title"), [V, K] = n.useState(
    rt[0].defaultParams.title
  ), [W, se] = n.useState(
    rt[0].defaultParams.subtitle
  ), [ue, de] = n.useState(320), [ce, X] = n.useState("#38BDF8"), y = ft[0], [H, pe] = n.useState(y.id), [me, he] = n.useState(
    y.defaultScene.headline
  ), [ye, h] = n.useState(
    y.defaultScene.subtitle
  ), [Z, ee] = n.useState(
    y.defaultScene.accentColor
  ), [ve, J] = n.useState(
    y.defaultScene.cameraOrbitDeg
  ), [G, le] = n.useState(
    y.defaultPostprocessing
  ), Ce = yt[0], [ne, we] = n.useState(Ce.id), [be, ge] = n.useState(
    Ce.defaultParams.title
  ), [_e, $e] = n.useState(
    Ce.defaultParams.subtitle
  ), [_, m] = n.useState(Ce.defaultParams.bpm), [F, xe] = n.useState(
    Ce.defaultParams.accentColor
  ), Ie = xt[0], [Ee, fe] = n.useState(Ie.id), [Re, je] = n.useState(
    Ie.defaultScene.title
  ), [ke, Ve] = n.useState(
    Ie.defaultScene.subtitle
  ), [He, Ge] = n.useState(
    Ie.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Oe, Be] = n.useState(
    Ie.defaultScene.accentColor
  ), Ye = (s) => {
    fe(s);
    const b = vt(s);
    je(b.defaultScene.title), Ve(b.defaultScene.subtitle), Ge(
      b.defaultScene.equations[0] ?? b.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Be(b.defaultScene.accentColor);
  }, Ue = (s) => {
    pe(s);
    const b = Ct(s);
    he(b.defaultScene.headline), h(b.defaultScene.subtitle), ee(b.defaultScene.accentColor), J(b.defaultScene.cameraOrbitDeg), le(b.defaultPostprocessing);
  }, Te = (s) => {
    we(s);
    const b = ya(s);
    ge(b.defaultParams.title), $e(b.defaultParams.subtitle), m(b.defaultParams.bpm), xe(b.defaultParams.accentColor);
  }, Xe = (s) => {
    ae(s);
    const b = fa(s);
    K(b.defaultParams.title), se(b.defaultParams.subtitle), de(b.defaultParams.kpiValue), X(b.defaultParams.accentColor);
  }, De = g?.nodes.find((s) => s.kind === "color_grade"), Me = g?.nodes.find((s) => s.kind === "lut_3d"), Se = De && De.kind === "color_grade" ? De.params : Gt, Qe = ua(S), ze = c.audioMixSpec, Ze = ze && ze.targetLufs <= -15 ? -16 : -14, Ke = ze?.ducking.enabled ?? !0, Pe = ze?.ducking.attenuationDb ?? -8, qe = c.tracks.find((s) => s.kind === "subtitle"), Fe = qe?.clips[0] ?? null, r = Fe?.subtitleCues[0] ?? null, R = (s) => {
    !g || !De || De.kind !== "color_grade" || C(g.id, De.id, {
      ...Se,
      ...s
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${d ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": d ? "zone:pro_inspector" : void 0,
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "data-ovs-target": d ? void 0 : "zone:pro_inspector",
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? v > 0 ? `已绑定 ${v} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : v > 0 ? `${v} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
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
                    Se.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Se.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (s) => R({ exposure: Number(s.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Se.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Se.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (s) => R({ contrast: Number(s.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Se.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Se.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (s) => R({ saturation: Number(s.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Se.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Se.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (s) => R({ temperature: Number(s.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Se.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Se.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (s) => {
                        const b = Number(s.target.value);
                        R({ lift: [b, b, b] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Se.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Se.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (s) => {
                        const b = Number(s.target.value);
                        R({ gamma: [b, b, b] });
                      }
                    }
                  )
                ] }),
                Me && Me.kind === "lut_3d" && g && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Me.params.lutId ?? "__none__",
                        onChange: (s) => w(
                          g.id,
                          Me.id,
                          s.target.value === "__none__" ? null : s.target.value,
                          Me.params.intensity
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
                      Math.round(Me.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Me.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (s) => w(
                          g.id,
                          Me.id,
                          Me.params.lutId,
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
                      onClick: () => p(-14, Ke, Pe),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ze === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => p(-16, Ke, Pe),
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
                            className: `btn btn-secondary btn-compact ${x === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => D("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${x === "out" ? "aio-btn-active" : ""}`,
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
                            value: Q,
                            onChange: (s) => oe(
                              s.target.value
                            ),
                            children: Zt.map((s) => /* @__PURE__ */ e.jsx("option", { value: s.presetId, children: t === "zh-CN" ? `${s.displayNameZh} (${s.presetId})` : s.displayNameEn }, s.presetId))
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
                            onChange: (s) => U(Number(s.target.value))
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
                              l && $?.(l.id, x, {
                                id: `tr_${l.id}_${x}`,
                                presetId: Q,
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
                            disabled: !l || !(x === "in" ? l.transitionIn : l.transitionOut),
                            onClick: () => {
                              l && $?.(l.id, x, null);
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
                              className: `aio-pro-motion-chip ${Y === s.id ? "aio-pro-motion-chip-active" : ""}`,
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
                            value: V,
                            onChange: (s) => K(s.target.value)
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
                              value: ue,
                              onChange: (s) => de(Math.max(0, Number(s.target.value) || 0))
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
                              value: ce,
                              onChange: (s) => X(s.target.value)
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
                              l && P?.(l.id, Y, {
                                title: V.trim() || "ORCA VIDEO STUDIO",
                                subtitle: W,
                                kpiValue: ue,
                                accentColor: ce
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
                              l && N?.(l.id);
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
                              className: `aio-pro-motion-chip ${H === s.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: me,
                                onChange: (s) => he(s.target.value)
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
                                  onChange: (s) => h(s.target.value)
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
                                  value: Z,
                                  onChange: (s) => ee(s.target.value)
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
                                onChange: (s) => J(Number(s.target.value))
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
                                  onChange: (s) => le((b) => ({
                                    ...b,
                                    bloom: { ...b.bloom, enabled: s.target.checked }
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
                                onChange: (s) => le((b) => ({
                                  ...b,
                                  bloom: { ...b.bloom, intensity: Number(s.target.value) }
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
                                  onChange: (s) => le((b) => ({
                                    ...b,
                                    glitch: { ...b.glitch, enabled: s.target.checked }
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
                                onChange: (s) => le((b) => ({
                                  ...b,
                                  glitch: { ...b.glitch, intensity: Number(s.target.value) }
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
                                  onChange: (s) => le((b) => ({
                                    ...b,
                                    noise: { ...b.noise, enabled: s.target.checked }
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
                                onChange: (s) => le((b) => ({
                                  ...b,
                                  noise: { ...b.noise, opacity: Number(s.target.value) }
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
                                  onChange: (s) => le((b) => ({
                                    ...b,
                                    depthOfField: {
                                      ...b.depthOfField,
                                      enabled: s.target.checked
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
                                onChange: (s) => le((b) => ({
                                  ...b,
                                  depthOfField: {
                                    ...b.depthOfField,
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
                                  checked: G.vignette.enabled,
                                  onChange: (s) => le((b) => ({
                                    ...b,
                                    vignette: { ...b.vignette, enabled: s.target.checked }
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
                                onChange: (s) => le((b) => ({
                                  ...b,
                                  vignette: { ...b.vignette, darkness: Number(s.target.value) }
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
                                  onChange: (s) => le((b) => ({
                                    ...b,
                                    godRays: { ...b.godRays, enabled: s.target.checked }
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
                                onChange: (s) => le((b) => ({
                                  ...b,
                                  godRays: { ...b.godRays, exposure: Number(s.target.value) }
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
                                  const s = Ct(H);
                                  E?.(l.id, {
                                    ...s.defaultScene,
                                    presetId: H,
                                    headline: me.trim() || "ORCA STUDIO 3D",
                                    subtitle: ye,
                                    accentColor: Z,
                                    cameraOrbitDeg: ve,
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
                                  l && f?.(l.id);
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
                              className: `aio-pro-motion-chip ${ne === s.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: be,
                                onChange: (s) => ge(s.target.value)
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
                                  value: _,
                                  onChange: (s) => m(Math.max(40, Math.min(240, Number(s.target.value) || 120)))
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
                                  value: F,
                                  onChange: (s) => xe(s.target.value)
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
                                  l && k?.(l.id, ne, {
                                    title: be.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: _e,
                                    bpm: _,
                                    accentColor: F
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
                                  l && B?.(l.id);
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
                              className: `aio-manim-readiness-badge ${I?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": I?.healthy ? "true" : "false",
                              title: I?.healthy ? `Manim ${I.version ?? ""} (${I.binaryPath ?? "manim"})` : I?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: I?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: xt.map((s) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ee === s.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: Re,
                                onChange: (s) => je(s.target.value)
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
                                  value: Oe,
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
                                  const s = vt(Ee), b = He.trim(), Ne = b ? [b, ...s.defaultScene.equations.slice(1)] : [...s.defaultScene.equations];
                                  z?.(l.id, {
                                    ...s.defaultScene,
                                    templateId: Ee,
                                    title: Re.trim() || s.defaultScene.title,
                                    subtitle: ke,
                                    equations: Ne,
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
                                disabled: !l || !l.mathExplainer,
                                onClick: () => {
                                  l && L?.(l.id);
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
                          value: ie,
                          onChange: (s) => q(s.target.value),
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
                            l && O(l.id, ie);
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
                          onChange: (s) => T(qe.id, Fe.id, {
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
function ks({
  open: a,
  locale: i,
  projectName: t,
  orcaHostProbe: d,
  orcaConnection: v,
  orcaGroupTitle: c,
  discoveredBots: l,
  boundProjectPath: g,
  probing: S,
  onClose: j,
  onRecheckHost: C,
  onOpenOrcaApp: w,
  onImportTeam: p,
  onBindAndWatchProject: A,
  onCopyText: O
}) {
  const [$, P] = n.useState(null), [N, E] = n.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!a) return null;
  const f = d?.status ?? "not_installed", k = d?.installPluginCommand ?? Kt, B = g ?? v?.boundProjectPath ?? null, I = v?.liveSyncPhase ?? (B ? "watching" : "unbound"), z = l.filter((x) => x.origin === "orca_real_bot"), L = z.filter((x) => x.signals.explicitProjectBinding || x.linkState === "linked_ready"), T = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void w().then(P),
      children: "在 Orca 中打开"
    }
  ), ie = async () => {
    const x = await O(k);
    P(
      x ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${k}`
    );
  }, q = async () => {
    let x = B;
    if (x || (x = await A()), !x) return;
    const D = x, Q = qt({
      projectFilePath: D,
      projectName: t,
      userIntentZh: N.trim() || "请四位 Bot 协同优化当前视频工程"
    }), oe = await O(Q);
    P(
      oe ? `已复制多 Bot 协作指令（已嵌入工程路径：${D}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": f,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: k }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void ie(),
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
        f === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            T,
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
        f === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: k }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void ie(),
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
        f === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: L.length > 0 ? La[I] ?? I : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${z.length} 位本机/远端真实 Bot` }),
          c?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: i === "zh-CN" ? `已绑定 Orca 协作群「${c}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${c}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          L.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: L.map((x) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: x.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: x.isRemoteHost ? `远端 · ${x.hostLabel ?? x.server?.name ?? x.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: x.paused ? "暂停" : x.linkState === "linked_ready" && d?.runtimeReachable ? "在线" : "待命" })
          ] }, x.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: B ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: N,
                onChange: (x) => E(x.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            T,
            L.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: p, children: "导入 Orca 团队" }),
            !B && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  A().then((x) => {
                    x && P(`已绑定并开启 Live Sync：${x}`);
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
                onClick: () => void q(),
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
const Ba = {
  not_connected: "尚未关联远程仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已与云端同步",
  dirty_changes: "有本地改动待同步",
  syncing: "正在同步版本…",
  error: "同步遇到问题"
}, Dt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ua(a, i) {
  const t = a instanceof Error ? a.message : typeof a == "string" ? a : a != null ? String(a) : "", d = `${i ?? ""} ${t}`.replace(/`/g, "").trim(), v = d.toUpperCase(), c = d.toLowerCase();
  if (v.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (v.includes("UNTRUSTED_REPO_PATH") || v.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (v.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (v.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (v.includes("AUTH_REQUIRED") || c.includes("not logged into any github hosts") || c.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (v.includes("REMOTE_CONFLICT") || c.includes("non-fast-forward") || c.includes("fetch first") || c.includes("updates were rejected") || c.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (v.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (v.includes("INVALID_BRANCH_NAME"))
    return c.includes("directly from") || c.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (v.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (v.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先开启本地版本历史或关联远程仓库。";
  if (v.includes("ETIMEDOUT") || v.includes("ECONNREFUSED") || c.includes("timed out") || c.includes("timeout") || c.includes("could not resolve host") || c.includes("failed to connect") || c.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (v.includes("GH_COMMAND_FAILED") || v.includes("GIT_COMMAND_FAILED"))
    return c.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先选择或新建远程仓库。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const l = t.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !l || Dt.test(l) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : l;
}
function We(a, i) {
  const t = i.repoSlug.trim(), d = i.commitMessage.trim(), v = i.branchName.trim();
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
        branchName: v || "variant/bot-cut"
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
function It(a) {
  return (a ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "orca-video-project";
}
function _t(a) {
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
  projectId: v,
  projectName: c,
  activeTimelineName: l,
  accountContext: g,
  accountLoading: S = !1,
  versionHistory: j,
  historyLoading: C = !1,
  autoCheckpointEnabled: w = !0,
  busy: p,
  statusMessage: A,
  onClose: O,
  onBindProject: $,
  onRefreshContext: P,
  onCopyText: N,
  onOpenExternalUrl: E,
  onToggleAutoCheckpoint: f,
  onRollbackVersion: k,
  onRunAction: B
}) {
  const I = l ? `更新「${l}」时间轴` : "保存当前剪辑版本", [z, L] = n.useState(t?.repoFullName ?? ""), [T, ie] = n.useState(""), [q, x] = n.useState("all"), [D, Q] = n.useState(!1), [oe, te] = n.useState("variant/warm-cut"), [U, Y] = n.useState(I), [ae, V] = n.useState(!1), [K, W] = n.useState("existing"), [se, ue] = n.useState(""), [de, ce] = n.useState(() => It(c)), [X, y] = n.useState(!1), [H, pe] = n.useState(null), me = n.useRef(t?.repoFullName), he = `${v ?? ""}\0${d ?? ""}`, ye = n.useRef(he), h = n.useRef(!1);
  n.useEffect(() => {
    ye.current !== he && (ye.current = he, me.current = null, L(""), ie(""), x("all"), Q(!1), ce(It(c)), pe(null), V(!1), W("existing"));
  }, [he, c]), n.useEffect(() => {
    a && !h.current && (P?.(), pe(null)), h.current = a;
  }, [a, P]), n.useEffect(() => {
    ae || Y(I);
  }, [ae, I]), n.useEffect(() => {
    const m = t?.repoFullName;
    m && m !== me.current && (me.current = m, L((F) => F.trim().length === 0 ? m : F));
  }, [t?.repoFullName, he]);
  const Z = n.useMemo(() => {
    const m = [];
    g?.login && m.push(g.login);
    for (const F of g?.orgs ?? [])
      F && !m.includes(F) && m.push(F);
    for (const F of g?.repos ?? []) {
      const xe = F.nameWithOwner.split("/")[0]?.trim();
      xe && !m.includes(xe) && m.push(xe);
    }
    return m;
  }, [g?.login, g?.orgs, g?.repos]);
  n.useEffect(() => {
    !se && Z[0] && ue(Z[0]);
  }, [se, Z]), n.useEffect(() => {
    q !== "all" && !Z.includes(q) && x("all");
  }, [Z, q]);
  const ee = g?.repos ?? [], ve = n.useMemo(() => {
    const m = T.trim().toLowerCase();
    return ee.filter((F) => q !== "all" && (F.nameWithOwner.split("/")[0] ?? "") !== q ? !1 : m ? F.nameWithOwner.toLowerCase().includes(m) || (F.description?.toLowerCase().includes(m) ?? !1) : !0).slice(0, 50);
  }, [ee, T, q]);
  if (!a) return null;
  const J = t?.status ?? "not_connected", G = !!t?.repoFullName, le = G && (J === "bound_clean" || J === "dirty_changes" || J === "syncing" || J === "error"), Ce = !!(j?.isGitRepo || t?.lastCommitSha), ne = z.trim(), we = wt(ne), be = t?.pendingChangeSummary ?? [], ge = {
    repoSlug: z,
    commitMessage: U,
    branchName: oe
  }, _e = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, $e = A ? Dt.test(A) ? Ua(A) : A.replace(/`/g, "") : null, _ = (m) => {
    E && E(m);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": J,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: i === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !G && J === "bound_clean" ? "本地 Git 版本历史已启用" : !G && J === "dirty_changes" ? "有本地改动待快照" : Ba[J] ?? J })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: O,
              children: "×"
            }
          )
        ] }),
        J === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                    disabled: p || S,
                    onClick: () => P?.(),
                    children: "重新检测登录状态"
                  }
                )
              ] })
            ]
          }
        ),
        d && J !== "auth_required" && !le && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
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
        !d && J !== "auth_required" && /* @__PURE__ */ e.jsxs(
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
                    disabled: p,
                    onClick: () => void $(),
                    children: p ? "正在打开保存框…" : "保存独立工程目录"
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
        !le && J !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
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
              ee.length,
              " 个仓库"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-refresh-repos",
                disabled: p || S,
                onClick: () => P?.(),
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
                disabled: p || S,
                onClick: () => P?.(),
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
                "aria-selected": K === "existing",
                className: `aio-tool-btn ${K === "existing" ? "aio-tool-active" : ""}`,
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
                "aria-selected": K === "new_private",
                className: `aio-tool-btn ${K === "new_private" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-new-private",
                onClick: () => W("new_private"),
                children: "一键新建私有仓库"
              }
            )
          ] }),
          K === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            ee.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              Z.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-owner-filters", "data-testid": "github-owner-filters", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${q === "all" ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": "github-owner-filter-all",
                    onClick: () => x("all"),
                    children: "全部"
                  }
                ),
                Z.map((m) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${q === m ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": `github-owner-filter-${m}`,
                    onClick: () => x(m),
                    children: m
                  },
                  m
                ))
              ] }),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-repo-input",
                  placeholder: "搜索并筛选已有仓库…",
                  value: T,
                  onChange: (m) => {
                    const F = m.target.value;
                    ie(F), wt(F) && L(F.trim());
                  }
                }
              ),
              ve.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: ve.map((m) => {
                const F = ne === m.nameWithOwner;
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-repo-item ${F ? "aio-github-repo-item-selected" : ""}`,
                    "data-testid": `github-repo-item-${m.nameWithOwner}`,
                    onClick: () => L(m.nameWithOwner),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-github-repo-main", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-name", children: [
                          F ? "✓ " : "",
                          m.nameWithOwner
                        ] }),
                        m.description && /* @__PURE__ */ e.jsx("span", { className: "aio-github-repo-desc", title: m.description, children: m.description })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "badge", children: m.isPrivate ? "私有" : "公开" }),
                        m.updatedAt && /* @__PURE__ */ e.jsx("span", { children: _t(m.updatedAt) })
                      ] })
                    ]
                  },
                  m.nameWithOwner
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
                  onClick: () => Q((m) => !m),
                  children: D ? "收起手动输入" : "找不到目标仓库？手动输入 owner/repo"
                }
              ),
              D && /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-manual-repo-input",
                  placeholder: "输入 owner/repo（例如 IcestoneTech/brand-promo）",
                  value: z,
                  onChange: (m) => L(m.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-github-selected-preview", "data-testid": "github-selected-repo-preview", children: we ? /* @__PURE__ */ e.jsxs("span", { children: [
              "已选仓库：",
              /* @__PURE__ */ e.jsx("code", { children: ne })
            ] }) : /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ee.length > 0 ? "请在上方列表点击选择仓库" : "请先重试加载仓库，或展开手动输入 owner/repo" }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: p || !we,
                  onClick: () => B(
                    "connect_repo",
                    We("connect_repo", ge)
                  ),
                  children: "关联并同步"
                }
              ),
              !Ce && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-init-backup",
                  disabled: p,
                  onClick: () => B(
                    "init_backup",
                    We("init_backup", ge)
                  ),
                  children: "仅初始化本地备份"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", "data-testid": "github-new-private-panel", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-new-repo-row", children: [
              Z.length > 0 ? /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  value: se || Z[0],
                  onChange: (m) => ue(m.target.value),
                  children: Z.map((m) => /* @__PURE__ */ e.jsx("option", { value: m, children: m }, m))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: "owner / 组织名",
                  value: se,
                  onChange: (m) => ue(m.target.value)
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
                  value: de,
                  onChange: (m) => ce(m.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-connect-repo",
                disabled: p || !de.trim(),
                onClick: () => {
                  const m = (se || Z[0] || "").trim(), F = de.trim(), xe = m ? `${m}/${F}` : F;
                  B("connect_repo", {
                    repoFullName: xe,
                    visibility: "private",
                    commitMessage: U.trim() || I
                  });
                },
                children: "一键新建私有仓库并同步"
              }
            )
          ] })
        ] }),
        le && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connected-panel", "data-testid": "github-connected-card", children: [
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
                _e ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-link-btn",
                    "data-testid": "github-repo-url",
                    onClick: () => _(_e),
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
              /* @__PURE__ */ e.jsx("span", { "data-testid": "github-dirty-count", children: be.length > 0 ? G ? `${be.length} 处改动待同步` : `${be.length} 处本地改动` : G ? "已与云端同步" : "本地 Git 版本历史已启用" })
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
                  onClick: () => _(t.openPrUrl),
                  children: t.openPrUrl
                }
              )
            ] })
          ] }),
          be.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-diff-preview", "data-testid": "github-diff-preview", children: [
            be.slice(0, 4).map((m) => /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "• ",
              m
            ] }, m)),
            be.length > 4 && /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "…其余 ",
              be.length - 4,
              " 项"
            ] })
          ] }),
          be.length > 0 || J === "dirty_changes" || J === "error" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                "aria-label": "提交说明",
                value: U,
                onChange: (m) => {
                  V(!0), Y(m.target.value);
                }
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-commit-version",
                disabled: p,
                onClick: () => B(
                  "commit_version",
                  We("commit_version", ge)
                ),
                children: p ? "正在同步…" : "同步到 GitHub"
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
                  onClick: () => _(_e),
                  children: "在 GitHub 查看"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-refresh-status-btn",
                  disabled: p,
                  onClick: () => P?.(),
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
                "aria-expanded": X,
                onClick: () => y((m) => !m),
                children: /* @__PURE__ */ e.jsxs("span", { children: [
                  "分支与评审 / 高级 Git ",
                  X ? "▴" : "▾"
                ] })
              }
            ),
            X && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-advanced-body", "data-testid": "github-advanced-drawer", children: [
              /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                /* @__PURE__ */ e.jsx("span", { children: "变体分支名" }),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "github-branch-input",
                    value: oe,
                    onChange: (m) => te(m.target.value)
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
                    disabled: p,
                    onClick: () => B(
                      "create_variant_branch",
                      We("create_variant_branch", ge)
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
                    disabled: p,
                    onClick: () => B(
                      "open_review_pr",
                      We("open_review_pr", ge)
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
                    disabled: p,
                    onClick: () => B(
                      "init_backup",
                      We("init_backup", ge)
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
                      value: z,
                      onChange: (m) => L(m.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "github-action-connect-repo",
                      disabled: p,
                      onClick: () => B(
                        "connect_repo",
                        We("connect_repo", ge)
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
            f && /* @__PURE__ */ e.jsxs("label", { className: "aio-github-checkpoint-toggle", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  "data-testid": "github-auto-checkpoint-toggle",
                  checked: w,
                  onChange: (m) => f(m.target.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "Agent 改片前自动存 Git 快照" })
            ] })
          ] }),
          j?.isGitRepo ? j.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "暂无提交记录" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: j.commits.map((m) => {
            const F = H === m.sha;
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: `aio-github-history-item ${m.isHead ? "aio-github-history-item-head" : ""}`,
                "data-testid": `github-history-item-${m.shortSha}`,
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-github-history-subject", title: m.subject, children: m.subject }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-badges", children: [
                      m.isHead && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前版本" }),
                      m.isAutoCheckpoint && /* @__PURE__ */ e.jsx("span", { className: "badge badge-tech", children: "Agent 自动快照" }),
                      m.isRollback && /* @__PURE__ */ e.jsx("span", { className: "badge", children: "回滚" })
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-meta", children: [
                    /* @__PURE__ */ e.jsx("code", { children: m.shortSha }),
                    /* @__PURE__ */ e.jsx("span", { children: _t(m.committedAtIso) }),
                    !m.isHead && k && !F && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${m.shortSha}`,
                        disabled: p,
                        onClick: () => pe(m.sha),
                        children: "回滚到此版本"
                      }
                    )
                  ] }),
                  F && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${m.shortSha}`, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "确认回滚？当前改动会先自动存为保护快照，不会丢失任何音视频素材" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `github-rollback-confirm-${m.shortSha}`,
                          disabled: p,
                          onClick: () => {
                            pe(null), k?.(m.sha);
                          },
                          children: "确认回滚"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `github-rollback-cancel-${m.shortSha}`,
                          onClick: () => pe(null),
                          children: "取消"
                        }
                      )
                    ] })
                  ] })
                ]
              },
              m.sha
            );
          }) }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-empty", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: C ? "正在读取版本历史…" : "开启本地 Git 版本历史后，Agent 每次改片前将自动保存可随时无损回滚的快照。" }),
            d && !C && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-enable-local-history-btn",
                disabled: p,
                onClick: () => B("init_backup", {
                  commitMessage: "初始化本地 Git 版本历史"
                }),
                children: "开启本地 Git 版本历史"
              }
            )
          ] })
        ] }),
        $e && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: $e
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
  boundProjectPath: v,
  diagnostics: c,
  statusNote: l,
  onClose: g,
  onOpenProjectFile: S,
  onNewProject: j,
  onSaveProjectFile: C,
  onSaveProjectFileAs: w,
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
              onClick: g,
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
          p && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                g(), p();
              },
              children: "模型与密钥设置"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: v ?? "未保存到磁盘" })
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
  outputDir: v = ".work/renders",
  overlayAssets: c,
  captureOverlayAssets: l,
  provider: g,
  onClose: S,
  onPlanExport: j,
  hostAdapter: C
}) {
  const [w, p] = n.useState(t), [A, O] = n.useState(!0), [$, P] = n.useState(!0), [N, E] = n.useState(
    "relative"
  ), [f, k] = n.useState("h264_videotoolbox"), [B, I] = n.useState(!1), [z, L] = n.useState("mp4"), [T, ie] = n.useState(null), [q, x] = n.useState(!1), [D, Q] = n.useState(!1), [oe, te] = n.useState(""), [U, Y] = n.useState(), ae = n.useRef(), V = w === "local-render", K = !!C?.runLocalFfmpegExport, W = V ? C?.runLocalFfmpegExport : void 0, se = ma(a, i && W ? C?.resolveMediaPlaybackUrl : void 0), [ue, de] = n.useState(), ce = ue === a.revision;
  n.useEffect(() => {
    de(void 0), Y(void 0);
  }, [i, a.id, V]);
  const X = se.pending || se.empty || !!se.missing.length && !ce, y = f === "prores_ks" ? "mov" : z, H = Wt(a), pe = Yt(a), me = H.find((_) => _.id === pe) ?? H[0], he = pa(me), ye = ha(a.settings.width, a.settings.height), h = H.length > 1 ? `-${Ha(me.name, me.id)}` : "", Z = n.useMemo(() => ({
    videoCodec: f,
    container: y,
    audioCodec: f === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${a.revision}${h}.${y}`
  }), [y, a.revision, h, f]), ee = f === "prores_ks" && B, ve = n.useMemo(
    () => ba(a, w, {
      otio: { includeTakeCandidates: A },
      fcpxml: { includeSubtitles: $, mediaPathMode: N },
      localRender: Z,
      alphaMode: ee ? "straight" : "none",
      outputDir: v,
      overlayAssets: c,
      // Only the main process can supply authorized media and temporary stills.
      provider: W ? null : g
    }),
    [
      a,
      w,
      W,
      A,
      $,
      N,
      Z,
      ee,
      v,
      c,
      g
    ]
  ), [J, G] = n.useState(
    null
  ), [le, Ce] = n.useState(!1);
  n.useEffect(() => {
    if (!i || W || w !== "local-render" || !l || c) {
      G(null), Ce(!1);
      return;
    }
    let _ = !1;
    const m = typeof AbortController < "u" ? new AbortController() : null;
    return G(null), Ce(!0), xa(a, w, {
      otio: { includeTakeCandidates: A },
      fcpxml: { includeSubtitles: $, mediaPathMode: N },
      localRender: Z,
      alphaMode: ee ? "straight" : "none",
      outputDir: v,
      captureOverlayAssets: l,
      ...m ? { signal: m.signal } : {},
      provider: g
    }).then((F) => {
      _ || m?.signal.aborted || G(F);
    }).catch(() => {
      _ || m?.signal.aborted || G(null);
    }).finally(() => {
      _ || m?.signal.aborted || Ce(!1);
    }), () => {
      _ = !0, m?.abort();
    };
  }, [
    i,
    a,
    w,
    A,
    $,
    N,
    Z,
    W,
    ee,
    v,
    c,
    l,
    g
  ]);
  const ne = J ?? ve, we = n.useMemo(() => V ? K && ne.mode === "stage-a-preview" ? [] : ne.warnings.filter(
    (_) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(_)
  ) : ne.warnings, [K, V, ne.mode, ne.warnings]), be = n.useMemo(() => {
    const { videoTracks: _, video: m, audio: F, anyAudioSolo: xe, clipVolumeDb: Ie } = Xt(a.tracks), Ee = F.some((je) => je.mediaRef.kind !== "missing" && (Ie[je.id] ?? 0) > -120), Re = !(xe && !_[0]?.solo) && m.some(
      (je) => je.mediaRef.kind !== "missing" && je.mediaRef.metadata?.hasAudio === !0 && (Ie[je.id] ?? 0) > -120
    );
    return Ee || Re;
  }, [a.tracks]);
  n.useEffect(() => C?.onLocalFfmpegExportProgress?.(({ jobId: _, percent: m }) => {
    ae.current?.id === _ && Number.isFinite(m) && ie((F) => F === null ? null : Math.max(F, Math.min(m, 100)));
  }), [C]);
  const ge = async () => {
    if (!(!j || D)) {
      Q(!0), te("");
      try {
        V ? (await j(w, {
          localRender: Z,
          alphaMode: ee ? "straight" : "none",
          outputDir: v,
          overlayAssets: c
        }), te("已生成离线导出方案。")) : await j(w);
      } catch {
        te("无法保存导出方案，请重试。");
      } finally {
        Q(!1);
      }
    }
  }, _e = () => {
    ae.current && (x(!0), ae.current.abort.abort(), C?.cancelLocalFfmpegExport?.(ae.current.id).catch(() => {
    }));
  }, $e = async () => {
    if (!W || ae.current || X) return;
    const _ = crypto.randomUUID(), m = new AbortController();
    ae.current = { id: _, abort: m }, ie(0), Y(void 0);
    try {
      const F = {
        ...Z,
        container: y,
        videoCodec: f,
        outputFileName: Z.outputFileName,
        audioCodec: Z.audioCodec,
        width: a.settings.width,
        height: a.settings.height,
        fps: a.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, xe = c ?? await l?.(a, F, { outputDir: v, signal: m.signal });
      m.signal.throwIfAborted(), Y(await W({
        jobId: _,
        project: a,
        spec: F,
        overlayAssets: xe,
        includeSubtitles: $,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: ce && !!se.missing.length,
        alphaMode: ee ? "straight" : "none"
      }));
    } catch (F) {
      Y(m.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: F instanceof Error ? F.message : "导出失败。" });
    } finally {
      ae.current = void 0, ie(null), x(!1);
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
                      me.name,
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
                      he.toFixed(1),
                      "s · 版本 ",
                      a.revision,
                      " ·",
                      " ",
                      d.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    le && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${W && X ? "" : ne.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: W && X ? se.pending ? "检查素材" : "待绑定素材" : ne.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    S && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: S,
                        disabled: T !== null,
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
                children: va.map((_) => {
                  const m = _.format === w;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": m,
                      className: `btn ${m ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        p(_.format), te("");
                      },
                      disabled: T !== null || D,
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
                        checked: A,
                        onChange: (_) => O(_.target.checked)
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
                          checked: $,
                          disabled: T !== null,
                          onChange: (_) => P(_.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    se.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !se.pending && !!se.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        se.missing.map((_) => _.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: ce,
                            disabled: T !== null,
                            onChange: (_) => de(_.target.checked ? a.revision : void 0)
                          }
                        ),
                        " ",
                        se.draftLabel
                      ] })
                    ] })
                  ] }),
                  w === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: $,
                          onChange: (_) => P(_.target.checked)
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
                          value: N,
                          onChange: (_) => E(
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
                  V && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ct,
                          value: y,
                          disabled: f === "prores_ks" || T !== null,
                          onChange: (_) => L(_.target.value === "mov" ? "mov" : "mp4"),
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
                          value: f,
                          disabled: T !== null,
                          onChange: (_) => k(
                            _.target.value
                          ),
                          children: Va.map((_) => /* @__PURE__ */ e.jsx("option", { value: _.value, children: _.label }, _.value))
                        }
                      )
                    ] }),
                    f === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: B,
                          disabled: T !== null,
                          onChange: (_) => I(_.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !V && ne.metrics.map((_) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                _.label,
                ": ",
                _.value
              ] }, _.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                ne.fileName
              ] })
            ] }),
            (V && !K || we.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  V && !K && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  we.map((_, m) => /* @__PURE__ */ e.jsx("div", { children: _ }, m))
                ]
              }
            ),
            V && !be && /* @__PURE__ */ e.jsx(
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
            ne.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: V ? "导出参数无效，请检查项目和所选格式。" : ne.validationIssues.map((_, m) => /* @__PURE__ */ e.jsx("div", { children: _ }, m))
              }
            ),
            !V && /* @__PURE__ */ e.jsx(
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
                children: ne.content
              }
            ),
            W && T !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: T, max: 100 }),
              " ",
              T,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: q, onClick: _e, children: q ? "正在取消…" : "取消导出" })
            ] }),
            W && U && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: U.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: `badge ${U.audioSilent || !U.hasAudio ? "" : "badge-ok"}`,
                  "data-testid": "export-audio-status-badge",
                  style: U.audioSilent || !U.hasAudio ? { background: "rgba(251, 191, 36, 0.16)", color: "var(--accent-amber, #fbbf24)" } : void 0,
                  children: U.audioSilent || !U.hasAudio ? "静音导出" : typeof U.audioMeanVolumeDb == "number" && Number.isFinite(U.audioMeanVolumeDb) ? `有声 · ${U.audioMeanVolumeDb.toFixed(1)} dB` : "有声"
                }
              ) }),
              U.audioWarning && /* @__PURE__ */ e.jsx("p", { style: { margin: "6px 0 0", fontSize: 12, color: "var(--accent-amber, #fbbf24)" }, children: U.audioWarning }),
              /* @__PURE__ */ e.jsx("p", { children: U.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (U.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                U.durationSeconds.toFixed(2),
                " 秒 · ",
                U.width,
                " × ",
                U.height
              ] }),
              C?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                C?.revealExportedFile?.(U.outputPath).catch((_) => {
                  Y({ ok: !1, code: "REVEAL_FAILED", message: _ instanceof Error ? _.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              U.audioSilent && /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "badge",
                  "data-testid": "export-audio-status-badge",
                  style: { background: "rgba(248, 113, 113, 0.16)", color: "var(--accent-danger, #f87171)", marginRight: 8 },
                  children: "导出拦截 · 音轨静音"
                }
              ),
              U.message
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: oe ? /* @__PURE__ */ e.jsx("span", { role: "status", children: oe }) : V ? K ? "桌面端视频导出" : "离线导出方案" : `${ne.title} (${ne.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: W ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: X || !ne.validationValid || T !== null,
                      onClick: () => void $e(),
                      children: [
                        "导出 ",
                        y.toUpperCase()
                      ]
                    }
                  ) : j && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ne.validationValid || D || le,
                      onClick: () => void ge(),
                      children: V ? "生成离线导出方案" : `生成 ${w.toUpperCase()} 导出方案`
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
}, Et = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Pt(a, i) {
  const t = i && Object.hasOwn(Et, i) ? Et[i] : void 0;
  return a === void 0 || a > 100 || !t ? "报价未知" : `$${a}/${t}`;
}
const Ga = [void 0, "video", "image", "audio", "3d"], st = { limit: 5, includePricing: !0 }, Za = Object.entries(Qt).map(([a, i]) => `$${i.toFixed(2)}/s ${a}`).join(" · ");
function Ft({ endpointId: a }) {
  const i = ht(a);
  return i ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Za }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      i !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Jt,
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
  const d = $t.some((c) => c.modelId === t) || a.customFalEndpoints.some((c) => c.modelId === t), v = {
    modelId: t,
    displayName: i.displayName,
    modality: i.modality,
    category: i.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: i.category === "image-to-video",
    ...i.unitPriceUsd !== void 0 ? { unitPriceUsd: i.unitPriceUsd } : {},
    pricingUnit: i.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: ea(i.unitPriceUsd, i.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: i.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...a.enabledModelIds, t],
    customFalEndpoints: d ? a.customFalEndpoints : [...a.customFalEndpoints, v]
  };
}
function qa({ search: a, modelPool: i, updateModelPool: t }) {
  const [d, v] = n.useState(""), [c, l] = n.useState(st), [g, S] = n.useState(() => ({
    result: ot(st),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: j } = g, [C, w] = n.useState(!1);
  return n.useEffect(() => {
    let p = !0;
    const A = a ?? ot;
    return w(!0), Promise.resolve().then(() => A(c)).catch(() => ot(c)).then((O) => {
      p && (S(($) => {
        const P = !!c.cursor && $.result.source === O.source, N = new Set(P ? $.visitedCursors : []);
        c.cursor && N.add(c.cursor);
        const E = new Map(P ? $.result.models.map((k) => [k.endpointId, k]) : []);
        for (const k of O.models.slice(0, c.limit ?? 10)) E.set(k.endpointId, k);
        const f = O.hasMore && O.nextCursor && !N.has(O.nextCursor) ? O.nextCursor : null;
        return {
          result: { ...O, models: [...E.values()], nextCursor: f, hasMore: f !== null },
          visitedCursors: N
        };
      }), w(!1));
    }), () => {
      p = !1;
    };
  }, [c, a]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (p) => {
      p.preventDefault(), l({ ...st, q: d.trim(), modality: c.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Ga.map((p) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${c.modality === p ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": c.modality === p,
          onClick: () => l({ ...st, q: d.trim(), modality: p }),
          children: p ? pt[p] : "全部"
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
          onChange: (p) => v(p.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: C ? "正在搜索…" : j.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      j.models.map((p) => {
        const A = i.enabledModelIds.includes(p.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${p.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: p.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: p.endpointId, children: p.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: pt[p.modality] }),
            p.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: p.licenseType }),
            !ht(p.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Pt(p.unitPriceUsd, p.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Ft, { endpointId: p.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(Ka(i, p)),
              children: A ? "移出" : "加入并启用"
            }
          )
        ] }) }, p.endpointId);
      }),
      !C && j.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    j.hasMore && j.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: C,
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
  const [t, d] = n.useState(0), [v, c] = n.useState(), [l, g] = n.useState();
  n.useEffect(() => {
    if (!a) return;
    let j = !0;
    return c(void 0), Promise.resolve().then(() => a()).then(
      (C) => {
        j && c(C.engines);
      },
      () => {
        j && c(null);
      }
    ), () => {
      j = !1;
    };
  }, [a, t]), n.useEffect(() => {
    if (!l) return;
    const j = setTimeout(() => g(void 0), 2e3);
    return () => clearTimeout(j);
  }, [l]);
  const S = async (j) => {
    let C = !1;
    try {
      i ? C = await i(j) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(j), C = !0);
    } catch {
    }
    g({ copied: C });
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
          disabled: v === void 0,
          onClick: () => d((j) => j + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !a && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    a && v === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    ta.map((j) => {
      const C = a ? v?.find(({ engineId: w }) => w === j.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: j.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          a && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${C?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: C ? Wa(C) : v === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void S(j.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, j.engineId);
    }),
    !v?.some(({ ready: j }) => j) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: aa }),
    l && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${l.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: l.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const Mt = [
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
}, mt = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", Xa = 6e4, Ot = /* @__PURE__ */ new Set([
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
  modelPoolConfig: t = sa,
  budgetGuard: d = At,
  costLedger: v = [],
  cycleSpentUsd: c,
  currentRunSpentUsd: l = 0,
  initialVaultRecords: g,
  initialEncryptionAvailable: S = !1,
  onClose: j,
  onUpdateModelPool: C,
  onUpdateBudgetGuard: w,
  onListVaultSecrets: p,
  onSearchFalModels: A,
  onProbeExternalCodeVideoEngines: O,
  onCopyText: $,
  onUpsertVaultSecret: P,
  onDeleteVaultSecret: N,
  onVerifyVaultSecret: E,
  onFetchVaultProviderBalance: f,
  onVaultRecordsChange: k,
  onOpenOrcaDiagnostics: B
}) {
  const [I, z] = n.useState("fal"), [L, T] = n.useState(g ?? []), [ie, q] = n.useState(
    S
  ), [x, D] = n.useState(""), [Q, oe] = n.useState(!1), [te, U] = n.useState({}), [Y, ae] = n.useState(!1), [V, K] = n.useState(null), W = n.useRef(/* @__PURE__ */ new Set()), se = n.useRef(L);
  se.current = L;
  const ue = n.useRef({}), de = n.useRef(
    /* @__PURE__ */ new Set()
  ), ce = n.useRef(!0), X = n.useRef(k);
  X.current = k;
  const y = !!(p && P), H = y && ie;
  n.useEffect(() => (ce.current = !0, () => {
    ce.current = !1, de.current.clear();
  }), []);
  const pe = (r) => {
    const R = (ue.current[r] ?? 0) + 1;
    return ue.current[r] = R, R;
  }, me = (r, R) => {
    U((s) => {
      if (!!s[r] === R) return s;
      if (!R) {
        const b = { ...s };
        return delete b[r], b;
      }
      return { ...s, [r]: !0 };
    });
  }, [he, ye] = n.useState(!1), [h, Z] = n.useState(""), [ee, ve] = n.useState(""), [J, G] = n.useState(
    "video"
  ), [le, Ce] = n.useState("0.28"), [ne, we] = n.useState(
    null
  ), [be, ge] = n.useState(
    d.runCostCapUsd.toFixed(2)
  ), [_e, $e] = n.useState(
    d.projectCostCapUsd.toFixed(2)
  ), [_, m] = n.useState(
    d.cycleCostCapUsd.toFixed(2)
  ), [F, xe] = n.useState(
    d.cyclePeriod
  ), [Ie, Ee] = n.useState(null), [fe, Re] = n.useState(
    t.allowAllProviderModels === !1
  ), je = t.allowAllProviderModels !== !1;
  n.useEffect(() => {
    Re(!je);
  }, [je]), n.useEffect(() => {
    ge(d.runCostCapUsd.toFixed(2)), $e(d.projectCostCapUsd.toFixed(2)), m(d.cycleCostCapUsd.toFixed(2)), xe(d.cyclePeriod);
  }, [
    d.runCostCapUsd,
    d.projectCostCapUsd,
    d.cycleCostCapUsd,
    d.cyclePeriod
  ]), n.useEffect(() => {
    if (!a) {
      ae(!1), W.current.clear(), de.current.clear();
      for (const R of Mt)
        pe(R.id);
      U({});
      return;
    }
    if (!p) {
      ae(!0);
      return;
    }
    let r = !0;
    return ae(!1), p().then((R) => {
      r && (q(R.encryptionAvailable), T(R.records), X.current?.(R.records));
    }).catch(() => {
    }).finally(() => {
      r && ae(!0);
    }), () => {
      r = !1;
    };
  }, [a, p]);
  const ke = (r, R) => {
    T((s) => {
      const b = s.find((u) => u.providerId === r), Ne = R(b), o = Ne ? [...s.filter((u) => u.providerId !== r), Ne] : s.filter((u) => u.providerId !== r);
      return queueMicrotask(() => {
        X.current?.(o);
      }), o;
    });
  }, Ve = L.find(
    (r) => r.providerId === I
  ), He = Ve?.verifyStatus ?? "", Ge = Ve?.lastVerifiedAtIso ?? "";
  n.useEffect(() => {
    if (!a || !Y || !f || !Ot.has(I) || de.current.has(I)) return;
    const r = se.current.find(
      (u) => u.providerId === I
    );
    if (!r || r.verifyStatus !== "ok") return;
    const R = r.lastBalance?.checkedAtIso ? Date.parse(r.lastBalance.checkedAtIso) : Number.NaN;
    if (!!r.lastBalance && Number.isFinite(R) && Date.now() - R <= Xa) return;
    const b = `${I}:${r.lastVerifiedAtIso ?? ""}`;
    if (W.current.has(b)) return;
    W.current.add(b);
    const Ne = I, o = pe(Ne);
    me(Ne, !0), Promise.resolve().then(() => f(Ne)).then((u) => {
      if (!ce.current || ue.current[Ne] !== o)
        return;
      const M = u.lastBalance ?? u.balance;
      ke(Ne, (re) => u.record ? u.record : re ? { ...re, lastBalance: M } : null);
    }).catch(() => {
    }).finally(() => {
      ce.current && ue.current[Ne] === o && me(Ne, !1);
    });
  }, [
    a,
    Y,
    I,
    He,
    Ge,
    f
  ]);
  const Oe = n.useMemo(
    () => na(
      t.customFalEndpoints,
      $t
    ),
    [t.customFalEndpoints]
  ), Be = n.useMemo(
    () => ia(v),
    [v]
  ), Ye = Math.max(c ?? 0, Be), Ue = n.useMemo(
    () => oa({
      budgetGuard: d,
      runSpentUsd: l,
      projectSpentUsd: Be,
      cycleSpentUsd: Ye
    }),
    [d, l, Be, Ye]
  );
  if (!a) return null;
  const Te = L.find((r) => r.providerId === I) ?? null, Xe = async () => {
    if (!p) return;
    const r = await p();
    q(r.encryptionAvailable), T(r.records), X.current?.(r.records);
  }, De = async (r = I) => {
    if (!f || de.current.has(r)) return;
    de.current.add(r);
    const R = se.current.find(
      (b) => b.providerId === r
    );
    R && W.current.add(
      `${r}:${R.lastVerifiedAtIso ?? ""}`
    );
    const s = pe(r);
    me(r, !0);
    try {
      const b = await f(r);
      if (!ce.current || ue.current[r] !== s)
        return;
      const Ne = b.lastBalance ?? b.balance;
      ke(r, (o) => b.record ? b.record : o ? { ...o, lastBalance: Ne } : null);
    } catch {
    } finally {
      de.current.delete(r), ce.current && ue.current[r] === s && me(r, !1);
    }
  }, Me = async () => {
    if (!H || !P) return;
    const r = x.trim();
    if (!r) {
      K("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    oe(!0), K(null);
    try {
      const R = await P({
        providerId: I,
        rawApiKey: r
      });
      D(""), K(R.messageZh), R.ok && R.record ? ke(R.record.providerId, () => R.record) : await Xe();
    } finally {
      oe(!1);
    }
  }, Se = async () => {
    if (!E) {
      K("当前预览环境未连接连通性测试通道。");
      return;
    }
    oe(!0), K(null);
    try {
      const r = await E(I);
      K(r.messageZh);
      const R = r.record?.lastBalance ?? r.lastBalance;
      if (r.record) {
        const s = R ? { ...r.record, lastBalance: R } : r.record;
        ke(s.providerId, () => s);
      } else
        await Xe();
      r.ok && !R && f && Ot.has(I) && await De(I);
    } finally {
      oe(!1);
    }
  }, Qe = async () => {
    if (N) {
      oe(!0), K(null);
      try {
        await N(I), ke(I, () => null), D(""), K(`已清除 ${I} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        oe(!1);
      }
    }
  }, ze = (r) => {
    const s = t.enabledModelIds.includes(r) ? t.enabledModelIds.filter((b) => b !== r) : [...t.enabledModelIds, r];
    C({ enabledModelIds: s });
  }, Ze = () => {
    we(null);
    const r = h.trim().toLowerCase();
    if (!la(r)) {
      we(
        `端点 ID 格式需为 ${mt}。`
      );
      return;
    }
    const R = Number(le);
    if (!Number.isFinite(R) || R < 0 || R > 100) {
      we("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const s = ra.parse({
      modelId: r,
      displayName: ee.trim() || `自定义 · ${r}`,
      modality: J,
      isCustomEndpoint: !0,
      supportsImageToVideo: J === "video",
      estimatedUnitCostUsd: R,
      typicalLatencySec: J === "video" ? 30 : 6,
      strengthTags: J === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), b = [
      ...t.customFalEndpoints.filter(
        (o) => o.modelId !== s.modelId
      ),
      s
    ], Ne = t.enabledModelIds.includes(s.modelId) ? t.enabledModelIds : [...t.enabledModelIds, s.modelId];
    C({
      customFalEndpoints: b,
      enabledModelIds: Ne
    }), Z(""), ve(""), ye(!1);
  }, Ke = (r) => {
    C(r === "single" ? {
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
    const r = Number(be), R = Number(_e), s = Number(_), b = da.safeParse({
      ...d,
      runCostCapUsd: r,
      projectCostCapUsd: R,
      cycleCostCapUsd: s,
      cyclePeriod: F,
      autoFallbackToAskOnCap: !0
    });
    if (!b.success) {
      Ee({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    w(b.data), Ee({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${b.data.runCostCapUsd.toFixed(2)} / 工程 $${b.data.projectCostCapUsd.toFixed(2)} / ${ut[b.data.cyclePeriod]} $${b.data.cycleCostCapUsd.toFixed(2)}。`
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
                      className: `ovs-vault-hw-badge ${H ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: y ? ie ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                y && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Mt.map((r) => {
                    const R = L.find((s) => s.providerId === r.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": I === r.id,
                        "data-testid": `vault-provider-tab-${r.id}`,
                        className: `ovs-provider-tab ${I === r.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          z(r.id), D(""), K(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: r.labelZh }),
                          R && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      r.id
                    );
                  }) }),
                  (() => {
                    const r = Qa(
                      I,
                      Te
                    ), R = !!te[I], s = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${r.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: r.hintZh,
                          children: R ? "查询余额中…" : r.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !f || Q || R,
                          onClick: () => void De(),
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
                                const b = Ja(
                                  Te.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${b.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: b.text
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
                          I,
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
                        placeholder: I === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${I} API Key（硬件加密，永不写入工程文件）`,
                        value: x,
                        disabled: !H || Q,
                        onChange: (r) => D(r.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !H || Q,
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
                        disabled: !E || Q,
                        onClick: () => void Se(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !N || Q || !Te,
                        onClick: () => void Qe(),
                        children: "清除"
                      }
                    )
                  ] }),
                  V && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: V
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
                          "aria-pressed": je,
                          className: `ovs-mode-pill ${je ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => C({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !je,
                          className: `ovs-mode-pill ${je ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => C({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                je && /* @__PURE__ */ e.jsx(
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
                        onChange: (r) => C({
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
                    open: fe,
                    onToggle: (r) => Re(r.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        Oe.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Oe.map((r) => {
                        const R = ht(r.modelId), s = t.enabledModelIds.includes(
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
                                  !R && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Pt(
                                      r.unitPriceUsd ?? r.estimatedUnitCostUsd ?? void 0,
                                      r.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    r.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Ft, { endpointId: r.modelId })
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
                        ye((r) => !r), we(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: je ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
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
                          placeholder: mt,
                          value: h,
                          onChange: (r) => Z(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: ee,
                          onChange: (r) => ve(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: J,
                          onChange: (r) => G(r.target.value),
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
                          value: le,
                          onChange: (r) => Ce(r.target.value)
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
                      ne && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: ne })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            qa,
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
                      children: ["daily", "weekly", "monthly"].map((r) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${r}`,
                          className: `ovs-mode-pill ${F === r ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => xe(r),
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
                        value: be,
                        onChange: (r) => ge(r.target.value)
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
                        onChange: (r) => $e(r.target.value)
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
                        value: _,
                        onChange: (r) => m(r.target.value)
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
                Ie && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Ie.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Ie.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Fe.map(({ key: r, labelZh: R, usage: s }) => {
                  const b = Math.min(100, Math.round(s.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${r}`,
                      "data-tone": s.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: R }),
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
                            style: { width: `${b}%` }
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
          /* @__PURE__ */ e.jsx(Ya, { probe: O, copyText: $ }),
          B && /* @__PURE__ */ e.jsxs(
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
                    onClick: B,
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
  probeDurationMs: v,
  refreshing: c = !1,
  statusMessage: l = null,
  statusTone: g = "info",
  handoffPromptText: S = null,
  autoExpandPrompt: j = !1,
  hostOffline: C = !1,
  mcpInstallFailedBotIds: w,
  onClose: p,
  onRefresh: A,
  onAuthorizeBot: O,
  onEnsureBotVideoStudioMcp: $,
  onSetDefaultLead: P,
  onProposeNewBot: N,
  onCopyPrompt: E,
  onOpenRoleSoulEditor: f
}) {
  const [k, B] = n.useState(!1), [I, z] = n.useState(!1), [L, T] = n.useState(j), [ie, q] = n.useState(j);
  j && !ie ? (q(!0), T(!0)) : !j && ie && q(!1);
  const [x, D] = n.useState("idle"), [Q, oe] = n.useState("VideoDirectorBot"), [te, U] = n.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  ), Y = n.useRef(/* @__PURE__ */ new Set()), [ae, V] = n.useState(
    () => /* @__PURE__ */ new Set()
  ), [K, W] = n.useState(null);
  n.useEffect(() => {
    W(null);
  }, [l, a]);
  const se = w instanceof Set ? w : new Set(w ?? []), ue = (h) => {
    if (Y.current.has(h.botId))
      return;
    const Z = h.isRemoteHost && h.server?.serverTargetKind === "server" && h.server.on ? h.server.on : "local";
    if (!$) {
      O(h.botId, "bind", !0);
      return;
    }
    W(null), Y.current.add(h.botId), V(new Set(Y.current)), Promise.resolve($(h.botId, Z)).catch((ee) => {
      W(
        ee instanceof Error && ee.message ? ee.message : "重装 MCP 失败"
      );
    }).finally(() => {
      Y.current.delete(h.botId), V(new Set(Y.current));
    });
  };
  if (n.useEffect(() => {
    D("idle");
  }, [S]), !a) return null;
  const de = Array.isArray(t) ? t : [], ce = de.filter((h) => h.origin === "orca_real_bot"), X = ce.filter(
    (h) => h.linkState === "linked_ready" || h.linkState === "needs_mcp_setup"
  ), y = ce.filter(
    (h) => h.linkState === "capable_unbound"
  ), H = ce.filter(
    (h) => h.linkState === "unrelated_hidden"
  ), pe = de.filter(
    (h) => h.origin === "builtin_local_perspective"
  ), me = (h) => {
    h.preventDefault();
    const Z = Q.trim(), ee = te.trim();
    !Z || !ee || (D("idle"), N(Z, ee));
  }, he = async () => {
    if (!S || !E) return;
    let h = !1;
    try {
      h = !!await E(S);
    } catch {
      h = !1;
    }
    h ? D("copied") : (D("failed"), T(!0));
  }, ye = (h) => {
    const Z = h.hostLabel ?? (h.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${h.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${h.botId}`,
        children: Z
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
            v !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(v),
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
                onClick: A,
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
        (K ?? l) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${K ? "error" : g}`,
            role: (K ? "error" : g) === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": K ? "error" : g,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: K ?? l }),
              S && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": L,
                    onClick: () => T((h) => !h),
                    children: L ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                L && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: S
                    }
                  ),
                  E && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: x === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": x,
                      onClick: () => {
                        he();
                      },
                      children: x === "copied" ? "已重新复制 ✓" : x === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                X.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: pe.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: X.map((h) => {
                  const Z = h.botId === d, ee = se.has(h.botId), ve = C || h.linkState === "needs_mcp_setup" || ee, J = ae.has(h.botId), G = h.linkState === "linked_ready" && !h.paused && !ve;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${h.botId}`,
                      "data-link-state": h.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${G ? "dot-ok" : h.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: h.displayName }),
                              ye(h),
                              Z && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              h.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              !ve && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-signal-tag",
                                  "data-testid": `manage-bot-mcp-ready-${h.botId}`,
                                  children: "视频工具 MCP 已自动就绪"
                                }
                              ),
                              ve && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-state-badge ovs-state-error",
                                  "data-testid": `manage-bot-mcp-failed-${h.botId}`,
                                  children: C ? "主机离线 · MCP 待重装" : "MCP 安装未就绪"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          h.linkState === "linked_ready" && !Z && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${h.botId}`,
                              onClick: () => P(h.botId),
                              children: "设为默认"
                            }
                          ),
                          ve && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-reinstall-mcp-${h.botId}`,
                              disabled: J,
                              onClick: () => ue(h),
                              children: J ? "重装中…" : "重装 MCP"
                            }
                          ),
                          f && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${h.botId}`,
                              onClick: () => f(h.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${h.botId}`,
                              onClick: () => O(h.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    h.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: y.length })
                ] }),
                y.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: y.map((h) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${h.botId}`,
                    "data-link-state": h.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: h.displayName }),
                            ye(h),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: h.signals.hasVideoStudioMcp ? "视频工具已就绪" : h.signals.installedOvsSkills.length > 0 ? `含 ${h.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${h.botId}`,
                          onClick: () => O(
                            h.botId,
                            "bind",
                            !0
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  h.botId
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
                    "aria-expanded": k,
                    onClick: () => B((h) => !h),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        H.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: k ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                k && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: H.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : H.map((h) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${h.botId}`,
                        "data-link-state": h.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: h.displayName }),
                                ye(h),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${h.botId}`,
                              onClick: () => O(h.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      h.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: I ? /* @__PURE__ */ e.jsxs(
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
                    onChange: (h) => oe(h.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: te,
                    onChange: (h) => U(h.target.value)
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
                    onClick: () => z(!1),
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
              onClick: () => z(!0),
              children: "新建专属 Bot（复制指令并打开 Orca）"
            }
          ),
          f && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-headless-client-team-btn",
              onClick: () => f(void 0, "create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }) })
      ] })
    }
  );
}
const es = Object.freeze([]), Tt = Object.freeze({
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
  const d = new Set(i), v = a.filter((c) => d.has(c.botId));
  return v.find((c) => c.hasVideoStudioMcp)?.botId ?? v[0]?.botId ?? i[0] ?? "";
}
function nt(a) {
  return a.filter((i) => !i.isRemoteHost && ts(i)).map((i) => i.botId);
}
function Ms({
  open: a,
  initialTab: i = "import-group",
  locale: t,
  provisioningMode: d,
  existingGroups: v,
  discoveredBots: c = es,
  loadingGroups: l = !1,
  busy: g = !1,
  provisioningResult: S = null,
  statusMessage: j = null,
  statusTone: C = "info",
  errorMessage: w = null,
  autoExpandPrompt: p = !1,
  onClose: A,
  onRefreshGroups: O,
  onImportGroup: $,
  onProvisionTemplate: P,
  onRefreshTemplateStatus: N,
  onCopyGuidedSetup: E
}) {
  const f = n.useMemo(
    () => v.filter((o) => o.groupKind !== "custom_bots"),
    [v]
  ), k = n.useMemo(() => {
    const o = /* @__PURE__ */ new Map();
    for (const u of c)
      u.origin === "orca_real_bot" && !o.has(u.botId) && o.set(u.botId, as(u));
    for (const u of v)
      for (const M of u.members)
        o.has(M.botId) || o.set(M.botId, M);
    return Array.from(o.values());
  }, [c, v]), B = f.length > 0, I = f.find((o) => o.isVideoStudioCapable !== !1) ?? f[0] ?? null, [z, L] = n.useState(i), [T, ie] = n.useState(
    () => B ? "orca-group" : "custom-bots"
  ), [q, x] = n.useState(!1), [D, Q] = n.useState("all"), [oe, te] = n.useState(
    () => I?.groupId ?? ""
  ), [U, Y] = n.useState(
    () => B && I ? I.members.map((o) => o.botId) : nt(k)
  ), [ae, V] = n.useState(() => {
    const o = B && I ? I.members.map((M) => M.botId) : nt(k), u = B && I ? I.members : k;
    return Le(u, o, "");
  }), [K, W] = n.useState(!1), [se, ue] = n.useState(""), [de, ce] = n.useState("ai-ad-4bot-crew"), X = n.useMemo(
    () => et.find(
      (o) => o.templateId === de
    ) ?? et[0],
    [de]
  ), [y, H] = n.useState(
    X.defaultGroupName
  ), [pe, me] = n.useState(""), [he, ye] = n.useState(
    () => X.members.map((o) => o.roleKey)
  ), [h, Z] = n.useState(
    () => Object.fromEntries(
      X.members.map((o) => [o.roleKey, o.defaultName])
    )
  ), [ee, ve] = n.useState(
    () => X.members.find((o) => o.isDefaultLead)?.roleKey ?? X.members[0].roleKey
  ), [J, G] = n.useState(!1), [le, Ce] = n.useState(p), [ne, we] = n.useState(p);
  p && !ne ? (we(!0), Ce(!0)) : !p && ne && we(!1);
  const [be, ge] = n.useState(
    "idle"
  );
  n.useEffect(() => {
    a && (L(i), x(!1));
  }, [a, i]);
  const _e = n.useMemo(() => {
    const o = f.map((M) => `${M.groupId}:${M.members.map((re) => re.botId).join(",")}`).join("|"), u = k.map((M) => M.botId).join(",");
    return `${o}::${u}`;
  }, [f, k]);
  n.useEffect(() => {
    if (!q) {
      const o = f.length > 0 ? "orca-group" : "custom-bots";
      if (ie(o), o === "orca-group") {
        const u = f.find((M) => M.groupId === oe) ?? f.find((M) => M.isVideoStudioCapable !== !1) ?? f[0];
        if (u) {
          te(u.groupId);
          const M = u.members.map((re) => re.botId);
          Y(M), V(
            (re) => Le(u.members, M, re)
          );
        }
      } else {
        const u = nt(k);
        Y(u), V(
          (M) => Le(k, u, M)
        );
      }
    }
  }, [_e, q]);
  const $e = (o) => {
    const u = et.find(
      (M) => M.templateId === o
    );
    u && (ce(u.templateId), H(u.defaultGroupName), ye(u.members.map((M) => M.roleKey)), Z(
      Object.fromEntries(u.members.map((M) => [M.roleKey, M.defaultName]))
    ), ve(
      u.members.find((M) => M.isDefaultLead)?.roleKey ?? u.members[0].roleKey
    ), ge("idle"));
  }, _ = (o) => {
    ye((u) => {
      if (u.includes(o)) {
        if (u.length <= 1) return u;
        const M = u.filter((re) => re !== o);
        return ee === o && M[0] && ve(M[0]), M;
      }
      return [...u, o];
    });
  };
  if (!a) return null;
  const m = f.filter(
    (o) => o.isVideoStudioCapable !== !1
  ), F = f.filter(
    (o) => o.isVideoStudioCapable === !1
  ), xe = se.trim().toLowerCase(), Ie = xe ? F.map((o) => ({
    ...o,
    members: o.members.filter(
      (u) => u.displayName.toLowerCase().includes(xe) || u.specialtySummary.toLowerCase().includes(xe)
    )
  })).filter(
    (o) => o.name.toLowerCase().includes(xe) || o.members.length > 0
  ) : F, Ee = m.length > 0 ? K ? [...m, ...Ie] : m : K ? Ie : [], fe = Ee.find((o) => o.groupId === oe) ?? Ee[0] ?? null, Re = (o) => {
    if (x(!0), ie(o), o === "custom-bots") {
      const u = nt(k);
      Y(u), V(Le(k, u, ""));
    } else if (fe) {
      const u = fe.members.map((M) => M.botId);
      Y(u), V(Le(fe.members, u, ""));
    }
  }, je = (o) => {
    te(o.groupId);
    const u = o.members.map((M) => M.botId);
    Y(u), V(Le(o.members, u, ""));
  }, ke = T === "orca-group" ? fe?.members ?? [] : k, Ve = T === "custom-bots" && D === "local" ? k.filter((o) => !o.isRemoteHost) : ke, He = new Set(U), Ge = ke.filter(
    (o) => He.has(o.botId)
  ), Oe = Ge.length, Be = ke.length, Ye = ke.some((o) => !o.isRemoteHost), Ue = ke.some((o) => o.isRemoteHost === !0), Te = Ye && Ue, Xe = (o) => {
    Y((u) => {
      const M = u.includes(o), re = M ? u.filter((Je) => Je !== o) : [...u, o];
      return M && ae === o ? V(Le(ke, re, "")) : !M && !ae && V(o), re;
    });
  }, De = (o) => {
    Y((u) => u.includes(o) ? u : [...u, o]), V(o);
  }, Me = () => {
    const o = Ve.map((u) => u.botId);
    Y((u) => {
      const M = Array.from(/* @__PURE__ */ new Set([...u, ...o]));
      return V(
        (re) => Le(ke, M, re)
      ), M;
    });
  }, Se = () => {
    Y([]), V("");
  }, Qe = () => {
    const o = ke.filter((u) => !u.isRemoteHost).map((u) => u.botId);
    Y(o), V(
      (u) => Le(ke, o, u)
    );
  }, ze = () => {
    if (Oe === 0) return;
    const o = Ge.map((M) => M.botId), u = ae && o.includes(ae) ? ae : o[0] ?? null;
    if (T === "orca-group" && fe) {
      $({
        groupId: fe.groupId,
        groupName: fe.name,
        memberBotIds: o,
        defaultResponderBotId: u
      });
      return;
    }
    $({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: o,
      defaultResponderBotId: u
    });
  }, Ze = () => {
    const o = {};
    for (const M of he) {
      const re = (h[M] ?? "").trim();
      re && (o[M] = re);
    }
    const u = pe.trim();
    ge("idle"), P({
      templateId: X.templateId,
      groupName: y.trim() || X.defaultGroupName,
      selectedRoleKeys: [...he],
      memberNameOverrides: o,
      defaultLeadRoleKey: ee,
      ...u ? { worktreeSelector: u } : {}
    });
  }, Ke = () => {
    const o = X.members.filter((u) => he.includes(u.roleKey)).map((u) => ({
      roleKey: u.roleKey,
      requestedName: (h[u.roleKey] ?? u.defaultName).trim(),
      isDefaultLead: u.roleKey === ee
    }));
    N({
      templateId: X.templateId,
      groupName: y.trim() || X.defaultGroupName,
      memberRequests: o
    });
  }, Pe = S?.botPromptText ?? S?.guidedGroupSetupPayload?.starterPromptZh ?? null, qe = async () => {
    if (!Pe || !E) return;
    let o = !1;
    try {
      o = !!await E(Pe);
    } catch {
      o = !1;
    }
    o ? ge("copied") : (ge("failed"), Ce(!0));
  }, Fe = S?.memberStatuses ?? [], r = Fe.filter(
    (o) => o.state === "ready_linked" || o.state === "created_missing_mcp"
  ).length, R = Fe.length, s = f.length === 0 && k.length === 0, b = g ? "正在接入本工程…" : T === "orca-group" && fe ? `导入「${fe.name}」（${Oe} 位成员）` : `接入已选 ${Oe} 位 Bot`, Ne = (o) => /* @__PURE__ */ e.jsxs(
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
                onClick: Me,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: Se,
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
            Oe,
            " / ",
            Be,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ve.map((u) => {
          const M = He.has(u.botId), re = M && u.botId === ae, Je = u.hostLabel ?? (u.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${M ? "" : "ovs-bot-row-muted"}`,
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
                      checked: M,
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
                    className: `ovs-crown-btn ${re ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${u.botId}`,
                    "aria-pressed": re,
                    onClick: () => De(u.botId),
                    children: re ? "★ 默认负责人" : "☆ 设为默认"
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
              "aria-selected": z === "import-group",
              className: `ovs-wizard-tab-btn ${z === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => L("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": z === "create-template",
              className: `ovs-wizard-tab-btn ${z === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => L("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        j && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${C}`,
            role: C === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": C,
            children: j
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
        z === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${T === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": T === "orca-group",
                          onClick: () => Re("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${T === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": T === "custom-bots",
                          onClick: () => Re("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  T === "orca-group" && F.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    K && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: se,
                        onChange: (o) => ue(o.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": K,
                        onClick: () => W((o) => !o),
                        children: K ? "收起其他项目群组" : `展开其他项目群组 (${F.length})`
                      }
                    )
                  ] }),
                  T === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            onClick: () => Q("local"),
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
                      disabled: l,
                      onClick: O,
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
                        onClick: () => L("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : T === "orca-group" ? Ee.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      k.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => Re("custom-bots"),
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
                    children: Ee.map((o) => {
                      const u = fe?.groupId === o.groupId, M = o.hostLabel ?? (o.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${u ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${o.groupId}`,
                          "aria-pressed": u,
                          onClick: () => je(o),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: o.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${o.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${o.groupId}`,
                                    children: M
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  o.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: o.members.map((re) => re.displayName).join(" · ") })
                          ]
                        },
                        o.groupId
                      );
                    })
                  }
                ),
                fe && Ne(`成员勾选：${fe.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: g || !fe || Oe === 0,
                    onClick: ze,
                    children: b
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                Ne("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: g || Oe === 0,
                    onClick: ze,
                    children: b
                  }
                ) })
              ] })
            ]
          }
        ),
        z === "create-template" && /* @__PURE__ */ e.jsxs(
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
                    const u = o.templateId === X.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${u ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${o.templateId}`,
                        "aria-pressed": u,
                        onClick: () => $e(o.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: o.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              o.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: o.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: o.members.map((M) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: M.isDefaultLead ? `★ ${M.defaultName}` : M.defaultName }, M.roleKey)) })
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
                  "aria-expanded": J,
                  onClick: () => G((o) => !o),
                  children: J ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              J && /* @__PURE__ */ e.jsxs(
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
                            onChange: (o) => H(o.target.value),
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
                            value: pe,
                            onChange: (o) => me(o.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: X.members.map((o) => {
                      const u = he.includes(o.roleKey), M = o.roleKey === ee;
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
                                onChange: () => _(o.roleKey)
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
                                    value: h[o.roleKey] ?? o.defaultName,
                                    onChange: (re) => Z((Je) => ({
                                      ...Je,
                                      [o.roleKey]: re.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !u,
                                    className: `ovs-crown-btn ${M ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${o.roleKey}`,
                                    onClick: () => ve(o.roleKey),
                                    children: M ? "★ 默认" : "☆"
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
                    onClick: Ze,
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
                            R
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Fe.map((o) => {
                      const u = Tt[o.state] ?? Tt.awaiting_bot_chat_handoff;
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
                    "aria-expanded": le,
                    onClick: () => Ce((o) => !o),
                    children: le ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                le && /* @__PURE__ */ e.jsxs(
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
                          className: be === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": be,
                          onClick: () => {
                            qe();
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
function Os({
  open: a,
  locale: i,
  initialTab: t = "soul",
  bots: d,
  activeBotId: v = null,
  environmentId: c = "local",
  initialSoulState: l = null,
  onClose: g,
  onReadLocalBotSoul: S,
  onSaveLocalBotSoul: j,
  onMutateBotTools: C,
  onCreateClientHostedTeam: w
}) {
  const [p, A] = n.useState(t), [O, $] = n.useState(
    v ?? d[0]?.botId ?? ""
  ), [P, N] = n.useState(
    l
  ), [E, f] = n.useState(
    l?.editableBody ?? ""
  ), [k, B] = n.useState(
    l?.installedSkills ?? []
  ), [I, z] = n.useState(
    l?.hasVideoStudioMcp ?? !1
  ), [L, T] = n.useState(!1), [ie, q] = n.useState(null), [x, D] = n.useState(null), [Q, oe] = n.useState("OVS 创作团队"), [te, U] = n.useState("ovs-creative-team"), [Y, ae] = n.useState("video-director"), [V, K] = n.useState("分镜导演"), [W, se] = n.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (n.useEffect(() => {
    A(t);
  }, [t]), n.useEffect(() => {
    v && $(v);
  }, [v]), n.useEffect(() => {
    if (!(!a || p !== "soul" || !O || !S)) {
      if (l && l.botId === O) {
        N(l), f(l.editableBody), B(l.installedSkills), z(l.hasVideoStudioMcp);
        return;
      }
      T(!0), D(null), S({ botId: O, environmentId: c }).then((y) => {
        N(y), f(y.editableBody), B(y.installedSkills), z(y.hasVideoStudioMcp), !y.ok && y.error && D(y.error);
      }).catch((y) => {
        D(y instanceof Error ? y.message : String(y));
      }).finally(() => T(!1));
    }
  }, [a, p, O, c, S, l]), !a) return null;
  const ue = tt(E), de = async (y) => {
    if (y.preventDefault(), D(null), q(null), ue) {
      D(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (at(E) || jt(E)) {
      D(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!P || !j)) {
      T(!0);
      try {
        const H = await j({
          botId: P.botId,
          editableBody: E,
          expectedRedLinesSha256: P.redLinesSha256,
          enabledSkills: k
        });
        H.ok ? q(H.messageZh) : D(H.messageZh);
      } catch (H) {
        D(H instanceof Error ? H.message : String(H));
      } finally {
        T(!1);
      }
    }
  }, ce = async () => {
    if (!(!O || !C)) {
      T(!0), D(null), q(null);
      try {
        const H = await C({
          environmentId: c,
          botId: O,
          action: I ? "rm" : "add",
          toolName: "video-studio"
        });
        H.ok ? (z(H.hasVideoStudioMcp), q(H.messageZh)) : D(H.messageZh);
      } catch (y) {
        D(y instanceof Error ? y.message : String(y));
      } finally {
        T(!1);
      }
    }
  }, X = async (y) => {
    if (y.preventDefault(), D(null), q(null), tt(Q) || tt(V) || tt(W)) {
      D("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (at(Q) || at(V) || at(W) || jt(W)) {
      D("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (w) {
      T(!0);
      try {
        const H = await w({
          teamId: te.trim(),
          teamName: Q.trim(),
          environmentId: c,
          roles: [
            {
              roleSlug: Y.trim(),
              displayName: V.trim(),
              purpose: W.trim(),
              skills: gt.map((pe) => pe.skillId)
            }
          ]
        });
        H.ok ? q(H.messageZh) : D(H.error ?? H.messageZh);
      } catch (H) {
        D(H instanceof Error ? H.message : String(H));
      } finally {
        T(!1);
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
              "aria-selected": p === "soul",
              className: `ovs-import-mode-btn ${p === "soul" ? "ovs-import-mode-active" : ""}`,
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
              "aria-selected": p === "create_team",
              className: `ovs-import-mode-btn ${p === "create_team" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-create-team",
              onClick: () => A("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        ie && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: ie }),
        x && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: x }),
        p === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (y) => void de(y), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: O,
                onChange: (y) => $(y.target.value),
                children: d.map((y) => /* @__PURE__ */ e.jsxs("option", { value: y.botId, children: [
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
              I ? "已挂载" : "未挂载"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "soul-toggle-mcp-btn",
                disabled: L || !C,
                onClick: () => void ce(),
                children: I ? "移除 video-studio 工具" : "一键挂载 video-studio 工具"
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
                value: E,
                onChange: (y) => f(y.target.value)
              }
            )
          ] }),
          ue && /* @__PURE__ */ e.jsx(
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
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: gt.map((y) => {
              const H = k.includes(y.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: H,
                    onChange: (pe) => {
                      B(
                        (me) => pe.target.checked ? [.../* @__PURE__ */ new Set([...me, y.skillId])] : me.filter((he) => he !== y.skillId)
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
              disabled: L || ue || !P?.ok,
              children: L ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (y) => void X(y), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: Q,
                onChange: (y) => oe(y.target.value)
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
                value: te,
                onChange: (y) => U(y.target.value)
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
                onChange: (y) => ae(y.target.value)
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
                value: V,
                onChange: (y) => K(y.target.value)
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
                onChange: (y) => se(y.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: L || !w,
              children: L ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function ss(a) {
  return ca[a === "director-bot" || a === "visual-grade-bot" || a === "audio-beat-bot" || a === "edit-export-bot" ? a : "director-bot"];
}
function Ts({
  open: a,
  locale: i,
  pendingPatches: t,
  pendingNeedsMeCards: d,
  activeExecutionPlan: v,
  conflictSessions: c,
  autoApprovePolicy: l,
  conflictAuditLog: g,
  rolledBackAuditIds: S,
  activeComparePatchId: j,
  activeCompareCandidateId: C,
  pendingNeedsMeDecisionIds: w,
  onClose: p,
  onAcceptPatch: A,
  onRejectPatch: O,
  onToggleComparePatch: $,
  onSelectNeedsMeOption: P,
  onFreeformNeedsMeReply: N,
  onToggleSplitCompareCandidate: E,
  onToggleAutoApprovePolicy: f,
  onRollbackConflictAudit: k
}) {
  if (!a) return null;
  const B = new Set(S), I = [...g].reverse().find((z) => !B.has(z.auditId));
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
            children: d.map((z) => {
              const L = z.conflictId ? c.find((T) => T.conflictId === z.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                ga,
                {
                  locale: i,
                  card: z,
                  activePlan: v,
                  conflictSession: L,
                  autoApprovePolicy: l,
                  conflictAuditLog: g,
                  rolledBackAuditIds: S,
                  activeCompareCandidateId: C,
                  actionPending: !!w?.has(z.decisionId),
                  onSelectOption: P,
                  onFreeformReply: N,
                  onToggleSplitComparePatch: E,
                  onToggleAutoApprovePolicy: f,
                  onRollbackConflictAudit: k
                },
                z.decisionId
              );
            })
          }
        ),
        I && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                I.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => k(I.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        t.length === 0 && d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: t.map((z) => {
          const L = ss(z.authorBotId), T = j === z.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${z.patchId}`,
              style: { borderLeftColor: L.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${L.colorHex}26`,
                        color: L.colorHex,
                        borderColor: `${L.colorHex}66`
                      },
                      children: L.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: z.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${z.patchId}`,
                      onClick: () => A(z.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${T ? "aio-btn-active" : ""}`,
                      onClick: () => $(z.patchId),
                      children: T ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => O(z.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            z.patchId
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
  Ua as l,
  cs as m,
  ds as s
};
