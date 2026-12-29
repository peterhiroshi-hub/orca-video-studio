/* Bundled offline from IcestoneTech/video-studio-core@da7e393bd4eba9d83b74c12489630d4b54b1ff07 (@ovs/workbench-ui) */
import { AestheticEvaluationReportSchema as Zt, ah as Vt, SIM_RETRIEVAL_TOP_K as Ht, ai as Kt, aj as Gt, ak as Wt, a1 as gt, al as it, a9 as Ot, MATH_EXPLAINER_TEMPLATES as vt, am as qt, x as Yt, getMathExplainerTemplate as ft, an as Xt, ao as Qt, getProjectTimelines as Jt, getActiveTimelineId as ea, y as ta, B as ot, ap as aa, aq as xt, ar as sa, as as rt, at as Dt, au as na, av as ia, aw as oa, af as ra, ag as la, a5 as da, ax as ca, ay as ua, az as ma, aA as pa, aB as et, containsPlaintextApiCredential as tt, DEFAULT_BUILTIN_OVS_SKILLS as jt, hasRedLinesHeading as at, hasUnclosedCodeFence as yt, _ as ha } from "./core-schema.js";
import { g as ba, G as lt, u as xa, c as ga, f as va, b as fa, a as ja, S as ya, N as Na } from "./workbench-components.js";
import { r as n, j as e } from "./react-vendor.js";
import { o as Lt, s as $e, a as Nt, d as Ca, n as ka } from "./zod-vendor.js";
import { o as dt, M as Ct, P as kt, j as St, l as Sa, n as wa } from "./ovs-engines.js";
const wt = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], Ia = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, _a = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function Ea(s) {
  return Vt(s) || Ia.test(s);
}
const Ma = Lt({
  timecode: $e().trim().min(1).max(40).optional(),
  label: $e().trim().min(1).max(240)
}).strict(), Aa = Lt({
  title: $e().trim().min(1).max(160),
  lutLabel: $e().trim().min(1).max(120).optional(),
  lutId: $e().trim().min(1).max(80).optional(),
  bpm: ka().finite().positive().max(300).optional(),
  pacing: $e().trim().min(1).max(120).optional(),
  budgetLabel: $e().trim().min(1).max(80).optional(),
  hook0to3s: $e().trim().min(1).max(400),
  midBeats: Nt(Ca([$e().trim().min(1).max(240), Ma])).max(12).optional(),
  ctaEndcard: $e().trim().min(1).max(240).optional(),
  activeSimPreferences: Nt($e().trim().min(1).max(160)).max(5).optional(),
  scopeTag: $e().trim().min(1).max(80).optional()
}).strict();
function za(s) {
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
  }, c = Aa.safeParse(h);
  return c.success ? c.data : null;
}
function Ra(s) {
  if (typeof s != "string") return;
  const a = s.trim();
  return _a.test(a) ? a : void 0;
}
function ct(s, a) {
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
  const t = a, l = ct(
    t.contactSheetPngPath,
    4096
  ), h = Ra(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), c = ct(t.videoPath, 4096), o = ct(t.scopeTag, 80);
  let f = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    f = t.report;
  else {
    const {
      contactSheetPngPath: v,
      contactSheetPreviewDataUrl: I,
      previewDataUrl: E,
      videoPath: u,
      scopeTag: L,
      ...S
    } = t;
    f = S;
  }
  const _ = Zt.safeParse(f);
  return _.success ? {
    report: _.data,
    ...l ? { contactSheetPngPath: l } : {},
    ...h ? { contactSheetPreviewDataUrl: h } : {},
    ...c ? { videoPath: c } : {},
    ...o ? { scopeTag: o } : {}
  } : null;
}
const $a = /^\s*```ovs-treatment\s*$/, Oa = /^\s*```ovs-aesthetic-report\s*$/, Da = /^\s*```\s*$/;
function ys(s) {
  const a = s.split(/\r\n?|\n/), t = [];
  let l = [];
  const h = () => {
    const o = l.join(`
`);
    l = [], o.trim().length > 0 && t.push({ kind: "markdown", text: o });
  };
  let c = 0;
  for (; c < a.length; ) {
    const o = a[c], f = $a.test(o), _ = !f && Oa.test(o);
    if (!f && !_) {
      l.push(o), c += 1;
      continue;
    }
    const v = c, I = [];
    c += 1;
    let E = !1;
    for (; c < a.length; ) {
      if (Da.test(a[c])) {
        E = !0, c += 1;
        break;
      }
      I.push(a[c]), c += 1;
    }
    if (!E) {
      l.push(...a.slice(v, c));
      continue;
    }
    const u = I.join(`
`);
    if (f) {
      const L = za(u);
      if (L) {
        h(), t.push({
          kind: "treatment",
          rawBlock: u,
          data: L
        });
        continue;
      }
    } else {
      const L = Ta(u);
      if (L) {
        h(), t.push({
          kind: "aesthetic-report",
          rawBlock: u,
          data: L
        });
        continue;
      }
    }
    l.push(...a.slice(v, c));
  }
  return h(), t;
}
function Ns(s) {
  const a = s.filter((l) => l.status === "ADOPTED").slice(0, Ht);
  return a.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${a.map(
    (l) => `- [${l.scopeTag}] ${l.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function Cs(s) {
  return Kt(s);
}
function ks(s, a) {
  return Gt(s, a);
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
]), Ss = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), ws = Object.freeze([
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
function Is(s, a = 120, t = 48e3) {
  const l = Math.max(1, Math.min(30, s)), h = Math.max(60, Math.min(200, a)), c = Math.round(l * t), o = new Float32Array(c), f = Math.round(60 / h * t), _ = Math.round(0.025 * t);
  for (let v = 0; v < c; v += f) {
    const I = Math.min(c, v + _);
    for (let E = v; E < I; E += 1) {
      const u = 1 - (E - v) / _, L = (E - v) / t;
      o[E] = 0.85 * u * Math.sin(2 * Math.PI * 120 * L);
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
function _s({
  open: s,
  locale: a,
  boundProjectPath: t,
  projects: l,
  loading: h,
  statusMessage: c,
  onClose: o,
  onOpenNativeDialog: f,
  onNewProject: _,
  onSaveProject: v,
  onOpenKnownProject: I
}) {
  const E = n.useRef(null);
  return n.useEffect(() => {
    if (!s || typeof window > "u" || typeof document > "u") return;
    const u = (S) => {
      S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), o());
    }, L = (S) => {
      const O = S.target;
      O && (E.current?.contains(O) || O instanceof Element && O.closest('[data-testid="topbar-open-project-menu-btn"]') || o());
    };
    return window.addEventListener("keydown", u), document.addEventListener("mousedown", L), () => {
      window.removeEventListener("keydown", u), document.removeEventListener("mousedown", L);
    };
  }, [s, o]), s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: E,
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
          f && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "project-menu-open-btn",
              onClick: () => {
                o(), f();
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
                  o(), _();
                },
                children: a === "zh-CN" ? "新建空白工程" : "New Project"
              }
            ),
            v && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-save-btn",
                onClick: () => {
                  v();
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
            const L = !!(t && u.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${L ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: u.filePath,
                onClick: () => {
                  o(), I?.(u.filePath);
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-project-local-name", children: u.name }),
                    L && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前" })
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
        c && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-status", role: "status", children: c })
      ]
    }
  ) : null;
}
function Es({
  open: s,
  report: a,
  defaultScopeTag: t = "current-style",
  onClose: l,
  onSubmitTasteCorrection: h
}) {
  const [c, o] = n.useState(""), [f, _] = n.useState(
    "current_style"
  ), [v, I] = n.useState(!1), [E, u] = n.useState(null), [L, S] = n.useState(null);
  if (!s) return null;
  const O = f === "global" ? "global" : t.trim() || "current-style", B = (z) => {
    const C = !!E;
    u(null), S(null), o((M) => {
      const Z = M.trim();
      if (C || !Z || wt.includes(Z))
        return z;
      const R = `${Z}；${z}`;
      return R.length <= 140 ? R : z;
    });
  }, N = async (z) => {
    z.preventDefault(), u(null), S(null);
    const C = c.trim();
    if (!C) {
      u("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (C.length > 140) {
      u("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (Ea(C)) {
      u("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    I(!0);
    try {
      const M = await h({
        directive: C,
        scopeMode: f,
        scopeTag: O,
        report: a
      });
      if (M && !M.ok) {
        u("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      S("已沉淀到团队品味经验并派发局部返修"), o("");
    } catch (M) {
      u(
        M instanceof Error ? M.message : "提交品味纠偏失败，请检查输入。"
      );
    } finally {
      I(!1);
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-chips", role: "group", "aria-label": "快捷品味标签", children: wt.map((z) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `ovs-taste-chip ${c.trim() === z ? "ovs-taste-chip-active" : ""}`,
            "data-testid": `taste-chip-${z}`,
            onClick: () => B(z),
            children: z
          },
          z
        )) }),
        /* @__PURE__ */ e.jsxs("form", { className: "ovs-taste-form", onSubmit: (z) => void N(z), children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "ovs-taste-input",
              "data-testid": "taste-correction-input",
              maxLength: 140,
              value: c,
              disabled: v,
              onChange: (z) => {
                o(z.target.value), E && u(null), L && S(null);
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
                  checked: f === "current_style",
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
                  checked: f === "global",
                  onChange: () => _("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          E && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: E }),
          L && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: L }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-submit-row", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "taste-correction-submit",
              disabled: v,
              children: v ? "正在沉淀并派发…" : "沉淀经验并立即返修"
            }
          ) })
        ] })
      ]
    }
  );
}
const Fa = [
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
], Pa = [
  "fal",
  "runway",
  "flux",
  "kling",
  "veo",
  "comfyui"
];
function Ba(s) {
  for (const a of Pa) {
    const t = s.find((l) => l.providerId === a);
    if (t?.lastBalance && (t.lastBalance.status === "available" || t.lastBalance.status === "permission_required"))
      return t;
  }
  return null;
}
function Ua(s, a) {
  if (a.status === "available" && a.unit === "usd" && a.amount !== void 0) {
    const t = a.amount < 0 ? "-" : "";
    return `${s} 账户余额：${t}$${Math.abs(a.amount).toFixed(2)}`;
  }
  return `${s} 账户余额：${a.formattedLabel}`;
}
function Ms({
  open: s,
  locale: a,
  permissionMode: t,
  budgetGuard: l,
  projectSpentUsd: h,
  costLedger: c,
  vaultRecords: o = [],
  onRefreshProviderBalance: f,
  onChangePermissionMode: _,
  onUpdateBudgetCap: v,
  onOpenModelSettings: I
}) {
  const [E, u] = n.useState(
    () => l.projectCostCapUsd.toFixed(2)
  ), [L, S] = n.useState(
    () => l.runCostCapUsd.toFixed(2)
  ), [O, B] = n.useState(null), [N, z] = n.useState(!1), C = n.useRef(!1), M = n.useRef(0), Z = n.useRef(!0);
  if (n.useEffect(() => (Z.current = !0, () => {
    Z.current = !1, C.current = !1, M.current += 1;
  }), []), n.useEffect(() => {
    u(l.projectCostCapUsd.toFixed(2)), S(l.runCostCapUsd.toFixed(2)), B(null), s || (C.current = !1, M.current += 1, z(!1));
  }, [s, l.projectCostCapUsd, l.runCostCapUsd]), !s) return null;
  const R = Wt(l), w = Math.max(0.01, l.projectCostCapUsd), F = R ? 0 : Math.min(100, Math.round(h / w * 100)), D = `$${h.toFixed(2)}/$${Number.isInteger(l.projectCostCapUsd) ? l.projectCostCapUsd.toFixed(0) : l.projectCostCapUsd.toFixed(2)}`, P = () => {
    if (!v) return;
    const j = E.trim(), U = L.trim(), se = j === "" ? Number.NaN : Number(j), ne = U === "" ? Number.NaN : Number(U);
    if (!Number.isFinite(se) || !Number.isFinite(ne) || se < 0 || se > 1e5 || ne < 0 || ne > 100) {
      B(
        a === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let le = it(ne, "runCostCapUsd"), K = it(se, "projectCostCapUsd");
    const ae = l.projectCostCapUsd <= 0 || l.runCostCapUsd <= 0, g = K < l.projectCostCapUsd - 1e-12, T = Math.abs(le - l.runCostCapUsd) <= 1e-12;
    ae && K > l.projectCostCapUsd + 1e-12 && K > 0 && T && le <= 0 ? le = it(
      Math.min(Ot.runCostCapUsd, K),
      "runCostCapUsd"
    ) : le > K + 1e-12 && (g && T ? le = K : K = le), B(null), u(K.toFixed(2)), S(le.toFixed(2)), v(le, K);
  }, q = Ba(o);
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
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: R ? a === "zh-CN" ? `单次上限 $0.00 · 工程 ${D}（$0 纯本地）` : `Run $0.00 · Project ${D} ($0 Local)` : `单次上限 $${l.runCostCapUsd.toFixed(2)} · 工程 ${D}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Fa.map((j) => {
          const U = t === j.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": U,
              className: `aio-chip-btn ${U ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${j.mode}`,
              title: j.descZh,
              onMouseDown: (se) => se.preventDefault(),
              onClick: () => _?.(j.mode),
              children: a === "zh-CN" ? j.labelZh : j.labelEn
            },
            j.mode
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-progress", "aria-label": "预算进度", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-progress-bar", children: /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-guardrail-progress-fill",
              style: { width: `${F}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            F,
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
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Ua(
                q.providerId,
                q.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: N || !f,
                  onMouseDown: (j) => j.preventDefault(),
                  onClick: () => {
                    if (!f || C.current) return;
                    C.current = !0;
                    const j = ++M.current;
                    z(!0), (async () => {
                      try {
                        await f(q.providerId);
                      } catch {
                      } finally {
                        M.current === j && (C.current = !1, Z.current && z(!1));
                      }
                    })();
                  },
                  children: N ? "刷新中" : "刷新"
                }
              )
            ]
          }
        ),
        v && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${R ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (j) => j.preventDefault(),
                onClick: () => {
                  B(null), v(0, 0);
                },
                children: a === "zh-CN" ? "$0 纯本地" : "$0 Local"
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
                className: `aio-chip-btn ${!R && Math.abs(l.runCostCapUsd - j.run) <= 1e-6 && Math.abs(l.projectCostCapUsd - j.proj) <= 1e-6 ? "aio-btn-active" : ""}`,
                onMouseDown: (U) => U.preventDefault(),
                onClick: () => {
                  B(null), v(j.run, j.proj);
                },
                children: j.label
              },
              j.label
            )),
            I && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn aio-chip-accent",
                "data-testid": "ledger-open-model-settings-btn",
                onMouseDown: (j) => j.preventDefault(),
                onClick: I,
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
                  value: E,
                  onChange: (j) => {
                    u(j.target.value), O && B(null);
                  },
                  onKeyDown: (j) => {
                    j.key === "Enter" && (j.preventDefault(), j.stopPropagation(), P());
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
                  value: L,
                  onChange: (j) => {
                    S(j.target.value), O && B(null);
                  },
                  onKeyDown: (j) => {
                    j.key === "Enter" && (j.preventDefault(), j.stopPropagation(), P());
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
                onClick: P,
                children: a === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          O && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: O })
        ] }),
        c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: c.slice(-6).map((j) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            gt(j.stepId),
            " ·",
            " ",
            gt(j.providerId)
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
const Za = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function As({
  open: s,
  locale: a,
  orcaConnected: t,
  loadingEngines: l = !1,
  loadingModels: h = !1,
  engines: c,
  models: o,
  selectedAgentId: f,
  selectedModelId: _,
  selectedEffort: v,
  hasActiveSession: I,
  onSelectEngine: E,
  onSelectModel: u,
  onSelectEffort: L
}) {
  if (!s) return null;
  const S = !t || c.length === 0, O = o.find((N) => N.modelId === _) ?? o.find((N) => N.isDefault) ?? o[0] ?? null, B = !!(O && O.effortsKnown !== !1 && O.efforts.length > 0);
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: c.map((N) => {
          const z = N.agentId === f;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": z,
              className: `aio-chip-btn ${z ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${N.agentId}`,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => E(N.agentId),
              children: N.displayName
            },
            N.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "可用模型" : "MODELS" }),
        h ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: o.map((N) => {
          const z = N.modelId === O?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": z,
              className: `ovs-harness-menu-item ${z ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${N.modelId}`,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => u(
                N.modelId,
                N.defaultEffort ?? N.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  z ? "✓ " : "",
                  N.label
                ] }),
                N.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            N.modelId
          );
        }) }),
        B && O && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: a === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: O.efforts.map((N) => {
            const z = (v ?? O.defaultEffort) === N;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${z ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${N}`,
                onMouseDown: (C) => C.preventDefault(),
                onClick: () => L(N),
                children: Za[N]
              },
              N
            );
          }) })
        ] }),
        I && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function zs({
  open: s,
  locale: a,
  onPickAttachment: t,
  onTriggerMention: l,
  onTriggerSlash: h,
  onTriggerSkills: c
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
            onClick: c,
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
function Rs({
  open: s,
  locale: a,
  members: t,
  defaultResponderBotId: l,
  mentionOnly: h,
  onSelectResponder: c,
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((f) => {
          const _ = !h && f.botId === l;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": _,
              className: `ovs-harness-menu-item ${_ ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${f.botId}`,
              onMouseDown: (v) => v.preventDefault(),
              onClick: () => c(f.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  _ ? "✓ " : "",
                  f.displayName
                ] }),
                /* @__PURE__ */ e.jsx("span", { children: f.paused ? "已暂停" : f.isRemoteHost ? f.hostLabel ?? "远端" : "本机" })
              ] })
            },
            f.botId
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
            onMouseDown: (f) => f.preventDefault(),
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
function Ts({
  open: s,
  locale: a,
  memberName: t,
  environments: l,
  activeEnvironmentId: h,
  sessions: c,
  activeSessionId: o,
  loading: f = !1,
  onClose: _,
  onSelectEnvironment: v,
  onSelectSession: I,
  onCreateNewSession: E,
  onRenameSession: u
}) {
  const [L, S] = n.useState(null), [O, B] = n.useState("");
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
                onMouseDown: (N) => N.preventDefault(),
                onClick: E,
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
                onClick: _,
                children: "×"
              }
            )
          ] })
        ] }),
        l.length > 0 && v && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: l.map((N) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${N.id === h ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${N.id}`,
              disabled: !N.reachable,
              onMouseDown: (z) => z.preventDefault(),
              onClick: () => v(N.id),
              children: [
                "🖥 ",
                N.label
              ]
            },
            N.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        f ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: c.map((N) => {
          const z = N.sessionId === o, C = N.isGroupReadonlyProxy || N.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${z ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${N.sessionId}`,
              children: L === N.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${N.sessionId}`,
                    value: O,
                    onChange: (M) => B(M.target.value),
                    onKeyDown: (M) => {
                      if (M.key === "Enter") {
                        M.preventDefault();
                        const Z = O.trim();
                        Z && u(N.sessionId, Z), S(null);
                      } else M.key === "Escape" && (M.preventDefault(), S(null));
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
                      const M = O.trim();
                      M && u(N.sessionId, M), S(null);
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
                    "aria-selected": z,
                    disabled: C,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${N.sessionId}`,
                    onMouseDown: (M) => M.preventDefault(),
                    onClick: () => I(N.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        z ? "✓ " : "",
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
                !C && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${N.sessionId}`,
                    "aria-label": `重命名 ${N.title}`,
                    onMouseDown: (M) => M.preventDefault(),
                    onClick: () => {
                      S(N.sessionId), B(N.title);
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
const $s = n.memo(function({
  generationCard: a,
  locale: t,
  open: l,
  connectedMemberCount: h = 0,
  project: c,
  activeClip: o,
  activeGraph: f,
  luts: _,
  onToggleOpen: v,
  onUpdateColorGrade: I,
  onUpdateLut3d: E,
  onUpdateAudioMix: u,
  onSnapCutsToBeats: L,
  onApplyMotionTemplate: S,
  onSetClipTransition: O,
  onApplyCommercialMotion: B,
  onClearCommercialMotion: N,
  onApplyMotion3D: z,
  onClearMotion3D: C,
  onApplyProgrammaticMotion: M,
  onClearProgrammaticMotion: Z,
  manimProbe: R = null,
  onApplyMathExplainer: w,
  onClearMathExplainer: F,
  onUpdateSubtitleCue: D,
  onUpdateVisualBible: P,
  onOpenBrandKitModal: q,
  onPatchMotionParam: j
}) {
  const [U, se] = n.useState(
    It[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [ne, le] = n.useState("in"), [K, ae] = n.useState("circleopen"), [g, T] = n.useState(0.6), [V, H] = n.useState("kinetic_title"), [ee, X] = n.useState(
    dt[0].defaultParams.title
  ), [me, pe] = n.useState(
    dt[0].defaultParams.subtitle
  ), [ie, A] = n.useState(320), [J, be] = n.useState("#38BDF8"), ce = Ct[0], [xe, Ne] = n.useState(ce.id), [y, Q] = n.useState(
    ce.defaultScene.headline
  ), [de, ve] = n.useState(
    ce.defaultScene.subtitle
  ), [re, fe] = n.useState(
    ce.defaultScene.accentColor
  ), [Ce, Ee] = n.useState(
    ce.defaultScene.cameraOrbitDeg
  ), [G, ue] = n.useState(
    ce.defaultPostprocessing
  ), he = kt[0], [je, Me] = n.useState(he.id), [d, b] = n.useState(
    he.defaultParams.title
  ), [p, Y] = n.useState(
    he.defaultParams.subtitle
  ), [ge, Re] = n.useState(he.defaultParams.bpm), [Te, ke] = n.useState(
    he.defaultParams.accentColor
  ), Ae = vt[0], [ye, we] = n.useState(Ae.id), [Ue, Ve] = n.useState(
    Ae.defaultScene.title
  ), [We, Oe] = n.useState(
    Ae.defaultScene.subtitle
  ), [Ze, He] = n.useState(
    Ae.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Pe, ze] = n.useState(
    Ae.defaultScene.accentColor
  ), qe = (i) => {
    we(i);
    const k = ft(i);
    Ve(k.defaultScene.title), Oe(k.defaultScene.subtitle), He(
      k.defaultScene.equations[0] ?? k.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), ze(k.defaultScene.accentColor);
  }, Ye = (i) => {
    Ne(i);
    const k = St(i);
    Q(k.defaultScene.headline), ve(k.defaultScene.subtitle), fe(k.defaultScene.accentColor), Ee(k.defaultScene.cameraOrbitDeg), ue(k.defaultPostprocessing);
  }, Xe = (i) => {
    Me(i);
    const k = wa(i);
    b(k.defaultParams.title), Y(k.defaultParams.subtitle), Re(k.defaultParams.bpm), ke(k.defaultParams.accentColor);
  }, Qe = (i) => {
    H(i);
    const k = Sa(i);
    X(k.defaultParams.title), pe(k.defaultParams.subtitle), A(k.defaultParams.kpiValue), be(k.defaultParams.accentColor);
  }, Le = f?.nodes.find((i) => i.kind === "color_grade"), Ie = f?.nodes.find((i) => i.kind === "lut_3d"), _e = Le && Le.kind === "color_grade" ? Le.params : qt, Je = ba(_), De = c.audioMixSpec, Ke = De && De.targetLufs <= -15 ? -16 : -14, Fe = De?.ducking.enabled ?? !0, m = De?.ducking.attenuationDb ?? -8, W = c.tracks.find((i) => i.kind === "subtitle"), te = W?.clips[0] ?? null, oe = te?.subtitleCues[0] ?? null, r = (Array.isArray(o?.metadata?.inspectParams) ? o.metadata.inspectParams : Array.isArray(o?.metadata?.motionInspectParams) ? o.metadata.motionInspectParams : []).filter(
    (i) => !!(i && typeof i == "object" && typeof i.name == "string")
  ), x = typeof o?.metadata?.motionSourceFilePath == "string" ? o.metadata.motionSourceFilePath : void 0, $ = (i) => {
    !f || !Le || Le.kind !== "color_grade" || I(f.id, Le.id, {
      ..._e,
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
            onClick: v,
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
              o && r.length > 0 && /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", "data-testid": "inspector-motion-params", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "可调动效参数" : "Motion Parameters" }),
                r.map((i) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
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
                      onChange: (k) => j?.(o.id, i.name, k.target.value, x),
                      children: i.options.map((k) => /* @__PURE__ */ e.jsx("option", { value: k, children: k }, k))
                    }
                  ) : i.type === "color" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "color",
                      className: "aio-color-input",
                      "data-testid": `inspector-motion-param-${i.name}`,
                      value: String(i.value),
                      onChange: (k) => j?.(o.id, i.name, k.target.value, x)
                    }
                  ) : i.type === "boolean" || typeof i.value == "boolean" ? /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      "data-testid": `inspector-motion-param-${i.name}`,
                      checked: !!i.value,
                      onChange: (k) => j?.(o.id, i.name, k.target.checked, x)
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
                      onChange: (k) => j?.(o.id, i.name, Number(k.target.value), x)
                    }
                  ) : /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      "data-testid": `inspector-motion-param-${i.name}`,
                      value: String(i.value),
                      onChange: (k) => j?.(o.id, i.name, k.target.value, x)
                    }
                  )
                ] }, i.name))
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group ovs-visual-bible-card", "data-testid": "visual-bible-card", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-visual-bible-head", children: [
                  /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "视觉圣经 (Visual Bible)" : "Visual Bible" }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "center" }, children: [
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "inspector-brandkit-cover-btn",
                        onClick: q,
                        children: t === "zh-CN" ? "品牌与封面" : "Brand & Covers"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `btn btn-compact ${c.visualBible?.locked ? "btn-primary" : "btn-secondary"}`,
                        "data-testid": "visual-bible-lock-toggle",
                        onClick: () => P?.({
                          ...c.visualBible ?? {},
                          locked: !c.visualBible?.locked
                        }),
                        children: c.visualBible?.locked ? t === "zh-CN" ? "已锁定" : "Locked" : t === "zh-CN" ? "锁定风格" : "Lock"
                      }
                    )
                  ] })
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
                c.visualBible?.palette && c.visualBible.palette.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-visual-bible-swatches", children: c.visualBible.palette.map((i, k) => /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "ovs-visual-bible-swatch",
                    title: i,
                    style: { background: i }
                  },
                  `${i}_${k}`
                )) })
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    _e.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: _e.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (i) => $({ exposure: Number(i.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    _e.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: _e.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (i) => $({ contrast: Number(i.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    _e.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: _e.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (i) => $({ saturation: Number(i.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    _e.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: _e.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (i) => $({ temperature: Number(i.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    _e.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: _e.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (i) => {
                        const k = Number(i.target.value);
                        $({ lift: [k, k, k] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    _e.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: _e.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (i) => {
                        const k = Number(i.target.value);
                        $({ gamma: [k, k, k] });
                      }
                    }
                  )
                ] }),
                Ie && Ie.kind === "lut_3d" && f && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Ie.params.lutId ?? "__none__",
                        onChange: (i) => E(
                          f.id,
                          Ie.id,
                          i.target.value === "__none__" ? null : i.target.value,
                          Ie.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Je.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.id, children: i.title }, i.id))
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
                        onChange: (i) => E(
                          f.id,
                          Ie.id,
                          Ie.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${Ke === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-14, Fe, m),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ke === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-16, Fe, m),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Fe,
                      onChange: (i) => u(
                        Ke,
                        i.target.checked,
                        m
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    m,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: L,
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
                            onClick: () => le("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${ne === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => le("out"),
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
                            value: K,
                            onChange: (i) => ae(
                              i.target.value
                            ),
                            children: Yt.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.presetId, children: t === "zh-CN" ? `${i.displayNameZh} (${i.presetId})` : i.displayNameEn }, i.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          g.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: g,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (i) => T(Number(i.target.value))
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
                                presetId: K,
                                durationSec: g,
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
                          children: dt.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${V === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${i.id}`,
                              onClick: () => Qe(i.id),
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
                            value: ee,
                            onChange: (i) => X(i.target.value)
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
                            value: me,
                            onChange: (i) => pe(i.target.value)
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
                              value: ie,
                              onChange: (i) => A(Math.max(0, Number(i.target.value) || 0))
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
                              value: J,
                              onChange: (i) => be(i.target.value)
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
                              o && B?.(o.id, V, {
                                title: ee.trim() || "ORCA VIDEO STUDIO",
                                subtitle: me,
                                kpiValue: ie,
                                accentColor: J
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
                              o && N?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ct.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${xe === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${i.id}`,
                              onClick: () => Ye(i.id),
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
                                value: y,
                                onChange: (i) => Q(i.target.value)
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
                                  value: de,
                                  onChange: (i) => ve(i.target.value)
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
                                  value: re,
                                  onChange: (i) => fe(i.target.value)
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
                                onChange: (i) => Ee(Number(i.target.value))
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
                                  onChange: (i) => ue((k) => ({
                                    ...k,
                                    bloom: { ...k.bloom, enabled: i.target.checked }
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
                                onChange: (i) => ue((k) => ({
                                  ...k,
                                  bloom: { ...k.bloom, intensity: Number(i.target.value) }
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
                                  onChange: (i) => ue((k) => ({
                                    ...k,
                                    glitch: { ...k.glitch, enabled: i.target.checked }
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
                                onChange: (i) => ue((k) => ({
                                  ...k,
                                  glitch: { ...k.glitch, intensity: Number(i.target.value) }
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
                                  onChange: (i) => ue((k) => ({
                                    ...k,
                                    noise: { ...k.noise, enabled: i.target.checked }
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
                                onChange: (i) => ue((k) => ({
                                  ...k,
                                  noise: { ...k.noise, opacity: Number(i.target.value) }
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
                                  onChange: (i) => ue((k) => ({
                                    ...k,
                                    depthOfField: {
                                      ...k.depthOfField,
                                      enabled: i.target.checked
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
                                onChange: (i) => ue((k) => ({
                                  ...k,
                                  depthOfField: {
                                    ...k.depthOfField,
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
                                  checked: G.vignette.enabled,
                                  onChange: (i) => ue((k) => ({
                                    ...k,
                                    vignette: { ...k.vignette, enabled: i.target.checked }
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
                                onChange: (i) => ue((k) => ({
                                  ...k,
                                  vignette: { ...k.vignette, darkness: Number(i.target.value) }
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
                                  onChange: (i) => ue((k) => ({
                                    ...k,
                                    godRays: { ...k.godRays, enabled: i.target.checked }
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
                                onChange: (i) => ue((k) => ({
                                  ...k,
                                  godRays: { ...k.godRays, exposure: Number(i.target.value) }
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
                                  const i = St(xe);
                                  z?.(o.id, {
                                    ...i.defaultScene,
                                    presetId: xe,
                                    headline: y.trim() || "ORCA STUDIO 3D",
                                    subtitle: de,
                                    accentColor: re,
                                    cameraOrbitDeg: Ce,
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: kt.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${je === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${i.id}`,
                              onClick: () => Xe(i.id),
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
                                value: d,
                                onChange: (i) => b(i.target.value)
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
                                  value: ge,
                                  onChange: (i) => Re(Math.max(40, Math.min(240, Number(i.target.value) || 120)))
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
                                  value: Te,
                                  onChange: (i) => ke(i.target.value)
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
                                  o && M?.(o.id, je, {
                                    title: d.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: p,
                                    bpm: ge,
                                    accentColor: Te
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: vt.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${ye === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${i.id}`,
                              onClick: () => qe(i.id),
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
                                value: Ue,
                                onChange: (i) => Ve(i.target.value)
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
                                  value: Ze,
                                  onChange: (i) => He(i.target.value)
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
                                  value: Pe,
                                  onChange: (i) => ze(i.target.value)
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
                                  const i = ft(ye), k = Ze.trim(), Ut = k ? [k, ...i.defaultScene.equations.slice(1)] : [...i.defaultScene.equations];
                                  w?.(o.id, {
                                    ...i.defaultScene,
                                    templateId: ye,
                                    title: Ue.trim() || i.defaultScene.title,
                                    subtitle: We,
                                    equations: Ut,
                                    accentColor: Pe,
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
                                  o && F?.(o.id);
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
                          value: U,
                          onChange: (i) => se(i.target.value),
                          children: It.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.id, children: i.name }, i.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !o,
                          onClick: () => {
                            o && S(o.id, U);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    W && te && oe && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: oe.text,
                          onChange: (i) => D(W.id, te.id, {
                            ...oe,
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
}), Va = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Os({
  open: s,
  locale: a,
  projectName: t,
  orcaHostProbe: l,
  orcaConnection: h,
  orcaGroupTitle: c,
  discoveredBots: o,
  boundProjectPath: f,
  probing: _,
  onClose: v,
  onRecheckHost: I,
  onOpenOrcaApp: E,
  onImportTeam: u,
  onBindAndWatchProject: L,
  onCopyText: S
}) {
  const [O, B] = n.useState(null), [N, z] = n.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!s) return null;
  const C = l?.status ?? "not_installed", M = l?.installPluginCommand ?? Xt, Z = f ?? h?.boundProjectPath ?? null, R = h?.liveSyncPhase ?? (Z ? "watching" : "unbound"), w = o.filter((j) => j.origin === "orca_real_bot"), F = w.filter((j) => j.signals.explicitProjectBinding || j.linkState === "linked_ready"), D = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void E().then(B),
      children: "在 Orca 中打开"
    }
  ), P = async () => {
    const j = await S(M);
    B(
      j ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${M}`
    );
  }, q = async () => {
    let j = Z;
    if (j || (j = await L()), !j) return;
    const U = j, se = Qt({
      projectFilePath: U,
      projectName: t,
      userIntentZh: N.trim() || "请四位 Bot 协同优化当前视频工程"
    }), ne = await S(se);
    B(
      ne ? `已复制多 Bot 协作指令（已嵌入工程路径：${U}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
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
              onClick: v,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: M }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void P(),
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
              onClick: I,
              children: _ ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        C === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            D,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: _,
                onClick: I,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: M }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void P(),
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
              onClick: I,
              children: _ ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        C === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: F.length > 0 ? Va[R] ?? R : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${w.length} 位本机/远端真实 Bot` }),
          c?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: a === "zh-CN" ? `已绑定 Orca 协作群「${c}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${c}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          F.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: F.map((j) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: j.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: j.isRemoteHost ? `远端 · ${j.hostLabel ?? j.server?.name ?? j.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: j.paused ? "暂停" : j.linkState === "linked_ready" && l?.runtimeReachable ? "在线" : "待命" })
          ] }, j.botId)) }),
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
                value: N,
                onChange: (j) => z(j.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            D,
            F.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: u, children: "导入 Orca 团队" }),
            !Z && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  L().then((j) => {
                    j && B(`已绑定并开启 Live Sync：${j}`);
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
        O && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: O })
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
}, Ft = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ka(s, a) {
  const t = s instanceof Error ? s.message : typeof s == "string" ? s : s != null ? String(s) : "", l = `${a ?? ""} ${t}`.replace(/`/g, "").trim(), h = l.toUpperCase(), c = l.toLowerCase();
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
  const o = t.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !o || Ft.test(o) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : o;
}
function Ge(s, a) {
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
function _t(s) {
  const a = s.trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9_.-]+$/.test(a))
    return !1;
  const [t, l] = a.split("/");
  return !t || !l ? !1 : t !== "." && t !== ".." && l !== "." && l !== ".." && !a.includes("..");
}
function Et(s) {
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
function Ds({
  open: s,
  locale: a,
  githubBinding: t,
  boundProjectPath: l,
  projectId: h,
  projectName: c,
  activeTimelineName: o,
  accountContext: f,
  accountLoading: _ = !1,
  versionHistory: v,
  historyLoading: I = !1,
  autoCheckpointEnabled: E = !0,
  busy: u,
  statusMessage: L,
  onClose: S,
  onBindProject: O,
  onRefreshContext: B,
  onCopyText: N,
  onOpenExternalUrl: z,
  onToggleAutoCheckpoint: C,
  onRollbackVersion: M,
  onRunAction: Z
}) {
  const R = o ? `更新「${o}」时间轴` : "保存当前剪辑版本", [w, F] = n.useState(t?.repoFullName ?? ""), [D, P] = n.useState(""), [q, j] = n.useState("all"), [U, se] = n.useState(!1), [ne, le] = n.useState("variant/warm-cut"), [K, ae] = n.useState(R), [g, T] = n.useState(!1), [V, H] = n.useState("existing"), [ee, X] = n.useState(""), [me, pe] = n.useState(() => Et(c)), [ie, A] = n.useState(!1), [J, be] = n.useState(null), ce = n.useRef(t?.repoFullName), xe = `${h ?? ""}\0${l ?? ""}`, Ne = n.useRef(xe), y = n.useRef(!1);
  n.useEffect(() => {
    Ne.current !== xe && (Ne.current = xe, ce.current = null, F(""), P(""), j("all"), se(!1), pe(Et(c)), be(null), T(!1), H("existing"));
  }, [xe, c]), n.useEffect(() => {
    s && !y.current && (B?.(), be(null)), y.current = s;
  }, [s, B]), n.useEffect(() => {
    g || ae(R);
  }, [g, R]), n.useEffect(() => {
    const p = t?.repoFullName;
    p && p !== ce.current && (ce.current = p, F((Y) => Y.trim().length === 0 ? p : Y));
  }, [t?.repoFullName, xe]);
  const Q = n.useMemo(() => {
    const p = [];
    f?.login && p.push(f.login);
    for (const Y of f?.orgs ?? [])
      Y && !p.includes(Y) && p.push(Y);
    for (const Y of f?.repos ?? []) {
      const ge = Y.nameWithOwner.split("/")[0]?.trim();
      ge && !p.includes(ge) && p.push(ge);
    }
    return p;
  }, [f?.login, f?.orgs, f?.repos]);
  n.useEffect(() => {
    !ee && Q[0] && X(Q[0]);
  }, [ee, Q]), n.useEffect(() => {
    q !== "all" && !Q.includes(q) && j("all");
  }, [Q, q]);
  const de = f?.repos ?? [], ve = n.useMemo(() => {
    const p = D.trim().toLowerCase();
    return de.filter((Y) => q !== "all" && (Y.nameWithOwner.split("/")[0] ?? "") !== q ? !1 : p ? Y.nameWithOwner.toLowerCase().includes(p) || (Y.description?.toLowerCase().includes(p) ?? !1) : !0).slice(0, 50);
  }, [de, D, q]);
  if (!s) return null;
  const re = t?.status ?? "not_connected", fe = !!t?.repoFullName, Ce = fe && (re === "bound_clean" || re === "dirty_changes" || re === "syncing" || re === "error"), Ee = !!(v?.isGitRepo || t?.lastCommitSha), G = w.trim(), ue = _t(G), he = t?.pendingChangeSummary ?? [], je = {
    repoSlug: w,
    commitMessage: K,
    branchName: ne
  }, Me = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, d = L ? Ft.test(L) ? Ka(L) : L.replace(/`/g, "") : null, b = (p) => {
    z && z(p);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": re,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !fe && re === "bound_clean" ? "本地 Git 版本历史已启用" : !fe && re === "dirty_changes" ? "有本地改动待快照" : Ha[re] ?? re })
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
        re === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                    disabled: u || _,
                    onClick: () => B?.(),
                    children: "重新检测登录状态"
                  }
                )
              ] })
            ]
          }
        ),
        l && re !== "auth_required" && !Ce && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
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
        !l && re !== "auth_required" && /* @__PURE__ */ e.jsxs(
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
        !Ce && re !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
          (_ || f == null) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-loading", children: [
            /* @__PURE__ */ e.jsx(lt, {}),
            /* @__PURE__ */ e.jsx("span", { children: "正在读取 GitHub 账号与仓库列表…" })
          ] }),
          f?.status === "authenticated" && f.login && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-badge", children: [
            /* @__PURE__ */ e.jsx(lt, {}),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "已登录：",
              f.login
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
                disabled: u || _,
                onClick: () => B?.(),
                children: "刷新仓库"
              }
            )
          ] }),
          !_ && f != null && (f.status !== "authenticated" || !!f.messageZh) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-error", "data-testid": "github-account-error-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: f.messageZh?.replace(/`/g, "") || "GitHub 账号或仓库列表加载失败，请点击重试。" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-retry-repos",
                disabled: u || _,
                onClick: () => B?.(),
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
                onClick: () => H("existing"),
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
                onClick: () => H("new_private"),
                children: "一键新建私有仓库"
              }
            )
          ] }),
          V === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            de.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              Q.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-owner-filters", "data-testid": "github-owner-filters", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${q === "all" ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": "github-owner-filter-all",
                    onClick: () => j("all"),
                    children: "全部"
                  }
                ),
                Q.map((p) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${q === p ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": `github-owner-filter-${p}`,
                    onClick: () => j(p),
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
                  value: D,
                  onChange: (p) => {
                    const Y = p.target.value;
                    P(Y), _t(Y) && F(Y.trim());
                  }
                }
              ),
              ve.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: ve.map((p) => {
                const Y = G === p.nameWithOwner;
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-repo-item ${Y ? "aio-github-repo-item-selected" : ""}`,
                    "data-testid": `github-repo-item-${p.nameWithOwner}`,
                    onClick: () => F(p.nameWithOwner),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-github-repo-main", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-name", children: [
                          Y ? "✓ " : "",
                          p.nameWithOwner
                        ] }),
                        p.description && /* @__PURE__ */ e.jsx("span", { className: "aio-github-repo-desc", title: p.description, children: p.description })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "badge", children: p.isPrivate ? "私有" : "公开" }),
                        p.updatedAt && /* @__PURE__ */ e.jsx("span", { children: Mt(p.updatedAt) })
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
                  onClick: () => se((p) => !p),
                  children: U ? "收起手动输入" : "找不到目标仓库？手动输入 owner/repo"
                }
              ),
              U && /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-manual-repo-input",
                  placeholder: "输入 owner/repo（例如 IcestoneTech/brand-promo）",
                  value: w,
                  onChange: (p) => F(p.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-github-selected-preview", "data-testid": "github-selected-repo-preview", children: ue ? /* @__PURE__ */ e.jsxs("span", { children: [
              "已选仓库：",
              /* @__PURE__ */ e.jsx("code", { children: G })
            ] }) : /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: de.length > 0 ? "请在上方列表点击选择仓库" : "请先重试加载仓库，或展开手动输入 owner/repo" }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: u || !ue,
                  onClick: () => Z(
                    "connect_repo",
                    Ge("connect_repo", je)
                  ),
                  children: "关联并同步"
                }
              ),
              !Ee && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-init-backup",
                  disabled: u,
                  onClick: () => Z(
                    "init_backup",
                    Ge("init_backup", je)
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
                  value: ee || Q[0],
                  onChange: (p) => X(p.target.value),
                  children: Q.map((p) => /* @__PURE__ */ e.jsx("option", { value: p, children: p }, p))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: "owner / 组织名",
                  value: ee,
                  onChange: (p) => X(p.target.value)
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
                  value: me,
                  onChange: (p) => pe(p.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-connect-repo",
                disabled: u || !me.trim(),
                onClick: () => {
                  const p = (ee || Q[0] || "").trim(), Y = me.trim(), ge = p ? `${p}/${Y}` : Y;
                  Z("connect_repo", {
                    repoFullName: ge,
                    visibility: "private",
                    commitMessage: K.trim() || R
                  });
                },
                children: "一键新建私有仓库并同步"
              }
            )
          ] })
        ] }),
        Ce && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connected-panel", "data-testid": "github-connected-card", children: [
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
                Me ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-link-btn",
                    "data-testid": "github-repo-url",
                    onClick: () => b(Me),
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
              /* @__PURE__ */ e.jsx("span", { "data-testid": "github-dirty-count", children: he.length > 0 ? fe ? `${he.length} 处改动待同步` : `${he.length} 处本地改动` : fe ? "已与云端同步" : "本地 Git 版本历史已启用" })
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
          he.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-diff-preview", "data-testid": "github-diff-preview", children: [
            he.slice(0, 4).map((p) => /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "• ",
              p
            ] }, p)),
            he.length > 4 && /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "…其余 ",
              he.length - 4,
              " 项"
            ] })
          ] }),
          he.length > 0 || re === "dirty_changes" || re === "error" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                "aria-label": "提交说明",
                value: K,
                onChange: (p) => {
                  T(!0), ae(p.target.value);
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
                  Ge("commit_version", je)
                ),
                children: u ? "正在同步…" : "同步到 GitHub"
              }
            )
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-clean-row", "data-testid": "github-clean-state", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前已是最新版本" }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              Me && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-view-remote-btn",
                  onClick: () => b(Me),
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
                  onClick: () => B?.(),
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
                onClick: () => A((p) => !p),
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
                    value: ne,
                    onChange: (p) => le(p.target.value)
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
                      Ge("create_variant_branch", je)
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
                      Ge("open_review_pr", je)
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
                      Ge("init_backup", je)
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
                      onChange: (p) => F(p.target.value)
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
                        Ge("connect_repo", je)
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
                  checked: E,
                  onChange: (p) => C(p.target.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "Agent 改片前自动存 Git 快照" })
            ] })
          ] }),
          v?.isGitRepo ? v.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "暂无提交记录" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: v.commits.map((p) => {
            const Y = J === p.sha;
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
                    /* @__PURE__ */ e.jsx("span", { children: Mt(p.committedAtIso) }),
                    !p.isHead && M && !Y && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${p.shortSha}`,
                        disabled: u,
                        onClick: () => be(p.sha),
                        children: "回滚到此版本"
                      }
                    )
                  ] }),
                  Y && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${p.shortSha}`, children: [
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
                            be(null), M?.(p.sha);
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
                          onClick: () => be(null),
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
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: I ? "正在读取版本历史…" : "开启本地 Git 版本历史后，Agent 每次改片前将自动保存可随时无损回滚的快照。" }),
            l && !I && /* @__PURE__ */ e.jsx(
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
        d && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: d
          }
        )
      ]
    }
  );
}
function Ls({
  open: s,
  locale: a,
  revision: t,
  invariantsValid: l,
  boundProjectPath: h,
  diagnostics: c,
  statusNote: o,
  onClose: f,
  onOpenProjectFile: _,
  onNewProject: v,
  onSaveProjectFile: I,
  onSaveProjectFileAs: E,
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
              onClick: f,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          v && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: v,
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
          I && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: I,
              children: "保存工程"
            }
          ),
          E && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: E,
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
                f(), u();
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
        o && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: o })
      ]
    }
  ) : null;
}
const Ga = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], ut = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Wa(s, a = "timeline") {
  const t = s.normalize("NFC").replace(/\.\.+/g, "-").replace(/[\\/:*?"<>|\u0000-\u001f\s]+/g, "-").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 48);
  return t || a.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "timeline";
}
function Fs({
  project: s,
  open: a,
  initialFormat: t = "otio",
  manifests: l = s.exportManifests,
  outputDir: h = ".work/renders",
  overlayAssets: c,
  captureOverlayAssets: o,
  provider: f,
  onClose: _,
  onPlanExport: v,
  hostAdapter: I
}) {
  const [E, u] = n.useState(t), [L, S] = n.useState(!0), [O, B] = n.useState(!0), [N, z] = n.useState(
    "relative"
  ), [C, M] = n.useState("h264_videotoolbox"), [Z, R] = n.useState(!1), [w, F] = n.useState("mp4"), [D, P] = n.useState(null), [q, j] = n.useState(!1), [U, se] = n.useState(!1), [ne, le] = n.useState(""), [K, ae] = n.useState(), g = n.useRef(), T = E === "local-render", V = !!I?.runLocalFfmpegExport, H = T ? I?.runLocalFfmpegExport : void 0, ee = xa(s, a && H ? I?.resolveMediaPlaybackUrl : void 0), [X, me] = n.useState(), pe = X === s.revision;
  n.useEffect(() => {
    me(void 0), ae(void 0);
  }, [a, s.id, T]);
  const ie = ee.pending || ee.empty || !!ee.missing.length && !pe, A = C === "prores_ks" ? "mov" : w, J = Jt(s), be = ea(s), ce = J.find((b) => b.id === be) ?? J[0], xe = ga(ce), Ne = va(s.settings.width, s.settings.height), y = J.length > 1 ? `-${Wa(ce.name, ce.id)}` : "", Q = n.useMemo(() => ({
    videoCodec: C,
    container: A,
    audioCodec: C === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${s.revision}${y}.${A}`
  }), [A, s.revision, y, C]), de = C === "prores_ks" && Z, ve = n.useMemo(
    () => fa(s, E, {
      otio: { includeTakeCandidates: L },
      fcpxml: { includeSubtitles: O, mediaPathMode: N },
      localRender: Q,
      alphaMode: de ? "straight" : "none",
      outputDir: h,
      overlayAssets: c,
      // Only the main process can supply authorized media and temporary stills.
      provider: H ? null : f
    }),
    [
      s,
      E,
      H,
      L,
      O,
      N,
      Q,
      de,
      h,
      c,
      f
    ]
  ), [re, fe] = n.useState(
    null
  ), [Ce, Ee] = n.useState(!1);
  n.useEffect(() => {
    if (!a || H || E !== "local-render" || !o || c) {
      fe(null), Ee(!1);
      return;
    }
    let b = !1;
    const p = typeof AbortController < "u" ? new AbortController() : null;
    return fe(null), Ee(!0), ja(s, E, {
      otio: { includeTakeCandidates: L },
      fcpxml: { includeSubtitles: O, mediaPathMode: N },
      localRender: Q,
      alphaMode: de ? "straight" : "none",
      outputDir: h,
      captureOverlayAssets: o,
      ...p ? { signal: p.signal } : {},
      provider: f
    }).then((Y) => {
      b || p?.signal.aborted || fe(Y);
    }).catch(() => {
      b || p?.signal.aborted || fe(null);
    }).finally(() => {
      b || p?.signal.aborted || Ee(!1);
    }), () => {
      b = !0, p?.abort();
    };
  }, [
    a,
    s,
    E,
    L,
    O,
    N,
    Q,
    H,
    de,
    h,
    c,
    o,
    f
  ]);
  const G = re ?? ve, ue = n.useMemo(() => T ? V && G.mode === "stage-a-preview" ? [] : G.warnings.filter(
    (b) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test(b)
  ) : G.warnings, [V, T, G.mode, G.warnings]), he = n.useMemo(() => {
    const { videoTracks: b, video: p, audio: Y, anyAudioSolo: ge, clipVolumeDb: Re } = ta(s.tracks), Te = Y.some((ye) => ye.mediaRef.kind !== "missing" && (Re[ye.id] ?? 0) > -120), Ae = !(ge && !b[0]?.solo) && p.some(
      (ye) => ye.mediaRef.kind !== "missing" && ye.mediaRef.metadata?.hasAudio === !0 && (Re[ye.id] ?? 0) > -120
    );
    return Te || Ae;
  }, [s.tracks]);
  n.useEffect(() => I?.onLocalFfmpegExportProgress?.(({ jobId: b, percent: p }) => {
    g.current?.id === b && Number.isFinite(p) && P((Y) => Y === null ? null : Math.max(Y, Math.min(p, 100)));
  }), [I]);
  const je = async () => {
    if (!(!v || U)) {
      se(!0), le("");
      try {
        T ? (await v(E, {
          localRender: Q,
          alphaMode: de ? "straight" : "none",
          outputDir: h,
          overlayAssets: c
        }), le("已生成离线导出方案。")) : await v(E);
      } catch {
        le("无法保存导出方案，请重试。");
      } finally {
        se(!1);
      }
    }
  }, Me = () => {
    g.current && (j(!0), g.current.abort.abort(), I?.cancelLocalFfmpegExport?.(g.current.id).catch(() => {
    }));
  }, d = async () => {
    if (!H || g.current || ie) return;
    const b = crypto.randomUUID(), p = new AbortController();
    g.current = { id: b, abort: p }, P(0), ae(void 0);
    try {
      const Y = {
        ...Q,
        container: A,
        videoCodec: C,
        outputFileName: Q.outputFileName,
        audioCodec: Q.audioCodec,
        width: s.settings.width,
        height: s.settings.height,
        fps: s.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, ge = c ?? await o?.(s, Y, { outputDir: h, signal: p.signal });
      p.signal.throwIfAborted(), ae(await H({
        jobId: b,
        project: s,
        spec: Y,
        overlayAssets: ge,
        includeSubtitles: O,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: pe && !!ee.missing.length,
        alphaMode: de ? "straight" : "none"
      }));
    } catch (Y) {
      ae(p.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: Y instanceof Error ? Y.message : "导出失败。" });
    } finally {
      g.current = void 0, P(null), j(!1);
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
                      ce.name,
                      " · ",
                      Ne,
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
                    Ce && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${H && ie ? "" : G.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: H && ie ? ee.pending ? "检查素材" : "待绑定素材" : G.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    _ && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: _,
                        disabled: D !== null,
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
                children: ya.map((b) => {
                  const p = b.format === E;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": p,
                      className: `btn ${p ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        u(b.format), le("");
                      },
                      disabled: D !== null || U,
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
                  E === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: L,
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
                          disabled: D !== null,
                          onChange: (b) => B(b.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    ee.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !ee.pending && !!ee.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        ee.missing.map((b) => b.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: pe,
                            disabled: D !== null,
                            onChange: (b) => me(b.target.checked ? s.revision : void 0)
                          }
                        ),
                        " ",
                        ee.draftLabel
                      ] })
                    ] })
                  ] }),
                  E === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: O,
                          onChange: (b) => B(b.target.checked)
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
                          onChange: (b) => z(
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
                  T && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ut,
                          value: A,
                          disabled: C === "prores_ks" || D !== null,
                          onChange: (b) => F(b.target.value === "mov" ? "mov" : "mp4"),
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
                          value: C,
                          disabled: D !== null,
                          onChange: (b) => M(
                            b.target.value
                          ),
                          children: Ga.map((b) => /* @__PURE__ */ e.jsx("option", { value: b.value, children: b.label }, b.value))
                        }
                      )
                    ] }),
                    C === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: Z,
                          disabled: D !== null,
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
              !T && G.metrics.map((b) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                b.label,
                ": ",
                b.value
              ] }, b.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                G.fileName
              ] })
            ] }),
            (T && !V || ue.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  T && !V && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  ue.map((b, p) => /* @__PURE__ */ e.jsx("div", { children: b }, p))
                ]
              }
            ),
            T && !he && /* @__PURE__ */ e.jsx(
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
            G.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: T ? "导出参数无效，请检查项目和所选格式。" : G.validationIssues.map((b, p) => /* @__PURE__ */ e.jsx("div", { children: b }, p))
              }
            ),
            !T && /* @__PURE__ */ e.jsx(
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
                children: G.content
              }
            ),
            H && D !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: D, max: 100 }),
              " ",
              D,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: q, onClick: Me, children: q ? "正在取消…" : "取消导出" })
            ] }),
            H && K && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: K.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
              I?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                I?.revealExportedFile?.(K.outputPath).catch((b) => {
                  ae({ ok: !1, code: "REVEAL_FAILED", message: b instanceof Error ? b.message : "无法显示导出文件。" });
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: ne ? /* @__PURE__ */ e.jsx("span", { role: "status", children: ne }) : T ? V ? "桌面端视频导出" : "离线导出方案" : `${G.title} (${G.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: H ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: ie || !G.validationValid || D !== null,
                      onClick: () => void d(),
                      children: [
                        "导出 ",
                        A.toUpperCase()
                      ]
                    }
                  ) : v && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !G.validationValid || U || Ce,
                      onClick: () => void je(),
                      children: T ? "生成离线导出方案" : `生成 ${E.toUpperCase()} 导出方案`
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
  locale: a,
  activeClip: t,
  playhead: l,
  applying: h = !1,
  statusMessage: c,
  onClose: o,
  onApplySurgicalEdit: f
}) {
  const [_, v] = n.useState("relight"), [I, E] = n.useState(""), [u, L] = n.useState("local_ffmpeg"), [S, O] = n.useState("warm_rim"), [B, N] = n.useState("push_in"), [z, C] = n.useState(null);
  if (n.useEffect(() => {
    if (!s) return;
    C(null);
    const P = (q) => {
      q.key === "Escape" && o();
    };
    return window.addEventListener("keydown", P), () => window.removeEventListener("keydown", P);
  }, [s, o]), !s) return null;
  const M = Math.max(1, l.rate || 24), Z = t ? ot(t.timelineStart) : 0, R = t ? ot(t.sourceRange.duration) : 0, w = Math.max(
    0,
    Math.min(R, ot(l) - Z)
  ), F = t?.takes ?? [], D = async () => {
    if (!t) {
      C(a === "zh-CN" ? "请先在时间轴选择一个视频片段。" : "Select a video clip first.");
      return;
    }
    const P = I.trim();
    if (!P) {
      C(a === "zh-CN" ? "请输入局部改片提示词。" : "Enter a surgical edit prompt.");
      return;
    }
    C(null), await f?.({
      clipId: t.id,
      timestampSec: Number((Math.round(w * M) / M).toFixed(3)),
      mode: _,
      prompt: P,
      provider: u,
      ..._ === "relight" ? { lightingPreset: S } : {},
      ..._ === "camera_move" || _ === "change_angle" ? { cameraMotionPreset: B } : {}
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
          onClick: (P) => P.stopPropagation(),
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
                /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, color: "#94a3b8", marginTop: 2 }, children: t ? `${t.name} · @ ${w.toFixed(2)}s · ${a === "zh-CN" ? "无损附加 Take（原片 0 改动）" : "Non-destructive Take"}` : a === "zh-CN" ? "未选中片段" : "No clip selected" })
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
            /* @__PURE__ */ e.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6 }, children: qa.map((P) => {
              const q = _ === P.id;
              return /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  "data-testid": `editing-room-mode-${P.id}`,
                  "aria-pressed": q,
                  onClick: () => v(P.id),
                  style: {
                    textAlign: "left",
                    padding: "7px 9px",
                    borderRadius: 8,
                    border: q ? "1px solid #38bdf8" : "1px solid rgba(51, 65, 85, 0.8)",
                    background: q ? "rgba(56, 189, 248, 0.16)" : "rgba(15, 23, 42, 0.7)",
                    color: q ? "#f8fafc" : "#cbd5e1",
                    cursor: "pointer",
                    fontSize: 12
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600 }, children: a === "zh-CN" ? P.labelZh : P.labelEn }),
                    /* @__PURE__ */ e.jsx("div", { style: { fontSize: 10.5, color: "#94a3b8", marginTop: 2 }, children: P.hintZh })
                  ]
                },
                P.id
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
                    onChange: (P) => L(P.target.value),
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
                    value: S,
                    onChange: (P) => O(P.target.value),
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
                    value: B,
                    onChange: (P) => N(P.target.value),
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
                value: I,
                onChange: (P) => E(P.target.value),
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
            (z || c) && /* @__PURE__ */ e.jsx(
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
                children: z || c
              }
            ),
            F.length > 0 && /* @__PURE__ */ e.jsxs("div", { "data-testid": "editing-room-takes-list", style: { fontSize: 11.5, color: "#94a3b8" }, children: [
              /* @__PURE__ */ e.jsx("div", { style: { fontWeight: 600, color: "#cbd5e1", marginBottom: 4 }, children: a === "zh-CN" ? `候选 Takes (${F.length})` : `Takes (${F.length})` }),
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: F.slice(-4).map((P) => /* @__PURE__ */ e.jsxs(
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
                    /* @__PURE__ */ e.jsx("span", { children: P.label }),
                    /* @__PURE__ */ e.jsx("span", { children: P.status })
                  ]
                },
                P.id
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
                  onClick: () => void D(),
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
const Ya = [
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
function Xa({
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
function Bs({
  open: s,
  locale: a,
  project: t,
  boundProjectPath: l = null,
  hostAdapter: h,
  initialTab: c = "brandkit",
  onClose: o,
  onApplyUpdatedProject: f,
  onRefreshResources: _
}) {
  const [v, I] = n.useState(c), [E, u] = n.useState(!1), [L, S] = n.useState(null), [O, B] = n.useState([]), [N, z] = n.useState(""), [C, M] = n.useState(""), [Z, R] = n.useState("create-identity"), [w, F] = n.useState("akina_studio"), [D, P] = n.useState("Inter"), [q, j] = n.useState("anamorphic_aperture_blade"), [U, se] = n.useState([]), [ne, le] = n.useState({}), [K, ae] = n.useState(() => t.name || "Akina Cinema Cut"), [g, T] = n.useState("4K Safe-Zone Edition"), [V, H] = n.useState("1080p"), [ee, X] = n.useState(3), [me, pe] = n.useState(["16:9", "9:16"]), [ie, A] = n.useState([]), [J, be] = n.useState({}), [ce, xe] = n.useState(""), [Ne, y] = n.useState(!0), [Q, de] = n.useState(null), ve = t.visualBible?.palette?.length ? t.visualBible.palette : ["#38BDF8", "#6366F1", "#F59E0B", "#0A0D14"];
  if (n.useEffect(() => {
    s && (I(c), S(null));
  }, [s, c]), n.useEffect(() => {
    if (!s) return;
    const d = (b) => {
      b.key === "Escape" && o();
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [s, o]), n.useEffect(() => {
    !s || !h || (v === "memory" && h.manageCreativeMemory && h.manageCreativeMemory({ action: "list" }).then((d) => {
      d.ok && Array.isArray(d.items) && B(d.items);
    }).catch(() => {
    }), v === "brandkit" && h.manageBrandkit && l && h.manageBrandkit({ action: "get_status", projectPath: l }).then((d) => {
      d.ok && Array.isArray(d.slots) && (se(d.slots), typeof d.brandkitId == "string" && F(d.brandkitId));
    }).catch(() => {
    }));
  }, [s, v, h, l]), !s) return null;
  const re = (d) => {
    pe((b) => b.includes(d) ? b.length > 1 ? b.filter((p) => p !== d) : b : [...b, d]);
  }, fe = async () => {
    if (!h?.manageCreativeMemory) {
      S(a === "zh-CN" ? "当前为离线预览模式（无桌面宿主连接）。" : "Offline preview mode.");
      return;
    }
    u(!0);
    try {
      const d = await h.manageCreativeMemory({ action: "list" });
      d.ok && Array.isArray(d.items) && (B(d.items), S(String(d.summaryZh || "已刷新共享记忆库。")));
    } finally {
      u(!1);
    }
  }, Ce = async () => {
    const d = N.trim();
    if (!d) {
      S("请输入角色名称。");
      return;
    }
    const b = d.toLowerCase().replace(/[^a-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || `soul_${Date.now()}`;
    if (!h?.manageCreativeMemory) {
      B((p) => [
        ...p,
        {
          entityType: "soul_character",
          id: b,
          record: { characterId: b, displayName: d, styleNotes: C.trim() }
        }
      ]), z(""), M(""), S(`已在本地预览暂存 Soul 角色 "${d}"。`);
      return;
    }
    u(!0);
    try {
      const p = await h.manageCreativeMemory({
        action: "upsert_soul_character",
        id: b,
        payload: {
          characterId: b,
          displayName: d,
          description: C.trim() || d,
          styleNotes: C.trim() || "Optical rim light, anti-plastic natural skin",
          referenceAssetPaths: [],
          colorAnchors: ve.slice(0, 3)
        }
      });
      S(String(p.summaryZh || p.messageZh || "已保存共享角色。")), p.ok && (z(""), M(""), await fe());
    } finally {
      u(!1);
    }
  }, Ee = async (d) => {
    if (!h?.manageCreativeMemory) {
      S(`预览模式：已标记继承 ${d.id}。`);
      return;
    }
    u(!0);
    try {
      const b = await h.manageCreativeMemory({
        action: "inherit_into_project",
        entityType: d.entityType,
        id: d.id,
        projectPath: l
      });
      b.ok && b.updatedProject && (f?.(b.updatedProject, `继承共享记忆 (${d.id})`), _?.()), S(String(b.summaryZh || b.messageZh || "继承完成。"));
    } finally {
      u(!1);
    }
  }, G = async () => {
    if (!h?.manageBrandkit) {
      S("已就绪 3 套 Akina 矢量标识候选预览。");
      return;
    }
    u(!0);
    try {
      const d = await h.manageBrandkit({
        action: "generate_svg_logo_candidates",
        projectPath: l,
        brandkitId: w,
        paletteHex: ve,
        persistToSharedMemory: !0
      });
      if (d.ok && Array.isArray(d.candidates)) {
        const b = {};
        for (const p of d.candidates)
          p.candidateId && p.svgMarkup && (b[p.candidateId] = p.svgMarkup);
        le(b);
      }
      S(String(d.summaryZh || d.messageZh || "已生成 3 套 Logo 候选。"));
    } finally {
      u(!1);
    }
  }, ue = async () => {
    if (!h?.manageBrandkit) {
      S(`预览模式：已选中标识方案 ${q}（${Z}）。`);
      return;
    }
    u(!0);
    try {
      const d = ne[q], b = await h.manageBrandkit({
        action: "init_or_update",
        projectPath: l,
        mode: Z,
        brandkitId: w,
        paletteHex: ve,
        typography: { headingFont: D, bodyFont: D, scale: "editorial_1.25", maxWeights: 2 },
        ...d ? { logoSvg: d } : {},
        persistToSharedMemory: !0
      });
      b.ok && Array.isArray(b.slots) && se(b.slots), b.ok && b.updatedProject && (f?.(b.updatedProject, `应用 BrandKit (${w})`), _?.()), S(String(b.summaryZh || b.messageZh || "BrandKit 更新完成。"));
    } finally {
      u(!1);
    }
  }, he = async () => {
    if (!K.trim()) {
      S("请输入封面主标题。");
      return;
    }
    if (!h?.generateCoverVariants) {
      S("当前为离线预览模式，请在桌面端生成真实 4K/1080p PNG 封面。");
      return;
    }
    u(!0);
    try {
      const d = await h.generateCoverVariants({
        projectPath: l,
        timelineId: t.activeTimelineId,
        variantCount: ee,
        aspectRatios: [...me],
        resolution: V,
        titleText: K.trim(),
        subtitleText: g.trim() || void 0,
        brandkitId: w,
        safeZoneCheck: !0
      });
      if (d.ok && Array.isArray(d.variants)) {
        const b = d.variants;
        if (A(b), h.resolveMediaPlaybackUrl) {
          const p = {};
          for (const Y of b)
            try {
              const ge = await h.resolveMediaPlaybackUrl(Y.filePath);
              typeof ge == "string" && ge && (p[Y.filePath] = ge);
            } catch {
            }
          be(p);
        }
      }
      d.ok && d.updatedProject && (f?.(d.updatedProject, `生成 ${V} 封面`), _?.()), S(String(d.summaryZh || d.messageZh || "封面生成完成。"));
    } finally {
      u(!1);
    }
  }, je = async () => {
    const d = ce.trim();
    if (!d) {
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
        url: d,
        projectPath: l,
        persistSku: !0,
        createTimelines: Ne,
        timelineModes: ["tv_spot", "product_showcase", "ugc_review", "explainer"]
      });
      if (b.ok) {
        const p = b.extracted ?? {};
        de({
          title: String(p.title || b.skuId || "SKU"),
          skuId: String(b.skuId || ""),
          hooks: Array.isArray(p.sellingHooks) ? p.sellingHooks : [],
          timelines: Array.isArray(b.createdTimelines) ? b.createdTimelines : []
        }), b.updatedProject && (f?.(b.updatedProject, `链接导品 (${String(b.skuId || "SKU")})`), _?.());
      }
      S(String(b.summaryZh || b.messageZh || "链接导品已完成。"));
    } finally {
      u(!1);
    }
  }, Me = [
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
          onClick: (d) => d.stopPropagation(),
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
            /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: Me.map((d) => {
              const b = v === d.id;
              return /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  "data-testid": `brandkit-tab-${d.id}`,
                  "aria-pressed": b,
                  onClick: () => I(d.id),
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
                  children: a === "zh-CN" ? d.labelZh : d.labelEn
                },
                d.id
              );
            }) }),
            L && /* @__PURE__ */ e.jsx(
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
                children: L
              }
            ),
            v === "memory" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-memory", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "memory-soul-name-input",
                    value: N,
                    onChange: (d) => z(d.target.value),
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
                    onChange: (d) => M(d.target.value),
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
                    disabled: E,
                    onClick: () => void Ce(),
                    children: a === "zh-CN" ? "存入共享库" : "Save Soul"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "memory-refresh-btn",
                    disabled: E,
                    onClick: () => void fe(),
                    children: a === "zh-CN" ? "刷新" : "Refresh"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: O.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12, color: "#94A3B8", padding: "12px 0" }, children: a === "zh-CN" ? "共享创意记忆库暂无条目，可上方新增角色或通过「链接导品」存入 SKU。" : "No shared creative memory items yet." }) : O.map((d) => {
                const b = String(d.record.displayName || d.record.name || d.record.brandkitId || d.id);
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    "data-testid": `memory-item-${d.id}`,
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
                          d.entityType,
                          " · ",
                          d.id
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `brandkit-inherit-btn-${d.id}`,
                          disabled: E,
                          onClick: () => void Ee(d),
                          children: a === "zh-CN" ? "一键继承到本工程" : "Inherit"
                        }
                      )
                    ]
                  },
                  `${d.entityType}:${d.id}`
                );
              }) })
            ] }),
            v === "brandkit" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-brandkit", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", alignItems: "center", gap: 6 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "构建模式" : "Mode" }),
                  /* @__PURE__ */ e.jsxs(
                    "select",
                    {
                      "data-testid": "brandkit-mode-select",
                      value: Z,
                      onChange: (d) => R(d.target.value),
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
                      value: w,
                      onChange: (d) => F(d.target.value),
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
                      value: D,
                      onChange: (d) => P(d.target.value),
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
                  children: Ya.map((d) => {
                    const b = q === d.candidateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-testid": `brandkit-logo-candidate-${d.candidateId}`,
                        "aria-pressed": b,
                        onClick: () => j(d.candidateId),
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
                          /* @__PURE__ */ e.jsx(Xa, { candidateId: d.candidateId, paletteHex: ve }),
                          /* @__PURE__ */ e.jsx("div", { style: { fontSize: 12.5, fontWeight: 700 }, children: a === "zh-CN" ? d.titleZh : d.titleEn }),
                          /* @__PURE__ */ e.jsx("div", { style: { fontSize: 10.5, color: "#94A3B8" }, children: d.subtitleZh })
                        ]
                      },
                      d.candidateId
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
                    disabled: E,
                    onClick: () => void G(),
                    children: a === "zh-CN" ? "导出 3 套 SVG 候选" : "Export 3 SVG Candidates"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "brandkit-apply-btn",
                    disabled: E,
                    onClick: () => void ue(),
                    children: a === "zh-CN" ? "应用 BrandKit DAG" : "Apply BrandKit DAG"
                  }
                )
              ] }),
              U.length > 0 && /* @__PURE__ */ e.jsx(
                "div",
                {
                  "data-testid": "brandkit-dag-slots",
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: 6,
                    fontSize: 11
                  },
                  children: U.map((d) => /* @__PURE__ */ e.jsxs(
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
                        /* @__PURE__ */ e.jsx("span", { children: d.slotName }),
                        /* @__PURE__ */ e.jsxs("span", { style: { color: d.status === "approved" ? "#34D399" : "#94A3B8" }, children: [
                          d.status,
                          " · ",
                          d.sha256.slice(0, 8)
                        ] })
                      ]
                    },
                    d.slotName
                  ))
                }
              )
            ] }),
            v === "covers" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-covers", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
                /* @__PURE__ */ e.jsxs("label", { style: { fontSize: 12, color: "#CBD5E1", display: "flex", flexDirection: "column", gap: 4 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "封面主标题" : "Title" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      "data-testid": "cover-title-input",
                      value: K,
                      onChange: (d) => ae(d.target.value),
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
                      onChange: (d) => T(d.target.value),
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
                  ["16:9", "9:16", "1:1", "4:5"].map((d) => {
                    const b = me.includes(d);
                    return /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        "data-testid": `cover-ratio-${d}`,
                        "aria-pressed": b,
                        onClick: () => re(d),
                        style: {
                          padding: "3px 8px",
                          borderRadius: 6,
                          border: b ? "1px solid #38BDF8" : "1px solid rgba(51, 65, 85, 0.8)",
                          background: b ? "rgba(56, 189, 248, 0.16)" : "transparent",
                          color: "#F8FAFC",
                          fontSize: 11.5,
                          cursor: "pointer"
                        },
                        children: d
                      },
                      d
                    );
                  })
                ] }),
                /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                  /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "清晰度" : "Resolution" }),
                  /* @__PURE__ */ e.jsxs(
                    "select",
                    {
                      "data-testid": "cover-resolution-select",
                      value: V,
                      onChange: (d) => H(d.target.value),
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
                      value: ee,
                      onChange: (d) => X(Number(d.target.value)),
                      style: {
                        background: "#1E293B",
                        color: "#F8FAFC",
                        border: "1px solid rgba(148, 163, 184, 0.3)",
                        borderRadius: 6,
                        padding: "4px 8px",
                        fontSize: 12
                      },
                      children: [1, 2, 3, 4, 5, 6].map((d) => /* @__PURE__ */ e.jsx("option", { value: d, children: d }, d))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "cover-workshop-generate-btn",
                    disabled: E,
                    onClick: () => void he(),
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
                  children: ie.map((d) => {
                    const b = J[d.filePath];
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
                              alt: `Cover v${d.variantIndex} ${d.aspectRatio}`,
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
                                d.width,
                                "×",
                                d.height
                              ]
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 11.5, fontWeight: 600 }, children: [
                            "v",
                            d.variantIndex,
                            " · ",
                            d.aspectRatio,
                            " · ",
                            d.width,
                            "×",
                            d.height
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 10.5, color: "#94A3B8" }, children: [
                            d.sourceMode,
                            " · ",
                            d.safeZoneCheck?.withinSafeZone ? "Safe-Zone OK" : ""
                          ] })
                        ]
                      },
                      d.filePath
                    );
                  })
                }
              )
            ] }),
            v === "url" && /* @__PURE__ */ e.jsxs("div", { "data-testid": "brandkit-panel-url", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    "data-testid": "url-importer-input",
                    value: ce,
                    onChange: (d) => xe(d.target.value),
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
                    disabled: E,
                    onClick: () => void je(),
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
                    checked: Ne,
                    onChange: (d) => y(d.target.checked)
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
                      Q.timelines.map((d) => d.name).join(" / ")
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
const bt = {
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
function Pt(s, a) {
  const t = a && Object.hasOwn(At, a) ? At[a] : void 0;
  return s === void 0 || s > 100 || !t ? "报价未知" : `$${s}/${t}`;
}
const Qa = [void 0, "video", "image", "audio", "3d"], st = { limit: 5, includePricing: !0 }, Ja = Object.entries(aa).map(([s, a]) => `$${a.toFixed(2)}/s ${s}`).join(" · ");
function Bt({ endpointId: s }) {
  const a = xt(s);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Ja }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        sa,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function es(s, a) {
  const t = a.endpointId;
  if (s.enabledModelIds.includes(t))
    return {
      enabledModelIds: s.enabledModelIds.filter((c) => c !== t),
      customFalEndpoints: s.customFalEndpoints.filter((c) => c.modelId !== t)
    };
  const l = Dt.some((c) => c.modelId === t) || s.customFalEndpoints.some((c) => c.modelId === t), h = {
    modelId: t,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: na(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...s.enabledModelIds, t],
    customFalEndpoints: l ? s.customFalEndpoints : [...s.customFalEndpoints, h]
  };
}
function ts({ search: s, modelPool: a, updateModelPool: t }) {
  const [l, h] = n.useState(""), [c, o] = n.useState(st), [f, _] = n.useState(() => ({
    result: rt(st),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: v } = f, [I, E] = n.useState(!1);
  return n.useEffect(() => {
    let u = !0;
    const L = s ?? rt;
    return E(!0), Promise.resolve().then(() => L(c)).catch(() => rt(c)).then((S) => {
      u && (_((O) => {
        const B = !!c.cursor && O.result.source === S.source, N = new Set(B ? O.visitedCursors : []);
        c.cursor && N.add(c.cursor);
        const z = new Map(B ? O.result.models.map((M) => [M.endpointId, M]) : []);
        for (const M of S.models.slice(0, c.limit ?? 10)) z.set(M.endpointId, M);
        const C = S.hasMore && S.nextCursor && !N.has(S.nextCursor) ? S.nextCursor : null;
        return {
          result: { ...S, models: [...z.values()], nextCursor: C, hasMore: C !== null },
          visitedCursors: N
        };
      }), E(!1));
    }), () => {
      u = !1;
    };
  }, [c, s]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (u) => {
      u.preventDefault(), o({ ...st, q: l.trim(), modality: c.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Qa.map((u) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${c.modality === u ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": c.modality === u,
          onClick: () => o({ ...st, q: l.trim(), modality: u }),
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
          onChange: (u) => h(u.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: I ? "正在搜索…" : v.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      v.models.map((u) => {
        const L = a.enabledModelIds.includes(u.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${u.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: u.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: u.endpointId, children: u.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: bt[u.modality] }),
            u.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: u.licenseType }),
            !xt(u.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Pt(u.unitPriceUsd, u.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Bt, { endpointId: u.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(es(a, u)),
              children: L ? "移出" : "加入并启用"
            }
          )
        ] }) }, u.endpointId);
      }),
      !I && v.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    v.hasMore && v.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: I,
        onClick: () => o({ ...c, cursor: v.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function as(s) {
  return s.ready ? "已就绪" : s.skillInstalled ? "仅 Skill 已装" : s.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function ss({ probe: s, copyText: a }) {
  const [t, l] = n.useState(0), [h, c] = n.useState(), [o, f] = n.useState();
  n.useEffect(() => {
    if (!s) return;
    let v = !0;
    return c(void 0), Promise.resolve().then(() => s()).then(
      (I) => {
        v && c(I.engines);
      },
      () => {
        v && c(null);
      }
    ), () => {
      v = !1;
    };
  }, [s, t]), n.useEffect(() => {
    if (!o) return;
    const v = setTimeout(() => f(void 0), 2e3);
    return () => clearTimeout(v);
  }, [o]);
  const _ = async (v) => {
    let I = !1;
    try {
      a ? I = await a(v) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(v), I = !0);
    } catch {
    }
    f({ copied: I });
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
          onClick: () => l((v) => v + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !s && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    s && h === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    ia.map((v) => {
      const I = s ? h?.find(({ engineId: E }) => E === v.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: v.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: v.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          s && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${I?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: I ? as(I) : h === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: v.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: v.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${v.engineId}`,
              "aria-label": `复制 ${v.displayName} 安装命令`,
              onClick: () => void _(v.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, v.engineId);
    }),
    !h?.some(({ ready: v }) => v) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: oa }),
    o && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${o.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: o.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const zt = [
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
}, pt = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", ns = 6e4, Rt = /* @__PURE__ */ new Set([
  "fal",
  "runway",
  "flux",
  "kling"
]);
function is(s, a) {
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
function os(s) {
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
function Us({
  open: s,
  locale: a,
  modelPoolConfig: t = ra,
  budgetGuard: l = Ot,
  costLedger: h = [],
  cycleSpentUsd: c,
  currentRunSpentUsd: o = 0,
  initialVaultRecords: f,
  initialEncryptionAvailable: _ = !1,
  onClose: v,
  onUpdateModelPool: I,
  onUpdateBudgetGuard: E,
  onListVaultSecrets: u,
  onSearchFalModels: L,
  onProbeExternalCodeVideoEngines: S,
  onCopyText: O,
  onUpsertVaultSecret: B,
  onDeleteVaultSecret: N,
  onVerifyVaultSecret: z,
  onFetchVaultProviderBalance: C,
  onVaultRecordsChange: M,
  onOpenOrcaDiagnostics: Z
}) {
  const [R, w] = n.useState("fal"), [F, D] = n.useState(f ?? []), [P, q] = n.useState(
    _
  ), [j, U] = n.useState(""), [se, ne] = n.useState(!1), [le, K] = n.useState({}), [ae, g] = n.useState(!1), [T, V] = n.useState(null), H = n.useRef(/* @__PURE__ */ new Set()), ee = n.useRef(F);
  ee.current = F;
  const X = n.useRef({}), me = n.useRef(
    /* @__PURE__ */ new Set()
  ), pe = n.useRef(!0), ie = n.useRef(M);
  ie.current = M;
  const A = !!(u && B), J = A && P;
  n.useEffect(() => (pe.current = !0, () => {
    pe.current = !1, me.current.clear();
  }), []);
  const be = (m) => {
    const W = (X.current[m] ?? 0) + 1;
    return X.current[m] = W, W;
  }, ce = (m, W) => {
    K((te) => {
      if (!!te[m] === W) return te;
      if (!W) {
        const oe = { ...te };
        return delete oe[m], oe;
      }
      return { ...te, [m]: !0 };
    });
  }, [xe, Ne] = n.useState(!1), [y, Q] = n.useState(""), [de, ve] = n.useState(""), [re, fe] = n.useState(
    "video"
  ), [Ce, Ee] = n.useState("0.28"), [G, ue] = n.useState(
    null
  ), [he, je] = n.useState(
    l.runCostCapUsd.toFixed(2)
  ), [Me, d] = n.useState(
    l.projectCostCapUsd.toFixed(2)
  ), [b, p] = n.useState(
    l.cycleCostCapUsd.toFixed(2)
  ), [Y, ge] = n.useState(
    l.cyclePeriod
  ), [Re, Te] = n.useState(null), [ke, Ae] = n.useState(
    t.allowAllProviderModels === !1
  ), ye = t.allowAllProviderModels !== !1;
  n.useEffect(() => {
    Ae(!ye);
  }, [ye]), n.useEffect(() => {
    je(l.runCostCapUsd.toFixed(2)), d(l.projectCostCapUsd.toFixed(2)), p(l.cycleCostCapUsd.toFixed(2)), ge(l.cyclePeriod);
  }, [
    l.runCostCapUsd,
    l.projectCostCapUsd,
    l.cycleCostCapUsd,
    l.cyclePeriod
  ]), n.useEffect(() => {
    if (!s) {
      g(!1), H.current.clear(), me.current.clear();
      for (const W of zt)
        be(W.id);
      K({});
      return;
    }
    if (!u) {
      g(!0);
      return;
    }
    let m = !0;
    return g(!1), u().then((W) => {
      m && (q(W.encryptionAvailable), D(W.records), ie.current?.(W.records));
    }).catch(() => {
    }).finally(() => {
      m && g(!0);
    }), () => {
      m = !1;
    };
  }, [s, u]);
  const we = (m, W) => {
    D((te) => {
      const oe = te.find((x) => x.providerId === m), Se = W(oe), r = Se ? [...te.filter((x) => x.providerId !== m), Se] : te.filter((x) => x.providerId !== m);
      return queueMicrotask(() => {
        ie.current?.(r);
      }), r;
    });
  }, Ue = F.find(
    (m) => m.providerId === R
  ), Ve = Ue?.verifyStatus ?? "", We = Ue?.lastVerifiedAtIso ?? "";
  n.useEffect(() => {
    if (!s || !ae || !C || !Rt.has(R) || me.current.has(R)) return;
    const m = ee.current.find(
      (x) => x.providerId === R
    );
    if (!m || m.verifyStatus !== "ok") return;
    const W = m.lastBalance?.checkedAtIso ? Date.parse(m.lastBalance.checkedAtIso) : Number.NaN;
    if (!!m.lastBalance && Number.isFinite(W) && Date.now() - W <= ns) return;
    const oe = `${R}:${m.lastVerifiedAtIso ?? ""}`;
    if (H.current.has(oe)) return;
    H.current.add(oe);
    const Se = R, r = be(Se);
    ce(Se, !0), Promise.resolve().then(() => C(Se)).then((x) => {
      if (!pe.current || X.current[Se] !== r)
        return;
      const $ = x.lastBalance ?? x.balance;
      we(Se, (i) => x.record ? x.record : i ? { ...i, lastBalance: $ } : null);
    }).catch(() => {
    }).finally(() => {
      pe.current && X.current[Se] === r && ce(Se, !1);
    });
  }, [
    s,
    ae,
    R,
    Ve,
    We,
    C
  ]);
  const Oe = n.useMemo(
    () => la(
      t.customFalEndpoints,
      Dt
    ),
    [t.customFalEndpoints]
  ), Ze = n.useMemo(
    () => da(h),
    [h]
  ), He = Math.max(c ?? 0, Ze), Pe = n.useMemo(
    () => ca({
      budgetGuard: l,
      runSpentUsd: o,
      projectSpentUsd: Ze,
      cycleSpentUsd: He
    }),
    [l, o, Ze, He]
  );
  if (!s) return null;
  const ze = F.find((m) => m.providerId === R) ?? null, qe = async () => {
    if (!u) return;
    const m = await u();
    q(m.encryptionAvailable), D(m.records), ie.current?.(m.records);
  }, Ye = async (m = R) => {
    if (!C || me.current.has(m)) return;
    me.current.add(m);
    const W = ee.current.find(
      (oe) => oe.providerId === m
    );
    W && H.current.add(
      `${m}:${W.lastVerifiedAtIso ?? ""}`
    );
    const te = be(m);
    ce(m, !0);
    try {
      const oe = await C(m);
      if (!pe.current || X.current[m] !== te)
        return;
      const Se = oe.lastBalance ?? oe.balance;
      we(m, (r) => oe.record ? oe.record : r ? { ...r, lastBalance: Se } : null);
    } catch {
    } finally {
      me.current.delete(m), pe.current && X.current[m] === te && ce(m, !1);
    }
  }, Xe = async () => {
    if (!J || !B) return;
    const m = j.trim();
    if (!m) {
      V("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    ne(!0), V(null);
    try {
      const W = await B({
        providerId: R,
        rawApiKey: m
      });
      U(""), V(W.messageZh), W.ok && W.record ? we(W.record.providerId, () => W.record) : await qe();
    } finally {
      ne(!1);
    }
  }, Qe = async () => {
    if (!z) {
      V("当前预览环境未连接连通性测试通道。");
      return;
    }
    ne(!0), V(null);
    try {
      const m = await z(R);
      V(m.messageZh);
      const W = m.record?.lastBalance ?? m.lastBalance;
      if (m.record) {
        const te = W ? { ...m.record, lastBalance: W } : m.record;
        we(te.providerId, () => te);
      } else
        await qe();
      m.ok && !W && C && Rt.has(R) && await Ye(R);
    } finally {
      ne(!1);
    }
  }, Le = async () => {
    if (N) {
      ne(!0), V(null);
      try {
        await N(R), we(R, () => null), U(""), V(`已清除 ${R} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        ne(!1);
      }
    }
  }, Ie = (m) => {
    const te = t.enabledModelIds.includes(m) ? t.enabledModelIds.filter((oe) => oe !== m) : [...t.enabledModelIds, m];
    I({ enabledModelIds: te });
  }, _e = () => {
    ue(null);
    const m = y.trim().toLowerCase();
    if (!ua(m)) {
      ue(
        `端点 ID 格式需为 ${pt}。`
      );
      return;
    }
    const W = Number(Ce);
    if (!Number.isFinite(W) || W < 0 || W > 100) {
      ue("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const te = ma.parse({
      modelId: m,
      displayName: de.trim() || `自定义 · ${m}`,
      modality: re,
      isCustomEndpoint: !0,
      supportsImageToVideo: re === "video",
      estimatedUnitCostUsd: W,
      typicalLatencySec: re === "video" ? 30 : 6,
      strengthTags: re === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), oe = [
      ...t.customFalEndpoints.filter(
        (r) => r.modelId !== te.modelId
      ),
      te
    ], Se = t.enabledModelIds.includes(te.modelId) ? t.enabledModelIds : [...t.enabledModelIds, te.modelId];
    I({
      customFalEndpoints: oe,
      enabledModelIds: Se
    }), Q(""), ve(""), Ne(!1);
  }, Je = (m) => {
    I(m === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : m === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, De = () => {
    const m = Number(he), W = Number(Me), te = Number(b), oe = pa.safeParse({
      ...l,
      runCostCapUsd: m,
      projectCostCapUsd: W,
      cycleCostCapUsd: te,
      cyclePeriod: Y,
      autoFallbackToAskOnCap: !0
    });
    if (!oe.success) {
      Te({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    E(oe.data), Te({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${oe.data.runCostCapUsd.toFixed(2)} / 工程 $${oe.data.projectCostCapUsd.toFixed(2)} / ${mt[oe.data.cyclePeriod]} $${oe.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ke = t.defaultDispatchMode === "single" ? "single" : t.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Fe = [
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
      labelZh: `周期累计额度（${mt[Pe.cyclePeriod]}）`,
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
              onClick: v,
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
                      children: A ? P ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                A && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: zt.map((m) => {
                    const W = F.find((te) => te.providerId === m.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": R === m.id,
                        "data-testid": `vault-provider-tab-${m.id}`,
                        className: `ovs-provider-tab ${R === m.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          w(m.id), U(""), V(null);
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
                    const m = is(
                      R,
                      ze
                    ), W = !!le[R], te = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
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
                          disabled: !C || se || W,
                          onClick: () => void Ye(),
                          children: "刷新余额"
                        }
                      )
                    ] });
                    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      ze ? /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-vault-stored-row",
                          "data-testid": `vault-stored-record-${ze.providerId}`,
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                              /* @__PURE__ */ e.jsx(
                                "code",
                                {
                                  className: "ovs-masked-key-preview",
                                  "data-testid": "vault-masked-preview",
                                  children: ze.maskedPreview
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: ze.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-status-cluster", children: [
                              (() => {
                                const oe = os(
                                  ze.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${oe.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: oe.text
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
                      ze?.lastBalance?.status === "permission_required" && m.hintZh && /* @__PURE__ */ e.jsx(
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
                        placeholder: R === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${R} API Key（硬件加密，永不写入工程文件）`,
                        value: j,
                        disabled: !J || se,
                        onChange: (m) => U(m.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !J || se,
                        onClick: () => void Xe(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !z || se,
                        onClick: () => void Qe(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !N || se || !ze,
                        onClick: () => void Le(),
                        children: "清除"
                      }
                    )
                  ] }),
                  T && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: T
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
                          onClick: () => I({ allowAllProviderModels: !0 }),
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
                          onClick: () => I({ allowAllProviderModels: !1 }),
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
                        onChange: (m) => I({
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
                          className: `ovs-mode-pill ${Ke === m.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Je(m.id),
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
                    open: ke,
                    onToggle: (m) => Ae(m.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        Oe.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Oe.map((m) => {
                        const W = xt(m.modelId), te = t.enabledModelIds.includes(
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
                                  onChange: () => Ie(m.modelId)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: m.displayName }),
                                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                                    bt[m.modality],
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
                                    Pt(
                                      m.unitPriceUsd ?? m.estimatedUnitCostUsd ?? void 0,
                                      m.pricingUnit?.trim().toLowerCase() ?? "generation"
                                    ),
                                    " ",
                                    "· ~",
                                    m.typicalLatencySec,
                                    "s"
                                  ] })
                                ] }),
                                /* @__PURE__ */ e.jsx(Bt, { endpointId: m.modelId })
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
                      "aria-label": `添加自定义模型：${pt}`,
                      onClick: () => {
                        Ne((m) => !m), ue(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ye ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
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
                          placeholder: pt,
                          value: y,
                          onChange: (m) => Q(m.target.value)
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
                          onChange: (m) => ve(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: re,
                          onChange: (m) => fe(m.target.value),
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
                          value: Ce,
                          onChange: (m) => Ee(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: _e,
                          children: "确认添加"
                        }
                      ),
                      G && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: G })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            ts,
            {
              search: L,
              modelPool: t,
              updateModelPool: I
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
                          className: `ovs-mode-pill ${Y === m ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => ge(m),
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
                        value: he,
                        onChange: (m) => je(m.target.value)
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
                        value: Me,
                        onChange: (m) => d(m.target.value)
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
                        onChange: (m) => p(m.target.value)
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
                Re && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Re.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Re.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Fe.map(({ key: m, labelZh: W, usage: te }) => {
                  const oe = Math.min(100, Math.round(te.ratio * 100));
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
                            style: { width: `${oe}%` }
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
          /* @__PURE__ */ e.jsx(ss, { probe: S, copyText: O }),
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
function Zs({
  open: s,
  locale: a,
  discoveredBots: t,
  defaultResponderBotId: l,
  probeDurationMs: h,
  refreshing: c = !1,
  statusMessage: o = null,
  statusTone: f = "info",
  handoffPromptText: _ = null,
  autoExpandPrompt: v = !1,
  hostOffline: I = !1,
  mcpInstallFailedBotIds: E,
  onClose: u,
  onRefresh: L,
  onAuthorizeBot: S,
  onEnsureBotVideoStudioMcp: O,
  onSetDefaultLead: B,
  onProposeNewBot: N,
  onCopyPrompt: z,
  onOpenRoleSoulEditor: C
}) {
  const [M, Z] = n.useState(!1), [R, w] = n.useState(!1), [F, D] = n.useState(v), [P, q] = n.useState(v);
  v && !P ? (q(!0), D(!0)) : !v && P && q(!1);
  const [j, U] = n.useState("idle"), [se, ne] = n.useState("VideoDirectorBot"), [le, K] = n.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  ), ae = n.useRef(/* @__PURE__ */ new Set()), [g, T] = n.useState(
    () => /* @__PURE__ */ new Set()
  ), [V, H] = n.useState(null);
  n.useEffect(() => {
    H(null);
  }, [o, s]);
  const ee = E instanceof Set ? E : new Set(E ?? []), X = (y) => {
    if (ae.current.has(y.botId))
      return;
    const Q = y.isRemoteHost && y.server?.serverTargetKind === "server" && y.server.on ? y.server.on : "local";
    if (!O) {
      S(y.botId, "bind", !0);
      return;
    }
    H(null), ae.current.add(y.botId), T(new Set(ae.current)), Promise.resolve(O(y.botId, Q)).catch((de) => {
      H(
        de instanceof Error && de.message ? de.message : "重装 MCP 失败"
      );
    }).finally(() => {
      ae.current.delete(y.botId), T(new Set(ae.current));
    });
  };
  if (n.useEffect(() => {
    U("idle");
  }, [_]), !s) return null;
  const me = Array.isArray(t) ? t : [], pe = me.filter((y) => y.origin === "orca_real_bot"), ie = pe.filter(
    (y) => y.linkState === "linked_ready" || y.linkState === "needs_mcp_setup"
  ), A = pe.filter(
    (y) => y.linkState === "capable_unbound"
  ), J = pe.filter(
    (y) => y.linkState === "unrelated_hidden"
  ), be = me.filter(
    (y) => y.origin === "builtin_local_perspective"
  ), ce = (y) => {
    y.preventDefault();
    const Q = se.trim(), de = le.trim();
    !Q || !de || (U("idle"), N(Q, de));
  }, xe = async () => {
    if (!_ || !z) return;
    let y = !1;
    try {
      y = !!await z(_);
    } catch {
      y = !1;
    }
    y ? U("copied") : (U("failed"), D(!0));
  }, Ne = (y) => {
    const Q = y.hostLabel ?? (y.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${y.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${y.botId}`,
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
                disabled: c,
                onClick: L,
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
                onClick: u,
                children: "×"
              }
            )
          ] })
        ] }),
        (V ?? o) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${V ? "error" : f}`,
            role: (V ? "error" : f) === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": V ? "error" : f,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: V ?? o }),
              _ && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": F,
                    onClick: () => D((y) => !y),
                    children: F ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                F && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: _
                    }
                  ),
                  z && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: j === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": j,
                      onClick: () => {
                        xe();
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: ie.length })
                ] }),
                ie.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: be.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ie.map((y) => {
                  const Q = y.botId === l, de = ee.has(y.botId), ve = I || y.linkState === "needs_mcp_setup" || de, re = g.has(y.botId), fe = y.linkState === "linked_ready" && !y.paused && !ve;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${y.botId}`,
                      "data-link-state": y.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${fe ? "dot-ok" : y.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: y.displayName }),
                              Ne(y),
                              Q && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              y.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              !ve && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-signal-tag",
                                  "data-testid": `manage-bot-mcp-ready-${y.botId}`,
                                  children: "视频工具 MCP 已自动就绪"
                                }
                              ),
                              ve && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-state-badge ovs-state-error",
                                  "data-testid": `manage-bot-mcp-failed-${y.botId}`,
                                  children: I ? "主机离线 · MCP 待重装" : "MCP 安装未就绪"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: y.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          y.linkState === "linked_ready" && !Q && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${y.botId}`,
                              onClick: () => B(y.botId),
                              children: "设为默认"
                            }
                          ),
                          ve && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-reinstall-mcp-${y.botId}`,
                              disabled: re,
                              onClick: () => X(y),
                              children: re ? "重装中…" : "重装 MCP"
                            }
                          ),
                          C && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${y.botId}`,
                              onClick: () => C(y.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${y.botId}`,
                              onClick: () => S(y.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    y.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: A.length })
                ] }),
                A.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: A.map((y) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${y.botId}`,
                    "data-link-state": y.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: y.displayName }),
                            Ne(y),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: y.signals.hasVideoStudioMcp ? "视频工具已就绪" : y.signals.installedOvsSkills.length > 0 ? `含 ${y.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: y.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${y.botId}`,
                          onClick: () => S(
                            y.botId,
                            "bind",
                            !0
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  y.botId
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
                    "aria-expanded": M,
                    onClick: () => Z((y) => !y),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        J.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: M ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                M && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: J.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : J.map((y) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${y.botId}`,
                        "data-link-state": y.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: y.displayName }),
                                Ne(y),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: y.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${y.botId}`,
                              onClick: () => S(y.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      y.botId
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
            onSubmit: ce,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: se,
                    onChange: (y) => ne(y.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: le,
                    onChange: (y) => K(y.target.value)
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
                    onClick: () => w(!1),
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
              onClick: () => w(!0),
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
const rs = Object.freeze([]), Tt = Object.freeze({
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
function ls(s) {
  return s.hasVideoStudioMcp || s.installedOvsSkills.length > 0 || !!s.soulCapabilityTag || s.linkState === "linked_ready" || s.linkState === "capable_unbound" || s.linkState === "needs_mcp_setup";
}
function ds(s) {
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
  const l = new Set(a), h = s.filter((c) => l.has(c.botId));
  return h.find((c) => c.hasVideoStudioMcp)?.botId ?? h[0]?.botId ?? a[0] ?? "";
}
function nt(s) {
  return s.filter((a) => !a.isRemoteHost && ls(a)).map((a) => a.botId);
}
function Vs({
  open: s,
  initialTab: a = "import-group",
  locale: t,
  provisioningMode: l,
  existingGroups: h,
  discoveredBots: c = rs,
  loadingGroups: o = !1,
  busy: f = !1,
  provisioningResult: _ = null,
  statusMessage: v = null,
  statusTone: I = "info",
  errorMessage: E = null,
  autoExpandPrompt: u = !1,
  onClose: L,
  onRefreshGroups: S,
  onImportGroup: O,
  onProvisionTemplate: B,
  onRefreshTemplateStatus: N,
  onCopyGuidedSetup: z
}) {
  const C = n.useMemo(
    () => h.filter((r) => r.groupKind !== "custom_bots"),
    [h]
  ), M = n.useMemo(() => {
    const r = /* @__PURE__ */ new Map();
    for (const x of c)
      x.origin === "orca_real_bot" && !r.has(x.botId) && r.set(x.botId, ds(x));
    for (const x of h)
      for (const $ of x.members)
        r.has($.botId) || r.set($.botId, $);
    return Array.from(r.values());
  }, [c, h]), Z = C.length > 0, R = C.find((r) => r.isVideoStudioCapable !== !1) ?? C[0] ?? null, [w, F] = n.useState(a), [D, P] = n.useState(
    () => Z ? "orca-group" : "custom-bots"
  ), [q, j] = n.useState(!1), [U, se] = n.useState("all"), [ne, le] = n.useState(
    () => R?.groupId ?? ""
  ), [K, ae] = n.useState(
    () => Z && R ? R.members.map((r) => r.botId) : nt(M)
  ), [g, T] = n.useState(() => {
    const r = Z && R ? R.members.map(($) => $.botId) : nt(M), x = Z && R ? R.members : M;
    return Be(x, r, "");
  }), [V, H] = n.useState(!1), [ee, X] = n.useState(""), [me, pe] = n.useState("ai-ad-4bot-crew"), ie = n.useMemo(
    () => et.find(
      (r) => r.templateId === me
    ) ?? et[0],
    [me]
  ), [A, J] = n.useState(
    ie.defaultGroupName
  ), [be, ce] = n.useState(""), [xe, Ne] = n.useState(
    () => ie.members.map((r) => r.roleKey)
  ), [y, Q] = n.useState(
    () => Object.fromEntries(
      ie.members.map((r) => [r.roleKey, r.defaultName])
    )
  ), [de, ve] = n.useState(
    () => ie.members.find((r) => r.isDefaultLead)?.roleKey ?? ie.members[0].roleKey
  ), [re, fe] = n.useState(!1), [Ce, Ee] = n.useState(u), [G, ue] = n.useState(u);
  u && !G ? (ue(!0), Ee(!0)) : !u && G && ue(!1);
  const [he, je] = n.useState(
    "idle"
  );
  n.useEffect(() => {
    s && (F(a), j(!1));
  }, [s, a]);
  const Me = n.useMemo(() => {
    const r = C.map(($) => `${$.groupId}:${$.members.map((i) => i.botId).join(",")}`).join("|"), x = M.map(($) => $.botId).join(",");
    return `${r}::${x}`;
  }, [C, M]);
  n.useEffect(() => {
    if (!q) {
      const r = C.length > 0 ? "orca-group" : "custom-bots";
      if (P(r), r === "orca-group") {
        const x = C.find(($) => $.groupId === ne) ?? C.find(($) => $.isVideoStudioCapable !== !1) ?? C[0];
        if (x) {
          le(x.groupId);
          const $ = x.members.map((i) => i.botId);
          ae($), T(
            (i) => Be(x.members, $, i)
          );
        }
      } else {
        const x = nt(M);
        ae(x), T(
          ($) => Be(M, x, $)
        );
      }
    }
  }, [Me, q]);
  const d = (r) => {
    const x = et.find(
      ($) => $.templateId === r
    );
    x && (pe(x.templateId), J(x.defaultGroupName), Ne(x.members.map(($) => $.roleKey)), Q(
      Object.fromEntries(x.members.map(($) => [$.roleKey, $.defaultName]))
    ), ve(
      x.members.find(($) => $.isDefaultLead)?.roleKey ?? x.members[0].roleKey
    ), je("idle"));
  }, b = (r) => {
    Ne((x) => {
      if (x.includes(r)) {
        if (x.length <= 1) return x;
        const $ = x.filter((i) => i !== r);
        return de === r && $[0] && ve($[0]), $;
      }
      return [...x, r];
    });
  };
  if (!s) return null;
  const p = C.filter(
    (r) => r.isVideoStudioCapable !== !1
  ), Y = C.filter(
    (r) => r.isVideoStudioCapable === !1
  ), ge = ee.trim().toLowerCase(), Re = ge ? Y.map((r) => ({
    ...r,
    members: r.members.filter(
      (x) => x.displayName.toLowerCase().includes(ge) || x.specialtySummary.toLowerCase().includes(ge)
    )
  })).filter(
    (r) => r.name.toLowerCase().includes(ge) || r.members.length > 0
  ) : Y, Te = p.length > 0 ? V ? [...p, ...Re] : p : V ? Re : [], ke = Te.find((r) => r.groupId === ne) ?? Te[0] ?? null, Ae = (r) => {
    if (j(!0), P(r), r === "custom-bots") {
      const x = nt(M);
      ae(x), T(Be(M, x, ""));
    } else if (ke) {
      const x = ke.members.map(($) => $.botId);
      ae(x), T(Be(ke.members, x, ""));
    }
  }, ye = (r) => {
    le(r.groupId);
    const x = r.members.map(($) => $.botId);
    ae(x), T(Be(r.members, x, ""));
  }, we = D === "orca-group" ? ke?.members ?? [] : M, Ue = D === "custom-bots" && U === "local" ? M.filter((r) => !r.isRemoteHost) : we, Ve = new Set(K), We = we.filter(
    (r) => Ve.has(r.botId)
  ), Oe = We.length, Ze = we.length, He = we.some((r) => !r.isRemoteHost), Pe = we.some((r) => r.isRemoteHost === !0), ze = He && Pe, qe = (r) => {
    ae((x) => {
      const $ = x.includes(r), i = $ ? x.filter((k) => k !== r) : [...x, r];
      return $ && g === r ? T(Be(we, i, "")) : !$ && !g && T(r), i;
    });
  }, Ye = (r) => {
    ae((x) => x.includes(r) ? x : [...x, r]), T(r);
  }, Xe = () => {
    const r = Ue.map((x) => x.botId);
    ae((x) => {
      const $ = Array.from(/* @__PURE__ */ new Set([...x, ...r]));
      return T(
        (i) => Be(we, $, i)
      ), $;
    });
  }, Qe = () => {
    ae([]), T("");
  }, Le = () => {
    const r = we.filter((x) => !x.isRemoteHost).map((x) => x.botId);
    ae(r), T(
      (x) => Be(we, r, x)
    );
  }, Ie = () => {
    if (Oe === 0) return;
    const r = We.map(($) => $.botId), x = g && r.includes(g) ? g : r[0] ?? null;
    if (D === "orca-group" && ke) {
      O({
        groupId: ke.groupId,
        groupName: ke.name,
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
  }, _e = () => {
    const r = {};
    for (const $ of xe) {
      const i = (y[$] ?? "").trim();
      i && (r[$] = i);
    }
    const x = be.trim();
    je("idle"), B({
      templateId: ie.templateId,
      groupName: A.trim() || ie.defaultGroupName,
      selectedRoleKeys: [...xe],
      memberNameOverrides: r,
      defaultLeadRoleKey: de,
      ...x ? { worktreeSelector: x } : {}
    });
  }, Je = () => {
    const r = ie.members.filter((x) => xe.includes(x.roleKey)).map((x) => ({
      roleKey: x.roleKey,
      requestedName: (y[x.roleKey] ?? x.defaultName).trim(),
      isDefaultLead: x.roleKey === de
    }));
    N({
      templateId: ie.templateId,
      groupName: A.trim() || ie.defaultGroupName,
      memberRequests: r
    });
  }, De = _?.botPromptText ?? _?.guidedGroupSetupPayload?.starterPromptZh ?? null, Ke = async () => {
    if (!De || !z) return;
    let r = !1;
    try {
      r = !!await z(De);
    } catch {
      r = !1;
    }
    r ? je("copied") : (je("failed"), Ee(!0));
  }, Fe = _?.memberStatuses ?? [], m = Fe.filter(
    (r) => r.state === "ready_linked" || r.state === "created_missing_mcp"
  ).length, W = Fe.length, te = C.length === 0 && M.length === 0, oe = f ? "正在接入本工程…" : D === "orca-group" && ke ? `导入「${ke.name}」（${Oe} 位成员）` : `接入已选 ${Oe} 位 Bot`, Se = (r) => /* @__PURE__ */ e.jsxs(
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
                onClick: Xe,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: Qe,
                children: "清空"
              }
            ),
            ze && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: Le,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Oe,
            " / ",
            Ze,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ue.map((x) => {
          const $ = Ve.has(x.botId), i = $ && x.botId === g, k = x.hostLabel ?? (x.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${$ ? "" : "ovs-bot-row-muted"}`,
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
                      checked: $,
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
                          children: k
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
                    className: `ovs-crown-btn ${i ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${x.botId}`,
                    "aria-pressed": i,
                    onClick: () => Ye(x.botId),
                    children: i ? "★ 默认负责人" : "☆ 设为默认"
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
              onClick: L,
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
              "aria-selected": w === "import-group",
              className: `ovs-wizard-tab-btn ${w === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => F("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": w === "create-template",
              className: `ovs-wizard-tab-btn ${w === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => F("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        v && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${I}`,
            role: I === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": I,
            children: v
          }
        ),
        E && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: E
          }
        ),
        w === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${D === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": D === "orca-group",
                          onClick: () => Ae("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${D === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": D === "custom-bots",
                          onClick: () => Ae("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  D === "orca-group" && Y.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    V && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: ee,
                        onChange: (r) => X(r.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": V,
                        onClick: () => H((r) => !r),
                        children: V ? "收起其他项目群组" : `展开其他项目群组 (${Y.length})`
                      }
                    )
                  ] }),
                  D === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${U === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": U === "local",
                            onClick: () => se("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${U === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": U === "all",
                            onClick: () => se("all"),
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
                        onClick: () => F("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : D === "orca-group" ? Te.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      M.length,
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
                    children: Te.map((r) => {
                      const x = ke?.groupId === r.groupId, $ = r.hostLabel ?? (r.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${x ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${r.groupId}`,
                          "aria-pressed": x,
                          onClick: () => ye(r),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: r.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${r.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${r.groupId}`,
                                    children: $
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  r.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: r.members.map((i) => i.displayName).join(" · ") })
                          ]
                        },
                        r.groupId
                      );
                    })
                  }
                ),
                ke && Se(`成员勾选：${ke.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || !ke || Oe === 0,
                    onClick: Ie,
                    children: oe
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                Se("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || Oe === 0,
                    onClick: Ie,
                    children: oe
                  }
                ) })
              ] })
            ]
          }
        ),
        w === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: et.map((r) => {
                    const x = r.templateId === ie.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${x ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${r.templateId}`,
                        "aria-pressed": x,
                        onClick: () => d(r.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: r.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              r.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: r.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: r.members.map(($) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: $.isDefaultLead ? `★ ${$.defaultName}` : $.defaultName }, $.roleKey)) })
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
                  "aria-expanded": re,
                  onClick: () => fe((r) => !r),
                  children: re ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              re && /* @__PURE__ */ e.jsxs(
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
                            value: A,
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
                            value: be,
                            onChange: (r) => ce(r.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ie.members.map((r) => {
                      const x = xe.includes(r.roleKey), $ = r.roleKey === de;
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
                                    value: y[r.roleKey] ?? r.defaultName,
                                    onChange: (i) => Q((k) => ({
                                      ...k,
                                      [r.roleKey]: i.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !x,
                                    className: `ovs-crown-btn ${$ ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${r.roleKey}`,
                                    onClick: () => ve(r.roleKey),
                                    children: $ ? "★ 默认" : "☆"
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
                    disabled: f || xe.length === 0,
                    onClick: _e,
                    children: f ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: f,
                    onClick: Je,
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
                            m,
                            " / ",
                            W
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Fe.map((r) => {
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
              De && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": Ce,
                    onClick: () => Ee((r) => !r),
                    children: Ce ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Ce && /* @__PURE__ */ e.jsxs(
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
                          className: he === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": he,
                          onClick: () => {
                            Ke();
                          },
                          children: he === "copied" ? "已重新复制 ✓" : he === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Hs({
  open: s,
  locale: a,
  initialTab: t = "soul",
  bots: l,
  activeBotId: h = null,
  environmentId: c = "local",
  initialSoulState: o = null,
  onClose: f,
  onReadLocalBotSoul: _,
  onSaveLocalBotSoul: v,
  onMutateBotTools: I,
  onCreateClientHostedTeam: E
}) {
  const [u, L] = n.useState(t), [S, O] = n.useState(
    h ?? l[0]?.botId ?? ""
  ), [B, N] = n.useState(
    o
  ), [z, C] = n.useState(
    o?.editableBody ?? ""
  ), [M, Z] = n.useState(
    o?.installedSkills ?? []
  ), [R, w] = n.useState(
    o?.hasVideoStudioMcp ?? !1
  ), [F, D] = n.useState(!1), [P, q] = n.useState(null), [j, U] = n.useState(null), [se, ne] = n.useState("OVS 创作团队"), [le, K] = n.useState("ovs-creative-team"), [ae, g] = n.useState("video-director"), [T, V] = n.useState("分镜导演"), [H, ee] = n.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (n.useEffect(() => {
    L(t);
  }, [t]), n.useEffect(() => {
    h && O(h);
  }, [h]), n.useEffect(() => {
    if (!(!s || u !== "soul" || !S || !_)) {
      if (o && o.botId === S) {
        N(o), C(o.editableBody), Z(o.installedSkills), w(o.hasVideoStudioMcp);
        return;
      }
      D(!0), U(null), _({ botId: S, environmentId: c }).then((A) => {
        N(A), C(A.editableBody), Z(A.installedSkills), w(A.hasVideoStudioMcp), !A.ok && A.error && U(A.error);
      }).catch((A) => {
        U(A instanceof Error ? A.message : String(A));
      }).finally(() => D(!1));
    }
  }, [s, u, S, c, _, o]), !s) return null;
  const X = tt(z), me = async (A) => {
    if (A.preventDefault(), U(null), q(null), X) {
      U(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (at(z) || yt(z)) {
      U(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!B || !v)) {
      D(!0);
      try {
        const J = await v({
          botId: B.botId,
          editableBody: z,
          expectedRedLinesSha256: B.redLinesSha256,
          enabledSkills: M
        });
        J.ok ? q(J.messageZh) : U(J.messageZh);
      } catch (J) {
        U(J instanceof Error ? J.message : String(J));
      } finally {
        D(!1);
      }
    }
  }, pe = async () => {
    if (!(!S || !I)) {
      D(!0), U(null), q(null);
      try {
        const J = await I({
          environmentId: c,
          botId: S,
          action: R ? "rm" : "add",
          toolName: "video-studio"
        });
        J.ok ? (w(J.hasVideoStudioMcp), q(J.messageZh)) : U(J.messageZh);
      } catch (A) {
        U(A instanceof Error ? A.message : String(A));
      } finally {
        D(!1);
      }
    }
  }, ie = async (A) => {
    if (A.preventDefault(), U(null), q(null), tt(se) || tt(T) || tt(H)) {
      U("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (at(se) || at(T) || at(H) || yt(H)) {
      U("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (E) {
      D(!0);
      try {
        const J = await E({
          teamId: le.trim(),
          teamName: se.trim(),
          environmentId: c,
          roles: [
            {
              roleSlug: ae.trim(),
              displayName: T.trim(),
              purpose: H.trim(),
              skills: jt.map((be) => be.skillId)
            }
          ]
        });
        J.ok ? q(J.messageZh) : U(J.error ?? J.messageZh);
      } catch (J) {
        U(J instanceof Error ? J.message : String(J));
      } finally {
        D(!1);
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
              onClick: f,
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
              onClick: () => L("soul"),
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
              onClick: () => L("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        P && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: P }),
        j && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: j }),
        u === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (A) => void me(A), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: S,
                onChange: (A) => O(A.target.value),
                children: l.map((A) => /* @__PURE__ */ e.jsxs("option", { value: A.botId, children: [
                  A.displayName,
                  " (",
                  A.botId,
                  ")"
                ] }, A.botId))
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
                disabled: F || !I,
                onClick: () => void pe(),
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
                value: z,
                onChange: (A) => C(A.target.value)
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
              /* @__PURE__ */ e.jsx("code", { children: B?.redLinesSha256.slice(0, 12) || "—" })
            ] }),
            /* @__PURE__ */ e.jsx("pre", { className: "ovs-guided-prompt-pre", children: B?.lockedRedLines || "（当前 SOUL.md 未声明 ## Red Lines 区块）" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-skills-grid", "data-testid": "soul-skills-toggles", children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Video Studio 技能开关" }),
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: jt.map((A) => {
              const J = M.includes(A.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: J,
                    onChange: (be) => {
                      Z(
                        (ce) => be.target.checked ? [.../* @__PURE__ */ new Set([...ce, A.skillId])] : ce.filter((xe) => xe !== A.skillId)
                      );
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: A.name })
              ] }, A.skillId);
            }) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "soul-save-btn",
              disabled: F || X || !B?.ok,
              children: F ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (A) => void ie(A), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: se,
                onChange: (A) => ne(A.target.value)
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
                value: le,
                onChange: (A) => K(A.target.value)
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
                value: ae,
                onChange: (A) => g(A.target.value)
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
                value: T,
                onChange: (A) => V(A.target.value)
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
                onChange: (A) => ee(A.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: F || !E,
              children: F ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function cs(s) {
  return ha[s === "director-bot" || s === "visual-grade-bot" || s === "audio-beat-bot" || s === "edit-export-bot" ? s : "director-bot"];
}
function Ks({
  open: s,
  locale: a,
  pendingPatches: t,
  pendingNeedsMeCards: l,
  activeExecutionPlan: h,
  conflictSessions: c,
  autoApprovePolicy: o,
  conflictAuditLog: f,
  rolledBackAuditIds: _,
  activeComparePatchId: v,
  activeCompareCandidateId: I,
  pendingNeedsMeDecisionIds: E,
  onClose: u,
  onAcceptPatch: L,
  onRejectPatch: S,
  onToggleComparePatch: O,
  onSelectNeedsMeOption: B,
  onFreeformNeedsMeReply: N,
  onToggleSplitCompareCandidate: z,
  onToggleAutoApprovePolicy: C,
  onRollbackConflictAudit: M
}) {
  if (!s) return null;
  const Z = new Set(_), R = [...f].reverse().find((w) => !Z.has(w.auditId));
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
            children: l.map((w) => {
              const F = w.conflictId ? c.find((D) => D.conflictId === w.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Na,
                {
                  locale: a,
                  card: w,
                  activePlan: h,
                  conflictSession: F,
                  autoApprovePolicy: o,
                  conflictAuditLog: f,
                  rolledBackAuditIds: _,
                  activeCompareCandidateId: I,
                  actionPending: !!E?.has(w.decisionId),
                  onSelectOption: B,
                  onFreeformReply: N,
                  onToggleSplitComparePatch: z,
                  onToggleAutoApprovePolicy: C,
                  onRollbackConflictAudit: M
                },
                w.decisionId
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
                  onClick: () => M(R.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        t.length === 0 && l.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: t.map((w) => {
          const F = cs(w.authorBotId), D = v === w.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${w.patchId}`,
              style: { borderLeftColor: F.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${F.colorHex}26`,
                        color: F.colorHex,
                        borderColor: `${F.colorHex}66`
                      },
                      children: F.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: w.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${w.patchId}`,
                      onClick: () => L(w.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${D ? "aio-btn-active" : ""}`,
                      onClick: () => O(w.patchId),
                      children: D ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => S(w.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            w.patchId
          );
        }) })
      ]
    }
  );
}
const us = /^ovs-media:\/\/local\/[a-f0-9]{48}$/;
function $t(s) {
  return typeof s == "string" && us.test(s);
}
const ms = [
  { id: "all", labelZh: "全部", labelEn: "All" },
  { id: "video", labelZh: "视频", labelEn: "Video" },
  { id: "image", labelZh: "图片", labelEn: "Image" },
  { id: "audio", labelZh: "音频", labelEn: "Audio" },
  { id: "3d_motion", labelZh: "3D / 动效", labelEn: "3D / Motion" },
  { id: "render", labelZh: "渲染成片", labelEn: "Renders" },
  { id: "reference", labelZh: "参考资产", labelEn: "References" }
];
function ht(s, a) {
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
function ps(s, a, t) {
  return a === "all" ? !0 : a === "video" ? s.mediaKind === "video" : a === "image" ? s.mediaKind === "image" : a === "audio" ? s.mediaKind === "audio" : a === "3d_motion" ? s.category === "3d_motion" || s.mediaKind === "3d" || s.mediaKind === "motion" || s.sourceTag === "blender" || s.sourceTag === "hyperframes" : a === "render" ? s.isRenderOutput || s.category === "render" : a === "reference" ? s.isReferenceAsset || s.category === "reference" || !!(t?.has(s.uri) || t?.has(s.filePath)) : !0;
}
function hs(s) {
  return s === void 0 || !Number.isFinite(s) ? "" : s < 1024 ? `${s} B` : s < 1024 * 1024 ? `${(s / 1024).toFixed(1)} KB` : `${(s / (1024 * 1024)).toFixed(1)} MB`;
}
function bs(s) {
  if (s === void 0 || !Number.isFinite(s) || s <= 0) return "";
  if (s < 60) return `${s.toFixed(1)}s`;
  const a = Math.floor(s / 60), t = Math.round(s % 60);
  return `${a}:${String(t).padStart(2, "0")}`;
}
const Gs = n.memo(function({
  open: a,
  locale: t,
  items: l,
  loading: h = !1,
  truncated: c = !1,
  errorMessage: o = null,
  assetReferenceUris: f,
  onToggleOpen: _,
  onClose: v,
  onRefresh: I,
  onImportMedia: E,
  onAddToTimeline: u,
  onSetAsReferenceAsset: L,
  onRevealInFinder: S
}) {
  if (typeof globalThis < "u") {
    const g = globalThis;
    g.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ = (g.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ ?? 0) + 1;
  }
  const [O, B] = n.useState(!1), [N, z] = n.useState("all"), [C, M] = n.useState(""), [Z, R] = n.useState("latest"), [w, F] = n.useState(
    null
  ), [D, P] = n.useState(null), q = n.useRef(null), j = n.useRef(null), U = n.useRef(null);
  n.useEffect(() => {
    if (!a) {
      F(null);
      return;
    }
    if (w) {
      const g = l.find((T) => T.id === w.id);
      g ? g !== w && F(g) : F(null);
    }
  }, [a, l, w]), n.useEffect(() => {
    if (!D) return;
    const g = setTimeout(() => P(null), 2600);
    return () => clearTimeout(g);
  }, [D]), n.useEffect(() => {
    if (!a || O || w || typeof document > "u")
      return;
    const g = (T) => {
      const V = T.target;
      V && (q.current?.contains(V) || j.current?.contains(V) || U.current?.contains(V) || v());
    };
    return document.addEventListener("pointerdown", g, !0), document.addEventListener("mousedown", g, !0), () => {
      document.removeEventListener("pointerdown", g, !0), document.removeEventListener("mousedown", g, !0);
    };
  }, [a, O, w, v]), n.useEffect(() => {
    if (!a || typeof window > "u") return;
    const g = (T) => {
      T.key === "Escape" && (T.preventDefault(), T.stopPropagation(), w ? F(null) : v());
    };
    return window.addEventListener("keydown", g, !0), () => window.removeEventListener("keydown", g, !0);
  }, [a, w, v]);
  const se = n.useMemo(() => {
    const g = C.trim().toLowerCase(), V = [...l.filter((H) => {
      if (!ps(H, N, f))
        return !1;
      if (!g) return !0;
      const ee = ht(H.sourceTag, t).toLowerCase();
      return [
        H.name,
        H.uri,
        H.filePath,
        ee,
        H.assetReferenceKind ?? "",
        ...H.usedInTimelineNames
      ].join(" ").toLowerCase().includes(g);
    })];
    return V.sort((H, ee) => {
      if (Z === "name")
        return H.name.localeCompare(ee.name, t);
      if (Z === "type") {
        const X = H.mediaKind.localeCompare(ee.mediaKind);
        return X !== 0 ? X : H.name.localeCompare(ee.name, t);
      }
      return ee.modifiedAtMs !== H.modifiedAtMs ? ee.modifiedAtMs - H.modifiedAtMs : H.name.localeCompare(ee.name, t);
    }), V;
  }, [l, N, f, C, Z, t]), ne = n.useCallback(
    async (g, T) => {
      if (T?.stopPropagation(), !u) return;
      const V = await u(g);
      P(
        V ? t === "zh-CN" ? `已将「${g.name}」添加到时间轴` : `Added "${g.name}" to timeline` : t === "zh-CN" ? `无法添加到时间轴：${g.name}` : `Could not add "${g.name}"`
      );
    },
    [u, t]
  ), le = n.useCallback(
    async (g, T) => {
      if (T?.stopPropagation(), !L) return;
      const V = await L(g);
      P(
        V ? t === "zh-CN" ? `已设为参考资产：${g.name}` : `Saved "${g.name}" as reference asset` : t === "zh-CN" ? `设置参考资产失败：${g.name}` : `Failed to set reference "${g.name}"`
      );
    },
    [L, t]
  ), K = n.useCallback(
    async (g, T) => {
      T?.stopPropagation(), !(!S || !g.canReveal || !g.filePath) && await S(g);
    },
    [S]
  ), ae = w && $t(w.playbackUrl) ? w.playbackUrl : null;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        ref: j,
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
        ref: q,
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
                se.length,
                "/",
                l.length,
                c ? "+" : ""
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-header-actions", children: [
              E && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact ovs-reslib-header-btn",
                  "data-testid": "resource-library-import",
                  onClick: E,
                  children: t === "zh-CN" ? "导入本地素材" : "Import Media"
                }
              ),
              I && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact ovs-reslib-header-btn",
                  "data-testid": "resource-library-refresh",
                  disabled: h,
                  onClick: I,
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
                  onClick: () => B((g) => !g),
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
                  onClick: v,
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
                onChange: (g) => M(g.target.value)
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
              children: ms.map((g) => {
                const T = N === g.id;
                return /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": T,
                    className: `ovs-reslib-cat-pill ${T ? "ovs-reslib-cat-pill-active" : ""}`,
                    "data-testid": `resource-category-${g.id}`,
                    onClick: () => z(g.id),
                    children: t === "zh-CN" ? g.labelZh : g.labelEn
                  },
                  g.id
                );
              })
            }
          ),
          (D || o) && /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-reslib-banner ${o ? "ovs-reslib-banner-error" : ""}`,
              "data-testid": "resource-library-status",
              children: o ?? D
            }
          ),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-grid", "data-testid": "resource-library-grid", children: se.length === 0 ? /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-reslib-empty",
              "data-testid": "resource-library-empty",
              children: h ? t === "zh-CN" ? "正在扫描项目资源…" : "Indexing project resources…" : t === "zh-CN" ? "暂无匹配素材，可点击「导入本地素材」或通过 AI 生成。" : "No matching resources found."
            }
          ) : se.map((g) => {
            const T = $t(g.playbackUrl) ? g.playbackUrl : null, V = g.isReferenceAsset || !!(f?.has(g.uri) || f?.has(g.filePath)), H = ht(g.sourceTag, t), ee = [
              bs(g.durationSec),
              g.width && g.height ? `${g.width}×${g.height}` : "",
              hs(g.sizeBytes)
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
                      onClick: () => F(g),
                      onKeyDown: (X) => {
                        (X.key === "Enter" || X.key === " ") && (X.preventDefault(), F(g));
                      },
                      children: [
                        g.mediaKind === "video" && T ? /* @__PURE__ */ e.jsx(
                          "video",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: T,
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
                        ) : g.mediaKind === "image" && T ? /* @__PURE__ */ e.jsx(
                          "img",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: T,
                            alt: g.name,
                            loading: "lazy"
                          }
                        ) : g.mediaKind === "audio" && T ? /* @__PURE__ */ e.jsxs(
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
                                  src: T
                                }
                              )
                            ]
                          }
                        ) : g.brandHexColors?.length ? /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-palette-swatches", children: g.brandHexColors.slice(0, 5).map((X) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "ovs-reslib-swatch",
                            style: { backgroundColor: X },
                            title: X
                          },
                          X
                        )) }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: g.mediaKind === "3d" ? "3D" : g.mediaKind.toUpperCase() }) }),
                        g.isRenderOutput && /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-corner-pill", children: t === "zh-CN" ? "成片" : "Render" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-card-body", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-title", title: g.name, children: g.name }),
                    ee.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-meta", children: ee.join(" · ") }),
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-badges", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-source",
                          "data-testid": "resource-source-badge",
                          children: H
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
                          onClick: (X) => void ne(g, X),
                          children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-set-reference",
                          disabled: !L,
                          onClick: (X) => void le(g, X),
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
                          onClick: (X) => void K(g, X),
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
    a && w && /* @__PURE__ */ e.jsx(
      "div",
      {
        ref: U,
        className: "ovs-reslib-lightbox-backdrop",
        "data-testid": "resource-library-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": w.name,
        onClick: () => F(null),
        children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-reslib-lightbox-card",
            onClick: (g) => g.stopPropagation(),
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-head", children: [
                /* @__PURE__ */ e.jsxs("div", { children: [
                  /* @__PURE__ */ e.jsx("h3", { className: "ovs-reslib-lightbox-title", children: w.name }),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-sub", children: [
                    ht(w.sourceTag, t),
                    w.usedInTimelineNames.length > 0 ? ` · ${w.usedInTimelineNames.join(" · ")}` : ""
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-close",
                    "aria-label": t === "zh-CN" ? "关闭预览" : "Close Lightbox",
                    onClick: () => F(null),
                    children: "✕"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-lightbox-stage", children: w.mediaKind === "video" && ae ? /* @__PURE__ */ e.jsx(
                "video",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: ae,
                  controls: !0,
                  autoPlay: !0,
                  muted: !0
                }
              ) : w.mediaKind === "image" && ae ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-reslib-lightbox-media",
                  src: ae,
                  alt: w.name
                }
              ) : w.mediaKind === "audio" && ae ? /* @__PURE__ */ e.jsx(
                "audio",
                {
                  className: "ovs-reslib-lightbox-audio",
                  src: ae,
                  controls: !0,
                  autoPlay: !0
                }
              ) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: w.uri }) }) }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-lightbox-foot", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "resource-lightbox-add-timeline",
                    disabled: !u || w.mediaKind !== "video" && w.mediaKind !== "image" && w.mediaKind !== "audio",
                    onClick: () => void ne(w),
                    children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-set-reference",
                    disabled: !L,
                    onClick: () => void le(w),
                    children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-reveal",
                    disabled: !S || !w.canReveal || !w.filePath,
                    onClick: () => void K(w),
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
  Es as A,
  Bs as B,
  Ms as C,
  ws as D,
  Fs as E,
  Ds as G,
  Ss as I,
  Ts as M,
  Os as O,
  Ks as P,
  Gs as R,
  Ls as S,
  Hs as T,
  It as W,
  zs as a,
  Rs as b,
  As as c,
  Is as d,
  Cs as e,
  ks as f,
  _s as g,
  $s as h,
  Ps as i,
  Us as j,
  Zs as k,
  Vs as l,
  Ka as m,
  Ns as n,
  ys as s
};
