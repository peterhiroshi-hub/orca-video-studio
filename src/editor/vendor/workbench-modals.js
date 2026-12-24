/* Bundled offline from IcestoneTech/video-studio-core@ddb4e268ce2c534baa27e187d740e54ccf19bc74 (@ovs/workbench-ui) */
import { AestheticEvaluationReportSchema as Bt, ah as Ut, SIM_RETRIEVAL_TOP_K as Vt, ai as Ht, aj as Kt, ak as Zt, a1 as xt, al as it, a9 as At, MATH_EXPLAINER_TEMPLATES as vt, am as Gt, x as qt, getMathExplainerTemplate as gt, an as Wt, ao as Yt, getProjectTimelines as Xt, getActiveTimelineId as Qt, y as Jt, ap as ea, aq as bt, ar as ta, as as ot, at as zt, au as aa, av as sa, aw as na, af as ia, ag as oa, a5 as ra, ax as la, ay as da, az as ca, aA as ua, aB as et, containsPlaintextApiCredential as tt, DEFAULT_BUILTIN_OVS_SKILLS as Nt, hasRedLinesHeading as at, hasUnclosedCodeFence as ft, _ as ma } from "./core-schema.js";
import { g as pa, G as rt, u as ha, c as ba, f as xa, b as va, a as ga, S as Na, N as fa } from "./workbench-components.js";
import { r as s, j as e } from "./react-vendor.js";
import { o as Dt, s as Re, a as jt, d as ja, n as ya } from "./zod-vendor.js";
import { o as lt, M as yt, P as Ct, j as kt, l as Ca, n as ka } from "./ovs-engines.js";
const St = [
  "字卡更克制靠边",
  "节奏加快多硬切",
  "压暗高光更有电影感",
  "增大动效视差张力"
], Sa = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i, wa = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
function Ia(a) {
  return Ut(a) || Sa.test(a);
}
const _a = Dt({
  timecode: Re().trim().min(1).max(40).optional(),
  label: Re().trim().min(1).max(240)
}).strict(), Ea = Dt({
  title: Re().trim().min(1).max(160),
  lutLabel: Re().trim().min(1).max(120).optional(),
  lutId: Re().trim().min(1).max(80).optional(),
  bpm: ya().finite().positive().max(300).optional(),
  pacing: Re().trim().min(1).max(120).optional(),
  budgetLabel: Re().trim().min(1).max(80).optional(),
  hook0to3s: Re().trim().min(1).max(400),
  midBeats: jt(ja([Re().trim().min(1).max(240), _a])).max(12).optional(),
  ctaEndcard: Re().trim().min(1).max(240).optional(),
  activeSimPreferences: jt(Re().trim().min(1).max(160)).max(5).optional(),
  scopeTag: Re().trim().min(1).max(80).optional()
}).strict();
function Ma(a) {
  let n;
  try {
    n = JSON.parse(a);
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
  }, c = Ea.safeParse(x);
  return c.success ? c.data : null;
}
function Ta(a) {
  if (typeof a != "string") return;
  const n = a.trim();
  return wa.test(n) ? n : void 0;
}
function dt(a, n) {
  if (typeof a != "string") return;
  const t = a.trim();
  return t.length > 0 && t.length <= n ? t : void 0;
}
function Oa(a) {
  let n;
  try {
    n = JSON.parse(a);
  } catch {
    return null;
  }
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const t = n, l = dt(
    t.contactSheetPngPath,
    4096
  ), x = Ta(
    t.contactSheetPreviewDataUrl ?? t.previewDataUrl
  ), c = dt(t.videoPath, 4096), r = dt(t.scopeTag, 80);
  let v = t;
  if (t.report && typeof t.report == "object" && !Array.isArray(t.report))
    v = t.report;
  else {
    const {
      contactSheetPngPath: g,
      contactSheetPreviewDataUrl: C,
      previewDataUrl: I,
      videoPath: u,
      scopeTag: z,
      ...O
    } = t;
    v = O;
  }
  const E = Bt.safeParse(v);
  return E.success ? {
    report: E.data,
    ...l ? { contactSheetPngPath: l } : {},
    ...x ? { contactSheetPreviewDataUrl: x } : {},
    ...c ? { videoPath: c } : {},
    ...r ? { scopeTag: r } : {}
  } : null;
}
const Ra = /^\s*```ovs-treatment\s*$/, $a = /^\s*```ovs-aesthetic-report\s*$/, Aa = /^\s*```\s*$/;
function xs(a) {
  const n = a.split(/\r\n?|\n/), t = [];
  let l = [];
  const x = () => {
    const r = l.join(`
`);
    l = [], r.trim().length > 0 && t.push({ kind: "markdown", text: r });
  };
  let c = 0;
  for (; c < n.length; ) {
    const r = n[c], v = Ra.test(r), E = !v && $a.test(r);
    if (!v && !E) {
      l.push(r), c += 1;
      continue;
    }
    const g = c, C = [];
    c += 1;
    let I = !1;
    for (; c < n.length; ) {
      if (Aa.test(n[c])) {
        I = !0, c += 1;
        break;
      }
      C.push(n[c]), c += 1;
    }
    if (!I) {
      l.push(...n.slice(g, c));
      continue;
    }
    const u = C.join(`
`);
    if (v) {
      const z = Ma(u);
      if (z) {
        x(), t.push({
          kind: "treatment",
          rawBlock: u,
          data: z
        });
        continue;
      }
    } else {
      const z = Oa(u);
      if (z) {
        x(), t.push({
          kind: "aesthetic-report",
          rawBlock: u,
          data: z
        });
        continue;
      }
    }
    l.push(...n.slice(g, c));
  }
  return x(), t;
}
function vs(a) {
  const n = a.filter((l) => l.status === "ADOPTED").slice(0, Vt);
  return n.length === 0 ? "" : `[OVS-Aesthetic-SIM]
${n.map(
    (l) => `- [${l.scopeTag}] ${l.actionableDirectiveZh}`
  ).join(`
`)}`;
}
function gs(a) {
  return Ht(a);
}
function Ns(a, n) {
  return Kt(a, n);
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
]), fs = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), js = Object.freeze([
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
function ys(a, n = 120, t = 48e3) {
  const l = Math.max(1, Math.min(30, a)), x = Math.max(60, Math.min(200, n)), c = Math.round(l * t), r = new Float32Array(c), v = Math.round(60 / x * t), E = Math.round(0.025 * t);
  for (let g = 0; g < c; g += v) {
    const C = Math.min(c, g + E);
    for (let I = g; I < C; I += 1) {
      const u = 1 - (I - g) / E, z = (I - g) / t;
      r[I] = 0.85 * u * Math.sin(2 * Math.PI * 120 * z);
    }
  }
  return r;
}
function za(a) {
  const n = Date.parse(a);
  if (!Number.isFinite(n)) return "";
  try {
    return new Date(n).toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return a.slice(0, 16);
  }
}
function Cs({
  open: a,
  locale: n,
  boundProjectPath: t,
  projects: l,
  loading: x,
  statusMessage: c,
  onClose: r,
  onOpenNativeDialog: v,
  onNewProject: E,
  onSaveProject: g,
  onOpenKnownProject: C
}) {
  const I = s.useRef(null);
  return s.useEffect(() => {
    if (!a || typeof window > "u" || typeof document > "u") return;
    const u = (O) => {
      O.key === "Escape" && (O.preventDefault(), O.stopPropagation(), r());
    }, z = (O) => {
      const R = O.target;
      R && (I.current?.contains(R) || R instanceof Element && R.closest('[data-testid="topbar-open-project-menu-btn"]') || r());
    };
    return window.addEventListener("keydown", u), document.addEventListener("mousedown", z), () => {
      window.removeEventListener("keydown", u), document.removeEventListener("mousedown", z);
    };
  }, [a, r]), a ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: I,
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
          v && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "project-menu-open-btn",
              onClick: () => {
                r(), v();
              },
              children: n === "zh-CN" ? "从本地打开已有工程… (Cmd+O)" : "Open Project… (Cmd+O)"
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
                children: n === "zh-CN" ? "新建空白工程" : "New Project"
              }
            ),
            g && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "project-menu-save-btn",
                onClick: () => {
                  g();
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
            const z = !!(t && u.filePath === t);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `aio-project-local-item ${z ? "aio-project-local-item-active" : ""}`,
                "data-testid": "project-menu-local-item",
                title: u.filePath,
                onClick: () => {
                  r(), C?.(u.filePath);
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-project-local-name", children: u.name }),
                    z && /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "当前" })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-project-local-meta", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      u.timelineCount,
                      " 条时间轴"
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { children: za(u.updatedAtIso) })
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
function ks({
  open: a,
  report: n,
  defaultScopeTag: t = "current-style",
  onClose: l,
  onSubmitTasteCorrection: x
}) {
  const [c, r] = s.useState(""), [v, E] = s.useState(
    "current_style"
  ), [g, C] = s.useState(!1), [I, u] = s.useState(null), [z, O] = s.useState(null);
  if (!a) return null;
  const R = v === "global" ? "global" : t.trim() || "current-style", B = (T) => {
    const y = !!I;
    u(null), O(null), r((S) => {
      const H = S.trim();
      if (y || !H || St.includes(H))
        return T;
      const M = `${H}；${T}`;
      return M.length <= 140 ? M : T;
    });
  }, f = async (T) => {
    T.preventDefault(), u(null), O(null);
    const y = c.trim();
    if (!y) {
      u("请输入一句品味纠偏建议，或点击上方快捷标签。");
      return;
    }
    if (y.length > 140) {
      u("纠偏指令请控制在 140 字以内。");
      return;
    }
    if (Ia(y)) {
      u("检测到疑似明文密钥或私钥片段，已拦截写入团队经验库。");
      return;
    }
    C(!0);
    try {
      const S = await x({
        directive: y,
        scopeMode: v,
        scopeTag: R,
        report: n
      });
      if (S && !S.ok) {
        u("未能写入团队品味经验库，请稍后重试。");
        return;
      }
      O("已沉淀到团队品味经验并派发局部返修"), r("");
    } catch (S) {
      u(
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
            onClick: () => B(T),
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
              disabled: g,
              onChange: (T) => {
                r(T.target.value), I && u(null), z && O(null);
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
                  checked: v === "global",
                  onChange: () => E("global")
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "设为团队全局默认品味" })
            ] })
          ] }),
          I && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", "data-testid": "taste-correction-error", children: I }),
          z && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-success", role: "status", "data-testid": "taste-correction-success", children: z }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-submit-row", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "taste-correction-submit",
              disabled: g,
              children: g ? "正在沉淀并派发…" : "沉淀经验并立即返修"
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
], Pa = [
  "fal",
  "runway",
  "flux",
  "kling",
  "veo",
  "comfyui"
];
function La(a) {
  for (const n of Pa) {
    const t = a.find((l) => l.providerId === n);
    if (t?.lastBalance && (t.lastBalance.status === "available" || t.lastBalance.status === "permission_required"))
      return t;
  }
  return null;
}
function Fa(a, n) {
  if (n.status === "available" && n.unit === "usd" && n.amount !== void 0) {
    const t = n.amount < 0 ? "-" : "";
    return `${a} 账户余额：${t}$${Math.abs(n.amount).toFixed(2)}`;
  }
  return `${a} 账户余额：${n.formattedLabel}`;
}
function Ss({
  open: a,
  locale: n,
  permissionMode: t,
  budgetGuard: l,
  projectSpentUsd: x,
  costLedger: c,
  vaultRecords: r = [],
  onRefreshProviderBalance: v,
  onChangePermissionMode: E,
  onUpdateBudgetCap: g,
  onOpenModelSettings: C
}) {
  const [I, u] = s.useState(
    () => l.projectCostCapUsd.toFixed(2)
  ), [z, O] = s.useState(
    () => l.runCostCapUsd.toFixed(2)
  ), [R, B] = s.useState(null), [f, T] = s.useState(!1), y = s.useRef(!1), S = s.useRef(0), H = s.useRef(!0);
  if (s.useEffect(() => (H.current = !0, () => {
    H.current = !1, y.current = !1, S.current += 1;
  }), []), s.useEffect(() => {
    u(l.projectCostCapUsd.toFixed(2)), O(l.runCostCapUsd.toFixed(2)), B(null), a || (y.current = !1, S.current += 1, T(!1));
  }, [a, l.projectCostCapUsd, l.runCostCapUsd]), !a) return null;
  const M = Zt(l), k = Math.max(0.01, l.projectCostCapUsd), L = M ? 0 : Math.min(100, Math.round(x / k * 100)), D = `$${x.toFixed(2)}/$${Number.isInteger(l.projectCostCapUsd) ? l.projectCostCapUsd.toFixed(0) : l.projectCostCapUsd.toFixed(2)}`, re = () => {
    if (!g) return;
    const N = I.trim(), P = z.trim(), te = N === "" ? Number.NaN : Number(N), ne = P === "" ? Number.NaN : Number(P);
    if (!Number.isFinite(te) || !Number.isFinite(ne) || te < 0 || te > 1e5 || ne < 0 || ne > 100) {
      B(
        n === "zh-CN" ? "请输入有效金额（单次 $0–$100，工程 $0–$100,000）。" : "Enter valid USD caps (run $0-$100, project $0-$100,000)."
      );
      return;
    }
    let le = it(ne, "runCostCapUsd"), K = it(te, "projectCostCapUsd");
    const Y = l.projectCostCapUsd <= 0 || l.runCostCapUsd <= 0, p = K < l.projectCostCapUsd - 1e-12, _ = Math.abs(le - l.runCostCapUsd) <= 1e-12;
    Y && K > l.projectCostCapUsd + 1e-12 && K > 0 && _ && le <= 0 ? le = it(
      Math.min(At.runCostCapUsd, K),
      "runCostCapUsd"
    ) : le > K + 1e-12 && (p && _ ? le = K : K = le), B(null), u(K.toFixed(2)), O(le.toFixed(2)), g(le, K);
  }, Q = La(r);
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
          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: M ? n === "zh-CN" ? `单次上限 $0.00 · 工程 ${D}（$0 纯本地）` : `Run $0.00 · Project ${D} ($0 Local)` : `单次上限 $${l.runCostCapUsd.toFixed(2)} · 工程 ${D}` })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: Da.map((N) => {
          const P = t === N.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": P,
              className: `aio-chip-btn ${P ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${N.mode}`,
              title: N.descZh,
              onMouseDown: (te) => te.preventDefault(),
              onClick: () => E?.(N.mode),
              children: n === "zh-CN" ? N.labelZh : N.labelEn
            },
            N.mode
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
        Q && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-guardrail-balance-strip",
            "data-testid": "guardrail-provider-balance",
            title: Q.lastBalance.hintZh,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-guardrail-balance-text", children: Fa(
                Q.providerId,
                Q.lastBalance
              ) }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "aio-chip-btn ovs-guardrail-balance-refresh-btn",
                  "data-testid": "guardrail-refresh-balance-btn",
                  disabled: f || !v,
                  onMouseDown: (N) => N.preventDefault(),
                  onClick: () => {
                    if (!v || y.current) return;
                    y.current = !0;
                    const N = ++S.current;
                    T(!0), (async () => {
                      try {
                        await v(Q.providerId);
                      } catch {
                      } finally {
                        S.current === N && (y.current = !1, H.current && T(!1));
                      }
                    })();
                  },
                  children: f ? "刷新中" : "刷新"
                }
              )
            ]
          }
        ),
        g && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${M ? "aio-btn-active" : ""}`,
                "data-testid": "guardrail-preset-local-only",
                onMouseDown: (N) => N.preventDefault(),
                onClick: () => {
                  B(null), g(0, 0);
                },
                children: n === "zh-CN" ? "$0 纯本地" : "$0 Local"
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
                onMouseDown: (P) => P.preventDefault(),
                onClick: () => {
                  B(null), g(N.run, N.proj);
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
                  value: I,
                  onChange: (N) => {
                    u(N.target.value), R && B(null);
                  },
                  onKeyDown: (N) => {
                    N.key === "Enter" && (N.preventDefault(), N.stopPropagation(), re());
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
                  value: z,
                  onChange: (N) => {
                    O(N.target.value), R && B(null);
                  },
                  onKeyDown: (N) => {
                    N.key === "Enter" && (N.preventDefault(), N.stopPropagation(), re());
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
                onClick: re,
                children: n === "zh-CN" ? "应用" : "Apply"
              }
            )
          ] }),
          R && /* @__PURE__ */ e.jsx("div", { role: "alert", className: "aio-guardrail-alert", "data-testid": "guardrail-custom-cap-error", children: R })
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
  open: a,
  locale: n,
  orcaConnected: t,
  loadingEngines: l = !1,
  loadingModels: x = !1,
  engines: c,
  models: r,
  selectedAgentId: v,
  selectedModelId: E,
  selectedEffort: g,
  hasActiveSession: C,
  onSelectEngine: I,
  onSelectModel: u,
  onSelectEffort: z
}) {
  if (!a) return null;
  const O = !t || c.length === 0, R = r.find((f) => f.modelId === E) ?? r.find((f) => f.isDefault) ?? r[0] ?? null, B = !!(R && R.effortsKnown !== !1 && R.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: O ? /* @__PURE__ */ e.jsxs(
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: c.map((f) => {
          const T = f.agentId === v;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": T,
              className: `aio-chip-btn ${T ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${f.agentId}`,
              onMouseDown: (y) => y.preventDefault(),
              onClick: () => I(f.agentId),
              children: f.displayName
            },
            f.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: n === "zh-CN" ? "可用模型" : "MODELS" }),
        x ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : r.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: r.map((f) => {
          const T = f.modelId === R?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": T,
              className: `ovs-harness-menu-item ${T ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${f.modelId}`,
              onMouseDown: (y) => y.preventDefault(),
              onClick: () => u(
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
        B && R && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: n === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: R.efforts.map((f) => {
            const T = (g ?? R.defaultEffort) === f;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${T ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${f}`,
                onMouseDown: (y) => y.preventDefault(),
                onClick: () => z(f),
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
  open: a,
  locale: n,
  onPickAttachment: t,
  onTriggerMention: l,
  onTriggerSlash: x,
  onTriggerSkills: c
}) {
  return a ? /* @__PURE__ */ e.jsxs(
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
            onClick: c,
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
function _s({
  open: a,
  locale: n,
  members: t,
  defaultResponderBotId: l,
  mentionOnly: x,
  onSelectResponder: c,
  onSelectMentionOnly: r
}) {
  return a ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-replies-popover",
      "data-testid": "composer-replies-popover",
      role: "listbox",
      "aria-label": n === "zh-CN" ? "选择默认回复成员" : "Default Responder",
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: n === "zh-CN" ? "默认接单成员" : "DEFAULT RESPONDER" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: t.map((v) => {
          const E = !x && v.botId === l;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": E,
              className: `ovs-harness-menu-item ${E ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${v.botId}`,
              onMouseDown: (g) => g.preventDefault(),
              onClick: () => c(v.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  E ? "✓ " : "",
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
function Es({
  open: a,
  locale: n,
  memberName: t,
  environments: l,
  activeEnvironmentId: x,
  sessions: c,
  activeSessionId: r,
  loading: v = !1,
  onClose: E,
  onSelectEnvironment: g,
  onSelectSession: C,
  onCreateNewSession: I,
  onRenameSession: u
}) {
  const [z, O] = s.useState(null), [R, B] = s.useState("");
  return a ? /* @__PURE__ */ e.jsxs(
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
                onMouseDown: (f) => f.preventDefault(),
                onClick: I,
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
        l.length > 0 && g && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: l.map((f) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${f.id === x ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${f.id}`,
              disabled: !f.reachable,
              onMouseDown: (T) => T.preventDefault(),
              onClick: () => g(f.id),
              children: [
                "🖥 ",
                f.label
              ]
            },
            f.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        v ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: c.map((f) => {
          const T = f.sessionId === r, y = f.isGroupReadonlyProxy || f.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${T ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${f.sessionId}`,
              children: z === f.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${f.sessionId}`,
                    value: R,
                    onChange: (S) => B(S.target.value),
                    onKeyDown: (S) => {
                      if (S.key === "Enter") {
                        S.preventDefault();
                        const H = R.trim();
                        H && u(f.sessionId, H), O(null);
                      } else S.key === "Escape" && (S.preventDefault(), O(null));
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
                      const S = R.trim();
                      S && u(f.sessionId, S), O(null);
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
                      O(f.sessionId), B(f.title);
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
const Ms = s.memo(function({
  generationCard: n,
  locale: t,
  open: l,
  connectedMemberCount: x = 0,
  project: c,
  activeClip: r,
  activeGraph: v,
  luts: E,
  onToggleOpen: g,
  onUpdateColorGrade: C,
  onUpdateLut3d: I,
  onUpdateAudioMix: u,
  onSnapCutsToBeats: z,
  onApplyMotionTemplate: O,
  onSetClipTransition: R,
  onApplyCommercialMotion: B,
  onClearCommercialMotion: f,
  onApplyMotion3D: T,
  onClearMotion3D: y,
  onApplyProgrammaticMotion: S,
  onClearProgrammaticMotion: H,
  manimProbe: M = null,
  onApplyMathExplainer: k,
  onClearMathExplainer: L,
  onUpdateSubtitleCue: D,
  onUpdateVisualBible: re
}) {
  const [Q, N] = s.useState(
    wt[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [P, te] = s.useState("in"), [ne, le] = s.useState("circleopen"), [K, Y] = s.useState(0.6), [p, _] = s.useState("kinetic_title"), [U, F] = s.useState(
    lt[0].defaultParams.title
  ), [X, W] = s.useState(
    lt[0].defaultParams.subtitle
  ), [ue, me] = s.useState(320), [ae, w] = s.useState("#38BDF8"), G = yt[0], [pe, he] = s.useState(G.id), [be, ke] = s.useState(
    G.defaultScene.headline
  ), [b, J] = s.useState(
    G.defaultScene.subtitle
  ), [ie, je] = s.useState(
    G.defaultScene.accentColor
  ), [se, ye] = s.useState(
    G.defaultScene.cameraOrbitDeg
  ), [ee, ce] = s.useState(
    G.defaultPostprocessing
  ), oe = Ct[0], [we, ve] = s.useState(oe.id), [ge, Ee] = s.useState(
    oe.defaultParams.title
  ), [$e, $] = s.useState(
    oe.defaultParams.subtitle
  ), [h, Z] = s.useState(oe.defaultParams.bpm), [xe, Me] = s.useState(
    oe.defaultParams.accentColor
  ), _e = vt[0], [Ne, Ae] = s.useState(_e.id), [fe, Ce] = s.useState(
    _e.defaultScene.title
  ), [He, We] = s.useState(
    _e.defaultScene.subtitle
  ), [Ke, Te] = s.useState(
    _e.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Fe, Ze] = s.useState(
    _e.defaultScene.accentColor
  ), Be = (i) => {
    Ae(i);
    const j = gt(i);
    Ce(j.defaultScene.title), We(j.defaultScene.subtitle), Te(
      j.defaultScene.equations[0] ?? j.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Ze(j.defaultScene.accentColor);
  }, Oe = (i) => {
    he(i);
    const j = kt(i);
    ke(j.defaultScene.headline), J(j.defaultScene.subtitle), je(j.defaultScene.accentColor), ye(j.defaultScene.cameraOrbitDeg), ce(j.defaultPostprocessing);
  }, Ye = (i) => {
    ve(i);
    const j = ka(i);
    Ee(j.defaultParams.title), $(j.defaultParams.subtitle), Z(j.defaultParams.bpm), Me(j.defaultParams.accentColor);
  }, Xe = (i) => {
    _(i);
    const j = Ca(i);
    F(j.defaultParams.title), W(j.defaultParams.subtitle), me(j.defaultParams.kpiValue), w(j.defaultParams.accentColor);
  }, ze = v?.nodes.find((i) => i.kind === "color_grade"), Ie = v?.nodes.find((i) => i.kind === "lut_3d"), Se = ze && ze.kind === "color_grade" ? ze.params : Gt, Qe = pa(E), Ue = c.audioMixSpec, Ge = Ue && Ue.targetLufs <= -15 ? -16 : -14, De = Ue?.ducking.enabled ?? !0, Ve = Ue?.ducking.attenuationDb ?? -8, Pe = c.tracks.find((i) => i.kind === "subtitle"), d = Pe?.clips[0] ?? null, V = d?.subtitleCues[0] ?? null, q = (i) => {
    !v || !ze || ze.kind !== "color_grade" || C(v.id, ze.id, {
      ...Se,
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
            onClick: g,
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
                ["notes", "prompt"].map((i) => typeof r.metadata?.[i] == "string" ? /* @__PURE__ */ e.jsx("p", { children: r.metadata[i] }, i) : null)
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
                      onClick: () => re?.({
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
                c.visualBible?.palette && c.visualBible.palette.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-visual-bible-swatches", children: c.visualBible.palette.map((i, j) => /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "ovs-visual-bible-swatch",
                    title: i,
                    style: { background: i }
                  },
                  `${i}_${j}`
                )) })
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
                      onChange: (i) => q({ exposure: Number(i.target.value) })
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
                      onChange: (i) => q({ contrast: Number(i.target.value) })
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
                      onChange: (i) => q({ saturation: Number(i.target.value) })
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
                      onChange: (i) => q({ temperature: Number(i.target.value) })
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
                      onChange: (i) => {
                        const j = Number(i.target.value);
                        q({ lift: [j, j, j] });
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
                      onChange: (i) => {
                        const j = Number(i.target.value);
                        q({ gamma: [j, j, j] });
                      }
                    }
                  )
                ] }),
                Ie && Ie.kind === "lut_3d" && v && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Ie.params.lutId ?? "__none__",
                        onChange: (i) => I(
                          v.id,
                          Ie.id,
                          i.target.value === "__none__" ? null : i.target.value,
                          Ie.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Qe.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.id, children: i.title }, i.id))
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
                        onChange: (i) => I(
                          v.id,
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
                      className: `btn btn-secondary btn-compact ${Ge === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-14, De, Ve),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ge === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => u(-16, De, Ve),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: De,
                      onChange: (i) => u(
                        Ge,
                        i.target.checked,
                        Ve
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Ve,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: z,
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
                            className: `btn btn-secondary btn-compact ${P === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => te("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${P === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => te("out"),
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
                            value: ne,
                            onChange: (i) => le(
                              i.target.value
                            ),
                            children: qt.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.presetId, children: t === "zh-CN" ? `${i.displayNameZh} (${i.presetId})` : i.displayNameEn }, i.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          K.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: K,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (i) => Y(Number(i.target.value))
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
                              r && R?.(r.id, P, {
                                id: `tr_${r.id}_${P}`,
                                presetId: ne,
                                durationSec: K,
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
                            disabled: !r || !(P === "in" ? r.transitionIn : r.transitionOut),
                            onClick: () => {
                              r && R?.(r.id, P, null);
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
                          children: lt.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${p === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${i.id}`,
                              onClick: () => Xe(i.id),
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
                            value: U,
                            onChange: (i) => F(i.target.value)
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
                            value: X,
                            onChange: (i) => W(i.target.value)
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
                              onChange: (i) => me(Math.max(0, Number(i.target.value) || 0))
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
                              value: ae,
                              onChange: (i) => w(i.target.value)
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
                              r && B?.(r.id, p, {
                                title: U.trim() || "ORCA VIDEO STUDIO",
                                subtitle: X,
                                kpiValue: ue,
                                accentColor: ae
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: yt.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${pe === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${i.id}`,
                              onClick: () => Oe(i.id),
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
                                value: be,
                                onChange: (i) => ke(i.target.value)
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
                                  value: b,
                                  onChange: (i) => J(i.target.value)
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
                                  onChange: (i) => je(i.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              se,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: se,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (i) => ye(Number(i.target.value))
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
                                  checked: ee.bloom.enabled,
                                  onChange: (i) => ce((j) => ({
                                    ...j,
                                    bloom: { ...j.bloom, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                ee.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ee.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: ee.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (i) => ce((j) => ({
                                  ...j,
                                  bloom: { ...j.bloom, intensity: Number(i.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: ee.glitch.enabled,
                                  onChange: (i) => ce((j) => ({
                                    ...j,
                                    glitch: { ...j.glitch, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(ee.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            ee.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ee.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (i) => ce((j) => ({
                                  ...j,
                                  glitch: { ...j.glitch, intensity: Number(i.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: ee.noise.enabled,
                                  onChange: (i) => ce((j) => ({
                                    ...j,
                                    noise: { ...j.noise, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(ee.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            ee.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: ee.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (i) => ce((j) => ({
                                  ...j,
                                  noise: { ...j.noise, opacity: Number(i.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: ee.depthOfField.enabled,
                                  onChange: (i) => ce((j) => ({
                                    ...j,
                                    depthOfField: {
                                      ...j.depthOfField,
                                      enabled: i.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                ee.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            ee.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: ee.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (i) => ce((j) => ({
                                  ...j,
                                  depthOfField: {
                                    ...j.depthOfField,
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
                                  checked: ee.vignette.enabled,
                                  onChange: (i) => ce((j) => ({
                                    ...j,
                                    vignette: { ...j.vignette, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(ee.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            ee.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ee.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (i) => ce((j) => ({
                                  ...j,
                                  vignette: { ...j.vignette, darkness: Number(i.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: ee.godRays.enabled,
                                  onChange: (i) => ce((j) => ({
                                    ...j,
                                    godRays: { ...j.godRays, enabled: i.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                ee.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ee.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: ee.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (i) => ce((j) => ({
                                  ...j,
                                  godRays: { ...j.godRays, exposure: Number(i.target.value) }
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
                                  const i = kt(pe);
                                  T?.(r.id, {
                                    ...i.defaultScene,
                                    presetId: pe,
                                    headline: be.trim() || "ORCA STUDIO 3D",
                                    subtitle: b,
                                    accentColor: ie,
                                    cameraOrbitDeg: se,
                                    postprocessing: ee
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ct.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${we === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${i.id}`,
                              onClick: () => Ye(i.id),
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
                                value: ge,
                                onChange: (i) => Ee(i.target.value)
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
                                  value: h,
                                  onChange: (i) => Z(Math.max(40, Math.min(240, Number(i.target.value) || 120)))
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
                                  value: xe,
                                  onChange: (i) => Me(i.target.value)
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
                                  r && S?.(r.id, we, {
                                    title: ge.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: $e,
                                    bpm: h,
                                    accentColor: xe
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
                              className: `aio-manim-readiness-badge ${M?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": M?.healthy ? "true" : "false",
                              title: M?.healthy ? `Manim ${M.version ?? ""} (${M.binaryPath ?? "manim"})` : M?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: M?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: vt.map((i) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ne === i.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${i.id}`,
                              onClick: () => Be(i.id),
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
                                value: fe,
                                onChange: (i) => Ce(i.target.value)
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
                                  value: Ke,
                                  onChange: (i) => Te(i.target.value)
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
                                  value: Fe,
                                  onChange: (i) => Ze(i.target.value)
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
                                  const i = gt(Ne), j = Ke.trim(), o = j ? [j, ...i.defaultScene.equations.slice(1)] : [...i.defaultScene.equations];
                                  k?.(r.id, {
                                    ...i.defaultScene,
                                    templateId: Ne,
                                    title: fe.trim() || i.defaultScene.title,
                                    subtitle: He,
                                    equations: o,
                                    accentColor: Fe,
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
                                  r && L?.(r.id);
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
                          value: Q,
                          onChange: (i) => N(i.target.value),
                          children: wt.map((i) => /* @__PURE__ */ e.jsx("option", { value: i.id, children: i.name }, i.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !r,
                          onClick: () => {
                            r && O(r.id, Q);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    Pe && d && V && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: V.text,
                          onChange: (i) => D(Pe.id, d.id, {
                            ...V,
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
}), Ua = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Ts({
  open: a,
  locale: n,
  projectName: t,
  orcaHostProbe: l,
  orcaConnection: x,
  orcaGroupTitle: c,
  discoveredBots: r,
  boundProjectPath: v,
  probing: E,
  onClose: g,
  onRecheckHost: C,
  onOpenOrcaApp: I,
  onImportTeam: u,
  onBindAndWatchProject: z,
  onCopyText: O
}) {
  const [R, B] = s.useState(null), [f, T] = s.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!a) return null;
  const y = l?.status ?? "not_installed", S = l?.installPluginCommand ?? Wt, H = v ?? x?.boundProjectPath ?? null, M = x?.liveSyncPhase ?? (H ? "watching" : "unbound"), k = r.filter((N) => N.origin === "orca_real_bot"), L = k.filter((N) => N.signals.explicitProjectBinding || N.linkState === "linked_ready"), D = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void I().then(B),
      children: "在 Orca 中打开"
    }
  ), re = async () => {
    const N = await O(S);
    B(
      N ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${S}`
    );
  }, Q = async () => {
    let N = H;
    if (N || (N = await z()), !N) return;
    const P = N, te = Yt({
      projectFilePath: P,
      projectName: t,
      userIntentZh: f.trim() || "请四位 Bot 协同优化当前视频工程"
    }), ne = await O(te);
    B(
      ne ? `已复制多 Bot 协作指令（已嵌入工程路径：${P}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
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
              onClick: g,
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
                onClick: () => void re(),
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
            D,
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
                onClick: () => void re(),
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: L.length > 0 ? Ua[M] ?? M : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${k.length} 位本机/远端真实 Bot` }),
          c?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: n === "zh-CN" ? `已绑定 Orca 协作群「${c}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${c}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          L.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: L.map((N) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: N.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: N.isRemoteHost ? `远端 · ${N.hostLabel ?? N.server?.name ?? N.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: N.paused ? "暂停" : N.linkState === "linked_ready" && l?.runtimeReachable ? "在线" : "待命" })
          ] }, N.botId)) }),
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
                value: f,
                onChange: (N) => T(N.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            D,
            L.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: u, children: "导入 Orca 团队" }),
            !H && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  z().then((N) => {
                    N && B(`已绑定并开启 Live Sync：${N}`);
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
        R && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: R })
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
}, Pt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ha(a, n) {
  const t = a instanceof Error ? a.message : typeof a == "string" ? a : a != null ? String(a) : "", l = `${n ?? ""} ${t}`.replace(/`/g, "").trim(), x = l.toUpperCase(), c = l.toLowerCase();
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
  const r = t.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !r || Pt.test(r) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : r;
}
function qe(a, n) {
  const t = n.repoSlug.trim(), l = n.commitMessage.trim(), x = n.branchName.trim();
  switch (a) {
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
function It(a) {
  const n = a.trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9_.-]+$/.test(n))
    return !1;
  const [t, l] = n.split("/");
  return !t || !l ? !1 : t !== "." && t !== ".." && l !== "." && l !== ".." && !n.includes("..");
}
function _t(a) {
  return (a ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "orca-video-project";
}
function Et(a) {
  const n = Date.parse(a);
  if (!Number.isFinite(n)) return "";
  try {
    return new Date(n).toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return a.slice(0, 16);
  }
}
function Os({
  open: a,
  locale: n,
  githubBinding: t,
  boundProjectPath: l,
  projectId: x,
  projectName: c,
  activeTimelineName: r,
  accountContext: v,
  accountLoading: E = !1,
  versionHistory: g,
  historyLoading: C = !1,
  autoCheckpointEnabled: I = !0,
  busy: u,
  statusMessage: z,
  onClose: O,
  onBindProject: R,
  onRefreshContext: B,
  onCopyText: f,
  onOpenExternalUrl: T,
  onToggleAutoCheckpoint: y,
  onRollbackVersion: S,
  onRunAction: H
}) {
  const M = r ? `更新「${r}」时间轴` : "保存当前剪辑版本", [k, L] = s.useState(t?.repoFullName ?? ""), [D, re] = s.useState(""), [Q, N] = s.useState("all"), [P, te] = s.useState(!1), [ne, le] = s.useState("variant/warm-cut"), [K, Y] = s.useState(M), [p, _] = s.useState(!1), [U, F] = s.useState("existing"), [X, W] = s.useState(""), [ue, me] = s.useState(() => _t(c)), [ae, w] = s.useState(!1), [G, pe] = s.useState(null), he = s.useRef(t?.repoFullName), be = `${x ?? ""}\0${l ?? ""}`, ke = s.useRef(be), b = s.useRef(!1);
  s.useEffect(() => {
    ke.current !== be && (ke.current = be, he.current = null, L(""), re(""), N("all"), te(!1), me(_t(c)), pe(null), _(!1), F("existing"));
  }, [be, c]), s.useEffect(() => {
    a && !b.current && (B?.(), pe(null)), b.current = a;
  }, [a, B]), s.useEffect(() => {
    p || Y(M);
  }, [p, M]), s.useEffect(() => {
    const h = t?.repoFullName;
    h && h !== he.current && (he.current = h, L((Z) => Z.trim().length === 0 ? h : Z));
  }, [t?.repoFullName, be]);
  const J = s.useMemo(() => {
    const h = [];
    v?.login && h.push(v.login);
    for (const Z of v?.orgs ?? [])
      Z && !h.includes(Z) && h.push(Z);
    for (const Z of v?.repos ?? []) {
      const xe = Z.nameWithOwner.split("/")[0]?.trim();
      xe && !h.includes(xe) && h.push(xe);
    }
    return h;
  }, [v?.login, v?.orgs, v?.repos]);
  s.useEffect(() => {
    !X && J[0] && W(J[0]);
  }, [X, J]), s.useEffect(() => {
    Q !== "all" && !J.includes(Q) && N("all");
  }, [J, Q]);
  const ie = v?.repos ?? [], je = s.useMemo(() => {
    const h = D.trim().toLowerCase();
    return ie.filter((Z) => Q !== "all" && (Z.nameWithOwner.split("/")[0] ?? "") !== Q ? !1 : h ? Z.nameWithOwner.toLowerCase().includes(h) || (Z.description?.toLowerCase().includes(h) ?? !1) : !0).slice(0, 50);
  }, [ie, D, Q]);
  if (!a) return null;
  const se = t?.status ?? "not_connected", ye = !!t?.repoFullName, ee = ye && (se === "bound_clean" || se === "dirty_changes" || se === "syncing" || se === "error"), ce = !!(g?.isGitRepo || t?.lastCommitSha), oe = k.trim(), we = It(oe), ve = t?.pendingChangeSummary ?? [], ge = {
    repoSlug: k,
    commitMessage: K,
    branchName: ne
  }, Ee = t?.repoFullName ? `ovs-offline://github.com/${t.repoFullName}` : null, $e = z ? Pt.test(z) ? Ha(z) : z.replace(/`/g, "") : null, $ = (h) => {
    T && T(h);
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": se,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "GitHub 云端同步" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: !ye && se === "bound_clean" ? "本地 Git 版本历史已启用" : !ye && se === "dirty_changes" ? "有本地改动待快照" : Va[se] ?? se })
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
        se === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                    disabled: u || E,
                    onClick: () => B?.(),
                    children: "重新检测登录状态"
                  }
                )
              ] })
            ]
          }
        ),
        l && se !== "auth_required" && !ee && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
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
        !l && se !== "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-onboarding-card aio-github-guide",
            "data-testid": "github-two-step-guide",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第一步：保存独立工程目录" }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "将工程保存到专属文件夹，自动配置 .gitignore 排除大型媒体文件并开启实时同步。" }),
                R && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: u,
                    onClick: () => void R(),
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
        !ee && se !== "auth_required" && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connect-panel", "data-testid": "github-connect-panel", children: [
          (E || v == null) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-loading", children: [
            /* @__PURE__ */ e.jsx(rt, {}),
            /* @__PURE__ */ e.jsx("span", { children: "正在读取 GitHub 账号与仓库列表…" })
          ] }),
          v?.status === "authenticated" && v.login && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-row", "data-testid": "github-account-badge", children: [
            /* @__PURE__ */ e.jsx(rt, {}),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "已登录：",
              v.login
            ] }),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "已加载 ",
              ie.length,
              " 个仓库"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-refresh-repos",
                disabled: u || E,
                onClick: () => B?.(),
                children: "刷新仓库"
              }
            )
          ] }),
          !E && v != null && (v.status !== "authenticated" || !!v.messageZh) && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-account-error", "data-testid": "github-account-error-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: v.messageZh?.replace(/`/g, "") || "GitHub 账号或仓库列表加载失败，请点击重试。" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "github-retry-repos",
                disabled: u || E,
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
                "aria-selected": U === "existing",
                className: `aio-tool-btn ${U === "existing" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-existing",
                onClick: () => F("existing"),
                children: "关联已有仓库"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": U === "new_private",
                className: `aio-tool-btn ${U === "new_private" ? "aio-tool-active" : ""}`,
                "data-testid": "github-tab-new-private",
                onClick: () => F("new_private"),
                children: "一键新建私有仓库"
              }
            )
          ] }),
          U === "existing" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            ie.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              J.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-owner-filters", "data-testid": "github-owner-filters", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${Q === "all" ? "aio-github-filter-pill-active" : ""}`,
                    "data-testid": "github-owner-filter-all",
                    onClick: () => N("all"),
                    children: "全部"
                  }
                ),
                J.map((h) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-filter-pill ${Q === h ? "aio-github-filter-pill-active" : ""}`,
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
                  value: D,
                  onChange: (h) => {
                    const Z = h.target.value;
                    re(Z), It(Z) && L(Z.trim());
                  }
                }
              ),
              je.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-github-repo-list", "data-testid": "github-repo-picker-list", children: je.map((h) => {
                const Z = oe === h.nameWithOwner;
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `aio-github-repo-item ${Z ? "aio-github-repo-item-selected" : ""}`,
                    "data-testid": `github-repo-item-${h.nameWithOwner}`,
                    onClick: () => L(h.nameWithOwner),
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-github-repo-main", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "aio-github-repo-name", children: [
                          Z ? "✓ " : "",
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
                  onClick: () => te((h) => !h),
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
                  value: k,
                  onChange: (h) => L(h.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-github-selected-preview", "data-testid": "github-selected-repo-preview", children: we ? /* @__PURE__ */ e.jsxs("span", { children: [
              "已选仓库：",
              /* @__PURE__ */ e.jsx("code", { children: oe })
            ] }) : /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: ie.length > 0 ? "请在上方列表点击选择仓库" : "请先重试加载仓库，或展开手动输入 owner/repo" }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": "github-action-connect-repo",
                  disabled: u || !we,
                  onClick: () => H(
                    "connect_repo",
                    qe("connect_repo", ge)
                  ),
                  children: "关联并同步"
                }
              ),
              !ce && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-action-init-backup",
                  disabled: u,
                  onClick: () => H(
                    "init_backup",
                    qe("init_backup", ge)
                  ),
                  children: "仅初始化本地备份"
                }
              )
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", "data-testid": "github-new-private-panel", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-new-repo-row", children: [
              J.length > 0 ? /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  value: X || J[0],
                  onChange: (h) => W(h.target.value),
                  children: J.map((h) => /* @__PURE__ */ e.jsx("option", { value: h, children: h }, h))
                }
              ) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-text-input",
                  "data-testid": "github-new-repo-owner",
                  placeholder: "owner / 组织名",
                  value: X,
                  onChange: (h) => W(h.target.value)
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
                  value: ue,
                  onChange: (h) => me(h.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "github-action-connect-repo",
                disabled: u || !ue.trim(),
                onClick: () => {
                  const h = (X || J[0] || "").trim(), Z = ue.trim(), xe = h ? `${h}/${Z}` : Z;
                  H("connect_repo", {
                    repoFullName: xe,
                    visibility: "private",
                    commitMessage: K.trim() || M
                  });
                },
                children: "一键新建私有仓库并同步"
              }
            )
          ] })
        ] }),
        ee && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-connected-panel", "data-testid": "github-connected-card", children: [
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
                Ee ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-link-btn",
                    "data-testid": "github-repo-url",
                    onClick: () => $(Ee),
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
              /* @__PURE__ */ e.jsx("span", { "data-testid": "github-dirty-count", children: ve.length > 0 ? ye ? `${ve.length} 处改动待同步` : `${ve.length} 处本地改动` : ye ? "已与云端同步" : "本地 Git 版本历史已启用" })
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
                  onClick: () => $(t.openPrUrl),
                  children: t.openPrUrl
                }
              )
            ] })
          ] }),
          ve.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-diff-preview", "data-testid": "github-diff-preview", children: [
            ve.slice(0, 4).map((h) => /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "• ",
              h
            ] }, h)),
            ve.length > 4 && /* @__PURE__ */ e.jsxs("div", { className: "aio-muted-text", children: [
              "…其余 ",
              ve.length - 4,
              " 项"
            ] })
          ] }),
          ve.length > 0 || se === "dirty_changes" || se === "error" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                "aria-label": "提交说明",
                value: K,
                onChange: (h) => {
                  _(!0), Y(h.target.value);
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
                onClick: () => H(
                  "commit_version",
                  qe("commit_version", ge)
                ),
                children: u ? "正在同步…" : "同步到 GitHub"
              }
            )
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-github-clean-row", "data-testid": "github-clean-state", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前已是最新版本" }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-github-inline-actions", children: [
              Ee && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "github-view-remote-btn",
                  onClick: () => $(Ee),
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
                    value: ne,
                    onChange: (h) => le(h.target.value)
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
                      qe("create_variant_branch", ge)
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
                    onClick: () => H(
                      "open_review_pr",
                      qe("open_review_pr", ge)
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
                    onClick: () => H(
                      "init_backup",
                      qe("init_backup", ge)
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
                      onChange: (h) => L(h.target.value)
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
                        qe("connect_repo", ge)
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
                  checked: I,
                  onChange: (h) => y(h.target.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: "Agent 改片前自动存 Git 快照" })
            ] })
          ] }),
          g?.isGitRepo ? g.commits.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: "暂无提交记录" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-github-history-list", children: g.commits.map((h) => {
            const Z = G === h.sha;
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
                    !h.isHead && S && !Z && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `github-rollback-btn-${h.shortSha}`,
                        disabled: u,
                        onClick: () => pe(h.sha),
                        children: "回滚到此版本"
                      }
                    )
                  ] }),
                  Z && /* @__PURE__ */ e.jsxs("div", { className: "aio-github-rollback-confirm", "data-testid": `github-rollback-confirm-box-${h.shortSha}`, children: [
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
                            pe(null), S?.(h.sha);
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
                          onClick: () => pe(null),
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
                onClick: () => H("init_backup", {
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
function Rs({
  open: a,
  locale: n,
  revision: t,
  invariantsValid: l,
  boundProjectPath: x,
  diagnostics: c,
  statusNote: r,
  onClose: v,
  onOpenProjectFile: E,
  onNewProject: g,
  onSaveProjectFile: C,
  onSaveProjectFileAs: I,
  onOpenModelSettings: u
}) {
  return a ? /* @__PURE__ */ e.jsxs(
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
              onClick: v,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          g && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: g,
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
          I && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: I,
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
function Za(a, n = "timeline") {
  const t = a.normalize("NFC").replace(/\.\.+/g, "-").replace(/[\\/:*?"<>|\u0000-\u001f\s]+/g, "-").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 48);
  return t || n.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "timeline";
}
function $s({
  project: a,
  open: n,
  initialFormat: t = "otio",
  manifests: l = a.exportManifests,
  outputDir: x = ".work/renders",
  overlayAssets: c,
  captureOverlayAssets: r,
  provider: v,
  onClose: E,
  onPlanExport: g,
  hostAdapter: C
}) {
  const [I, u] = s.useState(t), [z, O] = s.useState(!0), [R, B] = s.useState(!0), [f, T] = s.useState(
    "relative"
  ), [y, S] = s.useState("h264_videotoolbox"), [H, M] = s.useState(!1), [k, L] = s.useState("mp4"), [D, re] = s.useState(null), [Q, N] = s.useState(!1), [P, te] = s.useState(!1), [ne, le] = s.useState(""), [K, Y] = s.useState(), p = s.useRef(), _ = I === "local-render", U = !!C?.runLocalFfmpegExport, F = _ ? C?.runLocalFfmpegExport : void 0, X = ha(a, n && F ? C?.resolveMediaPlaybackUrl : void 0), [W, ue] = s.useState(), me = W === a.revision;
  s.useEffect(() => {
    ue(void 0), Y(void 0);
  }, [n, a.id, _]);
  const ae = X.pending || X.empty || !!X.missing.length && !me, w = y === "prores_ks" ? "mov" : k, G = Xt(a), pe = Qt(a), he = G.find(($) => $.id === pe) ?? G[0], be = ba(he), ke = xa(a.settings.width, a.settings.height), b = G.length > 1 ? `-${Za(he.name, he.id)}` : "", J = s.useMemo(() => ({
    videoCodec: y,
    container: w,
    audioCodec: y === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${a.revision}${b}.${w}`
  }), [w, a.revision, b, y]), ie = y === "prores_ks" && H, je = s.useMemo(
    () => va(a, I, {
      otio: { includeTakeCandidates: z },
      fcpxml: { includeSubtitles: R, mediaPathMode: f },
      localRender: J,
      alphaMode: ie ? "straight" : "none",
      outputDir: x,
      overlayAssets: c,
      // Only the main process can supply authorized media and temporary stills.
      provider: F ? null : v
    }),
    [
      a,
      I,
      F,
      z,
      R,
      f,
      J,
      ie,
      x,
      c,
      v
    ]
  ), [se, ye] = s.useState(
    null
  ), [ee, ce] = s.useState(!1);
  s.useEffect(() => {
    if (!n || F || I !== "local-render" || !r || c) {
      ye(null), ce(!1);
      return;
    }
    let $ = !1;
    const h = typeof AbortController < "u" ? new AbortController() : null;
    return ye(null), ce(!0), ga(a, I, {
      otio: { includeTakeCandidates: z },
      fcpxml: { includeSubtitles: R, mediaPathMode: f },
      localRender: J,
      alphaMode: ie ? "straight" : "none",
      outputDir: x,
      captureOverlayAssets: r,
      ...h ? { signal: h.signal } : {},
      provider: v
    }).then((Z) => {
      $ || h?.signal.aborted || ye(Z);
    }).catch(() => {
      $ || h?.signal.aborted || ye(null);
    }).finally(() => {
      $ || h?.signal.aborted || ce(!1);
    }), () => {
      $ = !0, h?.abort();
    };
  }, [
    n,
    a,
    I,
    z,
    R,
    f,
    J,
    F,
    ie,
    x,
    c,
    r,
    v
  ]);
  const oe = se ?? je, we = s.useMemo(() => _ ? U && oe.mode === "stage-a-preview" ? [] : oe.warnings.filter(
    ($) => !/lavfi|testsrc2|virtual\s+ovs:\/\/|stage-a seam preview|registerExportInteropProvider/i.test($)
  ) : oe.warnings, [U, _, oe.mode, oe.warnings]), ve = s.useMemo(() => {
    const { videoTracks: $, video: h, audio: Z, anyAudioSolo: xe, clipVolumeDb: Me } = Jt(a.tracks), _e = Z.some((fe) => fe.mediaRef.kind !== "missing" && (Me[fe.id] ?? 0) > -120), Ae = !(xe && !$[0]?.solo) && h.some(
      (fe) => fe.mediaRef.kind !== "missing" && fe.mediaRef.metadata?.hasAudio === !0 && (Me[fe.id] ?? 0) > -120
    );
    return _e || Ae;
  }, [a.tracks]);
  s.useEffect(() => C?.onLocalFfmpegExportProgress?.(({ jobId: $, percent: h }) => {
    p.current?.id === $ && Number.isFinite(h) && re((Z) => Z === null ? null : Math.max(Z, Math.min(h, 100)));
  }), [C]);
  const ge = async () => {
    if (!(!g || P)) {
      te(!0), le("");
      try {
        _ ? (await g(I, {
          localRender: J,
          alphaMode: ie ? "straight" : "none",
          outputDir: x,
          overlayAssets: c
        }), le("已生成离线导出方案。")) : await g(I);
      } catch {
        le("无法保存导出方案，请重试。");
      } finally {
        te(!1);
      }
    }
  }, Ee = () => {
    p.current && (N(!0), p.current.abort.abort(), C?.cancelLocalFfmpegExport?.(p.current.id).catch(() => {
    }));
  }, $e = async () => {
    if (!F || p.current || ae) return;
    const $ = crypto.randomUUID(), h = new AbortController();
    p.current = { id: $, abort: h }, re(0), Y(void 0);
    try {
      const Z = {
        ...J,
        container: w,
        videoCodec: y,
        outputFileName: J.outputFileName,
        audioCodec: J.audioCodec,
        width: a.settings.width,
        height: a.settings.height,
        fps: a.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, xe = c ?? await r?.(a, Z, { outputDir: x, signal: h.signal });
      h.signal.throwIfAborted(), Y(await F({
        jobId: $,
        project: a,
        spec: Z,
        overlayAssets: xe,
        includeSubtitles: R,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: me && !!X.missing.length,
        alphaMode: ie ? "straight" : "none"
      }));
    } catch (Z) {
      Y(h.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: Z instanceof Error ? Z.message : "导出失败。" });
    } finally {
      p.current = void 0, re(null), N(!1);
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
                      a.name
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, "data-testid": "export-active-timeline-spec", children: [
                      "时间轴：",
                      he.name,
                      " · ",
                      ke,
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
                      l.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    ee && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${F && ae ? "" : oe.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: F && ae ? X.pending ? "检查素材" : "待绑定素材" : oe.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    E && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: E,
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
                children: Na.map(($) => {
                  const h = $.format === I;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": h,
                      className: `btn ${h ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        u($.format), le("");
                      },
                      disabled: D !== null || P,
                      children: $.format === "local-render" ? "MP4 / MOV" : $.label
                    },
                    $.format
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
                  I === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: z,
                        onChange: ($) => O($.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  F && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: R,
                          disabled: D !== null,
                          onChange: ($) => B($.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    X.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !X.pending && !!X.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        X.missing.map(($) => $.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: me,
                            disabled: D !== null,
                            onChange: ($) => ue($.target.checked ? a.revision : void 0)
                          }
                        ),
                        " ",
                        X.draftLabel
                      ] })
                    ] })
                  ] }),
                  I === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: R,
                          onChange: ($) => B($.target.checked)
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
                          onChange: ($) => T(
                            $.target.value === "absolute" ? "absolute" : "relative"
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
                  _ && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ct,
                          value: w,
                          disabled: y === "prores_ks" || D !== null,
                          onChange: ($) => L($.target.value === "mov" ? "mov" : "mp4"),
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
                          disabled: D !== null,
                          onChange: ($) => S(
                            $.target.value
                          ),
                          children: Ka.map(($) => /* @__PURE__ */ e.jsx("option", { value: $.value, children: $.label }, $.value))
                        }
                      )
                    ] }),
                    y === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: H,
                          disabled: D !== null,
                          onChange: ($) => M($.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !_ && oe.metrics.map(($) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                $.label,
                ": ",
                $.value
              ] }, $.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                oe.fileName
              ] })
            ] }),
            (_ && !U || we.length > 0) && /* @__PURE__ */ e.jsxs(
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
                  _ && !U && /* @__PURE__ */ e.jsx("div", { children: "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" }),
                  we.map(($, h) => /* @__PURE__ */ e.jsx("div", { children: $ }, h))
                ]
              }
            ),
            _ && !ve && /* @__PURE__ */ e.jsx(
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
                children: _ ? "导出参数无效，请检查项目和所选格式。" : oe.validationIssues.map(($, h) => /* @__PURE__ */ e.jsx("div", { children: $ }, h))
              }
            ),
            !_ && /* @__PURE__ */ e.jsx(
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
            F && D !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: D, max: 100 }),
              " ",
              D,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: Q, onClick: Ee, children: Q ? "正在取消…" : "取消导出" })
            ] }),
            F && K && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: K.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
                C?.revealExportedFile?.(K.outputPath).catch(($) => {
                  Y({ ok: !1, code: "REVEAL_FAILED", message: $ instanceof Error ? $.message : "无法显示导出文件。" });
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: ne ? /* @__PURE__ */ e.jsx("span", { role: "status", children: ne }) : _ ? U ? "桌面端视频导出" : "离线导出方案" : `${oe.title} (${oe.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: F ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: ae || !oe.validationValid || D !== null,
                      onClick: () => void $e(),
                      children: [
                        "导出 ",
                        w.toUpperCase()
                      ]
                    }
                  ) : g && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !oe.validationValid || P || ee,
                      onClick: () => void ge(),
                      children: _ ? "生成离线导出方案" : `生成 ${I.toUpperCase()} 导出方案`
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
function Lt(a, n) {
  const t = n && Object.hasOwn(Mt, n) ? Mt[n] : void 0;
  return a === void 0 || a > 100 || !t ? "报价未知" : `$${a}/${t}`;
}
const Ga = [void 0, "video", "image", "audio", "3d"], st = { limit: 5, includePricing: !0 }, qa = Object.entries(ea).map(([a, n]) => `$${n.toFixed(2)}/s ${a}`).join(" · ");
function Ft({ endpointId: a }) {
  const n = bt(a);
  return n ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: qa }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      n !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        ta,
        "s 长镜头"
      ] }),
      (n === "reference-to-video" || n === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Wa(a, n) {
  const t = n.endpointId;
  if (a.enabledModelIds.includes(t))
    return {
      enabledModelIds: a.enabledModelIds.filter((c) => c !== t),
      customFalEndpoints: a.customFalEndpoints.filter((c) => c.modelId !== t)
    };
  const l = zt.some((c) => c.modelId === t) || a.customFalEndpoints.some((c) => c.modelId === t), x = {
    modelId: t,
    displayName: n.displayName,
    modality: n.modality,
    category: n.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: n.category === "image-to-video",
    ...n.unitPriceUsd !== void 0 ? { unitPriceUsd: n.unitPriceUsd } : {},
    pricingUnit: n.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: aa(n.unitPriceUsd, n.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: n.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...a.enabledModelIds, t],
    customFalEndpoints: l ? a.customFalEndpoints : [...a.customFalEndpoints, x]
  };
}
function Ya({ search: a, modelPool: n, updateModelPool: t }) {
  const [l, x] = s.useState(""), [c, r] = s.useState(st), [v, E] = s.useState(() => ({
    result: ot(st),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: g } = v, [C, I] = s.useState(!1);
  return s.useEffect(() => {
    let u = !0;
    const z = a ?? ot;
    return I(!0), Promise.resolve().then(() => z(c)).catch(() => ot(c)).then((O) => {
      u && (E((R) => {
        const B = !!c.cursor && R.result.source === O.source, f = new Set(B ? R.visitedCursors : []);
        c.cursor && f.add(c.cursor);
        const T = new Map(B ? R.result.models.map((S) => [S.endpointId, S]) : []);
        for (const S of O.models.slice(0, c.limit ?? 10)) T.set(S.endpointId, S);
        const y = O.hasMore && O.nextCursor && !f.has(O.nextCursor) ? O.nextCursor : null;
        return {
          result: { ...O, models: [...T.values()], nextCursor: y, hasMore: y !== null },
          visitedCursors: f
        };
      }), I(!1));
    }), () => {
      u = !1;
    };
  }, [c, a]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (u) => {
      u.preventDefault(), r({ ...st, q: l.trim(), modality: c.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Ga.map((u) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${c.modality === u ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": c.modality === u,
          onClick: () => r({ ...st, q: l.trim(), modality: u }),
          children: u ? ht[u] : "全部"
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
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: C ? "正在搜索…" : g.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      g.models.map((u) => {
        const z = n.enabledModelIds.includes(u.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${u.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: u.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: u.endpointId, children: u.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: ht[u.modality] }),
            u.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: u.licenseType }),
            !bt(u.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Lt(u.unitPriceUsd, u.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Ft, { endpointId: u.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => t(Wa(n, u)),
              children: z ? "移出" : "加入并启用"
            }
          )
        ] }) }, u.endpointId);
      }),
      !C && g.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    g.hasMore && g.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: C,
        onClick: () => r({ ...c, cursor: g.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function Xa(a) {
  return a.ready ? "已就绪" : a.skillInstalled ? "仅 Skill 已装" : a.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Qa({ probe: a, copyText: n }) {
  const [t, l] = s.useState(0), [x, c] = s.useState(), [r, v] = s.useState();
  s.useEffect(() => {
    if (!a) return;
    let g = !0;
    return c(void 0), Promise.resolve().then(() => a()).then(
      (C) => {
        g && c(C.engines);
      },
      () => {
        g && c(null);
      }
    ), () => {
      g = !1;
    };
  }, [a, t]), s.useEffect(() => {
    if (!r) return;
    const g = setTimeout(() => v(void 0), 2e3);
    return () => clearTimeout(g);
  }, [r]);
  const E = async (g) => {
    let C = !1;
    try {
      n ? C = await n(g) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(g), C = !0);
    } catch {
    }
    v({ copied: C });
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
          onClick: () => l((g) => g + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !a && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    a && x === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    sa.map((g) => {
      const C = a ? x?.find(({ engineId: I }) => I === g.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: g.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: g.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          a && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${C?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: C ? Xa(C) : x === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: g.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: g.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${g.engineId}`,
              "aria-label": `复制 ${g.displayName} 安装命令`,
              onClick: () => void E(g.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, g.engineId);
    }),
    !x?.some(({ ready: g }) => g) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: na }),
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
}, mt = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）", Ja = 6e4, Ot = /* @__PURE__ */ new Set([
  "fal",
  "runway",
  "flux",
  "kling"
]);
function es(a, n) {
  if (a === "veo")
    return {
      text: "暂不支持 API 查余额",
      tone: "muted",
      hintZh: n?.lastBalance?.hintZh
    };
  if (a === "comfyui")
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
function ts(a) {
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
function As({
  open: a,
  locale: n,
  modelPoolConfig: t = ia,
  budgetGuard: l = At,
  costLedger: x = [],
  cycleSpentUsd: c,
  currentRunSpentUsd: r = 0,
  initialVaultRecords: v,
  initialEncryptionAvailable: E = !1,
  onClose: g,
  onUpdateModelPool: C,
  onUpdateBudgetGuard: I,
  onListVaultSecrets: u,
  onSearchFalModels: z,
  onProbeExternalCodeVideoEngines: O,
  onCopyText: R,
  onUpsertVaultSecret: B,
  onDeleteVaultSecret: f,
  onVerifyVaultSecret: T,
  onFetchVaultProviderBalance: y,
  onVaultRecordsChange: S,
  onOpenOrcaDiagnostics: H
}) {
  const [M, k] = s.useState("fal"), [L, D] = s.useState(v ?? []), [re, Q] = s.useState(
    E
  ), [N, P] = s.useState(""), [te, ne] = s.useState(!1), [le, K] = s.useState({}), [Y, p] = s.useState(!1), [_, U] = s.useState(null), F = s.useRef(/* @__PURE__ */ new Set()), X = s.useRef(L);
  X.current = L;
  const W = s.useRef({}), ue = s.useRef(
    /* @__PURE__ */ new Set()
  ), me = s.useRef(!0), ae = s.useRef(S);
  ae.current = S;
  const w = !!(u && B), G = w && re;
  s.useEffect(() => (me.current = !0, () => {
    me.current = !1, ue.current.clear();
  }), []);
  const pe = (d) => {
    const V = (W.current[d] ?? 0) + 1;
    return W.current[d] = V, V;
  }, he = (d, V) => {
    K((q) => {
      if (!!q[d] === V) return q;
      if (!V) {
        const i = { ...q };
        return delete i[d], i;
      }
      return { ...q, [d]: !0 };
    });
  }, [be, ke] = s.useState(!1), [b, J] = s.useState(""), [ie, je] = s.useState(""), [se, ye] = s.useState(
    "video"
  ), [ee, ce] = s.useState("0.28"), [oe, we] = s.useState(
    null
  ), [ve, ge] = s.useState(
    l.runCostCapUsd.toFixed(2)
  ), [Ee, $e] = s.useState(
    l.projectCostCapUsd.toFixed(2)
  ), [$, h] = s.useState(
    l.cycleCostCapUsd.toFixed(2)
  ), [Z, xe] = s.useState(
    l.cyclePeriod
  ), [Me, _e] = s.useState(null), [Ne, Ae] = s.useState(
    t.allowAllProviderModels === !1
  ), fe = t.allowAllProviderModels !== !1;
  s.useEffect(() => {
    Ae(!fe);
  }, [fe]), s.useEffect(() => {
    ge(l.runCostCapUsd.toFixed(2)), $e(l.projectCostCapUsd.toFixed(2)), h(l.cycleCostCapUsd.toFixed(2)), xe(l.cyclePeriod);
  }, [
    l.runCostCapUsd,
    l.projectCostCapUsd,
    l.cycleCostCapUsd,
    l.cyclePeriod
  ]), s.useEffect(() => {
    if (!a) {
      p(!1), F.current.clear(), ue.current.clear();
      for (const V of Tt)
        pe(V.id);
      K({});
      return;
    }
    if (!u) {
      p(!0);
      return;
    }
    let d = !0;
    return p(!1), u().then((V) => {
      d && (Q(V.encryptionAvailable), D(V.records), ae.current?.(V.records));
    }).catch(() => {
    }).finally(() => {
      d && p(!0);
    }), () => {
      d = !1;
    };
  }, [a, u]);
  const Ce = (d, V) => {
    D((q) => {
      const i = q.find((m) => m.providerId === d), j = V(i), o = j ? [...q.filter((m) => m.providerId !== d), j] : q.filter((m) => m.providerId !== d);
      return queueMicrotask(() => {
        ae.current?.(o);
      }), o;
    });
  }, He = L.find(
    (d) => d.providerId === M
  ), We = He?.verifyStatus ?? "", Ke = He?.lastVerifiedAtIso ?? "";
  s.useEffect(() => {
    if (!a || !Y || !y || !Ot.has(M) || ue.current.has(M)) return;
    const d = X.current.find(
      (m) => m.providerId === M
    );
    if (!d || d.verifyStatus !== "ok") return;
    const V = d.lastBalance?.checkedAtIso ? Date.parse(d.lastBalance.checkedAtIso) : Number.NaN;
    if (!!d.lastBalance && Number.isFinite(V) && Date.now() - V <= Ja) return;
    const i = `${M}:${d.lastVerifiedAtIso ?? ""}`;
    if (F.current.has(i)) return;
    F.current.add(i);
    const j = M, o = pe(j);
    he(j, !0), Promise.resolve().then(() => y(j)).then((m) => {
      if (!me.current || W.current[j] !== o)
        return;
      const A = m.lastBalance ?? m.balance;
      Ce(j, (de) => m.record ? m.record : de ? { ...de, lastBalance: A } : null);
    }).catch(() => {
    }).finally(() => {
      me.current && W.current[j] === o && he(j, !1);
    });
  }, [
    a,
    Y,
    M,
    We,
    Ke,
    y
  ]);
  const Te = s.useMemo(
    () => oa(
      t.customFalEndpoints,
      zt
    ),
    [t.customFalEndpoints]
  ), Fe = s.useMemo(
    () => ra(x),
    [x]
  ), Ze = Math.max(c ?? 0, Fe), Be = s.useMemo(
    () => la({
      budgetGuard: l,
      runSpentUsd: r,
      projectSpentUsd: Fe,
      cycleSpentUsd: Ze
    }),
    [l, r, Fe, Ze]
  );
  if (!a) return null;
  const Oe = L.find((d) => d.providerId === M) ?? null, Ye = async () => {
    if (!u) return;
    const d = await u();
    Q(d.encryptionAvailable), D(d.records), ae.current?.(d.records);
  }, Xe = async (d = M) => {
    if (!y || ue.current.has(d)) return;
    ue.current.add(d);
    const V = X.current.find(
      (i) => i.providerId === d
    );
    V && F.current.add(
      `${d}:${V.lastVerifiedAtIso ?? ""}`
    );
    const q = pe(d);
    he(d, !0);
    try {
      const i = await y(d);
      if (!me.current || W.current[d] !== q)
        return;
      const j = i.lastBalance ?? i.balance;
      Ce(d, (o) => i.record ? i.record : o ? { ...o, lastBalance: j } : null);
    } catch {
    } finally {
      ue.current.delete(d), me.current && W.current[d] === q && he(d, !1);
    }
  }, ze = async () => {
    if (!G || !B) return;
    const d = N.trim();
    if (!d) {
      U("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    ne(!0), U(null);
    try {
      const V = await B({
        providerId: M,
        rawApiKey: d
      });
      P(""), U(V.messageZh), V.ok && V.record ? Ce(V.record.providerId, () => V.record) : await Ye();
    } finally {
      ne(!1);
    }
  }, Ie = async () => {
    if (!T) {
      U("当前预览环境未连接连通性测试通道。");
      return;
    }
    ne(!0), U(null);
    try {
      const d = await T(M);
      U(d.messageZh);
      const V = d.record?.lastBalance ?? d.lastBalance;
      if (d.record) {
        const q = V ? { ...d.record, lastBalance: V } : d.record;
        Ce(q.providerId, () => q);
      } else
        await Ye();
      d.ok && !V && y && Ot.has(M) && await Xe(M);
    } finally {
      ne(!1);
    }
  }, Se = async () => {
    if (f) {
      ne(!0), U(null);
      try {
        await f(M), Ce(M, () => null), P(""), U(`已清除 ${M} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        ne(!1);
      }
    }
  }, Qe = (d) => {
    const q = t.enabledModelIds.includes(d) ? t.enabledModelIds.filter((i) => i !== d) : [...t.enabledModelIds, d];
    C({ enabledModelIds: q });
  }, Ue = () => {
    we(null);
    const d = b.trim().toLowerCase();
    if (!da(d)) {
      we(
        `端点 ID 格式需为 ${mt}。`
      );
      return;
    }
    const V = Number(ee);
    if (!Number.isFinite(V) || V < 0 || V > 100) {
      we("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const q = ca.parse({
      modelId: d,
      displayName: ie.trim() || `自定义 · ${d}`,
      modality: se,
      isCustomEndpoint: !0,
      supportsImageToVideo: se === "video",
      estimatedUnitCostUsd: V,
      typicalLatencySec: se === "video" ? 30 : 6,
      strengthTags: se === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), i = [
      ...t.customFalEndpoints.filter(
        (o) => o.modelId !== q.modelId
      ),
      q
    ], j = t.enabledModelIds.includes(q.modelId) ? t.enabledModelIds : [...t.enabledModelIds, q.modelId];
    C({
      customFalEndpoints: i,
      enabledModelIds: j
    }), J(""), je(""), ke(!1);
  }, Ge = (d) => {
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
    const d = Number(ve), V = Number(Ee), q = Number($), i = ua.safeParse({
      ...l,
      runCostCapUsd: d,
      projectCostCapUsd: V,
      cycleCostCapUsd: q,
      cyclePeriod: Z,
      autoFallbackToAskOnCap: !0
    });
    if (!i.success) {
      _e({
        ok: !1,
        text: "额度设置无效：需满足 $0.00 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    I(i.data), _e({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${i.data.runCostCapUsd.toFixed(2)} / 工程 $${i.data.projectCostCapUsd.toFixed(2)} / ${ut[i.data.cyclePeriod]} $${i.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ve = t.defaultDispatchMode === "single" ? "single" : t.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Pe = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Be.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Be.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${ut[Be.cyclePeriod]}）`,
      usage: Be.cycle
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
              onClick: g,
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
                      className: `ovs-vault-hw-badge ${G ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: w ? re ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                w && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Tt.map((d) => {
                    const V = L.find((q) => q.providerId === d.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": M === d.id,
                        "data-testid": `vault-provider-tab-${d.id}`,
                        className: `ovs-provider-tab ${M === d.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          k(d.id), P(""), U(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: d.labelZh }),
                          V && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      d.id
                    );
                  }) }),
                  (() => {
                    const d = es(
                      M,
                      Oe
                    ), V = !!le[M], q = /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-balance-group", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-verify-pill ovs-balance-pill ovs-verify-${d.tone}`,
                          "data-testid": "vault-provider-balance",
                          title: d.hintZh,
                          children: V ? "查询余额中…" : d.text
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact ovs-balance-refresh-btn",
                          "data-testid": "vault-refresh-balance-btn",
                          disabled: !y || te || V,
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
                                const i = ts(
                                  Oe.verifyStatus
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-verify-pill ovs-verify-${i.tone}`,
                                    "data-testid": "vault-verify-status",
                                    children: i.text
                                  }
                                );
                              })(),
                              q
                            ] })
                          ]
                        }
                      ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-row ovs-vault-empty-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "ovs-vault-empty-hint", children: [
                          "当前未配置 ",
                          M,
                          " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                        ] }),
                        q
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
                        disabled: !G || te,
                        onChange: (d) => P(d.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !G || te,
                        onClick: () => void ze(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !T || te,
                        onClick: () => void Ie(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !f || te || !Oe,
                        onClick: () => void Se(),
                        children: "清除"
                      }
                    )
                  ] }),
                  _ && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: _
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
                          "aria-pressed": fe,
                          className: `ovs-mode-pill ${fe ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => C({ allowAllProviderModels: !0 }),
                          children: "Agent 自主全量选型（推荐 · 无需选模）"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": "model-mode-manual-allowlist",
                          "aria-pressed": !fe,
                          className: `ovs-mode-pill ${fe ? "" : "ovs-mode-pill-active"}`,
                          onClick: () => C({ allowAllProviderModels: !1 }),
                          children: "仅限手动勾选模型（白名单模式）"
                        }
                      )
                    ]
                  }
                ) }),
                fe && /* @__PURE__ */ e.jsx(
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
                          className: `ovs-mode-pill ${Ve === d.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ge(d.id),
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
                    open: Ne,
                    onToggle: (d) => Ae(d.currentTarget.open),
                    children: [
                      /* @__PURE__ */ e.jsxs("summary", { children: [
                        "展开查看推荐模型参考与手动勾选（共 ",
                        Te.length,
                        " 个 · 自主模式下无需勾选）"
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Te.map((d) => {
                        const V = bt(d.modelId), q = t.enabledModelIds.includes(
                          d.modelId
                        );
                        return /* @__PURE__ */ e.jsxs(
                          "label",
                          {
                            className: `ovs-model-card ${q ? "ovs-model-card-checked" : ""}`,
                            "data-testid": `model-pool-item-${d.modelId}`,
                            children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: q,
                                  onChange: () => Qe(d.modelId)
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
                                  !V && /* @__PURE__ */ e.jsxs("span", { children: [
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
                        ke((d) => !d), we(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: fe ? `Agent 自主全量选型已开启（全供应商动态选模，受外层预算硬上限约束；已偏好标记 ${t.enabledModelIds.length} 个模型）` : `白名单模式：已勾选 ${t.enabledModelIds.length} 个云端模型（仅允许 Agent 调用已勾选模型）` })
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
                          value: b,
                          onChange: (d) => J(d.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: ie,
                          onChange: (d) => je(d.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: se,
                          onChange: (d) => ye(d.target.value),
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
                          value: ee,
                          onChange: (d) => ce(d.target.value)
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
                      oe && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: oe })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Ya,
            {
              search: z,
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
                          className: `ovs-mode-pill ${Z === d ? "ovs-mode-pill-active" : ""}`,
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
                        value: ve,
                        onChange: (d) => ge(d.target.value)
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
                        onChange: (d) => $e(d.target.value)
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
                        value: $,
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Pe.map(({ key: d, labelZh: V, usage: q }) => {
                  const i = Math.min(100, Math.round(q.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${d}`,
                      "data-tone": q.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: V }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            q.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            q.capUsd.toFixed(2),
                            " · 剩余 $",
                            q.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${q.tone}`,
                            style: { width: `${i}%` }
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
          /* @__PURE__ */ e.jsx(Qa, { probe: O, copyText: R }),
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
function zs({
  open: a,
  locale: n,
  discoveredBots: t,
  defaultResponderBotId: l,
  probeDurationMs: x,
  refreshing: c = !1,
  statusMessage: r = null,
  statusTone: v = "info",
  handoffPromptText: E = null,
  autoExpandPrompt: g = !1,
  hostOffline: C = !1,
  mcpInstallFailedBotIds: I,
  onClose: u,
  onRefresh: z,
  onAuthorizeBot: O,
  onEnsureBotVideoStudioMcp: R,
  onSetDefaultLead: B,
  onProposeNewBot: f,
  onCopyPrompt: T,
  onOpenRoleSoulEditor: y
}) {
  const [S, H] = s.useState(!1), [M, k] = s.useState(!1), [L, D] = s.useState(g), [re, Q] = s.useState(g);
  g && !re ? (Q(!0), D(!0)) : !g && re && Q(!1);
  const [N, P] = s.useState("idle"), [te, ne] = s.useState("VideoDirectorBot"), [le, K] = s.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  ), Y = s.useRef(/* @__PURE__ */ new Set()), [p, _] = s.useState(
    () => /* @__PURE__ */ new Set()
  ), [U, F] = s.useState(null);
  s.useEffect(() => {
    F(null);
  }, [r, a]);
  const X = I instanceof Set ? I : new Set(I ?? []), W = (b) => {
    if (Y.current.has(b.botId))
      return;
    const J = b.isRemoteHost && b.server?.serverTargetKind === "server" && b.server.on ? b.server.on : "local";
    if (!R) {
      O(b.botId, "bind", !0);
      return;
    }
    F(null), Y.current.add(b.botId), _(new Set(Y.current)), Promise.resolve(R(b.botId, J)).catch((ie) => {
      F(
        ie instanceof Error && ie.message ? ie.message : "重装 MCP 失败"
      );
    }).finally(() => {
      Y.current.delete(b.botId), _(new Set(Y.current));
    });
  };
  if (s.useEffect(() => {
    P("idle");
  }, [E]), !a) return null;
  const ue = Array.isArray(t) ? t : [], me = ue.filter((b) => b.origin === "orca_real_bot"), ae = me.filter(
    (b) => b.linkState === "linked_ready" || b.linkState === "needs_mcp_setup"
  ), w = me.filter(
    (b) => b.linkState === "capable_unbound"
  ), G = me.filter(
    (b) => b.linkState === "unrelated_hidden"
  ), pe = ue.filter(
    (b) => b.origin === "builtin_local_perspective"
  ), he = (b) => {
    b.preventDefault();
    const J = te.trim(), ie = le.trim();
    !J || !ie || (P("idle"), f(J, ie));
  }, be = async () => {
    if (!E || !T) return;
    let b = !1;
    try {
      b = !!await T(E);
    } catch {
      b = !1;
    }
    b ? P("copied") : (P("failed"), D(!0));
  }, ke = (b) => {
    const J = b.hostLabel ?? (b.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${b.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${b.botId}`,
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
                disabled: c,
                onClick: z,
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
        (U ?? r) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${U ? "error" : v}`,
            role: (U ? "error" : v) === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": U ? "error" : v,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: U ?? r }),
              E && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": L,
                    onClick: () => D((b) => !b),
                    children: L ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                L && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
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
                        be();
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
                ae.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: pe.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ae.map((b) => {
                  const J = b.botId === l, ie = X.has(b.botId), je = C || b.linkState === "needs_mcp_setup" || ie, se = p.has(b.botId), ye = b.linkState === "linked_ready" && !b.paused && !je;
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
                              className: `aio-status-dot ${ye ? "dot-ok" : b.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: b.displayName }),
                              ke(b),
                              J && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              b.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              !je && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-signal-tag",
                                  "data-testid": `manage-bot-mcp-ready-${b.botId}`,
                                  children: "视频工具 MCP 已自动就绪"
                                }
                              ),
                              je && /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "ovs-state-badge ovs-state-error",
                                  "data-testid": `manage-bot-mcp-failed-${b.botId}`,
                                  children: C ? "主机离线 · MCP 待重装" : "MCP 安装未就绪"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: b.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          b.linkState === "linked_ready" && !J && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${b.botId}`,
                              onClick: () => B(b.botId),
                              children: "设为默认"
                            }
                          ),
                          je && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-reinstall-mcp-${b.botId}`,
                              disabled: se,
                              onClick: () => W(b),
                              children: se ? "重装中…" : "重装 MCP"
                            }
                          ),
                          y && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${b.botId}`,
                              onClick: () => y(b.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${b.botId}`,
                              onClick: () => O(b.botId, "unbind"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: w.length })
                ] }),
                w.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: w.map((b) => /* @__PURE__ */ e.jsxs(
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
                            ke(b),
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
                          onClick: () => O(
                            b.botId,
                            "bind",
                            !0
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
                    "aria-expanded": S,
                    onClick: () => H((b) => !b),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        G.length,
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
                    children: G.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : G.map((b) => /* @__PURE__ */ e.jsxs(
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
                                ke(b),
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
                              onClick: () => O(b.botId, "bind", !0),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: M ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: he,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: te,
                    onChange: (b) => ne(b.target.value)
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
                    onChange: (b) => K(b.target.value)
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
const as = Object.freeze([]), Rt = Object.freeze({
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
function ss(a) {
  return a.hasVideoStudioMcp || a.installedOvsSkills.length > 0 || !!a.soulCapabilityTag || a.linkState === "linked_ready" || a.linkState === "capable_unbound" || a.linkState === "needs_mcp_setup";
}
function ns(a) {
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
function Le(a, n, t) {
  if (n.length === 0) return "";
  if (t && n.includes(t))
    return t;
  const l = new Set(n), x = a.filter((c) => l.has(c.botId));
  return x.find((c) => c.hasVideoStudioMcp)?.botId ?? x[0]?.botId ?? n[0] ?? "";
}
function nt(a) {
  return a.filter((n) => !n.isRemoteHost && ss(n)).map((n) => n.botId);
}
function Ds({
  open: a,
  initialTab: n = "import-group",
  locale: t,
  provisioningMode: l,
  existingGroups: x,
  discoveredBots: c = as,
  loadingGroups: r = !1,
  busy: v = !1,
  provisioningResult: E = null,
  statusMessage: g = null,
  statusTone: C = "info",
  errorMessage: I = null,
  autoExpandPrompt: u = !1,
  onClose: z,
  onRefreshGroups: O,
  onImportGroup: R,
  onProvisionTemplate: B,
  onRefreshTemplateStatus: f,
  onCopyGuidedSetup: T
}) {
  const y = s.useMemo(
    () => x.filter((o) => o.groupKind !== "custom_bots"),
    [x]
  ), S = s.useMemo(() => {
    const o = /* @__PURE__ */ new Map();
    for (const m of c)
      m.origin === "orca_real_bot" && !o.has(m.botId) && o.set(m.botId, ns(m));
    for (const m of x)
      for (const A of m.members)
        o.has(A.botId) || o.set(A.botId, A);
    return Array.from(o.values());
  }, [c, x]), H = y.length > 0, M = y.find((o) => o.isVideoStudioCapable !== !1) ?? y[0] ?? null, [k, L] = s.useState(n), [D, re] = s.useState(
    () => H ? "orca-group" : "custom-bots"
  ), [Q, N] = s.useState(!1), [P, te] = s.useState("all"), [ne, le] = s.useState(
    () => M?.groupId ?? ""
  ), [K, Y] = s.useState(
    () => H && M ? M.members.map((o) => o.botId) : nt(S)
  ), [p, _] = s.useState(() => {
    const o = H && M ? M.members.map((A) => A.botId) : nt(S), m = H && M ? M.members : S;
    return Le(m, o, "");
  }), [U, F] = s.useState(!1), [X, W] = s.useState(""), [ue, me] = s.useState("ai-ad-4bot-crew"), ae = s.useMemo(
    () => et.find(
      (o) => o.templateId === ue
    ) ?? et[0],
    [ue]
  ), [w, G] = s.useState(
    ae.defaultGroupName
  ), [pe, he] = s.useState(""), [be, ke] = s.useState(
    () => ae.members.map((o) => o.roleKey)
  ), [b, J] = s.useState(
    () => Object.fromEntries(
      ae.members.map((o) => [o.roleKey, o.defaultName])
    )
  ), [ie, je] = s.useState(
    () => ae.members.find((o) => o.isDefaultLead)?.roleKey ?? ae.members[0].roleKey
  ), [se, ye] = s.useState(!1), [ee, ce] = s.useState(u), [oe, we] = s.useState(u);
  u && !oe ? (we(!0), ce(!0)) : !u && oe && we(!1);
  const [ve, ge] = s.useState(
    "idle"
  );
  s.useEffect(() => {
    a && (L(n), N(!1));
  }, [a, n]);
  const Ee = s.useMemo(() => {
    const o = y.map((A) => `${A.groupId}:${A.members.map((de) => de.botId).join(",")}`).join("|"), m = S.map((A) => A.botId).join(",");
    return `${o}::${m}`;
  }, [y, S]);
  s.useEffect(() => {
    if (!Q) {
      const o = y.length > 0 ? "orca-group" : "custom-bots";
      if (re(o), o === "orca-group") {
        const m = y.find((A) => A.groupId === ne) ?? y.find((A) => A.isVideoStudioCapable !== !1) ?? y[0];
        if (m) {
          le(m.groupId);
          const A = m.members.map((de) => de.botId);
          Y(A), _(
            (de) => Le(m.members, A, de)
          );
        }
      } else {
        const m = nt(S);
        Y(m), _(
          (A) => Le(S, m, A)
        );
      }
    }
  }, [Ee, Q]);
  const $e = (o) => {
    const m = et.find(
      (A) => A.templateId === o
    );
    m && (me(m.templateId), G(m.defaultGroupName), ke(m.members.map((A) => A.roleKey)), J(
      Object.fromEntries(m.members.map((A) => [A.roleKey, A.defaultName]))
    ), je(
      m.members.find((A) => A.isDefaultLead)?.roleKey ?? m.members[0].roleKey
    ), ge("idle"));
  }, $ = (o) => {
    ke((m) => {
      if (m.includes(o)) {
        if (m.length <= 1) return m;
        const A = m.filter((de) => de !== o);
        return ie === o && A[0] && je(A[0]), A;
      }
      return [...m, o];
    });
  };
  if (!a) return null;
  const h = y.filter(
    (o) => o.isVideoStudioCapable !== !1
  ), Z = y.filter(
    (o) => o.isVideoStudioCapable === !1
  ), xe = X.trim().toLowerCase(), Me = xe ? Z.map((o) => ({
    ...o,
    members: o.members.filter(
      (m) => m.displayName.toLowerCase().includes(xe) || m.specialtySummary.toLowerCase().includes(xe)
    )
  })).filter(
    (o) => o.name.toLowerCase().includes(xe) || o.members.length > 0
  ) : Z, _e = h.length > 0 ? U ? [...h, ...Me] : h : U ? Me : [], Ne = _e.find((o) => o.groupId === ne) ?? _e[0] ?? null, Ae = (o) => {
    if (N(!0), re(o), o === "custom-bots") {
      const m = nt(S);
      Y(m), _(Le(S, m, ""));
    } else if (Ne) {
      const m = Ne.members.map((A) => A.botId);
      Y(m), _(Le(Ne.members, m, ""));
    }
  }, fe = (o) => {
    le(o.groupId);
    const m = o.members.map((A) => A.botId);
    Y(m), _(Le(o.members, m, ""));
  }, Ce = D === "orca-group" ? Ne?.members ?? [] : S, He = D === "custom-bots" && P === "local" ? S.filter((o) => !o.isRemoteHost) : Ce, We = new Set(K), Ke = Ce.filter(
    (o) => We.has(o.botId)
  ), Te = Ke.length, Fe = Ce.length, Ze = Ce.some((o) => !o.isRemoteHost), Be = Ce.some((o) => o.isRemoteHost === !0), Oe = Ze && Be, Ye = (o) => {
    Y((m) => {
      const A = m.includes(o), de = A ? m.filter((Je) => Je !== o) : [...m, o];
      return A && p === o ? _(Le(Ce, de, "")) : !A && !p && _(o), de;
    });
  }, Xe = (o) => {
    Y((m) => m.includes(o) ? m : [...m, o]), _(o);
  }, ze = () => {
    const o = He.map((m) => m.botId);
    Y((m) => {
      const A = Array.from(/* @__PURE__ */ new Set([...m, ...o]));
      return _(
        (de) => Le(Ce, A, de)
      ), A;
    });
  }, Ie = () => {
    Y([]), _("");
  }, Se = () => {
    const o = Ce.filter((m) => !m.isRemoteHost).map((m) => m.botId);
    Y(o), _(
      (m) => Le(Ce, o, m)
    );
  }, Qe = () => {
    if (Te === 0) return;
    const o = Ke.map((A) => A.botId), m = p && o.includes(p) ? p : o[0] ?? null;
    if (D === "orca-group" && Ne) {
      R({
        groupId: Ne.groupId,
        groupName: Ne.name,
        memberBotIds: o,
        defaultResponderBotId: m
      });
      return;
    }
    R({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: o,
      defaultResponderBotId: m
    });
  }, Ue = () => {
    const o = {};
    for (const A of be) {
      const de = (b[A] ?? "").trim();
      de && (o[A] = de);
    }
    const m = pe.trim();
    ge("idle"), B({
      templateId: ae.templateId,
      groupName: w.trim() || ae.defaultGroupName,
      selectedRoleKeys: [...be],
      memberNameOverrides: o,
      defaultLeadRoleKey: ie,
      ...m ? { worktreeSelector: m } : {}
    });
  }, Ge = () => {
    const o = ae.members.filter((m) => be.includes(m.roleKey)).map((m) => ({
      roleKey: m.roleKey,
      requestedName: (b[m.roleKey] ?? m.defaultName).trim(),
      isDefaultLead: m.roleKey === ie
    }));
    f({
      templateId: ae.templateId,
      groupName: w.trim() || ae.defaultGroupName,
      memberRequests: o
    });
  }, De = E?.botPromptText ?? E?.guidedGroupSetupPayload?.starterPromptZh ?? null, Ve = async () => {
    if (!De || !T) return;
    let o = !1;
    try {
      o = !!await T(De);
    } catch {
      o = !1;
    }
    o ? ge("copied") : (ge("failed"), ce(!0));
  }, Pe = E?.memberStatuses ?? [], d = Pe.filter(
    (o) => o.state === "ready_linked" || o.state === "created_missing_mcp"
  ).length, V = Pe.length, q = y.length === 0 && S.length === 0, i = v ? "正在接入本工程…" : D === "orca-group" && Ne ? `导入「${Ne.name}」（${Te} 位成员）` : `接入已选 ${Te} 位 Bot`, j = (o) => /* @__PURE__ */ e.jsxs(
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
                onClick: ze,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: Ie,
                children: "清空"
              }
            ),
            Oe && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: Se,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Te,
            " / ",
            Fe,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: He.map((m) => {
          const A = We.has(m.botId), de = A && m.botId === p, Je = m.hostLabel ?? (m.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${A ? "" : "ovs-bot-row-muted"}`,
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
                      checked: A,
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
                    className: `ovs-crown-btn ${de ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${m.botId}`,
                    "aria-pressed": de,
                    onClick: () => Xe(m.botId),
                    children: de ? "★ 默认负责人" : "☆ 设为默认"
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
              onClick: z,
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
              onClick: () => L("import-group"),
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
              onClick: () => L("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        g && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${C}`,
            role: C === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": C,
            children: g
          }
        ),
        I && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: I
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
                  D === "orca-group" && Z.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    U && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: X,
                        onChange: (o) => W(o.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": U,
                        onClick: () => F((o) => !o),
                        children: U ? "收起其他项目群组" : `展开其他项目群组 (${Z.length})`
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
                            className: `ovs-import-mode-btn ${P === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": P === "local",
                            onClick: () => te("local"),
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
                            onClick: () => te("all"),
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
                      onClick: O,
                      children: r ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              q ? /* @__PURE__ */ e.jsxs(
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
              ) : D === "orca-group" ? _e.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                    children: _e.map((o) => {
                      const m = Ne?.groupId === o.groupId, A = o.hostLabel ?? (o.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${m ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${o.groupId}`,
                          "aria-pressed": m,
                          onClick: () => fe(o),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: o.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${o.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${o.groupId}`,
                                    children: A
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  o.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: o.members.map((de) => de.displayName).join(" · ") })
                          ]
                        },
                        o.groupId
                      );
                    })
                  }
                ),
                Ne && j(`成员勾选：${Ne.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: v || !Ne || Te === 0,
                    onClick: Qe,
                    children: i
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                j("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: v || Te === 0,
                    onClick: Qe,
                    children: i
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
                    const m = o.templateId === ae.templateId;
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
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: o.members.map((A) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: A.isDefaultLead ? `★ ${A.defaultName}` : A.defaultName }, A.roleKey)) })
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
                  "aria-expanded": se,
                  onClick: () => ye((o) => !o),
                  children: se ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              se && /* @__PURE__ */ e.jsxs(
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
                            onChange: (o) => G(o.target.value),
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
                            onChange: (o) => he(o.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ae.members.map((o) => {
                      const m = be.includes(o.roleKey), A = o.roleKey === ie;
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
                                onChange: () => $(o.roleKey)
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
                                    value: b[o.roleKey] ?? o.defaultName,
                                    onChange: (de) => J((Je) => ({
                                      ...Je,
                                      [o.roleKey]: de.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !m,
                                    className: `ovs-crown-btn ${A ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${o.roleKey}`,
                                    onClick: () => je(o.roleKey),
                                    children: A ? "★ 默认" : "☆"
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
                    disabled: v || be.length === 0,
                    onClick: Ue,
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
                    onClick: Ge,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              Pe.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            V
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Pe.map((o) => {
                      const m = Rt[o.state] ?? Rt.awaiting_bot_chat_handoff;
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
                    "aria-expanded": ee,
                    onClick: () => ce((o) => !o),
                    children: ee ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                ee && /* @__PURE__ */ e.jsxs(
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
                          className: ve === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": ve,
                          onClick: () => {
                            Ve();
                          },
                          children: ve === "copied" ? "已重新复制 ✓" : ve === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Ps({
  open: a,
  locale: n,
  initialTab: t = "soul",
  bots: l,
  activeBotId: x = null,
  environmentId: c = "local",
  initialSoulState: r = null,
  onClose: v,
  onReadLocalBotSoul: E,
  onSaveLocalBotSoul: g,
  onMutateBotTools: C,
  onCreateClientHostedTeam: I
}) {
  const [u, z] = s.useState(t), [O, R] = s.useState(
    x ?? l[0]?.botId ?? ""
  ), [B, f] = s.useState(
    r
  ), [T, y] = s.useState(
    r?.editableBody ?? ""
  ), [S, H] = s.useState(
    r?.installedSkills ?? []
  ), [M, k] = s.useState(
    r?.hasVideoStudioMcp ?? !1
  ), [L, D] = s.useState(!1), [re, Q] = s.useState(null), [N, P] = s.useState(null), [te, ne] = s.useState("OVS 创作团队"), [le, K] = s.useState("ovs-creative-team"), [Y, p] = s.useState("video-director"), [_, U] = s.useState("分镜导演"), [F, X] = s.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (s.useEffect(() => {
    z(t);
  }, [t]), s.useEffect(() => {
    x && R(x);
  }, [x]), s.useEffect(() => {
    if (!(!a || u !== "soul" || !O || !E)) {
      if (r && r.botId === O) {
        f(r), y(r.editableBody), H(r.installedSkills), k(r.hasVideoStudioMcp);
        return;
      }
      D(!0), P(null), E({ botId: O, environmentId: c }).then((w) => {
        f(w), y(w.editableBody), H(w.installedSkills), k(w.hasVideoStudioMcp), !w.ok && w.error && P(w.error);
      }).catch((w) => {
        P(w instanceof Error ? w.message : String(w));
      }).finally(() => D(!1));
    }
  }, [a, u, O, c, E, r]), !a) return null;
  const W = tt(T), ue = async (w) => {
    if (w.preventDefault(), P(null), Q(null), W) {
      P(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (at(T) || ft(T)) {
      P(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!B || !g)) {
      D(!0);
      try {
        const G = await g({
          botId: B.botId,
          editableBody: T,
          expectedRedLinesSha256: B.redLinesSha256,
          enabledSkills: S
        });
        G.ok ? Q(G.messageZh) : P(G.messageZh);
      } catch (G) {
        P(G instanceof Error ? G.message : String(G));
      } finally {
        D(!1);
      }
    }
  }, me = async () => {
    if (!(!O || !C)) {
      D(!0), P(null), Q(null);
      try {
        const G = await C({
          environmentId: c,
          botId: O,
          action: M ? "rm" : "add",
          toolName: "video-studio"
        });
        G.ok ? (k(G.hasVideoStudioMcp), Q(G.messageZh)) : P(G.messageZh);
      } catch (w) {
        P(w instanceof Error ? w.message : String(w));
      } finally {
        D(!1);
      }
    }
  }, ae = async (w) => {
    if (w.preventDefault(), P(null), Q(null), tt(te) || tt(_) || tt(F)) {
      P("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (at(te) || at(_) || at(F) || ft(F)) {
      P("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (I) {
      D(!0);
      try {
        const G = await I({
          teamId: le.trim(),
          teamName: te.trim(),
          environmentId: c,
          roles: [
            {
              roleSlug: Y.trim(),
              displayName: _.trim(),
              purpose: F.trim(),
              skills: Nt.map((pe) => pe.skillId)
            }
          ]
        });
        G.ok ? Q(G.messageZh) : P(G.error ?? G.messageZh);
      } catch (G) {
        P(G instanceof Error ? G.message : String(G));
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
              onClick: () => z("soul"),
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
              onClick: () => z("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        re && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: re }),
        N && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: N }),
        u === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (w) => void ue(w), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: O,
                onChange: (w) => R(w.target.value),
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
                disabled: L || !C,
                onClick: () => void me(),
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
          W && /* @__PURE__ */ e.jsx(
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
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: Nt.map((w) => {
              const G = S.includes(w.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: G,
                    onChange: (pe) => {
                      H(
                        (he) => pe.target.checked ? [.../* @__PURE__ */ new Set([...he, w.skillId])] : he.filter((be) => be !== w.skillId)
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
              disabled: L || W || !B?.ok,
              children: L ? "保存中…" : "保存 SOUL 与技能"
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
                value: te,
                onChange: (w) => ne(w.target.value)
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
                onChange: (w) => K(w.target.value)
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
                value: _,
                onChange: (w) => U(w.target.value)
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
                value: F,
                onChange: (w) => X(w.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: L || !I,
              children: L ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function is(a) {
  return ma[a === "director-bot" || a === "visual-grade-bot" || a === "audio-beat-bot" || a === "edit-export-bot" ? a : "director-bot"];
}
function Ls({
  open: a,
  locale: n,
  pendingPatches: t,
  pendingNeedsMeCards: l,
  activeExecutionPlan: x,
  conflictSessions: c,
  autoApprovePolicy: r,
  conflictAuditLog: v,
  rolledBackAuditIds: E,
  activeComparePatchId: g,
  activeCompareCandidateId: C,
  pendingNeedsMeDecisionIds: I,
  onClose: u,
  onAcceptPatch: z,
  onRejectPatch: O,
  onToggleComparePatch: R,
  onSelectNeedsMeOption: B,
  onFreeformNeedsMeReply: f,
  onToggleSplitCompareCandidate: T,
  onToggleAutoApprovePolicy: y,
  onRollbackConflictAudit: S
}) {
  if (!a) return null;
  const H = new Set(E), M = [...v].reverse().find((k) => !H.has(k.auditId));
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
              const L = k.conflictId ? c.find((D) => D.conflictId === k.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                fa,
                {
                  locale: n,
                  card: k,
                  activePlan: x,
                  conflictSession: L,
                  autoApprovePolicy: r,
                  conflictAuditLog: v,
                  rolledBackAuditIds: E,
                  activeCompareCandidateId: C,
                  actionPending: !!I?.has(k.decisionId),
                  onSelectOption: B,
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
          const L = is(k.authorBotId), D = g === k.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${k.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: k.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${k.patchId}`,
                      onClick: () => z(k.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${D ? "aio-btn-active" : ""}`,
                      onClick: () => R(k.patchId),
                      children: D ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => O(k.patchId),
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
function $t(a) {
  return typeof a == "string" && os.test(a);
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
function pt(a, n) {
  switch (a) {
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
function ls(a, n, t) {
  return n === "all" ? !0 : n === "video" ? a.mediaKind === "video" : n === "image" ? a.mediaKind === "image" : n === "audio" ? a.mediaKind === "audio" : n === "3d_motion" ? a.category === "3d_motion" || a.mediaKind === "3d" || a.mediaKind === "motion" || a.sourceTag === "blender" || a.sourceTag === "hyperframes" : n === "render" ? a.isRenderOutput || a.category === "render" : n === "reference" ? a.isReferenceAsset || a.category === "reference" || !!(t?.has(a.uri) || t?.has(a.filePath)) : !0;
}
function ds(a) {
  return a === void 0 || !Number.isFinite(a) ? "" : a < 1024 ? `${a} B` : a < 1024 * 1024 ? `${(a / 1024).toFixed(1)} KB` : `${(a / (1024 * 1024)).toFixed(1)} MB`;
}
function cs(a) {
  if (a === void 0 || !Number.isFinite(a) || a <= 0) return "";
  if (a < 60) return `${a.toFixed(1)}s`;
  const n = Math.floor(a / 60), t = Math.round(a % 60);
  return `${n}:${String(t).padStart(2, "0")}`;
}
const Fs = s.memo(function({
  open: n,
  locale: t,
  items: l,
  loading: x = !1,
  truncated: c = !1,
  errorMessage: r = null,
  assetReferenceUris: v,
  onToggleOpen: E,
  onClose: g,
  onRefresh: C,
  onImportMedia: I,
  onAddToTimeline: u,
  onSetAsReferenceAsset: z,
  onRevealInFinder: O
}) {
  if (typeof globalThis < "u") {
    const p = globalThis;
    p.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ = (p.__OVS_RESOURCE_DRAWER_RENDER_COUNT__ ?? 0) + 1;
  }
  const [R, B] = s.useState(!1), [f, T] = s.useState("all"), [y, S] = s.useState(""), [H, M] = s.useState("latest"), [k, L] = s.useState(
    null
  ), [D, re] = s.useState(null), Q = s.useRef(null), N = s.useRef(null), P = s.useRef(null);
  s.useEffect(() => {
    if (!n) {
      L(null);
      return;
    }
    if (k) {
      const p = l.find((_) => _.id === k.id);
      p ? p !== k && L(p) : L(null);
    }
  }, [n, l, k]), s.useEffect(() => {
    if (!D) return;
    const p = setTimeout(() => re(null), 2600);
    return () => clearTimeout(p);
  }, [D]), s.useEffect(() => {
    if (!n || R || k || typeof document > "u")
      return;
    const p = (_) => {
      const U = _.target;
      U && (Q.current?.contains(U) || N.current?.contains(U) || P.current?.contains(U) || g());
    };
    return document.addEventListener("pointerdown", p, !0), document.addEventListener("mousedown", p, !0), () => {
      document.removeEventListener("pointerdown", p, !0), document.removeEventListener("mousedown", p, !0);
    };
  }, [n, R, k, g]), s.useEffect(() => {
    if (!n || typeof window > "u") return;
    const p = (_) => {
      _.key === "Escape" && (_.preventDefault(), _.stopPropagation(), k ? L(null) : g());
    };
    return window.addEventListener("keydown", p, !0), () => window.removeEventListener("keydown", p, !0);
  }, [n, k, g]);
  const te = s.useMemo(() => {
    const p = y.trim().toLowerCase(), U = [...l.filter((F) => {
      if (!ls(F, f, v))
        return !1;
      if (!p) return !0;
      const X = pt(F.sourceTag, t).toLowerCase();
      return [
        F.name,
        F.uri,
        F.filePath,
        X,
        F.assetReferenceKind ?? "",
        ...F.usedInTimelineNames
      ].join(" ").toLowerCase().includes(p);
    })];
    return U.sort((F, X) => {
      if (H === "name")
        return F.name.localeCompare(X.name, t);
      if (H === "type") {
        const W = F.mediaKind.localeCompare(X.mediaKind);
        return W !== 0 ? W : F.name.localeCompare(X.name, t);
      }
      return X.modifiedAtMs !== F.modifiedAtMs ? X.modifiedAtMs - F.modifiedAtMs : F.name.localeCompare(X.name, t);
    }), U;
  }, [l, f, v, y, H, t]), ne = s.useCallback(
    async (p, _) => {
      if (_?.stopPropagation(), !u) return;
      const U = await u(p);
      re(
        U ? t === "zh-CN" ? `已将「${p.name}」添加到时间轴` : `Added "${p.name}" to timeline` : t === "zh-CN" ? `无法添加到时间轴：${p.name}` : `Could not add "${p.name}"`
      );
    },
    [u, t]
  ), le = s.useCallback(
    async (p, _) => {
      if (_?.stopPropagation(), !z) return;
      const U = await z(p);
      re(
        U ? t === "zh-CN" ? `已设为参考资产：${p.name}` : `Saved "${p.name}" as reference asset` : t === "zh-CN" ? `设置参考资产失败：${p.name}` : `Failed to set reference "${p.name}"`
      );
    },
    [z, t]
  ), K = s.useCallback(
    async (p, _) => {
      _?.stopPropagation(), !(!O || !p.canReveal || !p.filePath) && await O(p);
    },
    [O]
  ), Y = k && $t(k.playbackUrl) ? k.playbackUrl : null;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        ref: N,
        type: "button",
        className: `ovs-reslib-floating-toggle ${n ? "ovs-reslib-floating-toggle-open" : ""}`,
        "data-testid": "resource-library-toggle",
        "aria-expanded": n,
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
    n && /* @__PURE__ */ e.jsxs(
      "aside",
      {
        ref: Q,
        className: "ovs-reslib-drawer",
        "data-testid": "resource-library-drawer",
        "data-overlay-open": "true",
        "data-pinned": String(R),
        role: "dialog",
        "aria-label": t === "zh-CN" ? "项目资源库" : "Project Resource Library",
        children: [
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-header", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-title-group", children: [
              /* @__PURE__ */ e.jsx("h2", { className: "ovs-reslib-title", children: t === "zh-CN" ? "项目资源库" : "Resource Library" }),
              /* @__PURE__ */ e.jsxs("span", { className: "ovs-reslib-header-count", children: [
                te.length,
                "/",
                l.length,
                c ? "+" : ""
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-header-actions", children: [
              I && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact ovs-reslib-header-btn",
                  "data-testid": "resource-library-import",
                  onClick: I,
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
                  className: `btn btn-secondary btn-compact ovs-reslib-pin-btn ${R ? "ovs-reslib-pin-active" : ""}`,
                  "data-testid": "resource-library-pin",
                  "aria-pressed": R,
                  title: R ? t === "zh-CN" ? "已固定（点击外部不关闭）" : "Pinned (stays open on outside click)" : t === "zh-CN" ? "固定面板" : "Pin drawer",
                  onClick: () => B((p) => !p),
                  children: R ? t === "zh-CN" ? "已固定" : "Pinned" : t === "zh-CN" ? "固定" : "Pin"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "resource-library-close",
                  "aria-label": t === "zh-CN" ? "关闭资源库" : "Close Resource Library",
                  onClick: g,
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
                value: H,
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
                const _ = f === p.id;
                return /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": _,
                    className: `ovs-reslib-cat-pill ${_ ? "ovs-reslib-cat-pill-active" : ""}`,
                    "data-testid": `resource-category-${p.id}`,
                    onClick: () => T(p.id),
                    children: t === "zh-CN" ? p.labelZh : p.labelEn
                  },
                  p.id
                );
              })
            }
          ),
          (D || r) && /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-reslib-banner ${r ? "ovs-reslib-banner-error" : ""}`,
              "data-testid": "resource-library-status",
              children: r ?? D
            }
          ),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-grid", "data-testid": "resource-library-grid", children: te.length === 0 ? /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-reslib-empty",
              "data-testid": "resource-library-empty",
              children: x ? t === "zh-CN" ? "正在扫描项目资源…" : "Indexing project resources…" : t === "zh-CN" ? "暂无匹配素材，可点击「导入本地素材」或通过 AI 生成。" : "No matching resources found."
            }
          ) : te.map((p) => {
            const _ = $t(p.playbackUrl) ? p.playbackUrl : null, U = p.isReferenceAsset || !!(v?.has(p.uri) || v?.has(p.filePath)), F = pt(p.sourceTag, t), X = [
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
                      onClick: () => L(p),
                      onKeyDown: (W) => {
                        (W.key === "Enter" || W.key === " ") && (W.preventDefault(), L(p));
                      },
                      children: [
                        p.mediaKind === "video" && _ ? /* @__PURE__ */ e.jsx(
                          "video",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: _,
                            muted: !0,
                            playsInline: !0,
                            preload: "metadata",
                            onMouseEnter: (W) => {
                              W.currentTarget.play().catch(() => {
                              });
                            },
                            onMouseLeave: (W) => {
                              W.currentTarget.pause();
                            }
                          }
                        ) : p.mediaKind === "image" && _ ? /* @__PURE__ */ e.jsx(
                          "img",
                          {
                            className: "ovs-reslib-thumb-media",
                            src: _,
                            alt: p.name,
                            loading: "lazy"
                          }
                        ) : p.mediaKind === "audio" && _ ? /* @__PURE__ */ e.jsxs(
                          "div",
                          {
                            className: "ovs-reslib-audio-preview",
                            onClick: (W) => W.stopPropagation(),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-audio-icon", "aria-hidden": "true", children: "♪" }),
                              /* @__PURE__ */ e.jsx(
                                "audio",
                                {
                                  className: "ovs-reslib-audio-player",
                                  controls: !0,
                                  preload: "metadata",
                                  src: _
                                }
                              )
                            ]
                          }
                        ) : p.brandHexColors?.length ? /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-palette-swatches", children: p.brandHexColors.slice(0, 5).map((W) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "ovs-reslib-swatch",
                            style: { backgroundColor: W },
                            title: W
                          },
                          W
                        )) }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-placeholder-preview", children: /* @__PURE__ */ e.jsx("span", { children: p.mediaKind === "3d" ? "3D" : p.mediaKind.toUpperCase() }) }),
                        p.isRenderOutput && /* @__PURE__ */ e.jsx("span", { className: "ovs-reslib-corner-pill", children: t === "zh-CN" ? "成片" : "Render" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-card-body", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-title", title: p.name, children: p.name }),
                    X.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-reslib-card-meta", children: X.join(" · ") }),
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-reslib-badges", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "ovs-reslib-badge ovs-reslib-badge-source",
                          "data-testid": "resource-source-badge",
                          children: F
                        }
                      ),
                      U && /* @__PURE__ */ e.jsx(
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
                          onClick: (W) => void ne(p, W),
                          children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-set-reference",
                          disabled: !z,
                          onClick: (W) => void le(p, W),
                          children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "resource-action-reveal",
                          disabled: !O || !p.canReveal || !p.filePath,
                          onClick: (W) => void K(p, W),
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
        ref: P,
        className: "ovs-reslib-lightbox-backdrop",
        "data-testid": "resource-library-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": k.name,
        onClick: () => L(null),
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
                    onClick: () => L(null),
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
                    onClick: () => void ne(k),
                    children: t === "zh-CN" ? "添加到时间轴" : "Add to Timeline"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-set-reference",
                    disabled: !z,
                    onClick: () => void le(k),
                    children: t === "zh-CN" ? "设为参考资产" : "Set as Reference"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": "resource-lightbox-reveal",
                    disabled: !O || !k.canReveal || !k.filePath,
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
  ks as A,
  Ss as C,
  js as D,
  $s as E,
  Os as G,
  fs as I,
  Es as M,
  Ts as O,
  Ls as P,
  Fs as R,
  Rs as S,
  Ps as T,
  wt as W,
  Is as a,
  _s as b,
  ws as c,
  ys as d,
  gs as e,
  Ns as f,
  Cs as g,
  Ms as h,
  As as i,
  zs as j,
  Ds as k,
  Ha as l,
  vs as m,
  xs as s
};
