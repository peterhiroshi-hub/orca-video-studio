/* Bundled offline from IcestoneTech/video-studio-core@272a7f045fb79d6d7fb5fb0fc5697a95b13aa8bf (@ovs/workbench-ui) */
import { am as wt, an as It, a6 as mt, MATH_EXPLAINER_TEMPLATES as ut, ao as _t, D as Et, getMathExplainerTemplate as pt, ap as Mt, aq as Ot, ar as Tt, as as dt, at as At, au as st, av as yt, aw as Dt, ax as zt, ay as Pt, ae as $t, al as Ft, ak as Lt, aa as Rt, az as Bt, aA as Ut, aB as Vt, aC as Ht, aD as Ze, containsPlaintextApiCredential as qe, DEFAULT_BUILTIN_OVS_SKILLS as ht, hasRedLinesHeading as We, hasUnclosedCodeFence as bt, a3 as Gt } from "./core-schema.js";
import { g as Kt, u as Zt, b as qt, a as Wt, S as Yt, N as Xt } from "./workbench-components.js";
import { j as e, r as o } from "./react-vendor.js";
import { o as nt, M as xt, P as vt, m as gt, g as Qt, n as Jt } from "./ovs-engines.js";
function ya(n) {
  return wt(n);
}
function Ca(n, t) {
  return It(n, t);
}
const jt = Object.freeze([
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
]), ka = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Sa = Object.freeze([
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
function wa(n, t = 120, d = 48e3) {
  const h = Math.max(1, Math.min(30, n)), p = Math.max(60, Math.min(200, t)), i = Math.round(h * d), b = new Float32Array(i), C = Math.round(60 / p * d), k = Math.round(0.025 * d);
  for (let x = 0; x < i; x += C) {
    const N = Math.min(i, x + k);
    for (let w = x; w < N; w += 1) {
      const c = 1 - (w - x) / k, $ = (w - x) / d;
      b[w] = 0.85 * c * Math.sin(2 * Math.PI * 120 * $);
    }
  }
  return b;
}
const ea = [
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
];
function Ia({
  open: n,
  locale: t,
  permissionMode: d,
  budgetGuard: h,
  projectSpentUsd: p,
  costLedger: i,
  onChangePermissionMode: b,
  onUpdateBudgetCap: C,
  onOpenModelSettings: k
}) {
  if (!n) return null;
  const x = Math.max(0.01, h.projectCostCapUsd), N = Math.min(100, Math.round(p / x * 100)), w = `$${p.toFixed(2)}/$${Number.isInteger(h.projectCostCapUsd) ? h.projectCostCapUsd.toFixed(0) : h.projectCostCapUsd.toFixed(2)}`;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-cost-ledger-panel ovs-composer-upward-popover ovs-guardrail-popover",
      "data-testid": "cost-ledger-panel",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "执行护栏与费用预算" : "Guardrail & Budget",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
          /* @__PURE__ */ e.jsxs("strong", { children: [
            "🛡 ",
            t === "zh-CN" ? "执行护栏与费用预算" : "Execution Guardrail & Budget"
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", "data-testid": "guardrail-budget-summary", children: [
            "单次上限 $",
            h.runCostCapUsd.toFixed(2),
            " · 工程 ",
            w
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-modes", role: "radiogroup", "aria-label": "执行权限模式", children: ea.map((c) => {
          const $ = d === c.mode;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": $,
              className: `aio-chip-btn ${$ ? "aio-btn-active" : ""}`,
              "data-testid": `guardrail-mode-${c.mode}`,
              title: c.descZh,
              onMouseDown: (A) => A.preventDefault(),
              onClick: () => b?.(c.mode),
              children: t === "zh-CN" ? c.labelZh : c.labelEn
            },
            c.mode
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-guardrail-progress", "aria-label": "预算进度", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-guardrail-progress-bar", children: /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "ovs-guardrail-progress-fill",
              style: { width: `${N}%` }
            }
          ) }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
            N,
            "%"
          ] })
        ] }),
        C && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
          [
            { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
            { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
            { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
          ].map((c) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${h.runCostCapUsd === c.run ? "aio-btn-active" : ""}`,
              onMouseDown: ($) => $.preventDefault(),
              onClick: () => C(c.run, c.proj),
              children: c.label
            },
            c.label
          )),
          k && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-chip-btn aio-chip-accent",
              "data-testid": "ledger-open-model-settings-btn",
              onMouseDown: (c) => c.preventDefault(),
              onClick: k,
              children: "模型与密钥设置"
            }
          )
        ] }),
        i.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: i.slice(-6).map((c) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
            mt(c.stepId),
            " ·",
            " ",
            mt(c.providerId)
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
            "$",
            (c.actualCostUsd ?? c.estimatedCostUsd).toFixed(2)
          ] })
        ] }, c.entryId)) })
      ]
    }
  );
}
const ta = {
  low: "Low",
  medium: "Med",
  high: "High",
  xhigh: "XHigh"
};
function _a({
  open: n,
  locale: t,
  orcaConnected: d,
  loadingEngines: h = !1,
  loadingModels: p = !1,
  engines: i,
  models: b,
  selectedAgentId: C,
  selectedModelId: k,
  selectedEffort: x,
  hasActiveSession: N,
  onSelectEngine: w,
  onSelectModel: c,
  onSelectEffort: $
}) {
  if (!n) return null;
  const A = !d || i.length === 0, M = b.find((u) => u.modelId === k) ?? b.find((u) => u.isDefault) ?? b[0] ?? null, D = !!(M && M.effortsKnown !== !1 && M.efforts.length > 0);
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-model-picker-popover",
      "data-testid": "composer-model-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "选择引擎与模型" : "Select Agent & Model",
      children: A ? /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "ovs-model-offline-box",
          "data-testid": "composer-model-offline-notice",
          children: [
            /* @__PURE__ */ e.jsx("strong", { children: h ? "正在检测本机 Agent 引擎…" : "离线内置引擎（未连接 Orca）" }),
            /* @__PURE__ */ e.jsx("small", { children: "连接 Orca 后将自动加载本机真实已安装引擎（Codex / Antigravity / Claude 等）与对应模型列表。" })
          ]
        }
      ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "已安装引擎" : "ENGINES" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", role: "tablist", children: i.map((u) => {
          const _ = u.agentId === C;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": _,
              className: `aio-chip-btn ${_ ? "aio-btn-active" : ""}`,
              "data-testid": `composer-engine-${u.agentId}`,
              onMouseDown: (S) => S.preventDefault(),
              onClick: () => w(u.agentId),
              children: u.displayName
            },
            u.agentId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "可用模型" : "MODELS" }),
        p ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在读取真实模型目录…" }) : b.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "该引擎使用默认配置模型（未声明独立模型列表）" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-model-options-list", role: "listbox", children: b.map((u) => {
          const _ = u.modelId === M?.modelId;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": _,
              className: `ovs-harness-menu-item ${_ ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `composer-model-option-${u.modelId}`,
              onMouseDown: (S) => S.preventDefault(),
              onClick: () => c(
                u.modelId,
                u.defaultEffort ?? u.efforts[0]
              ),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  _ ? "✓ " : "",
                  u.label
                ] }),
                u.isDefault && /* @__PURE__ */ e.jsx("span", { children: "默认" })
              ] })
            },
            u.modelId
          );
        }) }),
        D && M && /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-effort-section", "data-testid": "composer-effort-picker", children: [
          /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "推理深度 (Effort)" : "REASONING EFFORT" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-effort-pills", children: M.efforts.map((u) => {
            const _ = (x ?? M.defaultEffort) === u;
            return /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-chip-btn ${_ ? "aio-btn-active" : ""}`,
                "data-testid": `composer-effort-${u}`,
                onMouseDown: (S) => S.preventDefault(),
                onClick: () => $(u),
                children: ta[u]
              },
              u
            );
          }) })
        ] }),
        N && /* @__PURE__ */ e.jsx("div", { className: "ovs-model-rotation-hint", "data-testid": "composer-model-rotation-hint", children: "切换模型将在下次发送时自动开启新对话并带入当前工程上下文" })
      ] })
    }
  );
}
function Ea({
  open: n,
  locale: t,
  onPickAttachment: d,
  onTriggerMention: h,
  onTriggerSlash: p,
  onTriggerSkills: i
}) {
  return n ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-plus-menu-popover",
      "data-testid": "composer-plus-menu-popover",
      role: "menu",
      "aria-label": t === "zh-CN" ? "创作工具菜单" : "Composer Actions",
      children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "menuitem",
            className: "ovs-harness-menu-item",
            "data-testid": "harness-attach-file-btn",
            onMouseDown: (b) => b.preventDefault(),
            onClick: d,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "📎 ",
                t === "zh-CN" ? "添加附件" : "Attachment"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "视频 / 音频 / 图片" : "Media & files" })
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
            onMouseDown: (b) => b.preventDefault(),
            onClick: h,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "@ ",
                t === "zh-CN" ? "点名成员" : "Mention Member"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "指定成员或 @everyone" : "Target member" })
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
            onMouseDown: (b) => b.preventDefault(),
            onClick: p,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "/ ",
                t === "zh-CN" ? "快捷指令" : "Slash Command"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "规划 / 调色 / 卡点" : "Workflows" })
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
            onMouseDown: (b) => b.preventDefault(),
            onClick: i,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                "✦ ",
                t === "zh-CN" ? "创作技能" : "Creative Skill"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "预设视频编排技能" : "Installed skills" })
            ] })
          }
        )
      ]
    }
  ) : null;
}
function Ma({
  open: n,
  locale: t,
  members: d,
  defaultResponderBotId: h,
  mentionOnly: p,
  onSelectResponder: i,
  onSelectMentionOnly: b
}) {
  return n ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-replies-popover",
      "data-testid": "composer-replies-popover",
      role: "listbox",
      "aria-label": t === "zh-CN" ? "选择默认回复成员" : "Default Responder",
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: t === "zh-CN" ? "默认接单成员" : "DEFAULT RESPONDER" }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-replies-list", role: "presentation", children: d.map((C) => {
          const k = !p && C.botId === h;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": k,
              className: `ovs-harness-menu-item ${k ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `replies-option-${C.botId}`,
              onMouseDown: (x) => x.preventDefault(),
              onClick: () => i(C.botId),
              children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  k ? "✓ " : "",
                  C.displayName
                ] }),
                /* @__PURE__ */ e.jsx("span", { children: C.paused ? "已暂停" : C.isRemoteHost ? C.hostLabel ?? "远端" : "本机" })
              ] })
            },
            C.botId
          );
        }) }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-header-menu-divider" }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "option",
            "aria-selected": p,
            className: `ovs-harness-menu-item ${p ? "ovs-menu-item-selected" : ""}`,
            "data-testid": "replies-mention-only-btn",
            onMouseDown: (C) => C.preventDefault(),
            onClick: b,
            children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
              /* @__PURE__ */ e.jsxs("strong", { children: [
                p ? "✓ " : "",
                t === "zh-CN" ? "仅 @ 点名触发" : "Mentions only"
              ] }),
              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "未 @ 时不自动派单" : "No auto-lead" })
            ] })
          }
        )
      ]
    }
  ) : null;
}
function Oa({
  open: n,
  locale: t,
  memberName: d,
  environments: h,
  activeEnvironmentId: p,
  sessions: i,
  activeSessionId: b,
  loading: C = !1,
  onClose: k,
  onSelectEnvironment: x,
  onSelectSession: N,
  onCreateNewSession: w,
  onRenameSession: c
}) {
  const [$, A] = o.useState(null), [M, D] = o.useState("");
  return n ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-session-popover",
      "data-testid": "member-session-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "对话会话切换与主机环境" : "Sessions & Host",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-popover-head", children: [
          /* @__PURE__ */ e.jsxs("strong", { children: [
            d,
            " · 对话与运行环境"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-popover-head-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "session-new-chat-btn",
                onMouseDown: (u) => u.preventDefault(),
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
                onMouseDown: (u) => u.preventDefault(),
                onClick: k,
                children: "×"
              }
            )
          ] })
        ] }),
        h.length > 0 && x && /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-env-bar", "data-testid": "session-env-switcher", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-mention-heading", children: "运行主机" }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-model-engine-tabs", children: h.map((u) => /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-chip-btn ${u.id === p ? "aio-btn-active" : ""}`,
              "data-testid": `session-env-option-${u.id}`,
              disabled: !u.reachable,
              onMouseDown: (_) => _.preventDefault(),
              onClick: () => x(u.id),
              children: [
                "🖥 ",
                u.label
              ]
            },
            u.id
          )) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "成员对话列表" }),
        C ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "正在同步对话列表…" }) : i.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-model-empty", children: "暂无已有对话；发送消息或点击「+ 新建对话」将自动在后台开启会话。" }) : /* @__PURE__ */ e.jsx("div", { className: "ovs-session-list", role: "listbox", children: i.map((u) => {
          const _ = u.sessionId === b, S = u.isGroupReadonlyProxy || u.state === "closed";
          return /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `ovs-session-row ${_ ? "ovs-menu-item-selected" : ""}`,
              "data-testid": `session-row-${u.sessionId}`,
              children: $ === u.sessionId ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-session-rename-form", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": `session-rename-input-${u.sessionId}`,
                    value: M,
                    onChange: (j) => D(j.target.value),
                    onKeyDown: (j) => {
                      if (j.key === "Enter") {
                        j.preventDefault();
                        const I = M.trim();
                        I && c(u.sessionId, I), A(null);
                      } else j.key === "Escape" && (j.preventDefault(), A(null));
                    },
                    autoFocus: !0
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": `session-rename-save-${u.sessionId}`,
                    onClick: () => {
                      const j = M.trim();
                      j && c(u.sessionId, j), A(null);
                    },
                    children: "保存"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: () => A(null),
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
                    disabled: S,
                    className: "ovs-session-select-btn",
                    "data-testid": `session-select-${u.sessionId}`,
                    onMouseDown: (j) => j.preventDefault(),
                    onClick: () => N(u.sessionId),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-title", children: [
                        _ ? "✓ " : "",
                        u.title
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-session-badges", children: [
                        u.isHome && /* @__PURE__ */ e.jsx("small", { children: "Home" }),
                        u.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "群只读" }),
                        u.modelId && /* @__PURE__ */ e.jsx("small", { children: u.modelId })
                      ] })
                    ]
                  }
                ),
                !S && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    "data-testid": `session-rename-btn-${u.sessionId}`,
                    "aria-label": `重命名 ${u.title}`,
                    onMouseDown: (j) => j.preventDefault(),
                    onClick: () => {
                      A(u.sessionId), D(u.title);
                    },
                    children: "重命名"
                  }
                )
              ] })
            },
            u.sessionId
          );
        }) })
      ]
    }
  ) : null;
}
function Ta({
  generationCard: n,
  locale: t,
  open: d,
  connectedMemberCount: h = 0,
  project: p,
  activeClip: i,
  activeGraph: b,
  luts: C,
  onToggleOpen: k,
  onUpdateColorGrade: x,
  onUpdateLut3d: N,
  onUpdateAudioMix: w,
  onSnapCutsToBeats: c,
  onApplyMotionTemplate: $,
  onSetClipTransition: A,
  onApplyCommercialMotion: M,
  onClearCommercialMotion: D,
  onApplyMotion3D: u,
  onClearMotion3D: _,
  onApplyProgrammaticMotion: S,
  onClearProgrammaticMotion: j,
  manimProbe: I = null,
  onApplyMathExplainer: O,
  onClearMathExplainer: B,
  onUpdateSubtitleCue: V
}) {
  const [E, te] = o.useState(
    jt[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [G, T] = o.useState("in"), [z, oe] = o.useState("circleopen"), [W, ae] = o.useState(0.6), [X, q] = o.useState("kinetic_title"), [Y, F] = o.useState(
    nt[0].defaultParams.title
  ), [re, K] = o.useState(
    nt[0].defaultParams.subtitle
  ), [Q, m] = o.useState(320), [se, de] = o.useState("#38BDF8"), Z = xt[0], [g, P] = o.useState(Z.id), [le, xe] = o.useState(
    Z.defaultScene.headline
  ), [ue, be] = o.useState(
    Z.defaultScene.subtitle
  ), [ve, ge] = o.useState(
    Z.defaultScene.accentColor
  ), [J, fe] = o.useState(
    Z.defaultScene.cameraOrbitDeg
  ), [R, ne] = o.useState(
    Z.defaultPostprocessing
  ), y = vt[0], [U, ce] = o.useState(y.id), [je, he] = o.useState(
    y.defaultParams.title
  ), [Ce, Be] = o.useState(
    y.defaultParams.subtitle
  ), [Pe, $e] = o.useState(y.defaultParams.bpm), [Ie, ke] = o.useState(
    y.defaultParams.accentColor
  ), Ne = ut[0], [_e, Ee] = o.useState(Ne.id), [me, r] = o.useState(
    Ne.defaultScene.title
  ), [H, L] = o.useState(
    Ne.defaultScene.subtitle
  ), [ie, De] = o.useState(
    Ne.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [ze, Se] = o.useState(
    Ne.defaultScene.accentColor
  ), Qe = (a) => {
    Ee(a);
    const v = pt(a);
    r(v.defaultScene.title), L(v.defaultScene.subtitle), De(
      v.defaultScene.equations[0] ?? v.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Se(v.defaultScene.accentColor);
  }, Je = (a) => {
    P(a);
    const v = gt(a);
    xe(v.defaultScene.headline), be(v.defaultScene.subtitle), ge(v.defaultScene.accentColor), fe(v.defaultScene.cameraOrbitDeg), ne(v.defaultPostprocessing);
  }, et = (a) => {
    ce(a);
    const v = Jt(a);
    he(v.defaultParams.title), Be(v.defaultParams.subtitle), $e(v.defaultParams.bpm), ke(v.defaultParams.accentColor);
  }, tt = (a) => {
    q(a);
    const v = Qt(a);
    F(v.defaultParams.title), K(v.defaultParams.subtitle), m(v.defaultParams.kpiValue), de(v.defaultParams.accentColor);
  }, Me = b?.nodes.find((a) => a.kind === "color_grade"), ye = b?.nodes.find((a) => a.kind === "lut_3d"), pe = Me && Me.kind === "color_grade" ? Me.params : _t, at = Kt(C), Fe = p.audioMixSpec, Le = Fe && Fe.targetLufs <= -15 ? -16 : -14, Ue = Fe?.ducking.enabled ?? !0, Re = Fe?.ducking.attenuationDb ?? -8, Oe = p.tracks.find((a) => a.kind === "subtitle"), Ve = Oe?.clips[0] ?? null, Te = Ve?.subtitleCues[0] ?? null, Ae = (a) => {
    !b || !Me || Me.kind !== "color_grade" || x(b.id, Me.id, {
      ...pe,
      ...a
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
            onClick: k,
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
              n,
              i?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((a) => typeof i.metadata?.[a] == "string" ? /* @__PURE__ */ e.jsx("p", { children: i.metadata[a] }, a) : null)
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    pe.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: pe.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (a) => Ae({ exposure: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    pe.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: pe.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (a) => Ae({ contrast: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    pe.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: pe.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (a) => Ae({ saturation: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    pe.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: pe.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (a) => Ae({ temperature: Number(a.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    pe.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: pe.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (a) => {
                        const v = Number(a.target.value);
                        Ae({ lift: [v, v, v] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    pe.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: pe.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (a) => {
                        const v = Number(a.target.value);
                        Ae({ gamma: [v, v, v] });
                      }
                    }
                  )
                ] }),
                ye && ye.kind === "lut_3d" && b && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: ye.params.lutId ?? "__none__",
                        onChange: (a) => N(
                          b.id,
                          ye.id,
                          a.target.value === "__none__" ? null : a.target.value,
                          ye.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          at.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.id, children: a.title }, a.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(ye.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: ye.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (a) => N(
                          b.id,
                          ye.id,
                          ye.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${Le === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => w(-14, Ue, Re),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Le === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => w(-16, Ue, Re),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Ue,
                      onChange: (a) => w(
                        Le,
                        a.target.checked,
                        Re
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Re,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: c,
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
                            className: `btn btn-secondary btn-compact ${G === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => T("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${G === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => T("out"),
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
                            value: z,
                            onChange: (a) => oe(
                              a.target.value
                            ),
                            children: Et.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.presetId, children: t === "zh-CN" ? `${a.displayNameZh} (${a.presetId})` : a.displayNameEn }, a.presetId))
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
                            onChange: (a) => ae(Number(a.target.value))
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
                            disabled: !i,
                            onClick: () => {
                              i && A?.(i.id, G, {
                                id: `tr_${i.id}_${G}`,
                                presetId: z,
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
                            disabled: !i || !(G === "in" ? i.transitionIn : i.transitionOut),
                            onClick: () => {
                              i && A?.(i.id, G, null);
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
                          children: nt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${X === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${a.id}`,
                              onClick: () => tt(a.id),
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
                            value: Y,
                            onChange: (a) => F(a.target.value)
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
                            value: re,
                            onChange: (a) => K(a.target.value)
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
                              value: Q,
                              onChange: (a) => m(Math.max(0, Number(a.target.value) || 0))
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
                              value: se,
                              onChange: (a) => de(a.target.value)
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
                            disabled: !i,
                            onClick: () => {
                              i && M?.(i.id, X, {
                                title: Y.trim() || "ORCA VIDEO STUDIO",
                                subtitle: re,
                                kpiValue: Q,
                                accentColor: se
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
                            disabled: !i || !i.metadata?.commercialMotion,
                            onClick: () => {
                              i && D?.(i.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: xt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${g === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${a.id}`,
                              onClick: () => Je(a.id),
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
                                value: le,
                                onChange: (a) => xe(a.target.value)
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
                                  value: ue,
                                  onChange: (a) => be(a.target.value)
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
                                  value: ve,
                                  onChange: (a) => ge(a.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              J,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: J,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (a) => fe(Number(a.target.value))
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
                                  checked: R.bloom.enabled,
                                  onChange: (a) => ne((v) => ({
                                    ...v,
                                    bloom: { ...v.bloom, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                R.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            R.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: R.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (a) => ne((v) => ({
                                  ...v,
                                  bloom: { ...v.bloom, intensity: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: R.glitch.enabled,
                                  onChange: (a) => ne((v) => ({
                                    ...v,
                                    glitch: { ...v.glitch, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(R.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            R.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: R.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (a) => ne((v) => ({
                                  ...v,
                                  glitch: { ...v.glitch, intensity: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: R.noise.enabled,
                                  onChange: (a) => ne((v) => ({
                                    ...v,
                                    noise: { ...v.noise, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(R.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            R.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: R.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (a) => ne((v) => ({
                                  ...v,
                                  noise: { ...v.noise, opacity: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: R.depthOfField.enabled,
                                  onChange: (a) => ne((v) => ({
                                    ...v,
                                    depthOfField: {
                                      ...v.depthOfField,
                                      enabled: a.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                R.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            R.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: R.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (a) => ne((v) => ({
                                  ...v,
                                  depthOfField: {
                                    ...v.depthOfField,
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
                                  checked: R.vignette.enabled,
                                  onChange: (a) => ne((v) => ({
                                    ...v,
                                    vignette: { ...v.vignette, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(R.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            R.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: R.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (a) => ne((v) => ({
                                  ...v,
                                  vignette: { ...v.vignette, darkness: Number(a.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: R.godRays.enabled,
                                  onChange: (a) => ne((v) => ({
                                    ...v,
                                    godRays: { ...v.godRays, enabled: a.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                R.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            R.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: R.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (a) => ne((v) => ({
                                  ...v,
                                  godRays: { ...v.godRays, exposure: Number(a.target.value) }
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
                                disabled: !i,
                                onClick: () => {
                                  if (!i) return;
                                  const a = gt(g);
                                  u?.(i.id, {
                                    ...a.defaultScene,
                                    presetId: g,
                                    headline: le.trim() || "ORCA STUDIO 3D",
                                    subtitle: ue,
                                    accentColor: ve,
                                    cameraOrbitDeg: J,
                                    postprocessing: R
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
                                disabled: !i || !i.motion3D,
                                onClick: () => {
                                  i && _?.(i.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: vt.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${U === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${a.id}`,
                              onClick: () => et(a.id),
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
                                value: je,
                                onChange: (a) => he(a.target.value)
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
                                  value: Pe,
                                  onChange: (a) => $e(Math.max(40, Math.min(240, Number(a.target.value) || 120)))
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
                                  value: Ie,
                                  onChange: (a) => ke(a.target.value)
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
                                disabled: !i,
                                onClick: () => {
                                  i && S?.(i.id, U, {
                                    title: je.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: Ce,
                                    bpm: Pe,
                                    accentColor: Ie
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
                                disabled: !i || !i.metadata?.programmaticMotion,
                                onClick: () => {
                                  i && j?.(i.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ut.map((a) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${_e === a.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${a.id}`,
                              onClick: () => Qe(a.id),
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
                                value: me,
                                onChange: (a) => r(a.target.value)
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
                                  value: ie,
                                  onChange: (a) => De(a.target.value)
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
                                  value: ze,
                                  onChange: (a) => Se(a.target.value)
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
                                disabled: !i,
                                onClick: () => {
                                  if (!i) return;
                                  const a = pt(_e), v = ie.trim(), Ke = v ? [v, ...a.defaultScene.equations.slice(1)] : [...a.defaultScene.equations];
                                  O?.(i.id, {
                                    ...a.defaultScene,
                                    templateId: _e,
                                    title: me.trim() || a.defaultScene.title,
                                    subtitle: H,
                                    equations: Ke,
                                    accentColor: ze,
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
                                disabled: !i || !i.mathExplainer,
                                onClick: () => {
                                  i && B?.(i.id);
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
                          value: E,
                          onChange: (a) => te(a.target.value),
                          children: jt.map((a) => /* @__PURE__ */ e.jsx("option", { value: a.id, children: a.name }, a.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !i,
                          onClick: () => {
                            i && $(i.id, E);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    Oe && Ve && Te && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Te.text,
                          onChange: (a) => V(Oe.id, Ve.id, {
                            ...Te,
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
}
const aa = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Aa({
  open: n,
  locale: t,
  projectName: d,
  orcaHostProbe: h,
  orcaConnection: p,
  orcaGroupTitle: i,
  discoveredBots: b,
  boundProjectPath: C,
  probing: k,
  onClose: x,
  onRecheckHost: N,
  onOpenOrcaApp: w,
  onImportTeam: c,
  onBindAndWatchProject: $,
  onCopyText: A
}) {
  const [M, D] = o.useState(null), [u, _] = o.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!n) return null;
  const S = h?.status ?? "not_installed", j = h?.installPluginCommand ?? Mt, I = C ?? p?.boundProjectPath ?? null, O = p?.liveSyncPhase ?? (I ? "watching" : "unbound"), B = b.filter((T) => T.origin === "orca_real_bot"), V = B.filter((T) => T.signals.explicitProjectBinding || T.linkState === "linked_ready"), E = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void w().then(D),
      children: "在 Orca 中打开"
    }
  ), te = async () => {
    const T = await A(j);
    D(
      T ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${j}`
    );
  }, G = async () => {
    let T = I;
    if (T || (T = await $()), !T) return;
    const z = T, oe = Ot({
      projectFilePath: z,
      projectName: d,
      userIntentZh: u.trim() || "请四位 Bot 协同优化当前视频工程"
    }), W = await A(oe);
    D(
      W ? `已复制多 Bot 协作指令（已嵌入工程路径：${z}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": S,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: h?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: x,
              children: "×"
            }
          )
        ] }),
        S === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: j }),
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
              disabled: k,
              onClick: N,
              children: k ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        S === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            E,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: k,
                onClick: N,
                children: k ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        S === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: j }),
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
              disabled: k,
              onClick: N,
              children: k ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        S === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: V.length > 0 ? aa[O] ?? O : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${B.length} 位本机/远端真实 Bot` }),
          i?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: t === "zh-CN" ? `已绑定 Orca 协作群「${i}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${i}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          V.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: V.map((T) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: T.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: T.isRemoteHost ? `远端 · ${T.hostLabel ?? T.server?.name ?? T.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: T.paused ? "暂停" : T.linkState === "linked_ready" && h?.runtimeReachable ? "在线" : "待命" })
          ] }, T.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: I ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: u,
                onChange: (T) => _(T.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            E,
            V.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: c, children: "导入 Orca 团队" }),
            !I && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  $().then((T) => {
                    T && D(`已绑定并开启 Live Sync：${T}`);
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
                onClick: () => void G(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        M && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: M })
      ]
    }
  );
}
const sa = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Ct = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function na(n, t) {
  const d = n instanceof Error ? n.message : typeof n == "string" ? n : n != null ? String(n) : "", h = `${t ?? ""} ${d}`.replace(/`/g, "").trim(), p = h.toUpperCase(), i = h.toLowerCase();
  if (p.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (p.includes("UNTRUSTED_REPO_PATH") || p.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (p.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (p.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (p.includes("AUTH_REQUIRED") || i.includes("not logged into any github hosts") || i.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (p.includes("REMOTE_CONFLICT") || i.includes("non-fast-forward") || i.includes("fetch first") || i.includes("updates were rejected") || i.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (p.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (p.includes("INVALID_BRANCH_NAME"))
    return i.includes("directly from") || i.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (p.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (p.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (p.includes("ETIMEDOUT") || p.includes("ECONNREFUSED") || i.includes("timed out") || i.includes("timeout") || i.includes("could not resolve host") || i.includes("failed to connect") || i.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (p.includes("GH_COMMAND_FAILED") || p.includes("GIT_COMMAND_FAILED"))
    return i.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const b = d.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !b || Ct.test(b) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : b;
}
function Ge(n, t) {
  const d = t.repoSlug.trim(), h = t.commitMessage.trim(), p = t.branchName.trim();
  switch (n) {
    case "init_backup":
      return {
        ...h ? { commitMessage: h } : {},
        ...d ? { repoFullName: d } : {}
      };
    case "connect_repo":
      return {
        ...d ? { repoFullName: d } : {},
        ...h ? { commitMessage: h } : {}
      };
    case "commit_version":
      return {
        ...h ? { commitMessage: h } : {}
      };
    case "create_variant_branch":
      return {
        branchName: p || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: h || "剪辑方案评审 PR"
      };
  }
}
function Da({
  open: n,
  locale: t,
  githubBinding: d,
  boundProjectPath: h,
  busy: p,
  statusMessage: i,
  onClose: b,
  onBindProject: C,
  onRunAction: k
}) {
  const [x, N] = o.useState(d?.repoFullName ?? ""), [w, c] = o.useState("variant/warm-cut"), [$, A] = o.useState("保存当前剪辑版本"), M = o.useRef(d?.repoFullName);
  if (o.useEffect(() => {
    const I = d?.repoFullName;
    I && I !== M.current && (M.current = I, N((O) => O.trim().length === 0 ? I : O));
  }, [d?.repoFullName]), !n) return null;
  const D = d?.status ?? "not_connected", u = d?.pendingChangeSummary ?? [], _ = {
    repoSlug: x,
    commitMessage: $,
    branchName: w
  }, S = d?.repoFullName ? `ovs-offline://github.com/${d.repoFullName}` : null, j = i ? Ct.test(i) ? na(i) : i.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": D,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: sa[D] ?? D })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: b,
              children: "×"
            }
          )
        ] }),
        D === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "需要本机 GitHub CLI 认证" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: d?.authGuidanceText ? d.authGuidanceText.replace(/`/g, "") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                "请在终端运行 ",
                /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }),
                " ",
                "完成官方登录。工作台绝不采集、输入或保存任何明文 Token。"
              ] }) }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-cmd-box", children: /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }) })
            ]
          }
        ),
        !h && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-onboarding-card aio-github-guide",
            "data-testid": "github-two-step-guide",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第一步：保存独立工程目录" }),
                /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
                  "将工程保存到专属文件夹（默认位于",
                  " ",
                  /* @__PURE__ */ e.jsx("code", { children: "~/Documents/OrcaVideoStudio/项目名/" }),
                  "），自动配置",
                  " ",
                  /* @__PURE__ */ e.jsx("code", { children: ".gitignore" }),
                  " 排除大型媒体文件并开启实时同步。"
                ] }),
                C && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: p,
                    onClick: () => void C(),
                    children: p ? "正在打开保存框…" : "保存独立工程目录"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第二步：连接或创建 GitHub 仓库" }),
                /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
                  "保存完成后，填写下方 ",
                  /* @__PURE__ */ e.jsx("code", { children: "owner/repo" }),
                  " ",
                  "即可绑定已有仓库或自动创建私有仓库并推送版本。"
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          h && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: h,
                children: h
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: d?.repoFullName ?? "未关联" })
          ] }),
          S && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: S })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: d?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              u.length,
              " 项"
            ] })
          ] }),
          d?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: d.lastCommitSha.slice(0, 10) })
          ] }),
          d?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-pr-url", children: d.openPrUrl })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "仓库标识（owner/repo，不存在将自动创建私有仓库）" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-repo-input",
                placeholder: "例如 IcestoneTech/brand-promo-project",
                value: x,
                onChange: (I) => N(I.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "提交说明" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                value: $,
                onChange: (I) => A(I.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "变体分支名" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-branch-input",
                value: w,
                onChange: (I) => c(I.target.value)
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-action-grid", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-init-backup",
              disabled: p,
              onClick: () => k(
                "init_backup",
                Ge("init_backup", _)
              ),
              children: "初始化安全备份"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-connect-repo",
              disabled: p,
              onClick: () => k(
                "connect_repo",
                Ge("connect_repo", _)
              ),
              children: "绑定/创建远程仓库"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "github-action-commit-version",
              disabled: p,
              onClick: () => k(
                "commit_version",
                Ge("commit_version", _)
              ),
              children: "提交当前版本"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-create-branch",
              disabled: p,
              onClick: () => k(
                "create_variant_branch",
                Ge("create_variant_branch", _)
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
              onClick: () => k(
                "open_review_pr",
                Ge("open_review_pr", _)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        j && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: j
          }
        )
      ]
    }
  );
}
function za({
  open: n,
  locale: t,
  revision: d,
  invariantsValid: h,
  boundProjectPath: p,
  diagnostics: i,
  statusNote: b,
  onClose: C,
  onOpenProjectFile: k,
  onNewProject: x,
  onSaveProjectFile: N,
  onSaveProjectFileAs: w,
  onOpenModelSettings: c
}) {
  return n ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-system-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "工程文件与运行状态" : "Project & Diagnostics",
      "data-testid": "system-status-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "工程文件与本地运行状态" : "Project & Diagnostics" }),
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
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          x && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: x,
              children: "新建工程"
            }
          ),
          k && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: k,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          N && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: N,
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
          c && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                C(), c();
              },
              children: "模型与密钥设置"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: p ?? "未保存到磁盘" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修订版本" }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "Rev ",
              d
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: h ? "正常" : "需要修复" })
          ] }),
          i && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: i.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: i.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                i.platform,
                " / ",
                i.arch
              ] })
            ] })
          ] })
        ] }),
        b && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: b })
      ]
    }
  ) : null;
}
const ia = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], it = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Pa({
  project: n,
  open: t,
  initialFormat: d = "otio",
  manifests: h = n.exportManifests,
  outputDir: p = ".work/renders",
  overlayAssets: i,
  captureOverlayAssets: b,
  provider: C,
  onClose: k,
  onPlanExport: x,
  hostAdapter: N
}) {
  const [w, c] = o.useState(d), [$, A] = o.useState(!0), [M, D] = o.useState(!0), [u, _] = o.useState(
    "relative"
  ), [S, j] = o.useState("h264_videotoolbox"), [I, O] = o.useState(!1), [B, V] = o.useState("mp4"), [E, te] = o.useState(null), [G, T] = o.useState(!1), [z, oe] = o.useState(!1), [W, ae] = o.useState(""), [X, q] = o.useState(), Y = o.useRef(), F = w === "local-render", re = !!N?.runLocalFfmpegExport, K = F ? N?.runLocalFfmpegExport : void 0, Q = Zt(n, t && K ? N?.resolveMediaPlaybackUrl : void 0), [m, se] = o.useState(), de = m === n.revision;
  o.useEffect(() => {
    se(void 0), q(void 0);
  }, [t, n.id, F]);
  const Z = Q.pending || Q.empty || !!Q.missing.length && !de, g = S === "prores_ks" ? "mov" : B, P = o.useMemo(() => ({
    videoCodec: S,
    container: g,
    audioCodec: S === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${n.revision}.${g}`
  }), [g, n.revision, S]), le = S === "prores_ks" && I, xe = o.useMemo(
    () => qt(n, w, {
      otio: { includeTakeCandidates: $ },
      fcpxml: { includeSubtitles: M, mediaPathMode: u },
      localRender: P,
      alphaMode: le ? "straight" : "none",
      outputDir: p,
      overlayAssets: i,
      // Only the main process can supply authorized media and temporary stills.
      provider: K ? null : C
    }),
    [
      n,
      w,
      K,
      $,
      M,
      u,
      P,
      le,
      p,
      i,
      C
    ]
  ), [ue, be] = o.useState(
    null
  ), [ve, ge] = o.useState(!1);
  o.useEffect(() => {
    if (!t || K || w !== "local-render" || !b || i) {
      be(null), ge(!1);
      return;
    }
    let y = !1;
    const U = typeof AbortController < "u" ? new AbortController() : null;
    return be(null), ge(!0), Wt(n, w, {
      otio: { includeTakeCandidates: $ },
      fcpxml: { includeSubtitles: M, mediaPathMode: u },
      localRender: P,
      alphaMode: le ? "straight" : "none",
      outputDir: p,
      captureOverlayAssets: b,
      ...U ? { signal: U.signal } : {},
      provider: C
    }).then((ce) => {
      y || U?.signal.aborted || be(ce);
    }).catch(() => {
      y || U?.signal.aborted || be(null);
    }).finally(() => {
      y || U?.signal.aborted || ge(!1);
    }), () => {
      y = !0, U?.abort();
    };
  }, [
    t,
    n,
    w,
    $,
    M,
    u,
    P,
    K,
    le,
    p,
    i,
    b,
    C
  ]);
  const J = ue ?? xe;
  o.useEffect(() => N?.onLocalFfmpegExportProgress?.(({ jobId: y, percent: U }) => {
    Y.current?.id === y && Number.isFinite(U) && te((ce) => ce === null ? null : Math.max(ce, Math.min(U, 100)));
  }), [N]);
  const fe = async () => {
    if (!(!x || z)) {
      oe(!0), ae("");
      try {
        F ? (await x(w, {
          localRender: P,
          alphaMode: le ? "straight" : "none",
          outputDir: p,
          overlayAssets: i
        }), ae("已生成离线导出方案。")) : await x(w);
      } catch {
        ae("无法保存导出方案，请重试。");
      } finally {
        oe(!1);
      }
    }
  }, R = () => {
    Y.current && (T(!0), Y.current.abort.abort(), N?.cancelLocalFfmpegExport?.(Y.current.id).catch(() => {
    }));
  }, ne = async () => {
    if (!K || Y.current || Z) return;
    const y = crypto.randomUUID(), U = new AbortController();
    Y.current = { id: y, abort: U }, te(0), q(void 0);
    try {
      const ce = {
        ...P,
        container: g,
        videoCodec: S,
        outputFileName: P.outputFileName,
        audioCodec: P.audioCodec,
        width: n.settings.width,
        height: n.settings.height,
        fps: n.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, je = i ?? await b?.(n, ce, { outputDir: p, signal: U.signal });
      U.signal.throwIfAborted(), q(await K({
        jobId: y,
        project: n,
        spec: ce,
        overlayAssets: je,
        includeSubtitles: M,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: de && !!Q.missing.length,
        alphaMode: le ? "straight" : "none"
      }));
    } catch (ce) {
      q(U.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: ce instanceof Error ? ce.message : "导出失败。" });
    } finally {
      Y.current = void 0, te(null), T(!1);
    }
  };
  return t ? /* @__PURE__ */ e.jsx(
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
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: [
                      n.settings.width,
                      " × ",
                      n.settings.height,
                      " ·",
                      " ",
                      n.settings.fps,
                      " 帧/秒 · 版本 ",
                      n.revision,
                      " ·",
                      " ",
                      h.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    ve && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${K && Z ? "" : J.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: K && Z ? Q.pending ? "检查素材" : "待绑定素材" : J.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    k && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: k,
                        disabled: E !== null,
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
                children: Yt.map((y) => {
                  const U = y.format === w;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": U,
                      className: `btn ${U ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        c(y.format), ae("");
                      },
                      disabled: E !== null || z,
                      children: y.format === "local-render" ? "MP4 / MOV" : y.label
                    },
                    y.format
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
                        checked: $,
                        onChange: (y) => A(y.target.checked)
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
                          checked: M,
                          disabled: E !== null,
                          onChange: (y) => D(y.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    Q.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !Q.pending && !!Q.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        Q.missing.map((y) => y.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: de,
                            disabled: E !== null,
                            onChange: (y) => se(y.target.checked ? n.revision : void 0)
                          }
                        ),
                        " ",
                        Q.draftLabel
                      ] })
                    ] })
                  ] }),
                  w === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: M,
                          onChange: (y) => D(y.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: it,
                          value: u,
                          onChange: (y) => _(
                            y.target.value === "absolute" ? "absolute" : "relative"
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
                  F && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: it,
                          value: g,
                          disabled: S === "prores_ks" || E !== null,
                          onChange: (y) => V(y.target.value === "mov" ? "mov" : "mp4"),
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
                          style: it,
                          value: S,
                          disabled: E !== null,
                          onChange: (y) => j(
                            y.target.value
                          ),
                          children: ia.map((y) => /* @__PURE__ */ e.jsx("option", { value: y.value, children: y.label }, y.value))
                        }
                      )
                    ] }),
                    S === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: I,
                          disabled: E !== null,
                          onChange: (y) => O(y.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !F && J.metrics.map((y) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                y.label,
                ": ",
                y.value
              ] }, y.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                J.fileName
              ] })
            ] }),
            (F ? !re : J.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: F ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : J.warnings.map((y, U) => /* @__PURE__ */ e.jsx("div", { children: y }, U))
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
                children: F ? "导出参数无效，请检查项目和所选格式。" : J.validationIssues.map((y, U) => /* @__PURE__ */ e.jsx("div", { children: y }, U))
              }
            ),
            !F && /* @__PURE__ */ e.jsx(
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
            K && E !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: E, max: 100 }),
              " ",
              E,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: G, onClick: R, children: G ? "正在取消…" : "取消导出" })
            ] }),
            K && X && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: X.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: X.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (X.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                X.durationSeconds.toFixed(2),
                " 秒 · ",
                X.width,
                " × ",
                X.height
              ] }),
              N?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                N?.revealExportedFile?.(X.outputPath).catch((y) => {
                  q({ ok: !1, code: "REVEAL_FAILED", message: y instanceof Error ? y.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : X.message }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: W ? /* @__PURE__ */ e.jsx("span", { role: "status", children: W }) : F ? re ? "桌面端视频导出" : "离线导出方案" : `${J.title} (${J.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: K ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: Z || !J.validationValid || E !== null,
                      onClick: () => void ne(),
                      children: [
                        "导出 ",
                        g.toUpperCase()
                      ]
                    }
                  ) : x && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !J.validationValid || z || ve,
                      onClick: () => void fe(),
                      children: F ? "生成离线导出方案" : `生成 ${w.toUpperCase()} 导出方案`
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
const rt = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, Nt = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function kt(n, t) {
  const d = t && Object.hasOwn(Nt, t) ? Nt[t] : void 0;
  return n === void 0 || n > 100 || !d ? "报价未知" : `$${n}/${d}`;
}
const oa = [void 0, "video", "image", "audio", "3d"], Ye = { limit: 5, includePricing: !0 }, la = Object.entries(Tt).map(([n, t]) => `$${t.toFixed(2)}/s ${n}`).join(" · ");
function St({ endpointId: n }) {
  const t = dt(n);
  return t ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: la }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      t !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        At,
        "s 长镜头"
      ] }),
      (t === "reference-to-video" || t === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function ra(n, t) {
  const d = t.endpointId;
  if (n.enabledModelIds.includes(d))
    return {
      enabledModelIds: n.enabledModelIds.filter((i) => i !== d),
      customFalEndpoints: n.customFalEndpoints.filter((i) => i.modelId !== d)
    };
  const h = yt.some((i) => i.modelId === d) || n.customFalEndpoints.some((i) => i.modelId === d), p = {
    modelId: d,
    displayName: t.displayName,
    modality: t.modality,
    category: t.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: t.category === "image-to-video",
    ...t.unitPriceUsd !== void 0 ? { unitPriceUsd: t.unitPriceUsd } : {},
    pricingUnit: t.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Dt(t.unitPriceUsd, t.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: t.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...n.enabledModelIds, d],
    customFalEndpoints: h ? n.customFalEndpoints : [...n.customFalEndpoints, p]
  };
}
function da({ search: n, modelPool: t, updateModelPool: d }) {
  const [h, p] = o.useState(""), [i, b] = o.useState(Ye), [C, k] = o.useState(() => ({
    result: st(Ye),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: x } = C, [N, w] = o.useState(!1);
  return o.useEffect(() => {
    let c = !0;
    const $ = n ?? st;
    return w(!0), Promise.resolve().then(() => $(i)).catch(() => st(i)).then((A) => {
      c && (k((M) => {
        const D = !!i.cursor && M.result.source === A.source, u = new Set(D ? M.visitedCursors : []);
        i.cursor && u.add(i.cursor);
        const _ = new Map(D ? M.result.models.map((j) => [j.endpointId, j]) : []);
        for (const j of A.models.slice(0, i.limit ?? 10)) _.set(j.endpointId, j);
        const S = A.hasMore && A.nextCursor && !u.has(A.nextCursor) ? A.nextCursor : null;
        return {
          result: { ...A, models: [..._.values()], nextCursor: S, hasMore: S !== null },
          visitedCursors: u
        };
      }), w(!1));
    }), () => {
      c = !1;
    };
  }, [i, n]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (c) => {
      c.preventDefault(), b({ ...Ye, q: h.trim(), modality: i.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: oa.map((c) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${i.modality === c ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": i.modality === c,
          onClick: () => b({ ...Ye, q: h.trim(), modality: c }),
          children: c ? rt[c] : "全部"
        },
        c ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: h,
          onChange: (c) => p(c.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: N ? "正在搜索…" : x.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      x.models.map((c) => {
        const $ = t.enabledModelIds.includes(c.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${c.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: c.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: c.endpointId, children: c.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: rt[c.modality] }),
            c.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: c.licenseType }),
            !dt(c.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: kt(c.unitPriceUsd, c.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(St, { endpointId: c.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => d(ra(t, c)),
              children: $ ? "移出" : "加入并启用"
            }
          )
        ] }) }, c.endpointId);
      }),
      !N && x.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    x.hasMore && x.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: N,
        onClick: () => b({ ...i, cursor: x.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function ca(n) {
  return n.ready ? "已就绪" : n.skillInstalled ? "仅 Skill 已装" : n.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function ma({ probe: n, copyText: t }) {
  const [d, h] = o.useState(0), [p, i] = o.useState(), [b, C] = o.useState();
  o.useEffect(() => {
    if (!n) return;
    let x = !0;
    return i(void 0), Promise.resolve().then(() => n()).then(
      (N) => {
        x && i(N.engines);
      },
      () => {
        x && i(null);
      }
    ), () => {
      x = !1;
    };
  }, [n, d]), o.useEffect(() => {
    if (!b) return;
    const x = setTimeout(() => C(void 0), 2e3);
    return () => clearTimeout(x);
  }, [b]);
  const k = async (x) => {
    let N = !1;
    try {
      t ? N = await t(x) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(x), N = !0);
    } catch {
    }
    C({ copied: N });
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
          disabled: p === void 0,
          onClick: () => h((x) => x + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !n && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    n && p === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    zt.map((x) => {
      const N = n ? p?.find(({ engineId: w }) => w === x.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: x.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          n && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${N?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: N ? ca(N) : p === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: x.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: x.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${x.engineId}`,
              "aria-label": `复制 ${x.displayName} 安装命令`,
              onClick: () => void k(x.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, x.engineId);
    }),
    !p?.some(({ ready: x }) => x) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Pt }),
    b && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${b.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: b.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const ua = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], ot = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, lt = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function pa(n) {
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
function $a({
  open: n,
  locale: t,
  modelPoolConfig: d = Lt,
  budgetGuard: h = $t,
  costLedger: p = [],
  cycleSpentUsd: i,
  currentRunSpentUsd: b = 0,
  initialVaultRecords: C,
  initialEncryptionAvailable: k = !1,
  onClose: x,
  onUpdateModelPool: N,
  onUpdateBudgetGuard: w,
  onListVaultSecrets: c,
  onSearchFalModels: $,
  onProbeExternalCodeVideoEngines: A,
  onCopyText: M,
  onUpsertVaultSecret: D,
  onDeleteVaultSecret: u,
  onVerifyVaultSecret: _,
  onOpenOrcaDiagnostics: S
}) {
  const [j, I] = o.useState("fal"), [O, B] = o.useState(C ?? []), [V, E] = o.useState(
    k
  ), [te, G] = o.useState(""), [T, z] = o.useState(!1), [oe, W] = o.useState(null), ae = !!(c && D), X = ae && V, [q, Y] = o.useState(!1), [F, re] = o.useState(""), [K, Q] = o.useState(""), [m, se] = o.useState(
    "video"
  ), [de, Z] = o.useState("0.28"), [g, P] = o.useState(
    null
  ), [le, xe] = o.useState(
    h.runCostCapUsd.toFixed(2)
  ), [ue, be] = o.useState(
    h.projectCostCapUsd.toFixed(2)
  ), [ve, ge] = o.useState(
    h.cycleCostCapUsd.toFixed(2)
  ), [J, fe] = o.useState(
    h.cyclePeriod
  ), [R, ne] = o.useState(null);
  o.useEffect(() => {
    xe(h.runCostCapUsd.toFixed(2)), be(h.projectCostCapUsd.toFixed(2)), ge(h.cycleCostCapUsd.toFixed(2)), fe(h.cyclePeriod);
  }, [
    h.runCostCapUsd,
    h.projectCostCapUsd,
    h.cycleCostCapUsd,
    h.cyclePeriod
  ]), o.useEffect(() => {
    if (!n || !c) return;
    let r = !0;
    return c().then((H) => {
      r && (E(H.encryptionAvailable), B(H.records));
    }).catch(() => {
    }), () => {
      r = !1;
    };
  }, [n, c]);
  const y = o.useMemo(
    () => Ft(
      d.customFalEndpoints,
      yt
    ),
    [d.customFalEndpoints]
  ), U = o.useMemo(
    () => Rt(p),
    [p]
  ), ce = Math.max(i ?? 0, U), je = o.useMemo(
    () => Bt({
      budgetGuard: h,
      runSpentUsd: b,
      projectSpentUsd: U,
      cycleSpentUsd: ce
    }),
    [h, b, U, ce]
  );
  if (!n) return null;
  const he = O.find((r) => r.providerId === j) ?? null, Ce = async () => {
    if (!c) return;
    const r = await c();
    E(r.encryptionAvailable), B(r.records);
  }, Be = async () => {
    if (!X || !D) return;
    const r = te.trim();
    if (!r) {
      W("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    z(!0), W(null);
    try {
      const H = await D({
        providerId: j,
        rawApiKey: r
      });
      G(""), W(H.messageZh), H.ok && H.record ? B((L) => [
        ...L.filter((ie) => ie.providerId !== H.record.providerId),
        H.record
      ]) : await Ce();
    } finally {
      z(!1);
    }
  }, Pe = async () => {
    if (!_) {
      W("当前预览环境未连接连通性测试通道。");
      return;
    }
    z(!0), W(null);
    try {
      const r = await _(j);
      W(r.messageZh), r.record ? B((H) => [
        ...H.filter((L) => L.providerId !== r.record.providerId),
        r.record
      ]) : await Ce();
    } finally {
      z(!1);
    }
  }, $e = async () => {
    if (u) {
      z(!0), W(null);
      try {
        await u(j), B(
          (r) => r.filter((H) => H.providerId !== j)
        ), G(""), W(`已清除 ${j} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        z(!1);
      }
    }
  }, Ie = (r) => {
    const L = d.enabledModelIds.includes(r) ? d.enabledModelIds.filter((ie) => ie !== r) : [...d.enabledModelIds, r];
    N({ enabledModelIds: L });
  }, ke = () => {
    P(null);
    const r = F.trim().toLowerCase();
    if (!Ut(r)) {
      P(
        `端点 ID 格式需为 ${lt}。`
      );
      return;
    }
    const H = Number(de);
    if (!Number.isFinite(H) || H < 0 || H > 100) {
      P("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const L = Vt.parse({
      modelId: r,
      displayName: K.trim() || `自定义 · ${r}`,
      modality: m,
      isCustomEndpoint: !0,
      supportsImageToVideo: m === "video",
      estimatedUnitCostUsd: H,
      typicalLatencySec: m === "video" ? 30 : 6,
      strengthTags: m === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), ie = [
      ...d.customFalEndpoints.filter(
        (ze) => ze.modelId !== L.modelId
      ),
      L
    ], De = d.enabledModelIds.includes(L.modelId) ? d.enabledModelIds : [...d.enabledModelIds, L.modelId];
    N({
      customFalEndpoints: ie,
      enabledModelIds: De
    }), re(""), Q(""), Y(!1);
  }, Ne = (r) => {
    N(r === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : r === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, _e = () => {
    const r = Number(le), H = Number(ue), L = Number(ve), ie = Ht.safeParse({
      ...h,
      runCostCapUsd: r,
      projectCostCapUsd: H,
      cycleCostCapUsd: L,
      cyclePeriod: J,
      autoFallbackToAskOnCap: !0
    });
    if (!ie.success) {
      ne({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    w(ie.data), ne({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${ie.data.runCostCapUsd.toFixed(2)} / 工程 $${ie.data.projectCostCapUsd.toFixed(2)} / ${ot[ie.data.cyclePeriod]} $${ie.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ee = d.defaultDispatchMode === "single" ? "single" : d.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", me = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: je.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: je.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${ot[je.cyclePeriod]}）`,
      usage: je.cycle
    }
  ];
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings",
      "data-testid": "model-gateway-settings-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings" }),
            /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "按镜头语义 $0.00 本地动效优先 · 三档消费额度实时熔断" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-model-settings-btn",
              "aria-label": "关闭模型与密钥设置",
              onClick: x,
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
                      children: ae ? V ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                ae && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: ua.map((r) => {
                    const H = O.find((L) => L.providerId === r.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": j === r.id,
                        "data-testid": `vault-provider-tab-${r.id}`,
                        className: `ovs-provider-tab ${j === r.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          I(r.id), G(""), W(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: r.labelZh }),
                          H && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      r.id
                    );
                  }) }),
                  he ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${he.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: he.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: he.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const r = pa(
                            he.verifyStatus
                          );
                          return /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `ovs-verify-pill ovs-verify-${r.tone}`,
                              "data-testid": "vault-verify-status",
                              children: r.text
                            }
                          );
                        })()
                      ]
                    }
                  ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                    "当前未配置 ",
                    j,
                    " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-input-row", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "password",
                        className: "ovs-settings-input",
                        "data-testid": "vault-key-password-input",
                        autoComplete: "off",
                        spellCheck: !1,
                        placeholder: j === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${j} API Key（硬件加密，永不写入工程文件）`,
                        value: te,
                        disabled: !X || T,
                        onChange: (r) => G(r.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !X || T,
                        onClick: () => void Be(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !_ || T,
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
                        disabled: !u || T || !he,
                        onClick: () => void $e(),
                        children: "清除"
                      }
                    )
                  ] }),
                  oe && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: oe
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
                  /* @__PURE__ */ e.jsx("h4", { children: "2. 多选模型池（Agent 按镜头语义按需选模）" }),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "ovs-locked-ae-badge",
                      "data-testid": "locked-local-ae-badge",
                      children: "🔒 本地动效 / AE 引擎（$0.00 优先 · 锁定常开）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-pool-controls-row", children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-checkbox-inline", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: d.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (r) => N({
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
                          className: `ovs-mode-pill ${Ee === r.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ne(r.id),
                          children: r.label
                        },
                        r.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: y.map((r) => {
                  const H = dt(r.modelId), L = d.enabledModelIds.includes(
                    r.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${L ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${r.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: L,
                            onChange: () => Ie(r.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: r.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              rt[r.modality],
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
                            !H && /* @__PURE__ */ e.jsxs("span", { children: [
                              kt(
                                r.unitPriceUsd ?? r.estimatedUnitCostUsd ?? void 0,
                                r.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              r.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(St, { endpointId: r.modelId })
                        ] })
                      ]
                    },
                    r.modelId
                  );
                }) }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-custom-endpoint-bar", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "toggle-custom-endpoint-btn",
                      "aria-label": `添加自定义模型：${lt}`,
                      onClick: () => {
                        Y((r) => !r), P(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "已勾选 ",
                    d.enabledModelIds.length,
                    " 个云端模型（Agent 严禁越权调用未勾选模型）"
                  ] })
                ] }),
                q && /* @__PURE__ */ e.jsxs(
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
                          placeholder: lt,
                          value: F,
                          onChange: (r) => re(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: K,
                          onChange: (r) => Q(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: m,
                          onChange: (r) => se(r.target.value),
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
                          onChange: (r) => Z(r.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: ke,
                          children: "确认添加"
                        }
                      ),
                      g && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: g })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            da,
            {
              search: $,
              modelPool: d,
              updateModelPool: N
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
                          className: `ovs-mode-pill ${J === r ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => fe(r),
                          children: ot[r]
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
                        min: "0.10",
                        max: "100.00",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-run-cap",
                        value: le,
                        onChange: (r) => xe(r.target.value)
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
                        min: "0.10",
                        max: "100000",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-project-cap",
                        value: ue,
                        onChange: (r) => be(r.target.value)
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
                        min: "0.10",
                        max: "100000",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-cycle-cap",
                        value: ve,
                        onChange: (r) => ge(r.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: _e,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                R && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: R.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: R.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: me.map(({ key: r, labelZh: H, usage: L }) => {
                  const ie = Math.min(100, Math.round(L.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${r}`,
                      "data-tone": L.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: H }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            L.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            L.capUsd.toFixed(2),
                            " · 剩余 $",
                            L.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${L.tone}`,
                            style: { width: `${ie}%` }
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
          /* @__PURE__ */ e.jsx(ma, { probe: A, copyText: M }),
          S && /* @__PURE__ */ e.jsxs(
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
                    onClick: S,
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
function Fa({
  open: n,
  locale: t,
  discoveredBots: d,
  defaultResponderBotId: h,
  probeDurationMs: p,
  refreshing: i = !1,
  statusMessage: b = null,
  statusTone: C = "info",
  handoffPromptText: k = null,
  autoExpandPrompt: x = !1,
  onClose: N,
  onRefresh: w,
  onAuthorizeBot: c,
  onSetDefaultLead: $,
  onProposeNewBot: A,
  onCopyPrompt: M,
  onOpenRoleSoulEditor: D
}) {
  const [u, _] = o.useState(!1), [S, j] = o.useState(!1), [I, O] = o.useState(x), [B, V] = o.useState(x);
  x && !B ? (V(!0), O(!0)) : !x && B && V(!1);
  const [E, te] = o.useState("idle"), [G, T] = o.useState("VideoDirectorBot"), [z, oe] = o.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (o.useEffect(() => {
    te("idle");
  }, [k]), !n) return null;
  const W = Array.isArray(d) ? d : [], ae = W.filter((m) => m.origin === "orca_real_bot"), X = ae.filter(
    (m) => m.linkState === "linked_ready" || m.linkState === "needs_mcp_setup"
  ), q = ae.filter(
    (m) => m.linkState === "capable_unbound"
  ), Y = ae.filter(
    (m) => m.linkState === "unrelated_hidden"
  ), F = W.filter(
    (m) => m.origin === "builtin_local_perspective"
  ), re = (m) => {
    m.preventDefault();
    const se = G.trim(), de = z.trim();
    !se || !de || (te("idle"), A(se, de));
  }, K = async () => {
    if (!k || !M) return;
    let m = !1;
    try {
      m = !!await M(k);
    } catch {
      m = !1;
    }
    m ? te("copied") : (te("failed"), O(!0));
  }, Q = (m) => {
    const se = m.hostLabel ?? (m.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${m.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${m.botId}`,
        children: se
      }
    );
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "自动发现本机及已配对主机上的视频协作 Bot，其他项目 Bot 默认折叠隔离" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-drawer-head-actions", children: [
            p !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(p),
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
                disabled: i,
                onClick: w,
                children: i ? "刷新中…" : "刷新发现"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "data-testid": "close-manage-bots-drawer-btn",
                "aria-label": "关闭",
                onClick: N,
                children: "×"
              }
            )
          ] })
        ] }),
        b && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${C}`,
            role: C === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": C,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: b }),
              k && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": I,
                    onClick: () => O((m) => !m),
                    children: I ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                I && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: k
                    }
                  ),
                  M && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: E === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": E,
                      onClick: () => {
                        K();
                      },
                      children: E === "copied" ? "已重新复制 ✓" : E === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                X.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: F.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: X.map((m) => {
                  const se = m.botId === h, de = m.linkState === "linked_ready" && !m.paused;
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
                              className: `aio-status-dot ${de ? "dot-ok" : m.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: m.displayName }),
                              Q(m),
                              se && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              m.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              m.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          m.linkState === "linked_ready" && !se && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${m.botId}`,
                              onClick: () => $(m.botId),
                              children: "设为默认"
                            }
                          ),
                          m.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${m.botId}`,
                              onClick: () => c(m.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          D && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-edit-soul-${m.botId}`,
                              onClick: () => D(m.botId, "soul"),
                              children: "编辑 SOUL"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${m.botId}`,
                              onClick: () => c(m.botId, "unbind"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: q.length })
                ] }),
                q.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: q.map((m) => /* @__PURE__ */ e.jsxs(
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
                            Q(m),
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
                          onClick: () => c(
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
                    "aria-expanded": u,
                    onClick: () => _((m) => !m),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        Y.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: u ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                u && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: Y.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Y.map((m) => /* @__PURE__ */ e.jsxs(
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
                                Q(m),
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
                              onClick: () => c(m.botId, "bind", !0),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: S ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: re,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: G,
                    onChange: (m) => T(m.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: z,
                    onChange: (m) => oe(m.target.value)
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
                    onClick: () => j(!1),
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
              onClick: () => j(!0),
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
const ha = Object.freeze([]), ft = Object.freeze({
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
function ba(n) {
  return n.hasVideoStudioMcp || n.installedOvsSkills.length > 0 || !!n.soulCapabilityTag || n.linkState === "linked_ready" || n.linkState === "capable_unbound" || n.linkState === "needs_mcp_setup";
}
function xa(n) {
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
function we(n, t, d) {
  if (t.length === 0) return "";
  if (d && t.includes(d))
    return d;
  const h = new Set(t), p = n.filter((i) => h.has(i.botId));
  return p.find((i) => i.hasVideoStudioMcp)?.botId ?? p[0]?.botId ?? t[0] ?? "";
}
function Xe(n) {
  return n.filter((t) => !t.isRemoteHost && ba(t)).map((t) => t.botId);
}
function La({
  open: n,
  initialTab: t = "import-group",
  locale: d,
  provisioningMode: h,
  existingGroups: p,
  discoveredBots: i = ha,
  loadingGroups: b = !1,
  busy: C = !1,
  provisioningResult: k = null,
  statusMessage: x = null,
  statusTone: N = "info",
  errorMessage: w = null,
  autoExpandPrompt: c = !1,
  onClose: $,
  onRefreshGroups: A,
  onImportGroup: M,
  onProvisionTemplate: D,
  onRefreshTemplateStatus: u,
  onCopyGuidedSetup: _
}) {
  const S = o.useMemo(
    () => p.filter((s) => s.groupKind !== "custom_bots"),
    [p]
  ), j = o.useMemo(() => {
    const s = /* @__PURE__ */ new Map();
    for (const l of i)
      l.origin === "orca_real_bot" && !s.has(l.botId) && s.set(l.botId, xa(l));
    for (const l of p)
      for (const f of l.members)
        s.has(f.botId) || s.set(f.botId, f);
    return Array.from(s.values());
  }, [i, p]), I = S.length > 0, O = S.find((s) => s.isVideoStudioCapable !== !1) ?? S[0] ?? null, [B, V] = o.useState(t), [E, te] = o.useState(
    () => I ? "orca-group" : "custom-bots"
  ), [G, T] = o.useState(!1), [z, oe] = o.useState("all"), [W, ae] = o.useState(
    () => O?.groupId ?? ""
  ), [X, q] = o.useState(
    () => I && O ? O.members.map((s) => s.botId) : Xe(j)
  ), [Y, F] = o.useState(() => {
    const s = I && O ? O.members.map((f) => f.botId) : Xe(j), l = I && O ? O.members : j;
    return we(l, s, "");
  }), [re, K] = o.useState(!1), [Q, m] = o.useState(""), [se, de] = o.useState("ai-ad-4bot-crew"), Z = o.useMemo(
    () => Ze.find(
      (s) => s.templateId === se
    ) ?? Ze[0],
    [se]
  ), [g, P] = o.useState(
    Z.defaultGroupName
  ), [le, xe] = o.useState(""), [ue, be] = o.useState(
    () => Z.members.map((s) => s.roleKey)
  ), [ve, ge] = o.useState(
    () => Object.fromEntries(
      Z.members.map((s) => [s.roleKey, s.defaultName])
    )
  ), [J, fe] = o.useState(
    () => Z.members.find((s) => s.isDefaultLead)?.roleKey ?? Z.members[0].roleKey
  ), [R, ne] = o.useState(!1), [y, U] = o.useState(c), [ce, je] = o.useState(c);
  c && !ce ? (je(!0), U(!0)) : !c && ce && je(!1);
  const [he, Ce] = o.useState(
    "idle"
  );
  o.useEffect(() => {
    n && (V(t), T(!1));
  }, [n, t]);
  const Be = o.useMemo(() => {
    const s = S.map((f) => `${f.groupId}:${f.members.map((ee) => ee.botId).join(",")}`).join("|"), l = j.map((f) => f.botId).join(",");
    return `${s}::${l}`;
  }, [S, j]);
  o.useEffect(() => {
    if (!G) {
      const s = S.length > 0 ? "orca-group" : "custom-bots";
      if (te(s), s === "orca-group") {
        const l = S.find((f) => f.groupId === W) ?? S.find((f) => f.isVideoStudioCapable !== !1) ?? S[0];
        if (l) {
          ae(l.groupId);
          const f = l.members.map((ee) => ee.botId);
          q(f), F(
            (ee) => we(l.members, f, ee)
          );
        }
      } else {
        const l = Xe(j);
        q(l), F(
          (f) => we(j, l, f)
        );
      }
    }
  }, [Be, G]);
  const Pe = (s) => {
    const l = Ze.find(
      (f) => f.templateId === s
    );
    l && (de(l.templateId), P(l.defaultGroupName), be(l.members.map((f) => f.roleKey)), ge(
      Object.fromEntries(l.members.map((f) => [f.roleKey, f.defaultName]))
    ), fe(
      l.members.find((f) => f.isDefaultLead)?.roleKey ?? l.members[0].roleKey
    ), Ce("idle"));
  }, $e = (s) => {
    be((l) => {
      if (l.includes(s)) {
        if (l.length <= 1) return l;
        const f = l.filter((ee) => ee !== s);
        return J === s && f[0] && fe(f[0]), f;
      }
      return [...l, s];
    });
  };
  if (!n) return null;
  const Ie = S.filter(
    (s) => s.isVideoStudioCapable !== !1
  ), ke = S.filter(
    (s) => s.isVideoStudioCapable === !1
  ), Ne = Q.trim().toLowerCase(), _e = Ne ? ke.map((s) => ({
    ...s,
    members: s.members.filter(
      (l) => l.displayName.toLowerCase().includes(Ne) || l.specialtySummary.toLowerCase().includes(Ne)
    )
  })).filter(
    (s) => s.name.toLowerCase().includes(Ne) || s.members.length > 0
  ) : ke, Ee = Ie.length > 0 ? re ? [...Ie, ..._e] : Ie : re ? _e : [], me = Ee.find((s) => s.groupId === W) ?? Ee[0] ?? null, r = (s) => {
    if (T(!0), te(s), s === "custom-bots") {
      const l = Xe(j);
      q(l), F(we(j, l, ""));
    } else if (me) {
      const l = me.members.map((f) => f.botId);
      q(l), F(we(me.members, l, ""));
    }
  }, H = (s) => {
    ae(s.groupId);
    const l = s.members.map((f) => f.botId);
    q(l), F(we(s.members, l, ""));
  }, L = E === "orca-group" ? me?.members ?? [] : j, ie = E === "custom-bots" && z === "local" ? j.filter((s) => !s.isRemoteHost) : L, De = new Set(X), ze = L.filter(
    (s) => De.has(s.botId)
  ), Se = ze.length, Qe = L.length, Je = L.some((s) => !s.isRemoteHost), et = L.some((s) => s.isRemoteHost === !0), tt = Je && et, Me = (s) => {
    q((l) => {
      const f = l.includes(s), ee = f ? l.filter((He) => He !== s) : [...l, s];
      return f && Y === s ? F(we(L, ee, "")) : !f && !Y && F(s), ee;
    });
  }, ye = (s) => {
    q((l) => l.includes(s) ? l : [...l, s]), F(s);
  }, pe = () => {
    const s = ie.map((l) => l.botId);
    q((l) => {
      const f = Array.from(/* @__PURE__ */ new Set([...l, ...s]));
      return F(
        (ee) => we(L, f, ee)
      ), f;
    });
  }, at = () => {
    q([]), F("");
  }, Fe = () => {
    const s = L.filter((l) => !l.isRemoteHost).map((l) => l.botId);
    q(s), F(
      (l) => we(L, s, l)
    );
  }, Le = () => {
    if (Se === 0) return;
    const s = ze.map((f) => f.botId), l = Y && s.includes(Y) ? Y : s[0] ?? null;
    if (E === "orca-group" && me) {
      M({
        groupId: me.groupId,
        groupName: me.name,
        memberBotIds: s,
        defaultResponderBotId: l
      });
      return;
    }
    M({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: s,
      defaultResponderBotId: l
    });
  }, Ue = () => {
    const s = {};
    for (const f of ue) {
      const ee = (ve[f] ?? "").trim();
      ee && (s[f] = ee);
    }
    const l = le.trim();
    Ce("idle"), D({
      templateId: Z.templateId,
      groupName: g.trim() || Z.defaultGroupName,
      selectedRoleKeys: [...ue],
      memberNameOverrides: s,
      defaultLeadRoleKey: J,
      ...l ? { worktreeSelector: l } : {}
    });
  }, Re = () => {
    const s = Z.members.filter((l) => ue.includes(l.roleKey)).map((l) => ({
      roleKey: l.roleKey,
      requestedName: (ve[l.roleKey] ?? l.defaultName).trim(),
      isDefaultLead: l.roleKey === J
    }));
    u({
      templateId: Z.templateId,
      groupName: g.trim() || Z.defaultGroupName,
      memberRequests: s
    });
  }, Oe = k?.botPromptText ?? k?.guidedGroupSetupPayload?.starterPromptZh ?? null, Ve = async () => {
    if (!Oe || !_) return;
    let s = !1;
    try {
      s = !!await _(Oe);
    } catch {
      s = !1;
    }
    s ? Ce("copied") : (Ce("failed"), U(!0));
  }, Te = k?.memberStatuses ?? [], Ae = Te.filter(
    (s) => s.state === "ready_linked" || s.state === "created_missing_mcp"
  ).length, a = Te.length, v = S.length === 0 && j.length === 0, Ke = C ? "正在接入本工程…" : E === "orca-group" && me ? `导入「${me.name}」（${Se} 位成员）` : `接入已选 ${Se} 位 Bot`, ct = (s) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: s }),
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
                onClick: pe,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: at,
                children: "清空"
              }
            ),
            tt && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: Fe,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Se,
            " / ",
            Qe,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ie.map((l) => {
          const f = De.has(l.botId), ee = f && l.botId === Y, He = l.hostLabel ?? (l.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${f ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${l.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${l.botId}`,
                      "aria-label": `选择 ${l.displayName}`,
                      checked: f,
                      onChange: () => Me(l.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${l.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: l.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${l.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${l.botId}`,
                          children: He
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${l.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: l.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: l.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ee ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${l.botId}`,
                    "aria-pressed": ee,
                    onClick: () => ye(l.botId),
                    children: ee ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            l.botId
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
      "aria-label": d === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": h,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "ovs-team-wizard-title-row", children: /* @__PURE__ */ e.jsx("h3", { children: d === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup" }) }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接导入真实 Orca 协作群，或按 Bot 自由勾选专属成员" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-drawer-head-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-team-wizard-btn",
              "aria-label": "关闭",
              onClick: $,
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
              onClick: () => V("import-group"),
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
              onClick: () => V("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        x && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${N}`,
            role: N === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": N,
            children: x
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
                          className: `ovs-import-mode-btn ${E === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": E === "orca-group",
                          onClick: () => r("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${E === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": E === "custom-bots",
                          onClick: () => r("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  E === "orca-group" && ke.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    re && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: Q,
                        onChange: (s) => m(s.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": re,
                        onClick: () => K((s) => !s),
                        children: re ? "收起其他项目群组" : `展开其他项目群组 (${ke.length})`
                      }
                    )
                  ] }),
                  E === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${z === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": z === "local",
                            onClick: () => oe("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${z === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": z === "all",
                            onClick: () => oe("all"),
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
                      disabled: b,
                      onClick: A,
                      children: b ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              v ? /* @__PURE__ */ e.jsxs(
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
              ) : E === "orca-group" ? Ee.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      j.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => r("custom-bots"),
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
                    children: Ee.map((s) => {
                      const l = me?.groupId === s.groupId, f = s.hostLabel ?? (s.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${l ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${s.groupId}`,
                          "aria-pressed": l,
                          onClick: () => H(s),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: s.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${s.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${s.groupId}`,
                                    children: f
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  s.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: s.members.map((ee) => ee.displayName).join(" · ") })
                          ]
                        },
                        s.groupId
                      );
                    })
                  }
                ),
                me && ct(`成员勾选：${me.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: C || !me || Se === 0,
                    onClick: Le,
                    children: Ke
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                ct("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: C || Se === 0,
                    onClick: Le,
                    children: Ke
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
                  children: Ze.map((s) => {
                    const l = s.templateId === Z.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${l ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${s.templateId}`,
                        "aria-pressed": l,
                        onClick: () => Pe(s.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: s.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              s.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: s.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: s.members.map((f) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: f.isDefaultLead ? `★ ${f.defaultName}` : f.defaultName }, f.roleKey)) })
                        ]
                      },
                      s.templateId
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
                  "aria-expanded": R,
                  onClick: () => ne((s) => !s),
                  children: R ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              R && /* @__PURE__ */ e.jsxs(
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
                            value: g,
                            onChange: (s) => P(s.target.value),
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
                            value: le,
                            onChange: (s) => xe(s.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Z.members.map((s) => {
                      const l = ue.includes(s.roleKey), f = s.roleKey === J;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${l ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${s.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${s.roleKey}`,
                                checked: l,
                                onChange: () => $e(s.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${s.roleKey}`,
                                    disabled: !l,
                                    value: ve[s.roleKey] ?? s.defaultName,
                                    onChange: (ee) => ge((He) => ({
                                      ...He,
                                      [s.roleKey]: ee.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !l,
                                    className: `ovs-crown-btn ${f ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${s.roleKey}`,
                                    onClick: () => fe(s.roleKey),
                                    children: f ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: s.purposeOneLine })
                            ] })
                          ] })
                        },
                        s.roleKey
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
                    disabled: C || ue.length === 0,
                    onClick: Ue,
                    children: C ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: C,
                    onClick: Re,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              Te.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            Ae,
                            " / ",
                            a
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Te.map((s) => {
                      const l = ft[s.state] ?? ft.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${s.roleKey}`,
                          "data-approval-state": s.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: s.isDefaultLead ? `★ ${s.displayName}` : s.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${l.cls}`, children: l.label })
                          ]
                        },
                        s.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Oe && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": y,
                    onClick: () => U((s) => !s),
                    children: y ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                y && /* @__PURE__ */ e.jsxs(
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
                          children: Oe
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
                            Ve();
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
function Ra({
  open: n,
  locale: t,
  initialTab: d = "soul",
  bots: h,
  activeBotId: p = null,
  environmentId: i = "local",
  initialSoulState: b = null,
  onClose: C,
  onReadLocalBotSoul: k,
  onSaveLocalBotSoul: x,
  onMutateBotTools: N,
  onCreateClientHostedTeam: w
}) {
  const [c, $] = o.useState(d), [A, M] = o.useState(
    p ?? h[0]?.botId ?? ""
  ), [D, u] = o.useState(
    b
  ), [_, S] = o.useState(
    b?.editableBody ?? ""
  ), [j, I] = o.useState(
    b?.installedSkills ?? []
  ), [O, B] = o.useState(
    b?.hasVideoStudioMcp ?? !1
  ), [V, E] = o.useState(!1), [te, G] = o.useState(null), [T, z] = o.useState(null), [oe, W] = o.useState("OVS 创作团队"), [ae, X] = o.useState("ovs-creative-team"), [q, Y] = o.useState("video-director"), [F, re] = o.useState("分镜导演"), [K, Q] = o.useState(
    "负责统筹短片分镜、视觉节奏与镜头调度"
  );
  if (o.useEffect(() => {
    $(d);
  }, [d]), o.useEffect(() => {
    p && M(p);
  }, [p]), o.useEffect(() => {
    if (!(!n || c !== "soul" || !A || !k)) {
      if (b && b.botId === A) {
        u(b), S(b.editableBody), I(b.installedSkills), B(b.hasVideoStudioMcp);
        return;
      }
      E(!0), z(null), k({ botId: A, environmentId: i }).then((g) => {
        u(g), S(g.editableBody), I(g.installedSkills), B(g.hasVideoStudioMcp), !g.ok && g.error && z(g.error);
      }).catch((g) => {
        z(g instanceof Error ? g.message : String(g));
      }).finally(() => E(!1));
    }
  }, [n, c, A, i, k, b]), !n) return null;
  const m = qe(_), se = async (g) => {
    if (g.preventDefault(), z(null), G(null), m) {
      z(
        "检测到疑似明文 API 密钥（如 sk- / fal_ 等），已阻止保存！请勿在 SOUL.md 中写入任何密钥。"
      );
      return;
    }
    if (We(_) || bt(_)) {
      z(
        "SOUL.md 正文中禁止包含 Red Lines 标题或未闭合的代码块（``` / ~~~）。"
      );
      return;
    }
    if (!(!D || !x)) {
      E(!0);
      try {
        const P = await x({
          botId: D.botId,
          editableBody: _,
          expectedRedLinesSha256: D.redLinesSha256,
          enabledSkills: j
        });
        P.ok ? G(P.messageZh) : z(P.messageZh);
      } catch (P) {
        z(P instanceof Error ? P.message : String(P));
      } finally {
        E(!1);
      }
    }
  }, de = async () => {
    if (!(!A || !N)) {
      E(!0), z(null), G(null);
      try {
        const P = await N({
          environmentId: i,
          botId: A,
          action: O ? "rm" : "add",
          toolName: "video-studio"
        });
        P.ok ? (B(P.hasVideoStudioMcp), G(P.messageZh)) : z(P.messageZh);
      } catch (g) {
        z(g instanceof Error ? g.message : String(g));
      } finally {
        E(!1);
      }
    }
  }, Z = async (g) => {
    if (g.preventDefault(), z(null), G(null), qe(oe) || qe(F) || qe(K)) {
      z("团队或角色描述中不能包含明文 API 密钥或私钥。");
      return;
    }
    if (We(oe) || We(F) || We(K) || bt(K)) {
      z("团队或角色定义中不能包含 Red Lines 标题或未闭合代码块。");
      return;
    }
    if (w) {
      E(!0);
      try {
        const P = await w({
          teamId: ae.trim(),
          teamName: oe.trim(),
          environmentId: i,
          roles: [
            {
              roleSlug: q.trim(),
              displayName: F.trim(),
              purpose: K.trim(),
              skills: ht.map((le) => le.skillId)
            }
          ]
        });
        P.ok ? G(P.messageZh) : z(P.error ?? P.messageZh);
      } catch (P) {
        z(P instanceof Error ? P.message : String(P));
      } finally {
        E(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t === "zh-CN" ? "成员角色 SOUL 与技能管理" : "Role SOUL & Team Hosting",
      "data-testid": "team-role-soul-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "成员角色 SOUL、技能与托管团队" : "Role SOUL, Skills & Team Hosting" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接管理本地成员 SOUL.md、视频技能挂载与客户端托管团队目录（无需切回 Orca 窗口）" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-role-soul-modal-btn",
              "aria-label": "关闭",
              onClick: C,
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
              "aria-selected": c === "soul",
              className: `ovs-import-mode-btn ${c === "soul" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-soul",
              onClick: () => $("soul"),
              children: "编辑成员 SOUL 与工具"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": c === "create_team",
              className: `ovs-import-mode-btn ${c === "create_team" ? "ovs-import-mode-active" : ""}`,
              "data-testid": "role-modal-tab-create-team",
              onClick: () => $("create_team"),
              children: "无窗口新建托管团队"
            }
          )
        ] }),
        te && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-success", role: "status", "data-testid": "role-soul-status-banner", children: te }),
        T && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-error", role: "alert", "data-testid": "role-soul-error-banner", children: T }),
        c === "soul" ? /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (g) => void se(g), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "选择本地成员" }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "aio-text-input",
                "data-testid": "soul-member-select",
                value: A,
                onChange: (g) => M(g.target.value),
                children: h.map((g) => /* @__PURE__ */ e.jsxs("option", { value: g.botId, children: [
                  g.displayName,
                  " (",
                  g.botId,
                  ")"
                ] }, g.botId))
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-soul-mcp-row", children: [
            /* @__PURE__ */ e.jsxs("span", { children: [
              "视频工具（video-studio MCP）：",
              O ? "已挂载" : "未挂载"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "soul-toggle-mcp-btn",
                disabled: V || !N,
                onClick: () => void de(),
                children: O ? "移除 video-studio 工具" : "一键挂载 video-studio 工具"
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
                onChange: (g) => S(g.target.value)
              }
            )
          ] }),
          m && /* @__PURE__ */ e.jsx(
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
            /* @__PURE__ */ e.jsx("div", { className: "ovs-soul-skills-list", children: ht.map((g) => {
              const P = j.includes(g.skillId);
              return /* @__PURE__ */ e.jsxs("label", { className: "ovs-skill-checkbox", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: P,
                    onChange: (le) => {
                      I(
                        (xe) => le.target.checked ? [.../* @__PURE__ */ new Set([...xe, g.skillId])] : xe.filter((ue) => ue !== g.skillId)
                      );
                    }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: g.name })
              ] }, g.skillId);
            }) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "soul-save-btn",
              disabled: V || m || !D?.ok,
              children: V ? "保存中…" : "保存 SOUL 与技能"
            }
          ) })
        ] }) : /* @__PURE__ */ e.jsxs("form", { className: "ovs-bots-drawer-body", onSubmit: (g) => void Z(g), children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "client-team-name-input",
                value: oe,
                onChange: (g) => W(g.target.value)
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
                value: ae,
                onChange: (g) => X(g.target.value)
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
                onChange: (g) => Y(g.target.value)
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
                value: F,
                onChange: (g) => re(g.target.value)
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
                onChange: (g) => Q(g.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "submit",
              className: "btn btn-primary btn-compact",
              "data-testid": "client-team-create-submit-btn",
              disabled: V || !w,
              children: V ? "创建并注册中…" : "无窗口创建并注册团队"
            }
          ) })
        ] })
      ] })
    }
  );
}
function va(n) {
  return Gt[n === "director-bot" || n === "visual-grade-bot" || n === "audio-beat-bot" || n === "edit-export-bot" ? n : "director-bot"];
}
function Ba({
  open: n,
  locale: t,
  pendingPatches: d,
  pendingNeedsMeCards: h,
  activeExecutionPlan: p,
  conflictSessions: i,
  autoApprovePolicy: b,
  conflictAuditLog: C,
  rolledBackAuditIds: k,
  activeComparePatchId: x,
  activeCompareCandidateId: N,
  onClose: w,
  onAcceptPatch: c,
  onRejectPatch: $,
  onToggleComparePatch: A,
  onSelectNeedsMeOption: M,
  onFreeformNeedsMeReply: D,
  onToggleSplitCompareCandidate: u,
  onToggleAutoApprovePolicy: _,
  onRollbackConflictAudit: S
}) {
  if (!n) return null;
  const j = new Set(k), I = [...C].reverse().find((O) => !j.has(O.auditId));
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover ovs-plugin-proposals-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "待采纳提案与待确认事项" : "Proposals & Needs Me",
      "data-testid": "plugin-proposals-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "待采纳提案 / Needs Me" : "Proposals / Needs Me" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: "来自 Orca 协作群聊的提案与待决策项，可一键分屏对比、采纳或回滚" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              "data-testid": "close-plugin-proposals-btn",
              onClick: w,
              children: "×"
            }
          )
        ] }),
        h.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: h.map((O) => {
              const B = O.conflictId ? i.find((V) => V.conflictId === O.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Xt,
                {
                  locale: t,
                  card: O,
                  activePlan: p,
                  conflictSession: B,
                  autoApprovePolicy: b,
                  conflictAuditLog: C,
                  rolledBackAuditIds: k,
                  activeCompareCandidateId: N,
                  onSelectOption: M,
                  onFreeformReply: D,
                  onToggleSplitComparePatch: u,
                  onToggleAutoApprovePolicy: _,
                  onRollbackConflictAudit: S
                },
                O.decisionId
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
                  onClick: () => S(I.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        d.length === 0 && h.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: d.map((O) => {
          const B = va(O.authorBotId), V = x === O.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${O.patchId}`,
              style: { borderLeftColor: B.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${B.colorHex}26`,
                        color: B.colorHex,
                        borderColor: `${B.colorHex}66`
                      },
                      children: B.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: O.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${O.patchId}`,
                      onClick: () => c(O.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${V ? "aio-btn-active" : ""}`,
                      onClick: () => A(O.patchId),
                      children: V ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => $(O.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            O.patchId
          );
        }) })
      ]
    }
  );
}
export {
  Ia as C,
  Sa as D,
  Pa as E,
  Da as G,
  ka as I,
  Oa as M,
  Aa as O,
  Ba as P,
  za as S,
  Ra as T,
  jt as W,
  Ea as a,
  Ma as b,
  _a as c,
  ya as d,
  Ca as e,
  Ta as f,
  $a as g,
  Fa as h,
  La as i,
  na as j,
  wa as s
};
