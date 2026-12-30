/* Bundled offline from IcestoneTech/video-studio-core@6d3078a1d2ccf23a561e557298abc6f3e18d885b (@ovs/workbench-ui) */
import { AestheticEvaluationReportSchema as Vt, ah as Ht, SIM_RETRIEVAL_TOP_K as Kt, ai as Gt, aj as Wt, ak as qt, a1 as vt, al as ot, a9 as Ot, MATH_EXPLAINER_TEMPLATES as ft, am as Yt, x as Xt, getMathExplainerTemplate as yt, an as Qt, ao as Jt, getProjectTimelines as ea, getActiveTimelineId as ta, y as aa, B as rt, ap as sa, aq as gt, ar as na, as as lt, at as Ft, au as ia, av as oa, aw as ra, af as la, ag as da, a5 as ca, ax as ua, ay as ma, az as pa, aA as ha, aB as tt, containsPlaintextApiCredential as at, DEFAULT_BUILTIN_OVS_SKILLS as jt, hasRedLinesHeading as st, hasUnclosedCodeFence as Nt, _ as ba } from "./core-schema.js";
import { g as xa, G as dt, u as ga, c as va, f as fa, b as ya, a as ja, S as Na, N as Ca } from "./workbench-components.js";
import { r as n, j as e } from "./react-vendor.js";
import { o as Lt, s as Te, a as Ct, d as ka, n as Sa } from "./zod-vendor.js";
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
const Ma = Lt({
  timecode: Te().trim().min(1).max(40).optional(),
  label: Te().trim().min(1).max(240)
}).strict(), Aa = Lt({
  title: Te().trim().min(1).max(160),
  lutLabel: Te().trim().min(1).max(120).optional(),
  lutId: Te().trim().min(1).max(80).optional(),
  bpm: Sa().finite().positive().max(300).optional(),
  pacing: Te().trim().min(1).max(120).optional(),
  budgetLabel: Te().trim().min(1).max(80).optional(),
  hook0to3s: Te().trim().min(1).max(400),
  midBeats: Ct(ka([Te().trim().min(1).max(240), Ma])).max(12).optional(),
  ctaEndcard: Te().trim().min(1).max(240).optional(),
  activeSimPreferences: Ct(Te().trim().min(1).max(160)).max(5).optional(),
  scopeTag: Te().trim().min(1).max(80).optional()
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
  const t = a, l = t.budgetLabel ?? (typeof t.budgetUsd == "number" && Number.isFinite(t.budgetUsd) ? `$${t.budgetUsd.toFixed(2)}` : typeof t.budget == "number" && Number.isFinite(t.budget) ? `$${t.budget.toFixed(2)}` : t.budget), h = {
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
  }, d = Aa.safeParse(h);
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
  ), h = $a(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), d = ut(t.videoPath, 4096), o = ut(t.scopeTag, 80);
  let j = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    j = t.report;
  else {
    const {
      contactSheetPngPath: f,
      contactSheetPreviewDataUrl: _,
      previewDataUrl: z,
      videoPath: u,
      scopeTag: F,
      ...S
    } = t;
    j = S;
  }
  const E = Vt.safeParse(j);
  return E.success ? {
    report: E.data,
    ...l ? { contactSheetPngPath: l } : {},
    ...h ? { contactSheetPreviewDataUrl: h } : {},
    ...d ? { videoPath: d } : {},
    ...o ? { scopeTag: o } : {}
  } : null;
}
const Da = /^\s*```ovs-treatment\s*$/, Oa = /^\s*```ovs-aesthetic-report\s*$/, Fa = /^\s*```\s*$/;
function ks(s) {
  const a = s.split(/\r\n?|\n/), t = [];
  let l = [];
  const h = () => {
    const o = l.join(`
`);
    l = [], o.trim().length > 0 && t.push({ kind: "markdown", text: o });
  };
  let d = 0;
  for (; d < a.length; ) {
    const o = a[d], j = Da.test(o), E = !j && Oa.test(o);
    if (!j && !E) {
      l.push(o), d += 1;
      continue;
    }
    const f = d, _ = [];
    d += 1;
    let z = !1;
    for (; d < a.length; ) {
      if (Fa.test(a[d])) {
        z = !0, d += 1;
        break;
      }
      _.push(a[d]), d += 1;
    }
    if (!z) {
      l.push(...a.slice(f, d));
      continue;
    }
    const u = _.join(`
`);
    if (j) {
      const F = Ra(u);
      if (F) {
        h(), t.push({
          kind: "treatment",
          rawBlock: u,
          data: F
        });
        continue;
      }
    } else {
      const F = Ta(u);
      if (F) {
        h(), t.push({
          kind: "aesthetic-report",
          rawBlock: u,
          data: F
        });
        continue;
      }
    }
    l.push(...a.slice(f, d));
  }
  return h(), t;
}
function Ss(s) {
  const a = s.filter((l) => l.status === "ADOPTED").slice(0, Kt);
  return a.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${a.map(
    (l) => `- [${l.scopeTag}] ${l.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function ws(s) {
  return Gt(s);
}
function Is(s, a) {
  return Wt(s, a);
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
]), _s = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Es = Object.freeze([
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
function zs(s, a = 120, t = 48e3) {
  const l = Math.max(1, Math.min(30, s)), h = Math.max(60, Math.min(200, a)), d = Math.round(l * t), o = new Float32Array(d), j = Math.round(60 / h * t), E = Math.round(0.025 * t);
  for (let f = 0; f < d; f += j) {
    const _ = Math.min(d, f + E);
    for (let z = f; z < _; z += 1) {
      const u = 1 - (z - f) / E, F = (z - f) / t;
      o[z] = 0.85 * u * Math.sin(2 * Math.PI * 120 * F);
    }
  }
  return o;
}
function La(s) {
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
  loading: h,
  statusMessage: d,
  onClose: o,
  onOpenNativeDialog: j,
  onNewProject: E,
  onSaveProject: f,
  onOpenKnownProject: _
}) {
  const z = n.useRef(null);
  return n.useEffect(() => {
    if (!s || typeof window > "u" || typeof document > "u") return;
    const u = (S) => {
      S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), o());
    }, F = (S) => {
      const O = S.target;
      O && (z.current?.contains(O) || O instanceof Element && O.closest('[data-testid="topbar-open-project-menu-btn"]') || o());
    };
    return window.addEventListener("keydown", u), document.addEventListener("mousedown", F), () => {
      window.removeEventListener("keydown", u), document.removeEventListener("mousedown", F);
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
          j && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "project-menu-open-btn",
              onClick: () => {
                o(), j();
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
            f && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-save-btn",
                onClick: () => {
                  f();
                },
                children: a === "zh-CN" ? "保存工程" : "Save"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-section", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-project-switcher-heading", children: [
            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "已有本地项目" : "Local Projects" }),
            h && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "扫描中…" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-project-local-list", "data-testid": "project-menu-local-list", children: l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text aio-project-empty", children: h ? "正在读取本地项目…" : "暂无本地项目" }) : l.map((u) => {
            const F = !!(t && u.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${F ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: u.filePath,
                onClick: () => {
                  o(), _?.(u.filePath);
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
                    /* @__PURE__ */ e.jsx("span", { children: La(u.updatedAtIso) })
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
function As({
  open: s,
  report: a,
  defaultScopeTag: t = "current-style",
  onClose: l,
  onSubmitTasteCorrection: h
}) {
  const [d, o] = n.useState(""), [j, E] = n.useState(
    "current_style"
  ), [f, _] = n.useState(!1), [z, u] = n.useState(null), [F, S] = n.useState(null);
  if (!s) return null;
  const O = j === "global" ? "global" : t.trim() || "current-style", U = (A) => {
    const C = !!z;
    u(null), S(null), o((w) => {
      const Z = w.trim();
      if (C || !Z || It.includes(Z))
        return A;
      const R = `${Z}；${A}`;
      return R.length <= 140 ? R : A;
    });
  }, y = async (A) => {
    A.preventDefault(), u(null), S(null);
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
      const w = await h({
        directive: C,
        scopeMode: j,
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: It.map((A) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${d.trim() === A ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${A}`,
            onClick: () => U(A),
            children: A
          },
          A
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (A) => void y(A), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: d,
              disabled: f,
              onChange: (A) => {
                o(A.target.value), z && u(null), F && S(null);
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
                  checked: j === "current_style",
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
                  checked: j === "global",
                  onChange: () => E("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          z && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: z }),
          F && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: F }),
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
function Rs({
  open: s,
  locale: a,
  permissionMode: t,
  budgetGuard: l,
  projectSpentUsd: h,
  costLedger: d,
  vaultRecords: o = [],
  onRefreshProviderBalance: j,
  onChangePermissionMode: E,
  onUpdateBudgetCap: f,
  onOpenModelSettings: _
}) {
  const [z, u] = n.useState(
    () => l.projectCostCapUsd.toFixed(2)
  ), [F, S] = n.useState(
    () => l.runCostCapUsd.toFixed(2)
  ), [O, U] = n.useState(null), [y, A] = n.useState(!1), C = n.useRef(!1), w = n.useRef(0), Z = n.useRef(!0);
  if (n.useEffect(() => (Z.current = !0, () => {
    Z.current = !1, C.current = !1, w.current += 1;
  }), []), n.useEffect(() => {
    u(l.projectCostCapUsd.toFixed(2)), S(l.runCostCapUsd.toFixed(2)), U(null), s || (C.current = !1, w.current += 1, A(!1));
  }, [s, l.projectCostCapUsd, l.runCostCapUsd]), !s) return null;
  const R = qt(l), I = Math.max(0.01, l.projectCostCapUsd), P = R ? 0 : Math.min(100, Math.round(h / I * 100)), T = `$${h.toFixed(2)}/$${Number.isInteger(l.projectCostCapUsd) ? l.projectCostCapUsd.toFixed(0) : l.projectCostCapUsd.toFixed(2)}`, V = () => {
    if (!f) return;
    const v = z.trim(), B = F.trim(), X = v === "" ? Number.NaN : Number(v), oe = B === "" ? Number.NaN : Number(B);
    if (!Number.isFinite(X) || !Number.isFinite(oe) || X < 0 || X > 1e5 || oe < 0 || oe > 100) {
      U(
        a === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let ne = ot(oe, "runCostCapUsd"), G = ot(X, "projectCostCapUsd");
    const ee = l.projectCostCapUsd <= 0 || l.runCostCapUsd <= 0, g = G < l.projectCostCapUsd - 1e-12, D = Math.abs(ne - l.runCostCapUsd) <= 1e-12;
    ee && G > l.projectCostCapUsd + 1e-12 && G > 0 && D && ne <= 0 ? ne = ot(
      Math.min(Ot.runCostCapUsd, G),
      "runCostCapUsd"
    ) : ne > G + 1e-12 && (g && D ? ne = G : G = ne), U(null), u(G.toFixed(2)), S(ne.toFixed(2)), f(ne, G);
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
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: R ? a === "zh-CN" ? `单次上限 $0.00 · 工程 ${T}（$0 纯本地）` : `Run $0.00 · Project ${T} ($0 Local)` : `单次上限 $${l.runCostCapUsd.toFixed(2)} · 工程 ${T}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Pa.map((v) => {
          const B = t === v.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": B,
              className: `aio-chip-btn ${B ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${v.mode}`,
              title: v.descZh,
              onMouseDown: (X) => X.preventDefault(),
              onClick: () => E?.(v.mode),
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
                  disabled: y || !j,
                  onMouseDown: (v) => v.preventDefault(),
                  onClick: () => {
                    if (!j || C.current) return;
                    C.current = !0;
                    const v = ++w.current;
                    A(!0), (async () => {
                      try {
                        await j(k.providerId);
                      } catch {
                      } finally {
                        w.current === v && (C.current = !1, Z.current && A(!1));
                      }
                    })();
                  },
                  children: y ? "刷新中" : "刷新"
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
                className: `aio-chip-btn ${R ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (v) => v.preventDefault(),
                onClick: () => {
                  U(null), f(0, 0);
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
                className: `aio-chip-btn ${!R && Math.abs(l.runCostCapUsd - v.run) <= 1e-6 && Math.abs(l.projectCostCapUsd - v.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (B) => B.preventDefault(),
                onClick: () => {
                  U(null), f(v.run, v.proj);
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
                    v.key === "Enter" && (v.preventDefault(), v.stopPropagation(), V());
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
                  onChange: (v) => {
                    S(v.target.value), O && U(null);
                  },
                  onKeyDown: (v) => {
                    v.key === "Enter" && (v.preventDefault(), v.stopPropagation(), V());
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
                onClick: V,
                children: a === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          O && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: O })
        ] }),
        d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: d.slice(-6).map((v) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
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
const Va = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function $s({
  open: s,
  locale: a,
  orcaConnected: t,
  loadingEngines: l = !1,
  loadingModels: h = !1,
  engines: d,
  models: o,
  selectedAgentId: j,
  selectedModelId: E,
  selectedEffort: f,
  hasActiveSession: _,
  onSelectEngine: z,
  onSelectModel: u,
  onSelectEffort: F
}) {
  if (!s) return null;
  const S = !t || d.length === 0, O = o.find((y) => y.modelId === E) ?? o.find((y) => y.isDefault) ?? o[0] ?? null, U = !!(O && O.effortsKnown !== !1 && O.efforts.length > 0);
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: d.map((y) => {
          const A = y.agentId === j;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": A,
              className: `aio-chip-btn ${A ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${y.agentId}`,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => z(y.agentId),
              children: y.displayName
            },
            y.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "可用模型" : "MODELS" }),
        h ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: o.map((y) => {
          const A = y.modelId === O?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": A,
              className: `ovs-harness-menu-item ${A ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${y.modelId}`,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => u(
                y.modelId,
                y.defaultEffort ?? y.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  A ? "✓ " : "",
                  y.label
                ] }),
                y.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            y.modelId
          );
        }) }),
        U && O && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: O.efforts.map((y) => {
            const A = (f ?? O.defaultEffort) === y;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${A ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${y}`,
                onMouseDown: (C) => C.preventDefault(),
                onClick: () => F(y),
                children: Va[y]
              },
              y
            );
          }) })
        ] }),
        _ && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function Ts({
  open: s,
  locale: a,
  onPickAttachment: t,
  onTriggerMention: l,
  onTriggerSlash: h,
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
            onClick: h,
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
  mentionOnly: h,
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((j) => {
          const E = !h && j.botId === l;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": E,
              className: `ovs-harness-menu-item ${E ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${j.botId}`,
              onMouseDown: (f) => f.preventDefault(),
              onClick: () => d(j.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  E ? "✓ " : "",
                  j.displayName
                ] }),
                /* @__PURE__ */ e.jsx("span", { children: j.paused ? "已暂停" : j.isRemoteHost ? j.hostLabel ?? "远端" : "本机" })
              ] })
            },
            j.botId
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
            onMouseDown: (j) => j.preventDefault(),
            onClick: o,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                h ? "✓ " : "",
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
  activeEnvironmentId: h,
  sessions: d,
  activeSessionId: o,
  loading: j = !1,
  onClose: E,
  onSelectEnvironment: f,
  onSelectSession: _,
  onCreateNewSession: z,
  onRenameSession: u
}) {
  const [F, S] = n.useState(null), [O, U] = n.useState("");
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
                onMouseDown: (y) => y.preventDefault(),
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
                onMouseDown: (y) => y.preventDefault(),
                onClick: E,
                children: "×"
              }
            )
          ] })
        ] }),
        l.length > 0 && f && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: l.map((y) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${y.id === h ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${y.id}`,
              disabled: !y.reachable,
              onMouseDown: (A) => A.preventDefault(),
              onClick: () => f(y.id),
              children: [
                "🖥 ",
                y.label
              ]
            },
            y.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        j ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: d.map((y) => {
          const A = y.sessionId === o, C = y.isGroupReadonlyProxy || y.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${A ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${y.sessionId}`,
              children: F === y.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${y.sessionId}`,
                    value: O,
                    onChange: (w) => U(w.target.value),
                    onKeyDown: (w) => {
                      if (w.key === "Enter") {
                        w.preventDefault();
                        const Z = O.trim();
                        Z && u(y.sessionId, Z), S(null);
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
                    "data-testid": `session-rename-save-${y.sessionId}`,
                    onClick: () => {
                      const w = O.trim();
                      w && u(y.sessionId, w), S(null);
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
                    "aria-selected": A,
                    disabled: C,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${y.sessionId}`,
                    onMouseDown: (w) => w.preventDefault(),
                    onClick: () => _(y.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        A ? "✓ " : "",
                        y.title
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-badges", children: [
                        y.isHome && /* @__PURE__ */ e.jsx("small", { children: "Home" }),
                        y.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "群只读" }),
                        y.modelId && /* @__PURE__ */ e.jsx("small", { children: y.modelId })
                      ] })
                    ]
                  }
                ),
                !C && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${y.sessionId}`,
                    "aria-label": `重命名 ${y.title}`,
                    onMouseDown: (w) => w.preventDefault(),
                    onClick: () => {
                      S(y.sessionId), U(y.title);
                    },
                    children: "重命名"
                  }
                )
              ] })
            },
            y.sessionId
          );
        }) })
      ]
    }
  ) : null;
}
const Fs = n.memo(function({
  generationCard: a,
  locale: t,
  open: l,
  connectedMemberCount: h = 0,
  project: d,
  activeClip: o,
  activeGraph: j,
  luts: E,
  onToggleOpen: f,
  onUpdateColorGrade: _,
  onUpdateLut3d: z,
  onUpdateAudioMix: u,
  onSnapCutsToBeats: F,
  onApplyMotionTemplate: S,
  onSetClipTransition: O,
  onApplyCommercialMotion: U,
  onClearCommercialMotion: y,
  onApplyMotion3D: A,
  onClearMotion3D: C,
  onApplyProgrammaticMotion: w,
  onClearProgrammaticMotion: Z,
  manimProbe: R = null,
  onApplyMathExplainer: I,
  onClearMathExplainer: P,
  onUpdateSubtitleCue: T,
  onUpdateVisualBible: V,
  onOpenBrandKitModal: k,
  onOpenViralityModal: v,
  onPatchMotionParam: B
}) {
  const [X, oe] = n.useState(
    _t[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [ne, G] = n.useState("in"), [ee, g] = n.useState("circleopen"), [D, K] = n.useState(0.6), [H, ae] = n.useState("kinetic_title"), [Y, he] = n.useState(
    ct[0].defaultParams.title
  ), [be, ie] = n.useState(
    ct[0].defaultParams.subtitle
  ), [$, J] = n.useState(320), [ge, xe] = n.useState("#38BDF8"), pe = kt[0], [Ce, N] = n.useState(pe.id), [Q, de] = n.useState(
    pe.defaultScene.headline
  ), [fe, le] = n.useState(
    pe.defaultScene.subtitle
  ), [Ne, Ie] = n.useState(
    pe.defaultScene.accentColor
  ), [_e, me] = n.useState(
    pe.defaultScene.cameraOrbitDeg
  ), [se, ce] = n.useState(
    pe.defaultPostprocessing
  ), ve = St[0], [ze, c] = n.useState(ve.id), [b, m] = n.useState(
    ve.defaultParams.title
  ), [q, ye] = n.useState(
    ve.defaultParams.subtitle
  ), [Re, $e] = n.useState(ve.defaultParams.bpm), [Se, De] = n.useState(
    ve.defaultParams.accentColor
  ), je = ft[0], [we, Ve] = n.useState(je.id), [He, Ke] = n.useState(
    je.defaultScene.title
  ), [Oe, Ge] = n.useState(
    je.defaultScene.subtitle
  ), [We, Pe] = n.useState(
    je.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Ae, qe] = n.useState(
    je.defaultScene.accentColor
  ), Xe = (i) => {
    Ve(i);
    const M = yt(i);
    Ke(M.defaultScene.title), Ge(M.defaultScene.subtitle), Pe(
      M.defaultScene.equations[0] ?? M.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), qe(M.defaultScene.accentColor);
  }, Qe = (i) => {
    N(i);
    const M = wt(i);
    de(M.defaultScene.headline), le(M.defaultScene.subtitle), Ie(M.defaultScene.accentColor), me(M.defaultScene.cameraOrbitDeg), ce(M.defaultPostprocessing);
  }, Je = (i) => {
    c(i);
    const M = Ia(i);
    m(M.defaultParams.title), ye(M.defaultParams.subtitle), $e(M.defaultParams.bpm), De(M.defaultParams.accentColor);
  }, et = (i) => {
    ae(i);
    const M = wa(i);
    he(M.defaultParams.title), ie(M.defaultParams.subtitle), J(M.defaultParams.kpiValue), xe(M.defaultParams.accentColor);
  }, Fe = j?.nodes.find((i) => i.kind === "color_grade"), Me = j?.nodes.find((i) => i.kind === "lut_3d"), Ee = Fe && Fe.kind === "color_grade" ? Fe.params : Yt, Ue = xa(E), Ze = d.audioMixSpec, Le = Ze && Ze.targetLufs <= -15 ? -16 : -14, p = Ze?.ducking.enabled ?? !0, W = Ze?.ducking.attenuationDb ?? -8, te = d.tracks.find((i) => i.kind === "subtitle"), re = te?.clips[0] ?? null, ke = re?.subtitleCues[0] ?? null, x = (Array.isArray(o?.metadata?.inspectParams) ? o.metadata.inspectParams : Array.isArray(o?.metadata?.motionInspectParams) ? o.metadata.motionInspectParams : []).filter(
    (i) => !!(i && typeof i == "object" && typeof i.name == "string")
  ), L = typeof o?.metadata?.motionSourceFilePath == "string" ? o.metadata.motionSourceFilePath : void 0, ue = (i) => {
    !j || !Fe || Fe.kind !== "color_grade" || _(j.id, Fe.id, {
      ...Ee,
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? h > 0 ? `已绑定 ${h} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : h > 0 ? `${h} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              a,
              o?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((i) => typeof o.metadata?.[i] == "string" ? /* @__PURE__ */ e.jsx("p", { children: o.metadata[i] }, i) : null)
              ] }),
              o && x.length > 0 && /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", "data-testid": "inspector-motion-params", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "可调动效参数" : "Motion Parameters" }),
                x.map((i) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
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
                      onChange: (M) => B?.(o.id, i.name, M.target.value, L),
                      children: i.options.map((M) => /* @__PURE__ */ e.jsx("option", { value: M, children: M }, M))
                    }
                  ) : i.type === "color" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "color",
                      className: "aio-color-input",
                      "data-testid": `inspector-motion-param-${i.name}`,
                      value: String(i.value),
                      onChange: (M) => B?.(o.id, i.name, M.target.value, L)
                    }
                  ) : i.type === "boolean" || typeof i.value == "boolean" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      "data-testid": `inspector-motion-param-${i.name}`,
                      checked: !!i.value,
                      onChange: (M) => B?.(o.id, i.name, M.target.checked, L)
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
                      onChange: (M) => B?.(o.id, i.name, Number(M.target.value), L)
                    }
                  ) : /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      "data-testid": `inspector-motion-param-${i.name}`,
                      value: String(i.value),
                      onChange: (M) => B?.(o.id, i.name, M.target.value, L)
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
                        onClick: () => V?.({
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
                    /* @__PURE__ */ e.jsx("strong", { children: d.visualBible?.filmGrainAndLut ?? (Me?.kind === "lut_3d" && Me.params.lutId ? Me.params.lutId : "未指定") })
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
                d.visualBible?.palette && d.visualBible.palette.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-visual-bible-swatches", children: d.visualBible.palette.map((i, M) => /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "ovs-visual-bible-swatch",
                    title: i,
                    style: { background: i }
                  },
                  `${i}_${M}`
                )) })
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    Ee.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Ee.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (i) => ue({ exposure: Number(i.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Ee.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Ee.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (i) => ue({ contrast: Number(i.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Ee.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Ee.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (i) => ue({ saturation: Number(i.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Ee.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Ee.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (i) => ue({ temperature: Number(i.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Ee.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Ee.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (i) => {
                        const M = Number(i.target.value);
                        ue({ lift: [M, M, M] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Ee.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Ee.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (i) => {
                        const M = Number(i.target.value);
                        ue({ gamma: [M, M, M] });
                      }
                    }
                  )
                ] }),
                Me && Me.kind === "lut_3d" && j && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Me.params.lutId ?? "__none__",
                        onChange: (i) => z(
                          j.id,
                          Me.id,
                          i.target.value === "__none__" ? null : i.target.value,
                          Me.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Ue.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.id, children: i.title }, i.id))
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
                        onChange: (i) => z(
                          j.id,
                          Me.id,
                          Me.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${Le === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-14, p, W),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Le === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-16, p, W),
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
                      onChange: (i) => u(
                        Le,
                        i.target.checked,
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
                            className: `btn btn-secondary btn-compact ${ne === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => G("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${ne === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => G("out"),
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
                            value: ee,
                            onChange: (i) => g(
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
                            onChange: (i) => K(Number(i.target.value))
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
                                presetId: ee,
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
                              className: `aio-pro-motion-chip ${H === i.id ? "aio-pro-motion-chip-active" : ""}`,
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
                            value: Y,
                            onChange: (i) => he(i.target.value)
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
                            value: be,
                            onChange: (i) => ie(i.target.value)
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
                              onChange: (i) => J(Math.max(0, Number(i.target.value) || 0))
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
                              value: ge,
                              onChange: (i) => xe(i.target.value)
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
                              o && U?.(o.id, H, {
                                title: Y.trim() || "ORCA VIDEO STUDIO",
                                subtitle: be,
                                kpiValue: $,
                                accentColor: ge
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
                              o && y?.(o.id);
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
                              className: `aio-pro-motion-chip ${Ce === i.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: Q,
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
                                  value: fe,
                                  onChange: (i) => le(i.target.value)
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
                                  onChange: (i) => Ie(i.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              _e,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: _e,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (i) => me(Number(i.target.value))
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
                                  checked: se.bloom.enabled,
                                  onChange: (i) => ce((M) => ({
                                    ...M,
                                    bloom: { ...M.bloom, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                se.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            se.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: se.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (i) => ce((M) => ({
                                  ...M,
                                  bloom: { ...M.bloom, intensity: Number(i.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: se.glitch.enabled,
                                  onChange: (i) => ce((M) => ({
                                    ...M,
                                    glitch: { ...M.glitch, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(se.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            se.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: se.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (i) => ce((M) => ({
                                  ...M,
                                  glitch: { ...M.glitch, intensity: Number(i.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: se.noise.enabled,
                                  onChange: (i) => ce((M) => ({
                                    ...M,
                                    noise: { ...M.noise, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(se.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            se.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: se.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (i) => ce((M) => ({
                                  ...M,
                                  noise: { ...M.noise, opacity: Number(i.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: se.depthOfField.enabled,
                                  onChange: (i) => ce((M) => ({
                                    ...M,
                                    depthOfField: {
                                      ...M.depthOfField,
                                      enabled: i.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                se.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            se.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: se.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (i) => ce((M) => ({
                                  ...M,
                                  depthOfField: {
                                    ...M.depthOfField,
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
                                  checked: se.vignette.enabled,
                                  onChange: (i) => ce((M) => ({
                                    ...M,
                                    vignette: { ...M.vignette, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(se.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            se.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: se.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (i) => ce((M) => ({
                                  ...M,
                                  vignette: { ...M.vignette, darkness: Number(i.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: se.godRays.enabled,
                                  onChange: (i) => ce((M) => ({
                                    ...M,
                                    godRays: { ...M.godRays, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                se.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            se.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: se.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (i) => ce((M) => ({
                                  ...M,
                                  godRays: { ...M.godRays, exposure: Number(i.target.value) }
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
                                  const i = wt(Ce);
                                  A?.(o.id, {
                                    ...i.defaultScene,
                                    presetId: Ce,
                                    headline: Q.trim() || "ORCA STUDIO 3D",
                                    subtitle: fe,
                                    accentColor: Ne,
                                    cameraOrbitDeg: _e,
                                    postprocessing: se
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
                              className: `aio-pro-motion-chip ${ze === i.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: b,
                                onChange: (i) => m(i.target.value)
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
                                  onChange: (i) => $e(Math.max(40, Math.min(240, Number(i.target.value) || 120)))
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
                                  value: Se,
                                  onChange: (i) => De(i.target.value)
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
                                  o && w?.(o.id, ze, {
                                    title: b.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: q,
                                    bpm: Re,
                                    accentColor: Se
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
                                  o && Z?.(o.id);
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
                              className: `aio-pro-motion-chip ${we === i.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: He,
                                onChange: (i) => Ke(i.target.value)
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
                                  value: We,
                                  onChange: (i) => Pe(i.target.value)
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
                                  value: Ae,
                                  onChange: (i) => qe(i.target.value)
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
                                  const i = yt(we), M = We.trim(), Zt = M ? [M, ...i.defaultScene.equations.slice(1)] : [...i.defaultScene.equations];
                                  I?.(o.id, {
                                    ...i.defaultScene,
                                    templateId: we,
                                    title: He.trim() || i.defaultScene.title,
                                    subtitle: Oe,
                                    equations: Zt,
                                    accentColor: Ae,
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
                                  o && P?.(o.id);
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
                          value: X,
                          onChange: (i) => oe(i.target.value),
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
                            o && S(o.id, X);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    te && re && ke && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: ke.text,
                          onChange: (i) => T(te.id, re.id, {
                            ...ke,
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
function Ls({
  open: s,
  locale: a,
  projectName: t,
  orcaHostProbe: l,
  orcaConnection: h,
  orcaGroupTitle: d,
  discoveredBots: o,
  boundProjectPath: j,
  probing: E,
  onClose: f,
  onRecheckHost: _,
  onOpenOrcaApp: z,
  onImportTeam: u,
  onBindAndWatchProject: F,
  onCopyText: S
}) {
  const [O, U] = n.useState(null), [y, A] = n.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!s) return null;
  const C = l?.status ?? "not_installed", w = l?.installPluginCommand ?? Qt, Z = j ?? h?.boundProjectPath ?? null, R = h?.liveSyncPhase ?? (Z ? "watching" : "unbound"), I = o.filter((v) => v.origin === "orca_real_bot"), P = I.filter((v) => v.signals.explicitProjectBinding || v.linkState === "linked_ready"), T = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void z().then(U),
      children: "在 Orca 中打开"
    }
  ), V = async () => {
    const v = await S(w);
    U(
      v ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${w}`
    );
  }, k = async () => {
    let v = Z;
    if (v || (v = await F()), !v) return;
    const B = v, X = Jt({
      projectFilePath: B,
      projectName: t,
      userIntentZh: y.trim() || "请四位 Bot 协同优化当前视频工程"
    }), oe = await S(X);
    U(
      oe ? `已复制多 Bot 协作指令（已嵌入工程路径：${B}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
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
              onClick: f,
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
                onClick: () => void V(),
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
            T,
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
                onClick: () => void V(),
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: P.length > 0 ? Ha[R] ?? R : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${I.length} 位本机/远端真实 Bot` }),
          d?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: a === "zh-CN" ? `已绑定 Orca 协作群「${d}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${d}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          P.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: P.map((v) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: v.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: v.isRemoteHost ? `远端 · ${v.hostLabel ?? v.server?.name ?? v.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: v.paused ? "暂停" : v.linkState === "linked_ready" && l?.runtimeReachable ? "在线" : "待命" })
          ] }, v.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: Z ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: y,
                onChange: (v) => A(v.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            T,
            P.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: u, children: "导入 Orca 团队" }),
            !Z && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  F().then((v) => {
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
  not_connected: "尚未关联远程仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已与云端同步",
  dirty_changes: "有本地改动待同步",
  syncing: "正在同步版本…",
  error: "同步遇到问题"
}, Pt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ga(s, a) {
  const t = s instanceof Error ? s.message : typeof s == "string" ? s : s != null ? String(s) : "", l = `${a ?? ""} ${t}`.replace(/`/g, "").trim(), h = l.toUpperCase(), d = l.toLowerCase();
  if (h.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (h.includes("UNTRUSTED_REPO_PATH") || h.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (h.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (h.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (h.includes("AUTH_REQUIRED") || d.includes("not logged into any github hosts") || d.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (h.includes("REMOTE_CONFLICT") || d.includes("non-fast-forward") || d.includes("fetch first") || d.includes("updates were rejected") || d.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (h.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (h.includes("INVALID_BRANCH_NAME"))
    return d.includes("directly from") || d.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (h.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (h.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先开启本地版本历史或关联远程仓库。";
  if (h.includes("ETIMEDOUT") || h.includes("ECONNREFUSED") || d.includes("timed out") || d.includes("timeout") || d.includes("could not resolve host") || d.includes("failed to connect") || d.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (h.includes("GH_COMMAND_FAILED") || h.includes("GIT_COMMAND_FAILED"))
    return d.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先选择或新建远程仓库。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const o = t.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !o || Pt.test(o) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : o;
}
function Ye(s, a) {
  const t = a.repoSlug.trim(), l = a.commitMessage.trim(), h = a.branchName.trim();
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
        branchName: h || "variant/bot-cut"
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
function Mt(s) {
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
function Ps({
  open: s,
  locale: a,
  githubBinding: t,
  boundProjectPath: l,
  projectId: h,
  projectName: d,
  activeTimelineName: o,
  accountContext: j,
  accountLoading: E = !1,
  versionHistory: f,
  historyLoading: _ = !1,
  autoCheckpointEnabled: z = !0,
  busy: u,
  statusMessage: F,
  onClose: S,
  onBindProject: O,
  onRefreshContext: U,
  onCopyText: y,
  onOpenExternalUrl: A,
  onToggleAutoCheckpoint: C,
  onRollbackVersion: w,
  onRunAction: Z
}) {
  const R = o ? `更新「${o}」时间轴` : "保存当前剪辑版本", [I, P] = n.useState(t?.repoFullName ?? ""), [T, V] = n.useState(""), [k, v] = n.useState("all"), [B, X] = n.useState(!1), [oe, ne] = n.useState("variant/warm-cut"), [G, ee] = n.useState(R), [g, D] = n.useState(!1), [K, H] = n.useState("existing"), [ae, Y] = n.useState(""), [he, be] = n.useState(() => zt(d)), [ie, $] = n.useState(!1), [J, ge] = n.useState(null), xe = n.useRef(t?.repoFullName), pe = `${h ?? ""}\0${l ?? ""}`, Ce = n.useRef(pe), N = n.useRef(!1);
  n.useEffect(() => {
    Ce.current !== pe && (Ce.current = pe, xe.current = null, P(""), V(""), v("all"), X(!1), be(zt(d)), ge(null), D(!1), H("existing"));
  }, [pe, d]), n.useEffect(() => {
    s && !N.current && (U?.(), ge(null)), N.current = s;
  }, [s, U]), n.useEffect(() => {
    g || ee(R);
  }, [g, R]), n.useEffect(() => {
    const m = t?.repoFullName;
    m && m !== xe.current && (xe.current = m, P((q) => q.trim().length === 0 ? m : q));
  }, [t?.repoFullName, pe]);
  const Q = n.useMemo(() => {
    const m = [];
    j?.login && m.push(j.login);
    for (const q of j?.orgs ?? [])
      q && !m.includes(q) && m.push(q);
    for (const q of j?.repos ?? []) {
      const ye = q.nameWithOwner.split("/")[0]?.trim();
      ye && !m.includes(ye) && m.push(ye);
    }
    return m;
  }, [j?.login, j?.orgs, j?.repos]);
  n.useEffect(() => {
    !ae && Q[0] && Y(Q[0]);
  }, [ae, Q]), n.useEffect(() => {
    k !== "all" && !Q.includes(k) && v("all");
  }, [Q, k]);
  const de = j?.repos ?? [], fe = n.useMemo(() => {
    const m = T.trim().toLowerCase();
    return de.filter((q) => k !== "all" && (q.nameWithOwner.split("/")[0] ?? "") !== k ? !1 : m ? q.nameWithOwner.toLowerCase().includes(m) || (q.description?.toLowerCase().includes(m) ?? !1) : !0).slice(0, 50);
  }, [de, T, k]);
  if (!s) return null;
  const le = t?.status ?? "not_connected", Ne = !!t?.repoFullName, Ie = Ne && (le === "bound_clean" || le === "dirty_changes" || le === "syncing" || le === "error"), _e = !!(f?.isGitRepo || t?.lastCommitSha), me = I.trim(), se = Et(me), ce = t?.pendingChangeSummary ?? [], ve = {
    repoSlug: I,
    commitMessage: G,
    branchName: oe
  }, ze = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, c = F ? Pt.test(F) ? Ga(F) : F.replace(/`/g, "") : null, b = (m) => {
    A && A(m);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": le,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !Ne && le === "bound_clean" ? "本地 Git 版本历史已启用" : !Ne && le === "dirty_changes" ? "有本地改动待快照" : Ka[le] ?? le })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: S,
              children: "×"
            }
          )
        ] }),
        le === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                    onClick: () => y?.("gh auth login"),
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
                    onClick: () => U?.(),
                    children: "重新检测登录状态"
                  }
                )
              ] })
            ]
          }
        ),
        l && le !== "auth_required" && !Ie && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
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
        !l && le !== "auth_required" && /* @__PURE__ */ e.jsxs(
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
        !Ie && le !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
          (E || j == null) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-loading", children: [
            /* @__PURE__ */ e.jsx(dt, {}),
            /* @__PURE__ */ e.jsx("span", { children: "正在读取 GitHub 账号与仓库列表…" })
          ] }),
          j?.status === "authenticated" && j.login && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-badge", children: [
            /* @__PURE__ */ e.jsx(dt, {}),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "已登录：",
              j.login
            ] }),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "已加载 ",
              de.length,
              " 个仓库"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-refresh-repos",
                disabled: u || E,
                onClick: () => U?.(),
                children: "刷新仓库"
              }
            )
          ] }),
          !E && j != null && (j.status !== "authenticated" || !!j.messageZh) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-error", "data-testid": "github-account-error-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: j.messageZh?.replace(/`/g, "") || "GitHub 账号或仓库列表加载失败，请点击重试。" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-retry-repos",
                disabled: u || E,
                onClick: () => U?.(),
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
                onClick: () => H("existing"),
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
                onClick: () => H("new_private"),
                children: "一键新建私有仓库"
              }
            )
          ] }),
          K === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            de.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              Q.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-owner-filters", "data-testid": "github-owner-filters", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${k === "all" ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": "github-owner-filter-all",
                    onClick: () => v("all"),
                    children: "全部"
                  }
                ),
                Q.map((m) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${k === m ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": `github-owner-filter-${m}`,
                    onClick: () => v(m),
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
                    const q = m.target.value;
                    V(q), Et(q) && P(q.trim());
                  }
                }
              ),
              fe.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: fe.map((m) => {
                const q = me === m.nameWithOwner;
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-repo-item ${q ? "aio-github-repo-item-selected" : ""}`,
                    "data-testid": `github-repo-item-${m.nameWithOwner}`,
                    onClick: () => P(m.nameWithOwner),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-github-repo-main", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-name", children: [
                          q ? "✓ " : "",
                          m.nameWithOwner
                        ] }),
                        m.description && /* @__PURE__ */ e.jsx("span", { className: "aio-github-repo-desc", title: m.description, children: m.description })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "badge", children: m.isPrivate ? "私有" : "公开" }),
                        m.updatedAt && /* @__PURE__ */ e.jsx("span", { children: Mt(m.updatedAt) })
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
                  onClick: () => X((m) => !m),
                  children: B ? "收起手动输入" : "找不到目标仓库？手动输入 owner/repo"
                }
              ),
              B && /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-manual-repo-input",
                  placeholder: "输入 owner/repo（例如 IcestoneTech/brand-promo）",
                  value: I,
                  onChange: (m) => P(m.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-github-selected-preview", "data-testid": "github-selected-repo-preview", children: se ? /* @__PURE__ */ e.jsxs("span", { children: [
              "已选仓库：",
              /* @__PURE__ */ e.jsx("code", { children: me })
            ] }) : /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: de.length > 0 ? "请在上方列表点击选择仓库" : "请先重试加载仓库，或展开手动输入 owner/repo" }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: u || !se,
                  onClick: () => Z(
                    "connect_repo",
                    Ye("connect_repo", ve)
                  ),
                  children: "关联并同步"
                }
              ),
              !_e && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-init-backup",
                  disabled: u,
                  onClick: () => Z(
                    "init_backup",
                    Ye("init_backup", ve)
                  ),
                  children: "仅初始化本地备份"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", "data-testid": "github-new-private-panel", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-new-repo-row", children: [
              Q.length > 0 ? /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  value: ae || Q[0],
                  onChange: (m) => Y(m.target.value),
                  children: Q.map((m) => /* @__PURE__ */ e.jsx("option", { value: m, children: m }, m))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: "owner / 组织名",
                  value: ae,
                  onChange: (m) => Y(m.target.value)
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
                  onChange: (m) => be(m.target.value)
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
                  const m = (ae || Q[0] || "").trim(), q = he.trim(), ye = m ? `${m}/${q}` : q;
                  Z("connect_repo", {
                    repoFullName: ye,
                    visibility: "private",
                    commitMessage: G.trim() || R
                  });
                },
                children: "一键新建私有仓库并同步"
              }
            )
          ] })
        ] }),
        Ie && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connected-panel", "data-testid": "github-connected-card", children: [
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
                ze ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-link-btn",
                    "data-testid": "github-repo-url",
                    onClick: () => b(ze),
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
              /* @__PURE__ */ e.jsx("span", { "data-testid": "github-dirty-count", children: ce.length > 0 ? Ne ? `${ce.length} 处改动待同步` : `${ce.length} 处本地改动` : Ne ? "已与云端同步" : "本地 Git 版本历史已启用" })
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
                  onClick: () => b(t.openPrUrl),
                  children: t.openPrUrl
                }
              )
            ] })
          ] }),
          ce.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-diff-preview", "data-testid": "github-diff-preview", children: [
            ce.slice(0, 4).map((m) => /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "• ",
              m
            ] }, m)),
            ce.length > 4 && /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "…其余 ",
              ce.length - 4,
              " 项"
            ] })
          ] }),
          ce.length > 0 || le === "dirty_changes" || le === "error" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                "aria-label": "提交说明",
                value: G,
                onChange: (m) => {
                  D(!0), ee(m.target.value);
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
                onClick: () => Z(
                  "commit_version",
                  Ye("commit_version", ve)
                ),
                children: u ? "正在同步…" : "同步到 GitHub"
              }
            )
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-clean-row", "data-testid": "github-clean-state", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前已是最新版本" }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              ze && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-view-remote-btn",
                  onClick: () => b(ze),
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
                  onClick: () => U?.(),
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
                "aria-expanded": ie,
                onClick: () => $((m) => !m),
                children: /* @__PURE__ */ e.jsxs("span", { children: [
                  "分支与评审 / 高级 Git ",
                  ie ? "▴" : "▾"
                ] })
              }
            ),
            ie && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-advanced-body", "data-testid": "github-advanced-drawer", children: [
              /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                /* @__PURE__ */ e.jsx("span", { children: "变体分支名" }),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "github-branch-input",
                    value: oe,
                    onChange: (m) => ne(m.target.value)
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
                    onClick: () => Z(
                      "create_variant_branch",
                      Ye("create_variant_branch", ve)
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
                    onClick: () => Z(
                      "open_review_pr",
                      Ye("open_review_pr", ve)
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
                    onClick: () => Z(
                      "init_backup",
                      Ye("init_backup", ve)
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
                      onChange: (m) => P(m.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "github-action-connect-repo",
                      disabled: u,
                      onClick: () => Z(
                        "connect_repo",
                        Ye("connect_repo", ve)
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
            C && /* @__PURE__ */ e.jsxs("label", { className: "aio-github-checkpoint-toggle", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  "data-testid": "github-auto-checkpoint-toggle",
                  checked: z,
                  onChange: (m) => C(m.target.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "Agent 改片前自动存 Git 快照" })
            ] })
          ] }),
          f?.isGitRepo ? f.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "暂无提交记录" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: f.commits.map((m) => {
            const q = J === m.sha;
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
                    /* @__PURE__ */ e.jsx("span", { children: Mt(m.committedAtIso) }),
                    !m.isHead && w && !q && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${m.shortSha}`,
                        disabled: u,
                        onClick: () => ge(m.sha),
                        children: "回滚到此版本"
                      }
                    )
                  ] }),
                  q && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${m.shortSha}`, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "确认回滚？当前改动会先自动存为保护快照，不会丢失任何音视频素材" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `github-rollback-confirm-${m.shortSha}`,
                          disabled: u,
                          onClick: () => {
                            ge(null), w?.(m.sha);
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
                          onClick: () => ge(null),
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
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: _ ? "正在读取版本历史…" : "开启本地 Git 版本历史后，Agent 每次改片前将自动保存可随时无损回滚的快照。" }),
            l && !_ && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-enable-local-history-btn",
                disabled: u,
                onClick: () => Z("init_backup", {
                  commitMessage: "初始化本地 Git 版本历史"
                }),
                children: "开启本地 Git 版本历史"
              }
            )
          ] })
        ] }),
        c && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: c
          }
        )
      ]
    }
  );
}
function Bs({
  open: s,
  locale: a,
  revision: t,
  invariantsValid: l,
  boundProjectPath: h,
  diagnostics: d,
  statusNote: o,
  onClose: j,
  onOpenProjectFile: E,
  onNewProject: f,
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
              onClick: j,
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
                j(), u();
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
const Wa = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], mt = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function qa(s, a = "timeline") {
  const t = s.normalize("NFC").replace(/\.\.+/g, "-").replace(/[\\/:*?"<>|\u0000-\u001f\s]+/g, "-").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 48);
  return t || a.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "timeline";
}
function Us({
  project: s,
  open: a,
  initialFormat: t = "otio",
  manifests: l = s.exportManifests,
  outputDir: h = ".work/renders",
  overlayAssets: d,
  captureOverlayAssets: o,
  provider: j,
  onClose: E,
  onPlanExport: f,
  hostAdapter: _
}) {
  const [z, u] = n.useState(t), [F, S] = n.useState(!0), [O, U] = n.useState(!0), [y, A] = n.useState(
    "relative"
  ), [C, w] = n.useState("h264_videotoolbox"), [Z, R] = n.useState(!1), [I, P] = n.useState("mp4"), [T, V] = n.useState(null), [k, v] = n.useState(!1), [B, X] = n.useState(!1), [oe, ne] = n.useState(""), [G, ee] = n.useState(), g = n.useRef(), D = z === "local-render", K = !!_?.runLocalFfmpegExport, H = D ? _?.runLocalFfmpegExport : void 0, ae = ga(s, a && H ? _?.resolveMediaPlaybackUrl : void 0), [Y, he] = n.useState(), be = Y === s.revision;
  n.useEffect(() => {
    he(void 0), ee(void 0);
  }, [a, s.id, D]);
  const ie = ae.pending || ae.empty || !!ae.missing.length && !be, $ = C === "prores_ks" ? "mov" : I, J = ea(s), ge = ta(s), xe = J.find((b) => b.id === ge) ?? J[0], pe = va(xe), Ce = fa(s.settings.width, s.settings.height), N = J.length > 1 ? `-${qa(xe.name, xe.id)}` : "", Q = n.useMemo(() => ({
    videoCodec: C,
    container: $,
    audioCodec: C === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${s.revision}${N}.${$}`
  }), [$, s.revision, N, C]), de = C === "prores_ks" && Z, fe = n.useMemo(
    () => ya(s, z, {
      otio: { includeTakeCandidates: F },
      fcpxml: { includeSubtitles: O, mediaPathMode: y },
      localRender: Q,
      alphaMode: de ? "straight" : "none",
      outputDir: h,
      overlayAssets: d,
      // Only the main process can supply authorized media and temporary stills.
      provider: H ? null : j
    }),
    [
      s,
      z,
      H,
      F,
      O,
      y,
      Q,
      de,
      h,
      d,
      j
    ]
  ), [le, Ne] = n.useState(
    null
  ), [Ie, _e] = n.useState(!1);
  n.useEffect(() => {
    if (!a || H || z !== "local-render" || !o || d) {
      Ne(null), _e(!1);
      return;
    }
    let b = !1;
    const m = typeof AbortController < "u" ? new AbortController() : null;
    return Ne(null), _e(!0), ja(s, z, {
      otio: { includeTakeCandidates: F },
      fcpxml: { includeSubtitles: O, mediaPathMode: y },
      localRender: Q,
      alphaMode: de ? "straight" : "none",
      outputDir: h,
      captureOverlayAssets: o,
      ...m ? { signal: m.signal } : {},
      provider: j
    }).then((q) => {
      b || m?.signal.aborted || Ne(q);
    }).catch(() => {
      b || m?.signal.aborted || Ne(null);
    }).finally(() => {
      b || m?.signal.aborted || _e(!1);
    }), () => {
      b = !0, m?.abort();
    };
  }, [
    a,
    s,
    z,
    F,
    O,
    y,
    Q,
    H,
    de,
    h,
    d,
    o,
    j
  ]);
  const me = le ?? fe, se = n.useMemo(() => D ? K && me.mode === "stage-a-preview" ? [] : me.warnings.filter(
    (b) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(b)
  ) : me.warnings, [K, D, me.mode, me.warnings]), ce = n.useMemo(() => {
    const { videoTracks: b, video: m, audio: q, anyAudioSolo: ye, clipVolumeDb: Re } = aa(s.tracks), $e = q.some((je) => je.mediaRef.kind !== "missing" && (Re[je.id] ?? 0) > -120), De = !(ye && !b[0]?.solo) && m.some(
      (je) => je.mediaRef.kind !== "missing" && je.mediaRef.metadata?.hasAudio === !0 && (Re[je.id] ?? 0) > -120
    );
    return $e || De;
  }, [s.tracks]);
  n.useEffect(() => _?.onLocalFfmpegExportProgress?.(({ jobId: b, percent: m }) => {
    g.current?.id === b && Number.isFinite(m) && V((q) => q === null ? null : Math.max(q, Math.min(m, 100)));
  }), [_]);
  const ve = async () => {
    if (!(!f || B)) {
      X(!0), ne("");
      try {
        D ? (await f(z, {
          localRender: Q,
          alphaMode: de ? "straight" : "none",
          outputDir: h,
          overlayAssets: d
        }), ne("已生成离线导出方案。")) : await f(z);
      } catch {
        ne("无法保存导出方案，请重试。");
      } finally {
        X(!1);
      }
    }
  }, ze = () => {
    g.current && (v(!0), g.current.abort.abort(), _?.cancelLocalFfmpegExport?.(g.current.id).catch(() => {
    }));
  }, c = async () => {
    if (!H || g.current || ie) return;
    const b = crypto.randomUUID(), m = new AbortController();
    g.current = { id: b, abort: m }, V(0), ee(void 0);
    try {
      const q = {
        ...Q,
        container: $,
        videoCodec: C,
        outputFileName: Q.outputFileName,
        audioCodec: Q.audioCodec,
        width: s.settings.width,
        height: s.settings.height,
        fps: s.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, ye = d ?? await o?.(s, q, { outputDir: h, signal: m.signal });
      m.signal.throwIfAborted(), ee(await H({
        jobId: b,
        project: s,
        spec: q,
        overlayAssets: ye,
        includeSubtitles: O,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: be && !!ae.missing.length,
        alphaMode: de ? "straight" : "none"
      }));
    } catch (q) {
      ee(m.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: q instanceof Error ? q.message : "导出失败。" });
    } finally {
      g.current = void 0, V(null), v(!1);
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
                      xe.name,
                      " · ",
                      Ce,
                      " ·",
                      " ",
                      s.settings.width,
                      " × ",
                      s.settings.height,
                      " ·",
                      " ",
                      s.settings.fps,
                      " 帧/秒 · ",
                      pe.toFixed(1),
                      "s · 版本 ",
                      s.revision,
                      " ·",
                      " ",
                      l.length,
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
                        className: `badge ${H && ie ? "" : me.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: H && ie ? ae.pending ? "检查素材" : "待绑定素材" : me.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    E && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: E,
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
                children: Na.map((b) => {
                  const m = b.format === z;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": m,
                      className: `btn ${m ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        u(b.format), ne("");
                      },
                      disabled: T !== null || B,
                      children: b.format === "local-render" ? "MP4 / MOV" : b.label
                    },
                    b.format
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
                        checked: F,
                        onChange: (b) => S(b.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  H && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: O,
                          disabled: T !== null,
                          onChange: (b) => U(b.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    ae.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !ae.pending && !!ae.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        ae.missing.map((b) => b.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: be,
                            disabled: T !== null,
                            onChange: (b) => he(b.target.checked ? s.revision : void 0)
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
                          onChange: (b) => U(b.target.checked)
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
                          value: y,
                          onChange: (b) => A(
                            b.target.value === "absolute" ? "absolute" : "relative"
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
                          disabled: C === "prores_ks" || T !== null,
                          onChange: (b) => P(b.target.value === "mov" ? "mov" : "mp4"),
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
                          disabled: T !== null,
                          onChange: (b) => w(
                            b.target.value
                          ),
                          children: Wa.map((b) => /* @__PURE__ */ e.jsx("option", { value: b.value, children: b.label }, b.value))
                        }
                      )
                    ] }),
                    C === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: Z,
                          disabled: T !== null,
                          onChange: (b) => R(b.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !D && me.metrics.map((b) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                b.label,
                ": ",
                b.value
              ] }, b.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                me.fileName
              ] })
            ] }),
            (D && !K || se.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  D && !K && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  se.map((b, m) => /* @__PURE__ */ e.jsx("div", { children: b }, m))
                ]
              }
            ),
            D && !ce && /* @__PURE__ */ e.jsx(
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
            me.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: D ? "导出参数无效，请检查项目和所选格式。" : me.validationIssues.map((b, m) => /* @__PURE__ */ e.jsx("div", { children: b }, m))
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
                children: me.content
              }
            ),
            H && T !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: T, max: 100 }),
              " ",
              T,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: k, onClick: ze, children: k ? "正在取消…" : "取消导出" })
            ] }),
            H && G && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: G.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: `badge ${G.audioSilent || !G.hasAudio ? "" : "badge-ok"}`,
                  "data-testid": "export-audio-status-badge",
                  style: G.audioSilent || !G.hasAudio ? { background: "rgba(251, 191, 36, 0.16)", color: "var(--accent-amber, #fbbf24)" } : void 0,
                  children: G.audioSilent || !G.hasAudio ? "静音导出" : typeof G.audioMeanVolumeDb == "number" && Number.isFinite(G.audioMeanVolumeDb) ? `有声 · ${G.audioMeanVolumeDb.toFixed(1)} dB` : "有声"
                }
              ) }),
              G.audioWarning && /* @__PURE__ */ e.jsx("p", { style: { margin: "6px 0 0", fontSize: 12, color: "var(--accent-amber, #fbbf24)" }, children: G.audioWarning }),
              /* @__PURE__ */ e.jsx("p", { children: G.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (G.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                G.durationSeconds.toFixed(2),
                " 秒 · ",
                G.width,
                " × ",
                G.height
              ] }),
              _?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                _?.revealExportedFile?.(G.outputPath).catch((b) => {
                  ee({ ok: !1, code: "REVEAL_FAILED", message: b instanceof Error ? b.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              G.audioSilent && /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "badge",
                  "data-testid": "export-audio-status-badge",
                  style: { background: "rgba(248, 113, 113, 0.16)", color: "var(--accent-danger, #f87171)", marginRight: 8 },
                  children: "导出拦截 · 音轨静音"
                }
              ),
              G.message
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: oe ? /* @__PURE__ */ e.jsx("span", { role: "status", children: oe }) : D ? K ? "桌面端视频导出" : "离线导出方案" : `${me.title} (${me.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: H ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: ie || !me.validationValid || T !== null,
                      onClick: () => void c(),
                      children: [
                        "导出 ",
                        $.toUpperCase()
                      ]
                    }
                  ) : f && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !me.validationValid || B || Ie,
                      onClick: () => void ve(),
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
const Ya = [
  { id: "prompt_brush", labelZh: "涂抹局部重绘", labelEn: "Prompt Brush", hintZh: "局部区域提示词修补/替换" },
  { id: "relight", labelZh: "局部重打光", labelEn: "Relight", hintZh: "暖色轮廓光 / 冷调摄影棚 / 黑白电影" },
  { id: "camera_move", labelZh: "运镜推进", labelEn: "Camera Move", hintZh: "推进 / 横移 / 仰摇，音频保持 1.0x" },
  { id: "change_angle", labelZh: "切换机位", labelEn: "Change Angle", hintZh: "确定性视角偏移构图" },
  { id: "clean_plate_bg", labelZh: "净板去杂物", labelEn: "Clean Plate", hintZh: "清理前景干扰物并保留原片" },
  { id: "swap_subject", labelZh: "替换主体", labelEn: "Swap Subject", hintZh: "局部替换主体元素并生成新 Take" }
];
function Zs({
  open: s,
  locale: a,
  activeClip: t,
  playhead: l,
  applying: h = !1,
  statusMessage: d,
  onClose: o,
  onApplySurgicalEdit: j
}) {
  const [E, f] = n.useState("relight"), [_, z] = n.useState(""), [u, F] = n.useState("local_ffmpeg"), [S, O] = n.useState("warm_rim"), [U, y] = n.useState("push_in"), [A, C] = n.useState(null);
  if (n.useEffect(() => {
    if (!s) return;
    C(null);
    const V = (k) => {
      k.key === "Escape" && o();
    };
    return window.addEventListener("keydown", V), () => window.removeEventListener("keydown", V);
  }, [s, o]), !s) return null;
  const w = Math.max(1, l.rate || 24), Z = t ? rt(t.timelineStart) : 0, R = t ? rt(t.sourceRange.duration) : 0, I = Math.max(
    0,
    Math.min(R, rt(l) - Z)
  ), P = t?.takes ?? [], T = async () => {
    if (!t) {
      C(a === "zh-CN" ? "请先在时间轴选择一个视频片段。" : "Select a video clip first.");
      return;
    }
    const V = _.trim();
    if (!V) {
      C(a === "zh-CN" ? "请输入局部改片提示词。" : "Enter a surgical edit prompt.");
      return;
    }
    C(null), await j?.({
      clipId: t.id,
      timestampSec: Number((Math.round(I * w) / w).toFixed(3)),
      mode: E,
      prompt: V,
      provider: u,
      ...E === "relight" ? { lightingPreset: S } : {},
      ...E === "camera_move" || E === "change_angle" ? { cameraMotionPreset: U } : {}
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
          onClick: (V) => V.stopPropagation(),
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
            /* @__PURE__ */ e.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6 }, children: Ya.map((V) => {
              const k = E === V.id;
              return /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  "data-testid": `editing-room-mode-${V.id}`,
                  "aria-pressed": k,
                  onClick: () => f(V.id),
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
                    /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600 }, children: a === "zh-CN" ? V.labelZh : V.labelEn }),
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 10.5, color: "#94a3b8", marginTop: 2 }, children: V.hintZh })
                  ]
                },
                V.id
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
                    onChange: (V) => F(V.target.value),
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
                    onChange: (V) => O(V.target.value),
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
                    value: U,
                    onChange: (V) => y(V.target.value),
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
                onChange: (V) => z(V.target.value),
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
            (A || d) && /* @__PURE__ */ e.jsx(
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
                children: A || d
              }
            ),
            P.length > 0 && /* @__PURE__ */ e.jsxs("div", { "data-testid": "editing-room-takes-list", style: { fontSize: 11.5, color: "#94a3b8" }, children: [
              /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600, color: "#cbd5e1", marginBottom: 4 }, children: a === "zh-CN" ? `候选 Takes (${P.length})` : `Takes (${P.length})` }),
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: P.slice(-4).map((V) => /* @__PURE__ */ e.jsxs(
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
                    /* @__PURE__ */ e.jsx("span", { children: V.label }),
                    /* @__PURE__ */ e.jsx("span", { children: V.status })
                  ]
                },
                V.id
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
                  disabled: h || !t,
                  onClick: () => void T(),
                  children: h ? a === "zh-CN" ? "生成中…" : "Applying…" : a === "zh-CN" ? "生成局部改片 Take ($0.00)" : "Apply Surgical Take"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
const Xa = [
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
function Qa({
  candidateId: s,
  paletteHex: a
}) {
  const t = a[0] || "#38BDF8", l = a[1] || "#6366F1", h = a[2] || "#F59E0B";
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
    /* @__PURE__ */ e.jsx("circle", { cx: "716", cy: "308", r: "22", fill: h })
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
    /* @__PURE__ */ e.jsx("path", { d: "M 412 572 L 612 572 L 586 636 L 438 636 Z", fill: h }),
    /* @__PURE__ */ e.jsx("path", { d: "M 474 446 L 568 504 L 474 562 Z", fill: "#0A0D14" }),
    /* @__PURE__ */ e.jsx("circle", { cx: "512", cy: "214", r: "18", fill: h })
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
    /* @__PURE__ */ e.jsx("path", { d: "M 442 426 L 614 512 L 442 598 Z", fill: h }),
    /* @__PURE__ */ e.jsx("rect", { x: "220", y: "498", width: "28", height: "28", rx: "6", fill: t }),
    /* @__PURE__ */ e.jsx("rect", { x: "776", y: "498", width: "28", height: "28", rx: "6", fill: h })
  ] });
}
function Vs({
  open: s,
  locale: a,
  project: t,
  boundProjectPath: l = null,
  hostAdapter: h,
  initialTab: d = "brandkit",
  onClose: o,
  onApplyUpdatedProject: j,
  onRefreshResources: E
}) {
  const [f, _] = n.useState(d), [z, u] = n.useState(!1), [F, S] = n.useState(null), [O, U] = n.useState([]), [y, A] = n.useState(""), [C, w] = n.useState(""), [Z, R] = n.useState("create-identity"), [I, P] = n.useState("akina_studio"), [T, V] = n.useState("Inter"), [k, v] = n.useState("anamorphic_aperture_blade"), [B, X] = n.useState([]), [oe, ne] = n.useState({}), [G, ee] = n.useState(() => t.name || "Akina Cinema Cut"), [g, D] = n.useState("4K Safe-Zone Edition"), [K, H] = n.useState("1080p"), [ae, Y] = n.useState(3), [he, be] = n.useState(["16:9", "9:16"]), [ie, $] = n.useState([]), [J, ge] = n.useState({}), [xe, pe] = n.useState(""), [Ce, N] = n.useState(!0), [Q, de] = n.useState(null), fe = t.visualBible?.palette?.length ? t.visualBible.palette : ["#38BDF8", "#6366F1", "#F59E0B", "#0A0D14"];
  if (n.useEffect(() => {
    s && (_(d), S(null));
  }, [s, d]), n.useEffect(() => {
    if (!s) return;
    const c = (b) => {
      b.key === "Escape" && o();
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [s, o]), n.useEffect(() => {
    !s || !h || (f === "memory" && h.manageCreativeMemory && h.manageCreativeMemory({ action: "list" }).then((c) => {
      c.ok && Array.isArray(c.items) && U(c.items);
    }).catch(() => {
    }), f === "brandkit" && h.manageBrandkit && l && h.manageBrandkit({ action: "get_status", projectPath: l }).then((c) => {
      c.ok && Array.isArray(c.slots) && (X(c.slots), typeof c.brandkitId == "string" && P(c.brandkitId));
    }).catch(() => {
    }));
  }, [s, f, h, l]), !s) return null;
  const le = (c) => {
    be((b) => b.includes(c) ? b.length > 1 ? b.filter((m) => m !== c) : b : [...b, c]);
  }, Ne = async () => {
    if (!h?.manageCreativeMemory) {
      S(a === "zh-CN" ? "当前为离线预览模式（无桌面宿主连接）。" : "Offline preview mode.");
      return;
    }
    u(!0);
    try {
      const c = await h.manageCreativeMemory({ action: "list" });
      c.ok && Array.isArray(c.items) && (U(c.items), S(String(c.summaryZh || "已刷新共享记忆库。")));
    } finally {
      u(!1);
    }
  }, Ie = async () => {
    const c = y.trim();
    if (!c) {
      S("请输入角色名称。");
      return;
    }
    const b = c.toLowerCase().replace(/[^a-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || `soul_${Date.now()}`;
    if (!h?.manageCreativeMemory) {
      U((m) => [
        ...m,
        {
          entityType: "soul_character",
          id: b,
          record: { characterId: b, displayName: c, styleNotes: C.trim() }
        }
      ]), A(""), w(""), S(`已在本地预览暂存 Soul 角色 "${c}"。`);
      return;
    }
    u(!0);
    try {
      const m = await h.manageCreativeMemory({
        action: "upsert_soul_character",
        id: b,
        payload: {
          characterId: b,
          displayName: c,
          description: C.trim() || c,
          styleNotes: C.trim() || "Optical rim light, anti-plastic natural skin",
          referenceAssetPaths: [],
          colorAnchors: fe.slice(0, 3)
        }
      });
      S(String(m.summaryZh || m.messageZh || "已保存共享角色。")), m.ok && (A(""), w(""), await Ne());
    } finally {
      u(!1);
    }
  }, _e = async (c) => {
    if (!h?.manageCreativeMemory) {
      S(`预览模式：已标记继承 ${c.id}。`);
      return;
    }
    u(!0);
    try {
      const b = await h.manageCreativeMemory({
        action: "inherit_into_project",
        entityType: c.entityType,
        id: c.id,
        projectPath: l
      });
      b.ok && b.updatedProject && (j?.(b.updatedProject, `继承共享记忆 (${c.id})`), E?.()), S(String(b.summaryZh || b.messageZh || "继承完成。"));
    } finally {
      u(!1);
    }
  }, me = async () => {
    if (!h?.manageBrandkit) {
      S("已就绪 3 套 Akina 矢量标识候选预览。");
      return;
    }
    u(!0);
    try {
      const c = await h.manageBrandkit({
        action: "generate_svg_logo_candidates",
        projectPath: l,
        brandkitId: I,
        paletteHex: fe,
        persistToSharedMemory: !0
      });
      if (c.ok && Array.isArray(c.candidates)) {
        const b = {};
        for (const m of c.candidates)
          m.candidateId && m.svgMarkup && (b[m.candidateId] = m.svgMarkup);
        ne(b);
      }
      S(String(c.summaryZh || c.messageZh || "已生成 3 套 Logo 候选。"));
    } finally {
      u(!1);
    }
  }, se = async () => {
    if (!h?.manageBrandkit) {
      S(`预览模式：已选中标识方案 ${k}（${Z}）。`);
      return;
    }
    u(!0);
    try {
      const c = oe[k], b = await h.manageBrandkit({
        action: "init_or_update",
        projectPath: l,
        mode: Z,
        brandkitId: I,
        paletteHex: fe,
        typography: { headingFont: T, bodyFont: T, scale: "editorial_1.25", maxWeights: 2 },
        ...c ? { logoSvg: c } : {},
        persistToSharedMemory: !0
      });
      b.ok && Array.isArray(b.slots) && X(b.slots), b.ok && b.updatedProject && (j?.(b.updatedProject, `应用 BrandKit (${I})`), E?.()), S(String(b.summaryZh || b.messageZh || "BrandKit 更新完成。"));
    } finally {
      u(!1);
    }
  }, ce = async () => {
    if (!G.trim()) {
      S("请输入封面主标题。");
      return;
    }
    if (!h?.generateCoverVariants) {
      S("当前为离线预览模式，请在桌面端生成真实 4K/1080p PNG 封面。");
      return;
    }
    u(!0);
    try {
      const c = await h.generateCoverVariants({
        projectPath: l,
        timelineId: t.activeTimelineId,
        variantCount: ae,
        aspectRatios: [...he],
        resolution: K,
        titleText: G.trim(),
        subtitleText: g.trim() || void 0,
        brandkitId: I,
        safeZoneCheck: !0
      });
      if (c.ok && Array.isArray(c.variants)) {
        const b = c.variants;
        if ($(b), h.resolveMediaPlaybackUrl) {
          const m = {};
          for (const q of b)
            try {
              const ye = await h.resolveMediaPlaybackUrl(q.filePath);
              typeof ye == "string" && ye && (m[q.filePath] = ye);
            } catch {
            }
          ge(m);
        }
      }
      c.ok && c.updatedProject && (j?.(c.updatedProject, `生成 ${K} 封面`), E?.()), S(String(c.summaryZh || c.messageZh || "封面生成完成。"));
    } finally {
      u(!1);
    }
  }, ve = async () => {
    const c = xe.trim();
    if (!c) {
      S("请输入要导入的产品链接（仅限 HTTPS）。");
      return;
    }
    if (!h?.importProductUrl) {
      S("当前为离线预览模式，请在桌面端运行 SSRF 安全链接导品。");
      return;
    }
    u(!0);
    try {
      const b = await h.importProductUrl({
        url: c,
        projectPath: l,
        persistSku: !0,
        createTimelines: Ce,
        timelineModes: ["tv_spot", "product_showcase", "ugc_review", "explainer"]
      });
      if (b.ok) {
        const m = b.extracted ?? {};
        de({
          title: String(m.title || b.skuId || "SKU"),
          skuId: String(b.skuId || ""),
          hooks: Array.isArray(m.sellingHooks) ? m.sellingHooks : [],
          timelines: Array.isArray(b.createdTimelines) ? b.createdTimelines : []
        }), b.updatedProject && (j?.(b.updatedProject, `链接导品 (${String(b.skuId || "SKU")})`), E?.());
      }
      S(String(b.summaryZh || b.messageZh || "链接导品已完成。"));
    } finally {
      u(!1);
    }
  }, ze = [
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
            /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: ze.map((c) => {
              const b = f === c.id;
              return /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  "data-testid": `brandkit-tab-${c.id}`,
                  "aria-pressed": b,
                  onClick: () => _(c.id),
                  style: {
                    padding: "6px 12px",
                    borderRadius: 8,
                    border: b ? "1px solid #38BDF8" : "1px solid rgba(51, 65, 85, 0.85)",
                    background: b ? "rgba(56, 189, 248, 0.16)" : "rgba(15, 23, 42, 0.72)",
                    color: b ? "#F8FAFC" : "#CBD5E1",
                    fontSize: 12.5,
                    fontWeight: b ? 700 : 500,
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
            f === "memory" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-memory", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "memory-soul-name-input",
                    value: y,
                    onChange: (c) => A(c.target.value),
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
                    onClick: () => void Ne(),
                    children: a === "zh-CN" ? "刷新" : "Refresh"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: O.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, color: "#94A3B8", padding: "12px 0" }, children: a === "zh-CN" ? "共享创意记忆库暂无条目，可上方新增角色或通过「链接导品」存入 SKU。" : "No shared creative memory items yet." }) : O.map((c) => {
                const b = String(c.record.displayName || c.record.name || c.record.brandkitId || c.id);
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
                        /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12.5, fontWeight: 600 }, children: b }),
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
                          onClick: () => void _e(c),
                          children: a === "zh-CN" ? "一键继承到本工程" : "Inherit"
                        }
                      )
                    ]
                  },
                  `${c.entityType}:${c.id}`
                );
              }) })
            ] }),
            f === "brandkit" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-brandkit", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", alignItems: "center", gap: 6 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "构建模式" : "Mode" }),
                  /* @__PURE__ */ e.jsxs(
                    "select",
                    {
                      "data-testid": "brandkit-mode-select",
                      value: Z,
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
                      value: T,
                      onChange: (c) => V(c.target.value),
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
                  children: Xa.map((c) => {
                    const b = k === c.candidateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-testid": `brandkit-logo-candidate-${c.candidateId}`,
                        "aria-pressed": b,
                        onClick: () => v(c.candidateId),
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 8,
                          padding: 12,
                          borderRadius: 10,
                          border: b ? "1.5px solid #38BDF8" : "1px solid rgba(51, 65, 85, 0.85)",
                          background: b ? "rgba(56, 189, 248, 0.14)" : "rgba(15, 23, 42, 0.82)",
                          color: "#F8FAFC",
                          cursor: "pointer",
                          textAlign: "center"
                        },
                        children: [
                          /* @__PURE__ */ e.jsx(Qa, { candidateId: c.candidateId, paletteHex: fe }),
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
                    onClick: () => void me(),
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
                    onClick: () => void se(),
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
            f === "covers" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-covers", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", flexDirection: "column", gap: 4 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "封面主标题" : "Title" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      "data-testid": "cover-title-input",
                      value: G,
                      onChange: (c) => ee(c.target.value),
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
                      value: g,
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
                    const b = he.includes(c);
                    return /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        "data-testid": `cover-ratio-${c}`,
                        "aria-pressed": b,
                        onClick: () => le(c),
                        style: {
                          padding: "3px 8px",
                          borderRadius: 6,
                          border: b ? "1px solid #38BDF8" : "1px solid rgba(51, 65, 85, 0.8)",
                          background: b ? "rgba(56, 189, 248, 0.16)" : "transparent",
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
                      value: K,
                      onChange: (c) => H(c.target.value),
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
                      onChange: (c) => Y(Number(c.target.value)),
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
                    onClick: () => void ce(),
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
                    const b = J[c.filePath];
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
                          b ? /* @__PURE__ */ e.jsx(
                            "img",
                            {
                              src: b,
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
            f === "url" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-url", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "url-importer-input",
                    value: xe,
                    onChange: (c) => pe(c.target.value),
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
                    onClick: () => void ve(),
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
                    checked: Ce,
                    onChange: (c) => N(c.target.checked)
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "同步创建 #1217 多模式 Campaign 时间轴（tv_spot / product_showcase / ugc_review / explainer，保留 tl_main 不变）" : "Scaffold #1217 multi-mode campaign timelines (tl_main untouched)" })
              ] }),
              Q && /* @__PURE__ */ e.jsxs(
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
                      Q.title,
                      " (",
                      Q.skuId,
                      ")"
                    ] }),
                    Q.hooks.length > 0 && /* @__PURE__ */ e.jsxs("div", { style: { color: "#CBD5E1" }, children: [
                      a === "zh-CN" ? "卖点提取：" : "Hooks: ",
                      Q.hooks.join(" · ")
                    ] }),
                    Q.timelines.length > 0 && /* @__PURE__ */ e.jsxs("div", { style: { color: "#38BDF8" }, children: [
                      a === "zh-CN" ? "已生成时间轴：" : "Timelines: ",
                      Q.timelines.map((c) => c.name).join(" / ")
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
const Ja = [
  { id: "tiktok", label: "TikTok" },
  { id: "instagram_reels", label: "Reels" },
  { id: "youtube_shorts", label: "Shorts" },
  { id: "youtube_16_9", label: "YT 16:9" }
];
function es(s) {
  const a = Math.max(0, Math.min(1, s));
  return a < 0.35 ? `rgba(56, 189, 248, ${(0.14 + a * 0.8).toFixed(2)})` : a < 0.7 ? `rgba(245, 158, 11, ${(0.36 + a * 0.45).toFixed(2)})` : `rgba(239, 68, 68, ${(0.55 + a * 0.38).toFixed(2)})`;
}
function Hs({
  open: s,
  locale: a,
  project: t,
  boundProjectPath: l = null,
  hostAdapter: h,
  report: d,
  overlayOpen: o = !1,
  onToggleOverlay: j,
  onReportUpdated: E,
  onApplyUpdatedProject: f,
  onClose: _
}) {
  const [z, u] = n.useState("tiktok"), [F, S] = n.useState(!1), [O, U] = n.useState(null);
  n.useEffect(() => {
    if (!s) return;
    U(null);
    const k = (v) => {
      v.key === "Escape" && _();
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [s, _]);
  const y = d?.retentionCurve ?? [], A = n.useMemo(() => {
    if (y.length === 0) return "";
    const k = Math.max(1, y.length - 1);
    return y.map((v, B) => {
      const X = B / k * 300, oe = 74 - Math.max(0, Math.min(100, v.expectedRetentionPct)) / 100 * 66;
      return `${B === 0 ? "M" : "L"}${X.toFixed(1)},${oe.toFixed(1)}`;
    }).join(" ");
  }, [y]);
  if (!s) return null;
  const C = d?.dualBrainGate, w = C?.brainA_cinematicAesthetic, Z = C?.brainB_viralityAndAttention, R = C?.releaseVerdict ?? "BLOCKED_DUAL_BRAIN_GATE", I = d?.safeZoneCollisions ?? [], P = I.filter((k) => k.platform === z), T = d?.attentionHeatmap, V = async () => {
    if (!h?.evaluateViralityAndAttention) {
      U(a === "zh-CN" ? "当前桌面适配器未绑定双脑评估 IPC。" : "Dual-Brain IPC unavailable.");
      return;
    }
    S(!0), U(null);
    try {
      const k = await h.evaluateViralityAndAttention({
        ...l ? { projectPath: l } : {},
        timelineId: t.activeTimelineId,
        targetPlatforms: ["tiktok", "instagram_reels", "youtube_shorts", "youtube_16_9"],
        analysisMode: "local_zero_cost",
        hookFloor: 85,
        aestheticFloor: 90,
        exportHeatmapArtifact: !!l
      });
      if (k.ok) {
        const v = k;
        E?.(v), v.updatedProject && f?.(v.updatedProject, "Dual-Brain Virality Gate"), U(
          typeof v.summaryZh == "string" ? v.summaryZh : a === "zh-CN" ? "已完成双脑预检。" : "Dual-Brain Gate complete."
        );
      } else
        U(typeof k.messageZh == "string" ? k.messageZh : "Evaluation failed.");
    } catch (k) {
      U(k instanceof Error ? k.message : String(k));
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
                    onClick: j,
                    children: o ? a === "zh-CN" ? "隐藏画布叠层" : "Hide Stage Overlay" : a === "zh-CN" ? "显示画布叠层" : "Show Stage Overlay"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "dual-brain-run-btn",
                    disabled: F,
                    onClick: () => void V(),
                    children: F ? a === "zh-CN" ? "评估中…" : "Evaluating…" : a === "zh-CN" ? "运行双脑预检 ($0.00)" : "Run Dual-Brain Gate ($0.00)"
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
              Ja.map((k) => /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  "data-testid": `virality-platform-${k.id}`,
                  className: `btn btn-compact ${z === k.id ? "btn-primary" : "btn-secondary"}`,
                  onClick: () => u(k.id),
                  children: [
                    k.label,
                    I.some((v) => v.platform === k.id && v.severity === "blocking") ? " !" : ""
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
                      /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, fontWeight: 700, color: Z?.passed ? "#6ee7b7" : "#fca5a5" }, children: Z ? `${Z.hookScore} / ${Z.hookFloor}` : "—" })
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#cbd5e1" }, children: a === "zh-CN" ? `阻塞碰撞: ${Z?.blockingSafeZoneCollisions ?? 0} · 均值留存: ${d?.retentionSummary?.averageRetentionPct ?? "—"}%` : `Blocking Collisions: ${Z?.blockingSafeZoneCollisions ?? 0} · Avg Retention: ${d?.retentionSummary?.averageRetentionPct ?? "—"}%` })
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
                    y.length > 0 ? /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 300 84", width: "100%", height: "84", style: { display: "block" }, children: [
                      /* @__PURE__ */ e.jsx("line", { x1: "0", y1: "74", x2: "300", y2: "74", stroke: "#25324d", strokeWidth: "1" }),
                      /* @__PURE__ */ e.jsx("path", { d: A, fill: "none", stroke: "#38bdf8", strokeWidth: "2.2" }),
                      y.map((k, v) => {
                        const B = Math.max(1, y.length - 1), X = v / B * 300, oe = 74 - k.expectedRetentionPct / 100 * 66, ne = k.dropRiskLevel === "high" ? "#ef4444" : k.dropRiskLevel === "medium" ? "#f59e0b" : "#10b981";
                        return /* @__PURE__ */ e.jsx("circle", { cx: X, cy: oe, r: "3", fill: ne }, k.second);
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
                    T && T.values.length > 0 ? /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: `repeat(${T.gridWidth}, 1fr)`,
                          gap: 1,
                          background: "#070b14",
                          padding: 3,
                          borderRadius: 6
                        },
                        children: T.values.flatMap(
                          (k, v) => k.map((B, X) => /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              style: { height: 8, background: es(B), borderRadius: 1 }
                            },
                            `${v}-${X}`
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
                  P.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { fontSize: 11.5, color: "#6ee7b7" }, children: a === "zh-CN" ? "0 处安全区阻塞碰撞。" : "0 safe-zone collisions detected." }) : /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: P.map((k, v) => /* @__PURE__ */ e.jsxs(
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
                    `${k.clipId}-${k.zoneId}-${v}`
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
function Bt(s, a) {
  const t = a && Object.hasOwn(At, a) ? At[a] : void 0;
  return s === void 0 || s > 100 || !t ? "报价未知" : `$${s}/${t}`;
}
const ts = [void 0, "video", "image", "audio", "3d"], nt = { limit: 5, includePricing: !0 }, as = Object.entries(sa).map(([s, a]) => `$${a.toFixed(2)}/s ${s}`).join(" · ");
function Ut({ endpointId: s }) {
  const a = gt(s);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: as }),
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
function ss(s, a) {
  const t = a.endpointId;
  if (s.enabledModelIds.includes(t))
    return {
      enabledModelIds: s.enabledModelIds.filter((d) => d !== t),
      customFalEndpoints: s.customFalEndpoints.filter((d) => d.modelId !== t)
    };
  const l = Ft.some((d) => d.modelId === t) || s.customFalEndpoints.some((d) => d.modelId === t), h = {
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
    customFalEndpoints: l ? s.customFalEndpoints : [...s.customFalEndpoints, h]
  };
}
function ns({ search: s, modelPool: a, updateModelPool: t }) {
  const [l, h] = n.useState(""), [d, o] = n.useState(nt), [j, E] = n.useState(() => ({
    result: lt(nt),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: f } = j, [_, z] = n.useState(!1);
  return n.useEffect(() => {
    let u = !0;
    const F = s ?? lt;
    return z(!0), Promise.resolve().then(() => F(d)).catch(() => lt(d)).then((S) => {
      u && (E((O) => {
        const U = !!d.cursor && O.result.source === S.source, y = new Set(U ? O.visitedCursors : []);
        d.cursor && y.add(d.cursor);
        const A = new Map(U ? O.result.models.map((w) => [w.endpointId, w]) : []);
        for (const w of S.models.slice(0, d.limit ?? 10)) A.set(w.endpointId, w);
        const C = S.hasMore && S.nextCursor && !y.has(S.nextCursor) ? S.nextCursor : null;
        return {
          result: { ...S, models: [...A.values()], nextCursor: C, hasMore: C !== null },
          visitedCursors: y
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
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: ts.map((u) => /* @__PURE__ */ e.jsx(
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
          onChange: (u) => h(u.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: _ ? "正在搜索…" : f.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      f.models.map((u) => {
        const F = a.enabledModelIds.includes(u.endpointId);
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
              onClick: () => t(ss(a, u)),
              children: F ? "移出" : "加入并启用"
            }
          )
        ] }) }, u.endpointId);
      }),
      !_ && f.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    f.hasMore && f.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: _,
        onClick: () => o({ ...d, cursor: f.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function is(s) {
  return s.ready ? "已就绪" : s.skillInstalled ? "仅 Skill 已装" : s.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function os({ probe: s, copyText: a }) {
  const [t, l] = n.useState(0), [h, d] = n.useState(), [o, j] = n.useState();
  n.useEffect(() => {
    if (!s) return;
    let f = !0;
    return d(void 0), Promise.resolve().then(() => s()).then(
      (_) => {
        f && d(_.engines);
      },
      () => {
        f && d(null);
      }
    ), () => {
      f = !1;
    };
  }, [s, t]), n.useEffect(() => {
    if (!o) return;
    const f = setTimeout(() => j(void 0), 2e3);
    return () => clearTimeout(f);
  }, [o]);
  const E = async (f) => {
    let _ = !1;
    try {
      a ? _ = await a(f) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(f), _ = !0);
    } catch {
    }
    j({ copied: _ });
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
          disabled: h === void 0,
          onClick: () => l((f) => f + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !s && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    s && h === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    oa.map((f) => {
      const _ = s ? h?.find(({ engineId: z }) => z === f.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: f.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: f.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          s && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${_?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: _ ? is(_) : h === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void E(f.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, f.engineId);
    }),
    !h?.some(({ ready: f }) => f) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ra }),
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
}, ht = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", rs = 6e4, $t = /* @__PURE__ */ new Set([
  "fal",
  "runway",
  "flux",
  "kling"
]);
function ls(s, a) {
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
function ds(s) {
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
function Ks({
  open: s,
  locale: a,
  modelPoolConfig: t = la,
  budgetGuard: l = Ot,
  costLedger: h = [],
  cycleSpentUsd: d,
  currentRunSpentUsd: o = 0,
  initialVaultRecords: j,
  initialEncryptionAvailable: E = !1,
  onClose: f,
  onUpdateModelPool: _,
  onUpdateBudgetGuard: z,
  onListVaultSecrets: u,
  onSearchFalModels: F,
  onProbeExternalCodeVideoEngines: S,
  onCopyText: O,
  onUpsertVaultSecret: U,
  onDeleteVaultSecret: y,
  onVerifyVaultSecret: A,
  onFetchVaultProviderBalance: C,
  onVaultRecordsChange: w,
  onOpenOrcaDiagnostics: Z
}) {
  const [R, I] = n.useState("fal"), [P, T] = n.useState(j ?? []), [V, k] = n.useState(
    E
  ), [v, B] = n.useState(""), [X, oe] = n.useState(!1), [ne, G] = n.useState({}), [ee, g] = n.useState(!1), [D, K] = n.useState(null), H = n.useRef(/* @__PURE__ */ new Set()), ae = n.useRef(P);
  ae.current = P;
  const Y = n.useRef({}), he = n.useRef(
    /* @__PURE__ */ new Set()
  ), be = n.useRef(!0), ie = n.useRef(w);
  ie.current = w;
  const $ = !!(u && U), J = $ && V;
  n.useEffect(() => (be.current = !0, () => {
    be.current = !1, he.current.clear();
  }), []);
  const ge = (p) => {
    const W = (Y.current[p] ?? 0) + 1;
    return Y.current[p] = W, W;
  }, xe = (p, W) => {
    G((te) => {
      if (!!te[p] === W) return te;
      if (!W) {
        const re = { ...te };
        return delete re[p], re;
      }
      return { ...te, [p]: !0 };
    });
  }, [pe, Ce] = n.useState(!1), [N, Q] = n.useState(""), [de, fe] = n.useState(""), [le, Ne] = n.useState(
    "video"
  ), [Ie, _e] = n.useState("0.28"), [me, se] = n.useState(
    null
  ), [ce, ve] = n.useState(
    l.runCostCapUsd.toFixed(2)
  ), [ze, c] = n.useState(
    l.projectCostCapUsd.toFixed(2)
  ), [b, m] = n.useState(
    l.cycleCostCapUsd.toFixed(2)
  ), [q, ye] = n.useState(
    l.cyclePeriod
  ), [Re, $e] = n.useState(null), [Se, De] = n.useState(
    t.allowAllProviderModels === !1
  ), je = t.allowAllProviderModels !== !1;
  n.useEffect(() => {
    De(!je);
  }, [je]), n.useEffect(() => {
    ve(l.runCostCapUsd.toFixed(2)), c(l.projectCostCapUsd.toFixed(2)), m(l.cycleCostCapUsd.toFixed(2)), ye(l.cyclePeriod);
  }, [
    l.runCostCapUsd,
    l.projectCostCapUsd,
    l.cycleCostCapUsd,
    l.cyclePeriod
  ]), n.useEffect(() => {
    if (!s) {
      g(!1), H.current.clear(), he.current.clear();
      for (const W of Rt)
        ge(W.id);
      G({});
      return;
    }
    if (!u) {
      g(!0);
      return;
    }
    let p = !0;
    return g(!1), u().then((W) => {
      p && (k(W.encryptionAvailable), T(W.records), ie.current?.(W.records));
    }).catch(() => {
    }).finally(() => {
      p && g(!0);
    }), () => {
      p = !1;
    };
  }, [s, u]);
  const we = (p, W) => {
    T((te) => {
      const re = te.find((x) => x.providerId === p), ke = W(re), r = ke ? [...te.filter((x) => x.providerId !== p), ke] : te.filter((x) => x.providerId !== p);
      return queueMicrotask(() => {
        ie.current?.(r);
      }), r;
    });
  }, Ve = P.find(
    (p) => p.providerId === R
  ), He = Ve?.verifyStatus ?? "", Ke = Ve?.lastVerifiedAtIso ?? "";
  n.useEffect(() => {
    if (!s || !ee || !C || !$t.has(R) || he.current.has(R)) return;
    const p = ae.current.find(
      (x) => x.providerId === R
    );
    if (!p || p.verifyStatus !== "ok") return;
    const W = p.lastBalance?.checkedAtIso ? Date.parse(p.lastBalance.checkedAtIso) : Number.NaN;
    if (!!p.lastBalance && Number.isFinite(W) && Date.now() - W <= rs) return;
    const re = `${R}:${p.lastVerifiedAtIso ?? ""}`;
    if (H.current.has(re)) return;
    H.current.add(re);
    const ke = R, r = ge(ke);
    xe(ke, !0), Promise.resolve().then(() => C(ke)).then((x) => {
      if (!be.current || Y.current[ke] !== r)
        return;
      const L = x.lastBalance ?? x.balance;
      we(ke, (ue) => x.record ? x.record : ue ? { ...ue, lastBalance: L } : null);
    }).catch(() => {
    }).finally(() => {
      be.current && Y.current[ke] === r && xe(ke, !1);
    });
  }, [
    s,
    ee,
    R,
    He,
    Ke,
    C
  ]);
  const Oe = n.useMemo(
    () => da(
      t.customFalEndpoints,
      Ft
    ),
    [t.customFalEndpoints]
  ), Ge = n.useMemo(
    () => ca(h),
    [h]
  ), We = Math.max(d ?? 0, Ge), Pe = n.useMemo(
    () => ua({
      budgetGuard: l,
      runSpentUsd: o,
      projectSpentUsd: Ge,
      cycleSpentUsd: We
    }),
    [l, o, Ge, We]
  );
  if (!s) return null;
  const Ae = P.find((p) => p.providerId === R) ?? null, qe = async () => {
    if (!u) return;
    const p = await u();
    k(p.encryptionAvailable), T(p.records), ie.current?.(p.records);
  }, Xe = async (p = R) => {
    if (!C || he.current.has(p)) return;
    he.current.add(p);
    const W = ae.current.find(
      (re) => re.providerId === p
    );
    W && H.current.add(
      `${p}:${W.lastVerifiedAtIso ?? ""}`
    );
    const te = ge(p);
    xe(p, !0);
    try {
      const re = await C(p);
      if (!be.current || Y.current[p] !== te)
        return;
      const ke = re.lastBalance ?? re.balance;
      we(p, (r) => re.record ? re.record : r ? { ...r, lastBalance: ke } : null);
    } catch {
    } finally {
      he.current.delete(p), be.current && Y.current[p] === te && xe(p, !1);
    }
  }, Qe = async () => {
    if (!J || !U) return;
    const p = v.trim();
    if (!p) {
      K("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    oe(!0), K(null);
    try {
      const W = await U({
        providerId: R,
        rawApiKey: p
      });
      B(""), K(W.messageZh), W.ok && W.record ? we(W.record.providerId, () => W.record) : await qe();
    } finally {
      oe(!1);
    }
  }, Je = async () => {
    if (!A) {
      K("当前预览环境未连接连通性测试通道。");
      return;
    }
    oe(!0), K(null);
    try {
      const p = await A(R);
      K(p.messageZh);
      const W = p.record?.lastBalance ?? p.lastBalance;
      if (p.record) {
        const te = W ? { ...p.record, lastBalance: W } : p.record;
        we(te.providerId, () => te);
      } else
        await qe();
      p.ok && !W && C && $t.has(R) && await Xe(R);
    } finally {
      oe(!1);
    }
  }, et = async () => {
    if (y) {
      oe(!0), K(null);
      try {
        await y(R), we(R, () => null), B(""), K(`已清除 ${R} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        oe(!1);
      }
    }
  }, Fe = (p) => {
    const te = t.enabledModelIds.includes(p) ? t.enabledModelIds.filter((re) => re !== p) : [...t.enabledModelIds, p];
    _({ enabledModelIds: te });
  }, Me = () => {
    se(null);
    const p = N.trim().toLowerCase();
    if (!ma(p)) {
      se(
        `端点 ID 格式需为 ${ht}。`
      );
      return;
    }
    const W = Number(Ie);
    if (!Number.isFinite(W) || W < 0 || W > 100) {
      se("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const te = pa.parse({
      modelId: p,
      displayName: de.trim() || `自定义 · ${p}`,
      modality: le,
      isCustomEndpoint: !0,
      supportsImageToVideo: le === "video",
      estimatedUnitCostUsd: W,
      typicalLatencySec: le === "video" ? 30 : 6,
      strengthTags: le === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), re = [
      ...t.customFalEndpoints.filter(
        (r) => r.modelId !== te.modelId
      ),
      te
    ], ke = t.enabledModelIds.includes(te.modelId) ? t.enabledModelIds : [...t.enabledModelIds, te.modelId];
    _({
      customFalEndpoints: re,
      enabledModelIds: ke
    }), Q(""), fe(""), Ce(!1);
  }, Ee = (p) => {
    _(p === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : p === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ue = () => {
    const p = Number(ce), W = Number(ze), te = Number(b), re = ha.safeParse({
      ...l,
      runCostCapUsd: p,
      projectCostCapUsd: W,
      cycleCostCapUsd: te,
      cyclePeriod: q,
      autoFallbackToAskOnCap: !0
    });
    if (!re.success) {
      $e({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    z(re.data), $e({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${re.data.runCostCapUsd.toFixed(2)} / 工程 $${re.data.projectCostCapUsd.toFixed(2)} / ${pt[re.data.cyclePeriod]} $${re.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ze = t.defaultDispatchMode === "single" ? "single" : t.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Le = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Pe.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Pe.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${pt[Pe.cyclePeriod]}）`,
      usage: Pe.cycle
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
                      className: `ovs-vault-hw-badge ${J ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: $ ? V ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                $ && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Rt.map((p) => {
                    const W = P.find((te) => te.providerId === p.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": R === p.id,
                        "data-testid": `vault-provider-tab-${p.id}`,
                        className: `ovs-provider-tab ${R === p.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          I(p.id), B(""), K(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: p.labelZh }),
                          W && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      p.id
                    );
                  }) }),
                  (() => {
                    const p = ls(
                      R,
                      Ae
                    ), W = !!ne[R], te = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${p.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: p.hintZh,
                          children: W ? "查询余额中…" : p.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !C || X || W,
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
                                const re = ds(
                                  Ae.verifyStatus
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
                          R,
                          " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                        ] }),
                        te
                      ] }),
                      Ae?.lastBalance?.status === "permission_required" && p.hintZh && /* @__PURE__ */ e.jsx(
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
                        placeholder: R === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${R} API Key（硬件加密，永不写入工程文件）`,
                        value: v,
                        disabled: !J || X,
                        onChange: (p) => B(p.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !J || X,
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
                        disabled: !A || X,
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
                        disabled: !y || X || !Ae,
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
                          "aria-pressed": je,
                          className: `ovs-mode-pill ${je ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => _({ allowAllProviderModels: !0 }),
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
                          onClick: () => _({ allowAllProviderModels: !1 }),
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
                        onChange: (p) => _({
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
                          className: `ovs-mode-pill ${Ze === p.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ee(p.id),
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
                    open: Se,
                    onToggle: (p) => De(p.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        Oe.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Oe.map((p) => {
                        const W = gt(p.modelId), te = t.enabledModelIds.includes(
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
                                  onChange: () => Fe(p.modelId)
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
                                  !W && /* @__PURE__ */ e.jsxs("span", { children: [
                                    Bt(
                                      p.unitPriceUsd ?? p.estimatedUnitCostUsd ?? void 0,
                                      p.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    p.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Ut, { endpointId: p.modelId })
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
                        Ce((p) => !p), se(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: je ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
                ] }),
                pe && /* @__PURE__ */ e.jsxs(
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
                          value: N,
                          onChange: (p) => Q(p.target.value)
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
                          onChange: (p) => fe(p.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: le,
                          onChange: (p) => Ne(p.target.value),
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
                          onChange: (p) => _e(p.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Me,
                          children: "确认添加"
                        }
                      ),
                      me && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: me })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            ns,
            {
              search: F,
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
                      children: ["daily", "weekly", "monthly"].map((p) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${p}`,
                          className: `ovs-mode-pill ${q === p ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => ye(p),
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
                        value: ce,
                        onChange: (p) => ve(p.target.value)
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
                        value: ze,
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
                        value: b,
                        onChange: (p) => m(p.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Ue,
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Le.map(({ key: p, labelZh: W, usage: te }) => {
                  const re = Math.min(100, Math.round(te.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${p}`,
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
                    p
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(os, { probe: S, copyText: O }),
          Z && /* @__PURE__ */ e.jsxs(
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
                    onClick: Z,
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
  probeDurationMs: h,
  refreshing: d = !1,
  statusMessage: o = null,
  statusTone: j = "info",
  handoffPromptText: E = null,
  autoExpandPrompt: f = !1,
  hostOffline: _ = !1,
  mcpInstallFailedBotIds: z,
  onClose: u,
  onRefresh: F,
  onAuthorizeBot: S,
  onEnsureBotVideoStudioMcp: O,
  onSetDefaultLead: U,
  onProposeNewBot: y,
  onCopyPrompt: A,
  onOpenRoleSoulEditor: C
}) {
  const [w, Z] = n.useState(!1), [R, I] = n.useState(!1), [P, T] = n.useState(f), [V, k] = n.useState(f);
  f && !V ? (k(!0), T(!0)) : !f && V && k(!1);
  const [v, B] = n.useState("idle"), [X, oe] = n.useState("VideoDirectorBot"), [ne, G] = n.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  ), ee = n.useRef(/* @__PURE__ */ new Set()), [g, D] = n.useState(
    () => /* @__PURE__ */ new Set()
  ), [K, H] = n.useState(null);
  n.useEffect(() => {
    H(null);
  }, [o, s]);
  const ae = z instanceof Set ? z : new Set(z ?? []), Y = (N) => {
    if (ee.current.has(N.botId))
      return;
    const Q = N.isRemoteHost && N.server?.serverTargetKind === "server" && N.server.on ? N.server.on : "local";
    if (!O) {
      S(N.botId, "bind", !0);
      return;
    }
    H(null), ee.current.add(N.botId), D(new Set(ee.current)), Promise.resolve(O(N.botId, Q)).catch((de) => {
      H(
        de instanceof Error && de.message ? de.message : "重装 MCP 失败"
      );
    }).finally(() => {
      ee.current.delete(N.botId), D(new Set(ee.current));
    });
  };
  if (n.useEffect(() => {
    B("idle");
  }, [E]), !s) return null;
  const he = Array.isArray(t) ? t : [], be = he.filter((N) => N.origin === "orca_real_bot"), ie = be.filter(
    (N) => N.linkState === "linked_ready" || N.linkState === "needs_mcp_setup"
  ), $ = be.filter(
    (N) => N.linkState === "capable_unbound"
  ), J = be.filter(
    (N) => N.linkState === "unrelated_hidden"
  ), ge = he.filter(
    (N) => N.origin === "builtin_local_perspective"
  ), xe = (N) => {
    N.preventDefault();
    const Q = X.trim(), de = ne.trim();
    !Q || !de || (B("idle"), y(Q, de));
  }, pe = async () => {
    if (!E || !A) return;
    let N = !1;
    try {
      N = !!await A(E);
    } catch {
      N = !1;
    }
    N ? B("copied") : (B("failed"), T(!0));
  }, Ce = (N) => {
    const Q = N.hostLabel ?? (N.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${N.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${N.botId}`,
        children: Q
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
                disabled: d,
                onClick: F,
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
        (K ?? o) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${K ? "error" : j}`,
            role: (K ? "error" : j) === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": K ? "error" : j,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: K ?? o }),
              E && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": P,
                    onClick: () => T((N) => !N),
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
                  A && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: v === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": v,
                      onClick: () => {
                        pe();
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
                ie.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: ge.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ie.map((N) => {
                  const Q = N.botId === l, de = ae.has(N.botId), fe = _ || N.linkState === "needs_mcp_setup" || de, le = g.has(N.botId), Ne = N.linkState === "linked_ready" && !N.paused && !fe;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${N.botId}`,
                      "data-link-state": N.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ne ? "dot-ok" : N.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: N.displayName }),
                              Ce(N),
                              Q && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              N.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              !fe && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-signal-tag",
                                  "data-testid": `manage-bot-mcp-ready-${N.botId}`,
                                  children: "视频工具 MCP 已自动就绪"
                                }
                              ),
                              fe && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-state-badge ovs-state-error",
                                  "data-testid": `manage-bot-mcp-failed-${N.botId}`,
                                  children: _ ? "主机离线 · MCP 待重装" : "MCP 安装未就绪"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: N.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          N.linkState === "linked_ready" && !Q && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${N.botId}`,
                              onClick: () => U(N.botId),
                              children: "设为默认"
                            }
                          ),
                          fe && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-reinstall-mcp-${N.botId}`,
                              disabled: le,
                              onClick: () => Y(N),
                              children: le ? "重装中…" : "重装 MCP"
                            }
                          ),
                          C && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${N.botId}`,
                              onClick: () => C(N.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${N.botId}`,
                              onClick: () => S(N.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    N.botId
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
                $.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: $.map((N) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${N.botId}`,
                    "data-link-state": N.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: N.displayName }),
                            Ce(N),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: N.signals.hasVideoStudioMcp ? "视频工具已就绪" : N.signals.installedOvsSkills.length > 0 ? `含 ${N.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: N.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${N.botId}`,
                          onClick: () => S(
                            N.botId,
                            "bind",
                            !0
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  N.botId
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
                    onClick: () => Z((N) => !N),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        J.length,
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
                    children: J.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : J.map((N) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${N.botId}`,
                        "data-link-state": N.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: N.displayName }),
                                Ce(N),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: N.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${N.botId}`,
                              onClick: () => S(N.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      N.botId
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
            onSubmit: xe,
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
                    onChange: (N) => oe(N.target.value)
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
                    onChange: (N) => G(N.target.value)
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
const cs = Object.freeze([]), Tt = Object.freeze({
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
function us(s) {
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
function Be(s, a, t) {
  if (a.length === 0) return "";
  if (t && a.includes(t))
    return t;
  const l = new Set(a), h = s.filter((d) => l.has(d.botId));
  return h.find((d) => d.hasVideoStudioMcp)?.botId ?? h[0]?.botId ?? a[0] ?? "";
}
function it(s) {
  return s.filter((a) => !a.isRemoteHost && us(a)).map((a) => a.botId);
}
function Ws({
  open: s,
  initialTab: a = "import-group",
  locale: t,
  provisioningMode: l,
  existingGroups: h,
  discoveredBots: d = cs,
  loadingGroups: o = !1,
  busy: j = !1,
  provisioningResult: E = null,
  statusMessage: f = null,
  statusTone: _ = "info",
  errorMessage: z = null,
  autoExpandPrompt: u = !1,
  onClose: F,
  onRefreshGroups: S,
  onImportGroup: O,
  onProvisionTemplate: U,
  onRefreshTemplateStatus: y,
  onCopyGuidedSetup: A
}) {
  const C = n.useMemo(
    () => h.filter((r) => r.groupKind !== "custom_bots"),
    [h]
  ), w = n.useMemo(() => {
    const r = /* @__PURE__ */ new Map();
    for (const x of d)
      x.origin === "orca_real_bot" && !r.has(x.botId) && r.set(x.botId, ms(x));
    for (const x of h)
      for (const L of x.members)
        r.has(L.botId) || r.set(L.botId, L);
    return Array.from(r.values());
  }, [d, h]), Z = C.length > 0, R = C.find((r) => r.isVideoStudioCapable !== !1) ?? C[0] ?? null, [I, P] = n.useState(a), [T, V] = n.useState(
    () => Z ? "orca-group" : "custom-bots"
  ), [k, v] = n.useState(!1), [B, X] = n.useState("all"), [oe, ne] = n.useState(
    () => R?.groupId ?? ""
  ), [G, ee] = n.useState(
    () => Z && R ? R.members.map((r) => r.botId) : it(w)
  ), [g, D] = n.useState(() => {
    const r = Z && R ? R.members.map((L) => L.botId) : it(w), x = Z && R ? R.members : w;
    return Be(x, r, "");
  }), [K, H] = n.useState(!1), [ae, Y] = n.useState(""), [he, be] = n.useState("ai-ad-4bot-crew"), ie = n.useMemo(
    () => tt.find(
      (r) => r.templateId === he
    ) ?? tt[0],
    [he]
  ), [$, J] = n.useState(
    ie.defaultGroupName
  ), [ge, xe] = n.useState(""), [pe, Ce] = n.useState(
    () => ie.members.map((r) => r.roleKey)
  ), [N, Q] = n.useState(
    () => Object.fromEntries(
      ie.members.map((r) => [r.roleKey, r.defaultName])
    )
  ), [de, fe] = n.useState(
    () => ie.members.find((r) => r.isDefaultLead)?.roleKey ?? ie.members[0].roleKey
  ), [le, Ne] = n.useState(!1), [Ie, _e] = n.useState(u), [me, se] = n.useState(u);
  u && !me ? (se(!0), _e(!0)) : !u && me && se(!1);
  const [ce, ve] = n.useState(
    "idle"
  );
  n.useEffect(() => {
    s && (P(a), v(!1));
  }, [s, a]);
  const ze = n.useMemo(() => {
    const r = C.map((L) => `${L.groupId}:${L.members.map((ue) => ue.botId).join(",")}`).join("|"), x = w.map((L) => L.botId).join(",");
    return `${r}::${x}`;
  }, [C, w]);
  n.useEffect(() => {
    if (!k) {
      const r = C.length > 0 ? "orca-group" : "custom-bots";
      if (V(r), r === "orca-group") {
        const x = C.find((L) => L.groupId === oe) ?? C.find((L) => L.isVideoStudioCapable !== !1) ?? C[0];
        if (x) {
          ne(x.groupId);
          const L = x.members.map((ue) => ue.botId);
          ee(L), D(
            (ue) => Be(x.members, L, ue)
          );
        }
      } else {
        const x = it(w);
        ee(x), D(
          (L) => Be(w, x, L)
        );
      }
    }
  }, [ze, k]);
  const c = (r) => {
    const x = tt.find(
      (L) => L.templateId === r
    );
    x && (be(x.templateId), J(x.defaultGroupName), Ce(x.members.map((L) => L.roleKey)), Q(
      Object.fromEntries(x.members.map((L) => [L.roleKey, L.defaultName]))
    ), fe(
      x.members.find((L) => L.isDefaultLead)?.roleKey ?? x.members[0].roleKey
    ), ve("idle"));
  }, b = (r) => {
    Ce((x) => {
      if (x.includes(r)) {
        if (x.length <= 1) return x;
        const L = x.filter((ue) => ue !== r);
        return de === r && L[0] && fe(L[0]), L;
      }
      return [...x, r];
    });
  };
  if (!s) return null;
  const m = C.filter(
    (r) => r.isVideoStudioCapable !== !1
  ), q = C.filter(
    (r) => r.isVideoStudioCapable === !1
  ), ye = ae.trim().toLowerCase(), Re = ye ? q.map((r) => ({
    ...r,
    members: r.members.filter(
      (x) => x.displayName.toLowerCase().includes(ye) || x.specialtySummary.toLowerCase().includes(ye)
    )
  })).filter(
    (r) => r.name.toLowerCase().includes(ye) || r.members.length > 0
  ) : q, $e = m.length > 0 ? K ? [...m, ...Re] : m : K ? Re : [], Se = $e.find((r) => r.groupId === oe) ?? $e[0] ?? null, De = (r) => {
    if (v(!0), V(r), r === "custom-bots") {
      const x = it(w);
      ee(x), D(Be(w, x, ""));
    } else if (Se) {
      const x = Se.members.map((L) => L.botId);
      ee(x), D(Be(Se.members, x, ""));
    }
  }, je = (r) => {
    ne(r.groupId);
    const x = r.members.map((L) => L.botId);
    ee(x), D(Be(r.members, x, ""));
  }, we = T === "orca-group" ? Se?.members ?? [] : w, Ve = T === "custom-bots" && B === "local" ? w.filter((r) => !r.isRemoteHost) : we, He = new Set(G), Ke = we.filter(
    (r) => He.has(r.botId)
  ), Oe = Ke.length, Ge = we.length, We = we.some((r) => !r.isRemoteHost), Pe = we.some((r) => r.isRemoteHost === !0), Ae = We && Pe, qe = (r) => {
    ee((x) => {
      const L = x.includes(r), ue = L ? x.filter((i) => i !== r) : [...x, r];
      return L && g === r ? D(Be(we, ue, "")) : !L && !g && D(r), ue;
    });
  }, Xe = (r) => {
    ee((x) => x.includes(r) ? x : [...x, r]), D(r);
  }, Qe = () => {
    const r = Ve.map((x) => x.botId);
    ee((x) => {
      const L = Array.from(/* @__PURE__ */ new Set([...x, ...r]));
      return D(
        (ue) => Be(we, L, ue)
      ), L;
    });
  }, Je = () => {
    ee([]), D("");
  }, et = () => {
    const r = we.filter((x) => !x.isRemoteHost).map((x) => x.botId);
    ee(r), D(
      (x) => Be(we, r, x)
    );
  }, Fe = () => {
    if (Oe === 0) return;
    const r = Ke.map((L) => L.botId), x = g && r.includes(g) ? g : r[0] ?? null;
    if (T === "orca-group" && Se) {
      O({
        groupId: Se.groupId,
        groupName: Se.name,
        memberBotIds: r,
        defaultResponderBotId: x
      });
      return;
    }
    O({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: r,
      defaultResponderBotId: x
    });
  }, Me = () => {
    const r = {};
    for (const L of pe) {
      const ue = (N[L] ?? "").trim();
      ue && (r[L] = ue);
    }
    const x = ge.trim();
    ve("idle"), U({
      templateId: ie.templateId,
      groupName: $.trim() || ie.defaultGroupName,
      selectedRoleKeys: [...pe],
      memberNameOverrides: r,
      defaultLeadRoleKey: de,
      ...x ? { worktreeSelector: x } : {}
    });
  }, Ee = () => {
    const r = ie.members.filter((x) => pe.includes(x.roleKey)).map((x) => ({
      roleKey: x.roleKey,
      requestedName: (N[x.roleKey] ?? x.defaultName).trim(),
      isDefaultLead: x.roleKey === de
    }));
    y({
      templateId: ie.templateId,
      groupName: $.trim() || ie.defaultGroupName,
      memberRequests: r
    });
  }, Ue = E?.botPromptText ?? E?.guidedGroupSetupPayload?.starterPromptZh ?? null, Ze = async () => {
    if (!Ue || !A) return;
    let r = !1;
    try {
      r = !!await A(Ue);
    } catch {
      r = !1;
    }
    r ? ve("copied") : (ve("failed"), _e(!0));
  }, Le = E?.memberStatuses ?? [], p = Le.filter(
    (r) => r.state === "ready_linked" || r.state === "created_missing_mcp"
  ).length, W = Le.length, te = C.length === 0 && w.length === 0, re = j ? "正在接入本工程…" : T === "orca-group" && Se ? `导入「${Se.name}」（${Oe} 位成员）` : `接入已选 ${Oe} 位 Bot`, ke = (r) => /* @__PURE__ */ e.jsxs(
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
            Ae && /* @__PURE__ */ e.jsx(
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
            Oe,
            " / ",
            Ge,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ve.map((x) => {
          const L = He.has(x.botId), ue = L && x.botId === g, i = x.hostLabel ?? (x.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${L ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${x.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${x.botId}`,
                      "aria-label": `选择 ${x.displayName}`,
                      checked: L,
                      onChange: () => qe(x.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${x.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${x.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${x.botId}`,
                          children: i
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${x.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: x.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: x.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ue ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${x.botId}`,
                    "aria-pressed": ue,
                    onClick: () => Xe(x.botId),
                    children: ue ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            x.botId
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
              "aria-selected": I === "import-group",
              className: `ovs-wizard-tab-btn ${I === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": I === "create-template",
              className: `ovs-wizard-tab-btn ${I === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => P("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        f && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${_}`,
            role: _ === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": _,
            children: f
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
                          className: `ovs-import-mode-btn ${T === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": T === "orca-group",
                          onClick: () => De("orca-group"),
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
                          onClick: () => De("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  T === "orca-group" && q.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    K && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: ae,
                        onChange: (r) => Y(r.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": K,
                        onClick: () => H((r) => !r),
                        children: K ? "收起其他项目群组" : `展开其他项目群组 (${q.length})`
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
                            className: `ovs-import-mode-btn ${B === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": B === "local",
                            onClick: () => X("local"),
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
                      disabled: o,
                      onClick: S,
                      children: o ? "刷新中…" : "刷新发现"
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
              ) : T === "orca-group" ? $e.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                    children: $e.map((r) => {
                      const x = Se?.groupId === r.groupId, L = r.hostLabel ?? (r.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${x ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${r.groupId}`,
                          "aria-pressed": x,
                          onClick: () => je(r),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: r.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${r.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${r.groupId}`,
                                    children: L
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
                Se && ke(`成员勾选：${Se.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: j || !Se || Oe === 0,
                    onClick: Fe,
                    children: re
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                ke("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: j || Oe === 0,
                    onClick: Fe,
                    children: re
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
                    const x = r.templateId === ie.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${x ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${r.templateId}`,
                        "aria-pressed": x,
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
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: r.members.map((L) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: L.isDefaultLead ? `★ ${L.defaultName}` : L.defaultName }, L.roleKey)) })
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
                  "aria-expanded": le,
                  onClick: () => Ne((r) => !r),
                  children: le ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              le && /* @__PURE__ */ e.jsxs(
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
                            onChange: (r) => J(r.target.value),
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
                            onChange: (r) => xe(r.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ie.members.map((r) => {
                      const x = pe.includes(r.roleKey), L = r.roleKey === de;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${x ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${r.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${r.roleKey}`,
                                checked: x,
                                onChange: () => b(r.roleKey)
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
                                    disabled: !x,
                                    value: N[r.roleKey] ?? r.defaultName,
                                    onChange: (ue) => Q((i) => ({
                                      ...i,
                                      [r.roleKey]: ue.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !x,
                                    className: `ovs-crown-btn ${L ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${r.roleKey}`,
                                    onClick: () => fe(r.roleKey),
                                    children: L ? "★ 默认" : "☆"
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
                    disabled: j || pe.length === 0,
                    onClick: Me,
                    children: j ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: j,
                    onClick: Ee,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              Le.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            W
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Le.map((r) => {
                      const x = Tt[r.state] ?? Tt.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${r.roleKey}`,
                          "data-approval-state": r.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: r.isDefaultLead ? `★ ${r.displayName}` : r.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${x.cls}`, children: x.label })
                          ]
                        },
                        r.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Ue && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": Ie,
                    onClick: () => _e((r) => !r),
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
                          children: Ue
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: ce === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": ce,
                          onClick: () => {
                            Ze();
                          },
                          children: ce === "copied" ? "已重新复制 ✓" : ce === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function qs({
  open: s,
  locale: a,
  initialTab: t = "soul",
  bots: l,
  activeBotId: h = null,
  environmentId: d = "local",
  initialSoulState: o = null,
  onClose: j,
  onReadLocalBotSoul: E,
  onSaveLocalBotSoul: f,
  onMutateBotTools: _,
  onCreateClientHostedTeam: z
}) {
  const [u, F] = n.useState(t), [S, O] = n.useState(
    h ?? l[0]?.botId ?? ""
  ), [U, y] = n.useState(
    o
  ), [A, C] = n.useState(
    o?.editableBody ?? ""
  ), [w, Z] = n.useState(
    o?.installedSkills ?? []
  ), [R, I] = n.useState(
    o?.hasVideoStudioMcp ?? !1
  ), [P, T] = n.useState(!1), [V, k] = n.useState(null), [v, B] = n.useState(null), [X, oe] = n.useState("OVS 创作团队"), [ne, G] = n.useState("ovs-creative-team"), [ee, g] = n.useState("video-director"), [D, K] = n.useState("分镜导演"), [H, ae] = n.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (n.useEffect(() => {
    F(t);
  }, [t]), n.useEffect(() => {
    h && O(h);
  }, [h]), n.useEffect(() => {
    if (!(!s || u !== "soul" || !S || !E)) {
      if (o && o.botId === S) {
        y(o), C(o.editableBody), Z(o.installedSkills), I(o.hasVideoStudioMcp);
        return;
      }
      T(!0), B(null), E({ botId: S, environmentId: d }).then(($) => {
        y($), C($.editableBody), Z($.installedSkills), I($.hasVideoStudioMcp), !$.ok && $.error && B($.error);
      }).catch(($) => {
        B($ instanceof Error ? $.message : String($));
      }).finally(() => T(!1));
    }
  }, [s, u, S, d, E, o]), !s) return null;
  const Y = at(A), he = async ($) => {
    if ($.preventDefault(), B(null), k(null), Y) {
      B(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (st(A) || Nt(A)) {
      B(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!U || !f)) {
      T(!0);
      try {
        const J = await f({
          botId: U.botId,
          editableBody: A,
          expectedRedLinesSha256: U.redLinesSha256,
          enabledSkills: w
        });
        J.ok ? k(J.messageZh) : B(J.messageZh);
      } catch (J) {
        B(J instanceof Error ? J.message : String(J));
      } finally {
        T(!1);
      }
    }
  }, be = async () => {
    if (!(!S || !_)) {
      T(!0), B(null), k(null);
      try {
        const J = await _({
          environmentId: d,
          botId: S,
          action: R ? "rm" : "add",
          toolName: "video-studio"
        });
        J.ok ? (I(J.hasVideoStudioMcp), k(J.messageZh)) : B(J.messageZh);
      } catch ($) {
        B($ instanceof Error ? $.message : String($));
      } finally {
        T(!1);
      }
    }
  }, ie = async ($) => {
    if ($.preventDefault(), B(null), k(null), at(X) || at(D) || at(H)) {
      B("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (st(X) || st(D) || st(H) || Nt(H)) {
      B("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (z) {
      T(!0);
      try {
        const J = await z({
          teamId: ne.trim(),
          teamName: X.trim(),
          environmentId: d,
          roles: [
            {
              roleSlug: ee.trim(),
              displayName: D.trim(),
              purpose: H.trim(),
              skills: jt.map((ge) => ge.skillId)
            }
          ]
        });
        J.ok ? k(J.messageZh) : B(J.error ?? J.messageZh);
      } catch (J) {
        B(J instanceof Error ? J.message : String(J));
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
              onClick: j,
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
        V && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: V }),
        v && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: v }),
        u === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: ($) => void he($), children: [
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
                disabled: P || !_,
                onClick: () => void be(),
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
                value: A,
                onChange: ($) => C($.target.value)
              }
            )
          ] }),
          Y && /* @__PURE__ */ e.jsx(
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
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: jt.map(($) => {
              const J = w.includes($.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: J,
                    onChange: (ge) => {
                      Z(
                        (xe) => ge.target.checked ? [.../* @__PURE__ */ new Set([...xe, $.skillId])] : xe.filter((pe) => pe !== $.skillId)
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
              disabled: P || Y || !U?.ok,
              children: P ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: ($) => void ie($), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: X,
                onChange: ($) => oe($.target.value)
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
                onChange: ($) => G($.target.value)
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
                value: ee,
                onChange: ($) => g($.target.value)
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
                onChange: ($) => K($.target.value)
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
                value: H,
                onChange: ($) => ae($.target.value)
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
function ps(s) {
  return ba[s === "director-bot" || s === "visual-grade-bot" || s === "audio-beat-bot" || s === "edit-export-bot" ? s : "director-bot"];
}
function Ys({
  open: s,
  locale: a,
  pendingPatches: t,
  pendingNeedsMeCards: l,
  activeExecutionPlan: h,
  conflictSessions: d,
  autoApprovePolicy: o,
  conflictAuditLog: j,
  rolledBackAuditIds: E,
  activeComparePatchId: f,
  activeCompareCandidateId: _,
  pendingNeedsMeDecisionIds: z,
  onClose: u,
  onAcceptPatch: F,
  onRejectPatch: S,
  onToggleComparePatch: O,
  onSelectNeedsMeOption: U,
  onFreeformNeedsMeReply: y,
  onToggleSplitCompareCandidate: A,
  onToggleAutoApprovePolicy: C,
  onRollbackConflictAudit: w
}) {
  if (!s) return null;
  const Z = new Set(E), R = [...j].reverse().find((I) => !Z.has(I.auditId));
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
              const P = I.conflictId ? d.find((T) => T.conflictId === I.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Ca,
                {
                  locale: a,
                  card: I,
                  activePlan: h,
                  conflictSession: P,
                  autoApprovePolicy: o,
                  conflictAuditLog: j,
                  rolledBackAuditIds: E,
                  activeCompareCandidateId: _,
                  actionPending: !!z?.has(I.decisionId),
                  onSelectOption: U,
                  onFreeformReply: y,
                  onToggleSplitComparePatch: A,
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
          const P = ps(I.authorBotId), T = f === I.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${I.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: I.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${I.patchId}`,
                      onClick: () => F(I.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${T ? "aio-btn-active" : ""}`,
                      onClick: () => O(I.patchId),
                      children: T ? "退出对比" : "分屏对比"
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
const hs = /^ovs-media:\/\/local\/[a-f0-9]{48}$/;
function Dt(s) {
  return typeof s == "string" && hs.test(s);
}
const bs = [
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
function xs(s, a, t) {
  return a === "all" ? !0 : a === "video" ? s.mediaKind === "video" : a === "image" ? s.mediaKind === "image" : a === "audio" ? s.mediaKind === "audio" : a === "3d_motion" ? s.category === "3d_motion" || s.mediaKind === "3d" || s.mediaKind === "motion" || s.sourceTag === "blender" || s.sourceTag === "hyperframes" : a === "render" ? s.isRenderOutput || s.category === "render" : a === "reference" ? s.isReferenceAsset || s.category === "reference" || !!(t?.has(s.uri) || t?.has(s.filePath)) : !0;
}
function gs(s) {
  return s === void 0 || !Number.isFinite(s) ? "" : s < 1024 ? `${s} B` : s < 1024 * 1024 ? `${(s / 1024).toFixed(1)} KB` : `${(s / (1024 * 1024)).toFixed(1)} MB`;
}
function vs(s) {
  if (s === void 0 || !Number.isFinite(s) || s <= 0) return "";
  if (s < 60) return `${s.toFixed(1)}s`;
  const a = Math.floor(s / 60), t = Math.round(s % 60);
  return `${a}:${String(t).padStart(2, "0")}`;
}
const Xs = n.memo(function({
  open: a,
  locale: t,
  items: l,
  loading: h = !1,
  truncated: d = !1,
  errorMessage: o = null,
  assetReferenceUris: j,
  onToggleOpen: E,
  onClose: f,
  onRefresh: _,
  onImportMedia: z,
  onAddToTimeline: u,
  onSetAsReferenceAsset: F,
  onRevealInFinder: S
}) {
  if (typeof globalThis < "u") {
    const g = globalThis;
    g.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ = (g.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ ?? 0) + 1;
  }
  const [O, U] = n.useState(!1), [y, A] = n.useState("all"), [C, w] = n.useState(""), [Z, R] = n.useState("latest"), [I, P] = n.useState(
    null
  ), [T, V] = n.useState(null), k = n.useRef(null), v = n.useRef(null), B = n.useRef(null);
  n.useEffect(() => {
    if (!a) {
      P(null);
      return;
    }
    if (I) {
      const g = l.find((D) => D.id === I.id);
      g ? g !== I && P(g) : P(null);
    }
  }, [a, l, I]), n.useEffect(() => {
    if (!T) return;
    const g = setTimeout(() => V(null), 2600);
    return () => clearTimeout(g);
  }, [T]), n.useEffect(() => {
    if (!a || O || I || typeof document > "u")
      return;
    const g = (D) => {
      const K = D.target;
      K && (k.current?.contains(K) || v.current?.contains(K) || B.current?.contains(K) || f());
    };
    return document.addEventListener("pointerdown", g, !0), document.addEventListener("mousedown", g, !0), () => {
      document.removeEventListener("pointerdown", g, !0), document.removeEventListener("mousedown", g, !0);
    };
  }, [a, O, I, f]), n.useEffect(() => {
    if (!a || typeof window > "u") return;
    const g = (D) => {
      D.key === "Escape" && (D.preventDefault(), D.stopPropagation(), I ? P(null) : f());
    };
    return window.addEventListener("keydown", g, !0), () => window.removeEventListener("keydown", g, !0);
  }, [a, I, f]);
  const X = n.useMemo(() => {
    const g = C.trim().toLowerCase(), K = [...l.filter((H) => {
      if (!xs(H, y, j))
        return !1;
      if (!g) return !0;
      const ae = bt(H.sourceTag, t).toLowerCase();
      return [
        H.name,
        H.uri,
        H.filePath,
        ae,
        H.assetReferenceKind ?? "",
        ...H.usedInTimelineNames
      ].join(" ").toLowerCase().includes(g);
    })];
    return K.sort((H, ae) => {
      if (Z === "name")
        return H.name.localeCompare(ae.name, t);
      if (Z === "type") {
        const Y = H.mediaKind.localeCompare(ae.mediaKind);
        return Y !== 0 ? Y : H.name.localeCompare(ae.name, t);
      }
      return ae.modifiedAtMs !== H.modifiedAtMs ? ae.modifiedAtMs - H.modifiedAtMs : H.name.localeCompare(ae.name, t);
    }), K;
  }, [l, y, j, C, Z, t]), oe = n.useCallback(
    async (g, D) => {
      if (D?.stopPropagation(), !u) return;
      const K = await u(g);
      V(
        K ? t === "zh-CN" ? `已将「${g.name}」添加到时间轴` : `Added "${g.name}" to timeline` : t === "zh-CN" ? `无法添加到时间轴：${g.name}` : `Could not add "${g.name}"`
      );
    },
    [u, t]
  ), ne = n.useCallback(
    async (g, D) => {
      if (D?.stopPropagation(), !F) return;
      const K = await F(g);
      V(
        K ? t === "zh-CN" ? `已设为参考资产：${g.name}` : `Saved "${g.name}" as reference asset` : t === "zh-CN" ? `设置参考资产失败：${g.name}` : `Failed to set reference "${g.name}"`
      );
    },
    [F, t]
  ), G = n.useCallback(
    async (g, D) => {
      D?.stopPropagation(), !(!S || !g.canReveal || !g.filePath) && await S(g);
    },
    [S]
  ), ee = I && Dt(I.playbackUrl) ? I.playbackUrl : null;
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
                X.length,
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
                  disabled: h,
                  onClick: _,
                  children: h ? t === "zh-CN" ? "刷新中…" : "Refreshing…" : t === "zh-CN" ? "刷新" : "Refresh"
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
                  onClick: () => U((g) => !g),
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
                value: C,
                onChange: (g) => w(g.target.value)
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "select",
              {
                className: "ovs-reslib-sort-select",
                "data-testid": "resource-library-sort",
                "aria-label": t === "zh-CN" ? "排序方式" : "Sort resources",
                value: Z,
                onChange: (g) => R(g.target.value),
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
              children: bs.map((g) => {
                const D = y === g.id;
                return /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": D,
                    className: `ovs-reslib-cat-pill ${D ? "ovs-reslib-cat-pill-active" : ""}`,
                    "data-testid": `resource-category-${g.id}`,
                    onClick: () => A(g.id),
                    children: t === "zh-CN" ? g.labelZh : g.labelEn
                  },
                  g.id
                );
              })
            }
          ),
          (T || o) && /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-reslib-banner ${o ? "ovs-reslib-banner-error" : ""}`,
              "data-testid": "resource-library-status",
              children: o ?? T
            }
          ),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-grid", "data-testid": "resource-library-grid", children: X.length === 0 ? /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-reslib-empty",
              "data-testid": "resource-library-empty",
              children: h ? t === "zh-CN" ? "正在扫描项目资源…" : "Indexing project resources…" : t === "zh-CN" ? "暂无匹配素材，可点击「导入本地素材」或通过 AI 生成。" : "No matching resources found."
            }
          ) : X.map((g) => {
            const D = Dt(g.playbackUrl) ? g.playbackUrl : null, K = g.isReferenceAsset || !!(j?.has(g.uri) || j?.has(g.filePath)), H = bt(g.sourceTag, t), ae = [
              vs(g.durationSec),
              g.width && g.height ? `${g.width}×${g.height}` : "",
              gs(g.sizeBytes)
            ].filter(Boolean);
            return /* @__PURE__ */ e.jsxs(
              "article",
              {
                className: "ovs-reslib-card",
                "data-testid": "resource-library-card",
                "data-resource-id": g.id,
                children: [
                  /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-reslib-preview",
                      "data-testid": "resource-card-preview",
                      role: "button",
                      tabIndex: 0,
                      onClick: () => P(g),
                      onKeyDown: (Y) => {
                        (Y.key === "Enter" || Y.key === " ") && (Y.preventDefault(), P(g));
                      },
                      children: [
                        g.mediaKind === "video" && D ? /* @__PURE__ */ e.jsx(
                          "video",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: D,
                            muted: !0,
                            playsInline: !0,
                            preload: "metadata",
                            onMouseEnter: (Y) => {
                              Y.currentTarget.play().catch(() => {
                              });
                            },
                            onMouseLeave: (Y) => {
                              Y.currentTarget.pause();
                            }
                          }
                        ) : g.mediaKind === "image" && D ? /* @__PURE__ */ e.jsx(
                          "img",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: D,
                            alt: g.name,
                            loading: "lazy"
                          }
                        ) : g.mediaKind === "audio" && D ? /* @__PURE__ */ e.jsxs(
                          "div",
                          {
                            className: "ovs-reslib-audio-preview",
                            onClick: (Y) => Y.stopPropagation(),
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
                        ) : g.brandHexColors?.length ? /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-palette-swatches", children: g.brandHexColors.slice(0, 5).map((Y) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "ovs-reslib-swatch",
                            style: { backgroundColor: Y },
                            title: Y
                          },
                          Y
                        )) }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: g.mediaKind === "3d" ? "3D" : g.mediaKind.toUpperCase() }) }),
                        g.isRenderOutput && /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-corner-pill", children: t === "zh-CN" ? "成片" : "Render" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-card-body", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-title", title: g.name, children: g.name }),
                    ae.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-meta", children: ae.join(" · ") }),
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-badges", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-source",
                          "data-testid": "resource-source-badge",
                          children: H
                        }
                      ),
                      K && /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-ref",
                          "data-testid": "resource-ref-badge",
                          children: t === "zh-CN" ? "参考资产" : "Reference"
                        }
                      ),
                      g.usedInTimelineNames.length > 0 && /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-timeline",
                          "data-testid": "resource-timeline-badge",
                          children: g.usedInTimelineNames.join(" · ")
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
                          disabled: !u || g.mediaKind !== "video" && g.mediaKind !== "image" && g.mediaKind !== "audio",
                          onClick: (Y) => void oe(g, Y),
                          children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-set-reference",
                          disabled: !F,
                          onClick: (Y) => void ne(g, Y),
                          children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-reveal",
                          disabled: !S || !g.canReveal || !g.filePath,
                          onClick: (Y) => void G(g, Y),
                          children: t === "zh-CN" ? "在 Finder 中显示" : "Reveal in Finder"
                        }
                      )
                    ] })
                  ] })
                ]
              },
              g.id
            );
          }) })
        ]
      }
    ),
    a && I && /* @__PURE__ */ e.jsx(
      "div",
      {
        ref: B,
        className: "ovs-reslib-lightbox-backdrop",
        "data-testid": "resource-library-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": I.name,
        onClick: () => P(null),
        children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-reslib-lightbox-card",
            onClick: (g) => g.stopPropagation(),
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
                    onClick: () => P(null),
                    children: "✕"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-lightbox-stage", children: I.mediaKind === "video" && ee ? /* @__PURE__ */ e.jsx(
                "video",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: ee,
                  controls: !0,
                  autoPlay: !0,
                  muted: !0
                }
              ) : I.mediaKind === "image" && ee ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: ee,
                  alt: I.name
                }
              ) : I.mediaKind === "audio" && ee ? /* @__PURE__ */ e.jsx(
                "audio",
                {
                  className: "ovs-reslib-lightbox-audio",
                  src: ee,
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
                    onClick: () => void oe(I),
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
                    onClick: () => void G(I),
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
  As as A,
  Vs as B,
  Rs as C,
  Es as D,
  Us as E,
  Ps as G,
  _s as I,
  Os as M,
  Ls as O,
  Ys as P,
  Xs as R,
  Bs as S,
  qs as T,
  Hs as V,
  _t as W,
  Ts as a,
  Ds as b,
  $s as c,
  zs as d,
  ws as e,
  Is as f,
  Ms as g,
  Fs as h,
  Zs as i,
  Ks as j,
  Gs as k,
  Ws as l,
  Ga as m,
  Ss as n,
  ks as s
};
