/* Bundled offline from IcestoneTech/video-studio-core@06dab47fff340f0eb1731254b7192cc86a84eaf1 (@ovs/workbench-ui) */
import { AestheticEvaluationReportSchema as Bt, ah as Ut, SIM_RETRIEVAL_TOP_K as Vt, ai as Ht, aj as Kt, ak as Zt, a1 as xt, al as it, a9 as Rt, MATH_EXPLAINER_TEMPLATES as vt, am as Gt, x as qt, getMathExplainerTemplate as gt, an as Wt, ao as Yt, getProjectTimelines as Xt, getActiveTimelineId as Qt, y as Jt, ap as ea, aq as bt, ar as ta, as as ot, at as zt, au as aa, av as sa, aw as na, af as ia, ag as oa, a5 as ra, ax as la, ay as da, az as ca, aA as ua, aB as et, containsPlaintextApiCredential as tt, DEFAULT_BUILTIN_OVS_SKILLS as Nt, hasRedLinesHeading as at, hasUnclosedCodeFence as jt, _ as ma } from "./core-schema.js";
import { g as pa, G as rt, u as ha, c as ba, f as xa, b as va, a as ga, S as Na, N as ja } from "./workbench-components.js";
import { r as n, j as e } from "./react-vendor.js";
import { o as Pt, s as Re, a as ft, d as fa, n as ya } from "./zod-vendor.js";
import { o as lt, M as yt, P as Ct, j as kt, l as Ca, n as ka } from "./ovs-engines.js";
const St = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], Sa = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, wa = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function Ia(s) {
  return Ut(s) || Sa.test(s);
}
const _a = Pt({
  timecode: Re().trim().min(1).max(40).optional(),
  label: Re().trim().min(1).max(240)
}).strict(), Ea = Pt({
  title: Re().trim().min(1).max(160),
  lutLabel: Re().trim().min(1).max(120).optional(),
  lutId: Re().trim().min(1).max(80).optional(),
  bpm: ya().finite().positive().max(300).optional(),
  pacing: Re().trim().min(1).max(120).optional(),
  budgetLabel: Re().trim().min(1).max(80).optional(),
  hook0to3s: Re().trim().min(1).max(400),
  midBeats: ft(fa([Re().trim().min(1).max(240), _a])).max(12).optional(),
  ctaEndcard: Re().trim().min(1).max(240).optional(),
  activeSimPreferences: ft(Re().trim().min(1).max(160)).max(5).optional(),
  scopeTag: Re().trim().min(1).max(80).optional()
}).strict();
function Ma(s) {
  let i;
  try {
    i = JSON.parse(s);
  } catch {
    return null;
  }
  if (!i || typeof i != "object" || Array.isArray(i))
    return null;
  const t = i, l = t.budgetLabel ?? (typeof t.budgetUsd == "number" && Number.isFinite(t.budgetUsd) ? `$${t.budgetUsd.toFixed(2)}` : typeof t.budget == "number" && Number.isFinite(t.budget) ? `$${t.budget.toFixed(2)}` : t.budget), v = {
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
  }, c = Ea.safeParse(v);
  return c.success ? c.data : null;
}
function Ta(s) {
  if (typeof s != "string") return;
  const i = s.trim();
  return wa.test(i) ? i : void 0;
}
function dt(s, i) {
  if (typeof s != "string") return;
  const t = s.trim();
  return t.length > 0 && t.length <= i ? t : void 0;
}
function $a(s) {
  let i;
  try {
    i = JSON.parse(s);
  } catch {
    return null;
  }
  if (!i || typeof i != "object" || Array.isArray(i))
    return null;
  const t = i, l = dt(
    t.contactSheetPngPath,
    4096
  ), v = Ta(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), c = dt(t.videoPath, 4096), r = dt(t.scopeTag, 80);
  let g = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    g = t.report;
  else {
    const {
      contactSheetPngPath: j,
      contactSheetPreviewDataUrl: C,
      previewDataUrl: _,
      videoPath: m,
      scopeTag: R,
      ...$
    } = t;
    g = $;
  }
  const E = Bt.safeParse(g);
  return E.success ? {
    report: E.data,
    ...l ? { contactSheetPngPath: l } : {},
    ...v ? { contactSheetPreviewDataUrl: v } : {},
    ...c ? { videoPath: c } : {},
    ...r ? { scopeTag: r } : {}
  } : null;
}
const Aa = /^\s*```ovs-treatment\s*$/, Oa = /^\s*```ovs-aesthetic-report\s*$/, Ra = /^\s*```\s*$/;
function xs(s) {
  const i = s.split(/\r\n?|\n/), t = [];
  let l = [];
  const v = () => {
    const r = l.join(`
`);
    l = [], r.trim().length > 0 && t.push({ kind: "markdown", text: r });
  };
  let c = 0;
  for (; c < i.length; ) {
    const r = i[c], g = Aa.test(r), E = !g && Oa.test(r);
    if (!g && !E) {
      l.push(r), c += 1;
      continue;
    }
    const j = c, C = [];
    c += 1;
    let _ = !1;
    for (; c < i.length; ) {
      if (Ra.test(i[c])) {
        _ = !0, c += 1;
        break;
      }
      C.push(i[c]), c += 1;
    }
    if (!_) {
      l.push(...i.slice(j, c));
      continue;
    }
    const m = C.join(`
`);
    if (g) {
      const R = Ma(m);
      if (R) {
        v(), t.push({
          kind: "treatment",
          rawBlock: m,
          data: R
        });
        continue;
      }
    } else {
      const R = $a(m);
      if (R) {
        v(), t.push({
          kind: "aesthetic-report",
          rawBlock: m,
          data: R
        });
        continue;
      }
    }
    l.push(...i.slice(j, c));
  }
  return v(), t;
}
function vs(s) {
  const i = s.filter((l) => l.status === "ADOPTED").slice(0, Vt);
  return i.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${i.map(
    (l) => `- [${l.scopeTag}] ${l.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function gs(s) {
  return Ht(s);
}
function Ns(s, i) {
  return Kt(s, i);
}
const wt = Object.freeze([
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
]), js = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), fs = Object.freeze([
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
function ys(s, i = 120, t = 48e3) {
  const l = Math.max(1, Math.min(30, s)), v = Math.max(60, Math.min(200, i)), c = Math.round(l * t), r = new Float32Array(c), g = Math.round(60 / v * t), E = Math.round(0.025 * t);
  for (let j = 0; j < c; j += g) {
    const C = Math.min(c, j + E);
    for (let _ = j; _ < C; _ += 1) {
      const m = 1 - (_ - j) / E, R = (_ - j) / t;
      r[_] = 0.85 * m * Math.sin(2 * Math.PI * 120 * R);
    }
  }
  return r;
}
function za(s) {
  const i = Date.parse(s);
  if (!Number.isFinite(i)) return "";
  try {
    return new Date(i).toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return s.slice(0, 16);
  }
}
function Cs({
  open: s,
  locale: i,
  boundProjectPath: t,
  projects: l,
  loading: v,
  statusMessage: c,
  onClose: r,
  onOpenNativeDialog: g,
  onNewProject: E,
  onSaveProject: j,
  onOpenKnownProject: C
}) {
  const _ = n.useRef(null);
  return n.useEffect(() => {
    if (!s || typeof window > "u" || typeof document > "u") return;
    const m = ($) => {
      $.key === "Escape" && ($.preventDefault(), $.stopPropagation(), r());
    }, R = ($) => {
      const A = $.target;
      A && (_.current?.contains(A) || A instanceof Element && A.closest('[data-testid="topbar-open-project-menu-btn"]') || r());
    };
    return window.addEventListener("keydown", m), document.addEventListener("mousedown", R), () => {
      window.removeEventListener("keydown", m), document.removeEventListener("mousedown", R);
    };
  }, [s, r]), s ? /* @__PURE__ */ e.jsxs(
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
            E && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-new-btn",
                onClick: () => {
                  r(), E();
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-project-local-list", "data-testid": "project-menu-local-list", children: l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text aio-project-empty", children: v ? "正在读取本地项目…" : "暂无本地项目" }) : l.map((m) => {
            const R = !!(t && m.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${R ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: m.filePath,
                onClick: () => {
                  r(), C?.(m.filePath);
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-project-local-name", children: m.name }),
                    R && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-meta", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      m.timelineCount,
                      " 条时间轴"
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { children: za(m.updatedAtIso) })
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
function ks({
  open: s,
  report: i,
  defaultScopeTag: t = "current-style",
  onClose: l,
  onSubmitTasteCorrection: v
}) {
  const [c, r] = n.useState(""), [g, E] = n.useState(
    "current_style"
  ), [j, C] = n.useState(!1), [_, m] = n.useState(null), [R, $] = n.useState(null);
  if (!s) return null;
  const A = g === "global" ? "global" : t.trim() || "current-style", F = (T) => {
    const y = !!_;
    m(null), $(null), r((S) => {
      const U = S.trim();
      if (y || !U || St.includes(U))
        return T;
      const M = `${U}；${T}`;
      return M.length <= 140 ? M : T;
    });
  }, f = async (T) => {
    T.preventDefault(), m(null), $(null);
    const y = c.trim();
    if (!y) {
      m("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (y.length > 140) {
      m("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (Ia(y)) {
      m("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    C(!0);
    try {
      const S = await v({
        directive: y,
        scopeMode: g,
        scopeTag: A,
        report: i
      });
      if (S && !S.ok) {
        m("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      $("已沉淀到团队品味经验并派发局部返修"), r("");
    } catch (S) {
      m(
        S instanceof Error ? S.message : "提交品味纠偏失败，请检查输入。"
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: St.map((T) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${c.trim() === T ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${T}`,
            onClick: () => F(T),
            children: T
          },
          T
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (T) => void f(T), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: c,
              disabled: j,
              onChange: (T) => {
                r(T.target.value), _ && m(null), R && $(null);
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
                  checked: g === "global",
                  onChange: () => E("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          _ && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: _ }),
          R && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: R }),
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
const Pa = [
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
function La(s) {
  for (const i of Da) {
    const t = s.find((l) => l.providerId === i);
    if (t?.lastBalance && (t.lastBalance.status === "available" || t.lastBalance.status === "permission_required"))
      return t;
  }
  return null;
}
function Fa(s, i) {
  if (i.status === "available" && i.unit === "usd" && i.amount !== void 0) {
    const t = i.amount < 0 ? "-" : "";
    return `${s} 账户余额：${t}$${Math.abs(i.amount).toFixed(2)}`;
  }
  return `${s} 账户余额：${i.formattedLabel}`;
}
function Ss({
  open: s,
  locale: i,
  permissionMode: t,
  budgetGuard: l,
  projectSpentUsd: v,
  costLedger: c,
  vaultRecords: r = [],
  onRefreshProviderBalance: g,
  onChangePermissionMode: E,
  onUpdateBudgetCap: j,
  onOpenModelSettings: C
}) {
  const [_, m] = n.useState(
    () => l.projectCostCapUsd.toFixed(2)
  ), [R, $] = n.useState(
    () => l.runCostCapUsd.toFixed(2)
  ), [A, F] = n.useState(null), [f, T] = n.useState(!1), y = n.useRef(!1), S = n.useRef(0), U = n.useRef(!0);
  if (n.useEffect(() => (U.current = !0, () => {
    U.current = !1, y.current = !1, S.current += 1;
  }), []), n.useEffect(() => {
    m(l.projectCostCapUsd.toFixed(2)), $(l.runCostCapUsd.toFixed(2)), F(null), s || (y.current = !1, S.current += 1, T(!1));
  }, [s, l.projectCostCapUsd, l.runCostCapUsd]), !s) return null;
  const M = Zt(l), k = Math.max(0.01, l.projectCostCapUsd), P = M ? 0 : Math.min(100, Math.round(v / k * 100)), z = `$${v.toFixed(2)}/$${Number.isInteger(l.projectCostCapUsd) ? l.projectCostCapUsd.toFixed(0) : l.projectCostCapUsd.toFixed(2)}`, le = () => {
    if (!j) return;
    const N = _.trim(), D = R.trim(), X = N === "" ? Number.NaN : Number(N), ie = D === "" ? Number.NaN : Number(D);
    if (!Number.isFinite(X) || !Number.isFinite(ie) || X < 0 || X > 1e5 || ie < 0 || ie > 100) {
      F(
        i === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let oe = it(ie, "runCostCapUsd"), H = it(X, "projectCostCapUsd");
    const W = l.projectCostCapUsd <= 0 || l.runCostCapUsd <= 0, p = H < l.projectCostCapUsd - 1e-12, I = Math.abs(oe - l.runCostCapUsd) <= 1e-12;
    W && H > l.projectCostCapUsd + 1e-12 && H > 0 && I && oe <= 0 ? oe = it(
      Math.min(Rt.runCostCapUsd, H),
      "runCostCapUsd"
    ) : oe > H + 1e-12 && (p && I ? oe = H : H = oe), F(null), m(H.toFixed(2)), $(oe.toFixed(2)), j(oe, H);
  }, q = La(r);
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
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: M ? i === "zh-CN" ? `单次上限 $0.00 · 工程 ${z}（$0 纯本地）` : `Run $0.00 · Project ${z} ($0 Local)` : `单次上限 $${l.runCostCapUsd.toFixed(2)} · 工程 ${z}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Pa.map((N) => {
          const D = t === N.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": D,
              className: `aio-chip-btn ${D ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${N.mode}`,
              title: N.descZh,
              onMouseDown: (X) => X.preventDefault(),
              onClick: () => E?.(N.mode),
              children: i === "zh-CN" ? N.labelZh : N.labelEn
            },
            N.mode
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
                  disabled: f || !g,
                  onMouseDown: (N) => N.preventDefault(),
                  onClick: () => {
                    if (!g || y.current) return;
                    y.current = !0;
                    const N = ++S.current;
                    T(!0), (async () => {
                      try {
                        await g(q.providerId);
                      } catch {
                      } finally {
                        S.current === N && (y.current = !1, U.current && T(!1));
                      }
                    })();
                  },
                  children: f ? "刷新中" : "刷新"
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
                className: `aio-chip-btn ${M ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (N) => N.preventDefault(),
                onClick: () => {
                  F(null), j(0, 0);
                },
                children: i === "zh-CN" ? "$0 纯本地" : "$0 Local"
              }
            ),
            [
              { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
              { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
              { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
            ].map((N) => /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${!M && Math.abs(l.runCostCapUsd - N.run) <= 1e-6 && Math.abs(l.projectCostCapUsd - N.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (D) => D.preventDefault(),
                onClick: () => {
                  F(null), j(N.run, N.proj);
                },
                children: N.label
              },
              N.label
            )),
            C && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (N) => N.preventDefault(),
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
                  value: _,
                  onChange: (N) => {
                    m(N.target.value), A && F(null);
                  },
                  onKeyDown: (N) => {
                    N.key === "Enter" && (N.preventDefault(), N.stopPropagation(), le());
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
                  value: R,
                  onChange: (N) => {
                    $(N.target.value), A && F(null);
                  },
                  onKeyDown: (N) => {
                    N.key === "Enter" && (N.preventDefault(), N.stopPropagation(), le());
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
                onMouseDown: (N) => N.preventDefault(),
                onClick: le,
                children: i === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          A && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: A })
        ] }),
        c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: c.slice(-6).map((N) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            xt(N.stepId),
            " ·",
            " ",
            xt(N.providerId)
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
            "$",
            (N.actualCostUsd ?? N.estimatedCostUsd).toFixed(2)
          ] })
        ] }, N.entryId)) })
      ]
    }
  );
}
const Ba = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function ws({
  open: s,
  locale: i,
  orcaConnected: t,
  loadingEngines: l = !1,
  loadingModels: v = !1,
  engines: c,
  models: r,
  selectedAgentId: g,
  selectedModelId: E,
  selectedEffort: j,
  hasActiveSession: C,
  onSelectEngine: _,
  onSelectModel: m,
  onSelectEffort: R
}) {
  if (!s) return null;
  const $ = !t || c.length === 0, A = r.find((f) => f.modelId === E) ?? r.find((f) => f.isDefault) ?? r[0] ?? null, F = !!(A && A.effortsKnown !== !1 && A.efforts.length > 0);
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
            /* @__PURE__ */ e.jsx("strong", { children: l ? "正在检测本机 Agent 引擎…" : "离线内置引擎（未连接 Orca）" }),
            /* @__PURE__ */ e.jsx("small", { children: "连接 Orca 后将自动加载本机真实已安装引擎（Codex / Antigravity / Claude 等）与对应模型列表。" })
          ]
        }
      ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "已安装引擎" : "ENGINES" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: c.map((f) => {
          const T = f.agentId === g;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": T,
              className: `aio-chip-btn ${T ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${f.agentId}`,
              onMouseDown: (y) => y.preventDefault(),
              onClick: () => _(f.agentId),
              children: f.displayName
            },
            f.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "可用模型" : "MODELS" }),
        v ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : r.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: r.map((f) => {
          const T = f.modelId === A?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": T,
              className: `ovs-harness-menu-item ${T ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${f.modelId}`,
              onMouseDown: (y) => y.preventDefault(),
              onClick: () => m(
                f.modelId,
                f.defaultEffort ?? f.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  T ? "✓ " : "",
                  f.label
                ] }),
                f.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            f.modelId
          );
        }) }),
        F && A && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: A.efforts.map((f) => {
            const T = (j ?? A.defaultEffort) === f;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${T ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${f}`,
                onMouseDown: (y) => y.preventDefault(),
                onClick: () => R(f),
                children: Ba[f]
              },
              f
            );
          }) })
        ] }),
        C && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function Is({
  open: s,
  locale: i,
  onPickAttachment: t,
  onTriggerMention: l,
  onTriggerSlash: v,
  onTriggerSkills: c
}) {
  return s ? /* @__PURE__ */ e.jsxs(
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
            onClick: l,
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
function _s({
  open: s,
  locale: i,
  members: t,
  defaultResponderBotId: l,
  mentionOnly: v,
  onSelectResponder: c,
  onSelectMentionOnly: r
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-replies-popover",
      "data-testid": "composer-replies-popover",
      role: "listbox",
      "aria-label": i === "zh-CN" ? "选择默认回复成员" : "Default Responder",
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: i === "zh-CN" ? "默认接单成员" : "DEFAULT RESPONDER" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((g) => {
          const E = !v && g.botId === l;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": E,
              className: `ovs-harness-menu-item ${E ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${g.botId}`,
              onMouseDown: (j) => j.preventDefault(),
              onClick: () => c(g.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  E ? "✓ " : "",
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
            onClick: r,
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
function Es({
  open: s,
  locale: i,
  memberName: t,
  environments: l,
  activeEnvironmentId: v,
  sessions: c,
  activeSessionId: r,
  loading: g = !1,
  onClose: E,
  onSelectEnvironment: j,
  onSelectSession: C,
  onCreateNewSession: _,
  onRenameSession: m
}) {
  const [R, $] = n.useState(null), [A, F] = n.useState("");
  return s ? /* @__PURE__ */ e.jsxs(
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
                onMouseDown: (f) => f.preventDefault(),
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
                onMouseDown: (f) => f.preventDefault(),
                onClick: E,
                children: "×"
              }
            )
          ] })
        ] }),
        l.length > 0 && j && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: l.map((f) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${f.id === v ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${f.id}`,
              disabled: !f.reachable,
              onMouseDown: (T) => T.preventDefault(),
              onClick: () => j(f.id),
              children: [
                "🖥 ",
                f.label
              ]
            },
            f.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        g ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: c.map((f) => {
          const T = f.sessionId === r, y = f.isGroupReadonlyProxy || f.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${T ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${f.sessionId}`,
              children: R === f.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${f.sessionId}`,
                    value: A,
                    onChange: (S) => F(S.target.value),
                    onKeyDown: (S) => {
                      if (S.key === "Enter") {
                        S.preventDefault();
                        const U = A.trim();
                        U && m(f.sessionId, U), $(null);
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
                    "data-testid": `session-rename-save-${f.sessionId}`,
                    onClick: () => {
                      const S = A.trim();
                      S && m(f.sessionId, S), $(null);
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
                    "aria-selected": T,
                    disabled: y,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${f.sessionId}`,
                    onMouseDown: (S) => S.preventDefault(),
                    onClick: () => C(f.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        T ? "✓ " : "",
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
                !y && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${f.sessionId}`,
                    "aria-label": `重命名 ${f.title}`,
                    onMouseDown: (S) => S.preventDefault(),
                    onClick: () => {
                      $(f.sessionId), F(f.title);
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
const Ms = n.memo(function({
  generationCard: i,
  locale: t,
  open: l,
  connectedMemberCount: v = 0,
  project: c,
  activeClip: r,
  activeGraph: g,
  luts: E,
  onToggleOpen: j,
  onUpdateColorGrade: C,
  onUpdateLut3d: _,
  onUpdateAudioMix: m,
  onSnapCutsToBeats: R,
  onApplyMotionTemplate: $,
  onSetClipTransition: A,
  onApplyCommercialMotion: F,
  onClearCommercialMotion: f,
  onApplyMotion3D: T,
  onClearMotion3D: y,
  onApplyProgrammaticMotion: S,
  onClearProgrammaticMotion: U,
  manimProbe: M = null,
  onApplyMathExplainer: k,
  onClearMathExplainer: P,
  onUpdateSubtitleCue: z,
  onUpdateVisualBible: le,
  onPatchMotionParam: q
}) {
  const [N, D] = n.useState(
    wt[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [X, ie] = n.useState("in"), [oe, H] = n.useState("circleopen"), [W, p] = n.useState(0.6), [I, V] = n.useState("kinetic_title"), [L, Q] = n.useState(
    lt[0].defaultParams.title
  ), [Z, ce] = n.useState(
    lt[0].defaultParams.subtitle
  ), [ue, ae] = n.useState(320), [w, Y] = n.useState("#38BDF8"), de = yt[0], [me, he] = n.useState(de.id), [Se, x] = n.useState(
    de.defaultScene.headline
  ), [ee, re] = n.useState(
    de.defaultScene.subtitle
  ), [Ne, ne] = n.useState(
    de.defaultScene.accentColor
  ), [ve, we] = n.useState(
    de.defaultScene.cameraOrbitDeg
  ), [te, J] = n.useState(
    de.defaultPostprocessing
  ), je = Ct[0], [be, fe] = n.useState(je.id), [_e, Ee] = n.useState(
    je.defaultParams.title
  ), [O, h] = n.useState(
    je.defaultParams.subtitle
  ), [K, xe] = n.useState(je.defaultParams.bpm), [Me, Te] = n.useState(
    je.defaultParams.accentColor
  ), pe = vt[0], [$e, ye] = n.useState(pe.id), [Ce, Be] = n.useState(
    pe.defaultScene.title
  ), [qe, We] = n.useState(
    pe.defaultScene.subtitle
  ), [Ae, Ue] = n.useState(
    pe.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [He, Le] = n.useState(
    pe.defaultScene.accentColor
  ), Oe = (a) => {
    ye(a);
    const b = gt(a);
    Be(b.defaultScene.title), We(b.defaultScene.subtitle), Ue(
      b.defaultScene.equations[0] ?? b.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Le(b.defaultScene.accentColor);
  }, Ye = (a) => {
    he(a);
    const b = kt(a);
    x(b.defaultScene.headline), re(b.defaultScene.subtitle), ne(b.defaultScene.accentColor), we(b.defaultScene.cameraOrbitDeg), J(b.defaultPostprocessing);
  }, Xe = (a) => {
    fe(a);
    const b = ka(a);
    Ee(b.defaultParams.title), h(b.defaultParams.subtitle), xe(b.defaultParams.bpm), Te(b.defaultParams.accentColor);
  }, Qe = (a) => {
    V(a);
    const b = Ca(a);
    Q(b.defaultParams.title), ce(b.defaultParams.subtitle), ae(b.defaultParams.kpiValue), Y(b.defaultParams.accentColor);
  }, Pe = g?.nodes.find((a) => a.kind === "color_grade"), Ie = g?.nodes.find((a) => a.kind === "lut_3d"), ke = Pe && Pe.kind === "color_grade" ? Pe.params : Gt, Je = pa(E), Ve = c.audioMixSpec, De = Ve && Ve.targetLufs <= -15 ? -16 : -14, Ke = Ve?.ducking.enabled ?? !0, ze = Ve?.ducking.attenuationDb ?? -8, d = c.tracks.find((a) => a.kind === "subtitle"), B = d?.clips[0] ?? null, G = B?.subtitleCues[0] ?? null, ge = (Array.isArray(r?.metadata?.inspectParams) ? r.metadata.inspectParams : Array.isArray(r?.metadata?.motionInspectParams) ? r.metadata.motionInspectParams : []).filter(
    (a) => !!(a && typeof a == "object" && typeof a.name == "string")
  ), o = typeof r?.metadata?.motionSourceFilePath == "string" ? r.metadata.motionSourceFilePath : void 0, u = (a) => {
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
            onClick: j,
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? v > 0 ? `已绑定 ${v} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : v > 0 ? `${v} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              i,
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
                      onChange: (b) => q?.(r.id, a.name, b.target.value, o),
                      children: a.options.map((b) => /* @__PURE__ */ e.jsx("option", { value: b, children: b }, b))
                    }
                  ) : a.type === "color" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "color",
                      className: "aio-color-input",
                      "data-testid": `inspector-motion-param-${a.name}`,
                      value: String(a.value),
                      onChange: (b) => q?.(r.id, a.name, b.target.value, o)
                    }
                  ) : a.type === "boolean" || typeof a.value == "boolean" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      "data-testid": `inspector-motion-param-${a.name}`,
                      checked: !!a.value,
                      onChange: (b) => q?.(r.id, a.name, b.target.checked, o)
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
                      onChange: (b) => q?.(r.id, a.name, Number(b.target.value), o)
                    }
                  ) : /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      "data-testid": `inspector-motion-param-${a.name}`,
                      value: String(a.value),
                      onChange: (b) => q?.(r.id, a.name, b.target.value, o)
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
                      className: `btn btn-compact ${c.visualBible?.locked ? "btn-primary" : "btn-secondary"}`,
                      "data-testid": "visual-bible-lock-toggle",
                      onClick: () => le?.({
                        ...c.visualBible ?? {},
                        locked: !c.visualBible?.locked
                      }),
                      children: c.visualBible?.locked ? t === "zh-CN" ? "已锁定" : "Locked" : t === "zh-CN" ? "锁定风格" : "Lock"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-visual-bible-meta", children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: "LUT:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("strong", { children: c.visualBible?.filmGrainAndLut ?? (Ie?.kind === "lut_3d" && Ie.params.lutId ? Ie.params.lutId : "未指定") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "光影镜头:" : "Lens:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("span", { children: c.visualBible?.lightingAndLens ?? "自然光学对比 / 35mm" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "排版规则:" : "Type:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("span", { children: c.visualBible?.typographyRule ?? "四区安全网格 / <=2 字重" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "复用资产:" : "Ref Assets:" }),
                    " ",
                    /* @__PURE__ */ e.jsx("strong", { children: c.visualBible?.referenceAssetIds?.length ?? c.assetReferences?.length ?? 0 })
                  ] })
                ] }),
                c.visualBible?.palette && c.visualBible.palette.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-visual-bible-swatches", children: c.visualBible.palette.map((a, b) => /* @__PURE__ */ e.jsx(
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
                      onChange: (a) => u({ exposure: Number(a.target.value) })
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
                      onChange: (a) => u({ contrast: Number(a.target.value) })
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
                      onChange: (a) => u({ saturation: Number(a.target.value) })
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
                      onChange: (a) => u({ temperature: Number(a.target.value) })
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
                        u({ lift: [b, b, b] });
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
                        u({ gamma: [b, b, b] });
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
                      onClick: () => m(-14, Ke, ze),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${De === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => m(-16, Ke, ze),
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
                      onChange: (a) => m(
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
                    onClick: R,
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
                            className: `btn btn-secondary btn-compact ${X === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => ie("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${X === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => ie("out"),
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
                            value: oe,
                            onChange: (a) => H(
                              a.target.value
                            ),
                            children: qt.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.presetId, children: t === "zh-CN" ? `${a.displayNameZh} (${a.presetId})` : a.displayNameEn }, a.presetId))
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
                              r && A?.(r.id, X, {
                                id: `tr_${r.id}_${X}`,
                                presetId: oe,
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
                            disabled: !r || !(X === "in" ? r.transitionIn : r.transitionOut),
                            onClick: () => {
                              r && A?.(r.id, X, null);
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
                          children: lt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${I === a.id ? "aio-pro-motion-chip-active" : ""}`,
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
                            value: L,
                            onChange: (a) => Q(a.target.value)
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
                            value: Z,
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
                              onChange: (a) => ae(Math.max(0, Number(a.target.value) || 0))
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
                              value: w,
                              onChange: (a) => Y(a.target.value)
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
                              r && F?.(r.id, I, {
                                title: L.trim() || "ORCA VIDEO STUDIO",
                                subtitle: Z,
                                kpiValue: ue,
                                accentColor: w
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
                              r && f?.(r.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: yt.map((a) => /* @__PURE__ */ e.jsx(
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
                                onChange: (a) => x(a.target.value)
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
                                  value: ee,
                                  onChange: (a) => re(a.target.value)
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
                                  value: Ne,
                                  onChange: (a) => ne(a.target.value)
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
                                  checked: te.bloom.enabled,
                                  onChange: (a) => J((b) => ({
                                    ...b,
                                    bloom: { ...b.bloom, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                te.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            te.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: te.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (a) => J((b) => ({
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
                                  checked: te.glitch.enabled,
                                  onChange: (a) => J((b) => ({
                                    ...b,
                                    glitch: { ...b.glitch, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(te.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            te.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: te.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (a) => J((b) => ({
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
                                  checked: te.noise.enabled,
                                  onChange: (a) => J((b) => ({
                                    ...b,
                                    noise: { ...b.noise, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(te.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            te.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: te.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (a) => J((b) => ({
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
                                  checked: te.depthOfField.enabled,
                                  onChange: (a) => J((b) => ({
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
                                te.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            te.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: te.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (a) => J((b) => ({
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
                                  checked: te.vignette.enabled,
                                  onChange: (a) => J((b) => ({
                                    ...b,
                                    vignette: { ...b.vignette, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(te.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            te.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: te.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (a) => J((b) => ({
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
                                  checked: te.godRays.enabled,
                                  onChange: (a) => J((b) => ({
                                    ...b,
                                    godRays: { ...b.godRays, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                te.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            te.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: te.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (a) => J((b) => ({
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
                                  const a = kt(me);
                                  T?.(r.id, {
                                    ...a.defaultScene,
                                    presetId: me,
                                    headline: Se.trim() || "ORCA STUDIO 3D",
                                    subtitle: ee,
                                    accentColor: Ne,
                                    cameraOrbitDeg: ve,
                                    postprocessing: te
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ct.map((a) => /* @__PURE__ */ e.jsx(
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
                                  value: K,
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
                                  onChange: (a) => Te(a.target.value)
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
                                  r && S?.(r.id, be, {
                                    title: _e.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: O,
                                    bpm: K,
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
                              className: `aio-manim-readiness-badge ${M?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": M?.healthy ? "true" : "false",
                              title: M?.healthy ? `Manim ${M.version ?? ""} (${M.binaryPath ?? "manim"})` : M?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: M?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: vt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${$e === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${a.id}`,
                              onClick: () => Oe(a.id),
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
                                  value: Ae,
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
                                  const a = gt($e), b = Ae.trim(), Ze = b ? [b, ...a.defaultScene.equations.slice(1)] : [...a.defaultScene.equations];
                                  k?.(r.id, {
                                    ...a.defaultScene,
                                    templateId: $e,
                                    title: Ce.trim() || a.defaultScene.title,
                                    subtitle: qe,
                                    equations: Ze,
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
                          value: N,
                          onChange: (a) => D(a.target.value),
                          children: wt.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.id, children: a.name }, a.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !r,
                          onClick: () => {
                            r && $(r.id, N);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    d && B && G && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: G.text,
                          onChange: (a) => z(d.id, B.id, {
                            ...G,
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
}), Ua = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Ts({
  open: s,
  locale: i,
  projectName: t,
  orcaHostProbe: l,
  orcaConnection: v,
  orcaGroupTitle: c,
  discoveredBots: r,
  boundProjectPath: g,
  probing: E,
  onClose: j,
  onRecheckHost: C,
  onOpenOrcaApp: _,
  onImportTeam: m,
  onBindAndWatchProject: R,
  onCopyText: $
}) {
  const [A, F] = n.useState(null), [f, T] = n.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!s) return null;
  const y = l?.status ?? "not_installed", S = l?.installPluginCommand ?? Wt, U = g ?? v?.boundProjectPath ?? null, M = v?.liveSyncPhase ?? (U ? "watching" : "unbound"), k = r.filter((N) => N.origin === "orca_real_bot"), P = k.filter((N) => N.signals.explicitProjectBinding || N.linkState === "linked_ready"), z = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void _().then(F),
      children: "在 Orca 中打开"
    }
  ), le = async () => {
    const N = await $(S);
    F(
      N ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${S}`
    );
  }, q = async () => {
    let N = U;
    if (N || (N = await R()), !N) return;
    const D = N, X = Yt({
      projectFilePath: D,
      projectName: t,
      userIntentZh: f.trim() || "请四位 Bot 协同优化当前视频工程"
    }), ie = await $(X);
    F(
      ie ? `已复制多 Bot 协作指令（已嵌入工程路径：${D}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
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
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: l?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: S }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void le(),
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
              onClick: C,
              children: E ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        y === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            z,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: E,
                onClick: C,
                children: E ? "检测中…" : "重新检测"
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: S }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void le(),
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
              onClick: C,
              children: E ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        y === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: P.length > 0 ? Ua[M] ?? M : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${k.length} 位本机/远端真实 Bot` }),
          c?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: i === "zh-CN" ? `已绑定 Orca 协作群「${c}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${c}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          P.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: P.map((N) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: N.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: N.isRemoteHost ? `远端 · ${N.hostLabel ?? N.server?.name ?? N.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: N.paused ? "暂停" : N.linkState === "linked_ready" && l?.runtimeReachable ? "在线" : "待命" })
          ] }, N.botId)) }),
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
                value: f,
                onChange: (N) => T(N.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            z,
            P.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: m, children: "导入 Orca 团队" }),
            !U && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  R().then((N) => {
                    N && F(`已绑定并开启 Live Sync：${N}`);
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
        A && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: A })
      ]
    }
  );
}
const Va = {
  not_connected: "尚未关联远程仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已与云端同步",
  dirty_changes: "有本地改动待同步",
  syncing: "正在同步版本…",
  error: "同步遇到问题"
}, Dt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ha(s, i) {
  const t = s instanceof Error ? s.message : typeof s == "string" ? s : s != null ? String(s) : "", l = `${i ?? ""} ${t}`.replace(/`/g, "").trim(), v = l.toUpperCase(), c = l.toLowerCase();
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
  const r = t.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !r || Dt.test(r) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : r;
}
function Ge(s, i) {
  const t = i.repoSlug.trim(), l = i.commitMessage.trim(), v = i.branchName.trim();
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
        branchName: v || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: l || "剪辑方案评审 PR"
      };
  }
}
function It(s) {
  const i = s.trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9_.-]+$/.test(i))
    return !1;
  const [t, l] = i.split("/");
  return !t || !l ? !1 : t !== "." && t !== ".." && l !== "." && l !== ".." && !i.includes("..");
}
function _t(s) {
  return (s ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "orca-video-project";
}
function Et(s) {
  const i = Date.parse(s);
  if (!Number.isFinite(i)) return "";
  try {
    return new Date(i).toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return s.slice(0, 16);
  }
}
function $s({
  open: s,
  locale: i,
  githubBinding: t,
  boundProjectPath: l,
  projectId: v,
  projectName: c,
  activeTimelineName: r,
  accountContext: g,
  accountLoading: E = !1,
  versionHistory: j,
  historyLoading: C = !1,
  autoCheckpointEnabled: _ = !0,
  busy: m,
  statusMessage: R,
  onClose: $,
  onBindProject: A,
  onRefreshContext: F,
  onCopyText: f,
  onOpenExternalUrl: T,
  onToggleAutoCheckpoint: y,
  onRollbackVersion: S,
  onRunAction: U
}) {
  const M = r ? `更新「${r}」时间轴` : "保存当前剪辑版本", [k, P] = n.useState(t?.repoFullName ?? ""), [z, le] = n.useState(""), [q, N] = n.useState("all"), [D, X] = n.useState(!1), [ie, oe] = n.useState("variant/warm-cut"), [H, W] = n.useState(M), [p, I] = n.useState(!1), [V, L] = n.useState("existing"), [Q, Z] = n.useState(""), [ce, ue] = n.useState(() => _t(c)), [ae, w] = n.useState(!1), [Y, de] = n.useState(null), me = n.useRef(t?.repoFullName), he = `${v ?? ""}\0${l ?? ""}`, Se = n.useRef(he), x = n.useRef(!1);
  n.useEffect(() => {
    Se.current !== he && (Se.current = he, me.current = null, P(""), le(""), N("all"), X(!1), ue(_t(c)), de(null), I(!1), L("existing"));
  }, [he, c]), n.useEffect(() => {
    s && !x.current && (F?.(), de(null)), x.current = s;
  }, [s, F]), n.useEffect(() => {
    p || W(M);
  }, [p, M]), n.useEffect(() => {
    const h = t?.repoFullName;
    h && h !== me.current && (me.current = h, P((K) => K.trim().length === 0 ? h : K));
  }, [t?.repoFullName, he]);
  const ee = n.useMemo(() => {
    const h = [];
    g?.login && h.push(g.login);
    for (const K of g?.orgs ?? [])
      K && !h.includes(K) && h.push(K);
    for (const K of g?.repos ?? []) {
      const xe = K.nameWithOwner.split("/")[0]?.trim();
      xe && !h.includes(xe) && h.push(xe);
    }
    return h;
  }, [g?.login, g?.orgs, g?.repos]);
  n.useEffect(() => {
    !Q && ee[0] && Z(ee[0]);
  }, [Q, ee]), n.useEffect(() => {
    q !== "all" && !ee.includes(q) && N("all");
  }, [ee, q]);
  const re = g?.repos ?? [], Ne = n.useMemo(() => {
    const h = z.trim().toLowerCase();
    return re.filter((K) => q !== "all" && (K.nameWithOwner.split("/")[0] ?? "") !== q ? !1 : h ? K.nameWithOwner.toLowerCase().includes(h) || (K.description?.toLowerCase().includes(h) ?? !1) : !0).slice(0, 50);
  }, [re, z, q]);
  if (!s) return null;
  const ne = t?.status ?? "not_connected", ve = !!t?.repoFullName, we = ve && (ne === "bound_clean" || ne === "dirty_changes" || ne === "syncing" || ne === "error"), te = !!(j?.isGitRepo || t?.lastCommitSha), J = k.trim(), je = It(J), be = t?.pendingChangeSummary ?? [], fe = {
    repoSlug: k,
    commitMessage: H,
    branchName: ie
  }, _e = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, Ee = R ? Dt.test(R) ? Ha(R) : R.replace(/`/g, "") : null, O = (h) => {
    T && T(h);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": i === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": ne,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: i === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !ve && ne === "bound_clean" ? "本地 Git 版本历史已启用" : !ve && ne === "dirty_changes" ? "有本地改动待快照" : Va[ne] ?? ne })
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
        ne === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                    disabled: m || E,
                    onClick: () => F?.(),
                    children: "重新检测登录状态"
                  }
                )
              ] })
            ]
          }
        ),
        l && ne !== "auth_required" && !we && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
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
        !l && ne !== "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-onboarding-card aio-github-guide",
            "data-testid": "github-two-step-guide",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第一步：保存独立工程目录" }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "将工程保存到专属文件夹，自动配置 .gitignore 排除大型媒体文件并开启实时同步。" }),
                A && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: m,
                    onClick: () => void A(),
                    children: m ? "正在打开保存框…" : "保存独立工程目录"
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
        !we && ne !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
          (E || g == null) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-loading", children: [
            /* @__PURE__ */ e.jsx(rt, {}),
            /* @__PURE__ */ e.jsx("span", { children: "正在读取 GitHub 账号与仓库列表…" })
          ] }),
          g?.status === "authenticated" && g.login && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-badge", children: [
            /* @__PURE__ */ e.jsx(rt, {}),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "已登录：",
              g.login
            ] }),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "已加载 ",
              re.length,
              " 个仓库"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-refresh-repos",
                disabled: m || E,
                onClick: () => F?.(),
                children: "刷新仓库"
              }
            )
          ] }),
          !E && g != null && (g.status !== "authenticated" || !!g.messageZh) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-error", "data-testid": "github-account-error-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: g.messageZh?.replace(/`/g, "") || "GitHub 账号或仓库列表加载失败，请点击重试。" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-retry-repos",
                disabled: m || E,
                onClick: () => F?.(),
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
                "aria-selected": V === "existing",
                className: `aio-tool-btn ${V === "existing" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-existing",
                onClick: () => L("existing"),
                children: "关联已有仓库"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": V === "new_private",
                className: `aio-tool-btn ${V === "new_private" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-new-private",
                onClick: () => L("new_private"),
                children: "一键新建私有仓库"
              }
            )
          ] }),
          V === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            re.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              ee.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-owner-filters", "data-testid": "github-owner-filters", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${q === "all" ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": "github-owner-filter-all",
                    onClick: () => N("all"),
                    children: "全部"
                  }
                ),
                ee.map((h) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${q === h ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": `github-owner-filter-${h}`,
                    onClick: () => N(h),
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
                  value: z,
                  onChange: (h) => {
                    const K = h.target.value;
                    le(K), It(K) && P(K.trim());
                  }
                }
              ),
              Ne.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: Ne.map((h) => {
                const K = J === h.nameWithOwner;
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-repo-item ${K ? "aio-github-repo-item-selected" : ""}`,
                    "data-testid": `github-repo-item-${h.nameWithOwner}`,
                    onClick: () => P(h.nameWithOwner),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-github-repo-main", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-name", children: [
                          K ? "✓ " : "",
                          h.nameWithOwner
                        ] }),
                        h.description && /* @__PURE__ */ e.jsx("span", { className: "aio-github-repo-desc", title: h.description, children: h.description })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "badge", children: h.isPrivate ? "私有" : "公开" }),
                        h.updatedAt && /* @__PURE__ */ e.jsx("span", { children: Et(h.updatedAt) })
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
                  onClick: () => X((h) => !h),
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
                  value: k,
                  onChange: (h) => P(h.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-github-selected-preview", "data-testid": "github-selected-repo-preview", children: je ? /* @__PURE__ */ e.jsxs("span", { children: [
              "已选仓库：",
              /* @__PURE__ */ e.jsx("code", { children: J })
            ] }) : /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: re.length > 0 ? "请在上方列表点击选择仓库" : "请先重试加载仓库，或展开手动输入 owner/repo" }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: m || !je,
                  onClick: () => U(
                    "connect_repo",
                    Ge("connect_repo", fe)
                  ),
                  children: "关联并同步"
                }
              ),
              !te && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-init-backup",
                  disabled: m,
                  onClick: () => U(
                    "init_backup",
                    Ge("init_backup", fe)
                  ),
                  children: "仅初始化本地备份"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", "data-testid": "github-new-private-panel", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-new-repo-row", children: [
              ee.length > 0 ? /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  value: Q || ee[0],
                  onChange: (h) => Z(h.target.value),
                  children: ee.map((h) => /* @__PURE__ */ e.jsx("option", { value: h, children: h }, h))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: "owner / 组织名",
                  value: Q,
                  onChange: (h) => Z(h.target.value)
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
                disabled: m || !ce.trim(),
                onClick: () => {
                  const h = (Q || ee[0] || "").trim(), K = ce.trim(), xe = h ? `${h}/${K}` : K;
                  U("connect_repo", {
                    repoFullName: xe,
                    visibility: "private",
                    commitMessage: H.trim() || M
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
                /* @__PURE__ */ e.jsx(rt, {}),
                _e ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-link-btn",
                    "data-testid": "github-repo-url",
                    onClick: () => O(_e),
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
                  onClick: () => O(t.openPrUrl),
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
          be.length > 0 || ne === "dirty_changes" || ne === "error" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                "aria-label": "提交说明",
                value: H,
                onChange: (h) => {
                  I(!0), W(h.target.value);
                }
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-commit-version",
                disabled: m,
                onClick: () => U(
                  "commit_version",
                  Ge("commit_version", fe)
                ),
                children: m ? "正在同步…" : "同步到 GitHub"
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
                  onClick: () => O(_e),
                  children: "在 GitHub 查看"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-refresh-status-btn",
                  disabled: m,
                  onClick: () => F?.(),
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
                "aria-expanded": ae,
                onClick: () => w((h) => !h),
                children: /* @__PURE__ */ e.jsxs("span", { children: [
                  "分支与评审 / 高级 Git ",
                  ae ? "▴" : "▾"
                ] })
              }
            ),
            ae && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-advanced-body", "data-testid": "github-advanced-drawer", children: [
              /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                /* @__PURE__ */ e.jsx("span", { children: "变体分支名" }),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "github-branch-input",
                    value: ie,
                    onChange: (h) => oe(h.target.value)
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
                    disabled: m,
                    onClick: () => U(
                      "create_variant_branch",
                      Ge("create_variant_branch", fe)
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
                    disabled: m,
                    onClick: () => U(
                      "open_review_pr",
                      Ge("open_review_pr", fe)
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
                    disabled: m,
                    onClick: () => U(
                      "init_backup",
                      Ge("init_backup", fe)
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
                      disabled: m,
                      onClick: () => U(
                        "connect_repo",
                        Ge("connect_repo", fe)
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
          j?.isGitRepo ? j.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "暂无提交记录" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: j.commits.map((h) => {
            const K = Y === h.sha;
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
                    /* @__PURE__ */ e.jsx("span", { children: Et(h.committedAtIso) }),
                    !h.isHead && S && !K && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${h.shortSha}`,
                        disabled: m,
                        onClick: () => de(h.sha),
                        children: "回滚到此版本"
                      }
                    )
                  ] }),
                  K && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${h.shortSha}`, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "确认回滚？当前改动会先自动存为保护快照，不会丢失任何音视频素材" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `github-rollback-confirm-${h.shortSha}`,
                          disabled: m,
                          onClick: () => {
                            de(null), S?.(h.sha);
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
                disabled: m,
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
function As({
  open: s,
  locale: i,
  revision: t,
  invariantsValid: l,
  boundProjectPath: v,
  diagnostics: c,
  statusNote: r,
  onClose: g,
  onOpenProjectFile: E,
  onNewProject: j,
  onSaveProjectFile: C,
  onSaveProjectFileAs: _,
  onOpenModelSettings: m
}) {
  return s ? /* @__PURE__ */ e.jsxs(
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
          m && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                g(), m();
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
            /* @__PURE__ */ e.jsx("span", { children: l ? "正常" : "需要修复" })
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
const Ka = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], ct = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Za(s, i = "timeline") {
  const t = s.normalize("NFC").replace(/\.\.+/g, "-").replace(/[\\/:*?"<>|\u0000-\u001f\s]+/g, "-").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 48);
  return t || i.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "timeline";
}
function Os({
  project: s,
  open: i,
  initialFormat: t = "otio",
  manifests: l = s.exportManifests,
  outputDir: v = ".work/renders",
  overlayAssets: c,
  captureOverlayAssets: r,
  provider: g,
  onClose: E,
  onPlanExport: j,
  hostAdapter: C
}) {
  const [_, m] = n.useState(t), [R, $] = n.useState(!0), [A, F] = n.useState(!0), [f, T] = n.useState(
    "relative"
  ), [y, S] = n.useState("h264_videotoolbox"), [U, M] = n.useState(!1), [k, P] = n.useState("mp4"), [z, le] = n.useState(null), [q, N] = n.useState(!1), [D, X] = n.useState(!1), [ie, oe] = n.useState(""), [H, W] = n.useState(), p = n.useRef(), I = _ === "local-render", V = !!C?.runLocalFfmpegExport, L = I ? C?.runLocalFfmpegExport : void 0, Q = ha(s, i && L ? C?.resolveMediaPlaybackUrl : void 0), [Z, ce] = n.useState(), ue = Z === s.revision;
  n.useEffect(() => {
    ce(void 0), W(void 0);
  }, [i, s.id, I]);
  const ae = Q.pending || Q.empty || !!Q.missing.length && !ue, w = y === "prores_ks" ? "mov" : k, Y = Xt(s), de = Qt(s), me = Y.find((O) => O.id === de) ?? Y[0], he = ba(me), Se = xa(s.settings.width, s.settings.height), x = Y.length > 1 ? `-${Za(me.name, me.id)}` : "", ee = n.useMemo(() => ({
    videoCodec: y,
    container: w,
    audioCodec: y === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${s.revision}${x}.${w}`
  }), [w, s.revision, x, y]), re = y === "prores_ks" && U, Ne = n.useMemo(
    () => va(s, _, {
      otio: { includeTakeCandidates: R },
      fcpxml: { includeSubtitles: A, mediaPathMode: f },
      localRender: ee,
      alphaMode: re ? "straight" : "none",
      outputDir: v,
      overlayAssets: c,
      // Only the main process can supply authorized media and temporary stills.
      provider: L ? null : g
    }),
    [
      s,
      _,
      L,
      R,
      A,
      f,
      ee,
      re,
      v,
      c,
      g
    ]
  ), [ne, ve] = n.useState(
    null
  ), [we, te] = n.useState(!1);
  n.useEffect(() => {
    if (!i || L || _ !== "local-render" || !r || c) {
      ve(null), te(!1);
      return;
    }
    let O = !1;
    const h = typeof AbortController < "u" ? new AbortController() : null;
    return ve(null), te(!0), ga(s, _, {
      otio: { includeTakeCandidates: R },
      fcpxml: { includeSubtitles: A, mediaPathMode: f },
      localRender: ee,
      alphaMode: re ? "straight" : "none",
      outputDir: v,
      captureOverlayAssets: r,
      ...h ? { signal: h.signal } : {},
      provider: g
    }).then((K) => {
      O || h?.signal.aborted || ve(K);
    }).catch(() => {
      O || h?.signal.aborted || ve(null);
    }).finally(() => {
      O || h?.signal.aborted || te(!1);
    }), () => {
      O = !0, h?.abort();
    };
  }, [
    i,
    s,
    _,
    R,
    A,
    f,
    ee,
    L,
    re,
    v,
    c,
    r,
    g
  ]);
  const J = ne ?? Ne, je = n.useMemo(() => I ? V && J.mode === "stage-a-preview" ? [] : J.warnings.filter(
    (O) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(O)
  ) : J.warnings, [V, I, J.mode, J.warnings]), be = n.useMemo(() => {
    const { videoTracks: O, video: h, audio: K, anyAudioSolo: xe, clipVolumeDb: Me } = Jt(s.tracks), Te = K.some((ye) => ye.mediaRef.kind !== "missing" && (Me[ye.id] ?? 0) > -120), $e = !(xe && !O[0]?.solo) && h.some(
      (ye) => ye.mediaRef.kind !== "missing" && ye.mediaRef.metadata?.hasAudio === !0 && (Me[ye.id] ?? 0) > -120
    );
    return Te || $e;
  }, [s.tracks]);
  n.useEffect(() => C?.onLocalFfmpegExportProgress?.(({ jobId: O, percent: h }) => {
    p.current?.id === O && Number.isFinite(h) && le((K) => K === null ? null : Math.max(K, Math.min(h, 100)));
  }), [C]);
  const fe = async () => {
    if (!(!j || D)) {
      X(!0), oe("");
      try {
        I ? (await j(_, {
          localRender: ee,
          alphaMode: re ? "straight" : "none",
          outputDir: v,
          overlayAssets: c
        }), oe("已生成离线导出方案。")) : await j(_);
      } catch {
        oe("无法保存导出方案，请重试。");
      } finally {
        X(!1);
      }
    }
  }, _e = () => {
    p.current && (N(!0), p.current.abort.abort(), C?.cancelLocalFfmpegExport?.(p.current.id).catch(() => {
    }));
  }, Ee = async () => {
    if (!L || p.current || ae) return;
    const O = crypto.randomUUID(), h = new AbortController();
    p.current = { id: O, abort: h }, le(0), W(void 0);
    try {
      const K = {
        ...ee,
        container: w,
        videoCodec: y,
        outputFileName: ee.outputFileName,
        audioCodec: ee.audioCodec,
        width: s.settings.width,
        height: s.settings.height,
        fps: s.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, xe = c ?? await r?.(s, K, { outputDir: v, signal: h.signal });
      h.signal.throwIfAborted(), W(await L({
        jobId: O,
        project: s,
        spec: K,
        overlayAssets: xe,
        includeSubtitles: A,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: ue && !!Q.missing.length,
        alphaMode: re ? "straight" : "none"
      }));
    } catch (K) {
      W(h.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: K instanceof Error ? K.message : "导出失败。" });
    } finally {
      p.current = void 0, le(null), N(!1);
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
                        className: `badge ${L && ae ? "" : J.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: L && ae ? Q.pending ? "检查素材" : "待绑定素材" : J.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    E && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: E,
                        disabled: z !== null,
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
                children: Na.map((O) => {
                  const h = O.format === _;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": h,
                      className: `btn ${h ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        m(O.format), oe("");
                      },
                      disabled: z !== null || D,
                      children: O.format === "local-render" ? "MP4 / MOV" : O.label
                    },
                    O.format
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
                        checked: R,
                        onChange: (O) => $(O.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  L && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: A,
                          disabled: z !== null,
                          onChange: (O) => F(O.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    Q.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !Q.pending && !!Q.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        Q.missing.map((O) => O.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: ue,
                            disabled: z !== null,
                            onChange: (O) => ce(O.target.checked ? s.revision : void 0)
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
                          checked: A,
                          onChange: (O) => F(O.target.checked)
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
                          value: f,
                          onChange: (O) => T(
                            O.target.value === "absolute" ? "absolute" : "relative"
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
                  I && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ct,
                          value: w,
                          disabled: y === "prores_ks" || z !== null,
                          onChange: (O) => P(O.target.value === "mov" ? "mov" : "mp4"),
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
                          disabled: z !== null,
                          onChange: (O) => S(
                            O.target.value
                          ),
                          children: Ka.map((O) => /* @__PURE__ */ e.jsx("option", { value: O.value, children: O.label }, O.value))
                        }
                      )
                    ] }),
                    y === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: U,
                          disabled: z !== null,
                          onChange: (O) => M(O.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !I && J.metrics.map((O) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                O.label,
                ": ",
                O.value
              ] }, O.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                J.fileName
              ] })
            ] }),
            (I && !V || je.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  I && !V && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  je.map((O, h) => /* @__PURE__ */ e.jsx("div", { children: O }, h))
                ]
              }
            ),
            I && !be && /* @__PURE__ */ e.jsx(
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
                children: I ? "导出参数无效，请检查项目和所选格式。" : J.validationIssues.map((O, h) => /* @__PURE__ */ e.jsx("div", { children: O }, h))
              }
            ),
            !I && /* @__PURE__ */ e.jsx(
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
            L && z !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: z, max: 100 }),
              " ",
              z,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: q, onClick: _e, children: q ? "正在取消…" : "取消导出" })
            ] }),
            L && H && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: H.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: `badge ${H.audioSilent || !H.hasAudio ? "" : "badge-ok"}`,
                  "data-testid": "export-audio-status-badge",
                  style: H.audioSilent || !H.hasAudio ? { background: "rgba(251, 191, 36, 0.16)", color: "var(--accent-amber, #fbbf24)" } : void 0,
                  children: H.audioSilent || !H.hasAudio ? "静音导出" : typeof H.audioMeanVolumeDb == "number" && Number.isFinite(H.audioMeanVolumeDb) ? `有声 · ${H.audioMeanVolumeDb.toFixed(1)} dB` : "有声"
                }
              ) }),
              H.audioWarning && /* @__PURE__ */ e.jsx("p", { style: { margin: "6px 0 0", fontSize: 12, color: "var(--accent-amber, #fbbf24)" }, children: H.audioWarning }),
              /* @__PURE__ */ e.jsx("p", { children: H.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (H.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                H.durationSeconds.toFixed(2),
                " 秒 · ",
                H.width,
                " × ",
                H.height
              ] }),
              C?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                C?.revealExportedFile?.(H.outputPath).catch((O) => {
                  W({ ok: !1, code: "REVEAL_FAILED", message: O instanceof Error ? O.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              H.audioSilent && /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "badge",
                  "data-testid": "export-audio-status-badge",
                  style: { background: "rgba(248, 113, 113, 0.16)", color: "var(--accent-danger, #f87171)", marginRight: 8 },
                  children: "导出拦截 · 音轨静音"
                }
              ),
              H.message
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: ie ? /* @__PURE__ */ e.jsx("span", { role: "status", children: ie }) : I ? V ? "桌面端视频导出" : "离线导出方案" : `${J.title} (${J.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: L ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: ae || !J.validationValid || z !== null,
                      onClick: () => void Ee(),
                      children: [
                        "导出 ",
                        w.toUpperCase()
                      ]
                    }
                  ) : j && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !J.validationValid || D || we,
                      onClick: () => void fe(),
                      children: I ? "生成离线导出方案" : `生成 ${_.toUpperCase()} 导出方案`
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
const ht = {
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
function Lt(s, i) {
  const t = i && Object.hasOwn(Mt, i) ? Mt[i] : void 0;
  return s === void 0 || s > 100 || !t ? "报价未知" : `$${s}/${t}`;
}
const Ga = [void 0, "video", "image", "audio", "3d"], st = { limit: 5, includePricing: !0 }, qa = Object.entries(ea).map(([s, i]) => `$${i.toFixed(2)}/s ${s}`).join(" · ");
function Ft({ endpointId: s }) {
  const i = bt(s);
  return i ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: qa }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      i !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        ta,
        "s 长镜头"
      ] }),
      (i === "reference-to-video" || i === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Wa(s, i) {
  const t = i.endpointId;
  if (s.enabledModelIds.includes(t))
    return {
      enabledModelIds: s.enabledModelIds.filter((c) => c !== t),
      customFalEndpoints: s.customFalEndpoints.filter((c) => c.modelId !== t)
    };
  const l = zt.some((c) => c.modelId === t) || s.customFalEndpoints.some((c) => c.modelId === t), v = {
    modelId: t,
    displayName: i.displayName,
    modality: i.modality,
    category: i.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: i.category === "image-to-video",
    ...i.unitPriceUsd !== void 0 ? { unitPriceUsd: i.unitPriceUsd } : {},
    pricingUnit: i.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: aa(i.unitPriceUsd, i.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: i.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...s.enabledModelIds, t],
    customFalEndpoints: l ? s.customFalEndpoints : [...s.customFalEndpoints, v]
  };
}
function Ya({ search: s, modelPool: i, updateModelPool: t }) {
  const [l, v] = n.useState(""), [c, r] = n.useState(st), [g, E] = n.useState(() => ({
    result: ot(st),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: j } = g, [C, _] = n.useState(!1);
  return n.useEffect(() => {
    let m = !0;
    const R = s ?? ot;
    return _(!0), Promise.resolve().then(() => R(c)).catch(() => ot(c)).then(($) => {
      m && (E((A) => {
        const F = !!c.cursor && A.result.source === $.source, f = new Set(F ? A.visitedCursors : []);
        c.cursor && f.add(c.cursor);
        const T = new Map(F ? A.result.models.map((S) => [S.endpointId, S]) : []);
        for (const S of $.models.slice(0, c.limit ?? 10)) T.set(S.endpointId, S);
        const y = $.hasMore && $.nextCursor && !f.has($.nextCursor) ? $.nextCursor : null;
        return {
          result: { ...$, models: [...T.values()], nextCursor: y, hasMore: y !== null },
          visitedCursors: f
        };
      }), _(!1));
    }), () => {
      m = !1;
    };
  }, [c, s]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (m) => {
      m.preventDefault(), r({ ...st, q: l.trim(), modality: c.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Ga.map((m) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${c.modality === m ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": c.modality === m,
          onClick: () => r({ ...st, q: l.trim(), modality: m }),
          children: m ? ht[m] : "全部"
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
          value: l,
          onChange: (m) => v(m.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: C ? "正在搜索…" : j.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      j.models.map((m) => {
        const R = i.enabledModelIds.includes(m.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${m.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: m.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: m.endpointId, children: m.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: ht[m.modality] }),
            m.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: m.licenseType }),
            !bt(m.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Lt(m.unitPriceUsd, m.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Ft, { endpointId: m.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(Wa(i, m)),
              children: R ? "移出" : "加入并启用"
            }
          )
        ] }) }, m.endpointId);
      }),
      !C && j.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    j.hasMore && j.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: C,
        onClick: () => r({ ...c, cursor: j.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function Xa(s) {
  return s.ready ? "已就绪" : s.skillInstalled ? "仅 Skill 已装" : s.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Qa({ probe: s, copyText: i }) {
  const [t, l] = n.useState(0), [v, c] = n.useState(), [r, g] = n.useState();
  n.useEffect(() => {
    if (!s) return;
    let j = !0;
    return c(void 0), Promise.resolve().then(() => s()).then(
      (C) => {
        j && c(C.engines);
      },
      () => {
        j && c(null);
      }
    ), () => {
      j = !1;
    };
  }, [s, t]), n.useEffect(() => {
    if (!r) return;
    const j = setTimeout(() => g(void 0), 2e3);
    return () => clearTimeout(j);
  }, [r]);
  const E = async (j) => {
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
      s && /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "btn btn-secondary btn-compact",
          "data-testid": "external-engines-reprobe-btn",
          disabled: v === void 0,
          onClick: () => l((j) => j + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !s && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    s && v === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    sa.map((j) => {
      const C = s ? v?.find(({ engineId: _ }) => _ === j.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: j.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          s && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${C?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: C ? Xa(C) : v === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void E(j.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, j.engineId);
    }),
    !v?.some(({ ready: j }) => j) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: na }),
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
], ut = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, mt = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", Ja = 6e4, $t = /* @__PURE__ */ new Set([
  "fal",
  "runway",
  "flux",
  "kling"
]);
function es(s, i) {
  if (s === "veo")
    return {
      text: "暂不支持 API 查余额",
      tone: "muted",
      hintZh: i?.lastBalance?.hintZh
    };
  if (s === "comfyui")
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
function ts(s) {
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
function Rs({
  open: s,
  locale: i,
  modelPoolConfig: t = ia,
  budgetGuard: l = Rt,
  costLedger: v = [],
  cycleSpentUsd: c,
  currentRunSpentUsd: r = 0,
  initialVaultRecords: g,
  initialEncryptionAvailable: E = !1,
  onClose: j,
  onUpdateModelPool: C,
  onUpdateBudgetGuard: _,
  onListVaultSecrets: m,
  onSearchFalModels: R,
  onProbeExternalCodeVideoEngines: $,
  onCopyText: A,
  onUpsertVaultSecret: F,
  onDeleteVaultSecret: f,
  onVerifyVaultSecret: T,
  onFetchVaultProviderBalance: y,
  onVaultRecordsChange: S,
  onOpenOrcaDiagnostics: U
}) {
  const [M, k] = n.useState("fal"), [P, z] = n.useState(g ?? []), [le, q] = n.useState(
    E
  ), [N, D] = n.useState(""), [X, ie] = n.useState(!1), [oe, H] = n.useState({}), [W, p] = n.useState(!1), [I, V] = n.useState(null), L = n.useRef(/* @__PURE__ */ new Set()), Q = n.useRef(P);
  Q.current = P;
  const Z = n.useRef({}), ce = n.useRef(
    /* @__PURE__ */ new Set()
  ), ue = n.useRef(!0), ae = n.useRef(S);
  ae.current = S;
  const w = !!(m && F), Y = w && le;
  n.useEffect(() => (ue.current = !0, () => {
    ue.current = !1, ce.current.clear();
  }), []);
  const de = (d) => {
    const B = (Z.current[d] ?? 0) + 1;
    return Z.current[d] = B, B;
  }, me = (d, B) => {
    H((G) => {
      if (!!G[d] === B) return G;
      if (!B) {
        const se = { ...G };
        return delete se[d], se;
      }
      return { ...G, [d]: !0 };
    });
  }, [he, Se] = n.useState(!1), [x, ee] = n.useState(""), [re, Ne] = n.useState(""), [ne, ve] = n.useState(
    "video"
  ), [we, te] = n.useState("0.28"), [J, je] = n.useState(
    null
  ), [be, fe] = n.useState(
    l.runCostCapUsd.toFixed(2)
  ), [_e, Ee] = n.useState(
    l.projectCostCapUsd.toFixed(2)
  ), [O, h] = n.useState(
    l.cycleCostCapUsd.toFixed(2)
  ), [K, xe] = n.useState(
    l.cyclePeriod
  ), [Me, Te] = n.useState(null), [pe, $e] = n.useState(
    t.allowAllProviderModels === !1
  ), ye = t.allowAllProviderModels !== !1;
  n.useEffect(() => {
    $e(!ye);
  }, [ye]), n.useEffect(() => {
    fe(l.runCostCapUsd.toFixed(2)), Ee(l.projectCostCapUsd.toFixed(2)), h(l.cycleCostCapUsd.toFixed(2)), xe(l.cyclePeriod);
  }, [
    l.runCostCapUsd,
    l.projectCostCapUsd,
    l.cycleCostCapUsd,
    l.cyclePeriod
  ]), n.useEffect(() => {
    if (!s) {
      p(!1), L.current.clear(), ce.current.clear();
      for (const B of Tt)
        de(B.id);
      H({});
      return;
    }
    if (!m) {
      p(!0);
      return;
    }
    let d = !0;
    return p(!1), m().then((B) => {
      d && (q(B.encryptionAvailable), z(B.records), ae.current?.(B.records));
    }).catch(() => {
    }).finally(() => {
      d && p(!0);
    }), () => {
      d = !1;
    };
  }, [s, m]);
  const Ce = (d, B) => {
    z((G) => {
      const se = G.find((u) => u.providerId === d), ge = B(se), o = ge ? [...G.filter((u) => u.providerId !== d), ge] : G.filter((u) => u.providerId !== d);
      return queueMicrotask(() => {
        ae.current?.(o);
      }), o;
    });
  }, Be = P.find(
    (d) => d.providerId === M
  ), qe = Be?.verifyStatus ?? "", We = Be?.lastVerifiedAtIso ?? "";
  n.useEffect(() => {
    if (!s || !W || !y || !$t.has(M) || ce.current.has(M)) return;
    const d = Q.current.find(
      (u) => u.providerId === M
    );
    if (!d || d.verifyStatus !== "ok") return;
    const B = d.lastBalance?.checkedAtIso ? Date.parse(d.lastBalance.checkedAtIso) : Number.NaN;
    if (!!d.lastBalance && Number.isFinite(B) && Date.now() - B <= Ja) return;
    const se = `${M}:${d.lastVerifiedAtIso ?? ""}`;
    if (L.current.has(se)) return;
    L.current.add(se);
    const ge = M, o = de(ge);
    me(ge, !0), Promise.resolve().then(() => y(ge)).then((u) => {
      if (!ue.current || Z.current[ge] !== o)
        return;
      const a = u.lastBalance ?? u.balance;
      Ce(ge, (b) => u.record ? u.record : b ? { ...b, lastBalance: a } : null);
    }).catch(() => {
    }).finally(() => {
      ue.current && Z.current[ge] === o && me(ge, !1);
    });
  }, [
    s,
    W,
    M,
    qe,
    We,
    y
  ]);
  const Ae = n.useMemo(
    () => oa(
      t.customFalEndpoints,
      zt
    ),
    [t.customFalEndpoints]
  ), Ue = n.useMemo(
    () => ra(v),
    [v]
  ), He = Math.max(c ?? 0, Ue), Le = n.useMemo(
    () => la({
      budgetGuard: l,
      runSpentUsd: r,
      projectSpentUsd: Ue,
      cycleSpentUsd: He
    }),
    [l, r, Ue, He]
  );
  if (!s) return null;
  const Oe = P.find((d) => d.providerId === M) ?? null, Ye = async () => {
    if (!m) return;
    const d = await m();
    q(d.encryptionAvailable), z(d.records), ae.current?.(d.records);
  }, Xe = async (d = M) => {
    if (!y || ce.current.has(d)) return;
    ce.current.add(d);
    const B = Q.current.find(
      (se) => se.providerId === d
    );
    B && L.current.add(
      `${d}:${B.lastVerifiedAtIso ?? ""}`
    );
    const G = de(d);
    me(d, !0);
    try {
      const se = await y(d);
      if (!ue.current || Z.current[d] !== G)
        return;
      const ge = se.lastBalance ?? se.balance;
      Ce(d, (o) => se.record ? se.record : o ? { ...o, lastBalance: ge } : null);
    } catch {
    } finally {
      ce.current.delete(d), ue.current && Z.current[d] === G && me(d, !1);
    }
  }, Qe = async () => {
    if (!Y || !F) return;
    const d = N.trim();
    if (!d) {
      V("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    ie(!0), V(null);
    try {
      const B = await F({
        providerId: M,
        rawApiKey: d
      });
      D(""), V(B.messageZh), B.ok && B.record ? Ce(B.record.providerId, () => B.record) : await Ye();
    } finally {
      ie(!1);
    }
  }, Pe = async () => {
    if (!T) {
      V("当前预览环境未连接连通性测试通道。");
      return;
    }
    ie(!0), V(null);
    try {
      const d = await T(M);
      V(d.messageZh);
      const B = d.record?.lastBalance ?? d.lastBalance;
      if (d.record) {
        const G = B ? { ...d.record, lastBalance: B } : d.record;
        Ce(G.providerId, () => G);
      } else
        await Ye();
      d.ok && !B && y && $t.has(M) && await Xe(M);
    } finally {
      ie(!1);
    }
  }, Ie = async () => {
    if (f) {
      ie(!0), V(null);
      try {
        await f(M), Ce(M, () => null), D(""), V(`已清除 ${M} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        ie(!1);
      }
    }
  }, ke = (d) => {
    const G = t.enabledModelIds.includes(d) ? t.enabledModelIds.filter((se) => se !== d) : [...t.enabledModelIds, d];
    C({ enabledModelIds: G });
  }, Je = () => {
    je(null);
    const d = x.trim().toLowerCase();
    if (!da(d)) {
      je(
        `端点 ID 格式需为 ${mt}。`
      );
      return;
    }
    const B = Number(we);
    if (!Number.isFinite(B) || B < 0 || B > 100) {
      je("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const G = ca.parse({
      modelId: d,
      displayName: re.trim() || `自定义 · ${d}`,
      modality: ne,
      isCustomEndpoint: !0,
      supportsImageToVideo: ne === "video",
      estimatedUnitCostUsd: B,
      typicalLatencySec: ne === "video" ? 30 : 6,
      strengthTags: ne === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), se = [
      ...t.customFalEndpoints.filter(
        (o) => o.modelId !== G.modelId
      ),
      G
    ], ge = t.enabledModelIds.includes(G.modelId) ? t.enabledModelIds : [...t.enabledModelIds, G.modelId];
    C({
      customFalEndpoints: se,
      enabledModelIds: ge
    }), ee(""), Ne(""), Se(!1);
  }, Ve = (d) => {
    C(d === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : d === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, De = () => {
    const d = Number(be), B = Number(_e), G = Number(O), se = ua.safeParse({
      ...l,
      runCostCapUsd: d,
      projectCostCapUsd: B,
      cycleCostCapUsd: G,
      cyclePeriod: K,
      autoFallbackToAskOnCap: !0
    });
    if (!se.success) {
      Te({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    _(se.data), Te({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${se.data.runCostCapUsd.toFixed(2)} / 工程 $${se.data.projectCostCapUsd.toFixed(2)} / ${ut[se.data.cyclePeriod]} $${se.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ke = t.defaultDispatchMode === "single" ? "single" : t.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", ze = [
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
      labelZh: `周期累计额度（${ut[Le.cyclePeriod]}）`,
      usage: Le.cycle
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
                      className: `ovs-vault-hw-badge ${Y ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: w ? le ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                w && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Tt.map((d) => {
                    const B = P.find((G) => G.providerId === d.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": M === d.id,
                        "data-testid": `vault-provider-tab-${d.id}`,
                        className: `ovs-provider-tab ${M === d.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          k(d.id), D(""), V(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: d.labelZh }),
                          B && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      d.id
                    );
                  }) }),
                  (() => {
                    const d = es(
                      M,
                      Oe
                    ), B = !!oe[M], G = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${d.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: d.hintZh,
                          children: B ? "查询余额中…" : d.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !y || X || B,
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
                                const se = ts(
                                  Oe.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${se.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: se.text
                                  }
                                );
                              })(),
                              G
                            ] })
                          ]
                        }
                      ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-row ovs-vault-empty-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "ovs-vault-empty-hint", children: [
                          "当前未配置 ",
                          M,
                          " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                        ] }),
                        G
                      ] }),
                      Oe?.lastBalance?.status === "permission_required" && d.hintZh && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-vault-balance-hint",
                          "data-testid": "vault-balance-hint",
                          children: d.hintZh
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
                        placeholder: M === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${M} API Key（硬件加密，永不写入工程文件）`,
                        value: N,
                        disabled: !Y || X,
                        onChange: (d) => D(d.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !Y || X,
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
                        disabled: !T || X,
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
                        disabled: !f || X || !Oe,
                        onClick: () => void Ie(),
                        children: "清除"
                      }
                    )
                  ] }),
                  I && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: I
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
                        onChange: (d) => C({
                          preferMotionGraphicForGraphics: d.target.checked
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
                      ].map((d) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${d.id}`,
                          className: `ovs-mode-pill ${Ke === d.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ve(d.id),
                          children: d.label
                        },
                        d.id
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
                    onToggle: (d) => $e(d.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        Ae.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Ae.map((d) => {
                        const B = bt(d.modelId), G = t.enabledModelIds.includes(
                          d.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${G ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${d.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: G,
                                  onChange: () => ke(d.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: d.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    ht[d.modality],
                                    d.isCustomEndpoint ? " · 自定义" : ""
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                                  /* @__PURE__ */ e.jsx(
                                    "code",
                                    {
                                      className: "ovs-model-endpoint-id",
                                      title: d.modelId,
                                      children: d.modelId
                                    }
                                  ),
                                  !B && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Lt(
                                      d.unitPriceUsd ?? d.estimatedUnitCostUsd ?? void 0,
                                      d.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    d.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Ft, { endpointId: d.modelId })
                              ] })
                            ]
                          },
                          d.modelId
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
                        Se((d) => !d), je(null);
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
                          placeholder: mt,
                          value: x,
                          onChange: (d) => ee(d.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: re,
                          onChange: (d) => Ne(d.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: ne,
                          onChange: (d) => ve(d.target.value),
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
                          onChange: (d) => te(d.target.value)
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
                      J && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: J })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Ya,
            {
              search: R,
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
                      children: ["daily", "weekly", "monthly"].map((d) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${d}`,
                          className: `ovs-mode-pill ${K === d ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => xe(d),
                          children: ut[d]
                        },
                        d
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
                        onChange: (d) => fe(d.target.value)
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
                        onChange: (d) => Ee(d.target.value)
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
                        value: O,
                        onChange: (d) => h(d.target.value)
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: ze.map(({ key: d, labelZh: B, usage: G }) => {
                  const se = Math.min(100, Math.round(G.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${d}`,
                      "data-tone": G.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: B }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            G.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            G.capUsd.toFixed(2),
                            " · 剩余 $",
                            G.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${G.tone}`,
                            style: { width: `${se}%` }
                          }
                        ) })
                      ]
                    },
                    d
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(Qa, { probe: $, copyText: A }),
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
function zs({
  open: s,
  locale: i,
  discoveredBots: t,
  defaultResponderBotId: l,
  probeDurationMs: v,
  refreshing: c = !1,
  statusMessage: r = null,
  statusTone: g = "info",
  handoffPromptText: E = null,
  autoExpandPrompt: j = !1,
  hostOffline: C = !1,
  mcpInstallFailedBotIds: _,
  onClose: m,
  onRefresh: R,
  onAuthorizeBot: $,
  onEnsureBotVideoStudioMcp: A,
  onSetDefaultLead: F,
  onProposeNewBot: f,
  onCopyPrompt: T,
  onOpenRoleSoulEditor: y
}) {
  const [S, U] = n.useState(!1), [M, k] = n.useState(!1), [P, z] = n.useState(j), [le, q] = n.useState(j);
  j && !le ? (q(!0), z(!0)) : !j && le && q(!1);
  const [N, D] = n.useState("idle"), [X, ie] = n.useState("VideoDirectorBot"), [oe, H] = n.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  ), W = n.useRef(/* @__PURE__ */ new Set()), [p, I] = n.useState(
    () => /* @__PURE__ */ new Set()
  ), [V, L] = n.useState(null);
  n.useEffect(() => {
    L(null);
  }, [r, s]);
  const Q = _ instanceof Set ? _ : new Set(_ ?? []), Z = (x) => {
    if (W.current.has(x.botId))
      return;
    const ee = x.isRemoteHost && x.server?.serverTargetKind === "server" && x.server.on ? x.server.on : "local";
    if (!A) {
      $(x.botId, "bind", !0);
      return;
    }
    L(null), W.current.add(x.botId), I(new Set(W.current)), Promise.resolve(A(x.botId, ee)).catch((re) => {
      L(
        re instanceof Error && re.message ? re.message : "重装 MCP 失败"
      );
    }).finally(() => {
      W.current.delete(x.botId), I(new Set(W.current));
    });
  };
  if (n.useEffect(() => {
    D("idle");
  }, [E]), !s) return null;
  const ce = Array.isArray(t) ? t : [], ue = ce.filter((x) => x.origin === "orca_real_bot"), ae = ue.filter(
    (x) => x.linkState === "linked_ready" || x.linkState === "needs_mcp_setup"
  ), w = ue.filter(
    (x) => x.linkState === "capable_unbound"
  ), Y = ue.filter(
    (x) => x.linkState === "unrelated_hidden"
  ), de = ce.filter(
    (x) => x.origin === "builtin_local_perspective"
  ), me = (x) => {
    x.preventDefault();
    const ee = X.trim(), re = oe.trim();
    !ee || !re || (D("idle"), f(ee, re));
  }, he = async () => {
    if (!E || !T) return;
    let x = !1;
    try {
      x = !!await T(E);
    } catch {
      x = !1;
    }
    x ? D("copied") : (D("failed"), z(!0));
  }, Se = (x) => {
    const ee = x.hostLabel ?? (x.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${x.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${x.botId}`,
        children: ee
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
                onClick: R,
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
                onClick: m,
                children: "×"
              }
            )
          ] })
        ] }),
        (V ?? r) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${V ? "error" : g}`,
            role: (V ? "error" : g) === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": V ? "error" : g,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: V ?? r }),
              E && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": P,
                    onClick: () => z((x) => !x),
                    children: P ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                P && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: E
                    }
                  ),
                  T && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: N === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": N,
                      onClick: () => {
                        he();
                      },
                      children: N === "copied" ? "已重新复制 ✓" : N === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: ae.length })
                ] }),
                ae.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: de.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ae.map((x) => {
                  const ee = x.botId === l, re = Q.has(x.botId), Ne = C || x.linkState === "needs_mcp_setup" || re, ne = p.has(x.botId), ve = x.linkState === "linked_ready" && !x.paused && !Ne;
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
                              className: `aio-status-dot ${ve ? "dot-ok" : x.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
                              Se(x),
                              ee && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              x.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              !Ne && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-signal-tag",
                                  "data-testid": `manage-bot-mcp-ready-${x.botId}`,
                                  children: "视频工具 MCP 已自动就绪"
                                }
                              ),
                              Ne && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-state-badge ovs-state-error",
                                  "data-testid": `manage-bot-mcp-failed-${x.botId}`,
                                  children: C ? "主机离线 · MCP 待重装" : "MCP 安装未就绪"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: x.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          x.linkState === "linked_ready" && !ee && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${x.botId}`,
                              onClick: () => F(x.botId),
                              children: "设为默认"
                            }
                          ),
                          Ne && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-reinstall-mcp-${x.botId}`,
                              disabled: ne,
                              onClick: () => Z(x),
                              children: ne ? "重装中…" : "重装 MCP"
                            }
                          ),
                          y && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${x.botId}`,
                              onClick: () => y(x.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${x.botId}`,
                              onClick: () => $(x.botId, "unbind"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: w.length })
                ] }),
                w.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: w.map((x) => /* @__PURE__ */ e.jsxs(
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
                            Se(x),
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
                          onClick: () => $(
                            x.botId,
                            "bind",
                            !0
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
                    "aria-expanded": S,
                    onClick: () => U((x) => !x),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        Y.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: S ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                S && /* @__PURE__ */ e.jsx(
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
                                Se(x),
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
                              onClick: () => $(x.botId, "bind", !0),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: M ? /* @__PURE__ */ e.jsxs(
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
                    value: X,
                    onChange: (x) => ie(x.target.value)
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
                    onChange: (x) => H(x.target.value)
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
const as = Object.freeze([]), At = Object.freeze({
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
function ss(s) {
  return s.hasVideoStudioMcp || s.installedOvsSkills.length > 0 || !!s.soulCapabilityTag || s.linkState === "linked_ready" || s.linkState === "capable_unbound" || s.linkState === "needs_mcp_setup";
}
function ns(s) {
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
function Fe(s, i, t) {
  if (i.length === 0) return "";
  if (t && i.includes(t))
    return t;
  const l = new Set(i), v = s.filter((c) => l.has(c.botId));
  return v.find((c) => c.hasVideoStudioMcp)?.botId ?? v[0]?.botId ?? i[0] ?? "";
}
function nt(s) {
  return s.filter((i) => !i.isRemoteHost && ss(i)).map((i) => i.botId);
}
function Ps({
  open: s,
  initialTab: i = "import-group",
  locale: t,
  provisioningMode: l,
  existingGroups: v,
  discoveredBots: c = as,
  loadingGroups: r = !1,
  busy: g = !1,
  provisioningResult: E = null,
  statusMessage: j = null,
  statusTone: C = "info",
  errorMessage: _ = null,
  autoExpandPrompt: m = !1,
  onClose: R,
  onRefreshGroups: $,
  onImportGroup: A,
  onProvisionTemplate: F,
  onRefreshTemplateStatus: f,
  onCopyGuidedSetup: T
}) {
  const y = n.useMemo(
    () => v.filter((o) => o.groupKind !== "custom_bots"),
    [v]
  ), S = n.useMemo(() => {
    const o = /* @__PURE__ */ new Map();
    for (const u of c)
      u.origin === "orca_real_bot" && !o.has(u.botId) && o.set(u.botId, ns(u));
    for (const u of v)
      for (const a of u.members)
        o.has(a.botId) || o.set(a.botId, a);
    return Array.from(o.values());
  }, [c, v]), U = y.length > 0, M = y.find((o) => o.isVideoStudioCapable !== !1) ?? y[0] ?? null, [k, P] = n.useState(i), [z, le] = n.useState(
    () => U ? "orca-group" : "custom-bots"
  ), [q, N] = n.useState(!1), [D, X] = n.useState("all"), [ie, oe] = n.useState(
    () => M?.groupId ?? ""
  ), [H, W] = n.useState(
    () => U && M ? M.members.map((o) => o.botId) : nt(S)
  ), [p, I] = n.useState(() => {
    const o = U && M ? M.members.map((a) => a.botId) : nt(S), u = U && M ? M.members : S;
    return Fe(u, o, "");
  }), [V, L] = n.useState(!1), [Q, Z] = n.useState(""), [ce, ue] = n.useState("ai-ad-4bot-crew"), ae = n.useMemo(
    () => et.find(
      (o) => o.templateId === ce
    ) ?? et[0],
    [ce]
  ), [w, Y] = n.useState(
    ae.defaultGroupName
  ), [de, me] = n.useState(""), [he, Se] = n.useState(
    () => ae.members.map((o) => o.roleKey)
  ), [x, ee] = n.useState(
    () => Object.fromEntries(
      ae.members.map((o) => [o.roleKey, o.defaultName])
    )
  ), [re, Ne] = n.useState(
    () => ae.members.find((o) => o.isDefaultLead)?.roleKey ?? ae.members[0].roleKey
  ), [ne, ve] = n.useState(!1), [we, te] = n.useState(m), [J, je] = n.useState(m);
  m && !J ? (je(!0), te(!0)) : !m && J && je(!1);
  const [be, fe] = n.useState(
    "idle"
  );
  n.useEffect(() => {
    s && (P(i), N(!1));
  }, [s, i]);
  const _e = n.useMemo(() => {
    const o = y.map((a) => `${a.groupId}:${a.members.map((b) => b.botId).join(",")}`).join("|"), u = S.map((a) => a.botId).join(",");
    return `${o}::${u}`;
  }, [y, S]);
  n.useEffect(() => {
    if (!q) {
      const o = y.length > 0 ? "orca-group" : "custom-bots";
      if (le(o), o === "orca-group") {
        const u = y.find((a) => a.groupId === ie) ?? y.find((a) => a.isVideoStudioCapable !== !1) ?? y[0];
        if (u) {
          oe(u.groupId);
          const a = u.members.map((b) => b.botId);
          W(a), I(
            (b) => Fe(u.members, a, b)
          );
        }
      } else {
        const u = nt(S);
        W(u), I(
          (a) => Fe(S, u, a)
        );
      }
    }
  }, [_e, q]);
  const Ee = (o) => {
    const u = et.find(
      (a) => a.templateId === o
    );
    u && (ue(u.templateId), Y(u.defaultGroupName), Se(u.members.map((a) => a.roleKey)), ee(
      Object.fromEntries(u.members.map((a) => [a.roleKey, a.defaultName]))
    ), Ne(
      u.members.find((a) => a.isDefaultLead)?.roleKey ?? u.members[0].roleKey
    ), fe("idle"));
  }, O = (o) => {
    Se((u) => {
      if (u.includes(o)) {
        if (u.length <= 1) return u;
        const a = u.filter((b) => b !== o);
        return re === o && a[0] && Ne(a[0]), a;
      }
      return [...u, o];
    });
  };
  if (!s) return null;
  const h = y.filter(
    (o) => o.isVideoStudioCapable !== !1
  ), K = y.filter(
    (o) => o.isVideoStudioCapable === !1
  ), xe = Q.trim().toLowerCase(), Me = xe ? K.map((o) => ({
    ...o,
    members: o.members.filter(
      (u) => u.displayName.toLowerCase().includes(xe) || u.specialtySummary.toLowerCase().includes(xe)
    )
  })).filter(
    (o) => o.name.toLowerCase().includes(xe) || o.members.length > 0
  ) : K, Te = h.length > 0 ? V ? [...h, ...Me] : h : V ? Me : [], pe = Te.find((o) => o.groupId === ie) ?? Te[0] ?? null, $e = (o) => {
    if (N(!0), le(o), o === "custom-bots") {
      const u = nt(S);
      W(u), I(Fe(S, u, ""));
    } else if (pe) {
      const u = pe.members.map((a) => a.botId);
      W(u), I(Fe(pe.members, u, ""));
    }
  }, ye = (o) => {
    oe(o.groupId);
    const u = o.members.map((a) => a.botId);
    W(u), I(Fe(o.members, u, ""));
  }, Ce = z === "orca-group" ? pe?.members ?? [] : S, Be = z === "custom-bots" && D === "local" ? S.filter((o) => !o.isRemoteHost) : Ce, qe = new Set(H), We = Ce.filter(
    (o) => qe.has(o.botId)
  ), Ae = We.length, Ue = Ce.length, He = Ce.some((o) => !o.isRemoteHost), Le = Ce.some((o) => o.isRemoteHost === !0), Oe = He && Le, Ye = (o) => {
    W((u) => {
      const a = u.includes(o), b = a ? u.filter((Ze) => Ze !== o) : [...u, o];
      return a && p === o ? I(Fe(Ce, b, "")) : !a && !p && I(o), b;
    });
  }, Xe = (o) => {
    W((u) => u.includes(o) ? u : [...u, o]), I(o);
  }, Qe = () => {
    const o = Be.map((u) => u.botId);
    W((u) => {
      const a = Array.from(/* @__PURE__ */ new Set([...u, ...o]));
      return I(
        (b) => Fe(Ce, a, b)
      ), a;
    });
  }, Pe = () => {
    W([]), I("");
  }, Ie = () => {
    const o = Ce.filter((u) => !u.isRemoteHost).map((u) => u.botId);
    W(o), I(
      (u) => Fe(Ce, o, u)
    );
  }, ke = () => {
    if (Ae === 0) return;
    const o = We.map((a) => a.botId), u = p && o.includes(p) ? p : o[0] ?? null;
    if (z === "orca-group" && pe) {
      A({
        groupId: pe.groupId,
        groupName: pe.name,
        memberBotIds: o,
        defaultResponderBotId: u
      });
      return;
    }
    A({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: o,
      defaultResponderBotId: u
    });
  }, Je = () => {
    const o = {};
    for (const a of he) {
      const b = (x[a] ?? "").trim();
      b && (o[a] = b);
    }
    const u = de.trim();
    fe("idle"), F({
      templateId: ae.templateId,
      groupName: w.trim() || ae.defaultGroupName,
      selectedRoleKeys: [...he],
      memberNameOverrides: o,
      defaultLeadRoleKey: re,
      ...u ? { worktreeSelector: u } : {}
    });
  }, Ve = () => {
    const o = ae.members.filter((u) => he.includes(u.roleKey)).map((u) => ({
      roleKey: u.roleKey,
      requestedName: (x[u.roleKey] ?? u.defaultName).trim(),
      isDefaultLead: u.roleKey === re
    }));
    f({
      templateId: ae.templateId,
      groupName: w.trim() || ae.defaultGroupName,
      memberRequests: o
    });
  }, De = E?.botPromptText ?? E?.guidedGroupSetupPayload?.starterPromptZh ?? null, Ke = async () => {
    if (!De || !T) return;
    let o = !1;
    try {
      o = !!await T(De);
    } catch {
      o = !1;
    }
    o ? fe("copied") : (fe("failed"), te(!0));
  }, ze = E?.memberStatuses ?? [], d = ze.filter(
    (o) => o.state === "ready_linked" || o.state === "created_missing_mcp"
  ).length, B = ze.length, G = y.length === 0 && S.length === 0, se = g ? "正在接入本工程…" : z === "orca-group" && pe ? `导入「${pe.name}」（${Ae} 位成员）` : `接入已选 ${Ae} 位 Bot`, ge = (o) => /* @__PURE__ */ e.jsxs(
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
            Oe && /* @__PURE__ */ e.jsx(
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
            Ae,
            " / ",
            Ue,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Be.map((u) => {
          const a = qe.has(u.botId), b = a && u.botId === p, Ze = u.hostLabel ?? (u.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${a ? "" : "ovs-bot-row-muted"}`,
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
                      checked: a,
                      onChange: () => Ye(u.botId)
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
                          children: Ze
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
                    className: `ovs-crown-btn ${b ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${u.botId}`,
                    "aria-pressed": b,
                    onClick: () => Xe(u.botId),
                    children: b ? "★ 默认负责人" : "☆ 设为默认"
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
              onClick: R,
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
                          className: `ovs-import-mode-btn ${z === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": z === "orca-group",
                          onClick: () => $e("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${z === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": z === "custom-bots",
                          onClick: () => $e("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  z === "orca-group" && K.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    V && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: Q,
                        onChange: (o) => Z(o.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": V,
                        onClick: () => L((o) => !o),
                        children: V ? "收起其他项目群组" : `展开其他项目群组 (${K.length})`
                      }
                    )
                  ] }),
                  z === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            onClick: () => X("local"),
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
                            onClick: () => X("all"),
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
              G ? /* @__PURE__ */ e.jsxs(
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
              ) : z === "orca-group" ? Te.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      S.length,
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
                    children: Te.map((o) => {
                      const u = pe?.groupId === o.groupId, a = o.hostLabel ?? (o.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${u ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${o.groupId}`,
                          "aria-pressed": u,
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
                    disabled: g || !pe || Ae === 0,
                    onClick: ke,
                    children: se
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
                    disabled: g || Ae === 0,
                    onClick: ke,
                    children: se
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
                    const u = o.templateId === ae.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${u ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${o.templateId}`,
                        "aria-pressed": u,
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
                  "aria-expanded": ne,
                  onClick: () => ve((o) => !o),
                  children: ne ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              ne && /* @__PURE__ */ e.jsxs(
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
                            value: w,
                            onChange: (o) => Y(o.target.value),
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
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ae.members.map((o) => {
                      const u = he.includes(o.roleKey), a = o.roleKey === re;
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
                                onChange: () => O(o.roleKey)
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
                                    value: x[o.roleKey] ?? o.defaultName,
                                    onChange: (b) => ee((Ze) => ({
                                      ...Ze,
                                      [o.roleKey]: b.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !u,
                                    className: `ovs-crown-btn ${a ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${o.roleKey}`,
                                    onClick: () => Ne(o.roleKey),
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
                            d,
                            " / ",
                            B
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: ze.map((o) => {
                      const u = At[o.state] ?? At.awaiting_bot_chat_handoff;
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
                    "aria-expanded": we,
                    onClick: () => te((o) => !o),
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
                            Ke();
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
function Ds({
  open: s,
  locale: i,
  initialTab: t = "soul",
  bots: l,
  activeBotId: v = null,
  environmentId: c = "local",
  initialSoulState: r = null,
  onClose: g,
  onReadLocalBotSoul: E,
  onSaveLocalBotSoul: j,
  onMutateBotTools: C,
  onCreateClientHostedTeam: _
}) {
  const [m, R] = n.useState(t), [$, A] = n.useState(
    v ?? l[0]?.botId ?? ""
  ), [F, f] = n.useState(
    r
  ), [T, y] = n.useState(
    r?.editableBody ?? ""
  ), [S, U] = n.useState(
    r?.installedSkills ?? []
  ), [M, k] = n.useState(
    r?.hasVideoStudioMcp ?? !1
  ), [P, z] = n.useState(!1), [le, q] = n.useState(null), [N, D] = n.useState(null), [X, ie] = n.useState("OVS 创作团队"), [oe, H] = n.useState("ovs-creative-team"), [W, p] = n.useState("video-director"), [I, V] = n.useState("分镜导演"), [L, Q] = n.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (n.useEffect(() => {
    R(t);
  }, [t]), n.useEffect(() => {
    v && A(v);
  }, [v]), n.useEffect(() => {
    if (!(!s || m !== "soul" || !$ || !E)) {
      if (r && r.botId === $) {
        f(r), y(r.editableBody), U(r.installedSkills), k(r.hasVideoStudioMcp);
        return;
      }
      z(!0), D(null), E({ botId: $, environmentId: c }).then((w) => {
        f(w), y(w.editableBody), U(w.installedSkills), k(w.hasVideoStudioMcp), !w.ok && w.error && D(w.error);
      }).catch((w) => {
        D(w instanceof Error ? w.message : String(w));
      }).finally(() => z(!1));
    }
  }, [s, m, $, c, E, r]), !s) return null;
  const Z = tt(T), ce = async (w) => {
    if (w.preventDefault(), D(null), q(null), Z) {
      D(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (at(T) || jt(T)) {
      D(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!F || !j)) {
      z(!0);
      try {
        const Y = await j({
          botId: F.botId,
          editableBody: T,
          expectedRedLinesSha256: F.redLinesSha256,
          enabledSkills: S
        });
        Y.ok ? q(Y.messageZh) : D(Y.messageZh);
      } catch (Y) {
        D(Y instanceof Error ? Y.message : String(Y));
      } finally {
        z(!1);
      }
    }
  }, ue = async () => {
    if (!(!$ || !C)) {
      z(!0), D(null), q(null);
      try {
        const Y = await C({
          environmentId: c,
          botId: $,
          action: M ? "rm" : "add",
          toolName: "video-studio"
        });
        Y.ok ? (k(Y.hasVideoStudioMcp), q(Y.messageZh)) : D(Y.messageZh);
      } catch (w) {
        D(w instanceof Error ? w.message : String(w));
      } finally {
        z(!1);
      }
    }
  }, ae = async (w) => {
    if (w.preventDefault(), D(null), q(null), tt(X) || tt(I) || tt(L)) {
      D("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (at(X) || at(I) || at(L) || jt(L)) {
      D("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (_) {
      z(!0);
      try {
        const Y = await _({
          teamId: oe.trim(),
          teamName: X.trim(),
          environmentId: c,
          roles: [
            {
              roleSlug: W.trim(),
              displayName: I.trim(),
              purpose: L.trim(),
              skills: Nt.map((de) => de.skillId)
            }
          ]
        });
        Y.ok ? q(Y.messageZh) : D(Y.error ?? Y.messageZh);
      } catch (Y) {
        D(Y instanceof Error ? Y.message : String(Y));
      } finally {
        z(!1);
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
              "aria-selected": m === "soul",
              className: `ovs-import-mode-btn ${m === "soul" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-soul",
              onClick: () => R("soul"),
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
              onClick: () => R("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        le && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: le }),
        N && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: N }),
        m === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (w) => void ce(w), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: $,
                onChange: (w) => A(w.target.value),
                children: l.map((w) => /* @__PURE__ */ e.jsxs("option", { value: w.botId, children: [
                  w.displayName,
                  " (",
                  w.botId,
                  ")"
                ] }, w.botId))
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-mcp-row", children: [
            /* @__PURE__ */ e.jsxs("span", { children: [
              "视频工具（video-studio MCP）：",
              M ? "已挂载" : "未挂载"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "soul-toggle-mcp-btn",
                disabled: P || !C,
                onClick: () => void ue(),
                children: M ? "移除 video-studio 工具" : "一键挂载 video-studio 工具"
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
                value: T,
                onChange: (w) => y(w.target.value)
              }
            )
          ] }),
          Z && /* @__PURE__ */ e.jsx(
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
              /* @__PURE__ */ e.jsx("code", { children: F?.redLinesSha256.slice(0, 12) || "—" })
            ] }),
            /* @__PURE__ */ e.jsx("pre", { className: "ovs-guided-prompt-pre", children: F?.lockedRedLines || "（当前 SOUL.md 未声明 ## Red Lines 区块）" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-skills-grid", "data-testid": "soul-skills-toggles", children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Video Studio 技能开关" }),
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: Nt.map((w) => {
              const Y = S.includes(w.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: Y,
                    onChange: (de) => {
                      U(
                        (me) => de.target.checked ? [.../* @__PURE__ */ new Set([...me, w.skillId])] : me.filter((he) => he !== w.skillId)
                      );
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: w.name })
              ] }, w.skillId);
            }) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "soul-save-btn",
              disabled: P || Z || !F?.ok,
              children: P ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (w) => void ae(w), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: X,
                onChange: (w) => ie(w.target.value)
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
                onChange: (w) => H(w.target.value)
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
                value: W,
                onChange: (w) => p(w.target.value)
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
                value: I,
                onChange: (w) => V(w.target.value)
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
                value: L,
                onChange: (w) => Q(w.target.value)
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
function is(s) {
  return ma[s === "director-bot" || s === "visual-grade-bot" || s === "audio-beat-bot" || s === "edit-export-bot" ? s : "director-bot"];
}
function Ls({
  open: s,
  locale: i,
  pendingPatches: t,
  pendingNeedsMeCards: l,
  activeExecutionPlan: v,
  conflictSessions: c,
  autoApprovePolicy: r,
  conflictAuditLog: g,
  rolledBackAuditIds: E,
  activeComparePatchId: j,
  activeCompareCandidateId: C,
  pendingNeedsMeDecisionIds: _,
  onClose: m,
  onAcceptPatch: R,
  onRejectPatch: $,
  onToggleComparePatch: A,
  onSelectNeedsMeOption: F,
  onFreeformNeedsMeReply: f,
  onToggleSplitCompareCandidate: T,
  onToggleAutoApprovePolicy: y,
  onRollbackConflictAudit: S
}) {
  if (!s) return null;
  const U = new Set(E), M = [...g].reverse().find((k) => !U.has(k.auditId));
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
        l.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: l.map((k) => {
              const P = k.conflictId ? c.find((z) => z.conflictId === k.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                ja,
                {
                  locale: i,
                  card: k,
                  activePlan: v,
                  conflictSession: P,
                  autoApprovePolicy: r,
                  conflictAuditLog: g,
                  rolledBackAuditIds: E,
                  activeCompareCandidateId: C,
                  actionPending: !!_?.has(k.decisionId),
                  onSelectOption: F,
                  onFreeformReply: f,
                  onToggleSplitComparePatch: T,
                  onToggleAutoApprovePolicy: y,
                  onRollbackConflictAudit: S
                },
                k.decisionId
              );
            })
          }
        ),
        M && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                M.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => S(M.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        t.length === 0 && l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: t.map((k) => {
          const P = is(k.authorBotId), z = j === k.patchId;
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
                      onClick: () => R(k.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${z ? "aio-btn-active" : ""}`,
                      onClick: () => A(k.patchId),
                      children: z ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => $(k.patchId),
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
const os = /^ovs-media:\/\/local\/[a-f0-9]{48}$/;
function Ot(s) {
  return typeof s == "string" && os.test(s);
}
const rs = [
  { id: "all", labelZh: "全部", labelEn: "All" },
  { id: "video", labelZh: "视频", labelEn: "Video" },
  { id: "image", labelZh: "图片", labelEn: "Image" },
  { id: "audio", labelZh: "音频", labelEn: "Audio" },
  { id: "3d_motion", labelZh: "3D / 动效", labelEn: "3D / Motion" },
  { id: "render", labelZh: "渲染成片", labelEn: "Renders" },
  { id: "reference", labelZh: "参考资产", labelEn: "References" }
];
function pt(s, i) {
  switch (s) {
    case "ai_generated":
      return i === "zh-CN" ? "AI 生成" : "AI Generated";
    case "blender":
      return "Blender";
    case "hyperframes":
      return "HyperFrames";
    case "voiceover":
      return i === "zh-CN" ? "配音" : "Voiceover";
    case "local_import":
      return i === "zh-CN" ? "本地导入" : "Local Import";
    case "render_export":
      return i === "zh-CN" ? "渲染导出" : "Render";
    case "reference_asset":
      return i === "zh-CN" ? "参考资产" : "Reference";
  }
}
function ls(s, i, t) {
  return i === "all" ? !0 : i === "video" ? s.mediaKind === "video" : i === "image" ? s.mediaKind === "image" : i === "audio" ? s.mediaKind === "audio" : i === "3d_motion" ? s.category === "3d_motion" || s.mediaKind === "3d" || s.mediaKind === "motion" || s.sourceTag === "blender" || s.sourceTag === "hyperframes" : i === "render" ? s.isRenderOutput || s.category === "render" : i === "reference" ? s.isReferenceAsset || s.category === "reference" || !!(t?.has(s.uri) || t?.has(s.filePath)) : !0;
}
function ds(s) {
  return s === void 0 || !Number.isFinite(s) ? "" : s < 1024 ? `${s} B` : s < 1024 * 1024 ? `${(s / 1024).toFixed(1)} KB` : `${(s / (1024 * 1024)).toFixed(1)} MB`;
}
function cs(s) {
  if (s === void 0 || !Number.isFinite(s) || s <= 0) return "";
  if (s < 60) return `${s.toFixed(1)}s`;
  const i = Math.floor(s / 60), t = Math.round(s % 60);
  return `${i}:${String(t).padStart(2, "0")}`;
}
const Fs = n.memo(function({
  open: i,
  locale: t,
  items: l,
  loading: v = !1,
  truncated: c = !1,
  errorMessage: r = null,
  assetReferenceUris: g,
  onToggleOpen: E,
  onClose: j,
  onRefresh: C,
  onImportMedia: _,
  onAddToTimeline: m,
  onSetAsReferenceAsset: R,
  onRevealInFinder: $
}) {
  if (typeof globalThis < "u") {
    const p = globalThis;
    p.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ = (p.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ ?? 0) + 1;
  }
  const [A, F] = n.useState(!1), [f, T] = n.useState("all"), [y, S] = n.useState(""), [U, M] = n.useState("latest"), [k, P] = n.useState(
    null
  ), [z, le] = n.useState(null), q = n.useRef(null), N = n.useRef(null), D = n.useRef(null);
  n.useEffect(() => {
    if (!i) {
      P(null);
      return;
    }
    if (k) {
      const p = l.find((I) => I.id === k.id);
      p ? p !== k && P(p) : P(null);
    }
  }, [i, l, k]), n.useEffect(() => {
    if (!z) return;
    const p = setTimeout(() => le(null), 2600);
    return () => clearTimeout(p);
  }, [z]), n.useEffect(() => {
    if (!i || A || k || typeof document > "u")
      return;
    const p = (I) => {
      const V = I.target;
      V && (q.current?.contains(V) || N.current?.contains(V) || D.current?.contains(V) || j());
    };
    return document.addEventListener("pointerdown", p, !0), document.addEventListener("mousedown", p, !0), () => {
      document.removeEventListener("pointerdown", p, !0), document.removeEventListener("mousedown", p, !0);
    };
  }, [i, A, k, j]), n.useEffect(() => {
    if (!i || typeof window > "u") return;
    const p = (I) => {
      I.key === "Escape" && (I.preventDefault(), I.stopPropagation(), k ? P(null) : j());
    };
    return window.addEventListener("keydown", p, !0), () => window.removeEventListener("keydown", p, !0);
  }, [i, k, j]);
  const X = n.useMemo(() => {
    const p = y.trim().toLowerCase(), V = [...l.filter((L) => {
      if (!ls(L, f, g))
        return !1;
      if (!p) return !0;
      const Q = pt(L.sourceTag, t).toLowerCase();
      return [
        L.name,
        L.uri,
        L.filePath,
        Q,
        L.assetReferenceKind ?? "",
        ...L.usedInTimelineNames
      ].join(" ").toLowerCase().includes(p);
    })];
    return V.sort((L, Q) => {
      if (U === "name")
        return L.name.localeCompare(Q.name, t);
      if (U === "type") {
        const Z = L.mediaKind.localeCompare(Q.mediaKind);
        return Z !== 0 ? Z : L.name.localeCompare(Q.name, t);
      }
      return Q.modifiedAtMs !== L.modifiedAtMs ? Q.modifiedAtMs - L.modifiedAtMs : L.name.localeCompare(Q.name, t);
    }), V;
  }, [l, f, g, y, U, t]), ie = n.useCallback(
    async (p, I) => {
      if (I?.stopPropagation(), !m) return;
      const V = await m(p);
      le(
        V ? t === "zh-CN" ? `已将「${p.name}」添加到时间轴` : `Added "${p.name}" to timeline` : t === "zh-CN" ? `无法添加到时间轴：${p.name}` : `Could not add "${p.name}"`
      );
    },
    [m, t]
  ), oe = n.useCallback(
    async (p, I) => {
      if (I?.stopPropagation(), !R) return;
      const V = await R(p);
      le(
        V ? t === "zh-CN" ? `已设为参考资产：${p.name}` : `Saved "${p.name}" as reference asset` : t === "zh-CN" ? `设置参考资产失败：${p.name}` : `Failed to set reference "${p.name}"`
      );
    },
    [R, t]
  ), H = n.useCallback(
    async (p, I) => {
      I?.stopPropagation(), !(!$ || !p.canReveal || !p.filePath) && await $(p);
    },
    [$]
  ), W = k && Ot(k.playbackUrl) ? k.playbackUrl : null;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        ref: N,
        type: "button",
        className: `ovs-reslib-floating-toggle ${i ? "ovs-reslib-floating-toggle-open" : ""}`,
        "data-testid": "resource-library-toggle",
        "aria-expanded": i,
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
    i && /* @__PURE__ */ e.jsxs(
      "aside",
      {
        ref: q,
        className: "ovs-reslib-drawer",
        "data-testid": "resource-library-drawer",
        "data-overlay-open": "true",
        "data-pinned": String(A),
        role: "dialog",
        "aria-label": t === "zh-CN" ? "项目资源库" : "Project Resource Library",
        children: [
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-header", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-title-group", children: [
              /* @__PURE__ */ e.jsx("h2", { className: "ovs-reslib-title", children: t === "zh-CN" ? "项目资源库" : "Resource Library" }),
              /* @__PURE__ */ e.jsxs("span", { className: "ovs-reslib-header-count", children: [
                X.length,
                "/",
                l.length,
                c ? "+" : ""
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
                  disabled: v,
                  onClick: C,
                  children: v ? t === "zh-CN" ? "刷新中…" : "Refreshing…" : t === "zh-CN" ? "刷新" : "Refresh"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ovs-reslib-pin-btn ${A ? "ovs-reslib-pin-active" : ""}`,
                  "data-testid": "resource-library-pin",
                  "aria-pressed": A,
                  title: A ? t === "zh-CN" ? "已固定（点击外部不关闭）" : "Pinned (stays open on outside click)" : t === "zh-CN" ? "固定面板" : "Pin drawer",
                  onClick: () => F((p) => !p),
                  children: A ? t === "zh-CN" ? "已固定" : "Pinned" : t === "zh-CN" ? "固定" : "Pin"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "resource-library-close",
                  "aria-label": t === "zh-CN" ? "关闭资源库" : "Close Resource Library",
                  onClick: j,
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
                onChange: (p) => S(p.target.value)
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "select",
              {
                className: "ovs-reslib-sort-select",
                "data-testid": "resource-library-sort",
                "aria-label": t === "zh-CN" ? "排序方式" : "Sort resources",
                value: U,
                onChange: (p) => M(p.target.value),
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
              children: rs.map((p) => {
                const I = f === p.id;
                return /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": I,
                    className: `ovs-reslib-cat-pill ${I ? "ovs-reslib-cat-pill-active" : ""}`,
                    "data-testid": `resource-category-${p.id}`,
                    onClick: () => T(p.id),
                    children: t === "zh-CN" ? p.labelZh : p.labelEn
                  },
                  p.id
                );
              })
            }
          ),
          (z || r) && /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-reslib-banner ${r ? "ovs-reslib-banner-error" : ""}`,
              "data-testid": "resource-library-status",
              children: r ?? z
            }
          ),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-grid", "data-testid": "resource-library-grid", children: X.length === 0 ? /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-reslib-empty",
              "data-testid": "resource-library-empty",
              children: v ? t === "zh-CN" ? "正在扫描项目资源…" : "Indexing project resources…" : t === "zh-CN" ? "暂无匹配素材，可点击「导入本地素材」或通过 AI 生成。" : "No matching resources found."
            }
          ) : X.map((p) => {
            const I = Ot(p.playbackUrl) ? p.playbackUrl : null, V = p.isReferenceAsset || !!(g?.has(p.uri) || g?.has(p.filePath)), L = pt(p.sourceTag, t), Q = [
              cs(p.durationSec),
              p.width && p.height ? `${p.width}×${p.height}` : "",
              ds(p.sizeBytes)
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
                      onKeyDown: (Z) => {
                        (Z.key === "Enter" || Z.key === " ") && (Z.preventDefault(), P(p));
                      },
                      children: [
                        p.mediaKind === "video" && I ? /* @__PURE__ */ e.jsx(
                          "video",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: I,
                            muted: !0,
                            playsInline: !0,
                            preload: "metadata",
                            onMouseEnter: (Z) => {
                              Z.currentTarget.play().catch(() => {
                              });
                            },
                            onMouseLeave: (Z) => {
                              Z.currentTarget.pause();
                            }
                          }
                        ) : p.mediaKind === "image" && I ? /* @__PURE__ */ e.jsx(
                          "img",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: I,
                            alt: p.name,
                            loading: "lazy"
                          }
                        ) : p.mediaKind === "audio" && I ? /* @__PURE__ */ e.jsxs(
                          "div",
                          {
                            className: "ovs-reslib-audio-preview",
                            onClick: (Z) => Z.stopPropagation(),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-audio-icon", "aria-hidden": "true", children: "♪" }),
                              /* @__PURE__ */ e.jsx(
                                "audio",
                                {
                                  className: "ovs-reslib-audio-player",
                                  controls: !0,
                                  preload: "metadata",
                                  src: I
                                }
                              )
                            ]
                          }
                        ) : p.brandHexColors?.length ? /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-palette-swatches", children: p.brandHexColors.slice(0, 5).map((Z) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "ovs-reslib-swatch",
                            style: { backgroundColor: Z },
                            title: Z
                          },
                          Z
                        )) }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: p.mediaKind === "3d" ? "3D" : p.mediaKind.toUpperCase() }) }),
                        p.isRenderOutput && /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-corner-pill", children: t === "zh-CN" ? "成片" : "Render" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-card-body", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-title", title: p.name, children: p.name }),
                    Q.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-meta", children: Q.join(" · ") }),
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-badges", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-source",
                          "data-testid": "resource-source-badge",
                          children: L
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
                          disabled: !m || p.mediaKind !== "video" && p.mediaKind !== "image" && p.mediaKind !== "audio",
                          onClick: (Z) => void ie(p, Z),
                          children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-set-reference",
                          disabled: !R,
                          onClick: (Z) => void oe(p, Z),
                          children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-reveal",
                          disabled: !$ || !p.canReveal || !p.filePath,
                          onClick: (Z) => void H(p, Z),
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
    i && k && /* @__PURE__ */ e.jsx(
      "div",
      {
        ref: D,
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
                    pt(k.sourceTag, t),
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
              /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-lightbox-stage", children: k.mediaKind === "video" && W ? /* @__PURE__ */ e.jsx(
                "video",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: W,
                  controls: !0,
                  autoPlay: !0,
                  muted: !0
                }
              ) : k.mediaKind === "image" && W ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: W,
                  alt: k.name
                }
              ) : k.mediaKind === "audio" && W ? /* @__PURE__ */ e.jsx(
                "audio",
                {
                  className: "ovs-reslib-lightbox-audio",
                  src: W,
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
                    disabled: !m || k.mediaKind !== "video" && k.mediaKind !== "image" && k.mediaKind !== "audio",
                    onClick: () => void ie(k),
                    children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-set-reference",
                    disabled: !R,
                    onClick: () => void oe(k),
                    children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-reveal",
                    disabled: !$ || !k.canReveal || !k.filePath,
                    onClick: () => void H(k),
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
  ks as A,
  Ss as C,
  fs as D,
  Os as E,
  $s as G,
  js as I,
  Es as M,
  Ts as O,
  Ls as P,
  Fs as R,
  As as S,
  Ds as T,
  wt as W,
  Is as a,
  _s as b,
  ws as c,
  ys as d,
  gs as e,
  Ns as f,
  Cs as g,
  Ms as h,
  Rs as i,
  zs as j,
  Ps as k,
  Ha as l,
  vs as m,
  xs as s
};
