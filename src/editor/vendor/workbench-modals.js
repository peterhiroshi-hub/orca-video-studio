/* Bundled offline from IcestoneTech/video-studio-core@b5edc263317d38f5d80a1dbc6ab26d5e50ce6a2b (@ovs/workbench-ui) */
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
  const t = i, d = t.budgetLabel ?? (typeof t.budgetUsd == "number" && Number.isFinite(t.budgetUsd) ? `$${t.budgetUsd.toFixed(2)}` : typeof t.budget == "number" && Number.isFinite(t.budget) ? `$${t.budget.toFixed(2)}` : t.budget), b = {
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
  }, c = Ia.safeParse(b);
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
  ), b = Ea(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), c = dt(t.videoPath, 4096), r = dt(t.scopeTag, 80);
  let g = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    g = t.report;
  else {
    const {
      contactSheetPngPath: N,
      contactSheetPreviewDataUrl: f,
      previewDataUrl: _,
      videoPath: u,
      scopeTag: A,
      ...$
    } = t;
    g = $;
  }
  const w = zt.safeParse(g);
  return w.success ? {
    report: w.data,
    ...d ? { contactSheetPngPath: d } : {},
    ...b ? { contactSheetPreviewDataUrl: b } : {},
    ...c ? { videoPath: c } : {},
    ...r ? { scopeTag: r } : {}
  } : null;
}
const Oa = /^\s*```ovs-treatment\s*$/, Ta = /^\s*```ovs-aesthetic-report\s*$/, Aa = /^\s*```\s*$/;
function ds(a) {
  const i = a.split(/\r\n?|\n/), t = [];
  let d = [];
  const b = () => {
    const r = d.join(`
`);
    d = [], r.trim().length > 0 && t.push({ kind: "markdown", text: r });
  };
  let c = 0;
  for (; c < i.length; ) {
    const r = i[c], g = Oa.test(r), w = !g && Ta.test(r);
    if (!g && !w) {
      d.push(r), c += 1;
      continue;
    }
    const N = c, f = [];
    c += 1;
    let _ = !1;
    for (; c < i.length; ) {
      if (Aa.test(i[c])) {
        _ = !0, c += 1;
        break;
      }
      f.push(i[c]), c += 1;
    }
    if (!_) {
      d.push(...i.slice(N, c));
      continue;
    }
    const u = f.join(`
`);
    if (g) {
      const A = _a(u);
      if (A) {
        b(), t.push({
          kind: "treatment",
          rawBlock: u,
          data: A
        });
        continue;
      }
    } else {
      const A = Ma(u);
      if (A) {
        b(), t.push({
          kind: "aesthetic-report",
          rawBlock: u,
          data: A
        });
        continue;
      }
    }
    d.push(...i.slice(N, c));
  }
  return b(), t;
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
  const d = Math.max(1, Math.min(30, a)), b = Math.max(60, Math.min(200, i)), c = Math.round(d * t), r = new Float32Array(c), g = Math.round(60 / b * t), w = Math.round(0.025 * t);
  for (let N = 0; N < c; N += g) {
    const f = Math.min(c, N + w);
    for (let _ = N; _ < f; _ += 1) {
      const u = 1 - (_ - N) / w, A = (_ - N) / t;
      r[_] = 0.85 * u * Math.sin(2 * Math.PI * 120 * A);
    }
  }
  return r;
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
  loading: b,
  statusMessage: c,
  onClose: r,
  onOpenNativeDialog: g,
  onNewProject: w,
  onSaveProject: N,
  onOpenKnownProject: f
}) {
  const _ = n.useRef(null);
  return n.useEffect(() => {
    if (!a || typeof window > "u" || typeof document > "u") return;
    const u = ($) => {
      $.key === "Escape" && ($.preventDefault(), $.stopPropagation(), r());
    }, A = ($) => {
      const T = $.target;
      T && (_.current?.contains(T) || T instanceof Element && T.closest('[data-testid="topbar-open-project-menu-btn"]') || r());
    };
    return window.addEventListener("keydown", u), document.addEventListener("mousedown", A), () => {
      window.removeEventListener("keydown", u), document.removeEventListener("mousedown", A);
    };
  }, [a, r]), a ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: _,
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
              children: i === "zh-CN" ? "从本地打开已有工程… (Cmd+O)" : "Open Project… (Cmd+O)"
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
                children: i === "zh-CN" ? "新建空白工程" : "New Project"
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
                children: i === "zh-CN" ? "保存工程" : "Save"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-section", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-heading", children: [
            /* @__PURE__ */ e.jsx("span", { children: i === "zh-CN" ? "已有本地项目" : "Local Projects" }),
            b && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "扫描中…" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-project-local-list", "data-testid": "project-menu-local-list", children: d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text aio-project-empty", children: b ? "正在读取本地项目…" : "暂无本地项目" }) : d.map((u) => {
            const A = !!(t && u.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${A ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: u.filePath,
                onClick: () => {
                  r(), f?.(u.filePath);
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
                    /* @__PURE__ */ e.jsx("span", { children: $a(u.updatedAtIso) })
                  ] })
                ]
              },
              u.filePath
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
  onSubmitTasteCorrection: b
}) {
  const [c, r] = n.useState(""), [g, w] = n.useState(
    "current_style"
  ), [N, f] = n.useState(!1), [_, u] = n.useState(null), [A, $] = n.useState(null);
  if (!a) return null;
  const T = g === "global" ? "global" : t.trim() || "current-style", D = (M) => {
    const y = !!_;
    u(null), $(null), r((k) => {
      const z = k.trim();
      if (y || !z || kt.includes(z))
        return M;
      const S = `${z}；${M}`;
      return S.length <= 140 ? S : M;
    });
  }, j = async (M) => {
    M.preventDefault(), u(null), $(null);
    const y = c.trim();
    if (!y) {
      u("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (y.length > 140) {
      u("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (Sa(y)) {
      u("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    f(!0);
    try {
      const k = await b({
        directive: y,
        scopeMode: g,
        scopeTag: T,
        report: i
      });
      if (k && !k.ok) {
        u("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      $("已沉淀到团队品味经验并派发局部返修"), r("");
    } catch (k) {
      u(
        k instanceof Error ? k.message : "提交品味纠偏失败，请检查输入。"
      );
    } finally {
      f(!1);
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
            onClick: () => D(M),
            children: M
          },
          M
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (M) => void j(M), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: c,
              disabled: N,
              onChange: (M) => {
                r(M.target.value), _ && u(null), A && $(null);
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
                  checked: g === "global",
                  onChange: () => w("global")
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
              disabled: N,
              children: N ? "正在沉淀并派发…" : "沉淀经验并立即返修"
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
  projectSpentUsd: b,
  costLedger: c,
  vaultRecords: r = [],
  onRefreshProviderBalance: g,
  onChangePermissionMode: w,
  onUpdateBudgetCap: N,
  onOpenModelSettings: f
}) {
  const [_, u] = n.useState(
    () => d.projectCostCapUsd.toFixed(2)
  ), [A, $] = n.useState(
    () => d.runCostCapUsd.toFixed(2)
  ), [T, D] = n.useState(null), [j, M] = n.useState(!1), y = n.useRef(!1), k = n.useRef(0), z = n.useRef(!0);
  if (n.useEffect(() => (z.current = !0, () => {
    z.current = !1, y.current = !1, k.current += 1;
  }), []), n.useEffect(() => {
    u(d.projectCostCapUsd.toFixed(2)), $(d.runCostCapUsd.toFixed(2)), D(null), a || (y.current = !1, k.current += 1, M(!1));
  }, [a, d.projectCostCapUsd, d.runCostCapUsd]), !a) return null;
  const S = Ht(d), B = Math.max(0.01, d.projectCostCapUsd), U = S ? 0 : Math.min(100, Math.round(b / B * 100)), O = `$${b.toFixed(2)}/$${Number.isInteger(d.projectCostCapUsd) ? d.projectCostCapUsd.toFixed(0) : d.projectCostCapUsd.toFixed(2)}`, te = () => {
    if (!N) return;
    const x = _.trim(), P = A.trim(), Y = x === "" ? Number.NaN : Number(x), se = P === "" ? Number.NaN : Number(P);
    if (!Number.isFinite(Y) || !Number.isFinite(se) || Y < 0 || Y > 1e5 || se < 0 || se > 100) {
      D(
        i === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let J = it(se, "runCostCapUsd"), L = it(Y, "projectCostCapUsd");
    const q = d.projectCostCapUsd <= 0 || d.runCostCapUsd <= 0, X = L < d.projectCostCapUsd - 1e-12, V = Math.abs(J - d.runCostCapUsd) <= 1e-12;
    q && L > d.projectCostCapUsd + 1e-12 && L > 0 && V && J <= 0 ? J = it(
      Math.min(At.runCostCapUsd, L),
      "runCostCapUsd"
    ) : J > L + 1e-12 && (X && V ? J = L : L = J), D(null), u(L.toFixed(2)), $(J.toFixed(2)), N(J, L);
  }, Z = Pa(r);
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
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: S ? i === "zh-CN" ? `单次上限 $0.00 · 工程 ${O}（$0 纯本地）` : `Run $0.00 · Project ${O} ($0 Local)` : `单次上限 $${d.runCostCapUsd.toFixed(2)} · 工程 ${O}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Ra.map((x) => {
          const P = t === x.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": P,
              className: `aio-chip-btn ${P ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${x.mode}`,
              title: x.descZh,
              onMouseDown: (Y) => Y.preventDefault(),
              onClick: () => w?.(x.mode),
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
              style: { width: `${U}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            U,
            "%"
          ] })
        ] }),
        Z && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: Z.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Fa(
                Z.providerId,
                Z.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: j || !g,
                  onMouseDown: (x) => x.preventDefault(),
                  onClick: () => {
                    if (!g || y.current) return;
                    y.current = !0;
                    const x = ++k.current;
                    M(!0), (async () => {
                      try {
                        await g(Z.providerId);
                      } catch {
                      } finally {
                        k.current === x && (y.current = !1, z.current && M(!1));
                      }
                    })();
                  },
                  children: j ? "刷新中" : "刷新"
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
                className: `aio-chip-btn ${S ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (x) => x.preventDefault(),
                onClick: () => {
                  D(null), N(0, 0);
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
                className: `aio-chip-btn ${!S && Math.abs(d.runCostCapUsd - x.run) <= 1e-6 && Math.abs(d.projectCostCapUsd - x.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (P) => P.preventDefault(),
                onClick: () => {
                  D(null), N(x.run, x.proj);
                },
                children: x.label
              },
              x.label
            )),
            f && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (x) => x.preventDefault(),
                onClick: f,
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
                  value: _,
                  onChange: (x) => {
                    u(x.target.value), T && D(null);
                  },
                  onKeyDown: (x) => {
                    x.key === "Enter" && (x.preventDefault(), x.stopPropagation(), te());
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
                    $(x.target.value), T && D(null);
                  },
                  onKeyDown: (x) => {
                    x.key === "Enter" && (x.preventDefault(), x.stopPropagation(), te());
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
                onClick: te,
                children: i === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          T && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: T })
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
  loadingModels: b = !1,
  engines: c,
  models: r,
  selectedAgentId: g,
  selectedModelId: w,
  selectedEffort: N,
  hasActiveSession: f,
  onSelectEngine: _,
  onSelectModel: u,
  onSelectEffort: A
}) {
  if (!a) return null;
  const $ = !t || c.length === 0, T = r.find((j) => j.modelId === w) ?? r.find((j) => j.isDefault) ?? r[0] ?? null, D = !!(T && T.effortsKnown !== !1 && T.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: $ ? /* @__PURE__ */ e.jsxs(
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: c.map((j) => {
          const M = j.agentId === g;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": M,
              className: `aio-chip-btn ${M ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${j.agentId}`,
              onMouseDown: (y) => y.preventDefault(),
              onClick: () => _(j.agentId),
              children: j.displayName
            },
            j.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "可用模型" : "MODELS" }),
        b ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : r.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: r.map((j) => {
          const M = j.modelId === T?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": M,
              className: `ovs-harness-menu-item ${M ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${j.modelId}`,
              onMouseDown: (y) => y.preventDefault(),
              onClick: () => u(
                j.modelId,
                j.defaultEffort ?? j.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  M ? "✓ " : "",
                  j.label
                ] }),
                j.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            j.modelId
          );
        }) }),
        D && T && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: T.efforts.map((j) => {
            const M = (N ?? T.defaultEffort) === j;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${M ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${j}`,
                onMouseDown: (y) => y.preventDefault(),
                onClick: () => A(j),
                children: za[j]
              },
              j
            );
          }) })
        ] }),
        f && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function Ns({
  open: a,
  locale: i,
  onPickAttachment: t,
  onTriggerMention: d,
  onTriggerSlash: b,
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
            onMouseDown: (r) => r.preventDefault(),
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
            onMouseDown: (r) => r.preventDefault(),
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
            onMouseDown: (r) => r.preventDefault(),
            onClick: b,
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
            onMouseDown: (r) => r.preventDefault(),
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
  mentionOnly: b,
  onSelectResponder: c,
  onSelectMentionOnly: r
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
          const w = !b && g.botId === d;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": w,
              className: `ovs-harness-menu-item ${w ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${g.botId}`,
              onMouseDown: (N) => N.preventDefault(),
              onClick: () => c(g.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  w ? "✓ " : "",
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
            "aria-selected": b,
            className: `ovs-harness-menu-item ${b ? "ovs-menu-item-selected" : ""}`,
            "data-testid": "replies-mention-only-btn",
            onMouseDown: (g) => g.preventDefault(),
            onClick: r,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                b ? "✓ " : "",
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
  activeEnvironmentId: b,
  sessions: c,
  activeSessionId: r,
  loading: g = !1,
  onClose: w,
  onSelectEnvironment: N,
  onSelectSession: f,
  onCreateNewSession: _,
  onRenameSession: u
}) {
  const [A, $] = n.useState(null), [T, D] = n.useState("");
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
                onMouseDown: (j) => j.preventDefault(),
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
                onMouseDown: (j) => j.preventDefault(),
                onClick: w,
                children: "×"
              }
            )
          ] })
        ] }),
        d.length > 0 && N && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: d.map((j) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${j.id === b ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${j.id}`,
              disabled: !j.reachable,
              onMouseDown: (M) => M.preventDefault(),
              onClick: () => N(j.id),
              children: [
                "🖥 ",
                j.label
              ]
            },
            j.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        g ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: c.map((j) => {
          const M = j.sessionId === r, y = j.isGroupReadonlyProxy || j.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${M ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${j.sessionId}`,
              children: A === j.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${j.sessionId}`,
                    value: T,
                    onChange: (k) => D(k.target.value),
                    onKeyDown: (k) => {
                      if (k.key === "Enter") {
                        k.preventDefault();
                        const z = T.trim();
                        z && u(j.sessionId, z), $(null);
                      } else k.key === "Escape" && (k.preventDefault(), $(null));
                    },
                    autoFocus: !0
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": `session-rename-save-${j.sessionId}`,
                    onClick: () => {
                      const k = T.trim();
                      k && u(j.sessionId, k), $(null);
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
                    "aria-selected": M,
                    disabled: y,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${j.sessionId}`,
                    onMouseDown: (k) => k.preventDefault(),
                    onClick: () => f(j.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        M ? "✓ " : "",
                        j.title
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-badges", children: [
                        j.isHome && /* @__PURE__ */ e.jsx("small", { children: "Home" }),
                        j.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "群只读" }),
                        j.modelId && /* @__PURE__ */ e.jsx("small", { children: j.modelId })
                      ] })
                    ]
                  }
                ),
                !y && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${j.sessionId}`,
                    "aria-label": `重命名 ${j.title}`,
                    onMouseDown: (k) => k.preventDefault(),
                    onClick: () => {
                      $(j.sessionId), D(j.title);
                    },
                    children: "重命名"
                  }
                )
              ] })
            },
            j.sessionId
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
  connectedMemberCount: b = 0,
  project: c,
  activeClip: r,
  activeGraph: g,
  luts: w,
  onToggleOpen: N,
  onUpdateColorGrade: f,
  onUpdateLut3d: _,
  onUpdateAudioMix: u,
  onSnapCutsToBeats: A,
  onApplyMotionTemplate: $,
  onSetClipTransition: T,
  onApplyCommercialMotion: D,
  onClearCommercialMotion: j,
  onApplyMotion3D: M,
  onClearMotion3D: y,
  onApplyProgrammaticMotion: k,
  onClearProgrammaticMotion: z,
  manimProbe: S = null,
  onApplyMathExplainer: B,
  onClearMathExplainer: U,
  onUpdateSubtitleCue: O
}) {
  const [te, Z] = n.useState(
    St[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [x, P] = n.useState("in"), [Y, se] = n.useState("circleopen"), [J, L] = n.useState(0.6), [q, X] = n.useState("kinetic_title"), [V, W] = n.useState(
    rt[0].defaultParams.title
  ), [K, Q] = n.useState(
    rt[0].defaultParams.subtitle
  ), [v, ne] = n.useState(320), [de, ee] = n.useState("#38BDF8"), C = ft[0], [H, he] = n.useState(C.id), [ue, be] = n.useState(
    C.defaultScene.headline
  ), [Ie, Ce] = n.useState(
    C.defaultScene.subtitle
  ), [ie, ce] = n.useState(
    C.defaultScene.accentColor
  ), [ke, ae] = n.useState(
    C.defaultScene.cameraOrbitDeg
  ), [G, le] = n.useState(
    C.defaultPostprocessing
  ), Ne = yt[0], [oe, Se] = n.useState(Ne.id), [me, xe] = n.useState(
    Ne.defaultParams.title
  ), [_e, $e] = n.useState(
    Ne.defaultParams.subtitle
  ), [I, p] = n.useState(Ne.defaultParams.bpm), [F, pe] = n.useState(
    Ne.defaultParams.accentColor
  ), we = xt[0], [Ee, je] = n.useState(we.id), [Re, ve] = n.useState(
    we.defaultScene.title
  ), [fe, Ve] = n.useState(
    we.defaultScene.subtitle
  ), [He, Ge] = n.useState(
    we.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Oe, Be] = n.useState(
    we.defaultScene.accentColor
  ), Ye = (s) => {
    je(s);
    const h = vt(s);
    ve(h.defaultScene.title), Ve(h.defaultScene.subtitle), Ge(
      h.defaultScene.equations[0] ?? h.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Be(h.defaultScene.accentColor);
  }, Ue = (s) => {
    he(s);
    const h = Ct(s);
    be(h.defaultScene.headline), Ce(h.defaultScene.subtitle), ce(h.defaultScene.accentColor), ae(h.defaultScene.cameraOrbitDeg), le(h.defaultPostprocessing);
  }, Te = (s) => {
    Se(s);
    const h = ya(s);
    xe(h.defaultParams.title), $e(h.defaultParams.subtitle), p(h.defaultParams.bpm), pe(h.defaultParams.accentColor);
  }, Xe = (s) => {
    X(s);
    const h = fa(s);
    W(h.defaultParams.title), Q(h.defaultParams.subtitle), ne(h.defaultParams.kpiValue), ee(h.defaultParams.accentColor);
  }, De = g?.nodes.find((s) => s.kind === "color_grade"), Me = g?.nodes.find((s) => s.kind === "lut_3d"), ye = De && De.kind === "color_grade" ? De.params : Gt, Qe = ua(w), ze = c.audioMixSpec, Ze = ze && ze.targetLufs <= -15 ? -16 : -14, Ke = ze?.ducking.enabled ?? !0, Pe = ze?.ducking.attenuationDb ?? -8, qe = c.tracks.find((s) => s.kind === "subtitle"), Fe = qe?.clips[0] ?? null, l = Fe?.subtitleCues[0] ?? null, R = (s) => {
    !g || !De || De.kind !== "color_grade" || f(g.id, De.id, {
      ...ye,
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
            onClick: N,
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? b > 0 ? `已绑定 ${b} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : b > 0 ? `${b} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              i,
              r?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((s) => typeof r.metadata?.[s] == "string" ? /* @__PURE__ */ e.jsx("p", { children: r.metadata[s] }, s) : null)
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    ye.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: ye.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (s) => R({ exposure: Number(s.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    ye.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: ye.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (s) => R({ contrast: Number(s.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    ye.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: ye.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (s) => R({ saturation: Number(s.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    ye.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: ye.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (s) => R({ temperature: Number(s.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    ye.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: ye.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (s) => {
                        const h = Number(s.target.value);
                        R({ lift: [h, h, h] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    ye.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: ye.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (s) => {
                        const h = Number(s.target.value);
                        R({ gamma: [h, h, h] });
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
                        onChange: (s) => _(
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
                        onChange: (s) => _(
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
                      onClick: () => u(-14, Ke, Pe),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ze === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-16, Ke, Pe),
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
                      onChange: (s) => u(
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
                            onClick: () => P("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${x === "out" ? "aio-btn-active" : ""}`,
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
                            value: Y,
                            onChange: (s) => se(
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
                          J.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: J,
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
                            disabled: !r,
                            onClick: () => {
                              r && T?.(r.id, x, {
                                id: `tr_${r.id}_${x}`,
                                presetId: Y,
                                durationSec: J,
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
                            disabled: !r || !(x === "in" ? r.transitionIn : r.transitionOut),
                            onClick: () => {
                              r && T?.(r.id, x, null);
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
                              className: `aio-pro-motion-chip ${q === s.id ? "aio-pro-motion-chip-active" : ""}`,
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
                            onChange: (s) => W(s.target.value)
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
                            value: K,
                            onChange: (s) => Q(s.target.value)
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
                              value: v,
                              onChange: (s) => ne(Math.max(0, Number(s.target.value) || 0))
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
                              value: de,
                              onChange: (s) => ee(s.target.value)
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
                              r && D?.(r.id, q, {
                                title: V.trim() || "ORCA VIDEO STUDIO",
                                subtitle: K,
                                kpiValue: v,
                                accentColor: de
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
                              r && j?.(r.id);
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
                                value: ue,
                                onChange: (s) => be(s.target.value)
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
                                  value: Ie,
                                  onChange: (s) => Ce(s.target.value)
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
                                  value: ie,
                                  onChange: (s) => ce(s.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              ke,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: ke,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (s) => ae(Number(s.target.value))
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
                                  onChange: (s) => le((h) => ({
                                    ...h,
                                    bloom: { ...h.bloom, enabled: s.target.checked }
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
                                onChange: (s) => le((h) => ({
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
                                  checked: G.glitch.enabled,
                                  onChange: (s) => le((h) => ({
                                    ...h,
                                    glitch: { ...h.glitch, enabled: s.target.checked }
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
                                onChange: (s) => le((h) => ({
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
                                  checked: G.noise.enabled,
                                  onChange: (s) => le((h) => ({
                                    ...h,
                                    noise: { ...h.noise, enabled: s.target.checked }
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
                                onChange: (s) => le((h) => ({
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
                                  checked: G.depthOfField.enabled,
                                  onChange: (s) => le((h) => ({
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
                                onChange: (s) => le((h) => ({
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
                                  checked: G.vignette.enabled,
                                  onChange: (s) => le((h) => ({
                                    ...h,
                                    vignette: { ...h.vignette, enabled: s.target.checked }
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
                                onChange: (s) => le((h) => ({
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
                                  checked: G.godRays.enabled,
                                  onChange: (s) => le((h) => ({
                                    ...h,
                                    godRays: { ...h.godRays, enabled: s.target.checked }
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
                                onChange: (s) => le((h) => ({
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
                                disabled: !r,
                                onClick: () => {
                                  if (!r) return;
                                  const s = Ct(H);
                                  M?.(r.id, {
                                    ...s.defaultScene,
                                    presetId: H,
                                    headline: ue.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ie,
                                    accentColor: ie,
                                    cameraOrbitDeg: ke,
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: yt.map((s) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${oe === s.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: me,
                                onChange: (s) => xe(s.target.value)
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
                                  onChange: (s) => p(Math.max(40, Math.min(240, Number(s.target.value) || 120)))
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
                                  onChange: (s) => pe(s.target.value)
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
                                  r && k?.(r.id, oe, {
                                    title: me.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: _e,
                                    bpm: I,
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
                                disabled: !r || !r.metadata?.programmaticMotion,
                                onClick: () => {
                                  r && z?.(r.id);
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
                              className: `aio-manim-readiness-badge ${S?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": S?.healthy ? "true" : "false",
                              title: S?.healthy ? `Manim ${S.version ?? ""} (${S.binaryPath ?? "manim"})` : S?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: S?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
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
                                onChange: (s) => ve(s.target.value)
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
                                disabled: !r,
                                onClick: () => {
                                  if (!r) return;
                                  const s = vt(Ee), h = He.trim(), ge = h ? [h, ...s.defaultScene.equations.slice(1)] : [...s.defaultScene.equations];
                                  B?.(r.id, {
                                    ...s.defaultScene,
                                    templateId: Ee,
                                    title: Re.trim() || s.defaultScene.title,
                                    subtitle: fe,
                                    equations: ge,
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
                                disabled: !r || !r.mathExplainer,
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
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          className: "aio-text-input",
                          "data-testid": "pro-ae-template-select",
                          value: te,
                          onChange: (s) => Z(s.target.value),
                          children: St.map((s) => /* @__PURE__ */ e.jsx("option", { value: s.id, children: s.name }, s.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !r,
                          onClick: () => {
                            r && $(r.id, te);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    qe && Fe && l && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: l.text,
                          onChange: (s) => O(qe.id, Fe.id, {
                            ...l,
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
  orcaConnection: b,
  orcaGroupTitle: c,
  discoveredBots: r,
  boundProjectPath: g,
  probing: w,
  onClose: N,
  onRecheckHost: f,
  onOpenOrcaApp: _,
  onImportTeam: u,
  onBindAndWatchProject: A,
  onCopyText: $
}) {
  const [T, D] = n.useState(null), [j, M] = n.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!a) return null;
  const y = d?.status ?? "not_installed", k = d?.installPluginCommand ?? Kt, z = g ?? b?.boundProjectPath ?? null, S = b?.liveSyncPhase ?? (z ? "watching" : "unbound"), B = r.filter((x) => x.origin === "orca_real_bot"), U = B.filter((x) => x.signals.explicitProjectBinding || x.linkState === "linked_ready"), O = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void _().then(D),
      children: "在 Orca 中打开"
    }
  ), te = async () => {
    const x = await $(k);
    D(
      x ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${k}`
    );
  }, Z = async () => {
    let x = z;
    if (x || (x = await A()), !x) return;
    const P = x, Y = qt({
      projectFilePath: P,
      projectName: t,
      userIntentZh: j.trim() || "请四位 Bot 协同优化当前视频工程"
    }), se = await $(Y);
    D(
      se ? `已复制多 Bot 协作指令（已嵌入工程路径：${P}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": y,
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
              onClick: N,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: k }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void te(),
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
              onClick: f,
              children: w ? "检测中…" : "安装好后重新检测"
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
                disabled: w,
                onClick: f,
                children: w ? "检测中…" : "重新检测"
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: k }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void te(),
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
              onClick: f,
              children: w ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        y === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: U.length > 0 ? La[S] ?? S : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${B.length} 位本机/远端真实 Bot` }),
          c?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: i === "zh-CN" ? `已绑定 Orca 协作群「${c}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${c}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          U.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: U.map((x) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: x.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: x.isRemoteHost ? `远端 · ${x.hostLabel ?? x.server?.name ?? x.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: x.paused ? "暂停" : x.linkState === "linked_ready" && d?.runtimeReachable ? "在线" : "待命" })
          ] }, x.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: z ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: j,
                onChange: (x) => M(x.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            O,
            U.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: u, children: "导入 Orca 团队" }),
            !z && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  A().then((x) => {
                    x && D(`已绑定并开启 Live Sync：${x}`);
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
                onClick: () => void Z(),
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
const Ba = {
  not_connected: "尚未关联远程仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已与云端同步",
  dirty_changes: "有本地改动待同步",
  syncing: "正在同步版本…",
  error: "同步遇到问题"
}, Dt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ua(a, i) {
  const t = a instanceof Error ? a.message : typeof a == "string" ? a : a != null ? String(a) : "", d = `${i ?? ""} ${t}`.replace(/`/g, "").trim(), b = d.toUpperCase(), c = d.toLowerCase();
  if (b.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (b.includes("UNTRUSTED_REPO_PATH") || b.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (b.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (b.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (b.includes("AUTH_REQUIRED") || c.includes("not logged into any github hosts") || c.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (b.includes("REMOTE_CONFLICT") || c.includes("non-fast-forward") || c.includes("fetch first") || c.includes("updates were rejected") || c.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (b.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (b.includes("INVALID_BRANCH_NAME"))
    return c.includes("directly from") || c.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (b.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (b.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先开启本地版本历史或关联远程仓库。";
  if (b.includes("ETIMEDOUT") || b.includes("ECONNREFUSED") || c.includes("timed out") || c.includes("timeout") || c.includes("could not resolve host") || c.includes("failed to connect") || c.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (b.includes("GH_COMMAND_FAILED") || b.includes("GIT_COMMAND_FAILED"))
    return c.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先选择或新建远程仓库。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const r = t.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !r || Dt.test(r) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : r;
}
function We(a, i) {
  const t = i.repoSlug.trim(), d = i.commitMessage.trim(), b = i.branchName.trim();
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
        branchName: b || "variant/bot-cut"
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
  projectId: b,
  projectName: c,
  activeTimelineName: r,
  accountContext: g,
  accountLoading: w = !1,
  versionHistory: N,
  historyLoading: f = !1,
  autoCheckpointEnabled: _ = !0,
  busy: u,
  statusMessage: A,
  onClose: $,
  onBindProject: T,
  onRefreshContext: D,
  onCopyText: j,
  onOpenExternalUrl: M,
  onToggleAutoCheckpoint: y,
  onRollbackVersion: k,
  onRunAction: z
}) {
  const S = r ? `更新「${r}」时间轴` : "保存当前剪辑版本", [B, U] = n.useState(t?.repoFullName ?? ""), [O, te] = n.useState(""), [Z, x] = n.useState("all"), [P, Y] = n.useState(!1), [se, J] = n.useState("variant/warm-cut"), [L, q] = n.useState(S), [X, V] = n.useState(!1), [W, K] = n.useState("existing"), [Q, v] = n.useState(""), [ne, de] = n.useState(() => It(c)), [ee, C] = n.useState(!1), [H, he] = n.useState(null), ue = n.useRef(t?.repoFullName), be = `${b ?? ""}\0${d ?? ""}`, Ie = n.useRef(be), Ce = n.useRef(!1);
  n.useEffect(() => {
    Ie.current !== be && (Ie.current = be, ue.current = null, U(""), te(""), x("all"), Y(!1), de(It(c)), he(null), V(!1), K("existing"));
  }, [be, c]), n.useEffect(() => {
    a && !Ce.current && (D?.(), he(null)), Ce.current = a;
  }, [a, D]), n.useEffect(() => {
    X || q(S);
  }, [X, S]), n.useEffect(() => {
    const p = t?.repoFullName;
    p && p !== ue.current && (ue.current = p, U((F) => F.trim().length === 0 ? p : F));
  }, [t?.repoFullName, be]);
  const ie = n.useMemo(() => {
    const p = [];
    g?.login && p.push(g.login);
    for (const F of g?.orgs ?? [])
      F && !p.includes(F) && p.push(F);
    for (const F of g?.repos ?? []) {
      const pe = F.nameWithOwner.split("/")[0]?.trim();
      pe && !p.includes(pe) && p.push(pe);
    }
    return p;
  }, [g?.login, g?.orgs, g?.repos]);
  n.useEffect(() => {
    !Q && ie[0] && v(ie[0]);
  }, [Q, ie]), n.useEffect(() => {
    Z !== "all" && !ie.includes(Z) && x("all");
  }, [ie, Z]);
  const ce = g?.repos ?? [], ke = n.useMemo(() => {
    const p = O.trim().toLowerCase();
    return ce.filter((F) => Z !== "all" && (F.nameWithOwner.split("/")[0] ?? "") !== Z ? !1 : p ? F.nameWithOwner.toLowerCase().includes(p) || (F.description?.toLowerCase().includes(p) ?? !1) : !0).slice(0, 50);
  }, [ce, O, Z]);
  if (!a) return null;
  const ae = t?.status ?? "not_connected", G = !!t?.repoFullName, le = G && (ae === "bound_clean" || ae === "dirty_changes" || ae === "syncing" || ae === "error"), Ne = !!(N?.isGitRepo || t?.lastCommitSha), oe = B.trim(), Se = wt(oe), me = t?.pendingChangeSummary ?? [], xe = {
    repoSlug: B,
    commitMessage: L,
    branchName: se
  }, _e = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, $e = A ? Dt.test(A) ? Ua(A) : A.replace(/`/g, "") : null, I = (p) => {
    M && M(p);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": ae,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: i === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !G && ae === "bound_clean" ? "本地 Git 版本历史已启用" : !G && ae === "dirty_changes" ? "有本地改动待快照" : Ba[ae] ?? ae })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: $,
              children: "×"
            }
          )
        ] }),
        ae === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                    onClick: () => j?.("gh auth login"),
                    children: "复制登录命令"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-recheck-auth-btn",
                    disabled: u || w,
                    onClick: () => D?.(),
                    children: "重新检测登录状态"
                  }
                )
              ] })
            ]
          }
        ),
        d && ae !== "auth_required" && !le && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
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
        !d && ae !== "auth_required" && /* @__PURE__ */ e.jsxs(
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
                    disabled: u,
                    onClick: () => void T(),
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
        !le && ae !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
          (w || g == null) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-loading", children: [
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
              ce.length,
              " 个仓库"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-refresh-repos",
                disabled: u || w,
                onClick: () => D?.(),
                children: "刷新仓库"
              }
            )
          ] }),
          !w && g != null && (g.status !== "authenticated" || !!g.messageZh) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-error", "data-testid": "github-account-error-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: g.messageZh?.replace(/`/g, "") || "GitHub 账号或仓库列表加载失败，请点击重试。" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-retry-repos",
                disabled: u || w,
                onClick: () => D?.(),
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
                "aria-selected": W === "existing",
                className: `aio-tool-btn ${W === "existing" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-existing",
                onClick: () => K("existing"),
                children: "关联已有仓库"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": W === "new_private",
                className: `aio-tool-btn ${W === "new_private" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-new-private",
                onClick: () => K("new_private"),
                children: "一键新建私有仓库"
              }
            )
          ] }),
          W === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            ce.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              ie.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-owner-filters", "data-testid": "github-owner-filters", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${Z === "all" ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": "github-owner-filter-all",
                    onClick: () => x("all"),
                    children: "全部"
                  }
                ),
                ie.map((p) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${Z === p ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": `github-owner-filter-${p}`,
                    onClick: () => x(p),
                    children: p
                  },
                  p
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
                  onChange: (p) => {
                    const F = p.target.value;
                    te(F), wt(F) && U(F.trim());
                  }
                }
              ),
              ke.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: ke.map((p) => {
                const F = oe === p.nameWithOwner;
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-repo-item ${F ? "aio-github-repo-item-selected" : ""}`,
                    "data-testid": `github-repo-item-${p.nameWithOwner}`,
                    onClick: () => U(p.nameWithOwner),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-github-repo-main", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-name", children: [
                          F ? "✓ " : "",
                          p.nameWithOwner
                        ] }),
                        p.description && /* @__PURE__ */ e.jsx("span", { className: "aio-github-repo-desc", title: p.description, children: p.description })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "badge", children: p.isPrivate ? "私有" : "公开" }),
                        p.updatedAt && /* @__PURE__ */ e.jsx("span", { children: _t(p.updatedAt) })
                      ] })
                    ]
                  },
                  p.nameWithOwner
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
                  onClick: () => Y((p) => !p),
                  children: P ? "收起手动输入" : "找不到目标仓库？手动输入 owner/repo"
                }
              ),
              P && /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-manual-repo-input",
                  placeholder: "输入 owner/repo（例如 IcestoneTech/brand-promo）",
                  value: B,
                  onChange: (p) => U(p.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-github-selected-preview", "data-testid": "github-selected-repo-preview", children: Se ? /* @__PURE__ */ e.jsxs("span", { children: [
              "已选仓库：",
              /* @__PURE__ */ e.jsx("code", { children: oe })
            ] }) : /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ce.length > 0 ? "请在上方列表点击选择仓库" : "请先重试加载仓库，或展开手动输入 owner/repo" }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: u || !Se,
                  onClick: () => z(
                    "connect_repo",
                    We("connect_repo", xe)
                  ),
                  children: "关联并同步"
                }
              ),
              !Ne && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-init-backup",
                  disabled: u,
                  onClick: () => z(
                    "init_backup",
                    We("init_backup", xe)
                  ),
                  children: "仅初始化本地备份"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", "data-testid": "github-new-private-panel", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-new-repo-row", children: [
              ie.length > 0 ? /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  value: Q || ie[0],
                  onChange: (p) => v(p.target.value),
                  children: ie.map((p) => /* @__PURE__ */ e.jsx("option", { value: p, children: p }, p))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: "owner / 组织名",
                  value: Q,
                  onChange: (p) => v(p.target.value)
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
                  value: ne,
                  onChange: (p) => de(p.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-connect-repo",
                disabled: u || !ne.trim(),
                onClick: () => {
                  const p = (Q || ie[0] || "").trim(), F = ne.trim(), pe = p ? `${p}/${F}` : F;
                  z("connect_repo", {
                    repoFullName: pe,
                    visibility: "private",
                    commitMessage: L.trim() || S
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
                    onClick: () => I(_e),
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
              /* @__PURE__ */ e.jsx("span", { "data-testid": "github-dirty-count", children: me.length > 0 ? G ? `${me.length} 处改动待同步` : `${me.length} 处本地改动` : G ? "已与云端同步" : "本地 Git 版本历史已启用" })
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
                  onClick: () => I(t.openPrUrl),
                  children: t.openPrUrl
                }
              )
            ] })
          ] }),
          me.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-diff-preview", "data-testid": "github-diff-preview", children: [
            me.slice(0, 4).map((p) => /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "• ",
              p
            ] }, p)),
            me.length > 4 && /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "…其余 ",
              me.length - 4,
              " 项"
            ] })
          ] }),
          me.length > 0 || ae === "dirty_changes" || ae === "error" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                "aria-label": "提交说明",
                value: L,
                onChange: (p) => {
                  V(!0), q(p.target.value);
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
                onClick: () => z(
                  "commit_version",
                  We("commit_version", xe)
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
                  onClick: () => I(_e),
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
                  onClick: () => D?.(),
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
                "aria-expanded": ee,
                onClick: () => C((p) => !p),
                children: /* @__PURE__ */ e.jsxs("span", { children: [
                  "分支与评审 / 高级 Git ",
                  ee ? "▴" : "▾"
                ] })
              }
            ),
            ee && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-advanced-body", "data-testid": "github-advanced-drawer", children: [
              /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                /* @__PURE__ */ e.jsx("span", { children: "变体分支名" }),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "github-branch-input",
                    value: se,
                    onChange: (p) => J(p.target.value)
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
                    onClick: () => z(
                      "create_variant_branch",
                      We("create_variant_branch", xe)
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
                    onClick: () => z(
                      "open_review_pr",
                      We("open_review_pr", xe)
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
                    onClick: () => z(
                      "init_backup",
                      We("init_backup", xe)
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
                      value: B,
                      onChange: (p) => U(p.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "github-action-connect-repo",
                      disabled: u,
                      onClick: () => z(
                        "connect_repo",
                        We("connect_repo", xe)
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
                  onChange: (p) => y(p.target.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "Agent 改片前自动存 Git 快照" })
            ] })
          ] }),
          N?.isGitRepo ? N.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "暂无提交记录" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: N.commits.map((p) => {
            const F = H === p.sha;
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: `aio-github-history-item ${p.isHead ? "aio-github-history-item-head" : ""}`,
                "data-testid": `github-history-item-${p.shortSha}`,
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-github-history-subject", title: p.subject, children: p.subject }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-badges", children: [
                      p.isHead && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前版本" }),
                      p.isAutoCheckpoint && /* @__PURE__ */ e.jsx("span", { className: "badge badge-tech", children: "Agent 自动快照" }),
                      p.isRollback && /* @__PURE__ */ e.jsx("span", { className: "badge", children: "回滚" })
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-meta", children: [
                    /* @__PURE__ */ e.jsx("code", { children: p.shortSha }),
                    /* @__PURE__ */ e.jsx("span", { children: _t(p.committedAtIso) }),
                    !p.isHead && k && !F && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${p.shortSha}`,
                        disabled: u,
                        onClick: () => he(p.sha),
                        children: "回滚到此版本"
                      }
                    )
                  ] }),
                  F && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${p.shortSha}`, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "确认回滚？当前改动会先自动存为保护快照，不会丢失任何音视频素材" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `github-rollback-confirm-${p.shortSha}`,
                          disabled: u,
                          onClick: () => {
                            he(null), k?.(p.sha);
                          },
                          children: "确认回滚"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `github-rollback-cancel-${p.shortSha}`,
                          onClick: () => he(null),
                          children: "取消"
                        }
                      )
                    ] })
                  ] })
                ]
              },
              p.sha
            );
          }) }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-history-empty", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: f ? "正在读取版本历史…" : "开启本地 Git 版本历史后，Agent 每次改片前将自动保存可随时无损回滚的快照。" }),
            d && !f && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-enable-local-history-btn",
                disabled: u,
                onClick: () => z("init_backup", {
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
  boundProjectPath: b,
  diagnostics: c,
  statusNote: r,
  onClose: g,
  onOpenProjectFile: w,
  onNewProject: N,
  onSaveProjectFile: f,
  onSaveProjectFileAs: _,
  onOpenModelSettings: u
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
          f && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: f,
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
        r && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: r })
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
  outputDir: b = ".work/renders",
  overlayAssets: c,
  captureOverlayAssets: r,
  provider: g,
  onClose: w,
  onPlanExport: N,
  hostAdapter: f
}) {
  const [_, u] = n.useState(t), [A, $] = n.useState(!0), [T, D] = n.useState(!0), [j, M] = n.useState(
    "relative"
  ), [y, k] = n.useState("h264_videotoolbox"), [z, S] = n.useState(!1), [B, U] = n.useState("mp4"), [O, te] = n.useState(null), [Z, x] = n.useState(!1), [P, Y] = n.useState(!1), [se, J] = n.useState(""), [L, q] = n.useState(), X = n.useRef(), V = _ === "local-render", W = !!f?.runLocalFfmpegExport, K = V ? f?.runLocalFfmpegExport : void 0, Q = ma(a, i && K ? f?.resolveMediaPlaybackUrl : void 0), [v, ne] = n.useState(), de = v === a.revision;
  n.useEffect(() => {
    ne(void 0), q(void 0);
  }, [i, a.id, V]);
  const ee = Q.pending || Q.empty || !!Q.missing.length && !de, C = y === "prores_ks" ? "mov" : B, H = Wt(a), he = Yt(a), ue = H.find((I) => I.id === he) ?? H[0], be = pa(ue), Ie = ha(a.settings.width, a.settings.height), Ce = H.length > 1 ? `-${Ha(ue.name, ue.id)}` : "", ie = n.useMemo(() => ({
    videoCodec: y,
    container: C,
    audioCodec: y === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${a.revision}${Ce}.${C}`
  }), [C, a.revision, Ce, y]), ce = y === "prores_ks" && z, ke = n.useMemo(
    () => ba(a, _, {
      otio: { includeTakeCandidates: A },
      fcpxml: { includeSubtitles: T, mediaPathMode: j },
      localRender: ie,
      alphaMode: ce ? "straight" : "none",
      outputDir: b,
      overlayAssets: c,
      // Only the main process can supply authorized media and temporary stills.
      provider: K ? null : g
    }),
    [
      a,
      _,
      K,
      A,
      T,
      j,
      ie,
      ce,
      b,
      c,
      g
    ]
  ), [ae, G] = n.useState(
    null
  ), [le, Ne] = n.useState(!1);
  n.useEffect(() => {
    if (!i || K || _ !== "local-render" || !r || c) {
      G(null), Ne(!1);
      return;
    }
    let I = !1;
    const p = typeof AbortController < "u" ? new AbortController() : null;
    return G(null), Ne(!0), xa(a, _, {
      otio: { includeTakeCandidates: A },
      fcpxml: { includeSubtitles: T, mediaPathMode: j },
      localRender: ie,
      alphaMode: ce ? "straight" : "none",
      outputDir: b,
      captureOverlayAssets: r,
      ...p ? { signal: p.signal } : {},
      provider: g
    }).then((F) => {
      I || p?.signal.aborted || G(F);
    }).catch(() => {
      I || p?.signal.aborted || G(null);
    }).finally(() => {
      I || p?.signal.aborted || Ne(!1);
    }), () => {
      I = !0, p?.abort();
    };
  }, [
    i,
    a,
    _,
    A,
    T,
    j,
    ie,
    K,
    ce,
    b,
    c,
    r,
    g
  ]);
  const oe = ae ?? ke, Se = n.useMemo(() => V ? W && oe.mode === "stage-a-preview" ? [] : oe.warnings.filter(
    (I) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(I)
  ) : oe.warnings, [W, V, oe.mode, oe.warnings]), me = n.useMemo(() => {
    const { videoTracks: I, video: p, audio: F, anyAudioSolo: pe, clipVolumeDb: we } = Xt(a.tracks), Ee = F.some((ve) => ve.mediaRef.kind !== "missing" && (we[ve.id] ?? 0) > -120), Re = !(pe && !I[0]?.solo) && p.some(
      (ve) => ve.mediaRef.kind !== "missing" && ve.mediaRef.metadata?.hasAudio === !0 && (we[ve.id] ?? 0) > -120
    );
    return Ee || Re;
  }, [a.tracks]);
  n.useEffect(() => f?.onLocalFfmpegExportProgress?.(({ jobId: I, percent: p }) => {
    X.current?.id === I && Number.isFinite(p) && te((F) => F === null ? null : Math.max(F, Math.min(p, 100)));
  }), [f]);
  const xe = async () => {
    if (!(!N || P)) {
      Y(!0), J("");
      try {
        V ? (await N(_, {
          localRender: ie,
          alphaMode: ce ? "straight" : "none",
          outputDir: b,
          overlayAssets: c
        }), J("已生成离线导出方案。")) : await N(_);
      } catch {
        J("无法保存导出方案，请重试。");
      } finally {
        Y(!1);
      }
    }
  }, _e = () => {
    X.current && (x(!0), X.current.abort.abort(), f?.cancelLocalFfmpegExport?.(X.current.id).catch(() => {
    }));
  }, $e = async () => {
    if (!K || X.current || ee) return;
    const I = crypto.randomUUID(), p = new AbortController();
    X.current = { id: I, abort: p }, te(0), q(void 0);
    try {
      const F = {
        ...ie,
        container: C,
        videoCodec: y,
        outputFileName: ie.outputFileName,
        audioCodec: ie.audioCodec,
        width: a.settings.width,
        height: a.settings.height,
        fps: a.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, pe = c ?? await r?.(a, F, { outputDir: b, signal: p.signal });
      p.signal.throwIfAborted(), q(await K({
        jobId: I,
        project: a,
        spec: F,
        overlayAssets: pe,
        includeSubtitles: T,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: de && !!Q.missing.length,
        alphaMode: ce ? "straight" : "none"
      }));
    } catch (F) {
      q(p.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: F instanceof Error ? F.message : "导出失败。" });
    } finally {
      X.current = void 0, te(null), x(!1);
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
                      ue.name,
                      " · ",
                      Ie,
                      " ·",
                      " ",
                      a.settings.width,
                      " × ",
                      a.settings.height,
                      " ·",
                      " ",
                      a.settings.fps,
                      " 帧/秒 · ",
                      be.toFixed(1),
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
                        className: `badge ${K && ee ? "" : oe.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: K && ee ? Q.pending ? "检查素材" : "待绑定素材" : oe.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    w && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: w,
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
                children: va.map((I) => {
                  const p = I.format === _;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": p,
                      className: `btn ${p ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        u(I.format), J("");
                      },
                      disabled: O !== null || P,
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
                  _ === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: A,
                        onChange: (I) => $(I.target.checked)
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
                          checked: T,
                          disabled: O !== null,
                          onChange: (I) => D(I.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    Q.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !Q.pending && !!Q.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        Q.missing.map((I) => I.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: de,
                            disabled: O !== null,
                            onChange: (I) => ne(I.target.checked ? a.revision : void 0)
                          }
                        ),
                        " ",
                        Q.draftLabel
                      ] })
                    ] })
                  ] }),
                  _ === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: T,
                          onChange: (I) => D(I.target.checked)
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
                          value: j,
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
                  V && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ct,
                          value: C,
                          disabled: y === "prores_ks" || O !== null,
                          onChange: (I) => U(I.target.value === "mov" ? "mov" : "mp4"),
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
                          value: y,
                          disabled: O !== null,
                          onChange: (I) => k(
                            I.target.value
                          ),
                          children: Va.map((I) => /* @__PURE__ */ e.jsx("option", { value: I.value, children: I.label }, I.value))
                        }
                      )
                    ] }),
                    y === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: z,
                          disabled: O !== null,
                          onChange: (I) => S(I.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !V && oe.metrics.map((I) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                I.label,
                ": ",
                I.value
              ] }, I.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                oe.fileName
              ] })
            ] }),
            (V && !W || Se.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  V && !W && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  Se.map((I, p) => /* @__PURE__ */ e.jsx("div", { children: I }, p))
                ]
              }
            ),
            V && !me && /* @__PURE__ */ e.jsx(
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
            oe.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: V ? "导出参数无效，请检查项目和所选格式。" : oe.validationIssues.map((I, p) => /* @__PURE__ */ e.jsx("div", { children: I }, p))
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
                children: oe.content
              }
            ),
            K && O !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: O, max: 100 }),
              " ",
              O,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: Z, onClick: _e, children: Z ? "正在取消…" : "取消导出" })
            ] }),
            K && L && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: L.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
              f?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                f?.revealExportedFile?.(L.outputPath).catch((I) => {
                  q({ ok: !1, code: "REVEAL_FAILED", message: I instanceof Error ? I.message : "无法显示导出文件。" });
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: se ? /* @__PURE__ */ e.jsx("span", { role: "status", children: se }) : V ? W ? "桌面端视频导出" : "离线导出方案" : `${oe.title} (${oe.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: K ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: ee || !oe.validationValid || O !== null,
                      onClick: () => void $e(),
                      children: [
                        "导出 ",
                        C.toUpperCase()
                      ]
                    }
                  ) : N && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !oe.validationValid || P || le,
                      onClick: () => void xe(),
                      children: V ? "生成离线导出方案" : `生成 ${_.toUpperCase()} 导出方案`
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
  const d = $t.some((c) => c.modelId === t) || a.customFalEndpoints.some((c) => c.modelId === t), b = {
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
    customFalEndpoints: d ? a.customFalEndpoints : [...a.customFalEndpoints, b]
  };
}
function qa({ search: a, modelPool: i, updateModelPool: t }) {
  const [d, b] = n.useState(""), [c, r] = n.useState(st), [g, w] = n.useState(() => ({
    result: ot(st),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: N } = g, [f, _] = n.useState(!1);
  return n.useEffect(() => {
    let u = !0;
    const A = a ?? ot;
    return _(!0), Promise.resolve().then(() => A(c)).catch(() => ot(c)).then(($) => {
      u && (w((T) => {
        const D = !!c.cursor && T.result.source === $.source, j = new Set(D ? T.visitedCursors : []);
        c.cursor && j.add(c.cursor);
        const M = new Map(D ? T.result.models.map((k) => [k.endpointId, k]) : []);
        for (const k of $.models.slice(0, c.limit ?? 10)) M.set(k.endpointId, k);
        const y = $.hasMore && $.nextCursor && !j.has($.nextCursor) ? $.nextCursor : null;
        return {
          result: { ...$, models: [...M.values()], nextCursor: y, hasMore: y !== null },
          visitedCursors: j
        };
      }), _(!1));
    }), () => {
      u = !1;
    };
  }, [c, a]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (u) => {
      u.preventDefault(), r({ ...st, q: d.trim(), modality: c.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Ga.map((u) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${c.modality === u ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": c.modality === u,
          onClick: () => r({ ...st, q: d.trim(), modality: u }),
          children: u ? pt[u] : "全部"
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
          value: d,
          onChange: (u) => b(u.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: f ? "正在搜索…" : N.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      N.models.map((u) => {
        const A = i.enabledModelIds.includes(u.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${u.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: u.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: u.endpointId, children: u.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: pt[u.modality] }),
            u.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: u.licenseType }),
            !ht(u.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Pt(u.unitPriceUsd, u.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Ft, { endpointId: u.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(Ka(i, u)),
              children: A ? "移出" : "加入并启用"
            }
          )
        ] }) }, u.endpointId);
      }),
      !f && N.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    N.hasMore && N.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: f,
        onClick: () => r({ ...c, cursor: N.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function Wa(a) {
  return a.ready ? "已就绪" : a.skillInstalled ? "仅 Skill 已装" : a.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Ya({ probe: a, copyText: i }) {
  const [t, d] = n.useState(0), [b, c] = n.useState(), [r, g] = n.useState();
  n.useEffect(() => {
    if (!a) return;
    let N = !0;
    return c(void 0), Promise.resolve().then(() => a()).then(
      (f) => {
        N && c(f.engines);
      },
      () => {
        N && c(null);
      }
    ), () => {
      N = !1;
    };
  }, [a, t]), n.useEffect(() => {
    if (!r) return;
    const N = setTimeout(() => g(void 0), 2e3);
    return () => clearTimeout(N);
  }, [r]);
  const w = async (N) => {
    let f = !1;
    try {
      i ? f = await i(N) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(N), f = !0);
    } catch {
    }
    g({ copied: f });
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
          disabled: b === void 0,
          onClick: () => d((N) => N + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !a && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    a && b === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    ta.map((N) => {
      const f = a ? b?.find(({ engineId: _ }) => _ === N.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: N.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: N.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          a && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${f?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: f ? Wa(f) : b === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void w(N.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, N.engineId);
    }),
    !b?.some(({ ready: N }) => N) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: aa }),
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
  costLedger: b = [],
  cycleSpentUsd: c,
  currentRunSpentUsd: r = 0,
  initialVaultRecords: g,
  initialEncryptionAvailable: w = !1,
  onClose: N,
  onUpdateModelPool: f,
  onUpdateBudgetGuard: _,
  onListVaultSecrets: u,
  onSearchFalModels: A,
  onProbeExternalCodeVideoEngines: $,
  onCopyText: T,
  onUpsertVaultSecret: D,
  onDeleteVaultSecret: j,
  onVerifyVaultSecret: M,
  onFetchVaultProviderBalance: y,
  onVaultRecordsChange: k,
  onOpenOrcaDiagnostics: z
}) {
  const [S, B] = n.useState("fal"), [U, O] = n.useState(g ?? []), [te, Z] = n.useState(
    w
  ), [x, P] = n.useState(""), [Y, se] = n.useState(!1), [J, L] = n.useState({}), [q, X] = n.useState(!1), [V, W] = n.useState(null), K = n.useRef(/* @__PURE__ */ new Set()), Q = n.useRef(U);
  Q.current = U;
  const v = n.useRef({}), ne = n.useRef(
    /* @__PURE__ */ new Set()
  ), de = n.useRef(!0), ee = n.useRef(k);
  ee.current = k;
  const C = !!(u && D), H = C && te;
  n.useEffect(() => (de.current = !0, () => {
    de.current = !1, ne.current.clear();
  }), []);
  const he = (l) => {
    const R = (v.current[l] ?? 0) + 1;
    return v.current[l] = R, R;
  }, ue = (l, R) => {
    L((s) => {
      if (!!s[l] === R) return s;
      if (!R) {
        const h = { ...s };
        return delete h[l], h;
      }
      return { ...s, [l]: !0 };
    });
  }, [be, Ie] = n.useState(!1), [Ce, ie] = n.useState(""), [ce, ke] = n.useState(""), [ae, G] = n.useState(
    "video"
  ), [le, Ne] = n.useState("0.28"), [oe, Se] = n.useState(
    null
  ), [me, xe] = n.useState(
    d.runCostCapUsd.toFixed(2)
  ), [_e, $e] = n.useState(
    d.projectCostCapUsd.toFixed(2)
  ), [I, p] = n.useState(
    d.cycleCostCapUsd.toFixed(2)
  ), [F, pe] = n.useState(
    d.cyclePeriod
  ), [we, Ee] = n.useState(null), [je, Re] = n.useState(
    t.allowAllProviderModels === !1
  ), ve = t.allowAllProviderModels !== !1;
  n.useEffect(() => {
    Re(!ve);
  }, [ve]), n.useEffect(() => {
    xe(d.runCostCapUsd.toFixed(2)), $e(d.projectCostCapUsd.toFixed(2)), p(d.cycleCostCapUsd.toFixed(2)), pe(d.cyclePeriod);
  }, [
    d.runCostCapUsd,
    d.projectCostCapUsd,
    d.cycleCostCapUsd,
    d.cyclePeriod
  ]), n.useEffect(() => {
    if (!a) {
      X(!1), K.current.clear(), ne.current.clear();
      for (const R of Mt)
        he(R.id);
      L({});
      return;
    }
    if (!u) {
      X(!0);
      return;
    }
    let l = !0;
    return X(!1), u().then((R) => {
      l && (Z(R.encryptionAvailable), O(R.records), ee.current?.(R.records));
    }).catch(() => {
    }).finally(() => {
      l && X(!0);
    }), () => {
      l = !1;
    };
  }, [a, u]);
  const fe = (l, R) => {
    O((s) => {
      const h = s.find((m) => m.providerId === l), ge = R(h), o = ge ? [...s.filter((m) => m.providerId !== l), ge] : s.filter((m) => m.providerId !== l);
      return queueMicrotask(() => {
        ee.current?.(o);
      }), o;
    });
  }, Ve = U.find(
    (l) => l.providerId === S
  ), He = Ve?.verifyStatus ?? "", Ge = Ve?.lastVerifiedAtIso ?? "";
  n.useEffect(() => {
    if (!a || !q || !y || !Ot.has(S) || ne.current.has(S)) return;
    const l = Q.current.find(
      (m) => m.providerId === S
    );
    if (!l || l.verifyStatus !== "ok") return;
    const R = l.lastBalance?.checkedAtIso ? Date.parse(l.lastBalance.checkedAtIso) : Number.NaN;
    if (!!l.lastBalance && Number.isFinite(R) && Date.now() - R <= Xa) return;
    const h = `${S}:${l.lastVerifiedAtIso ?? ""}`;
    if (K.current.has(h)) return;
    K.current.add(h);
    const ge = S, o = he(ge);
    ue(ge, !0), Promise.resolve().then(() => y(ge)).then((m) => {
      if (!de.current || v.current[ge] !== o)
        return;
      const E = m.lastBalance ?? m.balance;
      fe(ge, (re) => m.record ? m.record : re ? { ...re, lastBalance: E } : null);
    }).catch(() => {
    }).finally(() => {
      de.current && v.current[ge] === o && ue(ge, !1);
    });
  }, [
    a,
    q,
    S,
    He,
    Ge,
    y
  ]);
  const Oe = n.useMemo(
    () => na(
      t.customFalEndpoints,
      $t
    ),
    [t.customFalEndpoints]
  ), Be = n.useMemo(
    () => ia(b),
    [b]
  ), Ye = Math.max(c ?? 0, Be), Ue = n.useMemo(
    () => oa({
      budgetGuard: d,
      runSpentUsd: r,
      projectSpentUsd: Be,
      cycleSpentUsd: Ye
    }),
    [d, r, Be, Ye]
  );
  if (!a) return null;
  const Te = U.find((l) => l.providerId === S) ?? null, Xe = async () => {
    if (!u) return;
    const l = await u();
    Z(l.encryptionAvailable), O(l.records), ee.current?.(l.records);
  }, De = async (l = S) => {
    if (!y || ne.current.has(l)) return;
    ne.current.add(l);
    const R = Q.current.find(
      (h) => h.providerId === l
    );
    R && K.current.add(
      `${l}:${R.lastVerifiedAtIso ?? ""}`
    );
    const s = he(l);
    ue(l, !0);
    try {
      const h = await y(l);
      if (!de.current || v.current[l] !== s)
        return;
      const ge = h.lastBalance ?? h.balance;
      fe(l, (o) => h.record ? h.record : o ? { ...o, lastBalance: ge } : null);
    } catch {
    } finally {
      ne.current.delete(l), de.current && v.current[l] === s && ue(l, !1);
    }
  }, Me = async () => {
    if (!H || !D) return;
    const l = x.trim();
    if (!l) {
      W("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    se(!0), W(null);
    try {
      const R = await D({
        providerId: S,
        rawApiKey: l
      });
      P(""), W(R.messageZh), R.ok && R.record ? fe(R.record.providerId, () => R.record) : await Xe();
    } finally {
      se(!1);
    }
  }, ye = async () => {
    if (!M) {
      W("当前预览环境未连接连通性测试通道。");
      return;
    }
    se(!0), W(null);
    try {
      const l = await M(S);
      W(l.messageZh);
      const R = l.record?.lastBalance ?? l.lastBalance;
      if (l.record) {
        const s = R ? { ...l.record, lastBalance: R } : l.record;
        fe(s.providerId, () => s);
      } else
        await Xe();
      l.ok && !R && y && Ot.has(S) && await De(S);
    } finally {
      se(!1);
    }
  }, Qe = async () => {
    if (j) {
      se(!0), W(null);
      try {
        await j(S), fe(S, () => null), P(""), W(`已清除 ${S} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        se(!1);
      }
    }
  }, ze = (l) => {
    const s = t.enabledModelIds.includes(l) ? t.enabledModelIds.filter((h) => h !== l) : [...t.enabledModelIds, l];
    f({ enabledModelIds: s });
  }, Ze = () => {
    Se(null);
    const l = Ce.trim().toLowerCase();
    if (!la(l)) {
      Se(
        `端点 ID 格式需为 ${mt}。`
      );
      return;
    }
    const R = Number(le);
    if (!Number.isFinite(R) || R < 0 || R > 100) {
      Se("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const s = ra.parse({
      modelId: l,
      displayName: ce.trim() || `自定义 · ${l}`,
      modality: ae,
      isCustomEndpoint: !0,
      supportsImageToVideo: ae === "video",
      estimatedUnitCostUsd: R,
      typicalLatencySec: ae === "video" ? 30 : 6,
      strengthTags: ae === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), h = [
      ...t.customFalEndpoints.filter(
        (o) => o.modelId !== s.modelId
      ),
      s
    ], ge = t.enabledModelIds.includes(s.modelId) ? t.enabledModelIds : [...t.enabledModelIds, s.modelId];
    f({
      customFalEndpoints: h,
      enabledModelIds: ge
    }), ie(""), ke(""), Ie(!1);
  }, Ke = (l) => {
    f(l === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : l === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Pe = () => {
    const l = Number(me), R = Number(_e), s = Number(I), h = da.safeParse({
      ...d,
      runCostCapUsd: l,
      projectCostCapUsd: R,
      cycleCostCapUsd: s,
      cyclePeriod: F,
      autoFallbackToAskOnCap: !0
    });
    if (!h.success) {
      Ee({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    _(h.data), Ee({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${h.data.runCostCapUsd.toFixed(2)} / 工程 $${h.data.projectCostCapUsd.toFixed(2)} / ${ut[h.data.cyclePeriod]} $${h.data.cycleCostCapUsd.toFixed(2)}。`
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
                      className: `ovs-vault-hw-badge ${H ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: C ? te ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                C && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Mt.map((l) => {
                    const R = U.find((s) => s.providerId === l.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": S === l.id,
                        "data-testid": `vault-provider-tab-${l.id}`,
                        className: `ovs-provider-tab ${S === l.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          B(l.id), P(""), W(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: l.labelZh }),
                          R && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      l.id
                    );
                  }) }),
                  (() => {
                    const l = Qa(
                      S,
                      Te
                    ), R = !!J[S], s = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${l.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: l.hintZh,
                          children: R ? "查询余额中…" : l.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !y || Y || R,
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
                                const h = Ja(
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
                          S,
                          " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                        ] }),
                        s
                      ] }),
                      Te?.lastBalance?.status === "permission_required" && l.hintZh && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-vault-balance-hint",
                          "data-testid": "vault-balance-hint",
                          children: l.hintZh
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
                        placeholder: S === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${S} API Key（硬件加密，永不写入工程文件）`,
                        value: x,
                        disabled: !H || Y,
                        onChange: (l) => P(l.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !H || Y,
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
                        disabled: !M || Y,
                        onClick: () => void ye(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !j || Y || !Te,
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
                          "aria-pressed": ve,
                          className: `ovs-mode-pill ${ve ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => f({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !ve,
                          className: `ovs-mode-pill ${ve ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => f({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                ve && /* @__PURE__ */ e.jsx(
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
                        onChange: (l) => f({
                          preferMotionGraphicForGraphics: l.target.checked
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
                      ].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${l.id}`,
                          className: `ovs-mode-pill ${qe === l.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ke(l.id),
                          children: l.label
                        },
                        l.id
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
                    onToggle: (l) => Re(l.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        Oe.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Oe.map((l) => {
                        const R = ht(l.modelId), s = t.enabledModelIds.includes(
                          l.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${s ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${l.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: s,
                                  onChange: () => ze(l.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: l.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    pt[l.modality],
                                    l.isCustomEndpoint ? " · 自定义" : ""
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                                  /* @__PURE__ */ e.jsx(
                                    "code",
                                    {
                                      className: "ovs-model-endpoint-id",
                                      title: l.modelId,
                                      children: l.modelId
                                    }
                                  ),
                                  !R && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Pt(
                                      l.unitPriceUsd ?? l.estimatedUnitCostUsd ?? void 0,
                                      l.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    l.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Ft, { endpointId: l.modelId })
                              ] })
                            ]
                          },
                          l.modelId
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
                        Ie((l) => !l), Se(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ve ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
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
                          placeholder: mt,
                          value: Ce,
                          onChange: (l) => ie(l.target.value)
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
                          onChange: (l) => ke(l.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: ae,
                          onChange: (l) => G(l.target.value),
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
                          onChange: (l) => Ne(l.target.value)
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
                      oe && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: oe })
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
              updateModelPool: f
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
                      children: ["daily", "weekly", "monthly"].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${l}`,
                          className: `ovs-mode-pill ${F === l ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => pe(l),
                          children: ut[l]
                        },
                        l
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
                        onChange: (l) => xe(l.target.value)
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
                        onChange: (l) => $e(l.target.value)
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
                        onChange: (l) => p(l.target.value)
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
                we && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: we.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: we.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Fe.map(({ key: l, labelZh: R, usage: s }) => {
                  const h = Math.min(100, Math.round(s.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${l}`,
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
                            style: { width: `${h}%` }
                          }
                        ) })
                      ]
                    },
                    l
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(Ya, { probe: $, copyText: T }),
          z && /* @__PURE__ */ e.jsxs(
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
                    onClick: z,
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
  probeDurationMs: b,
  refreshing: c = !1,
  statusMessage: r = null,
  statusTone: g = "info",
  handoffPromptText: w = null,
  autoExpandPrompt: N = !1,
  onClose: f,
  onRefresh: _,
  onAuthorizeBot: u,
  onSetDefaultLead: A,
  onProposeNewBot: $,
  onCopyPrompt: T,
  onOpenRoleSoulEditor: D
}) {
  const [j, M] = n.useState(!1), [y, k] = n.useState(!1), [z, S] = n.useState(N), [B, U] = n.useState(N);
  N && !B ? (U(!0), S(!0)) : !N && B && U(!1);
  const [O, te] = n.useState("idle"), [Z, x] = n.useState("VideoDirectorBot"), [P, Y] = n.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (n.useEffect(() => {
    te("idle");
  }, [w]), !a) return null;
  const se = Array.isArray(t) ? t : [], J = se.filter((v) => v.origin === "orca_real_bot"), L = J.filter(
    (v) => v.linkState === "linked_ready" || v.linkState === "needs_mcp_setup"
  ), q = J.filter(
    (v) => v.linkState === "capable_unbound"
  ), X = J.filter(
    (v) => v.linkState === "unrelated_hidden"
  ), V = se.filter(
    (v) => v.origin === "builtin_local_perspective"
  ), W = (v) => {
    v.preventDefault();
    const ne = Z.trim(), de = P.trim();
    !ne || !de || (te("idle"), $(ne, de));
  }, K = async () => {
    if (!w || !T) return;
    let v = !1;
    try {
      v = !!await T(w);
    } catch {
      v = !1;
    }
    v ? te("copied") : (te("failed"), S(!0));
  }, Q = (v) => {
    const ne = v.hostLabel ?? (v.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${v.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${v.botId}`,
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
      "aria-label": i === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: i === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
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
                disabled: c,
                onClick: _,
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
                onClick: f,
                children: "×"
              }
            )
          ] })
        ] }),
        r && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${g}`,
            role: g === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": g,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: r }),
              w && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": z,
                    onClick: () => S((v) => !v),
                    children: z ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                z && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: w
                    }
                  ),
                  T && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: O === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": O,
                      onClick: () => {
                        K();
                      },
                      children: O === "copied" ? "已重新复制 ✓" : O === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                L.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: V.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: L.map((v) => {
                  const ne = v.botId === d, de = v.linkState === "linked_ready" && !v.paused;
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
                              className: `aio-status-dot ${de ? "dot-ok" : v.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: v.displayName }),
                              Q(v),
                              ne && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              v.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              v.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: v.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          v.linkState === "linked_ready" && !ne && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${v.botId}`,
                              onClick: () => A(v.botId),
                              children: "设为默认"
                            }
                          ),
                          v.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${v.botId}`,
                              onClick: () => u(v.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          D && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${v.botId}`,
                              onClick: () => D(v.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${v.botId}`,
                              onClick: () => u(v.botId, "unbind"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: q.length })
                ] }),
                q.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: q.map((v) => /* @__PURE__ */ e.jsxs(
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
                            Q(v),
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
                          onClick: () => u(
                            v.botId,
                            "bind",
                            !v.signals.hasVideoStudioMcp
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
                    "aria-expanded": j,
                    onClick: () => M((v) => !v),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        X.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: j ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                j && /* @__PURE__ */ e.jsx(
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
                                Q(v),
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
                              onClick: () => u(v.botId, "bind", !0),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: y ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: W,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: Z,
                    onChange: (v) => x(v.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: P,
                    onChange: (v) => Y(v.target.value)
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
          D && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-headless-client-team-btn",
              onClick: () => D(void 0, "create_team"),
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
  const d = new Set(i), b = a.filter((c) => d.has(c.botId));
  return b.find((c) => c.hasVideoStudioMcp)?.botId ?? b[0]?.botId ?? i[0] ?? "";
}
function nt(a) {
  return a.filter((i) => !i.isRemoteHost && ts(i)).map((i) => i.botId);
}
function Ms({
  open: a,
  initialTab: i = "import-group",
  locale: t,
  provisioningMode: d,
  existingGroups: b,
  discoveredBots: c = es,
  loadingGroups: r = !1,
  busy: g = !1,
  provisioningResult: w = null,
  statusMessage: N = null,
  statusTone: f = "info",
  errorMessage: _ = null,
  autoExpandPrompt: u = !1,
  onClose: A,
  onRefreshGroups: $,
  onImportGroup: T,
  onProvisionTemplate: D,
  onRefreshTemplateStatus: j,
  onCopyGuidedSetup: M
}) {
  const y = n.useMemo(
    () => b.filter((o) => o.groupKind !== "custom_bots"),
    [b]
  ), k = n.useMemo(() => {
    const o = /* @__PURE__ */ new Map();
    for (const m of c)
      m.origin === "orca_real_bot" && !o.has(m.botId) && o.set(m.botId, as(m));
    for (const m of b)
      for (const E of m.members)
        o.has(E.botId) || o.set(E.botId, E);
    return Array.from(o.values());
  }, [c, b]), z = y.length > 0, S = y.find((o) => o.isVideoStudioCapable !== !1) ?? y[0] ?? null, [B, U] = n.useState(i), [O, te] = n.useState(
    () => z ? "orca-group" : "custom-bots"
  ), [Z, x] = n.useState(!1), [P, Y] = n.useState("all"), [se, J] = n.useState(
    () => S?.groupId ?? ""
  ), [L, q] = n.useState(
    () => z && S ? S.members.map((o) => o.botId) : nt(k)
  ), [X, V] = n.useState(() => {
    const o = z && S ? S.members.map((E) => E.botId) : nt(k), m = z && S ? S.members : k;
    return Le(m, o, "");
  }), [W, K] = n.useState(!1), [Q, v] = n.useState(""), [ne, de] = n.useState("ai-ad-4bot-crew"), ee = n.useMemo(
    () => et.find(
      (o) => o.templateId === ne
    ) ?? et[0],
    [ne]
  ), [C, H] = n.useState(
    ee.defaultGroupName
  ), [he, ue] = n.useState(""), [be, Ie] = n.useState(
    () => ee.members.map((o) => o.roleKey)
  ), [Ce, ie] = n.useState(
    () => Object.fromEntries(
      ee.members.map((o) => [o.roleKey, o.defaultName])
    )
  ), [ce, ke] = n.useState(
    () => ee.members.find((o) => o.isDefaultLead)?.roleKey ?? ee.members[0].roleKey
  ), [ae, G] = n.useState(!1), [le, Ne] = n.useState(u), [oe, Se] = n.useState(u);
  u && !oe ? (Se(!0), Ne(!0)) : !u && oe && Se(!1);
  const [me, xe] = n.useState(
    "idle"
  );
  n.useEffect(() => {
    a && (U(i), x(!1));
  }, [a, i]);
  const _e = n.useMemo(() => {
    const o = y.map((E) => `${E.groupId}:${E.members.map((re) => re.botId).join(",")}`).join("|"), m = k.map((E) => E.botId).join(",");
    return `${o}::${m}`;
  }, [y, k]);
  n.useEffect(() => {
    if (!Z) {
      const o = y.length > 0 ? "orca-group" : "custom-bots";
      if (te(o), o === "orca-group") {
        const m = y.find((E) => E.groupId === se) ?? y.find((E) => E.isVideoStudioCapable !== !1) ?? y[0];
        if (m) {
          J(m.groupId);
          const E = m.members.map((re) => re.botId);
          q(E), V(
            (re) => Le(m.members, E, re)
          );
        }
      } else {
        const m = nt(k);
        q(m), V(
          (E) => Le(k, m, E)
        );
      }
    }
  }, [_e, Z]);
  const $e = (o) => {
    const m = et.find(
      (E) => E.templateId === o
    );
    m && (de(m.templateId), H(m.defaultGroupName), Ie(m.members.map((E) => E.roleKey)), ie(
      Object.fromEntries(m.members.map((E) => [E.roleKey, E.defaultName]))
    ), ke(
      m.members.find((E) => E.isDefaultLead)?.roleKey ?? m.members[0].roleKey
    ), xe("idle"));
  }, I = (o) => {
    Ie((m) => {
      if (m.includes(o)) {
        if (m.length <= 1) return m;
        const E = m.filter((re) => re !== o);
        return ce === o && E[0] && ke(E[0]), E;
      }
      return [...m, o];
    });
  };
  if (!a) return null;
  const p = y.filter(
    (o) => o.isVideoStudioCapable !== !1
  ), F = y.filter(
    (o) => o.isVideoStudioCapable === !1
  ), pe = Q.trim().toLowerCase(), we = pe ? F.map((o) => ({
    ...o,
    members: o.members.filter(
      (m) => m.displayName.toLowerCase().includes(pe) || m.specialtySummary.toLowerCase().includes(pe)
    )
  })).filter(
    (o) => o.name.toLowerCase().includes(pe) || o.members.length > 0
  ) : F, Ee = p.length > 0 ? W ? [...p, ...we] : p : W ? we : [], je = Ee.find((o) => o.groupId === se) ?? Ee[0] ?? null, Re = (o) => {
    if (x(!0), te(o), o === "custom-bots") {
      const m = nt(k);
      q(m), V(Le(k, m, ""));
    } else if (je) {
      const m = je.members.map((E) => E.botId);
      q(m), V(Le(je.members, m, ""));
    }
  }, ve = (o) => {
    J(o.groupId);
    const m = o.members.map((E) => E.botId);
    q(m), V(Le(o.members, m, ""));
  }, fe = O === "orca-group" ? je?.members ?? [] : k, Ve = O === "custom-bots" && P === "local" ? k.filter((o) => !o.isRemoteHost) : fe, He = new Set(L), Ge = fe.filter(
    (o) => He.has(o.botId)
  ), Oe = Ge.length, Be = fe.length, Ye = fe.some((o) => !o.isRemoteHost), Ue = fe.some((o) => o.isRemoteHost === !0), Te = Ye && Ue, Xe = (o) => {
    q((m) => {
      const E = m.includes(o), re = E ? m.filter((Je) => Je !== o) : [...m, o];
      return E && X === o ? V(Le(fe, re, "")) : !E && !X && V(o), re;
    });
  }, De = (o) => {
    q((m) => m.includes(o) ? m : [...m, o]), V(o);
  }, Me = () => {
    const o = Ve.map((m) => m.botId);
    q((m) => {
      const E = Array.from(/* @__PURE__ */ new Set([...m, ...o]));
      return V(
        (re) => Le(fe, E, re)
      ), E;
    });
  }, ye = () => {
    q([]), V("");
  }, Qe = () => {
    const o = fe.filter((m) => !m.isRemoteHost).map((m) => m.botId);
    q(o), V(
      (m) => Le(fe, o, m)
    );
  }, ze = () => {
    if (Oe === 0) return;
    const o = Ge.map((E) => E.botId), m = X && o.includes(X) ? X : o[0] ?? null;
    if (O === "orca-group" && je) {
      T({
        groupId: je.groupId,
        groupName: je.name,
        memberBotIds: o,
        defaultResponderBotId: m
      });
      return;
    }
    T({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: o,
      defaultResponderBotId: m
    });
  }, Ze = () => {
    const o = {};
    for (const E of be) {
      const re = (Ce[E] ?? "").trim();
      re && (o[E] = re);
    }
    const m = he.trim();
    xe("idle"), D({
      templateId: ee.templateId,
      groupName: C.trim() || ee.defaultGroupName,
      selectedRoleKeys: [...be],
      memberNameOverrides: o,
      defaultLeadRoleKey: ce,
      ...m ? { worktreeSelector: m } : {}
    });
  }, Ke = () => {
    const o = ee.members.filter((m) => be.includes(m.roleKey)).map((m) => ({
      roleKey: m.roleKey,
      requestedName: (Ce[m.roleKey] ?? m.defaultName).trim(),
      isDefaultLead: m.roleKey === ce
    }));
    j({
      templateId: ee.templateId,
      groupName: C.trim() || ee.defaultGroupName,
      memberRequests: o
    });
  }, Pe = w?.botPromptText ?? w?.guidedGroupSetupPayload?.starterPromptZh ?? null, qe = async () => {
    if (!Pe || !M) return;
    let o = !1;
    try {
      o = !!await M(Pe);
    } catch {
      o = !1;
    }
    o ? xe("copied") : (xe("failed"), Ne(!0));
  }, Fe = w?.memberStatuses ?? [], l = Fe.filter(
    (o) => o.state === "ready_linked" || o.state === "created_missing_mcp"
  ).length, R = Fe.length, s = y.length === 0 && k.length === 0, h = g ? "正在接入本工程…" : O === "orca-group" && je ? `导入「${je.name}」（${Oe} 位成员）` : `接入已选 ${Oe} 位 Bot`, ge = (o) => /* @__PURE__ */ e.jsxs(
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
                onClick: ye,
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
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ve.map((m) => {
          const E = He.has(m.botId), re = E && m.botId === X, Je = m.hostLabel ?? (m.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${E ? "" : "ovs-bot-row-muted"}`,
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
                      checked: E,
                      onChange: () => Xe(m.botId)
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
                          children: Je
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
                    className: `ovs-crown-btn ${re ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${m.botId}`,
                    "aria-pressed": re,
                    onClick: () => De(m.botId),
                    children: re ? "★ 默认负责人" : "☆ 设为默认"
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
              "aria-selected": B === "import-group",
              className: `ovs-wizard-tab-btn ${B === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": B === "create-template",
              className: `ovs-wizard-tab-btn ${B === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => U("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        N && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${f}`,
            role: f === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": f,
            children: N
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
        B === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          onClick: () => Re("orca-group"),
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
                          onClick: () => Re("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  O === "orca-group" && F.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    W && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: Q,
                        onChange: (o) => v(o.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": W,
                        onClick: () => K((o) => !o),
                        children: W ? "收起其他项目群组" : `展开其他项目群组 (${F.length})`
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
                            className: `ovs-import-mode-btn ${P === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": P === "local",
                            onClick: () => Y("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${P === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": P === "all",
                            onClick: () => Y("all"),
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
                      onClick: $,
                      children: r ? "刷新中…" : "刷新发现"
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
              ) : O === "orca-group" ? Ee.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                      const m = je?.groupId === o.groupId, E = o.hostLabel ?? (o.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${m ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${o.groupId}`,
                          "aria-pressed": m,
                          onClick: () => ve(o),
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
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: o.members.map((re) => re.displayName).join(" · ") })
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
                    disabled: g || !je || Oe === 0,
                    onClick: ze,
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
                    disabled: g || Oe === 0,
                    onClick: ze,
                    children: h
                  }
                ) })
              ] })
            ]
          }
        ),
        B === "create-template" && /* @__PURE__ */ e.jsxs(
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
                    const m = o.templateId === ee.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${m ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${o.templateId}`,
                        "aria-pressed": m,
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
                  "aria-expanded": ae,
                  onClick: () => G((o) => !o),
                  children: ae ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              ae && /* @__PURE__ */ e.jsxs(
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
                            value: he,
                            onChange: (o) => ue(o.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ee.members.map((o) => {
                      const m = be.includes(o.roleKey), E = o.roleKey === ce;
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
                                    disabled: !m,
                                    value: Ce[o.roleKey] ?? o.defaultName,
                                    onChange: (re) => ie((Je) => ({
                                      ...Je,
                                      [o.roleKey]: re.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !m,
                                    className: `ovs-crown-btn ${E ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${o.roleKey}`,
                                    onClick: () => ke(o.roleKey),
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
                    disabled: g || be.length === 0,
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
                            l,
                            " / ",
                            R
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Fe.map((o) => {
                      const m = Tt[o.state] ?? Tt.awaiting_bot_chat_handoff;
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
              Pe && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": le,
                    onClick: () => Ne((o) => !o),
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
                          className: me === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": me,
                          onClick: () => {
                            qe();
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
function Os({
  open: a,
  locale: i,
  initialTab: t = "soul",
  bots: d,
  activeBotId: b = null,
  environmentId: c = "local",
  initialSoulState: r = null,
  onClose: g,
  onReadLocalBotSoul: w,
  onSaveLocalBotSoul: N,
  onMutateBotTools: f,
  onCreateClientHostedTeam: _
}) {
  const [u, A] = n.useState(t), [$, T] = n.useState(
    b ?? d[0]?.botId ?? ""
  ), [D, j] = n.useState(
    r
  ), [M, y] = n.useState(
    r?.editableBody ?? ""
  ), [k, z] = n.useState(
    r?.installedSkills ?? []
  ), [S, B] = n.useState(
    r?.hasVideoStudioMcp ?? !1
  ), [U, O] = n.useState(!1), [te, Z] = n.useState(null), [x, P] = n.useState(null), [Y, se] = n.useState("OVS 创作团队"), [J, L] = n.useState("ovs-creative-team"), [q, X] = n.useState("video-director"), [V, W] = n.useState("分镜导演"), [K, Q] = n.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (n.useEffect(() => {
    A(t);
  }, [t]), n.useEffect(() => {
    b && T(b);
  }, [b]), n.useEffect(() => {
    if (!(!a || u !== "soul" || !$ || !w)) {
      if (r && r.botId === $) {
        j(r), y(r.editableBody), z(r.installedSkills), B(r.hasVideoStudioMcp);
        return;
      }
      O(!0), P(null), w({ botId: $, environmentId: c }).then((C) => {
        j(C), y(C.editableBody), z(C.installedSkills), B(C.hasVideoStudioMcp), !C.ok && C.error && P(C.error);
      }).catch((C) => {
        P(C instanceof Error ? C.message : String(C));
      }).finally(() => O(!1));
    }
  }, [a, u, $, c, w, r]), !a) return null;
  const v = tt(M), ne = async (C) => {
    if (C.preventDefault(), P(null), Z(null), v) {
      P(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (at(M) || jt(M)) {
      P(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!D || !N)) {
      O(!0);
      try {
        const H = await N({
          botId: D.botId,
          editableBody: M,
          expectedRedLinesSha256: D.redLinesSha256,
          enabledSkills: k
        });
        H.ok ? Z(H.messageZh) : P(H.messageZh);
      } catch (H) {
        P(H instanceof Error ? H.message : String(H));
      } finally {
        O(!1);
      }
    }
  }, de = async () => {
    if (!(!$ || !f)) {
      O(!0), P(null), Z(null);
      try {
        const H = await f({
          environmentId: c,
          botId: $,
          action: S ? "rm" : "add",
          toolName: "video-studio"
        });
        H.ok ? (B(H.hasVideoStudioMcp), Z(H.messageZh)) : P(H.messageZh);
      } catch (C) {
        P(C instanceof Error ? C.message : String(C));
      } finally {
        O(!1);
      }
    }
  }, ee = async (C) => {
    if (C.preventDefault(), P(null), Z(null), tt(Y) || tt(V) || tt(K)) {
      P("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (at(Y) || at(V) || at(K) || jt(K)) {
      P("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (_) {
      O(!0);
      try {
        const H = await _({
          teamId: J.trim(),
          teamName: Y.trim(),
          environmentId: c,
          roles: [
            {
              roleSlug: q.trim(),
              displayName: V.trim(),
              purpose: K.trim(),
              skills: gt.map((he) => he.skillId)
            }
          ]
        });
        H.ok ? Z(H.messageZh) : P(H.error ?? H.messageZh);
      } catch (H) {
        P(H instanceof Error ? H.message : String(H));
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
        te && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: te }),
        x && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: x }),
        u === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (C) => void ne(C), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: $,
                onChange: (C) => T(C.target.value),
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
              S ? "已挂载" : "未挂载"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "soul-toggle-mcp-btn",
                disabled: U || !f,
                onClick: () => void de(),
                children: S ? "移除 video-studio 工具" : "一键挂载 video-studio 工具"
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
                onChange: (C) => y(C.target.value)
              }
            )
          ] }),
          v && /* @__PURE__ */ e.jsx(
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
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: gt.map((C) => {
              const H = k.includes(C.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: H,
                    onChange: (he) => {
                      z(
                        (ue) => he.target.checked ? [.../* @__PURE__ */ new Set([...ue, C.skillId])] : ue.filter((be) => be !== C.skillId)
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
              disabled: U || v || !D?.ok,
              children: U ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (C) => void ee(C), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: Y,
                onChange: (C) => se(C.target.value)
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
                value: J,
                onChange: (C) => L(C.target.value)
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
                onChange: (C) => X(C.target.value)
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
                onChange: (C) => W(C.target.value)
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
                onChange: (C) => Q(C.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: U || !_,
              children: U ? "创建并注册中…" : "无窗口创建并注册团队"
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
  activeExecutionPlan: b,
  conflictSessions: c,
  autoApprovePolicy: r,
  conflictAuditLog: g,
  rolledBackAuditIds: w,
  activeComparePatchId: N,
  activeCompareCandidateId: f,
  pendingNeedsMeDecisionIds: _,
  onClose: u,
  onAcceptPatch: A,
  onRejectPatch: $,
  onToggleComparePatch: T,
  onSelectNeedsMeOption: D,
  onFreeformNeedsMeReply: j,
  onToggleSplitCompareCandidate: M,
  onToggleAutoApprovePolicy: y,
  onRollbackConflictAudit: k
}) {
  if (!a) return null;
  const z = new Set(w), S = [...g].reverse().find((B) => !z.has(B.auditId));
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
              onClick: u,
              children: "×"
            }
          )
        ] }),
        d.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: d.map((B) => {
              const U = B.conflictId ? c.find((O) => O.conflictId === B.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                ga,
                {
                  locale: i,
                  card: B,
                  activePlan: b,
                  conflictSession: U,
                  autoApprovePolicy: r,
                  conflictAuditLog: g,
                  rolledBackAuditIds: w,
                  activeCompareCandidateId: f,
                  actionPending: !!_?.has(B.decisionId),
                  onSelectOption: D,
                  onFreeformReply: j,
                  onToggleSplitComparePatch: M,
                  onToggleAutoApprovePolicy: y,
                  onRollbackConflictAudit: k
                },
                B.decisionId
              );
            })
          }
        ),
        S && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                S.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => k(S.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        t.length === 0 && d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: t.map((B) => {
          const U = ss(B.authorBotId), O = N === B.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${B.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: B.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${B.patchId}`,
                      onClick: () => A(B.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${O ? "aio-btn-active" : ""}`,
                      onClick: () => T(B.patchId),
                      children: O ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => $(B.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            B.patchId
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
